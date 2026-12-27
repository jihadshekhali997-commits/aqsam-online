// صفحة الطالب: قراءة واحدة من السيرفر لكل طلب، وثلاث قراءات في اليوم كحد أقصى لكل طالب على هذا الجهاز
"use strict";
const MAX=3,WRONG=10,$=s=>document.querySelector(s),esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const day=(d=new Date())=>{return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")},fd=s=>/^\d{4}-\d\d-\d\d$/.test(s||"")?s.split("-").reverse().join("/"):"";
const LS={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
// keep nothing from earlier days on the device
try{for(const k of Object.keys(localStorage))if(k.startsWith("stu/")&&LS.get(k)?.day!=day())localStorage.removeItem(k)}catch(e){}
const ST={F:["دوام وامتحان","ok","تحضر الدوام وتقدّم كل الامتحانات."],R:["معيد: دوام وامتحان","warn","تعيد المادة كاملة مع الدوام."],E:["امتحان فقط","exam","لا دوام عليك. تقدّم الامتحان النظري فقط."],P:["مشروع","ok","تتابعه مع المشرف."]};
let last={};
function form(m=""){$("#m").innerHTML=`<h1>موادي هذا الفصل</h1><p class="s">اكتب رقمك الجامعي واسمك وكنيتك بالأحرف اللاتينية، كما في قوائم القسم.</p><form id="f">${m?`<div class="note" role="alert">${esc(m)}</div>`:""}<label class="f">الرقم الجامعي<input name="no" dir="ltr" required maxlength="20" placeholder="ZR25-001" autocomplete="off" autocapitalize="characters" value="${esc(last.no)}"></label><div class="row"><label class="f">الاسم<input name="a" dir="ltr" required maxlength="60" autocomplete="off" value="${esc(last.a)}"></label><label class="f">الكنية<input name="b" dir="ltr" required maxlength="60" autocomplete="off" value="${esc(last.b)}"></label></div><button class="b p">عرض موادي</button></form><p class="h">لا يهم الفرق بين e وê أو s وş، ولا الأحرف الكبيرة.</p>`}
function card(c,x,saved){const L=Array.isArray(c.c)?c.c:[],n=k=>L.filter(q=>q.s==k).length,E=n("E"),left=MAX-x.n;
 $("#m").innerHTML=`<h1>أهلاً <span dir="auto">${esc(c.n)}</span></h1><p class="s">${esc(c.d)}، السنة ${esc(c.y)}، الفصل ${esc(c.t)}</p>
 ${c.m?`<div class="note ann">${esc(c.m)}</div>`:""}
 ${L.length?`<p class="sum"><b>${L.length}</b> مواد، <b>${L.reduce((a,q)=>a+(+q.k||0),0)}</b> كريديت${E?`، منها <b>${E}</b> امتحان فقط`:""}</p><ul class="cs">${L.map(q=>{const s=ST[q.s]||ST.F;return `<li class="${q.s=="E"?"ex":""}"><div><b>${esc(q.a)}</b>${q.u?`<small dir="ltr">${esc(q.u)}</small>`:""}${q.p?`<small>المدرس: <span dir="auto">${esc(q.p)}</span></small>`:""}</div><div class="r"><span class="tag ${s[1]}">${s[0]}</span><small>${s[2]}</small></div></li>`}).join("")}</ul>`:`<div class="note">لا توجد مواد مسجلة باسمك في هذا الفصل. راجع القسم.</div>`}
 <dl>${c.pr?`<dt>بداية الامتحان العملي</dt><dd>${fd(c.pr)}</dd>`:""}${c.ex?`<dt>بداية الامتحانات النهائية</dt><dd>${fd(c.ex)}</dd>`:""}<dt>آخر تعديل على موادك</dt><dd>${fd(x.at)}</dd></dl>
 <p class="s">${c.un?`إذا وجدت خطأ، راجع القسم قبل ${fd(c.un)}.`:"إذا وجدت خطأ، راجع القسم."}</p>
 <p class="h">${saved||(left>0?`يمكنك تحديث هذه الصفحة ${left==1?"مرة واحدة":left==2?"مرتين":left+" مرات"} اليوم.`:"استعملت التحديثات الثلاثة لليوم. تبقى هذه النسخة ظاهرة حتى منتصف الليل.")}</p><button class="b" id="back">خروج</button>`;scrollTo(0,0)}
async function get(id){const C=window.CONFIG,base=C.emulator?`http://${C.emulator.db.join(":")}`:"https://firestore.googleapis.com",a=new AbortController(),t=setTimeout(()=>a.abort(),15000);
 try{const r=await fetch(`${base}/v1/projects/${C.projectId}/databases/(default)/documents/cards/${id}?key=${encodeURIComponent(C.apiKey)}`,{signal:a.signal,cache:"no-store"});if(r.status==404)return null;if(!r.ok)throw new Error(r.status==429?"quota":"server");const d=await r.json();return{c:JSON.parse(d.fields.v.stringValue),at:d.updateTime?day(new Date(d.updateTime)):""}}finally{clearTimeout(t)}}
document.addEventListener("submit",async e=>{e.preventDefault();const f=e.target,b=f.querySelector("button");last=Object.fromEntries(new FormData(f));b.disabled=true;b.textContent="جارٍ البحث…";
 const id=await Card.id(last.no,last.a,last.b),k="stu/"+id,x=LS.get(k),w=LS.get("stu/wrong")||{day:day(),n:0};
 if(x&&x.n>=MAX)return card(x.c,x);
 if(w.n>=WRONG)return form("محاولات غير صحيحة كثيرة من هذا الجهاز اليوم. راجع القسم للتأكد من كتابة اسمك.");
 try{const r=await get(id);if(!r){LS.set("stu/wrong",{day:day(),n:w.n+1});return form("الرقم أو الاسم أو الكنية غير صحيح، أو لم ينشر القسم المواد بعد. إذا تكرر ذلك، راجع القسم.")}
  const y={...r,day:day(),n:(x?.n||0)+1};LS.set(k,y);card(y.c,y)}
 catch(z){if(x)return card(x.c,x,"لا يوجد اتصال الآن. هذه آخر نسخة محفوظة اليوم.");form(z.message=="quota"?"الخدمة مشغولة اليوم. جرّب غداً.":"لا يوجد اتصال بالسيرفر. تحقق من الإنترنت ثم أعد المحاولة.")}});
document.addEventListener("click",e=>{if(e.target.id=="back"){last={};form()}});
/YOUR-/.test((window.CONFIG?.projectId||"YOUR-"))?$("#m").innerHTML="<h1>الصفحة غير جاهزة بعد</h1>":form();
