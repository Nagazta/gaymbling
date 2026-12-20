// Visual geometry is derived from resolved results, never used to decide them.
export const ROULETTE_ORDER=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
export const RED_NUMBERS=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
export const FORTUNE_SEGMENTS=[0,0,0,0,1,1,2,4];
export function landingRotation(index,count,turns=3){return turns*360-index*360/count}
export function wheelMarkup(type,index=null){
 const roulette=type==='roulette', values=roulette?ROULETTE_ORDER:FORTUNE_SEGMENTS, n=values.length,step=360/n;
 const colors=values.map((v,i)=>roulette?v===0?'#286448':RED_NUMBERS.has(v)?'#952f38':'#202127':['#373638','#65313a','#252528','#414043','#70614b','#514334','#255c47','#956b32'][i]);
 const gradient='conic-gradient(from '+(-step/2)+'deg,'+colors.map((c,i)=>c+' '+i*step+'deg '+(i+1)*step+'deg').join(',')+')';
 const labels=values.map((v,i)=>'<span class="wheel-label" style="--angle:'+i*step+'deg;--reverse:'+(-i*step)+'deg">'+v+(roulette?'':'×')+'</span>').join('');
 const rotation=index===null?0:landingRotation(index,n,3);
 return '<div class="wheel-frame '+(roulette?'european':'fortune')+'" aria-label="'+(roulette?'European roulette wheel':'Fortune wheel')+'"><div class="wheel-pointer" aria-hidden="true"></div><div class="wheel-disc" style="--wheel-gradient:'+gradient+';--rotation:'+rotation+'deg">'+labels+'<div class="wheel-hub">'+(roulette?'♠':'✦')+'</div></div></div>';
}
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
export const delay=ms=>new Promise(r=>setTimeout(r,reduced()?0:ms));
let audio=null,enabled=false;
try{enabled=localStorage.getItem('gaymbling-sound')==='on'}catch{}
export function soundOn(){return enabled}
export function toggleSound(){enabled=!enabled;try{localStorage.setItem('gaymbling-sound',enabled?'on':'off')}catch{}if(enabled)unlockSound();return enabled}
export function unlockSound(){if(!enabled)return;try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;audio??=new AC();if(audio.state==='suspended')audio.resume().catch(()=>{})}catch{}}
function tone(freq,at,duration=.055,type='sine',volume=.027){
 if(!enabled||!audio||audio.state!=='running')return;
 try{const start=audio.currentTime+at,o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(volume,start+.008);g.gain.exponentialRampToValueAtTime(.0001,start+duration);o.connect(g);g.connect(audio.destination);o.start(start);o.stop(start+duration+.01)}catch{}
}
export function soundEffect(id,phase='start'){
 if(phase==='end'){tone(480,0,.08,'sine',.018);return}
 if(['roulette','wheel','slots'].includes(id)){for(let i=0;i<8;i++)tone(id==='slots'?350+i*15:620,i*.105,.036,'triangle',.019);return}
 if(['blackjack','baccarat','higher','scratch'].includes(id)){tone(190,0,.09,'triangle');tone(260,.1,.07,'triangle');return}
 if(id==='dice'){for(let i=0;i<4;i++)tone(130+i*39,i*.08,.035,'square',.012);return}
 if(id==='coin'){tone(730,0,.08,'triangle');tone(455,.15,.08,'sine');return}
 if(id==='keno'){[0,.16,.32].forEach(t=>tone(430,t,.07,'triangle'))}
}
export async function reveal(stage,id,html){
 stage.classList.remove('motion-active');stage.dataset.motion=id;stage.innerHTML=html;
 // A turn only presents the resolved result, with no extra random outcomes.
 const disc=stage.querySelector('.wheel-disc');if(disc){const target=disc.style.getPropertyValue('--rotation');disc.style.setProperty('--rotation','0deg');disc.getBoundingClientRect();stage.classList.add('motion-active');disc.style.setProperty('--rotation',target);await delay(1320)}
 else{stage.getBoundingClientRect();stage.classList.add('motion-active');await delay(id==='slots'?860:id==='keno'?760:620)}
 stage.classList.remove('motion-active');soundEffect(id,'end');
}
export async function animateCards(stage){stage.classList.remove('motion-active');stage.dataset.motion='blackjack';stage.getBoundingClientRect();stage.classList.add('motion-active');soundEffect('blackjack');await delay(420);stage.classList.remove('motion-active')}
