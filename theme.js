// الوضع الفاتح والغامق: يتبع الجهاز حتى يختار المستخدم، ثم يتذكر اختياره
"use strict";
const Theme=(()=>{
const R=document.documentElement,sys=matchMedia("(prefers-color-scheme:dark)");let t=null;try{t=localStorage.getItem("theme")}catch(e){}
if(t=="dark"||t=="light")R.dataset.theme=t;
const dark=()=>R.dataset.theme?R.dataset.theme=="dark":sys.matches;
const inner=()=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${dark()?"M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5":"M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z"}"/></svg><span>${dark()?"الوضع الفاتح":"الوضع الغامق"}</span>`;
const paint=()=>document.querySelectorAll(".th").forEach(b=>b.innerHTML=inner());
document.addEventListener("click",e=>{if(!e.target.closest(".th"))return;R.dataset.theme=dark()?"light":"dark";try{localStorage.setItem("theme",R.dataset.theme)}catch(x){}paint()});
sys.addEventListener("change",paint);
return{button:()=>`<button type="button" class="th">${inner()}</button>`}})();
