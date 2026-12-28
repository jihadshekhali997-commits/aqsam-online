// يحوّل الرقم الجامعي إلى اسم البطاقة، ويتجاهل المسافات والشرطات وحجم الأحرف
"use strict";
const Card=(()=>{
const no=s=>String(s||"").toUpperCase().replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[^A-Z0-9]/g,"");
async function id(n){const h=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("aqsam|"+no(n)));return[...new Uint8Array(h)].slice(0,16).map(x=>x.toString(16).padStart(2,"0")).join("")}
return{no,id}})();
