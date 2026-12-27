// يحوّل الرقم والاسم والكنية إلى اسم البطاقة، ويتجاهل فروق الكتابة الصغيرة
"use strict";
const Card=(()=>{
const no=s=>String(s||"").toUpperCase().replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[^A-Z0-9]/g,"");
const word=s=>String(s||"").normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().replace(/ı/g,"i").replace(/[أإآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[^\p{L}]/gu,"");
const words=s=>String(s||"").trim().split(/\s+/).map(word).filter(Boolean);
async function id(n,first,last){const a=words(first)[0]||"",b=words(last).pop()||"",h=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(`aqsam|${no(n)}|${a}|${b}`));return[...new Uint8Array(h)].slice(0,16).map(x=>x.toString(16).padStart(2,"0")).join("")}
return{no,words,id,full:(n,name)=>id(n,name,name)}})();
