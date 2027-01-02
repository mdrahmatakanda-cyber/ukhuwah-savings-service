'use strict';
/* উখুয়া সেভিং এন্ড সার্ভিস — সমিতি ম্যানেজমেন্ট */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const BN='০১২৩৪৫৬৭৮৯';
const bn=n=>String(n).replace(/\d/g,d=>BN[d]);
const money=n=>bn(Math.round(n).toLocaleString('en-IN'));
const taka=n=>money(n)+' টাকা';
const MONTHS=['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
const MSHORT=['জানু.','ফেব্রু.','মার্চ','এপ্রি.','মে','জুন','জুলাই','আগ.','সেপ্টে.','অক্টো.','নভে.','ডিসে.'];
const METHODS={cash:'নগদ টাকা',bkash:'বিকাশ',nagad:'নগদ',bank:'ব্যাংক'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const thisMonth=()=>today().slice(0,7);
const monthLabel=ym=>{const[y,m]=ym.split('-').map(Number);return MONTHS[m-1]+' '+bn(y)};
const dateLabel=ds=>{if(!ds)return'';const[y,m,d]=ds.split('-').map(Number);return bn(d)+' '+MONTHS[m-1]+' '+bn(y)};
function addMonths(ym,n){let[y,m]=ym.split('-').map(Number);m+=n;while(m>12){m-=12;y++}while(m<1){m+=12;y--}return y+'-'+String(m).padStart(2,'0')}
function monthsBetween(a,b){const[y1,m1]=a.split('-').map(Number),[y2,m2]=b.split('-').map(Number);return (y2-y1)*12+(m2-m1)}
/* টাকার অঙ্ক কথায় */
function amountWords(n){n=Math.round(n);if(n===0)return'শূন্য';
 const ones=['','এক','দুই','তিন','চার','পাঁচ','ছয়','সাত','আট','নয়','দশ','এগারো','বারো','তেরো','চৌদ্দ','পনেরো','ষোলো','সতেরো','আঠারো','উনিশ','বিশ','একুশ','বাইশ','তেইশ','চব্বিশ','পঁচিশ','ছাব্বিশ','সাতাশ','আটাশ','উনত্রিশ','ত্রিশ','একত্রিশ','বত্রিশ','তেত্রিশ','চৌত্রিশ','পঁয়ত্রিশ','ছত্রিশ','সাঁইত্রিশ','আটত্রিশ','উনচল্লিশ','চল্লিশ','একচল্লিশ','বিয়াল্লিশ','তেতাল্লিশ','চুয়াল্লিশ','পঁয়তাল্লিশ','ছেচল্লিশ','সাতচল্লিশ','আটচল্লিশ','উনপঞ্চাশ','পঞ্চাশ','একান্ন','বাহান্ন','তিপ্পান্ন','চুয়ান্ন','পঞ্চান্ন','ছাপ্পান্ন','সাতান্ন','আটান্ন','উনষাট','ষাট','একষট্টি','বাষট্টি','তেষট্টি','চৌষট্টি','পঁয়ষট্টি','ছেষট্টি','সাতষট্টি','আটষট্টি','উনসত্তর','সত্তর','একাত্তর','বাহাত্তর','তিয়াত্তর','চুয়াত্তর','পঁচাত্তর','ছিয়াত্তর','সাতাত্তর','আটাত্তর','উনআশি','আশি','একাশি','বিরাশি','তিরাশি','চুরাশি','পঁচাশি','ছিয়াশি','সাতাশি','আটাশি','উননব্বই','নব্বই','একানব্বই','বিরানব্বই','তিরানব্বই','চুরানব্বই','পঁচানব্বই','ছিয়ানব্বই','সাতানব্বই','আটানব্বই','নিরানব্বই'];
 function two(x){return ones[x]}
 function three(x){const h=Math.floor(x/100),r=x%100;return (h?ones[h]+' শো':'')+(h&&r?' ':'')+(r?two(r):'')}
 let out='';
 const crore=Math.floor(n/10000000);n%=10000000;
 const lakh=Math.floor(n/100000);n%=100000;
 const thou=Math.floor(n/1000);n%=1000;
 if(crore)out+=three(crore)+' কোটি ';
 if(lakh)out+=two(lakh)+' লক্ষ ';
 if(thou)out+=two(thou)+' হাজার ';
 if(n)out+=three(n);
 return out.trim()}
/* icons */
const P={home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
users:'<circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><path d="M16 5.4a3.2 3.2 0 0 1 0 5.9M17.8 15.4c1.5.7 2.4 2.2 2.7 4.6"/>',
wallet:'<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18"/><circle cx="16.8" cy="14.8" r="1.1" fill="currentColor" stroke="none"/>',
chart:'<path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
check:'<path d="m4.5 12.5 5 5 10-11"/>',
bell:'<path d="M18 9a6 6 0 1 0-12 0c0 6-2.5 7-2.5 7h17S18 15 18 9"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
receipt:'<path d="M6 3h12v18l-2-1.5L14 21l-2-1.5L10 21l-2-1.5L6 21z"/><path d="M9 8h6M9 12h6"/>',
back:'<path d="M15 5l-7 7 7 7"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>',
edit:'<path d="M16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1 1-4z"/>',
trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
phone:'<path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2"/>',
msg:'<path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z"/>',
print:'<path d="M7 8V3h10v5"/><rect x="4" y="8" width="16" height="8" rx="2"/><path d="M7 13h10v8H7z"/>',
share:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>',
scale:'<path d="M12 3v18M5 21h14M12 6H5m7 0h7"/><path d="M5 6l-2.5 6a3.5 3.5 0 0 0 5 0zM19 6l-2.5 6a3.5 3.5 0 0 0 5 0z"/>',
trend:'<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
heart:'<path d="M12 20.5S4 15.5 4 9.8A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8c0 5.7-8 10.7-8 10.7z"/>',
hand:'<path d="M7 11V5.5a1.8 1.8 0 0 1 3.6 0V10m0-5.5v-1a1.8 1.8 0 0 1 3.6 0V10m0-5a1.8 1.8 0 0 1 3.6 0v6m0-3a1.8 1.8 0 0 1 3.6 0v4a7 7 0 0 1-7 7h-1a7 7 0 0 1-6-3.4L4 12.5c-.6-1.2.8-2.4 2-1.7L7 11.5"/>',
gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/>',
book:'<path d="M5 3h13a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5z"/><path d="M5 3v18M9 8h6"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/>',
download:'<path d="M12 4v11m0 0 4.5-4.5M12 15 7.5 10.5M4 20h16"/>',
lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>',
finger:'<path d="M2 12C2 6.5 6.5 2 12 2a10 10 0 0 1 8 4"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M21.8 16c.2-2 .13-5.35 0-6"/><path d="M9 6.8a6 6 0 0 1 9 5.2c0 .47 0 1.17-.02 2"/>',
check2:'<path d="m4.5 12.5 5 5 10-11"/>',
wa:'<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5z"/><path d="M9.2 8.8c.2 3.2 2.8 5.8 6 6l1.3-1.8-2.7-1.2-1 .9a6.4 6.4 0 0 1-2-2l.9-1-1.2-2.7z"/>',
user:'<circle cx="12" cy="8" r="3.6"/><path d="M5 20.5c.8-3.6 3.4-5.5 7-5.5s6.2 1.9 7 5.5"/>'};
const icon=(n,s=21)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${P[n]||''}</svg>`;
const AVA=[['#dff2e9','var(--green)'],['#ffe9cf','#a05a12'],['#e2ecfd','#2b5cb8'],['#fde3e7','var(--rose-ink)'],['#ece5fb','#6b4bb8'],['#fdf0d7','#9a7422']];
const avaStyle=no=>{const c=AVA[(no-1)%AVA.length];return `background:${c[0]};color:${c[1]}`};
const DAYS=['রবিবার','সোমবার','মঙ্গলবার','বুধবার','বৃহস্পতিবার','শুক্রবার','শনিবার'];
const todayLabel=()=>DAYS[new Date().getDay()]+', '+dateLabel(today());
function methodLabel(x){if(!x)return'';let t=METHODS[x.method]||x.method||'';
 if(x.method==='bank'&&x.bankName)t+=' · '+x.bankName;
 if((x.method==='bkash'||x.method==='nagad')&&x.fromNumber)t+=' · '+bn(x.fromNumber);
 return t}
function avaHtml(m,size){const st=size?`width:${size}px;height:${size}px;font-size:${Math.round(size*.38)}px;`:''; 
 if(m&&m.photo)return `<div class="ava" style="${st}padding:0;overflow:hidden"><img src="${m.photo}" alt="" style="width:100%;height:100%;object-fit:cover"></div>`;
 return `<div class="ava" style="${m?avaStyle(m.no):''};${st}">${m?bn(m.no):'?'}</div>`}
/* ছবির একটাই উৎস: সদস্য রেকর্ডের photo। প্রোফাইল/সেটিংস/আবেদনের ছবি
   শুধু তার অনুলিপি — যেখান থেকেই বদল হোক, সব জায়গায় একই ছবি। */
const memberPhoto=m=>m?.photo||'';
function ownMember(){return profile?.member_id?memberById(profile.member_id):null}
function ownPhoto(){const m=ownMember();
 return memberPhoto(m)||profile?.photo||(isSuper()?set().adminPhoto:'')||''}
function applicationPhoto(a){const m=a?.memberId?memberById(a.memberId):null;
 return memberPhoto(m)||a?.photo||''}
/* ছবি বদল: সদস্য রেকর্ডে বসিয়ে সব অনুলিপি মিলিয়ে সঙ্গে সঙ্গে সার্ভারে */
async function setMemberPhoto(memberId,dataUrl){
 const m=memberById(memberId);if(!m)return false;
 m.photo=dataUrl||'';m.photoAt=Date.now();
 S.applications.forEach(a=>{if(a.memberId===memberId)a.photo=m.photo});
 if(m.isAdminMember)S.settings.adminPhoto=m.photo;
 const own=profile&&profile.member_id===memberId;
 if(own){profile.photo=m.photo;cacheProfile()}
 save();render();
 let ok=true;
 if(ONLINE&&session){
  ok=await flushSync();
  try{const q=own?'id=eq.'+session.user.id:'member_id=eq.'+encodeURIComponent(memberId);
   const r=await api('/rest/v1/profiles?'+q,{method:'PATCH',
    body:JSON.stringify({photo:m.photo||null})});
   if(own&&!r.ok)ok=false}catch(e){if(own)ok=false}}
 return ok}
/* ছবি ছোট করে রাখা (প্রোফাইল/স্বাক্ষর) */
function compressImage(file,maxPx,quality,keepPng){return new Promise((res,rej)=>{
 const img=new Image();const url=URL.createObjectURL(file);
 img.onload=()=>{try{const k=Math.min(1,maxPx/Math.max(img.width,img.height));
  const c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.width*k));c.height=Math.max(1,Math.round(img.height*k));
  const x=c.getContext('2d');if(!keepPng){x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height)}
  x.drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);
  res(c.toDataURL(keepPng?'image/png':'image/jpeg',quality))}catch(e){rej(e)}};
 img.onerror=rej;img.src=url})}
let photoPickTarget=null;
function pickPhoto(target){photoPickTarget=target;
 let inp=document.getElementById('photo-file');
 if(!inp){inp=document.createElement('input');inp.type='file';inp.id='photo-file';inp.accept='image/*';inp.style.display='none';
  inp.onchange=async()=>{const f=inp.files[0];inp.value='';if(!f)return;
   try{const d=await compressImage(f,photoPickTarget==='signature'?700:420,.82,photoPickTarget==='signature');
    onPhotoPicked(photoPickTarget,d)}catch(e){toast('ছবি নেওয়া যায়নি। আবার চেষ্টা করুন')}};
  document.body.appendChild(inp)}
 inp.click()}
function onPhotoPicked(target,dataUrl){
 if(target==='signup'){signupPhoto=dataUrl;const el=document.getElementById('au-photo-prev');
  if(el)el.innerHTML=`<img src="${dataUrl}" alt="">`;return}
 if(target==='member-form'){memberFormPhoto=dataUrl;const el=document.getElementById('mf-photo-prev');
  if(el)el.innerHTML=`<img src="${dataUrl}" alt="">`;return}
 if(target==='app-edit'){appEditPhoto=dataUrl;const el=document.getElementById('ae-photo-prev');
  if(el)el.innerHTML=`<img src="${dataUrl}" alt="">`;return}
 if(target==='own-photo'){saveOwnPhoto(dataUrl);return}
 if(target==='own-edit'){ownEditPhoto=dataUrl;const el=document.getElementById('oe-photo-prev');
  if(el)el.innerHTML=`<img src="${dataUrl}" alt="">`;return}
 if(target==='admin-photo'){(async()=>{ensureAdminMember();
   const m=ownMember()||S.members.find(x=>x.isAdminMember);
   if(m){const ok=await setMemberPhoto(m.id,dataUrl);
    toast(ok?'ছবি সেভ হয়েছে':'ছবি এই ফোনে সেভ হয়েছে')}
   else{S.settings.adminPhoto=dataUrl;save();render();toast('ছবি সেভ হয়েছে')}})();return}
 if(target==='signature'){S.settings.signature=dataUrl;save();toast('স্বাক্ষর সেভ হয়েছে');openSettingsSection='signature';render();return}
}
let signupPhoto='',memberFormPhoto='',appEditPhoto='';
/* মাধ্যম অনুযায়ী বাড়তি ঘর: ব্যাংক হলে ব্যাংকের নাম, বিকাশ/নগদ হলে কোন নম্বর থেকে */
function methodExtraHtml(prefix,x){x=x||{};
 return `<div id="${prefix}-bankwrap" style="display:${x.method==='bank'?'block':'none'}">${field('ব্যাংকের নাম',inp(prefix+'-bankname',x.bankName||'',''))}</div>
 <div id="${prefix}-fromwrap" style="display:${x.method==='bkash'||x.method==='nagad'?'block':'none'}">${field('কোন নম্বর থেকে পাঠিয়েছেন (ঐচ্ছিক)',inp(prefix+'-fromnumber',x.fromNumber||'','inputmode="tel"'))}</div>`}
function methodChanged(prefix,method){const b=document.getElementById(prefix+'-bankwrap'),f=document.getElementById(prefix+'-fromwrap');
 if(b)b.style.display=method==='bank'?'block':'none';
 if(f)f.style.display=(method==='bkash'||method==='nagad')?'block':'none'}
function methodExtraVal(prefix){return{bankName:val(prefix+'-bankname'),fromNumber:val(prefix+'-fromnumber')}}
function methodSelectX(id,prefix,val2){return `<select id="${id}" onchange="methodChanged('${prefix}',this.value)">${Object.entries(METHODS).map(([k,v])=>`<option value="${k}" ${k===(val2||'cash')?'selected':''}>${v}</option>`).join('')}</select>`}
/* ---------- data layer ---------- */
const KEY='ukhuwah-samiti-v1';
function defaultState(){return{
 settings:{orgName:'উখুয়া সেভিং এন্ড সার্ভিস',orgNameEn:'UKHUWAH SAVINGS & SERVICE',arabicName:'صندوق الأخوة للإدخار والخدمة',purpose:'কয়েকজন সাথী মিলে নিয়মিত সঞ্চয় করে যৌথভাবে বিনিয়োগের মাধ্যমে নিজেদের অর্থনৈতিকভাবে উন্নত করা এবং অর্জিত লাভের একটি অংশ জনসেবায় ব্যয় করা। সদস্যদের নিয়মিত সঞ্চয় একটি যৌথ কল্যাণ তহবিলে জমা হয়, সৎ ও নিরাপদ বিনিয়োগে সদস্যদের আর্থিক উপকার হয় এবং লাভের নির্দিষ্ট অংশ সমাজকল্যাণ ও জনসেবায় ব্যয় হয়।',perShare:500,windowStart:1,windowEnd:18,lateFeeOn:false,lateFee:0,publicPct:10,
  cashierName:'',cashierNumber:'',qardOn:false,pin:null,signature:'',adminPhoto:'',adminName:'',adminWhatsapp:'01752005057',
  accounts:{bkash:{name:'',number:''},nagad:{name:'',number:''},bank:{name:'',number:''}}},
 members:[],deposits:[],entries:[],investments:[],invTx:[],distributions:[],profitLedger:[],loans:[],notices:[],applications:[],depApps:[],messages:[],
 heads:{income:['বিনিয়োগ লাভ','অনুদান','অন্যান্য আয়'],expense:['অফিস খরচ','যাতায়াত','ছাপা ও কাগজ','অন্যান্য খরচ'],service:['গরিব সহায়তা','শিক্ষা সহায়তা','চিকিৎসা সহায়তা','অন্যান্য সেবা']},
 counters:{member:1,receipt:1},demo:false,bin:[]}}
let S;
try{S=JSON.parse(localStorage.getItem(KEY))||defaultState()}catch(e){S=defaultState()}
if(!S.settings)S=defaultState();
{const d=defaultState();S.settings={...d.settings,...S.settings,accounts:{...d.settings.accounts,...(S.settings.accounts||{})}};
['members','deposits','entries','investments','invTx','distributions','profitLedger','loans','notices','bin','applications','depApps','messages'].forEach(k=>{if(!Array.isArray(S[k]))S[k]=[]});
if(!S.settings.orgNameEn)S.settings.orgNameEn=d.settings.orgNameEn;
if(!S.settings.adminWhatsapp)S.settings.adminWhatsapp=d.settings.adminWhatsapp;
S.heads={...d.heads,...(S.heads||{})};S.counters={...d.counters,...(S.counters||{})}}
/* পুরনো ফাঁকা নম্বর (১২, ১৩…) থাকলে শুরুতেই ১..N করে নেওয়া হয় —
   renumberMembers নিচে সংজ্ঞায়িত, তাই প্রথম render-এর আগেই ডাকা হয় init-এ */
/* সদস্য নম্বর সবসময় ১..N — যতজন সদস্য, নম্বর তত পর্যন্তই।
   টেস্ট সদস্য মুছলে ফাঁক বন্ধ হয়ে যায়, নতুন সদস্য পায় N+1। */
function renumberMembers(){
 const sorted=[...S.members].sort((a,b)=>
  String(a.joinDate||'').localeCompare(String(b.joinDate||''))
  ||(+a.no||9999)-(+b.no||9999)
  ||String(a.id).localeCompare(String(b.id)));
 let changed=false;
 sorted.forEach((m,i)=>{if(m.no!==i+1){m.no=i+1;changed=true}});
 const next=S.members.length+1;
 if(S.counters.member!==next){S.counters.member=next;changed=true}
 return changed}
/* রসিদ নম্বর এখন ১ থেকে — আগের সব নম্বর বাদ।
   পুরনো জমা তারিখ অনুযায়ী (একই তারিখে পুরনো নম্বর অনুযায়ী) ১..N হয়,
   নতুন জমা পায় N+1, জমা মুছলে ফাঁক বন্ধ হয়ে আবার ১..N।
   receiptSeq ক্রম ধরে রাখে, তাই পরে তারিখ বদলালেও নম্বর নড়ে না।
   জমার তথ্য/টাকা একদমই মোছা হয় না — শুধু পুরনো নম্বর বদলায়। */
function renumberReceipts(){
 const chrono=(a,b)=>String(a.date||'').localeCompare(String(b.date||''))
  ||(+a.receiptNo||9999)-(+b.receiptNo||9999)
  ||String(a.id).localeCompare(String(b.id));
 const withSeq=S.deposits.filter(d=>+d.receiptSeq>0)
  .sort((a,b)=>(+a.receiptSeq)-(+b.receiptSeq)||chrono(a,b));
 const legacy=S.deposits.filter(d=>!(+d.receiptSeq>0)).sort(chrono);
 const sorted=[...withSeq,...legacy];
 let changed=false;
 const byId={};
 sorted.forEach((d,i)=>{
  if(d.receiptNo!==i+1){d.receiptNo=i+1;changed=true}
  if(d.receiptSeq!==i+1){d.receiptSeq=i+1;changed=true}
  byId[d.id]=d.receiptNo});
 const next=S.deposits.length+1;
 if(S.counters.receipt!==next){S.counters.receipt=next;changed=true}
 /* জমার আবেদন ও মেসেজেও বর্তমান নম্বরটাই থাকবে, পুরনোটা নয় */
 (S.depApps||[]).forEach(a=>{
  if(a.depositId&&byId[a.depositId]&&a.receiptNo!==byId[a.depositId]){
   a.receiptNo=byId[a.depositId];changed=true}});
 (S.messages||[]).forEach(m=>{
  if(m.depositId&&byId[m.depositId]&&typeof m.body==='string'){
   const body=m.body.replace(/রসিদ [০-৯]+/,'রসিদ '+bn(byId[m.depositId]));
   if(body!==m.body){m.body=body;changed=true}}});
 /* বিনে থাকা জমার পুরনো নম্বর দেখানো হবে না; ফিরিয়ে আনলে নতুন ক্রমে বসবে */
 (S.bin||[]).forEach(b=>{
  if(b.kind==='deposit'&&b.data&&typeof b.detail==='string'
   &&/রসিদ [০-৯]+/.test(b.detail)){
   b.detail=b.data.forMonth?monthLabel(b.data.forMonth):'';changed=true}});
 return changed}
function save(forceAll){renumberMembers();renumberReceipts();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){try{toast('ফোনে জায়গা কম — তথ্য সার্ভারে পাঠানো হচ্ছে')}catch(_){}}
 /* forceAll হলেও আগের snapshot মুছা যাবে না — নইলে কোন রেকর্ড মুছেছে তা বোঝা যায় না,
    সার্ভারে DELETE-ই যেত না আর পুরনো তথ্য আবার ফিরে আসত */
 if(typeof scheduleSync==='function')scheduleSync()}
const set=()=>S.settings;
const activeMembers=()=>S.members.filter(m=>m.status==='active');
const totalShares=()=>activeMembers().reduce((a,m)=>a+ +m.shares,0);
const memberById=id=>S.members.find(m=>m.id===id);
const memberDeposits=id=>S.deposits.filter(d=>d.memberId===id);
const memberPaid=id=>memberDeposits(id).reduce((a,d)=>a+ +d.amount,0);
function memberDue(m,upto=thisMonth()){
 const join=(m.joinDate||today()).slice(0,7);
 const end=m.status==='left'&&m.leftDate?m.leftDate.slice(0,7):upto;
 const n=Math.max(0,monthsBetween(join,end)+1);
 const per=+m.shares*+set().perShare, expected=n*per, paid=memberPaid(m.id);
 const dueMonths=[];let rem=paid;
 for(let i=0;i<n;i++){const ym=addMonths(join,i);const alloc=Math.min(per,Math.max(0,rem));rem-=alloc;
  if(per-alloc>0)dueMonths.push({ym,amount:per-alloc});}
 const nowYm=thisMonth(),todayD=+today().slice(8,10);
 const lateMonths=dueMonths.filter(x=>x.ym<nowYm||(x.ym===nowYm&&todayD>+set().windowEnd)).length;
 const lateFee=set().lateFeeOn?lateMonths*+set().lateFee:0;
 return{months:n,per,expected,paid,lateFee,lateMonths,due:Math.max(0,expected-paid)+lateFee,advance:Math.max(0,paid-expected),dueMonths,
  monthsBehind:dueMonths.length}}
const totalDue=()=>activeMembers().reduce((a,m)=>a+memberDue(m).due,0);
const collectedFor=ym=>S.deposits.filter(d=>d.forMonth===ym).reduce((a,d)=>a+ +d.amount,0);
const sum=(arr,f)=>arr.reduce((a,x)=>a+f(x),0);
function fundTotal(){
 const dep=sum(S.deposits,d=>+d.amount);
 const inc=sum(S.entries.filter(e=>e.type==='income'),e=>+e.amount);
 const exp=sum(S.entries.filter(e=>e.type!=='income'),e=>+e.amount);
 const prof=sum(S.invTx.filter(t=>t.type==='profit'),t=>+t.amount)-sum(S.invTx.filter(t=>t.type==='loss'),t=>+t.amount);
 return dep+inc+prof-exp}
function balanceByMethod(){
 const b={cash:0,bkash:0,nagad:0,bank:0};
 const add=(m,v)=>{if(b[m]===undefined)b[m]=0;b[m]+=v};
 S.deposits.forEach(d=>add(d.method,+d.amount));
 S.entries.forEach(e=>add(e.method,e.type==='income'?+e.amount:-+e.amount));
 S.investments.forEach(i=>add(i.method||'cash',-+i.amount));
 S.invTx.forEach(t=>add(t.method||'cash',t.type==='loss'?-+t.amount:+t.amount));
 S.loans.forEach(l=>{add(l.method||'cash',-+l.amount);l.repayments.forEach(r=>add(r.method||'cash',+r.amount))});
 return b}
const investedOut=()=>sum(S.investments.filter(i=>!i.closed),i=>+i.amount)-sum(S.invTx.filter(t=>t.type==='return'),t=>+t.amount);
const profitTotal=()=>sum(S.invTx.filter(t=>t.type==='profit'),t=>+t.amount)-sum(S.invTx.filter(t=>t.type==='loss'),t=>+t.amount);
const serviceBalance=()=>sum(S.distributions,d=>+d.publicAmt)+sum(S.entries.filter(e=>e.type==='service-income'),e=>+e.amount)-sum(S.entries.filter(e=>e.type==='service'),e=>+e.amount);
const loanOutstanding=l=>+l.amount-sum(l.repayments,r=>+r.amount);
function waLink(mobile,text){let n=String(mobile||'').replace(/\D/g,'');if(n.startsWith('0'))n='88'+n;else if(n.startsWith('1')&&n.length===10)n='880'+n;return `https://wa.me/${n}?text=${encodeURIComponent(text)}`}
function dueReminder(m){const d=memberDue(m);return `আসসালামু আলাইকুম ${m.name}, ${set().orgName}-এ আপনার বকেয়া ${taka(d.due)} (${bn(d.monthsBehind)} মাস)। অনুগ্রহ করে জমা দিন। জাযাকাল্লাহু খাইরান।`}
/* ---------- ui helpers ---------- */
function friendlyError(e,fallback){
 const m=String(e?.message||e||'');
 if(/[\u0980-\u09FF]/.test(m))return m; /* ইতিমধ্যে বাংলায় হলে 그대로 */
 if(/invalid login|invalid credentials/i.test(m))return 'ইমেইল বা পাসওয়ার্ড মেলেনি';
 if(/already registered|already exists|user.*exists/i.test(m))return 'এই ইমেইলে আগেই হিসাব আছে';
 if(/password.*(least|short|weak)|weak password/i.test(m))return 'পাসওয়ার্ড আরো বড় ও শক্ত দিন';
 if(/invalid email|unable to validate email/i.test(m))return 'ঠিক ইমেইল লিখুন';
 if(/only admin/i.test(m))return 'শুধু সুপার অ্যাডমিন সব মুছতে পারবেন';
 if(/rate limit|too many/i.test(m))return 'অনেকবার চেষ্টা হয়েছে। একটু পরে আবার চেষ্টা করুন';
 if(/failed to fetch|network|load failed/i.test(m))return 'ইন্টারনেট সংযোগ পাওয়া যাচ্ছে না। সংযোগ দেখে আবার চেষ্টা করুন';
 return fallback||'সমস্যা হয়েছে। আবার চেষ্টা করুন'}
function toast(msg){$('#toast-root').innerHTML=`<div class="toast">${esc(msg)}</div>`;setTimeout(()=>$('#toast-root').innerHTML='',2600)}
function openSheet(html){const p=document.getElementById('sync-pill');if(p)p.style.display='none';
 /* শিট খোলা অবস্থায় ব্যাক চাপলে আগে শিট বন্ধ হবে, পেজ বদলাবে না */
 if(!$('#modal-root').innerHTML&&typeof history!=='undefined')
  try{history.pushState({ukhSheet:1},'',location.href)}catch(e){}
 $('#modal-root').innerHTML=`<div class="overlay" onclick="if(event.target===this)closeSheet()"><div class="sheet"><div class="grab"></div>${html}</div></div>`}
function closeSheet(){$('#modal-root').innerHTML='';const p=document.getElementById('sync-pill');if(p&&typeof ONLINE!=='undefined'&&ONLINE&&session)p.style.display='block'}
function confirmBox(title,body,okLabel,onOk){
 openSheet(`<h3>${esc(title)}</h3>${body?`<p style="color:#55655a;font-size:14.5px;line-height:1.7">${esc(body)}</p>`:''}
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn danger" id="cf-ok">${esc(okLabel)}</button></div>`);
 $('#cf-ok').onclick=()=>{closeSheet();onOk()}}
const field=(label,inner)=>`<label>${label.replace(/\s*\(ঐচ্ছিক\)/,' <span class="opt-small">ঐচ্ছিক</span>')}</label>${inner}`;
const inp=(id,val='',attrs='')=>`<input id="${id}" value="${esc(val)}" ${attrs}>`;
function methodSelect(id,val='cash'){return `<select id="${id}">${Object.entries(METHODS).map(([k,v])=>`<option value="${k}" ${k===val?'selected':''}>${v}</option>`).join('')}</select>`}
function monthSelect(id,val){const opts=[];for(let i=-11;i<=2;i++){const ym=addMonths(thisMonth(),i);opts.push(`<option value="${ym}" ${ym===val?'selected':''}>${monthLabel(ym)}</option>`)}return `<select id="${id}">${opts.join('')}</select>`}
const val=id=>document.getElementById(id)?.value.trim()??'';
const num=id=>parseFloat(val(id).replace(/[০-৯]/g,d=>BN.indexOf(d)).replace(/[^0-9.]/g,''))||0;
const zeroCls=v=>+v===0?' class="zero-amt"':'';
function dateField(id,valStr){const v=valStr||today();const[y,m,d]=v.split('-').map(Number);const cy=new Date().getFullYear();
 const days=Array.from({length:31},(_,i)=>`<option value="${i+1}" ${i+1===d?'selected':''}>${bn(i+1)}</option>`).join('');
 const mons=MSHORT.map((mn,i)=>`<option value="${i+1}" ${i+1===m?'selected':''}>${mn}</option>`).join('');
 const yrs=Array.from({length:12},(_,i)=>cy+1-i).map(yy=>`<option value="${yy}" ${yy===y?'selected':''}>${bn(yy)}</option>`).join('');
 return `<div class="datepick"><input type="hidden" id="${id}" value="${v}"><select aria-label="দিন" onchange="syncDate('${id}')">${days}</select><select aria-label="মাস" onchange="syncDate('${id}')">${mons}</select><select aria-label="বছর" onchange="syncDate('${id}')">${yrs}</select></div>`}
function syncDate(id){const h=document.getElementById(id);const sel=h.parentElement.querySelectorAll('select');
 const dim=new Date(+sel[2].value,+sel[1].value,0).getDate();const d=Math.min(+sel[0].value,dim);
 h.value=sel[2].value+'-'+String(sel[1].value).padStart(2,'0')+'-'+String(d).padStart(2,'0')}
function monthFilter(valStr,onchange,allowEmpty){const opts=[];
 if(allowEmpty)opts.push(`<option value="" ${!valStr?'selected':''}>সব মাস</option>`);
 for(let i=1;i>=-23;i--){const ym=addMonths(thisMonth(),i);opts.push(`<option value="${ym}" ${ym===valStr?'selected':''}>${monthLabel(ym)}</option>`)}
 return `<select onchange="${onchange}">${opts.join('')}</select>`}
function emptyState(msg,action=''){return `<div class="empty">${icon('book',34)}<div>${esc(msg)}</div>${action?`<div class="empty-act">${action}</div>`:''}</div>`}
function pageHead(title,extra=''){return `<div class="pagehead"><button class="back" onclick="history.back()">${icon('back',20)}</button><h2>${esc(title)}</h2><div class="sp">${extra}</div></div>`}
function bottomNav(active){
 const item=(route,ic,label)=>`<a href="#/${route}" class="${active===route?'on':''}">${icon(ic)}<span>${label}</span></a>`;
 const centre=viewOnly()?`<a class="fab" href="#/depapp" aria-label="জমার আবেদন">${icon('plus',26)}</a>`
  :`<a class="fab" href="#/collect" aria-label="জমা নিন">${icon('plus',26)}</a>`;
 return `<nav class="bottom">${item('home','home','হোম')}${item('members','users','সদস্য')}
 ${centre}${item('deposits','wallet','জমা')}${item('reports','chart','রিপোর্ট')}</nav>`}
function shell(active,inner){return `<div class="wrap">${inner}</div>${bottomNav(active)}`}
function download(name,content,type='text/csv;charset=utf-8'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+content],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
const csvCell=v=>`"${String(v??'').replace(/"/g,'""')}"`;
/* ---------- recycle bin ---------- */
const BIN_KINDS={member:'সদস্য',deposit:'জমা',entry:'আয়-ব্যয়',investment:'বিনিয়োগ',invTx:'লাভ/ক্ষতি',distribution:'লাভ বণ্টন',loan:'করযে হাসানা',repayment:'করয ফেরত',notice:'নোটিশ/সভা',head:'খাত',message:'মেসেজ'};
function toBin(kind,label,detail,data,extra={}){S.bin.unshift({id:uid(),kind,label,detail,deletedAt:today(),data,extra});save()}
function binDelete(kind,id){
 const lists={member:'members',deposit:'deposits',entry:'entries',investment:'investments',invTx:'invTx',distribution:'distributions',loan:'loans',notice:'notices',message:'messages'};
 const list=S[lists[kind]];const i=list.findIndex(x=>x.id===id);if(i<0)return;
 const item=list[i];let label=BIN_KINDS[kind],detail='';
 if(kind==='member'){label=item.name;detail='সদস্য '+bn(item.no)+' · '+bn(item.shares)+' শেয়ার'}
 if(kind==='deposit'){const m=memberById(item.memberId);label=(m?m.name:'সদস্য')+' — '+taka(item.amount);detail='রসিদ '+bn(item.receiptNo)+' · '+monthLabel(item.forMonth)}
 if(kind==='entry'){label=item.head+' — '+taka(item.amount);detail=dateLabel(item.date)}
 if(kind==='investment'){label=item.name+' — '+taka(item.amount);detail=dateLabel(item.date)}
 if(kind==='invTx'){const p=S.investments.find(x=>x.id===item.projectId);label=(p?p.name:'বিনিয়োগ')+' — '+taka(item.amount);detail=(item.type==='profit'?'লাভ':item.type==='loss'?'ক্ষতি':'মূলধন ফেরত')+' · '+dateLabel(item.date)}
 if(kind==='distribution'){label='লাভ বণ্টন — '+taka(item.total);detail=dateLabel(item.date)}
 if(kind==='loan'){const m=memberById(item.memberId);label=(m?m.name:'সদস্য')+' — '+taka(item.amount);detail=dateLabel(item.date)}
 if(kind==='notice'){label=item.title;detail=(item.type==='meeting'?'সভা':'নোটিশ')+' · '+dateLabel(item.date)}
 if(kind==='message'){label=item.title;detail=dateLabel(item.date)}
 list.splice(i,1);
 /* related records travel with the item so restore is complete */
 let extra={};
 if(kind==='member'){extra.deposits=S.deposits.filter(d=>d.memberId===id);S.deposits=S.deposits.filter(d=>d.memberId!==id);
  extra.profitLedger=S.profitLedger.filter(p=>p.memberId===id);S.profitLedger=S.profitLedger.filter(p=>p.memberId!==id);
  extra.loans=S.loans.filter(l=>l.memberId===id);S.loans=S.loans.filter(l=>l.memberId!==id)}
 if(kind==='investment'){extra.invTx=S.invTx.filter(t=>t.projectId===id);S.invTx=S.invTx.filter(t=>t.projectId!==id)}
 if(kind==='distribution'){extra.profitLedger=S.profitLedger.filter(p=>p.distId===id);S.profitLedger=S.profitLedger.filter(p=>p.distId!==id)}
 toBin(kind,label,detail,item,extra);save();toast('রিসাইকেল বিনে পাঠানো হয়েছে');render()}
function askBinDelete(kind,id,title){confirmBox('ডিলিট করবেন?',title+' রিসাইকেল বিনে যাবে। সেখান থেকে ফিরিয়ে আনা যাবে।','ডিলিট',async()=>{
 binDelete(kind,id);
 /* সদস্য মুছলে যুক্ত ব্যবহারকারী হিসাবও কাটার সুযোগ */
 if(kind==='member'&&ONLINE&&isAdmin()){
  try{const r=await api('/rest/v1/profiles?member_id=eq.'+encodeURIComponent(id)+'&select=id,name,email,status');
   const rows=r.ok?await r.json():[];
   const u=rows.find(x=>x.id!==session?.user?.id&&x.status!=='blocked');
   if(u)confirmBox('ব্যবহারকারী হিসাবও ডিলিট করবেন?',
    (u.name||u.email)+' — লগইন বন্ধ হয়ে যাবে।','ডিলিট',
    ()=>deleteUserAccount(u.id))}catch(e){}}})}
function restoreBin(binId){const i=S.bin.findIndex(b=>b.id===binId);if(i<0)return;const b=S.bin[i];
 const lists={member:'members',deposit:'deposits',entry:'entries',investment:'investments',invTx:'invTx',distribution:'distributions',loan:'loans',notice:'notices',message:'messages'};
 if(b.kind==='head'){if(!S.heads[b.extra.headType].includes(b.data))S.heads[b.extra.headType].push(b.data)}
 else if(b.kind==='repayment'){const l=S.loans.find(x=>x.id===b.extra.loanId);if(l)l.repayments.push(b.data)}
 else{S[lists[b.kind]].push(b.data);
  Object.entries(b.extra||{}).forEach(([k,arr])=>{if(Array.isArray(arr)&&S[k])S[k].push(...arr)})}
 S.bin.splice(i,1);save();toast('ফিরিয়ে আনা হয়েছে');render()}
function purgeBin(binId){confirmBox('সম্পূর্ণ ডিলিট?','এটি আর ফিরিয়ে আনা যাবে না।','সম্পূর্ণ ডিলিট',()=>{S.bin=S.bin.filter(b=>b.id!==binId);save();toast('সম্পূর্ণ ডিলিট হয়েছে');render()})}
function emptyBin(){confirmBox('বিন খালি করবেন?','বিনের সবকিছু সম্পূর্ণ ডিলিট হয়ে যাবে। আর ফিরিয়ে আনা যাবে না।','সব ডিলিট',()=>{S.bin=[];save();toast('বিন খালি হয়েছে');render()})}
function deleteHead(type,head){S.heads[type]=S.heads[type].filter(h=>h!==head);toBin('head',head,'খাত',head,{headType:type});toast('রিসাইকেল বিনে পাঠানো হয়েছে');render()}
function deleteRepayment(loanId,repId){const l=S.loans.find(x=>x.id===loanId);if(!l)return;const i=l.repayments.findIndex(r=>r.id===repId);if(i<0)return;
 const r=l.repayments.splice(i,1)[0];const m=memberById(l.memberId);
 toBin('repayment',(m?m.name:'সদস্য')+' — '+taka(r.amount),'করয ফেরত · '+dateLabel(r.date),r,{loanId});toast('রিসাইকেল বিনে পাঠানো হয়েছে');render()}
const rowActions=(editFn,delFn)=>viewOnly()?'':`<button class="iconbtn" onclick="${editFn}" aria-label="সম্পাদনা">${icon('edit',17)}</button><button class="iconbtn" onclick="${delFn}" aria-label="ডিলিট">${icon('trash',17)}</button>`;
/* ---------- সিকিউরিটি লক: ফিঙ্গারপ্রিন্ট + পিন ---------- */
/* ফিঙ্গারপ্রিন্ট এই ডিভাইসেই থাকে, প্রত্যেক ব্যবহারকারীর জন্য আলাদা।
   ফোনের নিজের পিনও ফিঙ্গারপ্রিন্টের জানালাতেই কাজ করে — আলাদা পিন সেট করা লাগে না।
   অ্যাপের ৪ সংখ্যার পিন চাইলে অতিরিক্ত হিসেবে রাখা যায়। */
const LOCK_KEY='ukhuwah-lock-v1';
function lockStore(){try{return JSON.parse(localStorage.getItem(LOCK_KEY))||{}}catch(e){return{}}}
function lockSave(o){try{localStorage.setItem(LOCK_KEY,JSON.stringify(o))}catch(e){}}
const lockUserKey=()=>(typeof session!=='undefined'&&session?.user?.id)||(typeof profile!=='undefined'&&profile?.email)||'local';
function fingerRec(){const r=lockStore()[lockUserKey()];return r&&r.credId?r:null}
const fingerOn=()=>!!fingerRec()?.enabled;
const pinLockOn=()=>!!(set().pinOn&&set().pin);
const lockEnabled=()=>fingerOn()||pinLockOn();
const b64u=buf=>btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const unb64u=str=>{str=str.replace(/-/g,'+').replace(/_/g,'/');while(str.length%4)str+='=';return Uint8Array.from(atob(str),c=>c.charCodeAt(0))};
const randBytes=n=>crypto.getRandomValues(new Uint8Array(n));
async function fingerAvailable(){
 try{return !!(window.PublicKeyCredential&&navigator.credentials&&
  await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())}catch(e){return false}}
async function registerFinger(){
 const email=(typeof session!=='undefined'&&session?.user?.email)||(typeof profile!=='undefined'&&profile?.email)||'';
 const name=(typeof profile!=='undefined'&&profile?.name)||email||set().orgName;
 const cred=await navigator.credentials.create({publicKey:{
  challenge:randBytes(32),
  rp:{name:set().orgName,id:location.hostname},
  user:{id:new TextEncoder().encode(lockUserKey()),name:email||name,displayName:name},
  pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],
  authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'preferred'},
  timeout:60000,attestation:'none'}});
 if(!cred)throw new Error('no-cred');
 const store=lockStore();
 store[lockUserKey()]={credId:b64u(cred.rawId),enabled:true,email};
 lockSave(store);return true}
async function verifyFinger(){
 const rec=fingerRec();if(!rec)return false;
 const cred=await navigator.credentials.get({publicKey:{
  challenge:randBytes(32),rpId:location.hostname,timeout:60000,userVerification:'required',
  allowCredentials:[{type:'public-key',id:unb64u(rec.credId),transports:['internal']}]}});
 return !!cred&&b64u(cred.rawId)===rec.credId}
let pinEntry='',pinStep=0,pinFirst='',fingerAutoTried=false,fingerBusy=false,pinMode=false,lockSuccess=false;
function unlockNow(){pinEntry='';pinStep=0;pinMode=false;lockSuccess=false;fingerAutoTried=false;sessionStorage.setItem('unlocked','1');render()}
function showPinPad(){pinMode=true;pinEntry='';viewLock()}
function hidePinPad(){pinMode=false;pinEntry='';viewLock()}
function lockTap(e){
 if(!fingerOn()||pinMode||fingerBusy||lockSuccess)return;
 if(e.target.closest('button,a,input,select,textarea'))return;
 fingerUnlock()}
function viewLock(){
 const finger=fingerOn(),pin=set().pin,first=!pin&&!finger;
 const showPad=first||pinMode||!finger;
 $('#app').innerHTML=`<div class="lock" onclick="lockTap(event)">
 <img src="icon-512.png" alt="">
 <h1>${esc(set().orgName)}</h1>
 ${lockSuccess?`<div class="finger-wrap ok"><span class="finger-ring"></span><span class="finger-ring r2"></span>
  <button class="finger-btn ok" aria-label="খুলেছে">${icon('check2',52)}</button></div>
  <p class="lock-label">খুলেছে</p>`
 :finger&&!showPad?`<div class="finger-wrap"><span class="finger-ring"></span><span class="finger-ring r2"></span>
  <button class="finger-btn" id="finger-btn" onclick="fingerUnlock()" aria-label="ফিঙ্গারপ্রিন্ট দিন">${icon('finger',58)}</button></div>
  <p class="lock-label">ফিঙ্গারপ্রিন্ট দিন</p>`
 :`<p class="lock-label">${first?(pinStep===0?'পিন সেট করুন':'আবার পিন দিন'):'পিন দিন'}</p>`}
 ${showPad&&!lockSuccess?`<div class="pin-dots">${[0,1,2,3].map(i=>`<i class="${pinEntry.length>i?'full':''}"></i>`).join('')}</div>
 <div class="pad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button onclick="pinPress('${n}')">${bn(n)}</button>`).join('')}
 <span></span>
 <button onclick="pinPress('0')">${bn(0)}</button>
 <button class="fn" onclick="pinPress('del')">মুছুন</button></div>`:''}
 <div id="pin-err" class="err lock-err"></div>
 <div class="lock-links">
 ${finger&&pin&&!showPad&&!lockSuccess?'<button class="lock-link" onclick="showPinPad()">পিন দিয়ে খুলুন</button>':''}
 ${finger&&showPad&&!first?'<button class="lock-link" onclick="hidePinPad()">ফিঙ্গারপ্রিন্ট দিয়ে খুলুন</button>':''}
 ${ONLINE&&!lockSuccess?'<button class="lock-link" onclick="logout()">লগআউট</button>':''}
 </div></div>`;
 /* অ্যাপ খোলার সঙ্গে সঙ্গেই একবারই ফিঙ্গারপ্রিন্টের জানালা — দেরি নয়, বারবার নয় */
 if(finger&&!showPad&&!fingerAutoTried&&!lockSuccess){
  fingerAutoTried=true;
  requestAnimationFrame(()=>fingerUnlock(true))}}
async function fingerUnlock(auto){
 if(fingerBusy||lockSuccess)return;fingerBusy=true;
 const btn=document.getElementById('finger-btn');if(btn)btn.classList.add('busy');
 try{
  if(await verifyFinger()){
   fingerBusy=false;lockSuccess=true;viewLock();
   setTimeout(unlockNow,320);return}
  throw new Error('mismatch');
 }catch(e){
  fingerBusy=false;
  const b=document.getElementById('finger-btn');if(b)b.classList.remove('busy');
  const err=document.getElementById('pin-err');
  /* ব্রাউজার নিজে থেকে জানালা না খুললে (চাপ ছাড়া অনুমতি নেই)
     কোনো ভুল লেখা নয় — স্ক্রিনে যেকোনো জায়গায় চাপ দিলেই খুলবে */
  if(err&&!auto)err.textContent='ফিঙ্গারপ্রিন্ট মেলেনি। আবার চেষ্টা করুন'}}
function pinPress(k){
 if(k==='del')pinEntry=pinEntry.slice(0,-1);else if(pinEntry.length<4)pinEntry+=k;
 if(pinEntry.length===4){
  if(!set().pin&&!fingerOn()){
   if(pinStep===0){pinFirst=pinEntry;pinEntry='';pinStep=1;viewLock();return}
   if(pinEntry===pinFirst){S.settings.pin=pinEntry;S.settings.pinOn=true;save();toast('পিন সেট হয়েছে');unlockNow();return}
   pinEntry='';pinStep=0;viewLock();$('#pin-err').textContent='পিন মেলেনি, আবার দিন';return}
  if(set().pin&&pinEntry===set().pin){unlockNow();return}
  pinEntry='';viewLock();$('#pin-err').textContent='ভুল পিন';return}
 viewLock()}
function securityLockRows(){
 const on=lockEnabled(),f=fingerOn(),p=pinLockOn();
 return `<div class="switch"><span>সিকিউরিটি লক</span>
  <button class="tgl ${on?'on':''}" onclick="toggleSecurityLock()" aria-label="সিকিউরিটি লক"></button></div>
  <div class="btnrow"><button class="btn soft" onclick="changePinForm()">${icon('lock',16)} ${set().pin?'অ্যাপের পিন বদলান':'অ্যাপের পিন সেট করুন'}</button></div>`}
async function toggleSecurityLock(){
 openSettingsSection='other';const y=window.scrollY;
 if(lockEnabled()){ /* বন্ধ করতে আগে যাচাই */
  let ok=false;
  if(fingerOn()){try{ok=await verifyFinger()}catch(e){ok=false}}
  if(!ok&&pinLockOn()){confirmPinSheet(()=>disableSecurityLock(y));return}
  if(!ok){toast('যাচাই হয়নি, লক বন্ধ করা যায়নি');return}
  disableSecurityLock(y);return}
 /* চালু করা */
 if(await fingerAvailable()){
  try{
   await registerFinger();
   if(set().pin)S.settings.pinOn=true;
   save();toast('সিকিউরিটি লক চালু হয়েছে — ফিঙ্গারপ্রিন্ট বা ফোনের পিনে খুলবে');
   render();window.scrollTo(0,y);return;
  }catch(e){toast('ফিঙ্গারপ্রিন্ট সেট হয়নি। আবার চেষ্টা করুন অথবা অ্যাপের পিন সেট করুন');
   render();window.scrollTo(0,y);return}}
 if(set().pin){S.settings.pinOn=true;save();toast('এই ফোনে ফিঙ্গারপ্রিন্ট নেই — পিন লক চালু হয়েছে');render();window.scrollTo(0,y);return}
 toast('এই ফোনে ফিঙ্গারপ্রিন্ট নেই — অ্যাপের পিন সেট করুন');
 render();window.scrollTo(0,y);changePinForm()}
function disableSecurityLock(y){
 const store=lockStore();delete store[lockUserKey()];lockSave(store);
 S.settings.pinOn=false;save();closeSheet();
 toast('সিকিউরিটি লক বন্ধ হয়েছে');render();window.scrollTo(0,y||0)}
function confirmPinSheet(done){
 openSheet(`<h3>পিন দিয়ে যাচাই করুন</h3>
 ${field('অ্যাপের পিন (৪ সংখ্যা)',inp('lock-confirm-pin','','inputmode="numeric" maxlength="4" type="password"'))}
 <div id="lock-confirm-err" class="err"></div>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="if(val('lock-confirm-pin')===set().pin){window.__lockDone&&window.__lockDone()}else{document.getElementById('lock-confirm-err').textContent='ভুল পিন'}">যাচাই করুন</button></div>`);
 window.__lockDone=done}
function memberSelfForm(){
 openSheet(`<h3>সদস্য নিজের হিসাব</h3>
 ${field('সদস্য নম্বর',inp('ms-no','','inputmode="numeric"'))}
 ${field('মোবাইলের শেষ ৪ সংখ্যা',inp('ms-last','','inputmode="numeric" maxlength="4"'))}
 <div id="ms-err" class="err"></div>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="memberSelfView()">দেখুন</button></div>`)}
function memberSelfView(){
 const no=parseInt(val('ms-no')),last=val('ms-last');
 const m=S.members.find(x=>x.no===no&&String(x.mobile||'').replace(/\D/g,'').endsWith(last)&&last.length===4);
 if(!m){$('#ms-err').textContent='সদস্য নম্বর বা মোবাইল মেলেনি';return}
 const d=memberDue(m),profit=sum(S.profitLedger.filter(p=>p.memberId===m.id),p=>+p.amount);
 const deps=[...memberDeposits(m.id)].sort((a,b)=>b.date.localeCompare(a.date));
 openSheet(`<h3>${esc(m.name)}</h3><div style="color:var(--muted);font-size:13px">সদস্য ${bn(m.no)} · ${bn(m.shares)} শেয়ার</div>
 <div class="stat3"><div class="stat"><div class="v">${money(d.paid)}</div><div class="l">মোট জমা টাকা</div></div>
 <div class="stat"><div class="v" style="color:${d.due?'var(--rose-ink)':'var(--green)'}">${money(d.due)}</div><div class="l">বকেয়া টাকা</div></div>
 <div class="stat"><div class="v">${money(profit)}</div><div class="l">লাভ পেয়েছেন</div></div></div>
 <div class="sect"><h3>রসিদ</h3></div>
 ${deps.length?deps.map(x=>`<div class="row"><div><div class="nm">${taka(x.amount)}</div><div class="sm">রসিদ ${bn(x.receiptNo)} · ${monthLabel(x.forMonth)}</div></div><div class="amt"><div class="sm">${dateLabel(x.date)}</div></div></div>`).join(''):emptyState('কোনো জমা নেই')}
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বন্ধ করুন</button></div>`)}
/* ---------- dashboard ---------- */
function dueRow(m){const d=memberDue(m);return `<a class="row" href="#/member/${m.id}">
 ${avaHtml(m)}
 <div><div class="nm">${esc(m.name)}</div><div class="sm">সদস্য ${bn(m.no)}</div></div>
 <div class="amt">${taka(d.due)}<br><span class="badge due">বাকি</span></div></a>`}
function viewHome(){
 const ym=thisMonth(),target=totalShares()*+set().perShare,collected=collectedFor(ym);
 const pct=target?Math.min(100,Math.round(collected/target*100)):0;
 const dueMembers=activeMembers().filter(m=>memberDue(m).due>0).sort((a,b)=>memberDue(b).due-memberDue(a).due);
 const C=2*Math.PI*30;
 const bars=[];for(let i=5;i>=0;i--){const m=addMonths(ym,-i);bars.push({ym:m,amt:collectedFor(m)})}
 const maxBar=Math.max(target,...bars.map(b=>b.amt),1);
 const menu=[['inbox','msg','ইনবক্স'],['profile','user','আমার প্রোফাইল'],['entries','scale','আয়-ব্যয়'],['investments','trend','বিনিয়োগ'],['profit','wallet','লাভ বণ্টন'],['service','heart','জনসেবা'],
  ...(set().qardOn?[['qard','hand','করযে হাসানা']]:[]),['notices','bell','নোটিশ ও সভা'],['purpose','book','উদ্দেশ্য'],
  ...(viewOnly()?[]:[['bin','trash','রিসাইকেল বিন']]),['settings','gear','সেটিংস']];
 $('#app').innerHTML=shell('home',`
 <div class="head"><img src="icon-192.png" alt="">
  <div><h1>${esc(set().orgName)}</h1><div class="sub">${todayLabel()}</div></div>
  <a class="bell" href="#/inbox" aria-label="ইনবক্স">${icon('bell',21)}${unreadCount()?`<span class="dot">${bn(unreadCount())}</span>`:''}</a></div>
 ${profileStrip()}
 <div class="bento">
  <div class="tile fund"><div class="lab">মোট ফান্ড</div><div class="big"><span id="fund-amt" data-val="${Math.round(fundTotal())}">${money(fundTotal())}</span> <small>টাকা</small></div>
   <div class="fundrow"><div class="fundmeta">${bn(activeMembers().length)} সদস্য<br>${bn(totalShares())} শেয়ার</div>
   <div class="ring"><svg width="74" height="74"><circle cx="37" cy="37" r="30" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="8"/>
   <circle class="arc" id="ring-arc" cx="37" cy="37" r="30" fill="none" stroke="#f0c25e" stroke-width="8" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-off="${C*(1-pct/100)}"/></svg>
   <div class="pct">${bn(pct)}%<small>আদায়</small></div></div></div></div>
  <div class="tile peach"><div class="lab">এই মাসে আদায়</div><div class="big">${money(collected)}</div></div>
  <a class="tile rose" href="#/due"><div class="lab">মোট বকেয়া</div><div class="big">${money(totalDue())}</div></a>
 </div>
 <div class="card"><div class="chartlab"><span>মাসিক আদায়</span><b>এই মাসে ${money(collected)} / ${money(target)} টাকা</b></div>
  <div class="chart">${bars.map((b,i)=>`<div class="bar ${i===5?'cur':''}"><em>${b.amt?money(b.amt):''}</em><i class="${b.amt?'':'bar-empty'}" style="height:${b.amt?Math.max(8,b.amt/maxBar*52):5}px"></i><span>${MSHORT[+b.ym.slice(5)-1]}</span></div>`).join('')}</div></div>
 <div class="quick">
  ${viewOnly()?`<a class="q1" href="#/depapp">${icon('plus')}জমার আবেদন</a>`:`<a class="q1" href="#/collect">${icon('plus')}জমা</a>`}
  <a class="q2" href="#/members">${icon('users')}সদস্য</a>
  <a class="q3" href="#/due">${icon('clock')}বকেয়া</a>
  <a class="q4" href="#/deposits">${icon('receipt')}রসিদ</a></div>
 <div class="sect"><h3>এই মাসে বাকি</h3><a href="#/due">সব দেখুন →</a></div>
 <div class="card flush">${dueMembers.length?dueMembers.slice(0,5).map(dueRow).join(''):emptyState('কারো বাকি নেই')}</div>
 <div class="sect"><h3>আরো</h3></div>
 <div class="menu-grid">${menu.map(([r,ic,l])=>`<a href="#/${r}" style="position:relative">${icon(ic,23)}${l}${r==='inbox'&&unreadCount()?`<span class="menu-badge">${bn(unreadCount())}</span>`:''}</a>`).join('')}</div>
 ${installPromptEvent&&!isInstalledApp()?`<div class="install-banner"><img src="icon-192.png" alt="">
 <div style="flex:1;font-size:14px;font-weight:600">অ্যাপ ইন্সটল করুন</div>
 <button class="btn sm gold" onclick="doInstall()">ইন্সটল করুন</button></div>`:''}`);
 animateDashboard()}
/* ---------- members ---------- */
let memberQuery='',memberShow=50;
function viewMembers(){
 const q=memberQuery.trim();
 const list=S.members.filter(m=>!q||m.name.includes(q)||String(m.no)===q||String(m.mobile||'').includes(q))
  .sort((a,b)=>a.no-b.no);
 $('#app').innerHTML=shell('members',`
 ${pageHead('সদস্য',viewOnly()?'':`<button class="btn sm" onclick="memberForm()">${icon('plus',16)} নতুন সদস্য</button>`)}
 <div class="btnrow no-print" style="margin:0 0 12px"><button class="btn soft" onclick="printMembers()">${icon('print',16)} সদস্য তালিকা ছাপুন</button></div>
 <div class="searchbar">${icon('search',19)}<input placeholder="নাম, নম্বর বা মোবাইল খুঁজুন" value="${esc(memberQuery)}" oninput="memberQuery=this.value;memberShow=50;viewMembers();const i=document.querySelector('.searchbar input');i.focus();i.setSelectionRange(i.value.length,i.value.length)">${memberQuery?'<button class="clear" onclick="memberQuery=\'\';viewMembers()">×</button>':''}</div>
 <div class="card flush">${list.length?list.slice(0,memberShow).map(m=>{const d=memberDue(m);return `<a class="row member-row" href="#/member/${m.id}">
  ${avaHtml(m)}
  <div style="flex:1;min-width:0"><div class="nm">${esc(m.name)}${m.isAdminMember?' <span class="badge ok">সুপার অ্যাডমিন</span>':''}${m.status==='left'?' <span class="badge grey">ছেড়েছেন</span>':''}</div>
  <div class="sm">সদস্য ${bn(m.no)} · ${bn(m.shares)} শেয়ার</div></div>
  <div class="amt">${d.due?`<span style="color:var(--rose-ink)">${taka(d.due)}</span> <span class="badge due">বাকি</span>`:`<span class="badge ok">পরিশোধিত</span>`}</div>
</a>`}).join(''):emptyState('কোনো সদস্য নেই',viewOnly()?'':`<button class="btn sm" onclick="memberForm()">${icon('plus',15)} নতুন সদস্য</button>`)}
 ${list.length>memberShow?`<div style="padding:12px 0"><button class="btn soft" onclick="memberShow+=50;viewMembers()">আরো দেখুন (${bn(list.length-memberShow)} বাকি)</button></div>`:''}</div>`)}
function memberForm(id){if(viewOnly())return;
 const m=id?memberById(id):{name:'',mobile:'',shares:1,joinDate:today(),nominee:'',address:'',status:'active',photo:''};
 memberFormPhoto=m.photo||'';
 openSheet(`<h3>${id?'সদস্য সম্পাদনা':'নতুন সদস্য'}</h3>
 <div class="photo-pick"><div class="photo-prev" id="mf-photo-prev">${m.photo?`<img src="${m.photo}" alt="">`:icon('user',30)}</div>
 <button type="button" class="btn soft sm" onclick="pickPhoto('member-form')">ছবি দিন</button></div>
 ${field('নাম *',inp('mf-name',m.name))}
 <div class="set-2col"><div>${field('মোবাইল',inp('mf-mobile',m.mobile,'inputmode="tel"'))}</div>
 <div>${field('শেয়ার সংখ্যা *',inp('mf-shares',m.shares,'inputmode="numeric" type="number" min="1"'))}</div></div>
 ${field('যোগদানের তারিখ',dateField('mf-join',m.joinDate))}
 ${field('নমিনি (ঐচ্ছিক)',inp('mf-nominee',m.nominee))}
 ${field('ঠিকানা (ঐচ্ছিক)',inp('mf-address',m.address))}
 ${id?field('অবস্থা',`<select id="mf-status"><option value="active" ${m.status==='active'?'selected':''}>চলমান</option><option value="left" ${m.status==='left'?'selected':''}>ছেড়েছেন</option></select>`):''}
 <div id="mf-err" class="err"></div>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="saveMember('${id||''}')">সেভ করুন</button></div>
 ${id?`<div class="btnrow"><button class="btn danger" onclick="closeSheet();askBinDelete('member','${id}','${esc(m.name)}')">${icon('trash',16)} ডিলিট</button></div>`:''}`)}
function saveMember(id){
 const name=val('mf-name'),shares=parseInt(val('mf-shares'));
 if(!name){$('#mf-err').textContent='নাম দিন';return}
 if(!shares||shares<1){$('#mf-err').textContent='শেয়ার সংখ্যা ঠিক দিন';return}
 const data={name,mobile:val('mf-mobile'),shares,joinDate:val('mf-join')||today(),nominee:val('mf-nominee'),address:val('mf-address'),photo:memberFormPhoto||''};
 let savedId=id;
 if(id){const m=memberById(id);const photoChanged=(m.photo||'')!==data.photo;
  Object.assign(m,data);if(photoChanged)m.photoAt=Date.now();
  m.status=val('mf-status');if(m.status==='left'&&!m.leftDate)m.leftDate=today();if(m.status==='active')m.leftDate='';
  S.applications.forEach(a=>{if(a.memberId===id)a.photo=m.photo||''});
  if(m.isAdminMember)S.settings.adminPhoto=m.photo||'';
  if(profile&&profile.member_id===id){profile.photo=m.photo||'';cacheProfile()}}
 else{savedId=uid();S.members.push({id:savedId,no:S.counters.member++,...data,photoAt:data.photo?Date.now():0,status:'active'})}
 save();closeSheet();toast('সেভ হয়েছে');render();
 /* ছবিসহ সব বদল সঙ্গে সঙ্গে সার্ভারে — অন্যরা তখনই দেখতে পাবেন */
 if(ONLINE&&session){flushSync().then(()=>{
   if(data.photo)api('/rest/v1/profiles?member_id=eq.'+encodeURIComponent(savedId),
    {method:'PATCH',body:JSON.stringify({photo:data.photo})}).catch(()=>{})})}}
let ownEditPhoto='';
function ownEditForm(){
 const m=ownMember();if(!m)return;
 ownEditPhoto=memberPhoto(m);
 openSheet(`<h3>আমার তথ্য</h3>
 <div class="photo-pick"><div class="photo-prev" id="oe-photo-prev">${ownEditPhoto?`<img src="${ownEditPhoto}" alt="">`:icon('user',30)}</div>
 <button type="button" class="btn soft sm" onclick="pickPhoto('own-edit')">ছবি দিন</button></div>
 ${field('নাম *',inp('oe-name',m.name))}
 ${field('মোবাইল',inp('oe-mobile',m.mobile||'','inputmode="tel"'))}
 ${field('ঠিকানা',inp('oe-address',m.address||''))}
 <div id="oe-err" class="err"></div>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="saveOwnInfo()">সেভ করুন</button></div>`)}
async function saveOwnInfo(){
 const m=ownMember();if(!m)return;
 const name=val('oe-name');
 if(!name){$('#oe-err').textContent='নাম দিন';return}
 m.name=name;m.mobile=val('oe-mobile');m.address=val('oe-address');
 if((m.photo||'')!==ownEditPhoto){m.photo=ownEditPhoto;m.photoAt=Date.now()}
 S.applications.forEach(a=>{if(a.memberId===m.id)
  Object.assign(a,{name:m.name,mobile:m.mobile,address:m.address,photo:m.photo||''})});
 if(m.isAdminMember)S.settings.adminPhoto=m.photo||'';
 if(profile){profile.name=name;profile.mobile=m.mobile;profile.photo=m.photo||'';cacheProfile()}
 save();closeSheet();render();
 let ok=true;
 if(ONLINE&&session){
  ok=await flushSync();
  try{const r=await api('/rest/v1/profiles?id=eq.'+session.user.id,{method:'PATCH',
   body:JSON.stringify({name,mobile:m.mobile,photo:m.photo||null})});
   if(!r.ok)ok=false}catch(e){ok=false}}
 toast(ok?'সেভ হয়েছে':'এই ফোনে সেভ হয়েছে');render()}
function viewMember(id){viewProfile(id)}
/* সবার একই প্রোফাইল: সুপার অ্যাডমিন, ক্যাশিয়ার, সদস্য */
function viewProfile(memberId){
 const own=!memberId;
 const m=own?(profile?.member_id?memberById(profile.member_id):null):memberById(memberId);
 if(!own&&!m){location.hash='#/members';return}
 const isOwnProfile=own||(profile?.member_id&&profile.member_id===memberId);
 const roleTxt=isSuper()?'সুপার অ্যাডমিন':profile?.role==='cashier'?'ক্যাশিয়ার':'সদস্য';
 const photo=own?ownPhoto():memberPhoto(m);
 const dispName=own?(m?.name||profile?.name||set().adminName||roleTxt):m.name;
 let inner=`${pageHead(own?'আমার প্রোফাইল':'সদস্যের প্রোফাইল',(!own&&!viewOnly())?rowActions(`memberForm('${memberId}')`,`askBinDelete('member','${memberId}','${esc(m.name)}')`):(own&&m?`<button class="iconbtn" onclick="${viewOnly()?'ownEditForm()':`memberForm('${m.id}')`}" aria-label="সম্পাদনা">${icon('edit',17)}</button>`:''))}
 <div class="card profile-card">
  <div class="profile-photo">${photo?`<img src="${photo}" alt="">`:`<span>${esc([...String(dispName).trim()][0]||'স')}</span>`}
  ${isOwnProfile?`<button class="photo-edit" onclick="pickPhoto('own-photo')" aria-label="ছবি বদলান">${icon('edit',15)}</button>`:''}</div>
  <div class="profile-name">${esc(dispName)}</div>
  <div class="profile-sub">${own?roleTxt+' · ':''}${m?`সদস্য নং ${bn(m.no)} · ${bn(m.shares)} শেয়ার`:'সদস্য হিসাব যুক্ত নেই'}</div>
  ${m&&m.mobile?`<div class="sm">মোবাইল ${bn(m.mobile)}</div>`:''}
  ${own&&profile?.email?`<div class="sm">${esc(profile.email)}</div>`:''}
  ${m?`<div class="sm">যোগদান ${dateLabel(m.joinDate)}${m.nominee?' · নমিনি: '+esc(m.nominee):''}</div>
  ${m.address?`<div class="sm">${esc(m.address)}</div>`:''}`:''}
 </div>`;
 if(m){
  const d=memberDue(m),profit=sum(S.profitLedger.filter(x=>x.memberId===m.id),x=>+x.amount);
  const deps=[...memberDeposits(m.id)].sort((a,b)=>b.date.localeCompare(a.date)||b.receiptNo-a.receiptNo);
  const thisPaid=sum(deps.filter(x=>x.forMonth===thisMonth()),x=>+x.amount);
  const loans=S.loans.filter(l=>l.memberId===m.id&&loanOutstanding(l)>0);
  inner+=`<div class="stat3"><div class="stat"><div class="v">${money(d.paid)}</div><div class="l">মোট জমা</div></div>
  <div class="stat"><div class="v" style="color:${d.due?'var(--rose-ink)':'var(--green)'}">${money(d.due)}</div><div class="l">বকেয়া${d.monthsBehind?' ('+bn(d.monthsBehind)+' মাস)':''}</div></div>
  <div class="stat"><div class="v">${money(profit)}</div><div class="l">লাভ পেয়েছেন</div></div></div>
  <div class="card">
  <div class="sumrow"><span>এই মাসের জমা (${monthLabel(thisMonth())})</span><b style="color:${thisPaid>=d.per?'var(--green)':'var(--rose-ink)'}">${taka(thisPaid)} / ${taka(d.per)}${thisPaid>=d.per?' · পরিশোধিত':' · বাকি'}</b></div>
  ${d.advance?`<div class="sumrow"><span>অগ্রিম জমা</span><b>${taka(d.advance)}</b></div>`:''}
  ${loans.length?`<div class="sumrow"><span>করযে হাসানা বাকি</span><b>${taka(sum(loans,l=>loanOutstanding(l)))}</b></div>`:''}
  <div class="btnrow no-print">
  ${viewOnly()&&isOwnProfile?`<a class="btn" href="#/depapp">${icon('plus',17)} জমার আবেদন</a>`:''}
  ${!viewOnly()?`<a class="btn" href="#/collect/${m.id}">${icon('plus',17)} জমা নিন</a>`:''}
  <button class="btn soft" onclick="printPassbook('${m.id}')">${icon('print',17)} বিবরণী ছাপুন</button></div></div>
  <div class="sect"><h3>পাসবুক</h3></div>
  <div class="card flush">${deps.length?deps.slice(0,100).map(x=>`<div class="row">
   <a href="#/receipt/${x.id}" style="flex:1;min-width:0"><div class="nm">${taka(x.amount)}</div>
   <div class="sm ellipsis">রসিদ ${bn(x.receiptNo)} · ${monthLabel(x.forMonth)} · ${esc(methodLabel(x))}</div></a>
   <div class="amt"><div class="sm nowrap">${dateLabel(x.date)}</div></div>
   <button class="iconbtn" onclick="receiptPng('${x.id}','download')" aria-label="রসিদ ছবি ডাউনলোড">${icon('download',17)}</button>
   ${rowActions(`depositForm('${x.id}')`,`askBinDelete('deposit','${x.id}','রসিদ ${bn(x.receiptNo)}')`)}</div>`).join(''):emptyState('কোনো জমা নেই')}</div>`;
 }else if(own){
  inner+=`<div class="card">${emptyState('সদস্য হিসাব যুক্ত নেই')}</div>`;
 }
 if(own){
  inner+=`<div class="sect"><h3>নিরাপত্তা</h3></div><div class="card">${securityLockRows()}</div>
  <div class="btnrow"><a class="btn soft" href="#/inbox">${icon('msg',17)} ইনবক্স${unreadCount()?' ('+bn(unreadCount())+')':''}</a>
  <button class="btn soft" onclick="confirmLogout()">${icon('back',17)} লগ আউট</button></div>`;
 }
 $('#app').innerHTML=shell(own?'home':'members',inner)}
function profileStrip(){
 const m=profile?.member_id?memberById(profile.member_id):null;
 const photo=ownPhoto();
 const name=m?.name||profile?.name||set().adminName||(isSuper()?'সুপার অ্যাডমিন':'আমার প্রোফাইল');
 const roleTxt=isSuper()?'সুপার অ্যাডমিন':profile?.role==='cashier'?'ক্যাশিয়ার':'সদস্য';
 return `<a class="profile-strip" href="#/profile">
  <span class="ps-photo">${photo?`<img src="${photo}" alt="">`:`<span>${esc([...String(name).trim()][0]||'স')}</span>`}</span>
  <span class="ps-text"><b>${esc(name)}</b>${(roleTxt!==name||m)?`<small>${roleTxt!==name?roleTxt:''}${m?(roleTxt!==name?' · ':'')+'সদস্য নং '+bn(m.no)+' · '+bn(m.shares)+' শেয়ার':''}</small>`:''}</span>
</a>`}
function printPage(){printCurrent()}
/* ---------- deposits ---------- */
function viewCollect(memberId){if(viewOnly()){location.hash='#/depapp';return}
 const members=activeMembers().sort((a,b)=>a.no-b.no);
 const sel=memberId&&memberById(memberId)?memberId:(members[0]?.id||'');
 const d=sel?memberDue(memberById(sel)):null;
 $('#app').innerHTML=shell('deposits',`
 ${pageHead('জমা নিন')}
 <div class="card">
 ${members.length?`
 ${field('সদস্য',`<select id="cf-member" onchange="location.hash='#/collect/'+this.value">${members.map(m=>`<option value="${m.id}" ${m.id===sel?'selected':''}>${bn(m.no)} · ${esc(m.name)} (${bn(m.shares)} শেয়ার)</option>`).join('')}</select>`)}
 <div class="sumrow"><span>বকেয়া</span><b style="color:${d.due?'var(--rose-ink)':'var(--green)'}">${taka(d.due)}</b></div>
 ${payAccountsHtml()}
 ${d.advance?`<div class="sumrow"><span>অগ্রিম আছে</span><b>${taka(d.advance)}</b></div>`:''}
 ${field('কোন মাসের জমা',monthSelect('cf-month',thisMonth()))}
 <div class="set-2col"><div>${field('পরিমাণ (টাকা) *',inp('cf-amount',bn(d.due||d.per),'inputmode="numeric" class="amt-input" oninput="this.value=bn(this.value.replace(/[^0-9০-৯]/g,\'\'))"'))}</div>
 <div>${field('তারিখ',dateField('cf-date',today()))}</div></div>
 <div class="amt-chips">${d.due?`<button type="button" class="chip" onclick="document.getElementById('cf-amount').value=bn(${d.due})">বকেয়া ${taka(d.due)}</button>`:''}<button type="button" class="chip" onclick="document.getElementById('cf-amount').value=bn(${d.per})">মাসিক ${taka(d.per)}</button></div>
 <div class="set-2col"><div>${field('মাধ্যম',methodSelectX('cf-method','cf','cash'))}</div>
 <div>${field('লেনদেন নম্বর (ঐচ্ছিক)',inp('cf-txid'))}</div></div>
 ${methodExtraHtml('cf',{method:'cash'})}
 ${field('নোট (ঐচ্ছিক)',inp('cf-note'))}
 <div id="cf-err" class="err"></div>
 <div class="btnrow"><button class="btn" onclick="saveDeposit()">জমা সেভ করুন</button></div>`
 :emptyState('কোনো সদস্য নেই')+`<div class="btnrow"><a class="btn" href="#/members">সদস্য যোগ করুন</a></div>`}
 </div>`)}
function saveDeposit(){
 const memberId=val('cf-member'),amount=num('cf-amount');
 if(!memberId||amount<=0){$('#cf-err').textContent='সদস্য ও পরিমাণ ঠিক দিন';return}
 renumberReceipts(); /* নতুন রসিদ সবসময় শেষ নম্বরের পরেরটা */
 const dep={id:uid(),receiptNo:S.counters.receipt,receiptSeq:S.counters.receipt++,memberId,forMonth:val('cf-month'),amount,
  date:val('cf-date')||today(),method:val('cf-method'),...methodExtraVal('cf'),txid:val('cf-txid'),note:val('cf-note')};
 S.deposits.push(dep);
 const mm=memberById(memberId);
 pushMessage(memberId,'deposit','জমা হয়েছে — '+taka(amount),
  (mm?mm.name+' · ':'')+'রসিদ '+bn(dep.receiptNo)+' · '+monthLabel(dep.forMonth)+' · '+methodLabel(dep),{depositId:dep.id});
 save();toast('জমা হয়েছে');location.hash='#/receipt/'+dep.id}
let depMonth='',depMethod='',depQuery='',depShow=50;
function viewDeposits(){
 let list=[...S.deposits].sort((a,b)=>b.date.localeCompare(a.date)||b.receiptNo-a.receiptNo);
 if(depMonth)list=list.filter(d=>d.forMonth===depMonth);
 if(depMethod)list=list.filter(d=>d.method===depMethod);
 if(depQuery.trim())list=list.filter(d=>{const m=memberById(d.memberId);return (m&&m.name.includes(depQuery.trim()))||String(d.receiptNo)===depQuery.trim()});
 $('#app').innerHTML=shell('deposits',`
 ${pageHead('জমা ও রসিদ',viewOnly()?`<a class="btn sm" href="#/depapp">${icon('plus',16)} জমার আবেদন</a>`:`<a class="btn sm" href="#/collect">${icon('plus',16)} জমা নিন</a>`)}
 <div class="searchbar">${icon('search',19)}<input placeholder="নাম বা রসিদ নম্বর খুঁজুন" value="${esc(depQuery)}" oninput="depQuery=this.value;depShow=50;viewDeposits();const i=document.querySelector('.searchbar input');i.focus();i.setSelectionRange(i.value.length,i.value.length)">${depQuery?'<button class="clear" onclick="depQuery=\'\';viewDeposits()">×</button>':''}</div>
 <div class="filters">${monthFilter(depMonth,"depMonth=this.value;depShow=50;viewDeposits()",true)}
 <select onchange="depMethod=this.value;depShow=50;viewDeposits()"><option value="">সব মাধ্যম</option>${Object.entries(METHODS).map(([k,v])=>`<option value="${k}" ${k===depMethod?'selected':''}>${v}</option>`).join('')}</select>
 <button class="iconbtn" style="width:46px;height:46px;border-radius:14px" onclick="exportDepositsCsv()" aria-label="CSV">${icon('download',19)}</button></div>
 <div class="card flush">${list.length?list.slice(0,depShow).map(x=>{const m=memberById(x.memberId);return `<div class="row">
  ${avaHtml(m)}
  <a href="#/receipt/${x.id}" style="flex:1;min-width:0"><div class="nm">${m?esc(m.name):'সদস্য'}</div>
  <div class="sm ellipsis">রসিদ ${bn(x.receiptNo)} · ${MSHORT[+x.forMonth.slice(5)-1]} ${bn(x.forMonth.slice(0,4))} · ${esc(methodLabel(x))}</div></a>
  <div class="amt">${taka(x.amount)}<div class="sm nowrap">${dateLabel(x.date)}</div></div>
  ${rowActions(`depositForm('${x.id}')`,`askBinDelete('deposit','${x.id}','রসিদ ${bn(x.receiptNo)}')`)}</div>`}).join(''):emptyState('কোনো জমা নেই',viewOnly()?`<a class="btn sm" href="#/depapp">${icon('plus',15)} জমার আবেদন</a>`:`<a class="btn sm" href="#/collect">${icon('plus',15)} জমা নিন</a>`)}
 ${list.length>depShow?`<div style="padding:12px 0"><button class="btn soft" onclick="depShow+=50;viewDeposits()">আরো দেখুন (${bn(list.length-depShow)} বাকি)</button></div>`:''}</div>`)}
function exportDepositsCsv(){
 const rows=[['রসিদ','সদস্য','মাস','তারিখ','পরিমাণ','মাধ্যম','লেনদেন নম্বর']];
 S.deposits.forEach(d=>{const m=memberById(d.memberId);rows.push([d.receiptNo,m?m.name:'',d.forMonth,d.date,d.amount,methodLabel(d),d.txid||''])});
 download('joma.csv',rows.map(r=>r.map(csvCell).join(',')).join('\n'));toast('CSV ডাউনলোড হয়েছে')}
function depositForm(id){if(viewOnly())return;
 const x=S.deposits.find(d=>d.id===id);if(!x)return;const m=memberById(x.memberId);
 openSheet(`<h3>জমা সম্পাদনা</h3><div style="color:var(--muted);font-size:13px">রসিদ ${bn(x.receiptNo)} · ${m?esc(m.name):''}</div>
 ${field('কোন মাসের জমা',monthSelect('df-month',x.forMonth))}
 <div class="set-2col"><div>${field('পরিমাণ (টাকা) *',inp('df-amount',bn(x.amount),'inputmode="numeric" class="amt-input" oninput="this.value=bn(this.value.replace(/[^0-9০-৯]/g,\'\'))"'))}</div>
 <div>${field('তারিখ',dateField('df-date',x.date))}</div></div>
 <div class="set-2col"><div>${field('মাধ্যম',methodSelectX('df-method','df',x.method))}</div>
 <div>${field('লেনদেন নম্বর (ঐচ্ছিক)',inp('df-txid',x.txid))}</div></div>
 ${methodExtraHtml('df',x)}
 ${field('নোট (ঐচ্ছিক)',inp('df-note',x.note))}
 <div id="df-err" class="err"></div>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="updateDeposit('${id}')">সেভ করুন</button></div>
 <div class="btnrow"><button class="btn danger" onclick="closeSheet();askBinDelete('deposit','${id}','রসিদ ${bn(x.receiptNo)}')">${icon('trash',16)} ডিলিট</button></div>`)}
function updateDeposit(id){const x=S.deposits.find(d=>d.id===id);const amount=num('df-amount');
 if(amount<=0){$('#df-err').textContent='পরিমাণ ঠিক দিন';return}
 Object.assign(x,{forMonth:val('df-month'),amount,date:val('df-date')||x.date,method:val('df-method'),...methodExtraVal('df'),txid:val('df-txid'),note:val('df-note')});
 save();closeSheet();toast('সেভ হয়েছে');render()}
function viewReceipt(id){
 const x=S.deposits.find(d=>d.id===id);if(!x){location.hash='#/deposits';return}
 const m=memberById(x.memberId);
 const waText=`${set().orgName}\nরসিদ ${bn(x.receiptNo)}\n${m?m.name:''} (সদস্য ${m?bn(m.no):''})\n${monthLabel(x.forMonth)} মাসের জমা ${taka(x.amount)}\nতারিখ: ${dateLabel(x.date)}\nজাযাকাল্লাহু খাইরান।`;
 $('#app').innerHTML=shell('deposits',`
 ${pageHead('রসিদ',rowActions(`depositForm('${id}')`,`askBinDelete('deposit','${id}','রসিদ ${bn(x.receiptNo)}')`))}
 <div class="receipt"><div class="okcheck"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5 10 18 19.5 6.5"/></svg></div><img src="icon-192.png" alt="">
 <h3>${esc(set().orgName)}</h3><div class="ar">${esc(set().arabicName)}</div>
 <div class="ramt">${taka(x.amount)}</div><div class="words">কথায়: ${amountWords(x.amount)} টাকা মাত্র</div>
 <div class="rline"></div>
 <div class="sumrow"><span>রসিদ নম্বর</span><b>${bn(x.receiptNo)}</b></div>
 <div class="sumrow"><span>সদস্য</span><b>${m?esc(m.name)+' ('+bn(m.no)+')':'—'}</b></div>
 <div class="sumrow"><span>কোন মাসের জমা</span><b>${monthLabel(x.forMonth)}</b></div>
 <div class="sumrow"><span>তারিখ</span><b>${dateLabel(x.date)}</b></div>
 <div class="sumrow"><span>মাধ্যম</span><b>${esc(methodLabel(x))}${x.txid?' · '+esc(x.txid):''}</b></div>
 <div class="sumrow"><span>সর্বমোট জমা</span><b>${taka(m?memberPaid(m.id):x.amount)}</b></div>
 <div class="sumrow"><span>বকেয়া</span><b>${m&&memberDue(m).due?taka(memberDue(m).due):'বকেয়া নেই'}</b></div>
 ${set().signature?`<div class="receipt-sign"><img src="${set().signature}" alt=""><div class="sm">সুপার অ্যাডমিনের স্বাক্ষর</div></div>`:''}
 ${x.note?`<div class="sumrow"><span>নোট</span><b>${esc(x.note)}</b></div>`:''}
 ${set().cashierName?`<div class="sumrow"><span>ক্যাশিয়ার</span><b>${esc(set().cashierName)}</b></div>`:''}
 </div>
 <div class="btnrow no-print"><button class="btn" onclick="receiptPng('${id}','share')">${icon('msg',17)} WhatsApp-এ পাঠান</button>
 <button class="btn soft" onclick="receiptPng('${id}','download')">${icon('download',17)} ছবি ডাউনলোড</button></div>
 <div class="btnrow no-print"><button class="btn soft" onclick="printReceipt('${id}')">${icon('print',17)} ছাপুন</button>
 ${m&&m.mobile?`<a class="btn soft" target="_blank" href="${waLink(m.mobile,waText)}">${icon('msg',17)} লেখা পাঠান</a>`:''}</div>`)}
/* ---------- due ---------- */
function viewDue(){
 const list=activeMembers().map(m=>({m,d:memberDue(m)})).filter(x=>x.d.due>0).sort((a,b)=>b.d.monthsBehind-a.d.monthsBehind||b.d.due-a.d.due);
 $('#app').innerHTML=shell('home',`
 ${pageHead('বকেয়া',`<button class="iconbtn no-print" onclick="printDue()" aria-label="ছাপুন">${icon('print',18)}</button>`)}
 <div class="bento" style="grid-template-columns:1fr 1fr">
 <div class="tile rose"><div class="lab">মোট বকেয়া</div><div class="big">${money(totalDue())}</div></div>
 <div class="tile peach"><div class="lab">বকেয়া সদস্য</div><div class="big">${bn(list.length)} জন</div></div></div>
 <div class="card flush">${list.length?list.map(({m,d})=>`<div class="row wrap2">
  <a href="#/member/${m.id}" style="flex:1;min-width:0;display:flex;gap:12px;align-items:center;color:inherit">
  ${avaHtml(m)}
  <div style="flex:1;min-width:0"><div class="nm">${esc(m.name)}</div>
  <div class="sm">${bn(d.monthsBehind)} মাস বাকি: ${d.dueMonths.map(x=>monthLabel(x.ym)).join(', ')}${d.lateFee?' · বিলম্ব ফি '+taka(d.lateFee):''}</div></div></a>
  <div class="actions due-actions"><span class="due-amt">${taka(d.due)}</span>
  ${m.mobile&&!viewOnly()?`<a class="iconbtn wa" target="_blank" href="${waLink(m.mobile,dueReminder(m))}" aria-label="WhatsApp">${icon('msg',17)}</a>`:''}
  ${viewOnly()?(profile?.member_id===m.id?`<a class="btn sm" href="#/depapp">জমার আবেদন</a>`:''):`<a class="btn sm" href="#/collect/${m.id}">জমা নিন</a>`}</div></div>`).join(''):emptyState('কারো বকেয়া নেই')}</div>`)}
/* ---------- income / expense / service entries ---------- */
let entryMonth=thisMonth();
function entryList(type){return S.entries.filter(e=>e.type===type&&(!entryMonth||e.date.slice(0,7)===entryMonth))
 .sort((a,b)=>b.date.localeCompare(a.date))}
function entryRows(type){
 const list=entryList(type);
 return list.length?list.slice(0,100).map(e=>`<div class="row">
 <div style="flex:1;min-width:0"><div class="nm">${esc(e.head)}</div>
 <div class="sm">${dateLabel(e.date)} · ${esc(methodLabel(e))}${e.note?' · '+esc(e.note):''}</div></div>
 <div class="amt" style="color:${type==='income'||type==='service-income'?'var(--green)':'var(--rose-ink)'}">${type==='income'||type==='service-income'?'+':'−'}${money(e.amount)}</div>
 ${rowActions(`entryForm('${type}','${e.id}')`,`askBinDelete('entry','${e.id}','${esc(e.head)}')`)}</div>`).join(''):emptyState('কোনো এন্ট্রি নেই')}
function viewEntries(){
 const inc=sum(entryList('income'),e=>+e.amount),exp=sum(entryList('expense'),e=>+e.amount);
 $('#app').innerHTML=shell('home',`
 ${pageHead('আয়-ব্যয়',`<button class="iconbtn no-print" onclick="printEntries()" aria-label="ছাপুন">${icon('print',18)}</button>`)}
 <div class="filters" style="margin:0 0 4px">${monthFilter(entryMonth,"entryMonth=this.value;viewEntries()",true)}</div>
 <div class="stat3"><div class="stat"><div class="v" style="color:var(--green)">${money(inc)}</div><div class="l">আয়</div></div>
 <div class="stat"><div class="v" style="color:var(--rose-ink)">${money(exp)}</div><div class="l">ব্যয়</div></div>
 <div class="stat"><div class="v">${money(inc-exp)}</div><div class="l">বাকি</div></div></div>
 <div class="sect"><h3>আয়</h3>${viewOnly()?'':`<button class="btn sm" onclick="entryForm('income')">${icon('plus',15)} আয় যোগ</button>`}</div>
 <div class="card flush">${entryRows('income')}</div>
 <div class="sect"><h3>ব্যয়</h3>${viewOnly()?'':`<button class="btn sm" onclick="entryForm('expense')">${icon('plus',15)} ব্যয় যোগ</button>`}</div>
 <div class="card flush">${entryRows('expense')}</div>
 ${viewOnly()?'':`<div class="sect"><h3>খাত</h3></div>
 <div class="card">${headManager('income','আয়ের খাত')}${headManager('expense','ব্যয়ের খাত')}</div>`}`)}
function headManager(type,label){if(viewOnly())return'';
 return `<div style="margin-bottom:14px"><div style="font-weight:700;font-size:14px;margin-bottom:8px">${label}</div>
 <div style="display:flex;flex-wrap:wrap;gap:7px">${S.heads[type].map(h=>`<span class="chip" style="display:inline-flex;gap:6px;align-items:center">${esc(h)}<button onclick="confirmBox('খাত ডিলিট?','${esc(h)} রিসাইকেল বিনে যাবে।','ডিলিট',()=>deleteHead('${type}','${esc(h)}'))" aria-label="ডিলিট" style="color:var(--rose-ink);font-weight:800">×</button></span>`).join('')}</div>
 <div style="display:flex;gap:8px;margin-top:10px"><input id="head-${type}" placeholder="নতুন খাতের নাম">
 <button class="btn sm" style="flex:none" onclick="addHead('${type}')">যোগ করুন</button></div></div>`}
function addHead(type){const v=val('head-'+type);if(!v){toast('খাতের নাম দিন');return}
 if(!S.heads[type].includes(v))S.heads[type].push(v);save();toast('খাত যোগ হয়েছে');render()}
function entryForm(type,id){if(viewOnly())return;
 const e=id?S.entries.find(x=>x.id===id):{head:S.heads[type][0]||'',date:today(),amount:'',method:'cash',note:''};
 const titles={income:'আয়',expense:'ব্যয়',service:'জনসেবা ব্যয়','service-income':'জনসেবা আয়'};
 openSheet(`<h3>${titles[type]} ${id?'সম্পাদনা':'যোগ করুন'}</h3>
 ${field('খাত',`<select id="ef-head">${S.heads[type==='service-income'?'service':type].map(h=>`<option ${h===e.head?'selected':''}>${esc(h)}</option>`).join('')}</select>`)}
 ${field('পরিমাণ (টাকা) *',inp('ef-amount',e.amount,'inputmode="numeric" type="number" min="1"'))}
 ${field('তারিখ',dateField('ef-date',e.date))}
 ${field('মাধ্যম',methodSelectX('ef-method','ef',e.method))}
 ${methodExtraHtml('ef',{method:e.method,bankName:e.bankName,fromNumber:e.fromNumber})}
 ${field('নোট (ঐচ্ছিক)',inp('ef-note',e.note))}
 <div id="ef-err" class="err"></div>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="saveEntry('${type}','${id||''}')">সেভ করুন</button></div>
 ${id?`<div class="btnrow"><button class="btn danger" onclick="closeSheet();askBinDelete('entry','${id}','${esc(e.head)}')">${icon('trash',16)} ডিলিট</button></div>`:''}`)}
function saveEntry(type,id){const amount=num('ef-amount');
 if(amount<=0){$('#ef-err').textContent='পরিমাণ ঠিক দিন';return}
 const data={type,head:val('ef-head'),amount,date:val('ef-date')||today(),method:val('ef-method'),...methodExtraVal('ef'),note:val('ef-note')};
 if(id)Object.assign(S.entries.find(x=>x.id===id),data);else S.entries.push({id:uid(),...data});
 save();closeSheet();toast('সেভ হয়েছে');render()}
/* ---------- investments ---------- */
function viewInvestments(){
 $('#app').innerHTML=shell('home',`
 ${pageHead('বিনিয়োগ',viewOnly()?'':`<button class="btn sm" onclick="investmentForm()">${icon('plus',16)} নতুন বিনিয়োগ</button>`)}
 <div class="stat3"><div class="stat"><div class="v">${money(investedOut())}</div><div class="l">বিনিয়োগে আছে</div></div>
 <div class="stat"><div class="v" style="color:var(--green)">${money(profitTotal())}</div><div class="l">মোট লাভ</div></div>
 <div class="stat"><div class="v">${bn(S.investments.filter(i=>!i.closed).length)}</div><div class="l">চলমান প্রকল্প</div></div></div>
 <div class="card flush">${S.investments.length?[...S.investments].sort((a,b)=>b.date.localeCompare(a.date)).map(i=>{
  const txs=S.invTx.filter(t=>t.projectId===i.id);
  const prof=sum(txs.filter(t=>t.type==='profit'),t=>+t.amount)-sum(txs.filter(t=>t.type==='loss'),t=>+t.amount);
  const ret=sum(txs.filter(t=>t.type==='return'),t=>+t.amount);
  return `<div class="row"><div style="flex:1;min-width:0">
  <a href="#/investment/${i.id}"><div class="nm">${esc(i.name)} ${i.closed?'<span class="badge grey">বন্ধ</span>':'<span class="badge ok">চলমান</span>'}</div>
  <div class="sm">${dateLabel(i.date)} · লাভ ${taka(prof)}${ret?' · ফেরত '+taka(ret):''}</div></a></div>
  <div class="amt">${taka(i.amount)}</div>
  ${rowActions(`investmentForm('${i.id}')`,`askBinDelete('investment','${i.id}','${esc(i.name)}')`)}</div>`}).join(''):emptyState('কোনো বিনিয়োগ নেই',viewOnly()?'':`<button class="btn sm" onclick="investmentForm()">${icon('plus',15)} নতুন বিনিয়োগ</button>`)}</div>`)}
function investmentForm(id){if(viewOnly())return;
 const i=id?S.investments.find(x=>x.id===id):{name:'',date:today(),amount:'',method:'cash',note:''};
 openSheet(`<h3>${id?'বিনিয়োগ সম্পাদনা':'নতুন বিনিয়োগ'}</h3>
 ${field('প্রকল্পের নাম *',inp('if-name',i.name))}
 ${field('পরিমাণ (টাকা) *',inp('if-amount',i.amount,'inputmode="numeric" type="number" min="1"'))}
 ${field('তারিখ',dateField('if-date',i.date))}
 ${field('মাধ্যম',methodSelectX('if-method','if',i.method||'cash'))}
 ${methodExtraHtml('if',{method:i.method||'cash',bankName:i.bankName,fromNumber:i.fromNumber})}
 ${field('নোট (ঐচ্ছিক)',inp('if-note',i.note))}
 <div id="if-err" class="err"></div>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="saveInvestment('${id||''}')">সেভ করুন</button></div>
 ${id?`<div class="btnrow"><button class="btn danger" onclick="closeSheet();askBinDelete('investment','${id}','${esc(i.name)}')">${icon('trash',16)} ডিলিট</button></div>`:''}`)}
function saveInvestment(id){const name=val('if-name'),amount=num('if-amount');
 if(!name||amount<=0){$('#if-err').textContent='নাম ও পরিমাণ ঠিক দিন';return}
 const data={name,amount,date:val('if-date')||today(),method:val('if-method'),...methodExtraVal('if'),note:val('if-note')};
 if(id)Object.assign(S.investments.find(x=>x.id===id),data);
 else S.investments.push({id:uid(),closed:false,...data});
 save();closeSheet();toast('সেভ হয়েছে');render()}
function viewInvestment(id){
 const i=S.investments.find(x=>x.id===id);if(!i){location.hash='#/investments';return}
 const txs=S.invTx.filter(t=>t.projectId===id).sort((a,b)=>b.date.localeCompare(a.date));
 const prof=sum(txs.filter(t=>t.type==='profit'),t=>+t.amount)-sum(txs.filter(t=>t.type==='loss'),t=>+t.amount);
 const ret=sum(txs.filter(t=>t.type==='return'),t=>+t.amount);
 $('#app').innerHTML=shell('home',`
 ${pageHead(i.name,rowActions(`investmentForm('${id}')`,`askBinDelete('investment','${id}','${esc(i.name)}')`))}
 <div class="stat3"><div class="stat"><div class="v">${money(i.amount)}</div><div class="l">মূলধন</div></div>
 <div class="stat"><div class="v" style="color:var(--green)">${money(prof)}</div><div class="l">লাভ</div></div>
 <div class="stat"><div class="v">${money(ret)}</div><div class="l">ফেরত এসেছে</div></div></div>
 ${i.note?`<div class="card">${esc(i.note)}</div>`:''}
 ${viewOnly()?'':`<div class="btnrow">
 <button class="btn" onclick="invTxForm('${id}','profit')">লাভ যোগ</button>
 <button class="btn soft" onclick="invTxForm('${id}','loss')">ক্ষতি</button>
 <button class="btn gold" onclick="invTxForm('${id}','return')">মূলধন ফেরত</button></div>
 ${!i.closed?`<div class="btnrow"><button class="btn soft" onclick="closeInvestment('${id}')">প্রকল্প বন্ধ করুন</button></div>`
 :`<div class="btnrow"><button class="btn soft" onclick="reopenInvestment('${id}')">আবার চালু করুন</button></div>`}`}
 <div class="sect"><h3>লেনদেন</h3></div>
 <div class="card flush">${txs.length?txs.map(t=>`<div class="row">
 <div style="flex:1"><div class="nm">${t.type==='profit'?'লাভ':t.type==='loss'?'ক্ষতি':'মূলধন ফেরত'}</div>
 <div class="sm">${dateLabel(t.date)} · ${esc(methodLabel(t))}${t.note?' · '+esc(t.note):''}</div></div>
 <div class="amt" style="color:${t.type==='loss'?'var(--rose-ink)':'var(--green)'}">${t.type==='loss'?'−':'+'}${money(t.amount)}</div>
 ${rowActions(`invTxForm('${id}','${t.type}','${t.id}')`,`askBinDelete('invTx','${t.id}','লেনদেন')`)}</div>`).join(''):emptyState('কোনো লেনদেন নেই')}</div>`)}
function closeInvestment(id){confirmBox('প্রকল্প বন্ধ করবেন?','মূলধন ফেরতের এন্ট্রি আলাদা করে দিন।','বন্ধ করুন',()=>{S.investments.find(x=>x.id===id).closed=true;save();toast('প্রকল্প বন্ধ হয়েছে');render()})}
function reopenInvestment(id){S.investments.find(x=>x.id===id).closed=false;save();render()}
function invTxForm(projectId,type,txId){if(viewOnly())return;
 const t=txId?S.invTx.find(x=>x.id===txId):{amount:'',date:today(),method:'cash',note:''};
 const titles={profit:'লাভ',loss:'ক্ষতি',return:'মূলধন ফেরত'};
 openSheet(`<h3>${titles[type]} ${txId?'সম্পাদনা':'যোগ করুন'}</h3>
 ${field('পরিমাণ (টাকা) *',inp('tf-amount',t.amount,'inputmode="numeric" type="number" min="1"'))}
 ${field('তারিখ',dateField('tf-date',t.date))}
 ${field('মাধ্যম',methodSelectX('tf-method','tf',t.method||'cash'))}
 ${methodExtraHtml('tf',{method:t.method||'cash',bankName:t.bankName,fromNumber:t.fromNumber})}
 ${field('নোট (ঐচ্ছিক)',inp('tf-note',t.note))}
 <div id="tf-err" class="err"></div>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="saveInvTx('${projectId}','${type}','${txId||''}')">সেভ করুন</button></div>
 ${txId?`<div class="btnrow"><button class="btn danger" onclick="closeSheet();askBinDelete('invTx','${txId}','লেনদেন')">${icon('trash',16)} ডিলিট</button></div>`:''}`)}
function saveInvTx(projectId,type,txId){const amount=num('tf-amount');
 if(amount<=0){$('#tf-err').textContent='পরিমাণ ঠিক দিন';return}
 const data={projectId,type,amount,date:val('tf-date')||today(),method:val('tf-method'),...methodExtraVal('tf'),note:val('tf-note')};
 if(txId)Object.assign(S.invTx.find(x=>x.id===txId),data);else S.invTx.push({id:uid(),...data});
 save();closeSheet();toast('সেভ হয়েছে');render()}
/* ---------- profit distribution ---------- */
function viewProfit(){
 $('#app').innerHTML=shell('home',`
 ${pageHead('লাভ বণ্টন')}
 ${viewOnly()?'':`<div class="card">
 ${field('বণ্টনযোগ্য লাভ (টাকা) *',inp('pf-total','','inputmode="numeric" type="number" min="1" oninput="profitPreview()"'))}
 ${field('তারিখ',dateField('pf-date',today()))}
 <div class="sumrow"><span>জনসেবা তহবিলে (${bn(set().publicPct)}%)</span><b id="pf-public">০ টাকা</b></div>
 <div class="sumrow"><span>সদস্যদের মধ্যে বণ্টন</span><b id="pf-members">০ টাকা</b></div>
 <div class="sumrow"><span>শেয়ারপ্রতি</span><b id="pf-pershare">০ টাকা</b></div>
 <div id="pf-table"></div>
 <div id="pf-err" class="err"></div>
 <div class="btnrow"><button class="btn" onclick="confirmDistribution()">বণ্টন নিশ্চিত করুন</button></div></div>`}
 <div class="sect"><h3>আগের বণ্টন</h3></div>
 <div class="card flush">${S.distributions.length?[...S.distributions].sort((a,b)=>b.date.localeCompare(a.date)).map(d=>`<div class="row">
 <div style="flex:1"><div class="nm">${taka(d.total)}</div>
 <div class="sm">${dateLabel(d.date)} · জনসেবা ${taka(d.publicAmt)} · শেয়ারপ্রতি ${taka(d.perShareAmt)}</div></div>
 ${rowActions(`distributionForm('${d.id}')`,`askBinDelete('distribution','${d.id}','লাভ বণ্টন')`)}</div>`).join(''):emptyState('এখনো বণ্টন হয়নি')}</div>`)}
function profitCalc(total){
 const publicAmt=Math.round(total*+set().publicPct/100);
 const memberAmt=total-publicAmt,shares=totalShares();
 const perShare=shares?memberAmt/shares:0;
 const rows=activeMembers().map(m=>({memberId:m.id,name:m.name,no:m.no,shares:+m.shares,amount:Math.round(perShare*+m.shares)}));
 return{publicAmt,memberAmt,perShare,rows}}
function profitPreview(){
 const total=num('pf-total'),c=profitCalc(total);
 $('#pf-public').textContent=taka(c.publicAmt);
 $('#pf-members').textContent=taka(c.memberAmt);
 $('#pf-pershare').textContent=taka(Math.round(c.perShare));
 $('#pf-table').innerHTML=total>0&&c.rows.length?`<table><tr><th>সদস্য</th><th class="r">শেয়ার</th><th class="r">লাভ</th></tr>
 ${c.rows.map(r=>`<tr><td>${bn(r.no)} · ${esc(r.name)}</td><td class="r">${bn(r.shares)}</td><td class="r">${taka(r.amount)}</td></tr>`).join('')}</table>`:''}
function confirmDistribution(){
 const total=num('pf-total');
 if(total<=0){$('#pf-err').textContent='লাভের পরিমাণ দিন';return}
 if(!totalShares()){$('#pf-err').textContent='চলমান সদস্য নেই';return}
 const c=profitCalc(total),date=val('pf-date')||today(),id=uid();
 S.distributions.push({id,date,total,publicAmt:c.publicAmt,perShareAmt:Math.round(c.perShare),rows:c.rows});
 c.rows.forEach(r=>S.profitLedger.push({id:uid(),memberId:r.memberId,amount:r.amount,date,distId:id}));
 pushMessage('all','profit','লাভ বণ্টন হয়েছে — '+taka(total),
  'জনসেবা তহবিলে '+taka(c.publicAmt)+' · শেয়ারপ্রতি '+taka(Math.round(c.perShare)),{});
 save();toast('লাভ বণ্টন হয়েছে');render()}
function distributionForm(id){if(viewOnly())return;
 const d=S.distributions.find(x=>x.id===id);if(!d)return;
 openSheet(`<h3>বণ্টন সম্পাদনা</h3>
 ${field('বণ্টনযোগ্য লাভ (টাকা) *',inp('df2-total',d.total,'inputmode="numeric" type="number" min="1"'))}
 ${field('তারিখ',dateField('df2-date',d.date))}
 <div id="df2-err" class="err"></div>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="updateDistribution('${id}')">সেভ করুন</button></div>
 <div class="btnrow"><button class="btn danger" onclick="closeSheet();askBinDelete('distribution','${id}','লাভ বণ্টন')">${icon('trash',16)} ডিলিট</button></div>`)}
function updateDistribution(id){
 const d=S.distributions.find(x=>x.id===id),total=num('df2-total');
 if(total<=0){$('#df2-err').textContent='পরিমাণ ঠিক দিন';return}
 const c=profitCalc(total),date=val('df2-date')||d.date;
 Object.assign(d,{date,total,publicAmt:c.publicAmt,perShareAmt:Math.round(c.perShare),rows:c.rows});
 S.profitLedger=S.profitLedger.filter(p=>p.distId!==id);
 c.rows.forEach(r=>S.profitLedger.push({id:uid(),memberId:r.memberId,amount:r.amount,date,distId:id}));
 save();closeSheet();toast('সেভ হয়েছে');render()}
/* ---------- public service ---------- */
function viewService(){
 const fromProfit=sum(S.distributions,d=>+d.publicAmt);
 $('#app').innerHTML=shell('home',`
 ${pageHead('জনসেবা তহবিল')}
 <div class="bento" style="grid-template-columns:1fr 1fr">
 <div class="tile fund" style="grid-row:auto"><div class="lab">তহবিলের বাকি</div><div class="big">${money(serviceBalance())} <small>টাকা</small></div></div>
 <div class="tile peach"><div class="lab">লাভ থেকে এসেছে</div><div class="big">${money(fromProfit)}</div></div></div>
 ${viewOnly()?'':`<div class="btnrow"><button class="btn" onclick="entryForm('service')">${icon('plus',16)} সেবা ব্যয়</button>
 <button class="btn soft" onclick="entryForm('service-income')">অন্য আয়</button></div>`}
 <div class="sect"><h3>সেবা ব্যয়</h3></div>
 <div class="card flush">${entryRowsAll('service')}</div>
 <div class="sect"><h3>অন্য আয়</h3></div>
 <div class="card flush">${entryRowsAll('service-income')}</div>
 ${viewOnly()?'':`<div class="sect"><h3>খাত</h3></div>
 <div class="card">${headManager('service','জনসেবার খাত')}</div>`}`)}
function entryRowsAll(type){
 const list=S.entries.filter(e=>e.type===type).sort((a,b)=>b.date.localeCompare(a.date));
 return list.length?list.slice(0,100).map(e=>`<div class="row">
 <div style="flex:1;min-width:0"><div class="nm">${esc(e.head)}</div>
 <div class="sm">${dateLabel(e.date)} · ${esc(methodLabel(e))}${e.note?' · '+esc(e.note):''}</div></div>
 <div class="amt" style="color:${type==='service-income'?'var(--green)':'var(--rose-ink)'}">${type==='service-income'?'+':'−'}${money(e.amount)}</div>
 ${rowActions(`entryForm('${type}','${e.id}')`,`askBinDelete('entry','${e.id}','${esc(e.head)}')`)}</div>`).join(''):emptyState('কোনো এন্ট্রি নেই')}
/* ---------- qard hasan ---------- */
function viewQard(){
 const out=sum(S.loans,l=>loanOutstanding(l));
 $('#app').innerHTML=shell('home',`
 ${pageHead('করযে হাসানা',viewOnly()?'':`<button class="btn sm" onclick="loanForm()">${icon('plus',16)} করয দিন</button>`)}
 <div class="bento" style="grid-template-columns:1fr 1fr">
 <div class="tile peach"><div class="lab">বাকি আছে</div><div class="big">${money(out)}</div></div>
 <div class="tile rose"><div class="lab">বাকি করয</div><div class="big">${bn(S.loans.filter(l=>loanOutstanding(l)>0).length)}টি</div></div></div>
 <div class="card flush">${S.loans.length?[...S.loans].sort((a,b)=>b.date.localeCompare(a.date)).map(l=>{
  const m=memberById(l.memberId),o=loanOutstanding(l);
  return `<div class="row">${avaHtml(m)}
  <a href="#/loan/${l.id}" style="flex:1;min-width:0"><div class="nm">${m?esc(m.name):'সদস্য'}</div>
  <div class="sm">${dateLabel(l.date)} · নেওয়া ${taka(l.amount)}</div></a>
  <div class="amt">${o?taka(o)+'<br><span class="badge due">বাকি</span>':'<span class="badge ok">শোধ</span>'}</div>
  ${rowActions(`loanForm('${l.id}')`,`askBinDelete('loan','${l.id}','করয')`)}</div>`}).join(''):emptyState('কোনো করয নেই',viewOnly()?'':`<button class="btn sm" onclick="loanForm()">${icon('plus',15)} করয দিন</button>`)}</div>`)}
function loanForm(id){if(viewOnly())return;
 const l=id?S.loans.find(x=>x.id===id):{memberId:'',amount:'',date:today(),method:'cash',note:''};
 openSheet(`<h3>${id?'করয সম্পাদনা':'করয দিন'}</h3>
 ${field('সদস্য',`<select id="lf-member">${activeMembers().map(m=>`<option value="${m.id}" ${m.id===l.memberId?'selected':''}>${bn(m.no)} · ${esc(m.name)}</option>`).join('')}</select>`)}
 ${field('পরিমাণ (টাকা) *',inp('lf-amount',l.amount,'inputmode="numeric" type="number" min="1"'))}
 ${field('তারিখ',dateField('lf-date',l.date))}
 ${field('মাধ্যম',methodSelectX('lf-method','lf',l.method||'cash'))}
 ${methodExtraHtml('lf',{method:l.method||'cash',bankName:l.bankName,fromNumber:l.fromNumber})}
 ${field('নোট (ঐচ্ছিক)',inp('lf-note',l.note))}
 <div id="lf-err" class="err"></div>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="saveLoan('${id||''}')">সেভ করুন</button></div>
 ${id?`<div class="btnrow"><button class="btn danger" onclick="closeSheet();askBinDelete('loan','${id}','করয')">${icon('trash',16)} ডিলিট</button></div>`:''}`)}
function saveLoan(id){const amount=num('lf-amount');
 if(amount<=0||!val('lf-member')){$('#lf-err').textContent='সদস্য ও পরিমাণ ঠিক দিন';return}
 const data={memberId:val('lf-member'),amount,date:val('lf-date')||today(),method:val('lf-method'),...methodExtraVal('lf'),note:val('lf-note')};
 if(id)Object.assign(S.loans.find(x=>x.id===id),data);else S.loans.push({id:uid(),repayments:[],...data});
 save();closeSheet();toast('সেভ হয়েছে');render()}
function viewLoan(id){
 const l=S.loans.find(x=>x.id===id);if(!l){location.hash='#/qard';return}
 const m=memberById(l.memberId),o=loanOutstanding(l);
 $('#app').innerHTML=shell('home',`
 ${pageHead('করযে হাসানা',rowActions(`loanForm('${id}')`,`askBinDelete('loan','${id}','করয')`))}
 <div class="card"><div class="nm" style="font-size:17px">${m?esc(m.name):'সদস্য'}</div>
 <div class="stat3"><div class="stat"><div class="v">${money(l.amount)}</div><div class="l">নেওয়া</div></div>
 <div class="stat"><div class="v">${money(+l.amount-o)}</div><div class="l">ফেরত</div></div>
 <div class="stat"><div class="v" style="color:${o?'var(--rose-ink)':'var(--green)'}">${money(o)}</div><div class="l">বাকি</div></div></div>
 ${o&&!viewOnly()?`<div class="btnrow"><button class="btn" onclick="repaymentForm('${id}')">ফেরত নিন</button></div>`:''}</div>
 <div class="sect"><h3>ফেরতের হিসাব</h3></div>
 <div class="card flush">${l.repayments.length?[...l.repayments].sort((a,b)=>b.date.localeCompare(a.date)).map(r=>`<div class="row">
 <div style="flex:1"><div class="nm">${taka(r.amount)}</div><div class="sm">${dateLabel(r.date)} · ${esc(methodLabel(r))}</div></div>
 ${rowActions(`repaymentForm('${id}','${r.id}')`,`confirmBox('ডিলিট করবেন?','ফেরতের এন্ট্রি রিসাইকেল বিনে যাবে।','ডিলিট',()=>deleteRepayment('${id}','${r.id}'))`)}</div>`).join(''):emptyState('এখনো ফেরত আসেনি')}</div>`)}
function repaymentForm(loanId,repId){if(viewOnly())return;
 const l=S.loans.find(x=>x.id===loanId);
 const r=repId?l.repayments.find(x=>x.id===repId):{amount:loanOutstanding(l),date:today(),method:'cash'};
 openSheet(`<h3>করয ফেরত ${repId?'সম্পাদনা':'নিন'}</h3>
 ${field('পরিমাণ (টাকা) *',inp('rf-amount',r.amount,'inputmode="numeric" type="number" min="1"'))}
 ${field('তারিখ',dateField('rf-date',r.date))}
 ${field('মাধ্যম',methodSelectX('rf-method','rf',r.method||'cash'))}
 ${methodExtraHtml('rf',{method:r.method||'cash',bankName:r.bankName,fromNumber:r.fromNumber})}
 <div id="rf-err" class="err"></div>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="saveRepayment('${loanId}','${repId||''}')">সেভ করুন</button></div>
 ${repId?`<div class="btnrow"><button class="btn danger" onclick="closeSheet();confirmBox('ডিলিট করবেন?','ফেরতের এন্ট্রি রিসাইকেল বিনে যাবে।','ডিলিট',()=>deleteRepayment('${loanId}','${repId}'))">${icon('trash',16)} ডিলিট</button></div>`:''}`)}
function saveRepayment(loanId,repId){const amount=num('rf-amount');
 if(amount<=0){$('#rf-err').textContent='পরিমাণ ঠিক দিন';return}
 const l=S.loans.find(x=>x.id===loanId);
 const data={amount,date:val('rf-date')||today(),method:val('rf-method'),...methodExtraVal('rf')};
 if(repId)Object.assign(l.repayments.find(x=>x.id===repId),data);else l.repayments.push({id:uid(),...data});
 save();closeSheet();toast('সেভ হয়েছে');render()}
/* ---------- notices & meetings ---------- */
function viewNotices(){
 const dueMembers=activeMembers().filter(m=>memberDue(m).due>0);
 $('#app').innerHTML=shell('home',`
 ${pageHead('নোটিশ ও সভা',viewOnly()?'':`<button class="btn sm" onclick="noticeForm()">${icon('plus',16)} নতুন</button>`)}
 ${dueMembers.length&&!viewOnly()?`<div class="card"><div class="nm" style="margin-bottom:6px">বকেয়া মনে করানো</div>
 ${dueMembers.map(m=>`<div class="row">${avaHtml(m)}
 <div style="flex:1"><div class="nm">${esc(m.name)}</div><div class="sm">বকেয়া ${taka(memberDue(m).due)}</div></div>
 ${m.mobile?`<a class="iconbtn wa" target="_blank" href="${waLink(m.mobile,dueReminder(m))}">${icon('msg',17)}</a>`:''}</div>`).join('')}</div>`:''}
 <div class="card flush">${S.notices.length?[...S.notices].sort((a,b)=>b.date.localeCompare(a.date)).map(n=>`<div class="row" style="align-items:flex-start">
 <div class="ava" style="${n.type==='meeting'?'background:#e2ecfd;color:#2b5cb8':'background:#fdf0d7;color:#9a7422'}">${icon(n.type==='meeting'?'users':'bell',19)}</div>
 <div style="flex:1;min-width:0"><div class="nm">${esc(n.title)} <span class="badge ${n.type==='meeting'?'warn':'ok'}">${n.type==='meeting'?'সভা':'নোটিশ'}</span></div>
 <div class="sm">${dateLabel(n.date)}</div>
 ${n.body?`<div style="font-size:14px;line-height:1.7;margin-top:4px;white-space:pre-wrap">${esc(n.body)}</div>`:''}</div>
 ${rowActions(`noticeForm('${n.id}')`,`askBinDelete('notice','${n.id}','${esc(n.title)}')`)}</div>`).join(''):emptyState('কোনো নোটিশ নেই',viewOnly()?'':`<button class="btn sm" onclick="noticeForm()">${icon('plus',15)} নতুন নোটিশ</button>`)}</div>`)}
function noticeForm(id){if(viewOnly())return;
 const n=id?S.notices.find(x=>x.id===id):{type:'notice',title:'',date:today(),body:''};
 openSheet(`<h3>${id?'সম্পাদনা':'নতুন নোটিশ / সভা'}</h3>
 ${field('ধরন',`<select id="nf-type"><option value="notice" ${n.type==='notice'?'selected':''}>নোটিশ</option><option value="meeting" ${n.type==='meeting'?'selected':''}>সভা</option></select>`)}
 ${field('শিরোনাম *',inp('nf-title',n.title))}
 ${field('তারিখ',dateField('nf-date',n.date))}
 ${field('বিবরণ / সিদ্ধান্ত',`<textarea id="nf-body" rows="4">${esc(n.body)}</textarea>`)}
 <div id="nf-err" class="err"></div>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="saveNotice('${id||''}')">সেভ করুন</button></div>
 ${id?`<div class="btnrow"><button class="btn danger" onclick="closeSheet();askBinDelete('notice','${id}','${esc(n.title)}')">${icon('trash',16)} ডিলিট</button></div>`:''}`)}
function saveNotice(id){const title=val('nf-title');
 if(!title){$('#nf-err').textContent='শিরোনাম দিন';return}
 const data={type:val('nf-type'),title,date:val('nf-date')||today(),body:val('nf-body')};
 if(id)Object.assign(S.notices.find(x=>x.id===id),data);
 else{S.notices.push({id:uid(),...data});
  pushMessage('all',data.type,(data.type==='meeting'?'সভা: ':'নোটিশ: ')+data.title,
   dateLabel(data.date)+(data.body?' · '+data.body.slice(0,120):''),{})}
 save();closeSheet();toast('সেভ হয়েছে');render()}
/* ---------- reports ---------- */
let reportTab='monthly',reportMonth=thisMonth(),reportYear=new Date().getFullYear();
function viewReports(){
 const tabs=[['monthly','মাসিক আদায়'],['incexp','আয়-ব্যয়'],['balance','তহবিলের বাকি'],['members','সদস্য বিবরণী'],['yearly','বাৎসরিক']];
 let body='';
 if(reportTab==='monthly'){
  const target=totalShares()*+set().perShare,collected=collectedFor(reportMonth);
  body=`<div class="filters" style="margin:0 0 12px">${monthFilter(reportMonth,"reportMonth=this.value;viewReports()",false)}</div>
  <div class="stat3"><div class="stat"><div class="v">${money(target)}</div><div class="l">লক্ষ্য</div></div>
  <div class="stat"><div class="v" style="color:var(--green)">${money(collected)}</div><div class="l">আদায়</div></div>
  <div class="stat"><div class="v" style="color:var(--rose-ink)">${money(Math.max(0,target-collected))}</div><div class="l">বাকি</div></div></div>
  <div class="card"><table><tr><th>সদস্য</th><th class="r">দেয়</th><th class="r">দিয়েছেন</th><th class="r">বাকি</th></tr>
  ${activeMembers().sort((a,b)=>a.no-b.no).map(m=>{const per=+m.shares*+set().perShare;
   const paid=sum(S.deposits.filter(d=>d.memberId===m.id&&d.forMonth===reportMonth),d=>+d.amount);
   return `<tr><td>${bn(m.no)} · ${esc(m.name)}</td><td class="r">${money(per)}</td><td class="r${paid?'':' zero-amt'}">${money(paid)}</td><td class="r${per-paid>0?'':' zero-amt'}" style="color:${per-paid>0?'var(--rose-ink)':'inherit'}">${money(Math.max(0,per-paid))}</td></tr>`}).join('')}
  </table></div>`}
 if(reportTab==='incexp'){
  const list=S.entries.filter(e=>e.date.slice(0,7)===reportMonth);
  const byHead=t=>{const g={};list.filter(e=>e.type===t).forEach(e=>g[e.head]=(g[e.head]||0)+ +e.amount);return g};
  const inc=byHead('income'),exp=byHead('expense');
  const dep=collectedFor(reportMonth);
  body=`<div class="filters" style="margin:0 0 12px">${monthFilter(reportMonth,"reportMonth=this.value;viewReports()",false)}</div>
  <div class="card"><div class="nm" style="margin-bottom:6px">আয়</div>
  <div class="sumrow"><span>সদস্য জমা</span><b>${taka(dep)}</b></div>
  ${Object.entries(inc).map(([h,v])=>`<div class="sumrow"><span>${esc(h)}</span><b>${taka(v)}</b></div>`).join('')}
  <div class="sumrow"><span>মোট আয়</span><b>${taka(dep+sum(Object.values(inc),v=>v))}</b></div></div>
  <div class="card"><div class="nm" style="margin-bottom:6px">ব্যয়</div>
  ${Object.entries(exp).length?Object.entries(exp).map(([h,v])=>`<div class="sumrow"><span>${esc(h)}</span><b>${taka(v)}</b></div>`).join(''):'<div class="sm">ব্যয় নেই</div>'}
  <div class="sumrow"><span>মোট ব্যয়</span><b>${taka(sum(Object.values(exp),v=>v))}</b></div></div>`}
 if(reportTab==='balance'){
  const b=balanceByMethod();
  body=`<div class="card">
  ${Object.entries(METHODS).map(([k,v])=>`<div class="sumrow"><span>${v}</span><b>${taka(b[k]||0)}</b></div>`).join('')}
  <div class="sumrow"><span>বিনিয়োগে আছে</span><b>${taka(investedOut())}</b></div>
  <div class="sumrow"><span>করযে বাকি</span><b>${taka(sum(S.loans,l=>loanOutstanding(l)))}</b></div>
  <div class="sumrow"><span>জনসেবা তহবিল</span><b>${taka(serviceBalance())}</b></div>
  <div class="sumrow"><span>মোট ফান্ড</span><b>${taka(fundTotal())}</b></div></div>`}
 if(reportTab==='members'){
  body=`<div class="card"><table><tr><th>সদস্য</th><th class="r">শেয়ার</th><th class="r">মোট জমা</th><th class="r">বকেয়া</th><th class="r">লাভ</th></tr>
  ${[...S.members].sort((a,b)=>a.no-b.no).map(m=>{const d=memberDue(m);
   const profit=sum(S.profitLedger.filter(p=>p.memberId===m.id),p=>+p.amount);
   return `<tr><td>${bn(m.no)} · ${esc(m.name)}</td><td class="r">${bn(m.shares)}</td><td class="r${d.paid?'':' zero-amt'}">${money(d.paid)}</td><td class="r${d.due?'':' zero-amt'}" style="color:${d.due?'var(--rose-ink)':'inherit'}">${money(d.due)}</td><td class="r${profit?'':' zero-amt'}">${money(profit)}</td></tr>`}).join('')}
  </table></div>
  <div class="btnrow no-print"><button class="btn soft" onclick="exportMembersCsv()">${icon('download',16)} CSV</button></div>`}
 if(reportTab==='yearly'){
  const y=String(reportYear);
  const dep=sum(S.deposits.filter(d=>d.forMonth.startsWith(y)),d=>+d.amount);
  const inc=sum(S.entries.filter(e=>e.type==='income'&&e.date.startsWith(y)),e=>+e.amount);
  const exp=sum(S.entries.filter(e=>e.type==='expense'&&e.date.startsWith(y)),e=>+e.amount);
  const prof=sum(S.invTx.filter(t=>t.type==='profit'&&t.date.startsWith(y)),t=>+t.amount)-sum(S.invTx.filter(t=>t.type==='loss'&&t.date.startsWith(y)),t=>+t.amount);
  const svc=sum(S.entries.filter(e=>e.type==='service'&&e.date.startsWith(y)),e=>+e.amount);
  body=`<div class="filters" style="margin:0 0 12px"><select onchange="reportYear=+this.value;viewReports()">
  ${[0,1,2,3,4].map(i=>{const yy=new Date().getFullYear()-i;return `<option value="${yy}" ${yy===reportYear?'selected':''}>${bn(yy)} সাল</option>`}).join('')}</select></div>
  <div class="card">
  <div class="sumrow"><span>সদস্য জমা</span><b>${taka(dep)}</b></div>
  <div class="sumrow"><span>অন্য আয়</span><b>${taka(inc)}</b></div>
  <div class="sumrow"><span>বিনিয়োগ লাভ</span><b>${taka(prof)}</b></div>
  <div class="sumrow"><span>ব্যয়</span><b>${taka(exp)}</b></div>
  <div class="sumrow"><span>জনসেবা ব্যয়</span><b>${taka(svc)}</b></div>
  <div class="sumrow"><span>বছরের বাকি</span><b>${taka(dep+inc+prof-exp-svc)}</b></div></div>
  <div class="card"><div class="nm" style="margin-bottom:8px">মাস অনুযায়ী আদায়</div>
  <table>${MONTHS.map((mn,i)=>{const ym=y+'-'+String(i+1).padStart(2,'0');
   const cv=collectedFor(ym);return `<tr><td>${mn}</td><td class="r${cv?'':' zero-amt'}">${taka(cv)}</td></tr>`}).join('')}</table></div>`}
 $('#app').innerHTML=shell('reports',`
 ${pageHead('রিপোর্ট',`<button class="iconbtn no-print" onclick="printReport()" aria-label="ছাপুন">${icon('print',18)}</button>`)}
 <div class="chips no-print">${tabs.map(([k,l])=>`<button class="chip ${reportTab===k?'on':''}" onclick="reportTab='${k}';viewReports()">${l}</button>`).join('')}</div>
 ${body}`)}
function exportMembersCsv(){
 const rows=[['নম্বর','নাম','মোবাইল','শেয়ার','মোট জমা','বকেয়া','লাভ']];
 S.members.forEach(m=>{const d=memberDue(m);rows.push([m.no,m.name,m.mobile||'',m.shares,d.paid,d.due,sum(S.profitLedger.filter(p=>p.memberId===m.id),p=>+p.amount)])});
 download('sodosso.csv',rows.map(r=>r.map(csvCell).join(',')).join('\n'));toast('CSV ডাউনলোড হয়েছে')}
function payAccountsHtml(){const s=set();const rows=['bkash','nagad','bank'].filter(k=>s.accounts[k].number)
 .map(k=>`<div class="sumrow"><span>${METHODS[k]}</span><b>${esc(s.accounts[k].name)} ${bn(s.accounts[k].number)}</b></div>`).join('');
 const cash=s.cashierName?`<div class="sumrow"><span>ক্যাশিয়ার</span><b>${esc(s.cashierName)}${s.cashierNumber?' · '+bn(s.cashierNumber):''}</b></div>`:'';
 const win=`<div class="sumrow"><span>জমার সময়</span><b>প্রতি মাসের ${bn(s.windowStart)}–${bn(s.windowEnd)} তারিখ</b></div>`;
 return win+cash+rows}
/* ---------- purpose ---------- */
function viewPurpose(){
 const s=set();
 $('#app').innerHTML=shell('home',`
 ${pageHead('উদ্দেশ্য')}
 <div class="card purpose"><img src="icon-512.png" alt="">
 <h3>${esc(s.orgName)}</h3><div class="ar">${esc(s.arabicName)}</div>
 <p>${esc(s.purpose)}</p>
 <div class="rline"></div>
 <div class="sumrow"><span>শেয়ারপ্রতি মাসিক জমা</span><b>${taka(s.perShare)}</b></div>
 <div class="sumrow"><span>জমার সময়</span><b>প্রতি মাসের ${bn(s.windowStart)}–${bn(s.windowEnd)} তারিখ</b></div>
 <div class="sumrow"><span>লাভ থেকে জনসেবা</span><b>${bn(s.publicPct)}%</b></div>
 ${s.cashierName?`<div class="sumrow"><span>ক্যাশিয়ার</span><b>${esc(s.cashierName)}${s.cashierNumber?' · '+bn(s.cashierNumber):''}</b></div>`:''}
 ${['bkash','nagad','bank'].filter(k=>s.accounts[k].number).map(k=>`<div class="sumrow"><span>${METHODS[k]}</span><b>${esc(s.accounts[k].name)} ${bn(s.accounts[k].number)}</b></div>`).join('')}
 </div>`)}
/* ---------- recycle bin page ---------- */
function viewBin(){
 $('#app').innerHTML=shell('home',`
 ${pageHead('রিসাইকেল বিন',S.bin.length&&isAdmin()?`<button class="btn sm danger" onclick="emptyBin()">বিন খালি করুন</button>`:'')}
 <div class="card flush">${S.bin.length?S.bin.map(b=>`<div class="row wrap2">
 <div style="flex:1;min-width:0"><div class="nm">${esc(b.label)}</div>
 <div class="sm">${BIN_KINDS[b.kind]||b.kind}${b.detail?' · '+esc(b.detail):''} · ডিলিট ${dateLabel(b.deletedAt)}</div></div>
 <div class="actions bin-actions"><button class="btn sm soft" onclick="restoreBin('${b.id}')">ফিরিয়ে আনুন</button>
 ${isAdmin()?`<button class="btn sm danger" onclick="purgeBin('${b.id}')">সম্পূর্ণ ডিলিট</button>`:''}</div>
 </div>`).join(''):emptyState('বিন খালি')}</div>`)}
/* ---------- settings ---------- */
let openSettingsSection=null,settingsDirty=false;
function setSettingsSectionState(section,open){
 section.classList.toggle('open',open);
 const head=section.querySelector('.set-acc-head'),body=section.querySelector('.set-acc-body');
 if(head)head.setAttribute('aria-expanded',open?'true':'false');
 if(body){body.setAttribute('aria-hidden',open?'false':'true');body.inert=!open}}
function toggleSettingsSection(head){
 const section=head.closest('.set-acc');if(!section)return;
 const willOpen=!section.classList.contains('open');
 $$('.set-acc.open').forEach(other=>{if(other!==section)setSettingsSectionState(other,false)});
 setSettingsSectionState(section,willOpen);
 openSettingsSection=willOpen?section.dataset.setSection:null}
function markSettingsDirty(e){
 if(!e.target.id||!e.target.id.startsWith('st-'))return;
 settingsDirty=true;
 const bar=document.getElementById('settings-save-bar');
 if(bar)bar.classList.add('show')}
function viewSettings(){
 if(!isAdmin()){viewOwnSettings();return}
 const s=set();
 const sec=(key,ic,cls,title,body,extra='')=>{const open=openSettingsSection===key;return `<section class="card set-card set-acc ${open?'open':''} ${extra}" data-set-section="${key}">
  <button type="button" class="set-head set-acc-head" aria-expanded="${open}" aria-controls="set-body-${key}" onclick="toggleSettingsSection(this)"><span class="set-ic ${cls}">${icon(ic,20)}</span><h3>${title}</h3><span class="set-chev" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></button>
  <div class="set-acc-body" id="set-body-${key}" aria-hidden="${!open}" ${open?'':'inert'}><div class="set-acc-inner">${body}</div></div></section>`};
 const accDot={bkash:'#e2136e',nagad:'#f6921e',bank:'#2b5cb8'};
 $('#app').innerHTML=shell('home',`
 ${pageHead('সেটিংস')}
 <div class="set-wrap" oninput="markSettingsDirty(event)" onchange="markSettingsDirty(event)">
 <div class="set-hero"><div class="set-hero-row">
  <button class="hero-photo" onclick="pickPhoto('admin-photo')" aria-label="নিজের ছবি বদলান">${ownPhoto()?`<img src="${ownPhoto()}" alt="">`:`<img src="icon-192.png" alt="">`}<span class="hero-photo-edit">${icon('edit',12)}</span></button>
  <div class="set-hero-t"><div class="nm">${esc(profile?.name||s.adminName||s.orgName)}</div>
  ${(profile?.name||s.adminName||s.orgName)!==s.orgName?`<div class="ar">${esc(s.orgName)}</div>`:''}</div>
  <span class="set-role">${icon('user',14)} সুপার অ্যাডমিন</span></div>
  <button class="set-logout" onclick="confirmLogout()">${icon('back',17)} সাধারণ লগ আউট</button>
</div>
 ${sec('org','book','c-green','প্রতিষ্ঠান',`
  ${field('প্রতিষ্ঠানের নাম',inp('st-org',s.orgName))}
  ${field('ইংরেজি নাম',inp('st-org-en',s.orgNameEn||''))}
  ${field('সুপার অ্যাডমিনের নাম (ঐচ্ছিক)',inp('st-adminname',s.adminName||profile?.name||''))}
  ${field('সুপার অ্যাডমিনের WhatsApp নম্বর',inp('st-adminwa',s.adminWhatsapp||'','inputmode="tel"'))}
  ${field('আরবি নাম',inp('st-arabic',s.arabicName))}
  ${field('উদ্দেশ্য',`<textarea id="st-purpose" rows="4">${esc(s.purpose)}</textarea>`)}`)}
 ${sec('rules','wallet','c-peach','জমার নিয়ম',`
  ${field('শেয়ারপ্রতি মাসিক জমা (টাকা)',inp('st-pershare',s.perShare,'inputmode="numeric" type="number" min="1"'))}
  <div class="set-2col"><div>${field('জমা শুরুর তারিখ',inp('st-wstart',s.windowStart,'inputmode="numeric" type="number" min="1" max="28"'))}</div>
  <div>${field('জমা শেষের তারিখ',inp('st-wend',s.windowEnd,'inputmode="numeric" type="number" min="1" max="28"'))}</div></div>
  ${field('লাভ থেকে জনসেবা (%)',inp('st-publicpct',s.publicPct,'inputmode="numeric" type="number" min="0" max="100"'))}
  <div class="switch"><span>বিলম্ব ফি</span><button class="tgl ${s.lateFeeOn?'on':''}" onclick="toggleSetting('lateFeeOn')"></button></div>
  ${s.lateFeeOn?field('মাসপ্রতি বিলম্ব ফি (টাকা)',inp('st-latefee',s.lateFee,'inputmode="numeric" type="number" min="0"')):''}`)}
 ${sec('accounts','phone','c-rose','ক্যাশিয়ার ও হিসাব',`
  <div class="set-sub">ক্যাশিয়ার</div>
  ${field('নাম',inp('st-cashier',s.cashierName))}
  ${field('মোবাইল',inp('st-cashiernum',s.cashierNumber,'inputmode="tel"'))}
  ${['bkash','nagad','bank'].map(k=>`<div class="set-sub"><i class="acc-dot" style="background:${accDot[k]}"></i>${METHODS[k]}</div>
  ${field('হিসাবের নাম',inp('st-acc-'+k+'-name',s.accounts[k].name))}
  ${field('নম্বর',inp('st-acc-'+k+'-number',s.accounts[k].number))}`).join('')}`)}
 ${sec('signature','edit','c-amber','সুপার অ্যাডমিনের স্বাক্ষর',`
  ${s.signature?`<div class="sign-prev"><img src="${s.signature}" alt=""></div>
  <div class="btnrow"><button class="btn soft" onclick="signaturePad()">আবার আঁকুন</button>
  <button class="btn soft" onclick="pickPhoto('signature')">ছবি দিন</button>
  <button class="btn danger" onclick="clearSignature()">মুছুন</button></div>`
  :`<div class="btnrow" style="margin-top:2px"><button class="btn" onclick="signaturePad()">স্বাক্ষর আঁকুন</button>
  <button class="btn soft" onclick="pickPhoto('signature')">ছবি তুলে দিন</button></div>`}`)}
 ${sec('users','users','c-blue','ব্যবহারকারী',`
  <div id="users-box"><div class="sm" style="padding:8px 0">লোড হচ্ছে…</div></div>
  <div class="btnrow"><button class="btn soft" onclick="createUserForm()">${icon('plus',16)} নতুন ব্যবহারকারী</button></div>`)}
 ${sec('other','gear','c-amber','অন্যান্য',`
  <div class="switch"><span>করযে হাসানা</span><button class="tgl ${s.qardOn?'on':''}" onclick="toggleSetting('qardOn')"></button></div>
  ${securityLockRows()}`)}
 ${sec('data','download','c-green','তথ্য',`
  <div class="btnrow" style="margin-top:2px"><button class="btn soft" onclick="exportBackup()">${icon('download',16)} ব্যাকআপ ডাউনলোড</button>
  <label class="btn soft" style="margin:0;cursor:pointer">${icon('share',16)} ব্যাকআপ ফিরিয়ে আনুন<input type="file" accept=".json,application/json" style="display:none" onchange="importBackup(this)"></label></div>
  <div class="btnrow">${S.demo?`<button class="btn danger" onclick="clearDemo()">ডেমো তথ্য মুছুন</button>`
  :`<button class="btn soft" onclick="loadDemo()">ডেমো তথ্য লোড করুন</button>`}
  <a class="btn soft" href="#/bin">${icon('trash',16)} রিসাইকেল বিন (${bn(S.bin.length)})</a></div>`)}
 <section class="card set-card set-acc danger-card ${openSettingsSection==='danger'?'open':''}" data-set-section="danger">
  <button type="button" class="set-head set-acc-head" aria-expanded="${openSettingsSection==='danger'}" aria-controls="set-body-danger" onclick="toggleSettingsSection(this)"><span class="set-ic c-rose">${icon('trash',20)}</span><h3>বিপদজনক</h3><span class="set-chev" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></button>
  <div class="set-acc-body" id="set-body-danger" aria-hidden="${openSettingsSection!=='danger'}" ${openSettingsSection==='danger'?'':'inert'}><div class="set-acc-inner">
  <div class="danger-opt">
   <button class="btn danger" onclick="clearAllData()">শুধু তথ্য মুছুন</button></div>
  <div class="danger-opt">
   <button class="btn danger-solid" onclick="wipeAllForm()">সবকিছু ডিলিট করে বের হয়ে যান</button></div>
  </div></div>
 </section>
 </div>
 <div class="set-save-bar ${settingsDirty?'show':''}" id="settings-save-bar"><button class="btn" onclick="saveSettings()">${icon('edit',17)} সেটিংস সেভ করুন</button></div>`);
 loadUsers()}
function toggleSetting(k){
 openSettingsSection=k==='lateFeeOn'?'rules':'other';
 const y=window.scrollY;saveSettings(true);S.settings[k]=!S.settings[k];save();render();window.scrollTo(0,y)}
function saveSettings(quiet){
 const s=set();
 s.orgName=val('st-org')||s.orgName;if(document.getElementById('st-org-en'))s.orgNameEn=val('st-org-en');s.arabicName=val('st-arabic');s.purpose=val('st-purpose');
 if(document.getElementById('st-adminname'))s.adminName=val('st-adminname');
 if(document.getElementById('st-adminwa'))s.adminWhatsapp=val('st-adminwa');
 s.perShare=Math.max(1,num('st-pershare')||s.perShare);
 s.windowStart=Math.min(28,Math.max(1,num('st-wstart')||s.windowStart));
 s.windowEnd=Math.min(28,Math.max(s.windowStart,num('st-wend')||s.windowEnd));
 s.publicPct=val('st-publicpct')===''?s.publicPct:Math.min(100,Math.max(0,num('st-publicpct')));
 if(document.getElementById('st-latefee'))s.lateFee=Math.max(0,num('st-latefee'));
 s.cashierName=val('st-cashier');s.cashierNumber=val('st-cashiernum');
 ['bkash','nagad','bank'].forEach(k=>{s.accounts[k]={name:val('st-acc-'+k+'-name'),number:val('st-acc-'+k+'-number')}});
 settingsDirty=false;save();
 if(!quiet){const y=window.scrollY;toast('সেটিংস সেভ হয়েছে');render();window.scrollTo(0,y)}}
function changePinForm(){
 openSheet(`<h3>${set().pin?'পিন বদলান':'পিন সেট করুন'}</h3>
 ${set().pin?field('আগের পিন',inp('pin-old','','inputmode="numeric" maxlength="4" type="password"')):''}
 ${field('নতুন পিন (৪ সংখ্যা)',inp('pin-new','','inputmode="numeric" maxlength="4" type="password"'))}
 ${field('আবার নতুন পিন',inp('pin-new2','','inputmode="numeric" maxlength="4" type="password"'))}
 <div id="pin2-err" class="err"></div>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="savePin()">সেভ করুন</button></div>`)}
function savePin(){
 if(set().pin&&val('pin-old')!==set().pin){$('#pin2-err').textContent='আগের পিন ভুল';return}
 const n=val('pin-new');
 if(!/^\d{4}$/.test(n)){$('#pin2-err').textContent='৪ সংখ্যার পিন দিন';return}
 if(n!==val('pin-new2')){$('#pin2-err').textContent='দুই পিন মেলেনি';return}
 S.settings.pin=n;S.settings.pinOn=true;openSettingsSection='other';const y=window.scrollY;
 save();closeSheet();toast('পিন সেভ হয়েছে');render();window.scrollTo(0,y)}
function exportBackup(){download('ukhuwah-backup-'+today()+'.json',JSON.stringify(S,null,1),'application/json');toast('ব্যাকআপ ডাউনলোড হয়েছে')}
function importBackup(input){
 const f=input.files[0];if(!f)return;
 f.text().then(t=>{try{const data=JSON.parse(t);
  if(!data.settings||!Array.isArray(data.members))throw 0;
  confirmBox('ব্যাকআপ ফিরিয়ে আনবেন?','বর্তমান তথ্য বদলে ব্যাকআপের তথ্য বসবে।','ফিরিয়ে আনুন',()=>{
   S={...defaultState(),...data};save(true);toast('ব্যাকআপ ফিরিয়ে আনা হয়েছে');location.hash='#/home';render()});
 }catch(e){toast('ফাইলটি ঠিক নয়')}})}
function clearAllData(){
 openSheet(`<h3>সব তথ্য মুছবেন?</h3><p style="color:#55655a;font-size:14.5px;line-height:1.7">সদস্য, জমা, হিসাব—সব মুছে যাবে। নিশ্চিত হতে নিচে <b>মুছুন</b> লিখুন।</p>
 ${field('নিশ্চিত করতে লিখুন',inp('clear-confirm'))}
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn danger" onclick="doClearAll()">সব মুছুন</button></div>`)}
async function doClearAll(){if(val('clear-confirm')!=='মুছুন'){toast('ঠিকমতো লিখুন');return}
 if(ONLINE&&!session){toast('আগে লগইন করুন');return}
 if(ONLINE&&!isAdmin()){toast('শুধু সুপার অ্যাডমিন সব তথ্য মুছতে পারবেন');return}
 const pin=set().pin,pinOn=set().pinOn,fresh=defaultState();
 fresh.settings.pin=pin;fresh.settings.pinOn=pinOn;
 wiping=true;clearTimeout(syncTimer);pendingSync=false;
 openSheet(`<h3>মোছা হচ্ছে…</h3><p style="color:#55655a;font-size:14.5px;line-height:1.7">অপেক্ষা করুন, পেজ বন্ধ করবেন না।</p>`);
 try{
  if(ONLINE){
   /* প্রতিটি DELETE-এ ফিল্টার বাধ্যতামূলক — ফিল্টার ছাড়া সার্ভার
      "DELETE requires a WHERE clause" বলে ফিরিয়ে দেয় */
   const tables=[...Object.values(COLS).map(t=>[t,'id']),['heads','id'],['settings','key']];
   for(const[table,pk]of tables){
    const r=await api('/rest/v1/'+table+'?'+pk+'=not.is.null',{method:'DELETE'});
    if(!r.ok)throw new Error('delete failed')}
   const {pin:_p,pinOn:_po,...rest}=fresh.settings;
   let r=await api('/rest/v1/heads?on_conflict=id',{method:'POST',
    headers:{Prefer:'resolution=merge-duplicates'},
    body:JSON.stringify(Object.entries(fresh.heads).map(([type,heads])=>({id:type,data:{type,heads}})))});
   if(!r.ok)throw new Error('heads failed');
   r=await api('/rest/v1/settings?on_conflict=key',{method:'POST',
    headers:{Prefer:'resolution=merge-duplicates'},
    body:JSON.stringify({key:'app',value:{settings:rest,counters:fresh.counters,demo:false}})});
   if(!r.ok)throw new Error('settings failed')}
  S=fresh;localStorage.setItem(KEY,JSON.stringify(S));
  lastSnapshot=ONLINE?snapshot():null;persistSnapshot();fundSummary=null;
  localStorage.removeItem('ukhuwah-my-application');
  wiping=false;closeSheet();toast('সব তথ্য মোছা হয়েছে');location.hash='#/home';render();
 }catch(e){wiping=false;closeSheet();
  toast('মোছা যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন');
  if(ONLINE)loadRemote().then(ok=>{if(ok)render()})}}
function confirmLogout(){
 openSheet(`<h3>সাধারণ লগ আউট করবেন?</h3>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="closeSheet();logout()">লগ আউট</button></div>`)}
/* সব তথ্য + মালিকের হিসাব মুছে লগ আউট (শুধু অ্যাডমিন) */
function wipeAllForm(){
 if(!isAdmin()){toast('শুধু সুপার অ্যাডমিন পারবেন');return}
 openSheet(`<h3>সব তথ্য ও মালিকের হিসাব মুছবেন?</h3>
 <p style="color:#55655a;font-size:14.5px;line-height:1.75">সদস্য, জমা, হিসাব, সেটিংস—<b>সব তথ্য</b> এবং <b>মালিকের লগইন হিসাবসহ সবার হিসাব</b> সম্পূর্ণ মুছে যাবে। আর ফিরিয়ে আনা যাবে না।</p>
 <p style="color:var(--rose-ink);font-size:14px;line-height:1.7;margin-top:8px">দরকার হলে আগে ব্যাকআপ ডাউনলোড করে রাখুন। নিশ্চিত হতে নিচে <b>মুছুন</b> লিখুন।</p>
 ${field('নিশ্চিত করতে লিখুন',inp('wipe-confirm'))}
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn danger-solid" onclick="wipeAllStep2()">সব মুছে লগ আউট</button></div>`)}
function wipeAllStep2(){
 if(val('wipe-confirm')!=='মুছুন'){toast('ঠিকমতো লিখুন');return}
 confirmBox('শেষ নিশ্চিতকরণ','সত্যিই সব তথ্য ও মালিকের হিসাব মুছে লগ আউট করবেন? এটি আর ফিরিয়ে আনা যাবে না।','হ্যাঁ, সব মুছুন',doWipeAll)}
async function doWipeAll(){
 if(!ONLINE||!session){toast('সার্ভার সংযোগ নেই, মোছা যায়নি');return}
 wiping=true;clearTimeout(syncTimer);pendingSync=false;
 openSheet(`<h3>মোছা হচ্ছে…</h3><p style="color:#55655a;font-size:14.5px;line-height:1.7">অপেক্ষা করুন, পেজ বন্ধ করবেন না।</p>`);
 try{
  const r=await api('/rest/v1/rpc/wipe_all_data',{method:'POST',body:'{}'});
  if(!r.ok){const d=await r.json().catch(()=>({}));
   throw new Error(friendlyError(d.message||d.hint,'আবার চেষ্টা করুন'))}
 }catch(e){wiping=false;closeSheet();toast('মোছা যায়নি। '+friendlyError(e,'ইন্টারনেট দেখে আবার চেষ্টা করুন'));return}
 /* সার্ভারে মোছা শেষ — এখন এই ডিভাইসের সব তথ্য মুছে লগ আউট */
 clearTimeout(syncTimer);pendingSync=false;lastSnapshot=null;try{localStorage.removeItem(SNAP_KEY)}catch(e){}fundSummary=null;
 S=defaultState();session=null;profile=null;
 localStorage.removeItem(KEY);localStorage.removeItem('ukhuwah-session');localStorage.removeItem(LOCK_KEY);
 localStorage.removeItem('ukhuwah-my-application');
 sessionStorage.removeItem('unlocked');
 if(window.caches)caches.keys().then(ks=>ks.forEach(k=>caches.delete(k))).catch(()=>{});
 wiping=false;closeSheet();location.hash='#/home';render();
 toast('সব তথ্য ও মালিকের হিসাব মোছা হয়েছে')}

/* ---------- demo data ---------- */
function loadDemo(){
 if(S.members.length){toast('আগে থেকে তথ্য আছে, ডেমো লোড হয়নি');return}
 const names=[['মোঃ আব্দুল করিম',3],['মোঃ শফিকুল ইসলাম',2],['মোঃ রফিকুল হাসান',2],['মোঃ জাহিদুল ইসলাম',2],['মোঃ তানভীর আহমদ',2],['মোঃ সাইফুল ইসলাম',2],['মোঃ নুরুল আমিন',2],['মোঃ হাবিবুর রহমান',2],['মোঃ ওমর ফারুক',1]];
 const start=addMonths(thisMonth(),-5);
 names.forEach(([name,shares],i)=>{
  S.members.push({id:uid(),no:S.counters.member++,name,mobile:'0171000000'+(i+1),shares,
   joinDate:start+'-05',nominee:'',address:'',status:'active'})});
 for(let k=0;k<6;k++){const ym=addMonths(start,k);
  S.members.forEach((m,i)=>{
   const skip=(k===5&&i<3)||(k===4&&i===1);
   if(skip)return;
   S.deposits.push({id:uid(),receiptNo:S.counters.receipt,receiptSeq:S.counters.receipt++,memberId:m.id,forMonth:ym,
    amount:m.shares*set().perShare,date:ym+'-'+String(Math.min(28,set().windowStart)).padStart(2,'0'),method:i%3===0?'bkash':'cash',txid:'',note:''})})}
 S.entries.push({id:uid(),type:'expense',head:'ছাপা ও কাগজ',amount:450,date:addMonths(thisMonth(),-1)+'-20',method:'cash',note:'রসিদ বই'});
 const inv={id:uid(),name:'কাপড়ের ব্যবসায় বিনিয়োগ',date:addMonths(thisMonth(),-3)+'-10',amount:30000,method:'cash',note:'ডেমো',closed:false};
 S.investments.push(inv);
 S.invTx.push({id:uid(),projectId:inv.id,type:'profit',amount:3600,date:addMonths(thisMonth(),-1)+'-25',method:'cash',note:'ডেমো লাভ'});
 S.notices.push({id:uid(),type:'notice',title:'মাসিক জমার সময়',date:today(),body:'প্রতি মাসের '+bn(set().windowStart)+'–'+bn(set().windowEnd)+' তারিখের মধ্যে জমা দিন।'});
 S.demo=true;save();toast('ডেমো তথ্য লোড হয়েছে');location.hash='#/home';render()}
function clearDemo(){confirmBox('ডেমো তথ্য মুছবেন?','ডেমো সদস্য ও হিসাব সব মুছে যাবে।','মুছুন',()=>{
 const pin=set().pin,settings={...set()};S=defaultState();S.settings={...settings,pin};save(true);
 toast('ডেমো তথ্য মোছা হয়েছে');location.hash='#/home';render()})}
/* ---------- ইনবক্স, আবেদন, রসিদ ছবি, ছাপা ---------- */
function myUid(){return session?.user?.id||'local'}
function pushMessage(to,type,title,body,extra){
 S.messages.unshift({id:uid(),to,type,title,body:body||'',date:today(),ts:Date.now(),
  readBy:[myUid()],...(extra||{})})}
function msgVisible(m){
 if(isAdmin())return true;
 return m.to==='all'||m.to===myUid()||(profile?.member_id&&m.to===profile.member_id)}
function myMessages(){return [...S.messages].filter(msgVisible).sort((a,b)=>(b.ts||0)-(a.ts||0))}
function unreadCount(){if(!profile&&ONLINE)return 0;
 return myMessages().filter(m=>!(m.readBy||[]).includes(myUid())).length}
function markRead(id){const m=S.messages.find(x=>x.id===id);if(!m)return;
 if(!(m.readBy||[]).includes(myUid())){m.readBy=[...(m.readBy||[]),myUid()];save()}}
const MSG_ICON={application:'user',approved:'user',rejected:'user',depapp:'wallet',deposit:'receipt',
 notice:'bell',meeting:'users',profit:'chart',info:'msg'};
function appRowHtml(a){
 const un=S.messages.some(m=>m.type==='application'&&m.applicationId===a.id&&!(m.readBy||[]).includes(myUid()));
 return `<button type="button" class="row inbox-row app-row ${un?'unread':''}" onclick="applicationDetail('${a.id}')">
  ${applicationPhoto(a)?`<span class="ava" style="padding:0;overflow:hidden"><img src="${applicationPhoto(a)}" alt="" style="width:100%;height:100%;object-fit:cover"></span>`:`<span class="ava" style="background:#dff2e9;color:var(--green)">${icon('user',19)}</span>`}
  <span style="flex:1;min-width:0;text-align:left">
   <span class="nm ellipsis" style="display:block">${esc(a.name||'আবেদনকারী')}</span>
   <span class="sm ellipsis" style="display:block">${esc(a.address||'—')}${a.mobile?' · '+bn(a.mobile):''}</span></span>
  <span class="amt"><span class="badge warn">আবেদন</span>${un?'<span class="unread-dot"></span>':''}</span></button>`}
function depAppRowHtml(a){
 const m=memberById(a.memberId);
 const un=S.messages.some(x=>x.type==='depapp'&&x.depAppId===a.id&&!(x.readBy||[]).includes(myUid()));
 return `<button type="button" class="row inbox-row app-row ${un?'unread':''}" onclick="depAppDetail('${a.id}')">
  ${avaHtml(m)}
  <span style="flex:1;min-width:0;text-align:left">
   <span class="nm ellipsis" style="display:block">${esc(m?m.name:(a.name||'সদস্য'))}</span>
   <span class="sm ellipsis" style="display:block">${esc((m&&m.address)||'—')}${(m&&m.mobile)?' · '+bn(m.mobile):''}</span></span>
  <span class="amt"><b>${taka(a.amount)}</b><br><span class="badge warn">জমার আবেদন</span>${un?'<span class="unread-dot"></span>':''}</span></button>`}
let inboxSelect=null; /* null অথবা সিলেক্ট করা মেসেজ id-র Set — শুধু মেসেজ, আবেদন নয় */
function inboxRowClick(id){
 if(inboxSelect){inboxSelect.has(id)?inboxSelect.delete(id):inboxSelect.add(id);viewInbox();return}
 openMessage(id)}
function inboxLongPress(id){
 if(!inboxSelect){inboxSelect=new Set([id]);viewInbox()}}
function inboxSelectAll(){
 const ids=myMessages().filter(m=>!(isAdmin()&&(m.type==='application'||m.type==='depapp'))).map(m=>m.id);
 inboxSelect=new Set(inboxSelect&&inboxSelect.size===ids.length?[]:ids);viewInbox()}
function inboxSelectCancel(){inboxSelect=null;viewInbox()}
function deleteMessages(ids){
 ids=[...ids].filter(id=>S.messages.some(m=>m.id===id));
 if(!ids.length)return;
 confirmBox('ডিলিট করবেন?',bn(ids.length)+'টি মেসেজ রিসাইকেল বিনে যাবে।','ডিলিট',()=>{
  ids.forEach(id=>{const i=S.messages.findIndex(m=>m.id===id);if(i<0)return;
   const m=S.messages.splice(i,1)[0];
   S.bin.unshift({id:uid(),kind:'message',label:m.title,detail:dateLabel(m.date),deletedAt:today(),data:m,extra:{}})});
  inboxSelect=null;save();toast('রিসাইকেল বিনে পাঠানো হয়েছে');render()})}
function viewInbox(){
 const list=myMessages().filter(m=>!(isAdmin()&&(m.type==='application'||m.type==='depapp')));
 const pa=isAdmin()?pendingApps():[], pd=isAdmin()?pendingDepApps():[];
 const sel=inboxSelect;
 $('#app').innerHTML=shell('home',`
 ${pageHead('ইনবক্স'+(unreadCount()?' ('+bn(unreadCount())+')':''))}
 ${sel?`<div class="inbox-bar">
  <button type="button" class="btn soft sm" onclick="inboxSelectAll()">সব সিলেক্ট</button>
  <button type="button" class="btn danger sm" ${sel.size?'':'disabled'} onclick="deleteMessages(inboxSelect)">ডিলিট${sel.size?' ('+bn(sel.size)+')':''}</button>
  <button type="button" class="btn soft sm" onclick="inboxSelectCancel()">বাতিল</button></div>`:''}
 ${pa.length?`<div class="sect"><h3>সদস্য আবেদন (${bn(pa.length)})</h3></div>
 <div class="card flush">${pa.map(appRowHtml).join('')}</div>`:''}
 ${pd.length?`<div class="sect"><h3>জমার আবেদন (${bn(pd.length)})</h3></div>
 <div class="card flush">${pd.map(depAppRowHtml).join('')}</div>`:''}
 ${(pa.length||pd.length)&&list.length?`<div class="sect"><h3>মেসেজ</h3></div>`:''}
 <div class="card flush">${list.length?list.slice(0,100).map(m=>{
  const un=!(m.readBy||[]).includes(myUid());
  const checked=sel&&sel.has(m.id);
  return `<button type="button" class="row inbox-row msg-row ${un?'unread':''} ${checked?'selected':''}" data-mid="${m.id}" onclick="inboxRowClick('${m.id}')">
  ${sel?`<span class="sel-box ${checked?'on':''}">${checked?icon('check',14):''}</span>`:''}
  <span class="ava" style="${un?'background:#dff2e9;color:var(--green)':'background:#f0ede2;color:#8a7a4a'}">${icon(MSG_ICON[m.type]||'msg',19)}</span>
  <span style="flex:1;min-width:0;text-align:left"><span class="nm">${esc(m.title)}</span>
  <span class="sm ellipsis" style="display:block">${esc(m.body||'')}</span></span>
  <span class="amt"><span class="sm nowrap">${dateLabel(m.date)}</span>${un?'<span class="unread-dot"></span>':''}</span></button>`}).join('')
  :(pa.length||pd.length?'':emptyState('ইনবক্স খালি'))}</div>`);
 /* চেপে ধরে রাখলে সিলেক্ট মোড */
 document.querySelectorAll('.msg-row').forEach(el=>{
  let timer=null,fired=false;
  const start=()=>{fired=false;timer=setTimeout(()=>{fired=true;inboxLongPress(el.dataset.mid)},500)};
  const cancel=()=>clearTimeout(timer);
  el.addEventListener('pointerdown',start);
  el.addEventListener('pointerup',cancel);
  el.addEventListener('pointerleave',cancel);
  el.addEventListener('pointercancel',cancel);
  el.addEventListener('contextmenu',e=>e.preventDefault());
  el.addEventListener('click',e=>{if(fired){e.stopImmediatePropagation();e.preventDefault();fired=false}},true)})}
function markRelatedRead(type,key,val2){
 S.messages.forEach(m=>{if(m.type===type&&m[key]===val2&&!(m.readBy||[]).includes(myUid()))
  m.readBy=[...(m.readBy||[]),myUid()]});save()}
function openMessage(id){
 try{
 const m=S.messages.find(x=>x.id===id);if(!m){toast('মেসেজ পাওয়া যায়নি');render();return}markRead(id);
 if(m.type==='application'&&isAdmin()){
   const a=S.applications.find(x=>x.id===m.applicationId)||pendingApps()[0];
   if(a){applicationDetail(a.id);return}
   toast('আবেদনটি পাওয়া যায়নি — আবার লোড করুন');render();return}
 if(m.type==='depapp'&&isAdmin()){
   const a=S.depApps.find(x=>x.id===m.depAppId)||pendingDepApps()[0];
   if(a){depAppDetail(a.id);return}
   toast('জমার আবেদনটি পাওয়া যায়নি — আবার লোড করুন');render();return}
 let action='';
 if(m.depositId&&S.deposits.find(d=>d.id===m.depositId))
  action=`<div class="btnrow"><a class="btn" href="#/receipt/${m.depositId}" onclick="closeSheet()">রসিদ দেখুন</a>
  <button type="button" class="btn soft" onclick="receiptPng('${m.depositId}','share')">WhatsApp-এ পাঠান</button></div>`;
 else if(m.type==='notice'||m.type==='meeting')
  action=`<div class="btnrow"><a class="btn" href="#/notices" onclick="closeSheet()">নোটিশ দেখুন</a></div>`;
 else if(m.type==='approved')
  action=`<div class="btnrow"><a class="btn" href="#/profile" onclick="closeSheet()">আমার প্রোফাইল</a></div>`;
 openSheet(`<h3>${esc(m.title)}</h3>
 <div class="sm" style="margin-bottom:8px">${dateLabel(m.date)}</div>
 <p style="color:#44544a;font-size:15px;line-height:1.8;white-space:pre-wrap">${esc(m.body||'')}</p>
 ${action}
 <div class="btnrow"><button type="button" class="btn danger" onclick="closeSheet();deleteMessages(['${m.id}'])">${icon('trash',16)} ডিলিট</button>
 <button type="button" class="btn soft" onclick="closeSheet();render()">বন্ধ করুন</button></div>`)
 }catch(e){toast('খোলা যায়নি। '+friendlyError(e,'আবার চেষ্টা করুন'))}}
const pendingApps=()=>S.applications.filter(a=>a.status==='pending');
const pendingDepApps=()=>S.depApps.filter(a=>a.status==='pending');

/* সদস্য আবেদন: সুপার অ্যাডমিন দেখে এডিট/অনুমোদন/বাতিল */
function commentBoxHtml(id){return field('মন্তব্য / মেসেজ (ঐচ্ছিক)',
 `<textarea id="${id}" rows="2"></textarea>`)}
async function sendComment(toUserId,mobile,name,commentId){
 const text=val(commentId);
 if(!text){toast('আগে মন্তব্য লিখুন');return false}
 pushMessage(toUserId,'info','সুপার অ্যাডমিনের মেসেজ',text,{});
 save();toast('মেসেজ পাঠানো হয়েছে');return text}
function applicationDetail(appId){
 try{
 const a=S.applications.find(x=>x.id===appId);
 if(!a){toast('আবেদন পাওয়া যায়নি — আবার লোড করুন');return}
 markRelatedRead('application','applicationId',a.id);
 appEditPhoto=applicationPhoto(a);
 openSheet(`<h3>সদস্য আবেদন</h3>
 <div class="photo-pick"><div class="photo-prev" id="ae-photo-prev">${applicationPhoto(a)?`<img src="${applicationPhoto(a)}" alt="">`:icon('user',30)}</div>
 <button type="button" class="btn soft sm" onclick="pickPhoto('app-edit')">ছবি বদলান</button></div>
 ${field('নাম *',inp('ae-name',a.name))}
 <div class="set-2col"><div>${field('মোবাইল',inp('ae-mobile',a.mobile||'','inputmode="tel"'))}</div>
 <div>${field('শেয়ার সংখ্যা *',inp('ae-shares',a.shares||1,'inputmode="numeric" type="number" min="1"'))}</div></div>
 ${field('ঠিকানা',inp('ae-address',a.address||'',''))}
 <div class="sumrow"><span>ইমেইল</span><b>${esc(a.email||'—')}</b></div>
 <div class="sumrow"><span>আবেদনের তারিখ</span><b>${dateLabel(a.date)||'—'}</b></div>
 <div class="sumrow"><span>অবস্থা</span><b>${a.status==='pending'?'বিবেচনাধীন':a.status==='approved'?'অনুমোদিত':'বাতিল'}</b></div>
 ${commentBoxHtml('ae-comment')}
 <div id="ae-err" class="err"></div>
 <div class="sheet-actions">
  ${a.status==='pending'?`<div class="btnrow"><button type="button" class="btn danger" onclick="rejectApplication('${a.id}')">বাতিল</button>
  <button type="button" class="btn" onclick="approveApplication('${a.id}')">অনুমোদন</button></div>`
  :a.status==='approved'?`<div class="btnrow"><button type="button" class="btn" onclick="approveApplication('${a.id}')">হিসাব যুক্ত করুন</button></div>`:''}
  <div class="btnrow"><button type="button" class="btn soft" onclick="sendAppComment('${a.id}')">${icon('msg',16)} মেসেজ পাঠান</button>
  ${a.mobile?`<button type="button" class="btn soft" onclick="waAppComment('${a.id}')">${icon('wa',16)} WhatsApp</button>`:''}
  <button type="button" class="btn soft" onclick="closeSheet();render()">বন্ধ</button></div>
 </div>`)
 }catch(e){toast('খোলা যায়নি। '+friendlyError(e,'আবার চেষ্টা করুন'))}}
async function sendAppComment(appId){
 const a=S.applications.find(x=>x.id===appId);if(!a)return;
 const t=await sendComment(a.userId,a.mobile,a.name,'ae-comment');
 if(t){closeSheet();render()}}
function waAppComment(appId){
 const a=S.applications.find(x=>x.id===appId);if(!a||!a.mobile)return;
 const text=val('ae-comment')||('আসসালামু আলাইকুম '+a.name+', '+set().orgName+' থেকে বলছি। আপনার সদস্য আবেদনের বিষয়ে।');
 window.open(waLink(a.mobile,text),'_blank')}
let approvingApp=false;
async function approveApplication(appId){
 if(approvingApp)return;approvingApp=true;
 try{
 const a=S.applications.find(x=>x.id===appId);
 if(!a){toast('আবেদন পাওয়া যায়নি');return}
 const name=val('ae-name')||a.name,shares=parseInt(val('ae-shares'))||a.shares||1;
 if(!name||!shares||shares<1){const e=$('#ae-err');if(e)e.textContent='নাম ও শেয়ার ঠিক দিন';toast('নাম ও শেয়ার ঠিক দিন');return}
 let member=a.memberId?memberById(a.memberId):null;
 if(!member){
  const newNo=Math.max(S.counters.member||1,Math.max(0,...S.members.map(m=>+m.no||0))+1);
  S.counters.member=newNo+1;
  member={id:uid(),no:newNo,name,mobile:val('ae-mobile'),shares,
   joinDate:today(),nominee:'',address:val('ae-address'),status:'active',photo:appEditPhoto||a.photo||''};
  S.members.push(member);renumberMembers();
  Object.assign(a,{name,mobile:member.mobile,shares,address:member.address,photo:member.photo,status:'approved',memberId:member.id});
  pushMessage(a.userId,'approved','স্বাগতম! সদস্যপদ অনুমোদিত হয়েছে',
   name+' · সদস্য নং '+bn(member.no)+' · '+bn(shares)+' শেয়ার। এখন লগইন করে সব দেখতে পারবেন।',{memberId:member.id});
  pushMessage('all','info','নতুন সদস্য যোগ হয়েছেন',name+' · সদস্য নং '+bn(member.no)+' · '+bn(shares)+' শেয়ার',{});
 }
 const comment=val('ae-comment');
 if(comment)pushMessage(a.userId,'info','সুপার অ্যাডমিনের মেসেজ',comment,{});
 save();
 let linked=true,synced=true;
 if(ONLINE){
  synced=await flushSync();
  try{const r=await api('/rest/v1/profiles?id=eq.'+a.userId,{method:'PATCH',
   body:JSON.stringify({role:'member',status:'approved',member_id:member.id,name,photo:member.photo||null})});
  linked=r.ok}catch(e){linked=false}}
 toast(!synced?'সদস্য তালিকায় যোগ হয়েছে, সার্ভারে পাঠানো বাকি — ইন্টারনেট এলে নিজে যাবে'
  :linked?'সদস্য তালিকায় যোগ হয়েছে'
  :'সদস্য হয়েছে, তবে হিসাব যুক্ত হয়নি — আবার অনুমোদনে চাপ দিন');
 welcomeSheet(member)
 }catch(e){toast('অনুমোদন হয়নি। '+friendlyError(e,'আবার চেষ্টা করুন'))}
 finally{approvingApp=false}}
async function rejectApplication(appId){
 const a=S.applications.find(x=>x.id===appId);if(!a){toast('আবেদন পাওয়া যায়নি');return}
 const comment=val('ae-comment');
 confirmBox('আবেদন বাতিল করবেন?',a.name+'-এর আবেদন বাতিল হয়ে যাবে।','বাতিল করুন',async()=>{
  try{
  a.status='rejected';
  pushMessage(a.userId,'rejected','আবেদন বাতিল হয়েছে',
   comment||'দুঃখিত, আপনার সদস্য আবেদনটি এই মুহূর্তে অনুমোদন করা যায়নি। সুপার অ্যাডমিনের সঙ্গে যোগাযোগ করুন।',{});
  save();
  if(ONLINE){await flushSync();
   try{await api('/rest/v1/profiles?id=eq.'+a.userId,{method:'PATCH',
   body:JSON.stringify({status:'rejected'})})}catch(e){}}
  toast('আবেদন বাতিল হয়েছে');render()
  }catch(e){toast('বাতিল হয়নি। '+friendlyError(e,'আবার চেষ্টা করুন'));render()}})}

/* জমার আবেদন: সদস্য পাঠায়, সুপার অ্যাডমিন অনুমোদন করে */
function viewDepApp(){
 const m=profile?.member_id?memberById(profile.member_id):null;
 const mine=S.depApps.filter(a=>a.memberId===(m?.id)||a.userId===myUid())
  .sort((a,b)=>(b.ts||0)-(a.ts||0));
 $('#app').innerHTML=shell('deposits',`
 ${pageHead('জমার আবেদন')}
 ${m?`<div class="card">
  <div class="sumrow"><span>${esc(m.name)} · সদস্য ${bn(m.no)}</span><b>বকেয়া ${taka(memberDue(m).due)}</b></div>
  ${payAccountsHtml()}
  ${field('কোন মাসের জমা',monthSelect('da-month',thisMonth()))}
  <div class="set-2col"><div>${field('পরিমাণ (টাকা) *',inp('da-amount',bn(memberDue(m).due||memberDue(m).per),'inputmode="numeric" class="amt-input" oninput="this.value=bn(this.value.replace(/[^0-9০-৯]/g,\'\'))"'))}</div>
  <div>${field('তারিখ',dateField('da-date',today()))}</div></div>
  ${field('মাধ্যম',methodSelectX('da-method','da','bkash'))}
  ${methodExtraHtml('da',{method:'bkash'})}
  ${field('লেনদেন নম্বর (ঐচ্ছিক)',inp('da-txid'))}
  ${field('নোট (ঐচ্ছিক)',inp('da-note'))}
  <div id="da-err" class="err"></div>
  <div class="btnrow"><button class="btn" onclick="submitDepApp()">আবেদন পাঠান</button></div></div>`
 :`<div class="card">${emptyState('সদস্য হিসাব যুক্ত নেই')}</div>`}
 <div class="sect"><h3>আমার আবেদন</h3></div>
 <div class="card flush">${mine.length?mine.map(a=>`<div class="row">
  <div style="flex:1;min-width:0"><div class="nm">${taka(a.amount)}</div>
  <div class="sm ellipsis">${monthLabel(a.forMonth)} · ${esc(methodLabel(a))} · ${dateLabel(a.date)}</div></div>
  <span class="badge ${a.status==='approved'?'ok':a.status==='rejected'?'due':'warn'}">${a.status==='approved'?'জমা হয়েছে':a.status==='rejected'?'বাতিল':'বিবেচনাধীন'}</span>
  ${a.depositId?`<a class="iconbtn" href="#/receipt/${a.depositId}" aria-label="রসিদ">${icon('receipt',17)}</a>`:''}
 </div>`).join(''):emptyState('কোনো আবেদন নেই')}</div>`)}
function submitDepApp(){
 const m=profile?.member_id?memberById(profile.member_id):null;
 const amount=num('da-amount');
 if(!m||amount<=0){$('#da-err').textContent='পরিমাণ ঠিক দিন';return}
 const a={id:uid(),memberId:m.id,userId:myUid(),name:m.name,amount,
  forMonth:val('da-month'),date:val('da-date')||today(),method:val('da-method'),
  ...methodExtraVal('da'),txid:val('da-txid'),note:val('da-note'),
  status:'pending',ts:Date.now()};
 S.depApps.unshift(a);
 pushMessage('admin','depapp','জমার আবেদন — '+taka(amount),
  m.name+' · সদস্য '+bn(m.no)+' · '+monthLabel(a.forMonth)+' · '+methodLabel(a),{depAppId:a.id});
 save();toast('আবেদন পাঠানো হয়েছে');render()}
function depAppDetail(depAppId){
 try{
 const a=S.depApps.find(x=>x.id===depAppId);
 if(!a){toast('আবেদন পাওয়া যায়নি — আবার লোড করুন');return}
 markRelatedRead('depapp','depAppId',a.id);
 const m=memberById(a.memberId);
 openSheet(`<h3>জমার আবেদন</h3>
 <div class="row" style="padding-top:2px">${avaHtml(m)}
 <div style="flex:1;min-width:0"><div class="nm">${esc(m?m.name:a.name||'সদস্য')}</div>
 <div class="sm ellipsis">${esc((m&&m.address)||'—')}${(m&&m.mobile)?' · '+bn(m.mobile):''}</div>
 <div class="sm">${m?'সদস্য '+bn(m.no)+' · বকেয়া '+taka(memberDue(m).due):''}</div></div></div>
 ${field('কোন মাসের জমা',monthSelect('de-month',a.forMonth))}
 <div class="set-2col"><div>${field('পরিমাণ (টাকা) *',inp('de-amount',bn(a.amount),'inputmode="numeric" class="amt-input" oninput="this.value=bn(this.value.replace(/[^0-9০-৯]/g,\'\'))"'))}</div>
 <div>${field('তারিখ',dateField('de-date',a.date))}</div></div>
 ${field('মাধ্যম',methodSelectX('de-method','de',a.method))}
 ${methodExtraHtml('de',a)}
 ${field('লেনদেন নম্বর (ঐচ্ছিক)',inp('de-txid',a.txid||''))}
 ${field('নোট (ঐচ্ছিক)',inp('de-note',a.note||''))}
 <div class="sumrow"><span>অবস্থা</span><b>${a.status==='pending'?'বিবেচনাধীন':a.status==='approved'?'জমা হয়েছে':'বাতিল'}</b></div>
 ${commentBoxHtml('de-comment')}
 <div id="de-err" class="err"></div>
 <div class="sheet-actions">
  ${a.status==='pending'?`<div class="btnrow"><button type="button" class="btn danger" onclick="rejectDepApp('${a.id}')">বাতিল</button>
  <button type="button" class="btn" onclick="approveDepApp('${a.id}')">অনুমোদন</button></div>`:''}
  <div class="btnrow"><button type="button" class="btn soft" onclick="sendDepComment('${a.id}')">${icon('msg',16)} মেসেজ পাঠান</button>
  ${(m&&m.mobile)?`<button type="button" class="btn soft" onclick="waDepComment('${a.id}')">${icon('wa',16)} WhatsApp</button>`:''}
  <button type="button" class="btn soft" onclick="closeSheet();render()">বন্ধ</button></div>
 </div>`)
 }catch(e){toast('খোলা যায়নি। '+friendlyError(e,'আবার চেষ্টা করুন'))}}
async function sendDepComment(depAppId){
 const a=S.depApps.find(x=>x.id===depAppId);if(!a)return;
 const t=await sendComment(a.memberId,null,a.name,'de-comment');
 if(t){closeSheet();render()}}
function waDepComment(depAppId){
 const a=S.depApps.find(x=>x.id===depAppId);const m=a&&memberById(a.memberId);
 if(!m||!m.mobile)return;
 const text=val('de-comment')||('আসসালামু আলাইকুম '+m.name+', '+set().orgName+' থেকে বলছি। আপনার জমার আবেদনের বিষয়ে।');
 window.open(waLink(m.mobile,text),'_blank')}
let approvingDep=false;
async function approveDepApp(depAppId){
 if(approvingDep)return;approvingDep=true;
 try{
 const a=S.depApps.find(x=>x.id===depAppId);
 if(!a){toast('আবেদন পাওয়া যায়নি');return}
 if(a.status==='approved'&&a.depositId){toast('এই জমা আগেই হয়েছে');location.hash='#/receipt/'+a.depositId;render();return}
 const amount=num('de-amount');
 if(amount<=0){const e=$('#de-err');if(e)e.textContent='পরিমাণ ঠিক দিন';toast('পরিমাণ ঠিক দিন');return}
 renumberReceipts(); /* নতুন রসিদ সবসময় শেষ নম্বরের পরেরটা */
 const dep={id:uid(),receiptNo:S.counters.receipt,receiptSeq:S.counters.receipt++,memberId:a.memberId,
  forMonth:val('de-month'),amount,date:val('de-date')||today(),method:val('de-method'),
  ...methodExtraVal('de'),txid:val('de-txid'),note:val('de-note')};
 S.deposits.push(dep);
 Object.assign(a,{amount,forMonth:dep.forMonth,date:dep.date,method:dep.method,
  bankName:dep.bankName,fromNumber:dep.fromNumber,txid:dep.txid,note:dep.note,
  status:'approved',depositId:dep.id,receiptNo:dep.receiptNo});
 pushMessage(a.memberId,'deposit','জমা হয়েছে — '+taka(amount),
  'রসিদ '+bn(dep.receiptNo)+' · '+monthLabel(dep.forMonth)+' · '+methodLabel(dep),{depositId:dep.id});
 const comment=val('de-comment');
 if(comment)pushMessage(a.memberId,'info','সুপার অ্যাডমিনের মেসেজ',comment,{});
 save();
 const synced=ONLINE?await flushSync():true;
 toast(synced?'জমা হয়েছে':'জমা হয়েছে, সার্ভারে পাঠানো বাকি — ইন্টারনেট এলে নিজে যাবে');
 location.hash='#/receipt/'+dep.id;render()
 }catch(e){toast('জমা হয়নি। '+friendlyError(e,'আবার চেষ্টা করুন'))}
 finally{approvingDep=false}}
function rejectDepApp(depAppId){
 const a=S.depApps.find(x=>x.id===depAppId);if(!a){toast('আবেদন পাওয়া যায়নি');return}
 const comment=val('de-comment');
 confirmBox('আবেদন বাতিল করবেন?',taka(a.amount)+' জমার আবেদন বাতিল হয়ে যাবে।','বাতিল করুন',()=>{
  try{
  a.status='rejected';
  pushMessage(a.memberId,'rejected','জমার আবেদন বাতিল হয়েছে',
   comment||(taka(a.amount)+' · '+monthLabel(a.forMonth)+'। সুপার অ্যাডমিনের সঙ্গে যোগাযোগ করুন।'),{});
  save();toast('আবেদন বাতিল হয়েছে');render()
  }catch(e){toast('বাতিল হয়নি। '+friendlyError(e,'আবার চেষ্টা করুন'));render()}})}

/* নিজের ছবি / স্বাক্ষর */
async function saveOwnPhoto(dataUrl){
 const m=ownMember();
 if(m){const ok=await setMemberPhoto(m.id,dataUrl);
  toast(ok?'ছবি সেভ হয়েছে':'ছবি এই ফোনে সেভ হয়েছে');return}
 if(profile){profile.photo=dataUrl;cacheProfile()}
 if(isSuper())S.settings.adminPhoto=dataUrl;
 save();render();
 let ok=true;
 if(ONLINE&&session){try{const r=await api('/rest/v1/profiles?id=eq.'+session.user.id,
   {method:'PATCH',body:JSON.stringify({photo:dataUrl})});ok=r.ok}catch(e){ok=false}
  ok=(await flushSync())&&ok}
 toast(ok?'ছবি সেভ হয়েছে':'ছবি এই ফোনে সেভ হয়েছে')}
function clearSignature(){confirmBox('স্বাক্ষর মুছবেন?','রসিদ ও রিপোর্টে আর স্বাক্ষর বসবে না।','মুছুন',()=>{
 S.settings.signature='';save();openSettingsSection='signature';toast('স্বাক্ষর মোছা হয়েছে');render()})}
function signaturePad(){
 openSheet(`<h3>স্বাক্ষর আঁকুন</h3>
 <canvas id="sign-pad" width="640" height="300" class="sign-pad"></canvas>
 <div class="btnrow"><button class="btn soft" onclick="clearSignPad()">মুছে আবার</button>
 <button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="saveSignPad()">সেভ করুন</button></div>`);
 const c=document.getElementById('sign-pad'),x=c.getContext('2d');
 x.lineWidth=5;x.lineCap='round';x.lineJoin='round';x.strokeStyle='#14332a';
 let down=false,last=null;
 const pos=e=>{const r=c.getBoundingClientRect();
  return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
 c.addEventListener('pointerdown',e=>{down=true;last=pos(e);c.setPointerCapture(e.pointerId)});
 c.addEventListener('pointermove',e=>{if(!down)return;const p=pos(e);
  x.beginPath();x.moveTo(last[0],last[1]);x.lineTo(p[0],p[1]);x.stroke();last=p});
 c.addEventListener('pointerup',()=>down=false);
 c.addEventListener('pointercancel',()=>down=false)}
function clearSignPad(){const c=document.getElementById('sign-pad');
 if(c)c.getContext('2d').clearRect(0,0,c.width,c.height)}
function saveSignPad(){const c=document.getElementById('sign-pad');if(!c)return;
 S.settings.signature=c.toDataURL('image/png');save();closeSheet();
 openSettingsSection='signature';toast('স্বাক্ষর সেভ হয়েছে');render()}
function viewOwnSettings(){
 const roleTxt=profile?.role==='cashier'?'ক্যাশিয়ার':'সদস্য';
 $('#app').innerHTML=shell('home',`
 ${pageHead('সেটিংস')}
 <div class="set-hero"><div class="set-hero-row">
  <button class="hero-photo" onclick="pickPhoto('own-photo')" aria-label="নিজের ছবি বদলান">${ownPhoto()?`<img src="${ownPhoto()}" alt="">`:`<img src="icon-192.png" alt="">`}<span class="hero-photo-edit">${icon('edit',12)}</span></button>
  <div class="set-hero-t"><div class="nm">${esc(profile?.name||roleTxt)}</div>
  ${(profile?.name||roleTxt)!==set().orgName?`<div class="ar">${esc(set().orgName)}</div>`:''}</div>
  <span class="set-role">${icon('user',14)} ${roleTxt}</span></div>
  <button class="set-logout" onclick="confirmLogout()">${icon('back',17)} সাধারণ লগ আউট</button></div>
 <div class="card"><div class="sect" style="margin-top:0"><h3>আমার হিসাব</h3></div>
 <div class="btnrow" style="margin-top:2px"><a class="btn soft" href="#/profile">${icon('user',16)} আমার প্রোফাইল</a>
 <a class="btn soft" href="#/inbox">${icon('msg',16)} ইনবক্স${unreadCount()?' ('+bn(unreadCount())+')':''}</a></div>
 <div class="btnrow"><button class="btn soft" onclick="pickPhoto('own-photo')">নিজের ছবি বদলান</button></div></div>
 <div class="card"><div class="sect" style="margin-top:0"><h3>নিরাপত্তা</h3></div>${securityLockRows()}</div>`)}
/* ---------- রসিদ ও স্বাগতম ছবি (অনুমোদিত ডিজাইন, 1080x1350) ---------- */
function loadImg(src){return new Promise(res=>{if(!src)return res(null);
 const i=new Image();i.onload=()=>res(i);i.onerror=()=>res(null);i.src=src})}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);
 x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function circleImg(x,img,cx,cy,r,zoom){
 x.save();x.beginPath();x.arc(cx,cy,r,0,7);x.clip();
 x.fillStyle='#fff';x.fillRect(cx-r,cy-r,r*2,r*2);
 if(img){const k=Math.max(r*2/img.width,r*2/img.height)*(zoom||1);
  const w=img.width*k,h=img.height*k;x.drawImage(img,cx-w/2,cy-h/2-(zoom?r*.12:0),w,h)}
 x.restore()}
async function makeReceiptCanvas(dep){
 const m=memberById(dep.memberId),s=set();
 await document.fonts.ready;
 try{await document.fonts.load('800 40px SolaimanLipi');await document.fonts.load('600 30px SolaimanLipi')}catch(e){}
 const c=document.createElement('canvas');c.width=1080;c.height=1350;
 const x=c.getContext('2d');const F=(w,sz)=>`${w} ${sz}px SolaimanLipi, sans-serif`;
 x.fillStyle='#efe9db';x.fillRect(0,0,1080,1350);
 x.fillStyle='#fffdf7';rr(x,34,34,1012,1282,36);x.fill();
 x.strokeStyle='#c9a45c';x.lineWidth=3;rr(x,34,34,1012,1282,36);x.stroke();
 x.strokeStyle='rgba(201,164,92,.45)';x.lineWidth=1.5;rr(x,46,46,988,1258,27);x.stroke();
 x.save();rr(x,34,34,1012,1282,36);x.clip();
 const g=x.createLinearGradient(0,34,700,430);g.addColorStop(0,'#0f7a64');g.addColorStop(1,'#063f33');
 x.fillStyle=g;x.fillRect(34,34,1012,392);
 x.strokeStyle='rgba(232,184,75,.12)';x.lineWidth=52;
 x.beginPath();x.arc(880,10,215,0,7);x.stroke();
 x.strokeStyle='rgba(255,255,255,.06)';x.lineWidth=38;
 x.beginPath();x.arc(120,430,150,0,7);x.stroke();
 const logo=await loadImg('icon-512.png');
 circleImg(x,logo,540,140,74,1.55);
 x.strokeStyle='#d9b96a';x.lineWidth=6;x.beginPath();x.arc(540,140,74,0,7);x.stroke();
 x.textAlign='center';x.fillStyle='#fff';x.font=F(800,47);
 x.fillText(s.orgName,540,278);
 x.fillStyle='#f0c25e';x.font=F(600,31);x.fillText(s.arabicName,540,324);
 x.fillStyle='rgba(255,255,255,.82)';x.font='17px Georgia, serif';
 x.fillText((s.orgNameEn||'').toUpperCase().split('').join(' '),540,362);
 /* title pill */
 x.font=F(800,33);const tw=x.measureText('টাকা জমার রসিদ').width+108;
 const gg=x.createLinearGradient(0,388,0,462);gg.addColorStop(0,'#e8c476');gg.addColorStop(1,'#c9a45c');
 x.fillStyle=gg;rr(x,540-tw/2,388,tw,68,34);x.fill();
 x.strokeStyle='#fffdf7';x.lineWidth=3;rr(x,540-tw/2,388,tw,68,34);x.stroke();
 x.fillStyle='#063f33';x.fillText('টাকা জমার রসিদ',540,434);
 x.font=F(600,27);x.fillStyle='#5b6d66';x.textAlign='left';
 x.fillText('রসিদ নং ',112,510);x.fillStyle='#0a4a3e';x.font=F(800,27);
 x.fillText(bn(String(dep.receiptNo).padStart(5,'0')),112+x.measureText('রসিদ নং ').width,510);
 x.textAlign='right';x.fillStyle='#5b6d66';x.font=F(600,27);
 const dt='তারিখ '+dateLabel(dep.date);x.fillText(dt,968,510);
 /* member card */
 x.fillStyle='#f2f7f3';rr(x,112,540,856,118,24);x.fill();
 x.strokeStyle='#dcebe1';x.lineWidth=2;rr(x,112,540,856,118,24);x.stroke();
 const photo=await loadImg(m?.photo||'');
 if(photo){circleImg(x,photo,178,599,38,1);
  x.strokeStyle='#d9b96a';x.lineWidth=3;x.beginPath();x.arc(178,599,38,0,7);x.stroke()}
 else{const ag=x.createLinearGradient(140,560,220,640);ag.addColorStop(0,'#0f7a64');ag.addColorStop(1,'#063f33');
  x.fillStyle=ag;x.beginPath();x.arc(178,599,38,0,7);x.fill();
  x.strokeStyle='#d9b96a';x.lineWidth=3;x.stroke();
  x.fillStyle='#f0c25e';x.font=F(800,32);x.textAlign='center';
  x.fillText(m?bn(m.no):'?',178,611)}
 x.textAlign='left';x.fillStyle='#0a4a3e';x.font=F(800,38);
 x.fillText(m?m.name:'সদস্য',242,596);
 x.fillStyle='#6a7d75';x.font=F(600,25);
 x.fillText(m?`সদস্য নং ${bn(m.no)}  •  শেয়ার ${bn(m.shares)}টি  •  ${monthLabel(dep.forMonth)}`:'',242,634);
 /* amount */
 const amg=x.createLinearGradient(112,682,968,880);amg.addColorStop(0,'#0f7a64');amg.addColorStop(1,'#063f33');
 x.fillStyle=amg;rr(x,112,682,856,196,26);x.fill();
 x.save();rr(x,112,682,856,196,26);x.clip();
 x.strokeStyle='rgba(232,184,75,.14)';x.lineWidth=36;
 x.beginPath();x.arc(930,680,140,0,7);x.stroke();x.restore();
 x.textAlign='center';x.fillStyle='#f0c25e';x.font=F(600,25);
 x.fillText('জমার পরিমাণ',540,728);
 x.fillStyle='#fff';x.font=F(800,76);x.fillText(taka(dep.amount),540,806);
 x.font=F(600,27);x.fillStyle='rgba(255,255,255,.92)';
 x.fillText('কথায়: '+amountWords(dep.amount)+' টাকা মাত্র',540,852);
 /* rows */
 const due=m?memberDue(m).due:0;
 const rows=[['মাধ্যম',dep.method==='bank'&&dep.bankName?'ব্যাংক · '+dep.bankName:(METHODS[dep.method]||dep.method)],
  ...(dep.fromNumber?[['প্রেরকের নম্বর',bn(dep.fromNumber)]]:[]),
  ...(dep.txid?[['লেনদেন নম্বর',bn(dep.txid)]]:[]),
  ...(s.cashierName?[['ক্যাশিয়ার',s.cashierName+(s.cashierNumber?' · '+bn(s.cashierNumber):'')]]:[]),
  ['সর্বমোট জমা',taka(m?memberPaid(m.id):dep.amount)],
  ['বকেয়া',due?taka(due):'বকেয়া নেই']];
 let y=928;
 rows.forEach(([k,v],i)=>{
  x.font=F(600,29);x.fillStyle='#6a7d75';x.textAlign='left';x.fillText(k,118,y);
  if(k==='বকেয়া'&&!due){x.font=F(800,26);const w=x.measureText(v).width+48;
   x.fillStyle='#e3f2e7';rr(x,962-w,y-34,w,46,23);x.fill();
   x.strokeStyle='#bfe3cc';x.lineWidth=2;rr(x,962-w,y-34,w,46,23);x.stroke();
   x.fillStyle='#177245';x.textAlign='center';x.fillText(v,962-w/2,y-2)}
  else{x.font=F(800,29);x.fillStyle='#20302c';x.textAlign='right';x.fillText(v,962,y)}
  x.strokeStyle='#e3ddcb';x.lineWidth=2;x.setLineDash([8,7]);
  x.beginPath();x.moveTo(118,y+16);x.lineTo(962,y+16);x.stroke();x.setLineDash([]);
  y+=58});
 /* stamp */
 x.save();x.translate(540,1006);x.rotate(-13*Math.PI/180);
 x.strokeStyle='rgba(15,122,100,.55)';x.lineWidth=6;
 x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.arc(0,0,79,0,7);x.fill();x.stroke();
 x.fillStyle='rgba(15,122,100,.72)';x.textAlign='center';x.font=F(800,31);
 x.fillText('জমা',0,-14);x.fillText('হয়েছে',0,24);
 x.font=F(600,20);x.fillText('আলহামদুলিল্লাহ',0,52);x.restore();
 /* footer */
 x.textAlign='left';x.fillStyle='#0a4a3e';x.font=F(600,26);
 x.fillText('জাযাকাল্লাহু খাইরান।',112,1234);
 x.fillStyle='#8a6d2f';x.fillText('আল্লাহ আপনার সঞ্চয়ে বরকত দান করুন।',112,1270);
 const sign=await loadImg(s.signature||'');
 if(sign){const k=Math.min(280/sign.width,64/sign.height);
  x.drawImage(sign,968-sign.width*k,1178,sign.width*k,sign.height*k)}
 x.strokeStyle='#9db3aa';x.lineWidth=3;
 x.beginPath();x.moveTo(668,1248);x.lineTo(968,1248);x.stroke();
 x.fillStyle='#6a7d75';x.font=F(600,24);x.textAlign='center';
 x.fillText('সুপার অ্যাডমিনের স্বাক্ষর',818,1284);
 x.fillStyle='#a07c2c';x.font=F(600,22);x.textAlign='left';
 x.fillText('সঞ্চয়  •  বিনিয়োগ  •  জনসেবা',112,1302);
 x.restore();
 return c}
async function makeWelcomeCanvas(m){
 const s=set();
 await document.fonts.ready;
 try{await document.fonts.load('800 40px SolaimanLipi');await document.fonts.load('600 30px SolaimanLipi')}catch(e){}
 const c=document.createElement('canvas');c.width=1080;c.height=1350;
 const x=c.getContext('2d');const F=(w,sz)=>`${w} ${sz}px SolaimanLipi, sans-serif`;
 const g=x.createLinearGradient(0,0,500,1350);g.addColorStop(0,'#0f7a64');g.addColorStop(1,'#063f33');
 x.fillStyle=g;x.fillRect(0,0,1080,1350);
 x.strokeStyle='rgba(232,184,75,.10)';x.lineWidth=76;
 x.beginPath();x.arc(1040,-40,320,0,7);x.stroke();
 x.strokeStyle='rgba(255,255,255,.05)';x.lineWidth=62;
 x.beginPath();x.arc(40,1400,260,0,7);x.stroke();
 x.strokeStyle='rgba(217,185,106,.85)';x.lineWidth=3;rr(x,34,34,1012,1282,36);x.stroke();
 x.strokeStyle='rgba(217,185,106,.4)';x.lineWidth=1.5;rr(x,46,46,988,1258,27);x.stroke();
 const logo=await loadImg('icon-512.png');
 circleImg(x,logo,540,150,78,1.55);
 x.strokeStyle='#d9b96a';x.lineWidth=7;x.beginPath();x.arc(540,150,78,0,7);x.stroke();
 const photo=await loadImg(m.photo||'');
 if(photo){circleImg(x,photo,820,150,58,1);
  x.strokeStyle='#d9b96a';x.lineWidth=5;x.beginPath();x.arc(820,150,58,0,7);x.stroke()}
 x.textAlign='center';x.fillStyle='#f0c25e';x.font=F(600,33);
 x.fillText(s.arabicName,540,278);
 x.fillStyle='#fff';x.font=F(800,38);x.fillText(s.orgName,540,328);
 x.fillStyle='rgba(255,255,255,.78)';x.font='16px Georgia, serif';
 x.fillText((s.orgNameEn||'').toUpperCase().split('').join(' '),540,362);
 x.fillStyle='#f0c25e';x.font=F(800,74);x.fillText('স্বাগতম',540,462);
 x.fillStyle='rgba(255,255,255,.95)';x.font=F(600,31);
 x.fillText('আলহামদুলিল্লাহ, আপনার সদস্যপদ অনুমোদিত হয়েছে।',540,516);
 x.fillText('আপনি এখন আমাদের পরিবারের একজন সদস্য।',540,562);
 /* card */
 x.fillStyle='#fffdf7';rr(x,130,600,820,318,30);x.fill();
 x.strokeStyle='#d9b96a';x.lineWidth=3;rr(x,130,600,820,318,30);x.stroke();
 x.fillStyle='#0a4a3e';x.font=F(800,47);x.fillText(m.name,540,678);
 x.fillStyle='#6a7d75';x.font=F(600,23);
 x.fillText(`সদস্য নং ${bn(m.no)}  •  শেয়ার ${bn(m.shares)}টি`,540,716);
 const tile=(tx,bg,bd,label,val,sub)=>{
  x.fillStyle=bg;rr(x,tx,744,368,148,24);x.fill();
  x.strokeStyle=bd;x.lineWidth=2;rr(x,tx,744,368,148,24);x.stroke();
  x.fillStyle='#6a7d75';x.font=F(600,24);x.fillText(label,tx+184,786);
  x.fillStyle='#0a4a3e';x.font=F(800,44);x.fillText(val,tx+184,838);
  x.fillStyle='#6a7d75';x.font=F(600,26);x.fillText(sub,tx+184,874)};
 tile(170,'#fdf0e2','#f3ddba','মাসিক জমা',taka(+m.shares*+s.perShare),'প্রতি শেয়ার '+taka(s.perShare));
 tile(542,'#e9f4ec','#cfe7d6','জমার তারিখ',bn(s.windowStart)+'–'+bn(s.windowEnd)+' তারিখ','প্রতি মাসে');
 /* benefits */
 const bens=['নিয়মিত সঞ্চয়ে নিজের ভবিষ্যৎ গড়ুন',
  'হালাল বিনিয়োগের লাভে শেয়ার অনুযায়ী অংশ','লাভের '+bn(s.publicPct)+'% জনসেবা ও গরিব সহায়তা'];
 x.textAlign='left';
 bens.forEach((b,i)=>{const y=990+i*66;
  x.strokeStyle='rgba(240,194,94,.65)';x.lineWidth=2.5;
  x.fillStyle='rgba(240,194,94,.16)';x.beginPath();x.arc(196,y-10,25,0,7);x.fill();x.stroke();
  x.strokeStyle='#f0c25e';x.lineWidth=3;x.lineCap='round';x.lineJoin='round';
  x.beginPath();x.moveTo(185,y-10);x.lineTo(193,y-2);x.lineTo(208,y-20);x.stroke();
  x.fillStyle='#fff';x.font=F(600,30);x.fillText(b,244,y)});
 x.textAlign='center';x.font=F(600,27);x.fillStyle='rgba(255,255,255,.95)';
 x.fillText('আল্লাহ আমাদের এই ভ্রাতৃত্ব ও সঞ্চয়ে বরকত দান করুন,',540,1216);
 x.fillText('সবাইকে হালাল পথে সফল করুন। আমীন।',540,1256);
 x.fillStyle='rgba(255,255,255,.72)';x.font=F(600,24);
 x.fillText(dateLabel(today()),540,1300-14);
 return c}
function canvasBlob(c){return new Promise(res=>c.toBlob(res,'image/png'))}
async function sharePng(blob,filename,text,mobile){
 const file=new File([blob],filename,{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[file]})){
  try{await navigator.share({files:[file],text});return}catch(e){if(e.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),3000);
 toast('ছবি ডাউনলোড হয়েছে');
 if(mobile)setTimeout(()=>window.open(waLink(mobile,text),'_blank'),600)}
async function receiptPng(depId,mode){
 const dep=S.deposits.find(d=>d.id===depId);if(!dep)return;
 toast('রসিদের ছবি তৈরি হচ্ছে…');
 const c=await makeReceiptCanvas(dep),blob=await canvasBlob(c);
 const m=memberById(dep.memberId);
 const text=`${set().orgName}\nরসিদ ${bn(dep.receiptNo)} · ${m?m.name:''}\n${monthLabel(dep.forMonth)} মাসের জমা ${taka(dep.amount)}\nজাযাকাল্লাহু খাইরান।`;
 if(mode==='download'){const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download='receipt-'+dep.receiptNo+'.png';a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),3000);toast('রসিদের ছবি ডাউনলোড হয়েছে');return}
 sharePng(blob,'receipt-'+dep.receiptNo+'.png',text,m?.mobile)}
async function welcomeSheet(m){
 const c=await makeWelcomeCanvas(m);
 const url=c.toDataURL('image/png');
 openSheet(`<h3>স্বাগতম ছবি</h3>
 <img src="${url}" alt="" style="width:100%;border-radius:18px">
 <div class="btnrow"><button class="btn" onclick="welcomePng('${m.id}','share')">${icon('msg',17)} WhatsApp-এ পাঠান</button>
 <button class="btn soft" onclick="welcomePng('${m.id}','download')">${icon('download',17)} ডাউনলোড</button></div>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet();render()">বন্ধ করুন</button></div>`)}
async function welcomePng(memberId,mode){
 const m=memberById(memberId);if(!m)return;
 const c=await makeWelcomeCanvas(m),blob=await canvasBlob(c);
 const text=`আসসালামু আলাইকুম ${m.name}, ${set().orgName}-এ আপনার সদস্যপদ অনুমোদিত হয়েছে। সদস্য নং ${bn(m.no)}। স্বাগতম!`;
 if(mode==='download'){const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download='welcome-'+m.no+'.png';a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),3000);toast('ছবি ডাউনলোড হয়েছে');return}
 sharePng(blob,'welcome-'+m.no+'.png',text,m.mobile)}
/* ---------- ছাপা: সাদা পাতায় সাজানো ডিজাইন ---------- */
function printDoc(title,bodyHtml){
 let el=document.getElementById('print-area');
 if(!el){el=document.createElement('div');el.id='print-area';document.body.appendChild(el)}
 const s=set();
 el.innerHTML=`<div class="pr-page">
 <div class="pr-head"><img src="icon-192.png" alt="">
 <div><div class="pr-org">${esc(s.orgName)}</div>
 <div class="pr-ar">${esc(s.arabicName)}</div></div>
 <div class="pr-date">${todayLabel()}</div></div>
 <div class="pr-title">${esc(title)}</div>
 ${bodyHtml}
 <div class="pr-foot">
 <div class="pr-dua">জাযাকাল্লাহু খাইরান।</div>
 <div class="pr-sign">${s.signature?`<img src="${s.signature}" alt="">`:''}
 <div class="pr-sign-line"></div><div>সুপার অ্যাডমিনের স্বাক্ষর</div></div>
 </div></div>`;
 window.print()}
function prTable(head,rows,foot){
 return `<table class="pr-table"><tr>${head.map((h,i)=>`<th class="${i?'r':''}">${h}</th>`).join('')}</tr>
 ${rows.map(r=>`<tr>${r.map((v,i)=>`<td class="${i?'r':''}">${v}</td>`).join('')}</tr>`).join('')}
 ${foot?`<tr class="pr-total">${foot.map((v,i)=>`<td class="${i?'r':''}">${v}</td>`).join('')}</tr>`:''}</table>`}
function printMembers(){
 const rows=[...S.members].sort((a,b)=>a.no-b.no).map(m=>{const d=memberDue(m);
  return [bn(m.no)+' · '+esc(m.name),bn(m.mobile||'—'),bn(m.shares),taka(d.paid),d.due?taka(d.due):'—']});
 printDoc('সদস্য তালিকা',prTable(['সদস্য','মোবাইল','শেয়ার','মোট জমা','বকেয়া'],rows,
  ['মোট '+bn(S.members.length)+' জন','',bn(totalShares()),taka(sum(S.members,m=>memberPaid(m.id))),taka(totalDue())]))}
function printPassbook(memberId){
 const m=memberById(memberId);if(!m)return;const d=memberDue(m);
 const deps=[...memberDeposits(memberId)].sort((a,b)=>a.date.localeCompare(b.date)||a.receiptNo-b.receiptNo);
 const profit=sum(S.profitLedger.filter(p=>p.memberId===memberId),p=>+p.amount);
 printDoc('সদস্য বিবরণী — '+m.name,
 `<div class="pr-meta"><span>সদস্য নং ${bn(m.no)}</span><span>শেয়ার ${bn(m.shares)}টি</span>
 <span>মাসিক জমা ${taka(d.per)}</span><span>যোগদান ${dateLabel(m.joinDate)}</span>
 ${m.mobile?`<span>মোবাইল ${bn(m.mobile)}</span>`:''}</div>`
 +prTable(['রসিদ','মাস','তারিখ','মাধ্যম','পরিমাণ'],
  deps.map(x=>[bn(x.receiptNo),monthLabel(x.forMonth),dateLabel(x.date),esc(methodLabel(x)),taka(x.amount)]),
  ['মোট জমা','','','',taka(d.paid)])
 +`<div class="pr-sums"><div><span>বকেয়া</span><b>${d.due?taka(d.due):'বকেয়া নেই'}</b></div>
 <div><span>লাভ পেয়েছেন</span><b>${taka(profit)}</b></div></div>`)}
function printDue(){
 const list=activeMembers().map(m=>({m,d:memberDue(m)})).filter(x=>x.d.due>0)
  .sort((a,b)=>b.d.due-a.d.due);
 printDoc('বকেয়া তালিকা',prTable(['সদস্য','মোবাইল','বাকি মাস','বকেয়া'],
  list.map(({m,d})=>[bn(m.no)+' · '+esc(m.name),bn(m.mobile||'—'),bn(d.monthsBehind)+' মাস',taka(d.due)]),
  ['মোট বকেয়া','','',taka(totalDue())]))}
function printEntries(){
 const inc=entryList('income'),exp=entryList('expense');
 const dep=entryMonth?collectedFor(entryMonth):sum(S.deposits,d=>+d.amount);
 printDoc('আয়-ব্যয়'+(entryMonth?' — '+monthLabel(entryMonth):''),
 `<div class="pr-sect">আয়</div>`+prTable(['খাত','তারিখ','মাধ্যম','পরিমাণ'],
  [['সদস্য জমা','—','—',taka(dep)],
   ...inc.map(e=>[esc(e.head),dateLabel(e.date),esc(methodLabel(e)),taka(e.amount)])],
  ['মোট আয়','','',taka(dep+sum(inc,e=>+e.amount))])
 +`<div class="pr-sect">ব্যয়</div>`+prTable(['খাত','তারিখ','মাধ্যম','পরিমাণ'],
  exp.map(e=>[esc(e.head),dateLabel(e.date),esc(methodLabel(e)),taka(e.amount)]),
  ['মোট ব্যয়','','',taka(sum(exp,e=>+e.amount))]))}
function printReceipt(depId){
 const x=S.deposits.find(d=>d.id===depId);if(!x)return;
 const m=memberById(x.memberId),d=m?memberDue(m):null;
 printDoc('টাকা জমার রসিদ',
 `<div class="pr-meta"><span>রসিদ নং ${bn(String(x.receiptNo).padStart(5,'0'))}</span>
 <span>তারিখ ${dateLabel(x.date)}</span></div>
 <div class="pr-amount">${taka(x.amount)}<small>কথায়: ${amountWords(x.amount)} টাকা মাত্র</small></div>`
 +prTable(['বিবরণ','তথ্য'],[
  ['সদস্য',m?esc(m.name)+' (নং '+bn(m.no)+')':'—'],
  ['শেয়ার',m?bn(m.shares)+'টি':'—'],
  ['কোন মাসের জমা',monthLabel(x.forMonth)],
  ['মাধ্যম',esc(methodLabel(x))+(x.txid?' · '+esc(x.txid):'')],
  ['সর্বমোট জমা',taka(m?memberPaid(m.id):x.amount)],
  ['বকেয়া',d&&d.due?taka(d.due):'বকেয়া নেই']]))}
function printReport(){
 if(reportTab==='monthly'){
  const target=totalShares()*+set().perShare,collected=collectedFor(reportMonth);
  printDoc('মাসিক আদায় — '+monthLabel(reportMonth),
  prTable(['সদস্য','দেয়','দিয়েছেন','বাকি'],
   activeMembers().sort((a,b)=>a.no-b.no).map(m=>{const per=+m.shares*+set().perShare;
    const paid=sum(S.deposits.filter(d=>d.memberId===m.id&&d.forMonth===reportMonth),d=>+d.amount);
    return [bn(m.no)+' · '+esc(m.name),taka(per),taka(paid),taka(Math.max(0,per-paid))]}),
   ['মোট',taka(target),taka(collected),taka(Math.max(0,target-collected))]))}
 else if(reportTab==='members'){printMembers()}
 else if(reportTab==='incexp'){const keep=entryMonth;entryMonth=reportMonth;printEntries();entryMonth=keep}
 else if(reportTab==='balance'){const b=balanceByMethod();
  printDoc('তহবিলের বাকি',prTable(['বিবরণ','পরিমাণ'],[
   ...Object.entries(METHODS).map(([k,v])=>[v,taka(b[k]||0)]),
   ['বিনিয়োগে আছে',taka(investedOut())],
   ['করযে বাকি',taka(sum(S.loans,l=>loanOutstanding(l)))],
   ['জনসেবা তহবিল',taka(serviceBalance())]],
   ['মোট ফান্ড',taka(fundTotal())]))}
 else{const y=String(reportYear);
  const dep=sum(S.deposits.filter(d=>d.forMonth.startsWith(y)),d=>+d.amount);
  const inc=sum(S.entries.filter(e=>e.type==='income'&&e.date.startsWith(y)),e=>+e.amount);
  const exp=sum(S.entries.filter(e=>e.type==='expense'&&e.date.startsWith(y)),e=>+e.amount);
  const prof=sum(S.invTx.filter(t=>t.type==='profit'&&t.date.startsWith(y)),t=>+t.amount)
   -sum(S.invTx.filter(t=>t.type==='loss'&&t.date.startsWith(y)),t=>+t.amount);
  const svc=sum(S.entries.filter(e=>e.type==='service'&&e.date.startsWith(y)),e=>+e.amount);
  printDoc('বাৎসরিক রিপোর্ট — '+bn(reportYear)+' সাল',
  prTable(['বিবরণ','পরিমাণ'],[['সদস্য জমা',taka(dep)],['অন্য আয়',taka(inc)],
   ['বিনিয়োগ লাভ',taka(prof)],['ব্যয়',taka(exp)],['জনসেবা ব্যয়',taka(svc)]],
   ['বছরের বাকি',taka(dep+inc+prof-exp-svc)])
  +`<div class="pr-sect">মাস অনুযায়ী আদায়</div>`
  +prTable(['মাস','আদায়'],MONTHS.map((mn,i)=>
   [mn,taka(collectedFor(y+'-'+String(i+1).padStart(2,'0')))])))}}
function printCurrent(){printDoc(set().orgName,
 `<div class="pr-meta"><span>${todayLabel()}</span></div>
 <div class="pr-sums"><div><span>মোট ফান্ড</span><b>${taka(fundTotal())}</b></div>
 <div><span>মোট বকেয়া</span><b>${taka(totalDue())}</b></div></div>`)}
/* ---------- online: Supabase auth + sync ---------- */
const CFG=window.UKHUWAH_CONFIG||{};
const ONLINE=!!(CFG.supabaseUrl&&CFG.supabaseAnonKey);
let session=null,profile=null,fundSummary=null,syncTimer=null,syncing=false,pendingSync=false,lastSnapshot=null,wiping=false;
try{session=JSON.parse(localStorage.getItem('ukhuwah-session'))}catch(e){}
const PROFILE_KEY='ukhuwah-profile-v1';
/* প্রোফাইল ফোনে সেভ থাকে — অ্যাপ খুললেই ক্যাশ থেকে পেজ, সার্ভারের অপেক্ষা নয় */
try{const pc=JSON.parse(localStorage.getItem(PROFILE_KEY));
 if(pc&&session&&pc.id===session.user.id)profile=pc}catch(e){}
function cacheProfile(){try{if(profile)localStorage.setItem(PROFILE_KEY,JSON.stringify(profile));
 else localStorage.removeItem(PROFILE_KEY)}catch(e){}}
const isAdmin=()=>!ONLINE||profile?.role==='admin';
const isSuper=isAdmin;
const isMemberRole=()=>ONLINE&&profile?.role==='member';
const viewOnly=()=>ONLINE&&profile?.role==='member'&&profile?.status==='approved';
const canEdit=()=>!viewOnly();
const isPending=()=>ONLINE&&profile?.status==='pending';
const isRejected=()=>ONLINE&&profile?.status==='rejected';
const isBlocked=()=>ONLINE&&profile?.status==='blocked';
async function api(path,opts={},useSession=true){
 const r=await fetch(CFG.supabaseUrl+path,{...opts,headers:{apikey:CFG.supabaseAnonKey,
  Authorization:'Bearer '+((useSession&&session?.access_token)||CFG.supabaseAnonKey),
  'Content-Type':'application/json',...(opts.headers||{})}});
 if(r.status===401&&useSession&&session?.refresh_token){if(await refreshSession())return api(path,opts,useSession)}
 return r}
async function refreshSession(){
 try{const r=await fetch(CFG.supabaseUrl+'/auth/v1/token?grant_type=refresh_token',{method:'POST',
  headers:{apikey:CFG.supabaseAnonKey,'Content-Type':'application/json'},
  body:JSON.stringify({refresh_token:session.refresh_token})});
  if(!r.ok)return false;const d=await r.json();
  session={access_token:d.access_token,refresh_token:d.refresh_token,user:d.user};
  localStorage.setItem('ukhuwah-session',JSON.stringify(session));return true}catch(e){return false}}
async function authRequest(path,body){
 const r=await fetch(CFG.supabaseUrl+path,{method:'POST',
  headers:{apikey:CFG.supabaseAnonKey,'Content-Type':'application/json'},body:JSON.stringify(body)});
 const d=await r.json().catch(()=>({}));
 if(!r.ok)throw new Error(friendlyError(d.error_description||d.msg||d.message,'সমস্যা হয়েছে। আবার চেষ্টা করুন'));
 return d}
function setSession(d){session={access_token:d.access_token,refresh_token:d.refresh_token,user:d.user};
 localStorage.setItem('ukhuwah-session',JSON.stringify(session))}
function logout(){session=null;profile=null;localStorage.removeItem('ukhuwah-session');localStorage.removeItem(PROFILE_KEY);
 sessionStorage.removeItem('unlocked');location.hash='#/home';render()}
async function loadProfile(){
 if(!navigator.onLine)return; /* অফলাইনে ক্যাশের প্রোফাইলই চলবে */
 try{
 const r=await api('/rest/v1/profiles?id=eq.'+session.user.id+'&select=*');
 const rows=r.ok?await r.json():[];
 if(rows[0]){profile=rows[0];cacheProfile();return}
 if(!r.ok)return; /* সার্ভার সাড়া না দিলে ক্যাশ থাকে */
 profile=null;
 if(!profile){ /* trigger normally creates it; fallback insert */
  await api('/rest/v1/profiles',{method:'POST',headers:{Prefer:'resolution=merge-duplicates'},
   body:JSON.stringify({id:session.user.id,email:session.user.email,name:'',role:'member',status:'pending'})});
  const r2=await api('/rest/v1/profiles?id=eq.'+session.user.id+'&select=*');
  profile=(r2.ok?await r2.json():[])[0]||{role:'member',email:session.user.email}
  cacheProfile()}}catch(e){/* নেটওয়ার্ক ব্যর্থ — ক্যাশের প্রোফাইল থাকে */}}
const COLS={members:'members',deposits:'deposits',entries:'transactions',investments:'investments',
 invTx:'investment_transactions',distributions:'profit_distributions',profitLedger:'profit_entries',
 loans:'qard_loans',notices:'notices',bin:'recycle_bin',
 applications:'applications',depApps:'deposit_applications',messages:'messages'};
const NEW_TABLES=['applications','depApps','messages'];
const SNAP_KEY='ukhuwah-snapshot-v1';
function hashStr(str){let h=5381;for(let i=0;i<str.length;i++)h=((h<<5)+h+str.charCodeAt(i))>>>0;
 return str.length+':'+h.toString(36)}
const recHash=r=>hashStr(JSON.stringify(r));
function snapshot(){const snap={};
 for(const k of Object.keys(COLS)){snap[k]={};S[k].forEach(r=>snap[k][r.id]=recHash(r))}
 snap.heads=hashStr(JSON.stringify(S.heads));
 const {pin,pinOn,...rest}=set();
 snap.settings=hashStr(JSON.stringify({settings:rest,counters:S.counters,demo:S.demo}));
 return snap}
function persistSnapshot(){try{if(lastSnapshot)localStorage.setItem(SNAP_KEY,JSON.stringify(lastSnapshot))}catch(e){}}
function restoreSnapshot(){try{const v=JSON.parse(localStorage.getItem(SNAP_KEY));
 if(v&&typeof v==='object'){lastSnapshot=v;return true}}catch(e){}return false}
function hasUnsynced(){if(!lastSnapshot)return false;
 const snap=snapshot();
 for(const k of Object.keys(COLS)){
  const prev=lastSnapshot[k]||{};
  for(const id of Object.keys(snap[k]))if(prev[id]!==snap[k][id])return true;
  for(const id of Object.keys(prev))if(!snap[k][id])return true}
 return lastSnapshot.heads!==snap.heads||lastSnapshot.settings!==snap.settings}
/* অনুমোদিত আবেদনের সদস্য/জমা কোনো কারণে তালিকায় না থাকলে ফিরিয়ে আনা
   (রিসাইকেল বিনে থাকলে নয় — সেটা ইচ্ছে করে মোছা) */
function repairApproved(){
 if(viewOnly()||isPending()||isRejected())return 0;
 let fixed=0;
 const binned=new Set(S.bin.map(b=>b.data&&b.data.id));
 for(const a of S.applications){
  if(a.status!=='approved'||!a.memberId)continue;
  if(memberById(a.memberId)||binned.has(a.memberId))continue;
  const no=Math.max(S.counters.member||1,Math.max(0,...S.members.map(m=>+m.no||0))+1);
  const member={id:a.memberId,no,name:a.name,mobile:a.mobile||'',
   shares:a.shares||1,joinDate:(a.date||today()),nominee:'',address:a.address||'',
   status:'active',photo:a.photo||''};
  S.members.push(member);
  S.counters.member=Math.max(S.counters.member||1,member.no+1);fixed++}
 for(const a of S.depApps){
  if(a.status!=='approved'||!a.depositId)continue;
  if(S.deposits.find(d=>d.id===a.depositId)||binned.has(a.depositId))continue;
  if(!memberById(a.memberId))continue;
  const dep={id:a.depositId,receiptNo:a.receiptNo||S.counters.receipt++,
   memberId:a.memberId,forMonth:a.forMonth,amount:a.amount,date:a.date||today(),
   method:a.method||'cash',bankName:a.bankName||'',fromNumber:a.fromNumber||'',
   txid:a.txid||'',note:a.note||''};
  S.deposits.push(dep);
  S.counters.receipt=Math.max(S.counters.receipt||1,dep.receiptNo+1);fixed++}
 return fixed}
/* সুপার অ্যাডমিন নিজেও স্বাভাবিক সদস্য — সদস্য তালিকায় থাকবেন।
   হিসাব যুক্ত না থাকলে সদস্য রেকর্ড তৈরি/যুক্ত করে দেওয়া হয়, একবারই। */
function ensureAdminMember(){
 if(!ONLINE||!profile||profile.role!=='admin')return 0;
 let changed=0;
 let m=profile.member_id?memberById(profile.member_id):null;
 if(!m)m=S.members.find(x=>x.isAdminMember||x.userId===profile.id
  ||(profile.email&&x.email&&x.email===profile.email))||null;
 if(!m){ /* বিনে থাকলে সেখান থেকে ফিরিয়ে আনা হয়, জমাসহ */
  const bi=S.bin.findIndex(b=>b.kind==='member'&&b.data
   &&(b.data.isAdminMember||b.data.userId===profile.id
    ||(profile.email&&b.data.email===profile.email)));
  if(bi>=0){const b=S.bin[bi];S.bin.splice(bi,1);m=b.data;S.members.push(m);
   Object.entries(b.extra||{}).forEach(([k,arr])=>{
    if(Array.isArray(arr)&&S[k])S[k].push(...arr)});changed++}}
 if(!m){
  m={id:uid(),no:S.members.length+1,
   name:profile.name||set().adminName||'সুপার অ্যাডমিন',
   mobile:profile.mobile||'',shares:1,joinDate:today(),nominee:'',address:'',
   status:'active',photo:profile.photo||set().adminPhoto||'',
   isAdminMember:true,userId:profile.id,email:profile.email||''};
  S.members.push(m);changed++}
 if(!m.isAdminMember){m.isAdminMember=true;changed++}
 if(m.userId!==profile.id){m.userId=profile.id;changed++}
 if(profile.email&&m.email!==profile.email){m.email=profile.email;changed++}
 if((!m.name||m.name==='সুপার অ্যাডমিন')&&(profile.name||set().adminName)){
  m.name=profile.name||set().adminName;changed++}
 if(!m.photo&&(profile.photo||set().adminPhoto)){
  m.photo=profile.photo||set().adminPhoto;changed++}
 if(m.status!=='active'){m.status='active';m.leftDate='';changed++}
 if(profile.member_id!==m.id){
  profile.member_id=m.id;cacheProfile();changed++;
  api('/rest/v1/profiles?id=eq.'+profile.id,{method:'PATCH',
   body:JSON.stringify({member_id:m.id})}).catch(()=>{})}
 return changed}
let loadRemotePromise=null;
async function loadRemote(opts={}){
 if(!ONLINE||!session||wiping)return false;
 if(!navigator.onLine){setSyncStatus('offline');return false}
 if(loadRemotePromise)return loadRemotePromise;
 loadRemotePromise=(async()=>{
 try{
  /* সার্ভারে না-পাঠানো স্থানীয় বদল থাকলে আগে পাঠাতে হবে —
     নইলে সার্ভারের পুরনো তথ্য এসে নতুন সদস্য/জমা মুছে ফেলত */
  if(pendingSync||syncing||hasUnsynced()){
   const ok=await flushSync();
   if(!ok||hasUnsynced()){setSyncStatus('offline');return false}}
  const localBefore=S;
  const localPin=set().pin,localPinOn=set().pinOn;
  const fresh=defaultState();
  /* সব টেবিল একসঙ্গে আনা হয় — একটার পর একটা অপেক্ষা নয় */
  const [tableRows,rh,rs,rp]=await Promise.all([
   Promise.all(Object.entries(COLS).map(async([k,table])=>{
    const r=await api('/rest/v1/'+table+'?select=data');
    if(!r.ok){if(NEW_TABLES.includes(k))return[k,[]];throw new Error(table)}
    return[k,(await r.json()).map(row=>row.data)]})),
   api('/rest/v1/heads?select=data').catch(()=>null),
   api('/rest/v1/settings?key=eq.app&select=value').catch(()=>null),
   api('/rest/v1/profiles?id=eq.'+session.user.id+'&select=*').catch(()=>null)]);
  tableRows.forEach(([k,rows])=>fresh[k]=rows);
  if(rh&&rh.ok)(await rh.json()).forEach(row=>{if(row.data?.type)fresh.heads[row.data.type]=row.data.heads||[]});
  if(rs&&rs.ok){const rows=await rs.json();
   if(rows[0]?.value){fresh.settings={...fresh.settings,...rows[0].value.settings};
    fresh.counters={...fresh.counters,...rows[0].value.counters};fresh.demo=!!rows[0].value.demo}}
  fresh.settings.pin=localPin;fresh.settings.pinOn=localPinOn;
  S=fresh;
  /* আগের সংস্করণে snapshot ছিল না: ফোনে থাকা কিন্তু সার্ভারে না-থাকা
     রেকর্ড (যেমন অনুমোদিত সদস্য) হারানো যাবে না, মিলিয়ে নেওয়া হয় */
  let merged=0;
  if(opts.mergeLocalOnly&&localBefore){
   const freshBinned=new Set(fresh.bin.map(b=>b.data&&b.data.id));
   for(const k of Object.keys(COLS)){
    const ids=new Set(fresh[k].map(r=>r.id));
    for(const r of (localBefore[k]||[]))
     if(r&&r.id&&!ids.has(r.id)&&!freshBinned.has(r.id)){fresh[k].push(r);merged++}}
   const maxNo=Math.max(0,...fresh.members.map(m=>+m.no||0));
   fresh.counters.member=Math.max(fresh.counters.member||1,maxNo+1);
   const maxRc=Math.max(0,...fresh.deposits.map(d=>+d.receiptNo||0));
   fresh.counters.receipt=Math.max(fresh.counters.receipt||1,maxRc+1)}
  /* নিজের প্রোফাইলও প্রতি হালনাগাদে নতুন করে আসে — রোল/অবস্থা/ছবি লাইভ */
  if(rp&&rp.ok){const rows=await rp.json();
   if(rows[0]){profile=rows[0];cacheProfile()}}
  lastSnapshot=snapshot();persistSnapshot();
  const repaired=repairApproved();
  /* ছবি মেলানো: সদস্য রেকর্ডের ছবিই আসল। রেকর্ডে না থাকলে
     প্রোফাইলের ছবি (আগে সেট করা) রেকর্ডে তুলে সবার জন্য করা হয়। */
  let photoFixed=0;
  {const m=profile?.member_id?memberById(profile.member_id):null;
   if(m&&!m.photo&&profile.photo){m.photo=profile.photo;m.photoAt=Date.now();photoFixed++}
   if(m&&m.photo&&profile.photo!==m.photo){profile.photo=m.photo;cacheProfile()}
   if(isSuper()){const am=S.members.find(x=>x.isAdminMember);
    if(am&&am.photo&&S.settings.adminPhoto!==am.photo){S.settings.adminPhoto=am.photo;photoFixed++}
    if(am&&!am.photo&&S.settings.adminPhoto){am.photo=S.settings.adminPhoto;am.photoAt=Date.now();photoFixed++}}}
  const adminFixed=ensureAdminMember();
  const renumbered=renumberMembers();
  /* রসিদ ১ থেকে — সার্ভারে পুরনো নম্বর থাকলে বদলে সার্ভারেই পাঠানো হয়
     (snapshot আগেই নেওয়া, তাই বদল ধরা পড়ে pushSync-এ যায়) */
  const receiptsRenumbered=renumberReceipts();
  try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
  fundSummary=null
  if(merged||repaired||adminFixed||renumbered||receiptsRenumbered||photoFixed){pendingSync=true;scheduleSync()}
  setSyncStatus(navigator.onLine?'online':'offline');return true;
 }catch(e){setSyncStatus('offline');return false}
 })();
 try{return await loadRemotePromise}finally{loadRemotePromise=null}}
function scheduleSync(){if(wiping||!ONLINE||!session)return;pendingSync=true;
 try{localStorage.setItem('ukhuwah-pending-sync','1')}catch(e){}
 setSyncStatus(navigator.onLine?'syncing':'offline');
 clearTimeout(syncTimer);syncTimer=setTimeout(pushSync,600)}
async function flushSync(){
 clearTimeout(syncTimer);
 if(wiping||!ONLINE||!session)return false;
 if(hasUnsynced())pendingSync=true;
 let guard=0;
 while((pendingSync||syncing)&&guard++<50){
  if(syncing){await new Promise(r=>setTimeout(r,120));continue}
  const ok=await pushSync();
  if(!ok)return false}
 return !hasUnsynced()}
async function pushSync(){
 if(wiping||syncing||!pendingSync)return !hasUnsynced();
 syncing=true;pendingSync=false;let ok=true;
 try{
  const snap=snapshot(),prev=lastSnapshot||{};
  const restricted=viewOnly()||isPending()||isRejected()||isBlocked();
  const allowed=restricted?[...NEW_TABLES,'members']:Object.keys(COLS);
  for(const [k,table] of Object.entries(COLS)){
   if(!allowed.includes(k))continue;
   if(wiping){syncing=false;return false}
   let changed=S[k].filter(r=>!prev[k]||prev[k][r.id]!==recHash(r));
   /* সদস্য শুধু নিজের রেকর্ড পাঠাতে পারবেন (ছবি) — অন্যেরটা নয় */
   if(restricted&&k==='members')
    changed=changed.filter(r=>profile&&r.id===profile.member_id);
   if(changed.length){
    const rows=changed.map(r=>({id:r.id,member_id:r.memberId||null,data:r,
     deleted_at:k==='bin'?new Date().toISOString():null}));
    const res=await api('/rest/v1/'+table+'?on_conflict=id',{method:'POST',
     headers:{Prefer:'resolution=merge-duplicates'},body:JSON.stringify(rows)});
    if(!res.ok)throw new Error(table)}
   const removed=restricted&&k==='members'?[]
    :Object.keys(prev[k]||{}).filter(id=>!snap[k][id]);
   for(let i=0;i<removed.length;i+=100){
    const chunk=removed.slice(i,i+100);
    const res=await api('/rest/v1/'+table+'?id=in.('+chunk.map(encodeURIComponent).join(',')+')',{method:'DELETE'});
    if(!res.ok)throw new Error(table)}}
  if(wiping){syncing=false;return false}
  if(allowed.length>NEW_TABLES.length&&prev.heads!==snap.heads){
   const rows=Object.entries(S.heads).map(([type,heads])=>({id:type,data:{type,heads}}));
   const res=await api('/rest/v1/heads?on_conflict=id',{method:'POST',
    headers:{Prefer:'resolution=merge-duplicates'},body:JSON.stringify(rows)});
   if(!res.ok)throw new Error('heads')}
  if(isAdmin()&&prev.settings!==snap.settings){
   const {pin,pinOn,...rest}=set();
   const res=await api('/rest/v1/settings?on_conflict=key',{method:'POST',
    headers:{Prefer:'resolution=merge-duplicates'},
    body:JSON.stringify({key:'app',value:{settings:rest,counters:S.counters,demo:S.demo}})});
   if(!res.ok)throw new Error('settings')}
  lastSnapshot=snap;persistSnapshot();
  try{localStorage.removeItem('ukhuwah-pending-sync')}catch(e){}
  setSyncStatus(navigator.onLine?'online':'offline');
 }catch(e){ok=false;pendingSync=true;setSyncStatus('offline')}
 syncing=false;
 if(pendingSync&&navigator.onLine&&ok)scheduleSync();
 return ok}
function setSyncStatus(st){
 let el=document.getElementById('sync-pill');
 if(!el){el=document.createElement('button');el.id='sync-pill';el.className='no-print';
  el.style.cssText='position:fixed;bottom:104px;right:16px;z-index:70;transition:all .3s ease;font-size:11px;font-weight:700;padding:5px 12px;border-radius:99px;box-shadow:0 4px 12px rgba(0,0,0,.15)';
  el.title='আবার লোড করুন';el.onclick=async()=>{await loadRemote();render()};document.body.appendChild(el)}
 const map={online:['অনলাইন','#dff2e9','var(--green)'],offline:['অফলাইন','#fde3e7','var(--rose-ink)'],syncing:['সিঙ্ক হচ্ছে…','#fdf0d7','#9a7422']};
 const[label,bg,fg]=map[st]||map.online;el.textContent=label;el.style.background=bg;el.style.color=fg;
 el.style.display=ONLINE&&session?'block':'none'}
window.addEventListener('online',()=>{setSyncStatus('online');if(pendingSync)scheduleSync();else loadRemote().then(()=>render())});
window.addEventListener('offline',()=>setSyncStatus('offline'));
/* লাইভ হালনাগাদ: ১০ সেকেন্ড পরপর + পেজে ফিরলেই। বদল থাকলে
   বর্তমান পেজ নিজে ঠিক হয়; লেখা/শিট খোলা থাকলে বিরক্ত করা হয় না,
   নিজের না-পাঠানো বদল loadRemote আগেই পাঠিয়ে নেয়। */
function liveRefresh(){
 if(!(ONLINE&&session&&!document.hidden))return;
 const ae=document.activeElement;
 const typing=ae&&/INPUT|TEXTAREA|SELECT/.test(ae.tagName)&&ae.type!=='checkbox';
 const before=hashStr(JSON.stringify(snapshot()))+'|'+JSON.stringify(profile||null);
 loadRemote().then(ok=>{
  if(!ok)return;
  const after=hashStr(JSON.stringify(snapshot()))+'|'+JSON.stringify(profile||null);
  if(after!==before&&!$('#modal-root').innerHTML&&!typing
   &&!(lockEnabled()&&sessionStorage.getItem('unlocked')!=='1'))render()})}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)liveRefresh()});
window.addEventListener('focus',liveRefresh);
setInterval(liveRefresh,10000);
/* ---------- login ---------- */
let recoveryTokens=null;
function viewLogin(mode='login'){
 const af=(label,ic,inner)=>`<div class="auth-field"><label>${label}</label><div class="auth-in">${icon(ic,19)}${inner}</div></div>`;
 if(mode==='forgot'||mode==='reset'){
  $('#app').innerHTML=`<div class="auth">
  <div class="auth-head">
   <div class="auth-logo"><img src="icon-512.png" alt=""></div>
   <h1>${esc(set().orgName)}</h1>
   <div class="auth-ar">${esc(set().arabicName)}</div>
  </div>
  <form class="auth-card" onsubmit="event.preventDefault();${mode==='forgot'?'doForgot()':'doReset()'}">
   <h2>${mode==='forgot'?'পাসওয়ার্ড ভুলে গেছেন?':'নতুন পাসওয়ার্ড বসান'}</h2>
   ${mode==='forgot'
     ?af('ইমেইল','mail',inp('au-email','','type="email" autocomplete="email"'))
     :af('নতুন পাসওয়ার্ড','lock',inp('au-pass','','type="password" autocomplete="new-password"'))
       +af('আবার নতুন পাসওয়ার্ড','lock',inp('au-pass2','','type="password" autocomplete="new-password"'))}
   <div id="au-err" class="auth-err"></div>
   <button type="submit" id="au-btn" class="auth-main">${mode==='forgot'?'লিংক পাঠান':'পাসওয়ার্ড বসান'}</button>
   <button type="button" class="auth-alt" onclick="recoveryTokens=null;viewLogin('login')">লগইনে ফিরে যান</button>
   ${installButtonHtml()}
  </form>
  </div>`;return}
 $('#app').innerHTML=`<div class="auth">
 <div class="auth-head">
  <div class="auth-logo"><img src="icon-512.png" alt=""></div>
  <h1>${esc(set().orgName)}</h1>
  <div class="auth-ar">${esc(set().arabicName)}</div>
 </div>
 <form class="auth-card" onsubmit="event.preventDefault();doAuth('${mode}')">
  <h2>${mode==='signup'?'সদস্য আবেদন':'লগইন করুন'}</h2>
  ${mode==='signup'?`<div class="photo-pick"><div class="photo-prev" id="au-photo-prev">${signupPhoto?`<img src="${signupPhoto}" alt="">`:icon('user',30)}</div>
  <button type="button" class="btn soft sm" onclick="pickPhoto('signup')">নিজের ছবি দিন</button></div>
  `+af('নাম *','user',inp('au-name','','autocomplete="name"'))
  +af('মোবাইল','phone',inp('au-mobile','','inputmode="tel"'))
  +af('শেয়ার সংখ্যা','wallet',inp('au-shares','১','inputmode="numeric"'))
  +af('ঠিকানা','home',inp('au-address','','')):''}
  ${af('ইমেইল','mail',inp('au-email','','type="email" autocomplete="email"'))}
  ${af('পাসওয়ার্ড','lock',inp('au-pass','','type="password" autocomplete="'+(mode==='signup'?'new-password':'current-password')+'"'))}
  ${mode==='login'?'<button type="button" class="auth-forgot" onclick="viewLogin(\'forgot\')">পাসওয়ার্ড ভুলে গেছেন?</button>':''}
  <div id="au-err" class="auth-err"></div>
  <button type="submit" id="au-btn" class="auth-main">${mode==='signup'?'আবেদন পাঠান':'লগইন'}</button>
  <div class="auth-or"><span>অথবা</span></div>
  <button type="button" class="auth-alt" onclick="viewLogin('${mode==='signup'?'login':'signup'}')">${mode==='signup'?'লগইন':'নতুন সদস্য আবেদন'}</button>
  <a class="auth-purpose" href="#/purpose-public">${icon('book',17)}আমাদের উদ্দেশ্য</a>
  ${installButtonHtml()}
 </form>
 </div>`}
async function doAuth(mode){
 const email=val('au-email'),password=val('au-pass');
 if(!email||password.length<6){$('#au-err').textContent='ইমেইল ও কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন';return}
 const btn=$('#au-btn'),btnText=btn?btn.textContent:'';
 if(btn){btn.disabled=true;btn.textContent='অপেক্ষা করুন…'}
 const done=()=>{if(btn){btn.disabled=false;btn.textContent=btnText}};
 try{
  if(mode==='signup'){
   const name=val('au-name');
   if(!name){done();$('#au-err').textContent='নাম দিন';return}
   const d=await authRequest('/auth/v1/signup',{email,password,data:{name}});
   if(!d.access_token){done();$('#au-err').style.color='var(--green)';
    $('#au-err').textContent='ইমেইলে নিশ্চিতকরণ লিংক গেছে। নিশ্চিত করে লগইন করুন।';return}
   setSession(d);
   await loadProfile();
   if(isAdmin()){ /* প্রথম হিসাব = সুপার অ্যাডমিন */
    await loadRemote();sessionStorage.setItem('unlocked','1');
    toast('সুপার অ্যাডমিন হিসাব তৈরি হয়েছে');location.hash='#/home';render();return}
   const app={id:uid(),userId:session.user.id,name,email,mobile:val('au-mobile'),address:val('au-address'),
    shares:Math.max(1,parseInt(val('au-shares').replace(/[০-৯]/g,c=>BN.indexOf(c)))||1),
    photo:signupPhoto||'',status:'pending',date:today(),ts:Date.now()};
   localStorage.setItem('ukhuwah-my-application',JSON.stringify(app));
   await submitApplication(app);
   await loadRemote();sessionStorage.setItem('unlocked','1');
   toast('আবেদন পাঠানো হয়েছে');location.hash='#/home';render();return;
  }else setSession(await authRequest('/auth/v1/token?grant_type=password',{email,password}));
  await loadProfile();
  /* আবেদন জমা না হয়ে থাকলে আবার পাঠানো */
  if(isPending()){try{const saved=JSON.parse(localStorage.getItem('ukhuwah-my-application'));
   if(saved&&saved.userId===session.user.id)await submitApplication(saved)}catch(e){}}
  await loadRemote();sessionStorage.setItem('unlocked','1');
  toast('লগইন হয়েছে');location.hash='#/home';render();
 }catch(e){done();$('#au-err').textContent='লগইন হয়নি। '+friendlyError(e,'আবার চেষ্টা করুন')}}
async function submitApplication(app){
 try{
  const r=await api('/rest/v1/applications?on_conflict=id',{method:'POST',
   headers:{Prefer:'resolution=merge-duplicates'},
   body:JSON.stringify({id:app.id,member_id:null,data:app})});
  if(r.ok){
   const msg={id:uid(),to:'admin',type:'application',
    title:'নতুন সদস্য আবেদন — '+app.name,
    body:(app.address?app.address+' · ':'')+(app.mobile?'মোবাইল '+bn(app.mobile)+' · ':'')+bn(app.shares)+' শেয়ার · '+app.email,
    date:today(),ts:Date.now(),readBy:[session.user.id],applicationId:app.id};
   await api('/rest/v1/messages?on_conflict=id',{method:'POST',
    headers:{Prefer:'resolution=merge-duplicates'},
    body:JSON.stringify({id:msg.id,member_id:null,data:msg})});
   await api('/rest/v1/profiles?id=eq.'+session.user.id,{method:'PATCH',
    body:JSON.stringify({name:app.name,photo:app.photo||null})});
   if(profile){profile.name=app.name;if(app.photo)profile.photo=app.photo}
   return true}
 }catch(e){}
 return false}
async function doForgot(){
 const email=val('au-email'),err=$('#au-err');
 if(!email||!email.includes('@')){err.style.color='';err.style.background='';err.textContent='ঠিক ইমেইল লিখুন';return}
 const btn=$('#au-btn');if(btn){btn.disabled=true;btn.textContent='অপেক্ষা করুন…'}
 try{
  const redirect=location.origin+location.pathname;
  await authRequest('/auth/v1/recover?redirect_to='+encodeURIComponent(redirect),{email});
  err.style.color='var(--green)';err.style.background='#dff2e9';
  err.textContent='ইমেইল পাঠানো হয়েছে। ইনবক্স দেখুন, না পেলে স্প্যাম ফোল্ডারও দেখুন। লিংকে চাপ দিয়ে নতুন পাসওয়ার্ড বসান।';
  if(btn)btn.textContent='আবার পাঠান';
 }catch(e){err.style.color='';err.style.background='';
  err.textContent='ইমেইল পাঠানো যায়নি। ইমেইল ঠিক আছে কিনা দেখে আবার চেষ্টা করুন।'}
 if(btn)btn.disabled=false}
async function doReset(){
 const p1=val('au-pass'),p2=val('au-pass2'),err=$('#au-err');
 if(p1.length<6){err.textContent='কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন';return}
 if(p1!==p2){err.textContent='দুই জায়গায় পাসওয়ার্ড এক হয়নি';return}
 if(!recoveryTokens){err.textContent='লিংকটির মেয়াদ শেষ। আবার নতুন লিংক নিন।';return}
 const btn=$('#au-btn');if(btn){btn.disabled=true;btn.textContent='অপেক্ষা করুন…'}
 try{
  const r=await fetch(CFG.supabaseUrl+'/auth/v1/user',{method:'PUT',
   headers:{apikey:CFG.supabaseAnonKey,Authorization:'Bearer '+recoveryTokens.access_token,'Content-Type':'application/json'},
   body:JSON.stringify({password:p1})});
  const d=await r.json().catch(()=>({}));
  if(!r.ok)throw new Error(d.msg||d.message||'');
  setSession({access_token:recoveryTokens.access_token,refresh_token:recoveryTokens.refresh_token,user:d});
  recoveryTokens=null;
  await loadProfile();await loadRemote();sessionStorage.setItem('unlocked','1');
  toast('নতুন পাসওয়ার্ড বসেছে');location.hash='#/home';render();
 }catch(e){if(btn){btn.disabled=false;btn.textContent='পাসওয়ার্ড বসান'}
  err.textContent='পাসওয়ার্ড বসানো যায়নি। লিংকটির মেয়াদ শেষ হয়ে থাকতে পারে — আবার নতুন লিংক নিন।'}}
/* ---------- user management (admin) ---------- */
async function loadUsers(){
 const box=document.getElementById('users-box');if(!box)return;
 if(!ONLINE){box.innerHTML='<div class="sm" style="padding:8px 0">সার্ভার সংযোগ সেট হয়নি</div>';return}
 const r=await api('/rest/v1/profiles?select=*&order=email');
 if(!r.ok){box.innerHTML='<div class="sm" style="padding:8px 0">ব্যবহারকারী লোড হয়নি</div>';return}
 const users=await r.json();
 const roleLabel={admin:'সুপার অ্যাডমিন',cashier:'ক্যাশিয়ার',member:'সদস্য'};
 box.innerHTML=users.filter(u=>u.status!=='blocked').map((u,i)=>{const displayName=u.name||u.email;
  return `<div class="user-row">
  <div class="user-main">${(memberPhoto(memberById(u.member_id))||u.photo)?`<span class="ava user-ava" style="padding:0;overflow:hidden"><img src="${memberPhoto(memberById(u.member_id))||u.photo}" alt="" style="width:100%;height:100%;object-fit:cover"></span>`:`<span class="ava user-ava" style="${avaStyle(i+1)}">${esc([...displayName.trim()][0]||'স')}</span>`}
   <div class="user-text"><div class="user-name" title="${esc(displayName)}">${esc(displayName)}</div>
   <div class="user-email" title="${esc(u.email)}">${esc(u.email)}</div></div>
   <span class="badge ${u.role==='admin'?'ok':u.role==='cashier'?'warn':'grey'} user-role">${roleLabel[u.role]||esc(u.role)}${u.status==='pending'?' · আবেদন':u.status==='rejected'?' · বাতিল':''}</span></div>
  <div class="user-selects">
   <select aria-label="রোল" onchange="updateUserRole('${u.id}',this.value)">
   ${Object.entries(roleLabel).map(([k,v])=>`<option value="${k}" ${u.role===k?'selected':''}>${v}</option>`).join('')}</select>
   <select aria-label="সদস্য" onchange="updateUserMember('${u.id}',this.value)">
   <option value="">সদস্য নয়</option>
   ${S.members.map(m=>`<option value="${m.id}" ${u.member_id===m.id?'selected':''}>${bn(m.no)} · ${esc(m.name)}</option>`).join('')}</select>
  </div>
  ${u.id!==session?.user?.id?`<div class="btnrow" style="margin-top:8px"><button class="btn danger sm" onclick="askDeleteUser('${u.id}','${esc(displayName)}')">${icon('trash',15)} ডিলিট</button></div>`:''}
  </div>`}).join('')||emptyState('কোনো ব্যবহারকারী নেই')}
function askDeleteUser(id,name){
 if(id===session?.user?.id){toast('নিজের হিসাব ডিলিট করা যাবে না');return}
 confirmBox(name+' — ব্যবহারকারী ডিলিট করবেন?',
  'লগইন বন্ধ হয়ে যাবে। সদস্যের হিসাব থাকবে।','ডিলিট',
  ()=>deleteUserAccount(id))}
async function deleteUserAccount(id){
 if(!isAdmin()||id===session?.user?.id)return false;
 /* আগে পুরো হিসাব মোছার চেষ্টা (SQL চালানো থাকলে লগইন হিসাবসহ মুছবে),
    না হলে প্রবেশ বন্ধ করে তালিকা থেকে সরিয়ে দেওয়া হয় */
 try{const r=await api('/rest/v1/rpc/delete_user_account',
   {method:'POST',body:JSON.stringify({target:id})});
  if(r.ok){toast('ব্যবহারকারী ডিলিট হয়েছে');loadUsers();return true}}catch(e){}
 try{const r=await api('/rest/v1/profiles?id=eq.'+id,{method:'PATCH',
   body:JSON.stringify({status:'blocked',role:'member',member_id:null,photo:null})});
  if(r.ok){toast('ব্যবহারকারী ডিলিট হয়েছে');loadUsers();return true}}catch(e){}
 toast('ডিলিট হয়নি। আবার চেষ্টা করুন');return false}
async function updateUserRole(id,role){
 const r=await api('/rest/v1/profiles?id=eq.'+id,{method:'PATCH',body:JSON.stringify({role,status:'approved'})});
 toast(r.ok?'রোল বদলেছে':'বদলানো যায়নি');loadUsers()}
async function updateUserMember(id,memberId){
 const r=await api('/rest/v1/profiles?id=eq.'+id,{method:'PATCH',body:JSON.stringify({member_id:memberId||null})});
 toast(r.ok?'সদস্য যুক্ত হয়েছে':'যুক্ত করা যায়নি')}
function createUserForm(){
 if(!ONLINE){toast('সার্ভার সংযোগ সেট হয়নি');return}
 const temp='Ukhuwah'+Math.floor(1000+Math.random()*9000);
 openSheet(`<h3>নতুন ব্যবহারকারী</h3>
 ${field('নাম',inp('cu-name'))}
 ${field('ইমেইল *',inp('cu-email','','type="email"'))}
 ${field('অস্থায়ী পাসওয়ার্ড',inp('cu-pass',temp))}
 ${field('রোল',`<select id="cu-role"><option value="member">সদস্য</option><option value="cashier">ক্যাশিয়ার</option><option value="admin">সুপার অ্যাডমিন</option></select>`)}
 ${field('কোন সদস্য (সদস্য রোল হলে)',`<select id="cu-member"><option value="">—</option>
 ${S.members.map(m=>`<option value="${m.id}">${bn(m.no)} · ${esc(m.name)}</option>`).join('')}</select>`)}
 <div id="cu-err" class="err"></div>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="createUser()">হিসাব তৈরি করুন</button></div>`)}
async function createUser(){
 const email=val('cu-email'),password=val('cu-pass'),name=val('cu-name'),
  role=val('cu-role'),memberId=val('cu-member')||null;
 if(!email||password.length<6){$('#cu-err').textContent='ইমেইল ও পাসওয়ার্ড ঠিক দিন';return}
 try{
  const d=await authRequest('/auth/v1/signup',{email,password,data:{name}});
  const newId=d.user?.id||d.id;
  if(!newId)throw new Error('ব্যবহারকারী তৈরি হয়নি');
  const r=await api('/rest/v1/profiles?on_conflict=id',{method:'POST',
   headers:{Prefer:'resolution=merge-duplicates'},
   body:JSON.stringify({id:newId,email,name,role,status:'approved',member_id:memberId})});
  if(!r.ok)throw new Error('প্রোফাইল সেভ হয়নি');
  openSheet(`<h3>হিসাব তৈরি হয়েছে</h3>
  <p style="color:#55655a;font-size:14.5px;line-height:1.8">পাসওয়ার্ড আর দেখানো হবে না।</p>
  <div class="card" style="margin-top:12px">
  <div class="sumrow"><span>ইমেইল</span><b>${esc(email)}</b></div>
  <div class="sumrow"><span>পাসওয়ার্ড</span><b>${esc(password)}</b></div></div>
  <div class="btnrow"><button class="btn" onclick="closeSheet();loadUsers()">ঠিক আছে</button></div>`);
 }catch(e){$('#cu-err').textContent=friendlyError(e,'হিসাব তৈরি হয়নি। আবার চেষ্টা করুন')}}
function viewBlocked(){
 $('#app').innerHTML=`<div class="pend"><div class="pend-head">
  <div class="pend-logo"><img src="icon-512.png" alt=""></div>
  <h1>${esc(set().orgName)}</h1><div class="pend-ar">${esc(set().arabicName)}</div></div>
  <div class="pend-card"><div class="pend-name">প্রবেশ বন্ধ</div>
  <div class="btnrow pend-btns"><button class="btn soft" onclick="confirmLogout()">লগ আউট</button></div>
  </div></div>`}
/* আবেদন বিবেচনাধীন / বাতিল পেজ */
function viewPending(){
 const app=S.applications.find(a=>a.userId===myUid());
 const msgs=myMessages();
 const rej=isRejected();
 const name=profile?.name||app?.name||'আবেদনকারী';
 const photo=app?.photo||profile?.photo||'';
 const waNum=set().adminWhatsapp||'';
 const waText=rej
  ?`আসসালামু আলাইকুম, আমি ${name}। ${set().orgName}-এ আমার সদস্য আবেদনটি বাতিল হয়েছে। অনুগ্রহ করে বিষয়টি দেখবেন।`
  :`আসসালামু আলাইকুম, আমি ${name}। ${set().orgName}-এ সদস্য আবেদন করেছি${app?.shares?' ('+bn(app.shares)+' শেয়ার)':''}। অনুগ্রহ করে আবেদনটি অনুমোদন করবেন। জাযাকাল্লাহু খাইরান।`;
 const step=(state,label,ic)=>`<div class="pend-step ${state}"><span class="pend-dot">${icon(ic,17)}</span><span>${label}</span></div>`;
 $('#app').innerHTML=`<div class="pend">
 <div class="pend-head">
  <button class="pend-logout" onclick="confirmLogout()" aria-label="লগআউট">${icon('lock',18)}</button>
  <div class="pend-logo"><img src="icon-512.png" alt=""></div>
  <h1>${esc(set().orgName)}</h1>
  <div class="pend-ar">${esc(set().arabicName)}</div>
  <div class="pend-date">${todayLabel()}</div>
 </div>
 <div class="pend-card">
  <div class="pend-photo">${photo?`<img src="${photo}" alt="">`:`<span>${esc([...String(name).trim()][0]||'স')}</span>`}</div>
  <div class="pend-name">${esc(name)}</div>
  <div class="pend-mail">${esc(profile?.email||app?.email||'')}</div>
  ${app?`<div class="pend-chips">
   ${app.mobile?`<span>${icon('phone',14)} ${bn(app.mobile)}</span>`:''}
   <span>${icon('wallet',14)} ${bn(app.shares)} শেয়ার</span>
   <span>${icon('cal',14)} আবেদন ${dateLabel(app.date)}</span></div>`:''}
  <div class="pend-badge ${rej?'rej':''}">${icon(rej?'clock':'clock',15)} ${rej?'আবেদন বাতিল হয়েছে':'আবেদন বিবেচনাধীন'}</div>
  <div class="pend-steps">
   ${step('done','আবেদন পাঠানো হয়েছে','check2')}
   <i class="pend-line ${rej?'rej':'half'}"></i>
   ${step(rej?'rej':'now',rej?'অনুমোদন হয়নি':'সুপার অ্যাডমিনের অনুমোদন',rej?'clock':'user')}
   <i class="pend-line"></i>
   ${step('','সদস্য','users')}
  </div>
  ${waNum?`<a class="pend-wa" href="${waLink(waNum,waText)}" target="_blank" rel="noopener">${icon('wa',22)} WhatsApp-এ যোগাযোগ</a>`:''}
  <div class="btnrow pend-btns"><button class="btn soft" onclick="refreshPending()">${icon('clock',16)} আবার দেখুন</button>
  <a class="btn soft" href="#/purpose-public">${icon('book',16)} আমাদের উদ্দেশ্য</a></div>
  ${installButtonHtml()}
 </div>
 ${msgs.length?`<div class="pend-inbox"><div class="sect"><h3>ইনবক্স</h3></div>
 <div class="card flush">${msgs.map(m=>`<div class="row" style="align-items:flex-start">
  <span class="ava" style="background:#fdf0d7;color:#9a7422">${icon(MSG_ICON[m.type]||'msg',19)}</span>
  <div style="flex:1;min-width:0"><div class="nm">${esc(m.title)}</div>
  <div class="sm">${dateLabel(m.date)}</div>
  ${m.body?`<div style="font-size:14px;line-height:1.7">${esc(m.body)}</div>`:''}</div></div>`).join('')}</div></div>`:''}
 </div>`}
async function refreshPending(){
 await loadProfile();await loadRemote();
 if(!isPending()&&!isRejected())toast('আলহামদুলিল্লাহ, অনুমোদন হয়েছে');
 render()}
/* ---------- router ---------- */
function render(){
 document.title=set().orgNameEn||set().orgName;
 if(recoveryTokens){viewLogin('reset');return}
 closeSheet();window.scrollTo(0,0);
 const hash=location.hash.replace(/^#\//,'')||'home';
 const[route,param]=hash.split('/');
 if(route!=='settings'){openSettingsSection=null;settingsDirty=false}
 if(ONLINE&&!session){
  if(route==='purpose-public'){viewPurposePublic();return}
  viewLogin();return}
 if(lockEnabled()&&sessionStorage.getItem('unlocked')!=='1'){viewLock();return}
 if(isBlocked()){viewBlocked();return}
 if(isPending()||isRejected()){
  if(route==='purpose-public'){viewPurposePublic();return}
  viewPending();return}
 if(viewOnly()&&route==='bin'){location.hash='#/home';return}
 const routes={home:viewHome,members:viewMembers,member:()=>viewMember(param),profile:()=>viewProfile(),
  collect:()=>viewCollect(param),depapp:viewDepApp,inbox:viewInbox,
  deposits:viewDeposits,receipt:()=>viewReceipt(param),due:viewDue,
  entries:viewEntries,investments:viewInvestments,investment:()=>viewInvestment(param),
  profit:viewProfit,service:viewService,qard:()=>set().qardOn?viewQard():(location.hash='#/home'),loan:()=>set().qardOn?viewLoan(param):(location.hash='#/home'),
  notices:viewNotices,reports:viewReports,purpose:viewPurpose,bin:viewBin,settings:viewSettings};
 (routes[route]||viewHome)();
 setSyncStatus(navigator.onLine?'online':'offline')}
function viewPurposePublic(){
 const s=set();
 $('#app').innerHTML=`<div class="wrap" style="padding-bottom:40px">
 <div class="card purpose"><img src="icon-512.png" alt="">
 <h3>${esc(s.orgName)}</h3><div class="ar">${esc(s.arabicName)}</div>
 <p>${esc(s.purpose)}</p>
 <div class="rline"></div>
 <div class="sumrow"><span>শেয়ারপ্রতি মাসিক জমা</span><b>${taka(s.perShare)}</b></div>
 <div class="sumrow"><span>লাভ থেকে জনসেবা</span><b>${bn(s.publicPct)}%</b></div>
 ${payAccountsHtml()}</div>
 <div class="btnrow"><a class="btn" href="#/home">লগইন করুন</a></div>
 ${installButtonHtml()}
 </div>`}
window.addEventListener('hashchange',render);
/* ---------- ব্যাক বাটন ----------
   ব্যাক = আগের পেজ; শিট খোলা থাকলে আগে শিট বন্ধ;
   হোমে ব্যাক চাপলে বের হওয়ার আগে নিশ্চিতকরণ */
let lastHash=location.hash,exitOk=false;
const isHomeHash=()=>!location.hash||location.hash==='#/'||location.hash==='#/home';
function pushGuard(){try{history.pushState({ukhGuard:1},'',location.href)}catch(e){}}
window.addEventListener('hashchange',()=>{
 const h=location.hash;
 if(h!==lastHash){lastHash=h;if(isHomeHash()&&!exitOk)pushGuard()}});
window.addEventListener('popstate',()=>{
 if(exitOk)return;
 if($('#modal-root').innerHTML){closeSheet();return}
 if(isHomeHash()){
  pushGuard();
  confirmBox('আপনি কি অ্যাপ থেকে বের হতে চান?','','ওকে',()=>{
   exitOk=true;
   try{history.go(-2)}catch(e){}
   setTimeout(()=>{try{window.close()}catch(e){}},350)});
  return}
 if(location.hash===lastHash){history.back();return}
 lastHash=location.hash});
let installPromptEvent=window.__installPrompt||null;
let appInstalledFlag=!!window.__appInstalled;
function isInstalledApp(){
 return appInstalledFlag||window.__appInstalled
  ||matchMedia('(display-mode: standalone)').matches
  ||matchMedia('(display-mode: fullscreen)').matches
  ||navigator.standalone===true}
function installButtonHtml(){
 if(isInstalledApp())return '';
 return `<button type="button" class="install-btn" onclick="doInstall()">
  <span class="install-ic">${icon('download',21)}</span>
  <span class="install-tx"><b>অ্যাপ ইন্সটল করুন</b></span>
  <span class="install-arrow">›</span></button>`}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPromptEvent=e;window.__installPrompt=e;
 if(session&&(location.hash||'#/home').includes('home'))render()});
window.addEventListener('appinstalled',()=>{appInstalledFlag=true;window.__appInstalled=true;
 installPromptEvent=null;window.__installPrompt=null;closeSheet();toast('আলহামদুলিল্লাহ, অ্যাপ ইনস্টল হয়েছে');render()});
async function doInstall(){
 const ev=installPromptEvent||window.__installPrompt;
 if(ev){try{ev.prompt();const choice=await ev.userChoice;
   if(choice&&choice.outcome==='accepted'){installPromptEvent=null;window.__installPrompt=null}
   else toast('ইনস্টল হয়নি। চাইলে আবার চাপ দিন');
  }catch(e){installHelpSheet()}
  return}
 installHelpSheet()}
function installHelpSheet(){
 const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
 openSheet(`<div class="install-help">
  <img src="icon-192.png" alt="">
  <h3>অ্যাপ ইন্সটল করুন</h3>
  ${ios?`<ol>
   <li>নিচের <b>Share</b> (ভাগ করুন) বাটনে চাপ দিন</li>
   <li><b>Add to Home Screen</b> বেছে নিন</li>
   <li><b>Add</b> চাপুন</li></ol>`
  :`<ol>
   <li>ব্রাউজারের উপরের <b>⋮</b> মেনুতে চাপ দিন</li>
   <li><b>Install app</b> অথবা <b>Add to Home screen</b> বেছে নিন</li>
   <li><b>Install / Add</b> চাপুন</li></ol>`}
  <div class="btnrow"><button class="btn" onclick="closeSheet()">বুঝেছি</button></div>
 </div>`)}
function animateDashboard(){
 const arc=document.getElementById('ring-arc');
 if(arc)requestAnimationFrame(()=>{arc.style.strokeDashoffset=arc.dataset.off});
 const el=document.getElementById('fund-amt');if(!el)return;
 const target=+el.dataset.val;if(!target||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const t0=performance.now(),dur=750;
 const step=t=>{const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);
  el.textContent=money(target*e);if(k<1)requestAnimationFrame(step)};
 el.textContent=money(0);requestAnimationFrame(step)}
let bootLoading=false;
(async function init(){
 renumberMembers();renumberReceipts();
 const hp=new URLSearchParams(location.hash.replace(/^#/,''));
 if(hp.get('type')==='recovery'&&hp.get('access_token')){
  recoveryTokens={access_token:hp.get('access_token'),refresh_token:hp.get('refresh_token')};
  history.replaceState(null,'',location.pathname+location.search+'#/home');
  viewLogin('reset');
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
  return}
 if(ONLINE&&session){
  /* তথ্য ফোনে সেভ থাকে — ক্যাশ থাকলে সঙ্গে সঙ্গে পেজ, লোডিং নয়।
     সার্ভার থেকে হালনাগাদ পেছনে হয়, বদল থাকলে পেজ নিজে ঠিক হয়।
     অফলাইনেও ক্যাশের তথ্য দিয়ে ঢুকে সব দেখা যায়। */
  const hadSnapshot=restoreSnapshot();
  const hadCache=!!profile||S.members.length>0||hadSnapshot;
  const locked=lockEnabled()&&sessionStorage.getItem('unlocked')!=='1';
  if(locked)viewLock();
  else if(hadCache)render();
  else $('#app').innerHTML='<div class="wrap"><div class="skel" style="height:64px;margin-bottom:12px"></div><div class="skel" style="height:190px;margin-bottom:12px"></div><div class="skel" style="height:130px"></div></div>';
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
  if(isHomeHash())pushGuard();
  if(!navigator.onLine){setSyncStatus('offline');return}
  bootLoading=true;
  const beforeProfile=JSON.stringify(profile||null);
  const beforeHash=hashStr(JSON.stringify(snapshot()));
  await loadProfile().catch(()=>{});
  await loadRemote({mergeLocalOnly:!hadSnapshot});
  bootLoading=false;
  /* অফলাইনে লেখা বাকি থাকলে এখন পাঠানো হয় */
  if(hasUnsynced()||localStorage.getItem('ukhuwah-pending-sync'))scheduleSync();
  const changed=JSON.stringify(profile||null)!==beforeProfile
   ||hashStr(JSON.stringify(snapshot()))!==beforeHash;
  if(changed&&!$('#modal-root').innerHTML
   &&!(lockEnabled()&&sessionStorage.getItem('unlocked')!=='1'))render();
  return}
 render();
 if(isHomeHash())pushGuard();
 if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
