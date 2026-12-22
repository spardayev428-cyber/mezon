// Barcha video darslar uchun ovoz matnlarini yig'adi va tools/ovoz-matnlari.json ga yozadi.
// Ishlatish: node tools/ovoz_matnlari_yangila.js
// Qo'lda tuzatilgan matnlar (fayl nomi bir xil bo'lsa) saqlanib qoladi — ularni qayta yozmaydi.
// Fayl nomi ilovadagi bilan bir xil: audio/{dars}-{qadam}-{misol}-{qator}.mp3
const fs=require("fs"),path=require("path");
const root=path.join(__dirname,"..");
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");

// index.html ichidan "const NOMI={...}" blokini ajratib oladi (qatordagi qavslarni hisobga olib)
function block(name){
  const start=html.indexOf("const "+name+"=");if(start<0)throw new Error(name+" topilmadi");
  let i=html.indexOf("{",start),d=0,q=null;
  for(let k=i;k<html.length;k++){const c=html[k];
    if(q){if(c==="\\"){k++;continue}if(c===q)q=null;continue}
    if(c==='"'||c==="'"||c==="`"){q=c;continue}
    if(c==="{")d++;else if(c==="}"){d--;if(d===0)return new Function("return "+html.slice(i,k+1))()}}
  throw new Error(name+" yopilmadi")}
const LESSONS=block("LESSONS");

// Ekrandagi yozuvni ovoz uchun qulay matnga aylantiradi (belgilar → so'zlar)
const SUPW={"²":" kvadrat","³":" kub"};
function say(t){
  return t
   .replace(/(\d)\s*km\/soat/g,"$1 kilometr soatiga").replace(/(\d)\s*m\/s²/g,"$1 metr taqsim sekund kvadrat").replace(/(\d)\s*m\/s\b/g,"$1 metr sekundiga")
   .replace(/(\d)\s*km\b/g,"$1 kilometr").replace(/(\d)\s*kg\b/g,"$1 kilogramm").replace(/(\d)\s*sm\b/g,"$1 santimetr").replace(/(\d)\s*mm\b/g,"$1 millimetr")
   .replace(/(\d)\s*N\b/g,"$1 nyuton").replace(/(\d)\s*J\b/g,"$1 joul").replace(/(\d)\s*W\b/g,"$1 vatt").replace(/(\d)\s*s\b/g,"$1 sekund").replace(/(\d)\s*m\b/g,"$1 metr")
   .replace(/(\d)\s*g\/mol/g,"$1 gramm taqsim mol").replace(/(\d)\s*mol\b/g,"$1 mol").replace(/(\d)\s*l\b/g,"$1 litr").replace(/(\d)\s*g\b/g,"$1 gramm").replace(/\bM\(([^)]+)\)/g,"$1 ning molyar massasi")
   .replace(/log\s*₍?([₀-₉]+)₎?/g,(m,b)=>"logarifm, asosi "+[...b].map(c=>"₀₁₂₃₄₅₆₇₈₉".indexOf(c)).join("")+", ")
   .replace(/\blog/g,"logarifm ")
   .replace(/(\d+)\s*\/\s*(\d+)/g,"$2 dan $1")
   .replace(/√\s*\(?([^\s)]+)\)?/g,"$1 ning ildizi")
   .replace(/([A-Za-z0-9)])²/g,"$1 kvadrat").replace(/([A-Za-z0-9)])³/g,"$1 kub")
   .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,m=>" darajasi "+[...m].map(c=>"⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).join("")+",")
   .replace(/[₀-₉]/g,c=>" "+"₀₁₂₃₄₅₆₇₈₉".indexOf(c)+" ")
   .replace(/(\d)\s*%/g,"$1 foiz").replace(/%/g," foiz")
   .replace(/\s*[×·]\s*/g," karra ").replace(/(\d)\s*\*\s*(\d)/g,"$1 karra $2")
   .replace(/\s*≈\s*/g," taxminan ").replace(/\s*≠\s*/g," teng emas ").replace(/\s*≤\s*/g," kichik yoki teng ").replace(/\s*≥\s*/g," katta yoki teng ")
   .replace(/\s*=\s*/g," teng ").replace(/\s*\+\s*/g," plyus ")
   .replace(/(^|[\s(])[−-]\s*(\d)/g,"$1minus $2").replace(/(\S)\s+[−–]\s+(\S)/g,"$1 ayiruv $2").replace(/\s*[−]\s*/g," minus ")
   .replace(/(\d)\s*:\s*(\d)/g,"$1 bo'lingan $2").replace(/___/g,"… bo'sh joy …").replace(/→/g,", ").replace(/[«»"]/g,"")
   .replace(/\s{2,}/g," ").trim();
}
function lines(id){const L=LESSONS[id],out=[];
  [0,1].forEach(st=>(L.vid[st]||[]).forEach((x,i)=>out.push([`${id}-${st}-0-${i+1}`,x.say])));
  (L.ex||[]).forEach((e,ex)=>{const ls=e[1].split("\n"),res=e[2].replace(/^=\s*/,"");
    ["Misolni o'qiymiz: "+e[0],...ls,"Javob: "+res+"."].forEach((t,i)=>out.push([`${id}-2-${ex}-${i+1}`,t]))});
  ["Endi o'zingiz yechib ko'ring. Xato qilsangiz, men qadam-baqadam tushuntiraman.","Testdan oldin mavzuni o'z so'zlaringiz bilan yozib ko'ring. Keyin Testni boshlash tugmasini bosing."]
    .forEach((t,i)=>out.push([`${id}-3-0-${i+1}`,t]));
  return out.map(([k,raw])=>({file:`audio/${k}.mp3`,s:L.s,raw,text:say(raw)}))}

const jf=path.join(__dirname,"ovoz-matnlari.json");
const old=fs.existsSync(jf)?JSON.parse(fs.readFileSync(jf,"utf8")):[];
const keep=new Map(old.filter(x=>x.hand===true||!x.raw).map(x=>[x.file,x.text])); // eski qo'lda yozilganlar
const items=Object.keys(LESSONS).flatMap(lines).map(x=>keep.has(x.file)?{...x,text:keep.get(x.file),hand:true}:x);
fs.writeFileSync(jf,JSON.stringify(items,null,1));
console.log("Darslar:",Object.keys(LESSONS).length,"· ovoz qatorlari:",items.length,"· qo'lda saqlangan:",items.filter(x=>x.hand).length);
