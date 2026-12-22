/* MEZON — TEST BAZASI: umumiy yordamchi funksiyalar.
   Har bir fan fayli (test/*.js) savollarni window.MZQ ro'yxatiga qo'shadi; index.html ularni asosiy savollarga qo'shib oladi.
   Savol formati: [id, fan, mavzu, savol, [4 ta variant], to'g'ri javob raqami (0–3), [yechim qadamlari]]
   Shablon savollarda javob kod bilan hisoblanadi — shuning uchun hisob xatosi bo'lmaydi.
   Yangi savol qo'shish: test/qolda.js dagi ro'yxatga shu formatda qator qo'shing (id takrorlanmasin). */
(function(){
"use strict";
const Q=window.MZQ=window.MZQ||[];
const ID=new Set();
const M={};
M.rng=function(seed){let h=2166136261>>>0;for(let i=0;i<seed.length;i++){h^=seed.charCodeAt(i);h=Math.imul(h,16777619)>>>0}
  return function(){h=(h+0x6D2B79F5)>>>0;let t=h;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}};
M.ri=(r,a,b)=>a+Math.floor(r()*(b-a+1));
M.pick=(r,a)=>a[Math.floor(r()*a.length)];
M.shuffle=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
M.gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
M.cap=s=>String(s).charAt(0).toUpperCase()+String(s).slice(1);
/* Son yozish: 0,5 (vergul), 10 000 (bo'shliq), −3 (haqiqiy minus) */
M.fmt=x=>{if(typeof x!=="number")return String(x);let v=Math.round(x*1000)/1000;if(Object.is(v,-0))v=0;const neg=v<0;v=Math.abs(v);
  let [ip,dp]=String(v).split(".");if(ip.length>4)ip=ip.replace(/\B(?=(\d{3})+(?!\d))/g," ");return (neg?"−":"")+ip+(dp?","+dp:"")};
M.par=n=>n<0?"("+M.fmt(n)+")":M.fmt(n);
const SUP={"0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹","+":"⁺","-":"⁻","−":"⁻","x":"ˣ","n":"ⁿ","(":"⁽",")":"⁾"};
const SUB={"0":"₀","1":"₁","2":"₂","3":"₃","4":"₄","5":"₅","6":"₆","7":"₇","8":"₈","9":"₉","n":"ₙ","+":"₊","-":"₋"};
M.sup=s=>String(s).split("").map(c=>SUP[c]||c).join("");
M.sub=s=>String(s).split("").map(c=>SUB[c]||c).join("");
/* Kasr: qisqartirilgan holda "3/4", butun bo'lsa "2" */
M.frac=(p,q)=>{if(q<0){p=-p;q=-q}const g=M.gcd(p,q)||1;p/=g;q/=g;return q===1?M.fmt(p):(p<0?"−":"")+Math.abs(p)+"/"+q};
/* Ko'phad: [2,-3,1] → "2x² − 3x + 1" */
M.poly=(cs,v)=>{v=v||"x";const deg=cs.length-1;let s="";cs.forEach((c,i)=>{if(!c)return;const p=deg-i,a=Math.abs(c);
  const term=p===0?String(a):(a===1?"":a)+v+(p>1?M.sup(p):"");s+=s?(c<0?" − ":" + ")+term:(c<0?"−":"")+term});return s||"0"};
/* Sonli javob uchun yaqin, lekin noto'g'ri variantlar */
M.near=(a,list)=>{const out=(list||[]).slice();
  const st=Number.isInteger(a)?(Math.abs(a)>=500&&a%100===0?100:Math.abs(a)>=50&&a%10===0?10:1):(Math.abs(a)>=10?1:0.1);
  [a+st,a-st,a+2*st,a*2,a-2*st,a+3*st,a+5*st].forEach(x=>out.push(Math.round(x*1000)/1000));
  return a>0?out.filter(x=>typeof x!=="number"||x>0):out};
/* Bitta savol qo'shish. right — to'g'ri javob (birinchi turadi, keyin index.html aralashtiradi) */
M.add=function(id,s,t,q,right,wrongs,e,unit){
  if(ID.has(id))return false;
  if(typeof right==="number"&&!isFinite(right))return false;
  const u=unit?" "+unit:"",S=x=>typeof x==="number"?M.fmt(x)+u:String(x);
  const R=S(right),o=[R];
  for(const w of wrongs||[]){if(w===undefined||w===null||(typeof w==="number"&&!isFinite(w)))continue;const W=S(w);if(!o.includes(W))o.push(W);if(o.length===4)break}
  if(o.length<4)return false;
  ID.add(id);Q.push([id,s,t,q,o,0,e||[]]);return true};
/* Shablon: fn(r,k) → [savol, to'g'ri, [noto'g'rilar], [yechim], birlik] ; n tagacha turli savol yasaydi */
M.gen=function(s,t,key,n,fn){const r=M.rng(s+"|"+t+"|"+key),seen=new Set();let made=0;
  for(let k=0;k<n*6&&made<n;k++){let g;try{g=fn(r,k)}catch(err){g=null}if(!g)continue;
    const [q,right,wr,e,unit]=g,dk=q+"|"+String(right);if(seen.has(dk))continue;
    if(M.add("g"+s+"_"+t+"_"+key+(made+1),s,t,q,right,wr,e,unit)){seen.add(dk);made++}}
  return made};
/* Jadval: har qatordan bitta savol; noto'g'ri variantlar shu ustunning boshqa qiymatlaridan (yoki poolf dan) */
M.table=function(s,t,key,rows,qf,af,ef,poolf){rows.forEach((row,i)=>{const right=af(row),r=M.rng(s+t+key+i);
  const pool=M.shuffle(r,(poolf?poolf(row):rows.map(af)).filter(x=>String(x)!==String(right)));
  M.add("g"+s+"_"+t+"_"+key+(i+1),s,t,qf(row),right,pool,ef?ef(row):[])})};
/* Qo'lda yozilgan savollar: rows = [[savol, to'g'ri, xato1, xato2, xato3, "izoh (ixtiyoriy)"], ...] */
M.facts=function(s,t,key,rows){rows.forEach((x,i)=>{const e=x[5]?(Array.isArray(x[5])?x[5]:[x[5]]):["To'g'ri javob: "+x[1]];
  M.add("g"+s+"_"+t+"_"+key+(i+1),s,t,x[0],x[1],x.slice(2,5),e)})};
/* Katta son: 6,02·10²³ ko'rinishida */
M.sci=(m,e)=>{while(Math.abs(m)>=10){m/=10;e++}while(m&&Math.abs(m)<1){m*=10;e--}return M.fmt(Math.round(m*1000)/1000)+"·10"+M.sup(String(e).replace("-","−"))};
window.MZ=M;
window.SIMPLEX=window.SIMPLEX||{};
})();
