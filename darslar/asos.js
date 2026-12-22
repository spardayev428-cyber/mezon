/* MEZON — DARSLAR: har bir mavzu uchun qisqa dars ma'lumoti. Ilova uni o'zi video-slaydlarga aylantiradi
   (1-video: mavzu, 2-video: hayotda, 3: misollar, 4: test). Ovoz: node tools/ovoz_matnlari_yangila.js → python tools/ovoz_yarat.py

   Yangi dars qo'shish — darslar/<fan>.js ichiga shu ko'rinishda:
   MZL("m",{                                  // fan: m f o i t b k
     natural:{                                // mavzu id (KURS rejasidagi bilan bir xil)
       title:"Natural sonlar", g:"÷",         // nomi va muqovadagi belgi
       hook:"Nega kerak — 1 gap",
       rows:[["Sarlavha","izoh"], ...],       // asosiy qoidalar (3–5 ta)
       f:[[["a","=","b"],"izoh","ovozda aytiladigan gap"]], // formula (ixtiyoriy)
       tip:"DTMda nimaga e'tibor berish",
       life:[["Qayerda","hayotiy misol"], ...],  // 3 ta
       ex:[["Savol","1-qadam\n2-qadam","= javob"], ...], // 3 ta misol
       one:"Bir gapda xulosa"
     }});                                                                       */
(function(){
"use strict";
const D=window.MZLD=window.MZLD||[];
window.MZL=function(s,o){for(const id in o)o[id].s=s;D.push(o)};
/* {jingalak qavs} ichidagi matn — inglizcha: ekranda qavssiz ko'rinadi, ovozda ingliz ovozi o'qiydi */
const B=s=>typeof s==="string"?s.replace(/[{}]/g,""):s;
window.MZSTRIP=B;
window.MZLB=function(x,id){
  const v0=[{t:"title",a:x.title,b:"Bugungi mavzu",say:"Salom! Bugungi mavzu: "+x.title+"."}];
  if(x.hook)v0.push({t:"title",a:"Nega kerak?",b:x.hook,say:x.hook});
  if(x.rows&&x.rows.length)v0.push({t:"list",cap:x.rowsCap||"Asosiy qoidalar",rows:x.rows,say:x.rowsSay||x.rows.map(r=>r[0]+" — "+r[1]).join(". ")+"."});
  (x.f||[]).forEach(f=>v0.push({t:"formula",p:f[0],b:f[1],say:f[2]||f[1]}));
  if(x.tip)v0.push({t:"title",a:"DTMda e'tibor bering",b:x.tip,say:"DTMda e'tibor bering: "+x.tip});
  const v1=[{t:"title",a:"Hayotda qayerda kerak?",b:x.title,say:"Endi bu bilim hayotda qayerda kerak bo'lishini ko'ramiz."}];
  (x.life||[]).forEach(l=>v1.push({t:"title",a:l[0],b:l[1],say:l[1]}));
  const fix=sc=>{const o={};for(const k in sc)o[k]=Array.isArray(sc[k])?sc[k].map(r=>Array.isArray(r)?r.map(B):B(r)):B(sc[k]);if(/[{}]/.test(sc.say))o.v=sc.say;return o};
  return {s:x.s,t:x.t||id,title:B(x.title),vid:[v0.map(fix),v1.map(fix)],one:B(x.one),ex:x.ex,life:(x.life||[]).map(l=>l.map(B)),g:x.g};
};
})();
