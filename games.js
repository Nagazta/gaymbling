// Original, simplified casino-style rules. All units are fictional.
export const games=[
 {id:'roulette',name:'Roulette',category:'Table',icon:'◉',description:'Choose red, black or zero. A European wheel has 37 equally likely pockets.',choices:['Red','Black','Zero'],payout:'Red/black 2×, zero 36× total return.'},
 {id:'blackjack',name:'Blackjack',category:'Table',icon:'♠',description:'Get closer to 21 than the dealer without going over. Dealer draws below 17.',choices:[],payout:'Win 2×, tie 1×. Simplified rules: no split, doubling or insurance.'},
 {id:'slots',name:'Classic Slots',category:'Arcade',icon:'777',description:'Three independent reels, each with five equally likely symbols.',choices:[],payout:'Three matching symbols 12×; exactly two matching 2×.'},
 {id:'baccarat',name:'Baccarat',category:'Table',icon:'♦',description:'Two-card simplified baccarat. Pick which hand finishes closest to nine.',choices:['Player','Banker','Tie'],payout:'Player or banker 2×, tie 8×; a tie refunds player/banker.'},
 {id:'dice',name:'Double Dice',category:'Quick',icon:'⚄',description:'Predict whether two dice add to under, over, or exactly seven.',choices:['Under 7','Over 7','Exactly 7'],payout:'Under/over 2×, exactly seven 6×.'},
 {id:'coin',name:'Coin Toss',category:'Quick',icon:'◎',description:'Choose heads or tails. Both faces are equally likely.',choices:['Heads','Tails'],payout:'Correct prediction 2×.'},
 {id:'higher',name:'Higher / Lower',category:'Table',icon:'♣',description:'A visible rank from 2 to 13 sets the target. The next rank is independently drawn from 1–13.',choices:['Higher','Lower'],payout:'Correct guess returns 1.8×; equal rank returns 1×.'},
 {id:'keno',name:'Mini Keno',category:'Arcade',icon:'⑦',description:'Choose three numbers from 1–10. Three different numbers are drawn.',choices:[],payout:'1 match 1×; 2 matches 3×; 3 matches 12×.'},
 {id:'wheel',name:'Fortune Wheel',category:'Arcade',icon:'✦',description:'Eight equally likely segments. The wheel returns the displayed multiple.',choices:[],payout:'Segments: 0×, 0×, 0×, 0×, 1×, 1×, 2×, 4×.'},
 {id:'scratch',name:'Scratch Card',category:'Arcade',icon:'▧',description:'Reveal three independent symbols from four equally likely types.',choices:[],payout:'Three identical symbols 8×; otherwise 0×.'}
];
export const START=5000, MAX_BALANCE=1000000, SESSION_LIMIT=30;
export function randomInt(n, rng=Math.random){return Math.min(n-1,Math.floor(rng()*n))}
export function shuffle(list,rng=Math.random){const a=[...list];for(let i=a.length-1;i>0;i--){const j=randomInt(i+1,rng);[a[i],a[j]]=[a[j],a[i]]}return a}
export const suits=['♠','♥','♦','♣'];
export function deck(rng=Math.random){return shuffle(suits.flatMap(s=>Array.from({length:13},(_,i)=>({rank:i+1,suit:s}))),rng)}
export const rankName=n=>({1:'A',11:'J',12:'Q',13:'K'}[n]||String(n));
export function cardTotal(cards){let total=cards.reduce((s,c)=>s+Math.min(c.rank,10),0);let aces=cards.filter(c=>c.rank===1).length;while(aces--&&total+10<=21)total+=10;return total}
export function finishBlackjack(player,dealer,remaining){if(cardTotal(player)<=21){while(cardTotal(dealer)<17&&remaining.length)dealer.push(remaining.pop())}const p=cardTotal(player),d=cardTotal(dealer);return {factor:p>21?0:d>21||p>d?2:p===d?1:0,label:'You '+p+' · Dealer '+d,values:[player,dealer]}}
export function resolve(id,choice,extra={},rng=Math.random){
 const n=m=>randomInt(m,rng), same=(xs)=>new Set(xs).size;
 switch(id){
 case 'roulette':{const number=n(37),red=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36],color=number===0?'Zero':red.includes(number)?'Red':'Black';return{factor:choice===color?(number===0?36:2):0,label:number+' · '+color,values:[number,color]}}
 case 'slots':{const symbols=['7','◆','●','♠','★'],a=Array.from({length:3},()=>symbols[n(5)]);return{factor:same(a)===1?12:same(a)===2?2:0,label:a.join(' · '),values:a}}
 case 'baccarat':{const d=deck(rng),p=d.splice(0,2),b=d.splice(0,2),score=cs=>cs.reduce((s,c)=>s+(c.rank<10?c.rank:0),0)%10,pt=score(p),bt=score(b),winner=pt===bt?'Tie':pt>bt?'Player':'Banker';return{factor:winner===choice?(winner==='Tie'?8:2):winner==='Tie'?1:0,label:'Player '+pt+' · Banker '+bt+' · '+winner,values:[p,b]}}
 case 'dice':{const a=n(6)+1,b=n(6)+1,sum=a+b,hit=sum===7?'Exactly 7':sum<7?'Under 7':'Over 7';return{factor:choice===hit?(sum===7?6:2):0,label:a+' + '+b+' = '+sum,values:[a,b]}}
 case 'coin':{const face=n(2)===0?'Heads':'Tails';return{factor:face===choice?2:0,label:face,values:[face]}}
 case 'higher':{const next=n(13)+1,base=extra.base,hit=next===base?null:next>base?'Higher':'Lower';return{factor:hit===null?1:hit===choice?1.8:0,label:rankName(base)+' → '+rankName(next),values:[base,next]}}
 case 'keno':{const numbers=shuffle(Array.from({length:10},(_,i)=>i+1),rng).slice(0,3).sort((a,b)=>a-b),matches=numbers.filter(x=>extra.picks.includes(x)).length;return{factor:[0,1,3,12][matches],label:matches+' matched · Draw: '+numbers.join(', '),values:numbers}}
 case 'wheel':{const segment=n(8),factor=[0,0,0,0,1,1,2,4][segment];return{factor,label:factor+'× segment',values:[factor,segment]}}
 case 'scratch':{const symbols=['★','◆','♣','♥'],a=Array.from({length:3},()=>symbols[n(4)]);return{factor:same(a)===1?8:0,label:a.join(' · '),values:a}}
 default:throw Error('Unknown game')
 }
}
export function validAmount(amount,balance){return Number.isSafeInteger(amount)&&amount>0&&amount<=balance}
export function initialState(){return {balance:START,rounds:0,limit:SESSION_LIMIT,history:[],paused:false}}
export function loadState(storage){try{const s=JSON.parse(storage.getItem('gaymbling-v1'));if(!s||!Number.isSafeInteger(s.balance)||s.balance<0||s.balance>MAX_BALANCE||!Number.isSafeInteger(s.rounds)||s.rounds<0||![10,20,30].includes(s.limit)||!Array.isArray(s.history))return initialState();return {...s,history:s.history.filter(e=>e&&typeof e.title==='string'&&Number.isInteger(e.delta)&&typeof e.at==='string').slice(0,100),paused:!!s.paused}}catch{return initialState()}}
export function ledger(state,title,delta){if(!Number.isSafeInteger(delta)||state.balance+delta<0||state.balance+delta>MAX_BALANCE)throw Error('Invalid credit transaction');state.balance+=delta;state.history.unshift({title,delta,at:new Date().toISOString()});state.history=state.history.slice(0,100);return state}
export function settle(state,title,stake,factor){if(!validAmount(stake,state.balance)||state.paused||state.rounds>=state.limit||!Number.isFinite(factor)||factor<0)throw Error('Cannot resolve this round');const returned=Math.min(MAX_BALANCE-state.balance+stake,Math.floor(stake*factor));ledger(state,title,returned-stake);state.rounds++;return returned}
