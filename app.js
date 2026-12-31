'use strict';
/* উখুয়া সেভিং এন্ড সার্ভিস — সমিতি ম্যানেজমেন্ট */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const BN='০১২৩৪৫৬৭৮৯';
const bn=n=>String(n).replace(/\d/g,d=>BN[d]);
const money=n=>bn(Math.round(n).toLocaleString('en-IN'));
const taka=n=>money(n)+' টাকা';
const MONTHS=['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
const MSHORT=['জানু.','ফেব্রু.','মার্চ','এপ্রি.','মে','জুন','জুলাই','আগ.','সেপ্টে.','অক্টো.','নভে.','ডিসে.'];
const METHODS={cash:'নগদ',bkash:'বিকাশ',nagad:'নগদ (নাগাদ)',bank:'ব্যাংক'};
METHODS.nagad='নাগাদ';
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
user:'<circle cx="12" cy="8" r="3.6"/><path d="M5 20.5c.8-3.6 3.4-5.5 7-5.5s6.2 1.9 7 5.5"/>'};
const icon=(n,s=21)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${P[n]||''}</svg>`;
const AVA=[['#dff2e9','var(--green)'],['#ffe9cf','#a05a12'],['#e2ecfd','#2b5cb8'],['#fde3e7','var(--rose-ink)'],['#ece5fb','#6b4bb8'],['#fdf0d7','#9a7422']];
const avaStyle=no=>{const c=AVA[(no-1)%AVA.length];return `background:${c[0]};color:${c[1]}`};
/* ---------- data layer ---------- */
const KEY='ukhuwah-samiti-v1';
function defaultState(){return{
 settings:{orgName:'উখুয়া সেভিং এন্ড সার্ভিস',arabicName:'صندوق الأخوة للإدخار والخدمة',purpose:'কয়েকজন সাথী মিলে নিয়মিত সঞ্চয় করে যৌথভাবে বিনিয়োগের মাধ্যমে নিজেদের অর্থনৈতিকভাবে উন্নত করা এবং অর্জিত লাভের একটি অংশ জনসেবায় ব্যয় করা। সদস্যদের নিয়মিত সঞ্চয় একটি যৌথ কল্যাণ তহবিলে জমা হয়, সৎ ও নিরাপদ বিনিয়োগে সদস্যদের আর্থিক উপকার হয় এবং লাভের নির্দিষ্ট অংশ সমাজকল্যাণ ও জনসেবায় ব্যয় হয়।',perShare:500,windowStart:15,windowEnd:18,lateFeeOn:false,lateFee:0,publicPct:10,
  cashierName:'',cashierNumber:'',qardOn:false,pin:null,
  accounts:{bkash:{name:'',number:''},nagad:{name:'',number:''},bank:{name:'',number:''}}},
 members:[],deposits:[],entries:[],investments:[],invTx:[],distributions:[],profitLedger:[],loans:[],notices:[],
 heads:{income:['বিনিয়োগ লাভ','অনুদান','অন্যান্য আয়'],expense:['অফিস খরচ','যাতায়াত','ছাপা ও কাগজ','অন্যান্য খরচ'],service:['গরিব সহায়তা','শিক্ষা সহায়তা','চিকিৎসা সহায়তা','অন্যান্য সেবা']},
 counters:{member:1,receipt:1},demo:false,bin:[]}}
let S;
try{S=JSON.parse(localStorage.getItem(KEY))||defaultState()}catch(e){S=defaultState()}
if(!S.settings)S=defaultState();
{const d=defaultState();S.settings={...d.settings,...S.settings,accounts:{...d.settings.accounts,...(S.settings.accounts||{})}};
['members','deposits','entries','investments','invTx','distributions','profitLedger','loans','notices','bin'].forEach(k=>{if(!Array.isArray(S[k]))S[k]=[]});
S.heads={...d.heads,...(S.heads||{})};S.counters={...d.counters,...(S.counters||{})}}
function save(forceAll){localStorage.setItem(KEY,JSON.stringify(S));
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
 return{months:n,per,expected,paid,due:Math.max(0,expected-paid),advance:Math.max(0,paid-expected),dueMonths,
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
function waLink(mobile,text){let n=String(mobile||'').replace(/\D/g,'');if(n.startsWith('0'))n='88'+n;return `https://wa.me/${n}?text=${encodeURIComponent(text)}`}
function dueReminder(m){const d=memberDue(m);return `আসসালামু আলাইকুম ${m.name}, ${set().orgName}-এ আপনার বকেয়া ${taka(d.due)} (${bn(d.monthsBehind)} মাস)। অনুগ্রহ করে জমা দিন। জাযাকাল্লাহু খাইরান।`}
/* ---------- ui helpers ---------- */
function friendlyError(e,fallback){
 const m=String(e?.message||e||'');
 if(/[\u0980-\u09FF]/.test(m))return m; /* ইতিমধ্যে বাংলায় হলে 그대로 */
 if(/invalid login|invalid credentials/i.test(m))return 'ইমেইল বা পাসওয়ার্ড মেলেনি';
 if(/already registered|already exists|user.*exists/i.test(m))return 'এই ইমেইলে আগেই হিসাব আছে';
 if(/password.*(least|short|weak)|weak password/i.test(m))return 'পাসওয়ার্ড আরো বড় ও শক্ত দিন';
 if(/invalid email|unable to validate email/i.test(m))return 'ঠিক ইমেইল লিখুন';
 if(/only admin/i.test(m))return 'শুধু অ্যাডমিন সব মুছতে পারবেন';
 if(/rate limit|too many/i.test(m))return 'অনেকবার চেষ্টা হয়েছে। একটু পরে আবার চেষ্টা করুন';
 if(/failed to fetch|network|load failed/i.test(m))return 'ইন্টারনেট সংযোগ পাওয়া যাচ্ছে না। সংযোগ দেখে আবার চেষ্টা করুন';
 return fallback||'সমস্যা হয়েছে। আবার চেষ্টা করুন'}
function toast(msg){$('#toast-root').innerHTML=`<div class="toast">${esc(msg)}</div>`;setTimeout(()=>$('#toast-root').innerHTML='',2600)}
function openSheet(html){$('#modal-root').innerHTML=`<div class="overlay" onclick="if(event.target===this)closeSheet()"><div class="sheet"><div class="grab"></div>${html}</div></div>`}
function closeSheet(){$('#modal-root').innerHTML=''}
function confirmBox(title,body,okLabel,onOk){
 openSheet(`<h3>${esc(title)}</h3><p style="color:#55655a;font-size:14.5px;line-height:1.7">${esc(body)}</p>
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
 return `<nav class="bottom">${item('home','home','হোম')}${item('members','users','সদস্য')}
 <a class="fab" href="#/collect">${icon('plus',26)}</a>${item('deposits','wallet','জমা')}${item('reports','chart','রিপোর্ট')}</nav>`}
function shell(active,inner){return `<div class="wrap">${inner}</div>${bottomNav(active)}`}
function download(name,content,type='text/csv;charset=utf-8'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+content],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
const csvCell=v=>`"${String(v??'').replace(/"/g,'""')}"`;
/* ---------- recycle bin ---------- */
const BIN_KINDS={member:'সদস্য',deposit:'জমা',entry:'আয়-ব্যয়',investment:'বিনিয়োগ',invTx:'লাভ/ক্ষতি',distribution:'লাভ বণ্টন',loan:'করযে হাসানা',repayment:'করয ফেরত',notice:'নোটিশ/সভা',head:'খাত'};
function toBin(kind,label,detail,data,extra={}){S.bin.unshift({id:uid(),kind,label,detail,deletedAt:today(),data,extra});save()}
function binDelete(kind,id){
 const lists={member:'members',deposit:'deposits',entry:'entries',investment:'investments',invTx:'invTx',distribution:'distributions',loan:'loans',notice:'notices'};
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
 list.splice(i,1);
 /* related records travel with the item so restore is complete */
 let extra={};
 if(kind==='member'){extra.deposits=S.deposits.filter(d=>d.memberId===id);S.deposits=S.deposits.filter(d=>d.memberId!==id);
  extra.profitLedger=S.profitLedger.filter(p=>p.memberId===id);S.profitLedger=S.profitLedger.filter(p=>p.memberId!==id);
  extra.loans=S.loans.filter(l=>l.memberId===id);S.loans=S.loans.filter(l=>l.memberId!==id)}
 if(kind==='investment'){extra.invTx=S.invTx.filter(t=>t.projectId===id);S.invTx=S.invTx.filter(t=>t.projectId!==id)}
 if(kind==='distribution'){extra.profitLedger=S.profitLedger.filter(p=>p.distId===id);S.profitLedger=S.profitLedger.filter(p=>p.distId!==id)}
 toBin(kind,label,detail,item,extra);save();toast('রিসাইকেল বিনে পাঠানো হয়েছে');render()}
function askBinDelete(kind,id,title){confirmBox('ডিলিট করবেন?',title+' রিসাইকেল বিনে যাবে। সেখান থেকে ফিরিয়ে আনা যাবে।','ডিলিট',()=>binDelete(kind,id))}
function restoreBin(binId){const i=S.bin.findIndex(b=>b.id===binId);if(i<0)return;const b=S.bin[i];
 const lists={member:'members',deposit:'deposits',entry:'entries',investment:'investments',invTx:'invTx',distribution:'distributions',loan:'loans',notice:'notices'};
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
const rowActions=(editFn,delFn)=>`<button class="iconbtn" onclick="${editFn}" aria-label="সম্পাদনা">${icon('edit',17)}</button><button class="iconbtn" onclick="${delFn}" aria-label="ডিলিট">${icon('trash',17)}</button>`;
/* ---------- lock ---------- */
let pinEntry='',pinStep=0,pinFirst='';
function viewLock(){
 const first=!set().pin;
 $('#app').innerHTML=`<div class="lock">
 <img src="icon-512.png" alt="">
 <h1>${esc(set().orgName)}</h1><div class="ar">${esc(set().arabicName)}</div>
 <p>${first?(pinStep===0?'প্রথমে অ্যাডমিন পিন সেট করুন (৪ সংখ্যা)':'আবার একই পিন দিন'):'পিন দিন'}</p>
 <div class="pin-dots">${[0,1,2,3].map(i=>`<i class="${pinEntry.length>i?'full':''}"></i>`).join('')}</div>
 <div class="pad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button onclick="pinPress('${n}')">${bn(n)}</button>`).join('')}
 ${ONLINE?'<button class="fn" onclick="logout()">লগআউট</button>':'<span></span>'}
 <button onclick="pinPress('0')">${bn(0)}</button>
 <button class="fn" onclick="pinPress('del')">মুছুন</button></div>
 <div id="pin-err" class="err"></div></div>`}
function pinPress(k){
 if(k==='del')pinEntry=pinEntry.slice(0,-1);else if(pinEntry.length<4)pinEntry+=k;
 if(pinEntry.length===4){
  if(!set().pin){
   if(pinStep===0){pinFirst=pinEntry;pinEntry='';pinStep=1;viewLock();return}
   if(pinEntry===pinFirst){S.settings.pin=pinEntry;save();pinEntry='';pinStep=0;sessionStorage.setItem('unlocked','1');toast('পিন সেট হয়েছে');render();return}
   pinEntry='';pinStep=0;viewLock();$('#pin-err').textContent='পিন মেলেনি, আবার দিন';return}
  if(pinEntry===set().pin){pinEntry='';sessionStorage.setItem('unlocked','1');render();return}
  pinEntry='';viewLock();$('#pin-err').textContent='ভুল পিন';return}
 viewLock()}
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
function dueRow(m){const d=memberDue(m);return `<div class="row">
 <div class="ava" style="${avaStyle(m.no)}">${bn(m.no)}</div>
 <div><div class="nm">${esc(m.name)}</div><div class="sm">সদস্য ${bn(m.no)}</div></div>
 <div class="amt">${taka(d.due)}<br><span class="badge due">বাকি</span></div></div>`}
function viewHome(){
 const ym=thisMonth(),target=totalShares()*+set().perShare,collected=collectedFor(ym);
 const pct=target?Math.min(100,Math.round(collected/target*100)):0;
 const dueMembers=activeMembers().filter(m=>memberDue(m).due>0).sort((a,b)=>memberDue(b).due-memberDue(a).due);
 const C=2*Math.PI*30;
 const bars=[];for(let i=5;i>=0;i--){const m=addMonths(ym,-i);bars.push({ym:m,amt:collectedFor(m)})}
 const maxBar=Math.max(target,...bars.map(b=>b.amt),1);
 const menu=[['entries','scale','আয়-ব্যয়'],['investments','trend','বিনিয়োগ'],['profit','wallet','লাভ বণ্টন'],['service','heart','জনসেবা'],
  ...(set().qardOn?[['qard','hand','করযে হাসানা']]:[]),['notices','bell','নোটিশ ও সভা'],['purpose','book','উদ্দেশ্য'],['bin','trash','রিসাইকেল বিন'],['settings','gear','সেটিংস']];
 $('#app').innerHTML=shell('home',`
 <div class="head"><img src="icon-192.png" alt="">
  <div><h1>${esc(set().orgName)}</h1><div class="sub">${monthLabel(ym)}</div></div>
  <a class="bell" href="#/notices">${icon('bell',21)}${dueMembers.length?`<span class="dot">${bn(dueMembers.length)}</span>`:''}</a></div>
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
  <a class="q1" href="#/collect">${icon('plus')}জমা</a>
  <a class="q2" href="#/members">${icon('users')}সদস্য</a>
  <a class="q3" href="#/due">${icon('clock')}বকেয়া</a>
  <a class="q4" href="#/deposits">${icon('receipt')}রসিদ</a></div>
 <div class="sect"><h3>এই মাসে বাকি</h3><a href="#/due">সব দেখুন →</a></div>
 <div class="card flush">${dueMembers.length?dueMembers.slice(0,5).map(dueRow).join(''):emptyState('কারো বাকি নেই, আলহামদুলিল্লাহ')}</div>
 <div class="sect"><h3>আরো</h3></div>
 <div class="menu-grid">${menu.map(([r,ic,l])=>`<a href="#/${r}">${icon(ic,23)}${l}</a>`).join('')}</div>
 ${installPromptEvent?`<div class="install-banner"><img src="icon-192.png" alt="">
 <div style="flex:1;font-size:14px;font-weight:600">ফোনে অ্যাপ হিসেবে বসান</div>
 <button class="btn sm gold" onclick="doInstall()">ইনস্টল</button></div>`:''}`);
 animateDashboard()}
/* ---------- members ---------- */
let memberQuery='',memberShow=50;
function viewMembers(){
 const q=memberQuery.trim();
 const list=S.members.filter(m=>!q||m.name.includes(q)||String(m.no)===q||String(m.mobile||'').includes(q))
  .sort((a,b)=>a.no-b.no);
 $('#app').innerHTML=shell('members',`
 ${pageHead('সদস্য',`<button class="btn sm" onclick="memberForm()">${icon('plus',16)} নতুন সদস্য</button>`)}
 <div class="searchbar">${icon('search',19)}<input placeholder="নাম, নম্বর বা মোবাইল খুঁজুন" value="${esc(memberQuery)}" oninput="memberQuery=this.value;memberShow=50;viewMembers();const i=document.querySelector('.searchbar input');i.focus();i.setSelectionRange(i.value.length,i.value.length)">${memberQuery?'<button class="clear" onclick="memberQuery=\'\';viewMembers()">×</button>':''}</div>
 <div class="card flush">${list.length?list.slice(0,memberShow).map(m=>{const d=memberDue(m);return `<a class="row member-row" href="#/member/${m.id}">
  <div class="ava" style="${avaStyle(m.no)}">${bn(m.no)}</div>
  <div style="flex:1;min-width:0"><div class="nm">${esc(m.name)}${m.status==='left'?' <span class="badge grey">ছেড়েছেন</span>':''}</div>
  <div class="sm">সদস্য ${bn(m.no)} · ${bn(m.shares)} শেয়ার</div></div>
  <div class="amt">${d.due?`<span style="color:var(--rose-ink)">${taka(d.due)}</span> <span class="badge due">বাকি</span>`:`<span class="badge ok">পরিশোধিত</span>`}</div>
</a>`}).join(''):emptyState('কোনো সদস্য নেই',`<button class="btn sm" onclick="memberForm()">${icon('plus',15)} নতুন সদস্য</button>`)}
 ${list.length>memberShow?`<div style="padding:12px 0"><button class="btn soft" onclick="memberShow+=50;viewMembers()">আরো দেখুন (${bn(list.length-memberShow)} বাকি)</button></div>`:''}</div>`)}
function memberForm(id){
 const m=id?memberById(id):{name:'',mobile:'',shares:1,joinDate:today(),nominee:'',address:'',status:'active'};
 openSheet(`<h3>${id?'সদস্য সম্পাদনা':'নতুন সদস্য'}</h3>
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
 const data={name,mobile:val('mf-mobile'),shares,joinDate:val('mf-join')||today(),nominee:val('mf-nominee'),address:val('mf-address')};
 if(id){const m=memberById(id);Object.assign(m,data);m.status=val('mf-status');if(m.status==='left'&&!m.leftDate)m.leftDate=today();if(m.status==='active')m.leftDate=''}
 else S.members.push({id:uid(),no:S.counters.member++,...data,status:'active'});
 save();closeSheet();toast('সেভ হয়েছে');render()}
function viewMember(id){
 const m=memberById(id);if(!m){location.hash='#/members';return}
 const d=memberDue(m),profit=sum(S.profitLedger.filter(p=>p.memberId===id),p=>+p.amount);
 const deps=[...memberDeposits(id)].sort((a,b)=>b.date.localeCompare(a.date)||b.receiptNo-a.receiptNo);
 $('#app').innerHTML=shell('members',`
 ${pageHead('সদস্য '+bn(m.no),rowActions(`memberForm('${id}')`,`askBinDelete('member','${id}','${esc(m.name)}')`))}
 <div class="card"><div class="row" style="padding-top:2px"><div class="ava" style="${avaStyle(m.no)};width:52px;height:52px;font-size:18px">${bn(m.no)}</div>
 <div><div class="nm" style="font-size:18px">${esc(m.name)}</div>
 <div class="sm">${bn(m.shares)} শেয়ার · মাসে ${taka(d.per)} · যোগদান ${dateLabel(m.joinDate)}</div>
 ${m.mobile?`<div class="sm">মোবাইল ${bn(m.mobile)}</div>`:''}${m.nominee?`<div class="sm">নমিনি: ${esc(m.nominee)}</div>`:''}${m.address?`<div class="sm">${esc(m.address)}</div>`:''}</div>
 ${m.mobile&&d.due?`<a class="iconbtn wa" style="margin-left:auto" target="_blank" href="${waLink(m.mobile,dueReminder(m))}">${icon('msg',18)}</a>`:''}</div>
 <div class="stat3"><div class="stat"><div class="v">${money(d.paid)}</div><div class="l">মোট জমা</div></div>
 <div class="stat"><div class="v" style="color:${d.due?'var(--rose-ink)':'var(--green)'}">${money(d.due)}</div><div class="l">বকেয়া${d.monthsBehind?' ('+bn(d.monthsBehind)+' মাস)':''}</div></div>
 <div class="stat"><div class="v">${money(profit)}</div><div class="l">লাভ পেয়েছেন</div></div></div>
 ${d.advance?`<div class="sumrow"><span>অগ্রিম জমা</span><b>${taka(d.advance)}</b></div>`:''}
 <div class="btnrow"><a class="btn" href="#/collect/${id}">${icon('plus',17)} জমা নিন</a>
 <button class="btn soft" onclick="printPage()">${icon('print',17)} বিবরণী ছাপুন</button></div></div>
 <div class="sect"><h3>পাসবুক</h3></div>
 <div class="card flush">${deps.length?deps.slice(0,100).map(x=>`<div class="row">
  <a href="#/receipt/${x.id}" style="flex:1;min-width:0"><div class="nm">${taka(x.amount)}</div>
  <div class="sm ellipsis">রসিদ ${bn(x.receiptNo)} · ${METHODS[x.method]}</div></a>
  <div class="amt"><div class="sm nowrap">${dateLabel(x.date)}</div></div>
  ${rowActions(`depositForm('${x.id}')`,`askBinDelete('deposit','${x.id}','রসিদ ${bn(x.receiptNo)}')`)}</div>`).join(''):emptyState('কোনো জমা নেই')}</div>`)}
function printPage(){window.print()}
/* ---------- deposits ---------- */
function viewCollect(memberId){
 const members=activeMembers().sort((a,b)=>a.no-b.no);
 const sel=memberId&&memberById(memberId)?memberId:(members[0]?.id||'');
 const d=sel?memberDue(memberById(sel)):null;
 $('#app').innerHTML=shell('deposits',`
 ${pageHead('জমা নিন')}
 <div class="card">
 ${members.length?`
 ${field('সদস্য',`<select id="cf-member" onchange="location.hash='#/collect/'+this.value">${members.map(m=>`<option value="${m.id}" ${m.id===sel?'selected':''}>${bn(m.no)} · ${esc(m.name)} (${bn(m.shares)} শেয়ার)</option>`).join('')}</select>`)}
 <div class="sumrow"><span>বকেয়া</span><b style="color:${d.due?'var(--rose-ink)':'var(--green)'}">${taka(d.due)}</b></div>
 ${d.advance?`<div class="sumrow"><span>অগ্রিম আছে</span><b>${taka(d.advance)}</b></div>`:''}
 ${field('কোন মাসের জমা',monthSelect('cf-month',thisMonth()))}
 <div class="set-2col"><div>${field('পরিমাণ (টাকা) *',inp('cf-amount',bn(d.due||d.per),'inputmode="numeric" class="amt-input" oninput="this.value=bn(this.value.replace(/[^0-9০-৯]/g,\'\'))"'))}</div>
 <div>${field('তারিখ',dateField('cf-date',today()))}</div></div>
 <div class="amt-chips">${d.due?`<button type="button" class="chip" onclick="document.getElementById('cf-amount').value=bn(${d.due})">বকেয়া ${taka(d.due)}</button>`:''}<button type="button" class="chip" onclick="document.getElementById('cf-amount').value=bn(${d.per})">মাসিক ${taka(d.per)}</button></div>
 <div class="set-2col"><div>${field('মাধ্যম',methodSelect('cf-method'))}</div>
 <div>${field('লেনদেন নম্বর (ঐচ্ছিক)',inp('cf-txid'))}</div></div>
 ${field('নোট (ঐচ্ছিক)',inp('cf-note'))}
 <div id="cf-err" class="err"></div>
 <div class="btnrow"><button class="btn" onclick="saveDeposit()">জমা সেভ করুন</button></div>`
 :emptyState('আগে সদস্য যোগ করুন')+`<div class="btnrow"><a class="btn" href="#/members">সদস্য যোগ করুন</a></div>`}
 </div>`)}
function saveDeposit(){
 const memberId=val('cf-member'),amount=num('cf-amount');
 if(!memberId||amount<=0){$('#cf-err').textContent='সদস্য ও পরিমাণ ঠিক দিন';return}
 const dep={id:uid(),receiptNo:S.counters.receipt++,memberId,forMonth:val('cf-month'),amount,
  date:val('cf-date')||today(),method:val('cf-method'),txid:val('cf-txid'),note:val('cf-note')};
 S.deposits.push(dep);save();toast('জমা হয়েছে');location.hash='#/receipt/'+dep.id}
let depMonth='',depMethod='',depQuery='',depShow=50;
function viewDeposits(){
 let list=[...S.deposits].sort((a,b)=>b.date.localeCompare(a.date)||b.receiptNo-a.receiptNo);
 if(depMonth)list=list.filter(d=>d.forMonth===depMonth);
 if(depMethod)list=list.filter(d=>d.method===depMethod);
 if(depQuery.trim())list=list.filter(d=>{const m=memberById(d.memberId);return (m&&m.name.includes(depQuery.trim()))||String(d.receiptNo)===depQuery.trim()});
 $('#app').innerHTML=shell('deposits',`
 ${pageHead('জমা ও রসিদ',`<a class="btn sm" href="#/collect">${icon('plus',16)} জমা নিন</a>`)}
 <div class="searchbar">${icon('search',19)}<input placeholder="নাম বা রসিদ নম্বর খুঁজুন" value="${esc(depQuery)}" oninput="depQuery=this.value;depShow=50;viewDeposits();const i=document.querySelector('.searchbar input');i.focus();i.setSelectionRange(i.value.length,i.value.length)">${depQuery?'<button class="clear" onclick="depQuery=\'\';viewDeposits()">×</button>':''}</div>
 <div class="filters">${monthFilter(depMonth,"depMonth=this.value;depShow=50;viewDeposits()",true)}
 <select onchange="depMethod=this.value;depShow=50;viewDeposits()"><option value="">সব মাধ্যম</option>${Object.entries(METHODS).map(([k,v])=>`<option value="${k}" ${k===depMethod?'selected':''}>${v}</option>`).join('')}</select>
 <button class="iconbtn" style="width:46px;height:46px;border-radius:14px" onclick="exportDepositsCsv()" aria-label="CSV">${icon('download',19)}</button></div>
 <div class="card flush">${list.length?list.slice(0,depShow).map(x=>{const m=memberById(x.memberId);return `<div class="row">
  <div class="ava" style="${m?avaStyle(m.no):''}">${m?bn(m.no):'?'}</div>
  <a href="#/receipt/${x.id}" style="flex:1;min-width:0"><div class="nm">${m?esc(m.name):'সদস্য'}</div>
  <div class="sm ellipsis">রসিদ ${bn(x.receiptNo)} · ${MSHORT[+x.forMonth.slice(5)-1]} ${bn(x.forMonth.slice(0,4))} · ${METHODS[x.method]}</div></a>
  <div class="amt">${taka(x.amount)}<div class="sm nowrap">${dateLabel(x.date)}</div></div>
  ${rowActions(`depositForm('${x.id}')`,`askBinDelete('deposit','${x.id}','রসিদ ${bn(x.receiptNo)}')`)}</div>`}).join(''):emptyState('কোনো জমা নেই',`<a class="btn sm" href="#/collect">${icon('plus',15)} জমা নিন</a>`)}
 ${list.length>depShow?`<div style="padding:12px 0"><button class="btn soft" onclick="depShow+=50;viewDeposits()">আরো দেখুন (${bn(list.length-depShow)} বাকি)</button></div>`:''}</div>`)}
function exportDepositsCsv(){
 const rows=[['রসিদ','সদস্য','মাস','তারিখ','পরিমাণ','মাধ্যম','লেনদেন নম্বর']];
 S.deposits.forEach(d=>{const m=memberById(d.memberId);rows.push([d.receiptNo,m?m.name:'',d.forMonth,d.date,d.amount,METHODS[d.method],d.txid||''])});
 download('joma.csv',rows.map(r=>r.map(csvCell).join(',')).join('\n'));toast('CSV ডাউনলোড হয়েছে')}
function depositForm(id){
 const x=S.deposits.find(d=>d.id===id);if(!x)return;const m=memberById(x.memberId);
 openSheet(`<h3>জমা সম্পাদনা</h3><div style="color:var(--muted);font-size:13px">রসিদ ${bn(x.receiptNo)} · ${m?esc(m.name):''}</div>
 ${field('কোন মাসের জমা',monthSelect('df-month',x.forMonth))}
 <div class="set-2col"><div>${field('পরিমাণ (টাকা) *',inp('df-amount',bn(x.amount),'inputmode="numeric" class="amt-input" oninput="this.value=bn(this.value.replace(/[^0-9০-৯]/g,\'\'))"'))}</div>
 <div>${field('তারিখ',dateField('df-date',x.date))}</div></div>
 <div class="set-2col"><div>${field('মাধ্যম',methodSelect('df-method',x.method))}</div>
 <div>${field('লেনদেন নম্বর (ঐচ্ছিক)',inp('df-txid',x.txid))}</div></div>
 ${field('নোট (ঐচ্ছিক)',inp('df-note',x.note))}
 <div id="df-err" class="err"></div>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="updateDeposit('${id}')">সেভ করুন</button></div>
 <div class="btnrow"><button class="btn danger" onclick="closeSheet();askBinDelete('deposit','${id}','রসিদ ${bn(x.receiptNo)}')">${icon('trash',16)} ডিলিট</button></div>`)}
function updateDeposit(id){const x=S.deposits.find(d=>d.id===id);const amount=num('df-amount');
 if(amount<=0){$('#df-err').textContent='পরিমাণ ঠিক দিন';return}
 Object.assign(x,{forMonth:val('df-month'),amount,date:val('df-date')||x.date,method:val('df-method'),txid:val('df-txid'),note:val('df-note')});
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
 <div class="sumrow"><span>মাধ্যম</span><b>${METHODS[x.method]}${x.txid?' · '+esc(x.txid):''}</b></div>
 ${x.note?`<div class="sumrow"><span>নোট</span><b>${esc(x.note)}</b></div>`:''}
 ${set().cashierName?`<div class="sumrow"><span>ক্যাশিয়ার</span><b>${esc(set().cashierName)}</b></div>`:''}
 </div>
 <div class="btnrow no-print"><button class="btn soft" onclick="printPage()">${icon('print',17)} ছাপুন</button>
 ${m&&m.mobile?`<a class="btn" target="_blank" href="${waLink(m.mobile,waText)}">${icon('msg',17)} WhatsApp</a>`:''}</div>`)}
/* ---------- due ---------- */
function viewDue(){
 const list=activeMembers().map(m=>({m,d:memberDue(m)})).filter(x=>x.d.due>0).sort((a,b)=>b.d.monthsBehind-a.d.monthsBehind||b.d.due-a.d.due);
 $('#app').innerHTML=shell('home',`
 ${pageHead('বকেয়া')}
 <div class="bento" style="grid-template-columns:1fr 1fr">
 <div class="tile rose"><div class="lab">মোট বকেয়া</div><div class="big">${money(totalDue())}</div></div>
 <div class="tile peach"><div class="lab">বকেয়া সদস্য</div><div class="big">${bn(list.length)} জন</div></div></div>
 <div class="card flush">${list.length?list.map(({m,d})=>`<div class="row wrap2">
  <div class="ava" style="${avaStyle(m.no)}">${bn(m.no)}</div>
  <div style="flex:1;min-width:0"><div class="nm">${esc(m.name)}</div>
  <div class="sm">${bn(d.monthsBehind)} মাস বাকি: ${d.dueMonths.map(x=>monthLabel(x.ym)).join(', ')}${set().lateFeeOn&&set().lateFee?' · বিলম্ব ফি '+taka(d.monthsBehind*+set().lateFee):''}</div></div>
  <div class="actions due-actions"><span class="due-amt">${taka(d.due)}</span>
  ${m.mobile?`<a class="iconbtn wa" target="_blank" href="${waLink(m.mobile,dueReminder(m))}" aria-label="WhatsApp">${icon('msg',17)}</a>`:''}
  <a class="btn sm" href="#/collect/${m.id}">জমা নিন</a></div></div>`).join(''):emptyState('কারো বকেয়া নেই, আলহামদুলিল্লাহ')}</div>`)}
/* ---------- income / expense / service entries ---------- */
let entryMonth=thisMonth();
function entryList(type){return S.entries.filter(e=>e.type===type&&(!entryMonth||e.date.slice(0,7)===entryMonth))
 .sort((a,b)=>b.date.localeCompare(a.date))}
function entryRows(type){
 const list=entryList(type);
 return list.length?list.slice(0,100).map(e=>`<div class="row">
 <div style="flex:1;min-width:0"><div class="nm">${esc(e.head)}</div>
 <div class="sm">${dateLabel(e.date)} · ${METHODS[e.method]}${e.note?' · '+esc(e.note):''}</div></div>
 <div class="amt" style="color:${type==='income'||type==='service-income'?'var(--green)':'var(--rose-ink)'}">${type==='income'||type==='service-income'?'+':'−'}${money(e.amount)}</div>
 ${rowActions(`entryForm('${type}','${e.id}')`,`askBinDelete('entry','${e.id}','${esc(e.head)}')`)}</div>`).join(''):emptyState('কোনো এন্ট্রি নেই')}
function viewEntries(){
 const inc=sum(entryList('income'),e=>+e.amount),exp=sum(entryList('expense'),e=>+e.amount);
 $('#app').innerHTML=shell('home',`
 ${pageHead('আয়-ব্যয়')}
 <div class="filters" style="margin:0 0 4px">${monthFilter(entryMonth,"entryMonth=this.value;viewEntries()",true)}</div>
 <div class="stat3"><div class="stat"><div class="v" style="color:var(--green)">${money(inc)}</div><div class="l">আয়</div></div>
 <div class="stat"><div class="v" style="color:var(--rose-ink)">${money(exp)}</div><div class="l">ব্যয়</div></div>
 <div class="stat"><div class="v">${money(inc-exp)}</div><div class="l">বাকি</div></div></div>
 <div class="sect"><h3>আয়</h3><button class="btn sm" onclick="entryForm('income')">${icon('plus',15)} আয় যোগ</button></div>
 <div class="card flush">${entryRows('income')}</div>
 <div class="sect"><h3>ব্যয়</h3><button class="btn sm" onclick="entryForm('expense')">${icon('plus',15)} ব্যয় যোগ</button></div>
 <div class="card flush">${entryRows('expense')}</div>
 <div class="sect"><h3>খাত</h3></div>
 <div class="card">${headManager('income','আয়ের খাত')}${headManager('expense','ব্যয়ের খাত')}</div>`)}
function headManager(type,label){
 return `<div style="margin-bottom:14px"><div style="font-weight:700;font-size:14px;margin-bottom:8px">${label}</div>
 <div style="display:flex;flex-wrap:wrap;gap:7px">${S.heads[type].map(h=>`<span class="chip" style="display:inline-flex;gap:6px;align-items:center">${esc(h)}<button onclick="confirmBox('খাত ডিলিট?','${esc(h)} রিসাইকেল বিনে যাবে।','ডিলিট',()=>deleteHead('${type}','${esc(h)}'))" aria-label="ডিলিট" style="color:var(--rose-ink);font-weight:800">×</button></span>`).join('')}</div>
 <div style="display:flex;gap:8px;margin-top:10px"><input id="head-${type}" placeholder="নতুন খাতের নাম">
 <button class="btn sm" style="flex:none" onclick="addHead('${type}')">যোগ করুন</button></div></div>`}
function addHead(type){const v=val('head-'+type);if(!v){toast('খাতের নাম দিন');return}
 if(!S.heads[type].includes(v))S.heads[type].push(v);save();toast('খাত যোগ হয়েছে');render()}
function entryForm(type,id){
 const e=id?S.entries.find(x=>x.id===id):{head:S.heads[type][0]||'',date:today(),amount:'',method:'cash',note:''};
 const titles={income:'আয়',expense:'ব্যয়',service:'জনসেবা ব্যয়','service-income':'জনসেবা আয়'};
 openSheet(`<h3>${titles[type]} ${id?'সম্পাদনা':'যোগ করুন'}</h3>
 ${field('খাত',`<select id="ef-head">${S.heads[type==='service-income'?'service':type].map(h=>`<option ${h===e.head?'selected':''}>${esc(h)}</option>`).join('')}</select>`)}
 ${field('পরিমাণ (টাকা) *',inp('ef-amount',e.amount,'inputmode="numeric" type="number" min="1"'))}
 ${field('তারিখ',dateField('ef-date',e.date))}
 ${field('মাধ্যম',methodSelect('ef-method',e.method))}
 ${field('নোট (ঐচ্ছিক)',inp('ef-note',e.note))}
 <div id="ef-err" class="err"></div>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="saveEntry('${type}','${id||''}')">সেভ করুন</button></div>
 ${id?`<div class="btnrow"><button class="btn danger" onclick="closeSheet();askBinDelete('entry','${id}','${esc(e.head)}')">${icon('trash',16)} ডিলিট</button></div>`:''}`)}
function saveEntry(type,id){const amount=num('ef-amount');
 if(amount<=0){$('#ef-err').textContent='পরিমাণ ঠিক দিন';return}
 const data={type,head:val('ef-head'),amount,date:val('ef-date')||today(),method:val('ef-method'),note:val('ef-note')};
 if(id)Object.assign(S.entries.find(x=>x.id===id),data);else S.entries.push({id:uid(),...data});
 save();closeSheet();toast('সেভ হয়েছে');render()}
/* ---------- investments ---------- */
function viewInvestments(){
 $('#app').innerHTML=shell('home',`
 ${pageHead('বিনিয়োগ',`<button class="btn sm" onclick="investmentForm()">${icon('plus',16)} নতুন বিনিয়োগ</button>`)}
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
  ${rowActions(`investmentForm('${i.id}')`,`askBinDelete('investment','${i.id}','${esc(i.name)}')`)}</div>`}).join(''):emptyState('কোনো বিনিয়োগ নেই',`<button class="btn sm" onclick="investmentForm()">${icon('plus',15)} নতুন বিনিয়োগ</button>`)}</div>`)}
function investmentForm(id){
 const i=id?S.investments.find(x=>x.id===id):{name:'',date:today(),amount:'',method:'cash',note:''};
 openSheet(`<h3>${id?'বিনিয়োগ সম্পাদনা':'নতুন বিনিয়োগ'}</h3>
 ${field('প্রকল্পের নাম *',inp('if-name',i.name))}
 ${field('পরিমাণ (টাকা) *',inp('if-amount',i.amount,'inputmode="numeric" type="number" min="1"'))}
 ${field('তারিখ',dateField('if-date',i.date))}
 ${field('মাধ্যম',methodSelect('if-method',i.method||'cash'))}
 ${field('নোট (ঐচ্ছিক)',inp('if-note',i.note))}
 <div id="if-err" class="err"></div>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="saveInvestment('${id||''}')">সেভ করুন</button></div>
 ${id?`<div class="btnrow"><button class="btn danger" onclick="closeSheet();askBinDelete('investment','${id}','${esc(i.name)}')">${icon('trash',16)} ডিলিট</button></div>`:''}`)}
function saveInvestment(id){const name=val('if-name'),amount=num('if-amount');
 if(!name||amount<=0){$('#if-err').textContent='নাম ও পরিমাণ ঠিক দিন';return}
 const data={name,amount,date:val('if-date')||today(),method:val('if-method'),note:val('if-note')};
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
 <div class="btnrow">
 <button class="btn" onclick="invTxForm('${id}','profit')">লাভ যোগ</button>
 <button class="btn soft" onclick="invTxForm('${id}','loss')">ক্ষতি</button>
 <button class="btn gold" onclick="invTxForm('${id}','return')">মূলধন ফেরত</button></div>
 ${!i.closed?`<div class="btnrow"><button class="btn soft" onclick="closeInvestment('${id}')">প্রকল্প বন্ধ করুন</button></div>`
 :`<div class="btnrow"><button class="btn soft" onclick="reopenInvestment('${id}')">আবার চালু করুন</button></div>`}
 <div class="sect"><h3>লেনদেন</h3></div>
 <div class="card flush">${txs.length?txs.map(t=>`<div class="row">
 <div style="flex:1"><div class="nm">${t.type==='profit'?'লাভ':t.type==='loss'?'ক্ষতি':'মূলধন ফেরত'}</div>
 <div class="sm">${dateLabel(t.date)} · ${METHODS[t.method||'cash']}${t.note?' · '+esc(t.note):''}</div></div>
 <div class="amt" style="color:${t.type==='loss'?'var(--rose-ink)':'var(--green)'}">${t.type==='loss'?'−':'+'}${money(t.amount)}</div>
 ${rowActions(`invTxForm('${id}','${t.type}','${t.id}')`,`askBinDelete('invTx','${t.id}','লেনদেন')`)}</div>`).join(''):emptyState('কোনো লেনদেন নেই')}</div>`)}
function closeInvestment(id){confirmBox('প্রকল্প বন্ধ করবেন?','মূলধন ফেরতের এন্ট্রি আলাদা করে দিন।','বন্ধ করুন',()=>{S.investments.find(x=>x.id===id).closed=true;save();toast('প্রকল্প বন্ধ হয়েছে');render()})}
function reopenInvestment(id){S.investments.find(x=>x.id===id).closed=false;save();render()}
function invTxForm(projectId,type,txId){
 const t=txId?S.invTx.find(x=>x.id===txId):{amount:'',date:today(),method:'cash',note:''};
 const titles={profit:'লাভ',loss:'ক্ষতি',return:'মূলধন ফেরত'};
 openSheet(`<h3>${titles[type]} ${txId?'সম্পাদনা':'যোগ করুন'}</h3>
 ${field('পরিমাণ (টাকা) *',inp('tf-amount',t.amount,'inputmode="numeric" type="number" min="1"'))}
 ${field('তারিখ',dateField('tf-date',t.date))}
 ${field('মাধ্যম',methodSelect('tf-method',t.method||'cash'))}
 ${field('নোট (ঐচ্ছিক)',inp('tf-note',t.note))}
 <div id="tf-err" class="err"></div>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="saveInvTx('${projectId}','${type}','${txId||''}')">সেভ করুন</button></div>
 ${txId?`<div class="btnrow"><button class="btn danger" onclick="closeSheet();askBinDelete('invTx','${txId}','লেনদেন')">${icon('trash',16)} ডিলিট</button></div>`:''}`)}
function saveInvTx(projectId,type,txId){const amount=num('tf-amount');
 if(amount<=0){$('#tf-err').textContent='পরিমাণ ঠিক দিন';return}
 const data={projectId,type,amount,date:val('tf-date')||today(),method:val('tf-method'),note:val('tf-note')};
 if(txId)Object.assign(S.invTx.find(x=>x.id===txId),data);else S.invTx.push({id:uid(),...data});
 save();closeSheet();toast('সেভ হয়েছে');render()}
/* ---------- profit distribution ---------- */
function viewProfit(){
 $('#app').innerHTML=shell('home',`
 ${pageHead('লাভ বণ্টন')}
 <div class="card">
 ${field('বণ্টনযোগ্য লাভ (টাকা) *',inp('pf-total','','inputmode="numeric" type="number" min="1" oninput="profitPreview()"'))}
 ${field('তারিখ',dateField('pf-date',today()))}
 <div class="sumrow"><span>জনসেবা তহবিলে (${bn(set().publicPct)}%)</span><b id="pf-public">০ টাকা</b></div>
 <div class="sumrow"><span>সদস্যদের মধ্যে বণ্টন</span><b id="pf-members">০ টাকা</b></div>
 <div class="sumrow"><span>শেয়ারপ্রতি</span><b id="pf-pershare">০ টাকা</b></div>
 <div id="pf-table"></div>
 <div id="pf-err" class="err"></div>
 <div class="btnrow"><button class="btn" onclick="confirmDistribution()">বণ্টন নিশ্চিত করুন</button></div></div>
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
 save();toast('লাভ বণ্টন হয়েছে');render()}
function distributionForm(id){
 const d=S.distributions.find(x=>x.id===id);if(!d)return;
 openSheet(`<h3>বণ্টন সম্পাদনা</h3>
 ${field('বণ্টনযোগ্য লাভ (টাকা) *',inp('df2-total',d.total,'inputmode="numeric" type="number" min="1"'))}
 ${field('তারিখ',dateField('df2-date',d.date))}
 <p style="color:var(--muted);font-size:13px;margin-top:10px">সেভ করলে জনসেবার অংশ ও সদস্যদের লাভ আবার হিসাব হবে।</p>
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
 <div class="btnrow"><button class="btn" onclick="entryForm('service')">${icon('plus',16)} সেবা ব্যয়</button>
 <button class="btn soft" onclick="entryForm('service-income')">অন্য আয়</button></div>
 <div class="sect"><h3>সেবা ব্যয়</h3></div>
 <div class="card flush">${entryRowsAll('service')}</div>
 <div class="sect"><h3>অন্য আয়</h3></div>
 <div class="card flush">${entryRowsAll('service-income')}</div>
 <div class="sect"><h3>খাত</h3></div>
 <div class="card">${headManager('service','জনসেবার খাত')}</div>`)}
function entryRowsAll(type){
 const list=S.entries.filter(e=>e.type===type).sort((a,b)=>b.date.localeCompare(a.date));
 return list.length?list.slice(0,100).map(e=>`<div class="row">
 <div style="flex:1;min-width:0"><div class="nm">${esc(e.head)}</div>
 <div class="sm">${dateLabel(e.date)} · ${METHODS[e.method]}${e.note?' · '+esc(e.note):''}</div></div>
 <div class="amt" style="color:${type==='service-income'?'var(--green)':'var(--rose-ink)'}">${type==='service-income'?'+':'−'}${money(e.amount)}</div>
 ${rowActions(`entryForm('${type}','${e.id}')`,`askBinDelete('entry','${e.id}','${esc(e.head)}')`)}</div>`).join(''):emptyState('কোনো এন্ট্রি নেই')}
/* ---------- qard hasan ---------- */
function viewQard(){
 const out=sum(S.loans,l=>loanOutstanding(l));
 $('#app').innerHTML=shell('home',`
 ${pageHead('করযে হাসানা',`<button class="btn sm" onclick="loanForm()">${icon('plus',16)} করয দিন</button>`)}
 <div class="bento" style="grid-template-columns:1fr 1fr">
 <div class="tile peach"><div class="lab">বাকি আছে</div><div class="big">${money(out)}</div></div>
 <div class="tile rose"><div class="lab">বাকি করয</div><div class="big">${bn(S.loans.filter(l=>loanOutstanding(l)>0).length)}টি</div></div></div>
 <p style="color:var(--muted);font-size:13px;margin-top:12px">সুদমুক্ত করয। যত নেওয়া হয়েছে ততই ফেরত।</p>
 <div class="card flush">${S.loans.length?[...S.loans].sort((a,b)=>b.date.localeCompare(a.date)).map(l=>{
  const m=memberById(l.memberId),o=loanOutstanding(l);
  return `<div class="row"><div class="ava" style="${m?avaStyle(m.no):''}">${m?bn(m.no):'?'}</div>
  <a href="#/loan/${l.id}" style="flex:1;min-width:0"><div class="nm">${m?esc(m.name):'সদস্য'}</div>
  <div class="sm">${dateLabel(l.date)} · নেওয়া ${taka(l.amount)}</div></a>
  <div class="amt">${o?taka(o)+'<br><span class="badge due">বাকি</span>':'<span class="badge ok">শোধ</span>'}</div>
  ${rowActions(`loanForm('${l.id}')`,`askBinDelete('loan','${l.id}','করয')`)}</div>`}).join(''):emptyState('কোনো করয নেই',`<button class="btn sm" onclick="loanForm()">${icon('plus',15)} করয দিন</button>`)}</div>`)}
function loanForm(id){
 const l=id?S.loans.find(x=>x.id===id):{memberId:'',amount:'',date:today(),method:'cash',note:''};
 openSheet(`<h3>${id?'করয সম্পাদনা':'করয দিন'}</h3>
 ${field('সদস্য',`<select id="lf-member">${activeMembers().map(m=>`<option value="${m.id}" ${m.id===l.memberId?'selected':''}>${bn(m.no)} · ${esc(m.name)}</option>`).join('')}</select>`)}
 ${field('পরিমাণ (টাকা) *',inp('lf-amount',l.amount,'inputmode="numeric" type="number" min="1"'))}
 ${field('তারিখ',dateField('lf-date',l.date))}
 ${field('মাধ্যম',methodSelect('lf-method',l.method||'cash'))}
 ${field('নোট (ঐচ্ছিক)',inp('lf-note',l.note))}
 <div id="lf-err" class="err"></div>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="saveLoan('${id||''}')">সেভ করুন</button></div>
 ${id?`<div class="btnrow"><button class="btn danger" onclick="closeSheet();askBinDelete('loan','${id}','করয')">${icon('trash',16)} ডিলিট</button></div>`:''}`)}
function saveLoan(id){const amount=num('lf-amount');
 if(amount<=0||!val('lf-member')){$('#lf-err').textContent='সদস্য ও পরিমাণ ঠিক দিন';return}
 const data={memberId:val('lf-member'),amount,date:val('lf-date')||today(),method:val('lf-method'),note:val('lf-note')};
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
 ${o?`<div class="btnrow"><button class="btn" onclick="repaymentForm('${id}')">ফেরত নিন</button></div>`:''}</div>
 <div class="sect"><h3>ফেরতের হিসাব</h3></div>
 <div class="card flush">${l.repayments.length?[...l.repayments].sort((a,b)=>b.date.localeCompare(a.date)).map(r=>`<div class="row">
 <div style="flex:1"><div class="nm">${taka(r.amount)}</div><div class="sm">${dateLabel(r.date)} · ${METHODS[r.method||'cash']}</div></div>
 ${rowActions(`repaymentForm('${id}','${r.id}')`,`confirmBox('ডিলিট করবেন?','ফেরতের এন্ট্রি রিসাইকেল বিনে যাবে।','ডিলিট',()=>deleteRepayment('${id}','${r.id}'))`)}</div>`).join(''):emptyState('এখনো ফেরত আসেনি')}</div>`)}
function repaymentForm(loanId,repId){
 const l=S.loans.find(x=>x.id===loanId);
 const r=repId?l.repayments.find(x=>x.id===repId):{amount:loanOutstanding(l),date:today(),method:'cash'};
 openSheet(`<h3>করয ফেরত ${repId?'সম্পাদনা':'নিন'}</h3>
 ${field('পরিমাণ (টাকা) *',inp('rf-amount',r.amount,'inputmode="numeric" type="number" min="1"'))}
 ${field('তারিখ',dateField('rf-date',r.date))}
 ${field('মাধ্যম',methodSelect('rf-method',r.method||'cash'))}
 <div id="rf-err" class="err"></div>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="saveRepayment('${loanId}','${repId||''}')">সেভ করুন</button></div>
 ${repId?`<div class="btnrow"><button class="btn danger" onclick="closeSheet();confirmBox('ডিলিট করবেন?','ফেরতের এন্ট্রি রিসাইকেল বিনে যাবে।','ডিলিট',()=>deleteRepayment('${loanId}','${repId}'))">${icon('trash',16)} ডিলিট</button></div>`:''}`)}
function saveRepayment(loanId,repId){const amount=num('rf-amount');
 if(amount<=0){$('#rf-err').textContent='পরিমাণ ঠিক দিন';return}
 const l=S.loans.find(x=>x.id===loanId);
 const data={amount,date:val('rf-date')||today(),method:val('rf-method')};
 if(repId)Object.assign(l.repayments.find(x=>x.id===repId),data);else l.repayments.push({id:uid(),...data});
 save();closeSheet();toast('সেভ হয়েছে');render()}
/* ---------- notices & meetings ---------- */
function viewNotices(){
 const dueMembers=activeMembers().filter(m=>memberDue(m).due>0);
 $('#app').innerHTML=shell('home',`
 ${pageHead('নোটিশ ও সভা',`<button class="btn sm" onclick="noticeForm()">${icon('plus',16)} নতুন</button>`)}
 ${dueMembers.length?`<div class="card"><div class="nm" style="margin-bottom:6px">বকেয়া মনে করানো</div>
 ${dueMembers.map(m=>`<div class="row"><div class="ava" style="${avaStyle(m.no)}">${bn(m.no)}</div>
 <div style="flex:1"><div class="nm">${esc(m.name)}</div><div class="sm">বকেয়া ${taka(memberDue(m).due)}</div></div>
 ${m.mobile?`<a class="iconbtn wa" target="_blank" href="${waLink(m.mobile,dueReminder(m))}">${icon('msg',17)}</a>`:''}</div>`).join('')}</div>`:''}
 <div class="card flush">${S.notices.length?[...S.notices].sort((a,b)=>b.date.localeCompare(a.date)).map(n=>`<div class="row" style="align-items:flex-start">
 <div class="ava" style="${n.type==='meeting'?'background:#e2ecfd;color:#2b5cb8':'background:#fdf0d7;color:#9a7422'}">${icon(n.type==='meeting'?'users':'bell',19)}</div>
 <div style="flex:1;min-width:0"><div class="nm">${esc(n.title)} <span class="badge ${n.type==='meeting'?'warn':'ok'}">${n.type==='meeting'?'সভা':'নোটিশ'}</span></div>
 <div class="sm">${dateLabel(n.date)}</div>
 ${n.body?`<div style="font-size:14px;line-height:1.7;margin-top:4px;white-space:pre-wrap">${esc(n.body)}</div>`:''}</div>
 ${rowActions(`noticeForm('${n.id}')`,`askBinDelete('notice','${n.id}','${esc(n.title)}')`)}</div>`).join(''):emptyState('কোনো নোটিশ নেই',`<button class="btn sm" onclick="noticeForm()">${icon('plus',15)} নতুন নোটিশ</button>`)}</div>`)}
function noticeForm(id){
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
 if(id)Object.assign(S.notices.find(x=>x.id===id),data);else S.notices.push({id:uid(),...data});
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
 ${pageHead('রিপোর্ট',`<button class="iconbtn no-print" onclick="printPage()" aria-label="ছাপুন">${icon('print',18)}</button>`)}
 <div class="chips no-print">${tabs.map(([k,l])=>`<button class="chip ${reportTab===k?'on':''}" onclick="reportTab='${k}';viewReports()">${l}</button>`).join('')}</div>
 ${body}`)}
function exportMembersCsv(){
 const rows=[['নম্বর','নাম','মোবাইল','শেয়ার','মোট জমা','বকেয়া','লাভ']];
 S.members.forEach(m=>{const d=memberDue(m);rows.push([m.no,m.name,m.mobile||'',m.shares,d.paid,d.due,sum(S.profitLedger.filter(p=>p.memberId===m.id),p=>+p.amount)])});
 download('sodosso.csv',rows.map(r=>r.map(csvCell).join(',')).join('\n'));toast('CSV ডাউনলোড হয়েছে')}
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
 if(!isAdmin()){$('#app').innerHTML=shell('home',pageHead('সেটিংস')+'<div class="card">'+emptyState('সেটিংস শুধু অ্যাডমিনের জন্য')+'</div>');return}
 const s=set();
 const sec=(key,ic,cls,title,body,extra='')=>{const open=openSettingsSection===key;return `<section class="card set-card set-acc ${open?'open':''} ${extra}" data-set-section="${key}">
  <button type="button" class="set-head set-acc-head" aria-expanded="${open}" aria-controls="set-body-${key}" onclick="toggleSettingsSection(this)"><span class="set-ic ${cls}">${icon(ic,20)}</span><h3>${title}</h3><span class="set-chev" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></button>
  <div class="set-acc-body" id="set-body-${key}" aria-hidden="${!open}" ${open?'':'inert'}><div class="set-acc-inner">${body}</div></div></section>`};
 const accDot={bkash:'#e2136e',nagad:'#f6921e',bank:'#2b5cb8'};
 $('#app').innerHTML=shell('home',`
 ${pageHead('সেটিংস')}
 <div class="set-wrap" oninput="markSettingsDirty(event)" onchange="markSettingsDirty(event)">
 <div class="set-hero"><div class="set-hero-row"><img src="icon-192.png" alt="">
  <div class="set-hero-t"><div class="nm">${esc(s.orgName)}</div>
  <div class="ar">${esc(s.arabicName)}</div></div>
  <span class="set-role">${icon('user',14)} অ্যাডমিন</span></div>
  <button class="set-logout" onclick="confirmLogout()">${icon('back',17)} সাধারণ লগ আউট</button>
</div>
 ${sec('org','book','c-green','প্রতিষ্ঠান',`
  ${field('নাম',inp('st-org',s.orgName))}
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
  <div class="set-sub">ক্যাশিয়ার <span class="opt">ঐচ্ছিক</span></div>
  ${field('নাম',inp('st-cashier',s.cashierName))}
  ${field('মোবাইল',inp('st-cashiernum',s.cashierNumber,'inputmode="tel"'))}
  ${['bkash','nagad','bank'].map(k=>`<div class="set-sub"><i class="acc-dot" style="background:${accDot[k]}"></i>${METHODS[k]} <span class="opt">ঐচ্ছিক</span></div>
  ${field('হিসাবের নাম',inp('st-acc-'+k+'-name',s.accounts[k].name))}
  ${field('নম্বর',inp('st-acc-'+k+'-number',s.accounts[k].number))}`).join('')}`)}
 ${sec('users','users','c-blue','ব্যবহারকারী',`
  <div id="users-box"><div class="sm" style="padding:8px 0">লোড হচ্ছে…</div></div>
  <div class="btnrow"><button class="btn soft" onclick="createUserForm()">${icon('plus',16)} নতুন ব্যবহারকারী</button></div>`)}
 ${sec('other','gear','c-amber','অন্যান্য',`
  <div class="switch"><span>করযে হাসানা</span><button class="tgl ${s.qardOn?'on':''}" onclick="toggleSetting('qardOn')"></button></div>
  <div class="switch"><span>ডিভাইসে পিন লক</span><button class="tgl ${s.pinOn?'on':''}" onclick="toggleSetting('pinOn')"></button></div>
  <div class="btnrow"><button class="btn soft" onclick="changePinForm()">${icon('lock',16)} ${s.pin?'পিন বদলান':'পিন সেট করুন'}</button></div>`)}
 ${sec('data','download','c-green','তথ্য',`
  <div class="btnrow" style="margin-top:2px"><button class="btn soft" onclick="exportBackup()">${icon('download',16)} ব্যাকআপ ডাউনলোড</button>
  <label class="btn soft" style="margin:0;cursor:pointer">${icon('share',16)} ব্যাকআপ ফিরিয়ে আনুন<input type="file" accept=".json,application/json" style="display:none" onchange="importBackup(this)"></label></div>
  <div class="btnrow">${S.demo?`<button class="btn danger" onclick="clearDemo()">ডেমো তথ্য মুছুন</button>`
  :`<button class="btn soft" onclick="loadDemo()">ডেমো তথ্য লোড করুন</button>`}
  <a class="btn soft" href="#/bin">${icon('trash',16)} রিসাইকেল বিন (${bn(S.bin.length)})</a></div>`)}
 <section class="card set-card set-acc danger-card ${openSettingsSection==='danger'?'open':''}" data-set-section="danger">
  <button type="button" class="set-head set-acc-head" aria-expanded="${openSettingsSection==='danger'}" aria-controls="set-body-danger" onclick="toggleSettingsSection(this)"><span class="set-ic c-rose">${icon('trash',20)}</span><h3>বিপদজনক</h3><span class="set-chev" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></button>
  <div class="set-acc-body" id="set-body-danger" aria-hidden="${openSettingsSection!=='danger'}" ${openSettingsSection==='danger'?'':'inert'}><div class="set-acc-inner">
  <div class="danger-opt"><div class="danger-t"><b>শুধু তথ্য মুছুন</b>
   <span>সদস্য, জমা, হিসাব—সব তথ্য মুছে যাবে। মালিকের লগইন হিসাব ঠিক থাকবে।</span></div>
   <button class="btn danger" onclick="clearAllData()">শুধু তথ্য মুছুন</button></div>
  <div class="danger-opt"><div class="danger-t"><b>সব তথ্য ও মালিকের হিসাব মুছে লগ আউট</b>
   <span>সব তথ্যের সঙ্গে মালিকের লগইন হিসাবও মুছে যাবে। তারপর অন্য ইমেইল দিয়ে নতুন করে হিসাব তৈরি করা যাবে।</span></div>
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
 s.orgName=val('st-org')||s.orgName;s.arabicName=val('st-arabic');s.purpose=val('st-purpose');
 s.perShare=Math.max(1,num('st-pershare')||s.perShare);
 s.windowStart=Math.min(28,Math.max(1,num('st-wstart')||15));
 s.windowEnd=Math.min(28,Math.max(s.windowStart,num('st-wend')||18));
 s.publicPct=Math.min(100,Math.max(0,num('st-publicpct')));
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
 if(ONLINE&&!isAdmin()){toast('শুধু অ্যাডমিন সব তথ্য মুছতে পারবেন');return}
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
  lastSnapshot=ONLINE?snapshot():null;fundSummary=null;
  wiping=false;closeSheet();toast('সব তথ্য মোছা হয়েছে');location.hash='#/home';render();
 }catch(e){wiping=false;closeSheet();
  toast('মোছা যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন');
  if(ONLINE)loadRemote().then(ok=>{if(ok)render()})}}
function confirmLogout(){
 openSheet(`<h3>সাধারণ লগ আউট করবেন?</h3>
 <p style="color:#55655a;font-size:14.5px;line-height:1.75">হিসাব ও সব তথ্য ঠিক থাকবে। পরে একই ইমেইল-পাসওয়ার্ড দিয়ে আবার লগইন করা যাবে।</p>
 <div class="btnrow"><button class="btn soft" onclick="closeSheet()">বাতিল</button>
 <button class="btn" onclick="closeSheet();logout()">লগ আউট</button></div>`)}
/* সব তথ্য + মালিকের হিসাব মুছে লগ আউট (শুধু অ্যাডমিন) */
function wipeAllForm(){
 if(!isAdmin()){toast('শুধু অ্যাডমিন পারবেন');return}
 openSheet(`<h3>সব তথ্য ও মালিকের হিসাব মুছবেন?</h3>
 <p style="color:#55655a;font-size:14.5px;line-height:1.75">সদস্য, জমা, হিসাব, সেটিংস—<b>সব তথ্য</b> এবং <b>মালিকের লগইন হিসাবসহ সবার হিসাব</b> সম্পূর্ণ মুছে যাবে। আর ফিরিয়ে আনা যাবে না।</p>
 <p style="color:#55655a;font-size:14.5px;line-height:1.75;margin-top:8px">মোছার পর লগ আউট হয়ে যাবেন। তখন <b>অন্য ইমেইল দিয়ে নতুন করে হিসাব</b> তৈরি করা যাবে, আর প্রথম হিসাবটাই হবে অ্যাডমিন।</p>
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
 clearTimeout(syncTimer);pendingSync=false;lastSnapshot=null;fundSummary=null;
 S=defaultState();session=null;profile=null;
 localStorage.removeItem(KEY);localStorage.removeItem('ukhuwah-session');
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
   S.deposits.push({id:uid(),receiptNo:S.counters.receipt++,memberId:m.id,forMonth:ym,
    amount:m.shares*set().perShare,date:ym+'-16',method:i%3===0?'bkash':'cash',txid:'',note:''})})}
 S.entries.push({id:uid(),type:'expense',head:'ছাপা ও কাগজ',amount:450,date:addMonths(thisMonth(),-1)+'-20',method:'cash',note:'রসিদ বই'});
 const inv={id:uid(),name:'কাপড়ের ব্যবসায় বিনিয়োগ',date:addMonths(thisMonth(),-3)+'-10',amount:30000,method:'cash',note:'ডেমো',closed:false};
 S.investments.push(inv);
 S.invTx.push({id:uid(),projectId:inv.id,type:'profit',amount:3600,date:addMonths(thisMonth(),-1)+'-25',method:'cash',note:'ডেমো লাভ'});
 S.notices.push({id:uid(),type:'notice',title:'মাসিক জমার সময়',date:today(),body:'প্রতি মাসের '+bn(set().windowStart)+'–'+bn(set().windowEnd)+' তারিখের মধ্যে জমা দিন।'});
 S.demo=true;save();toast('ডেমো তথ্য লোড হয়েছে');location.hash='#/home';render()}
function clearDemo(){confirmBox('ডেমো তথ্য মুছবেন?','ডেমো সদস্য ও হিসাব সব মুছে যাবে।','মুছুন',()=>{
 const pin=set().pin,settings={...set()};S=defaultState();S.settings={...settings,pin};save(true);
 toast('ডেমো তথ্য মোছা হয়েছে');location.hash='#/home';render()})}
/* ---------- online: Supabase auth + sync ---------- */
const CFG=window.UKHUWAH_CONFIG||{};
const ONLINE=!!(CFG.supabaseUrl&&CFG.supabaseAnonKey);
let session=null,profile=null,fundSummary=null,syncTimer=null,syncing=false,pendingSync=false,lastSnapshot=null,wiping=false;
try{session=JSON.parse(localStorage.getItem('ukhuwah-session'))}catch(e){}
const isAdmin=()=>!ONLINE||profile?.role==='admin';
const isMemberRole=()=>ONLINE&&profile?.role==='member';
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
function logout(){session=null;profile=null;localStorage.removeItem('ukhuwah-session');
 sessionStorage.removeItem('unlocked');location.hash='#/home';render()}
async function loadProfile(){
 const r=await api('/rest/v1/profiles?id=eq.'+session.user.id+'&select=*');
 const rows=r.ok?await r.json():[];
 profile=rows[0]||null;
 if(!profile){ /* trigger normally creates it; fallback insert */
  await api('/rest/v1/profiles',{method:'POST',headers:{Prefer:'resolution=merge-duplicates'},
   body:JSON.stringify({id:session.user.id,email:session.user.email,name:'',role:'member'})});
  const r2=await api('/rest/v1/profiles?id=eq.'+session.user.id+'&select=*');
  profile=(r2.ok?await r2.json():[])[0]||{role:'member',email:session.user.email}}}
const COLS={members:'members',deposits:'deposits',entries:'transactions',investments:'investments',
 invTx:'investment_transactions',distributions:'profit_distributions',profitLedger:'profit_entries',
 loans:'qard_loans',notices:'notices',bin:'recycle_bin'};
function snapshot(){const snap={};
 for(const k of Object.keys(COLS)){snap[k]={};S[k].forEach(r=>snap[k][r.id]=JSON.stringify(r))}
 snap.heads=JSON.stringify(S.heads);
 const {pin,pinOn,...rest}=set();snap.settings=JSON.stringify({settings:rest,counters:S.counters,demo:S.demo});
 return snap}
async function loadRemote(){
 if(!ONLINE||!session)return false;
 try{
  const localPin=set().pin,localPinOn=set().pinOn;
  const fresh=defaultState();
  for(const [k,table] of Object.entries(COLS)){
   const r=await api('/rest/v1/'+table+'?select=data');
   if(!r.ok)throw new Error(table);
   fresh[k]=(await r.json()).map(row=>row.data)}
  const rh=await api('/rest/v1/heads?select=data');
  if(rh.ok)(await rh.json()).forEach(row=>{if(row.data?.type)fresh.heads[row.data.type]=row.data.heads||[]});
  const rs=await api('/rest/v1/settings?key=eq.app&select=value');
  if(rs.ok){const rows=await rs.json();
   if(rows[0]?.value){fresh.settings={...fresh.settings,...rows[0].value.settings};
    fresh.counters={...fresh.counters,...rows[0].value.counters};fresh.demo=!!rows[0].value.demo}}
  fresh.settings.pin=localPin;fresh.settings.pinOn=localPinOn;
  S=fresh;localStorage.setItem(KEY,JSON.stringify(S));
  lastSnapshot=snapshot();
  if(isMemberRole()){const rf=await api('/rest/v1/rpc/fund_summary',{method:'POST',body:'{}'});
   if(rf.ok)fundSummary=await rf.json()}
  setSyncStatus(navigator.onLine?'online':'offline');return true;
 }catch(e){setSyncStatus('offline');return false}}
function scheduleSync(){if(wiping||!ONLINE||!session||isMemberRole())return;pendingSync=true;setSyncStatus('syncing');
 clearTimeout(syncTimer);syncTimer=setTimeout(pushSync,600)}
async function pushSync(){
 if(wiping||syncing||!pendingSync)return;syncing=true;pendingSync=false;
 try{
  const snap=snapshot(),prev=lastSnapshot||{};
  for(const [k,table] of Object.entries(COLS)){
   if(wiping){syncing=false;return}
   const changed=S[k].filter(r=>!prev[k]||prev[k][r.id]!==JSON.stringify(r));
   if(changed.length){
    const rows=changed.map(r=>({id:r.id,member_id:r.memberId||null,data:r,
     deleted_at:k==='bin'?new Date().toISOString():null}));
    const res=await api('/rest/v1/'+table+'?on_conflict=id',{method:'POST',
     headers:{Prefer:'resolution=merge-duplicates'},body:JSON.stringify(rows)});
    if(!res.ok)throw new Error(table)}
   const removed=Object.keys(prev[k]||{}).filter(id=>!snap[k][id]);
   for(let i=0;i<removed.length;i+=100){
    const chunk=removed.slice(i,i+100);
    const res=await api('/rest/v1/'+table+'?id=in.('+chunk.map(encodeURIComponent).join(',')+')',{method:'DELETE'});
    if(!res.ok)throw new Error(table)}}
  if(wiping){syncing=false;return}
  if(prev.heads!==snap.heads){
   const rows=Object.entries(S.heads).map(([type,heads])=>({id:type,data:{type,heads}}));
   const res=await api('/rest/v1/heads?on_conflict=id',{method:'POST',
    headers:{Prefer:'resolution=merge-duplicates'},body:JSON.stringify(rows)});
   if(!res.ok)throw new Error('heads')}
  if(prev.settings!==snap.settings){
   const {pin,pinOn,...rest}=set();
   const res=await api('/rest/v1/settings?on_conflict=key',{method:'POST',
    headers:{Prefer:'resolution=merge-duplicates'},
    body:JSON.stringify({key:'app',value:{settings:rest,counters:S.counters,demo:S.demo}})});
   if(!res.ok)throw new Error('settings')}
  lastSnapshot=snap;setSyncStatus(navigator.onLine?'online':'offline');
 }catch(e){pendingSync=true;setSyncStatus('offline')}
 syncing=false;if(pendingSync&&navigator.onLine)scheduleSync()}
function setSyncStatus(st){
 let el=document.getElementById('sync-pill');
 if(!el){el=document.createElement('button');el.id='sync-pill';el.className='no-print';
  el.style.cssText='position:fixed;bottom:104px;right:16px;z-index:70;transition:all .3s ease;font-size:11px;font-weight:700;padding:5px 12px;border-radius:99px;box-shadow:0 4px 12px rgba(0,0,0,.15)';
  el.title='আবার লোড করুন';el.onclick=async()=>{await loadRemote();render()};document.body.appendChild(el)}
 const map={online:['অনলাইন','#dff2e9','var(--green)'],offline:['অফলাইন — সংরক্ষিত তথ্য','#fde3e7','var(--rose-ink)'],syncing:['সিঙ্ক হচ্ছে…','#fdf0d7','#9a7422']};
 const[label,bg,fg]=map[st]||map.online;el.textContent=label;el.style.background=bg;el.style.color=fg;
 el.style.display=ONLINE&&session?'block':'none'}
window.addEventListener('online',()=>{setSyncStatus('online');if(pendingSync)scheduleSync();else loadRemote().then(()=>render())});
window.addEventListener('offline',()=>setSyncStatus('offline'));
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ONLINE&&session&&!$('#modal-root').innerHTML)loadRemote().then(ok=>{if(ok)render()})});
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
   <div class="auth-tag"><span>সঞ্চয়</span><i></i><span>বিনিয়োগ</span><i></i><span>জনসেবা</span></div>
  </div>
  <form class="auth-card" onsubmit="event.preventDefault();${mode==='forgot'?'doForgot()':'doReset()'}">
   <h2>${mode==='forgot'?'পাসওয়ার্ড ভুলে গেছেন?':'নতুন পাসওয়ার্ড বসান'}</h2>
   ${mode==='forgot'
     ?`<p class="auth-note">হিসাব খোলার সময় যে ইমেইল দিয়েছিলেন, সেটা লিখুন। ওই ইমেইলে নতুন পাসওয়ার্ড বসানোর লিংক যাবে।</p>`
       +af('ইমেইল','mail',inp('au-email','','type="email" autocomplete="email" placeholder="name@example.com"'))
     :af('নতুন পাসওয়ার্ড','lock',inp('au-pass','','type="password" autocomplete="new-password" placeholder="••••••••"'))
       +af('আবার নতুন পাসওয়ার্ড','lock',inp('au-pass2','','type="password" autocomplete="new-password" placeholder="••••••••"'))}
   <div id="au-err" class="auth-err"></div>
   <button type="submit" id="au-btn" class="auth-main">${mode==='forgot'?'লিংক পাঠান':'পাসওয়ার্ড বসান'}</button>
   <button type="button" class="auth-alt" onclick="recoveryTokens=null;viewLogin('login')">লগইনে ফিরে যান</button>
  </form>
  </div>`;return}
 $('#app').innerHTML=`<div class="auth">
 <div class="auth-head">
  <div class="auth-logo"><img src="icon-512.png" alt=""></div>
  <h1>${esc(set().orgName)}</h1>
  <div class="auth-ar">${esc(set().arabicName)}</div>
  <div class="auth-tag"><span>সঞ্চয়</span><i></i><span>বিনিয়োগ</span><i></i><span>জনসেবা</span></div>
 </div>
 <form class="auth-card" onsubmit="event.preventDefault();doAuth('${mode}')">
  <h2>${mode==='signup'?'নতুন হিসাব খুলুন':'লগইন করুন'}</h2>
  ${mode==='signup'?af('নাম','user',inp('au-name','','autocomplete="name" placeholder="আপনার নাম"')):''}
  ${af('ইমেইল','mail',inp('au-email','','type="email" autocomplete="email" placeholder="name@example.com"'))}
  ${af('পাসওয়ার্ড','lock',inp('au-pass','','type="password" autocomplete="'+(mode==='signup'?'new-password':'current-password')+'" placeholder="••••••••"'))}
  ${mode==='login'?'<button type="button" class="auth-forgot" onclick="viewLogin(\'forgot\')">পাসওয়ার্ড ভুলে গেছেন?</button>':''}
  <div id="au-err" class="auth-err"></div>
  <button type="submit" id="au-btn" class="auth-main">${mode==='signup'?'হিসাব খুলুন':'লগইন'}</button>
  <div class="auth-or"><span>অথবা</span></div>
  <button type="button" class="auth-alt" onclick="viewLogin('${mode==='signup'?'login':'signup'}')">${mode==='signup'?'আগে থেকে হিসাব আছে? লগইন':'নতুন হিসাব খুলুন'}</button>
  <a class="auth-purpose" href="#/purpose-public">${icon('book',17)}আমাদের উদ্দেশ্য</a>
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
   const d=await authRequest('/auth/v1/signup',{email,password,data:{name:val('au-name')}});
   if(!d.access_token){done();$('#au-err').style.color='var(--green)';
    $('#au-err').textContent='ইমেইলে নিশ্চিতকরণ লিংক গেছে। নিশ্চিত করে লগইন করুন।';return}
   setSession(d);
  }else setSession(await authRequest('/auth/v1/token?grant_type=password',{email,password}));
  await loadProfile();await loadRemote();sessionStorage.setItem('unlocked','1');
  toast('লগইন হয়েছে');location.hash='#/home';render();
 }catch(e){done();$('#au-err').textContent='লগইন হয়নি। '+friendlyError(e,'আবার চেষ্টা করুন')}}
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
 const roleLabel={admin:'অ্যাডমিন',cashier:'ক্যাশিয়ার',member:'সদস্য'};
 box.innerHTML=users.map((u,i)=>{const displayName=u.name||u.email;
  return `<div class="user-row">
  <div class="user-main"><span class="ava user-ava" style="${avaStyle(i+1)}">${esc([...displayName.trim()][0]||'স')}</span>
   <div class="user-text"><div class="user-name" title="${esc(displayName)}">${esc(displayName)}</div>
   <div class="user-email" title="${esc(u.email)}">${esc(u.email)}</div></div>
   <span class="badge ${u.role==='admin'?'ok':u.role==='cashier'?'warn':'grey'} user-role">${roleLabel[u.role]||esc(u.role)}</span></div>
  <div class="user-selects">
   <select aria-label="রোল" onchange="updateUserRole('${u.id}',this.value)">
   ${Object.entries(roleLabel).map(([k,v])=>`<option value="${k}" ${u.role===k?'selected':''}>${v}</option>`).join('')}</select>
   <select aria-label="সদস্য" onchange="updateUserMember('${u.id}',this.value)">
   <option value="">সদস্য নয়</option>
   ${S.members.map(m=>`<option value="${m.id}" ${u.member_id===m.id?'selected':''}>${bn(m.no)} · ${esc(m.name)}</option>`).join('')}</select>
  </div></div>`}).join('')||emptyState('কোনো ব্যবহারকারী নেই')}
async function updateUserRole(id,role){
 const r=await api('/rest/v1/profiles?id=eq.'+id,{method:'PATCH',body:JSON.stringify({role})});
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
 ${field('রোল',`<select id="cu-role"><option value="member">সদস্য</option><option value="cashier">ক্যাশিয়ার</option><option value="admin">অ্যাডমিন</option></select>`)}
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
   body:JSON.stringify({id:newId,email,name,role,member_id:memberId})});
  if(!r.ok)throw new Error('প্রোফাইল সেভ হয়নি');
  openSheet(`<h3>হিসাব তৈরি হয়েছে</h3>
  <p style="color:#55655a;font-size:14.5px;line-height:1.8">এই তথ্য তাকে পাঠিয়ে দিন। পাসওয়ার্ড আর দেখানো হবে না।</p>
  <div class="card" style="margin-top:12px">
  <div class="sumrow"><span>ইমেইল</span><b>${esc(email)}</b></div>
  <div class="sumrow"><span>পাসওয়ার্ড</span><b>${esc(password)}</b></div></div>
  <div class="btnrow"><button class="btn" onclick="closeSheet();loadUsers()">ঠিক আছে</button></div>`);
 }catch(e){$('#cu-err').textContent=friendlyError(e,'হিসাব তৈরি হয়নি। আবার চেষ্টা করুন')}}
/* ---------- member home (member role) ---------- */
function viewMemberHome(){
 const m=memberById(profile?.member_id);
 const notices=[...S.notices].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);
 let inner=`<div class="head"><img src="icon-192.png" alt="">
 <div><h1>${esc(set().orgName)}</h1><div class="sub">${monthLabel(thisMonth())}</div></div>
 <button class="bell" onclick="logout()" aria-label="লগআউট">${icon('lock',19)}</button></div>`;
 if(fundSummary)inner+=`<div class="bento" style="grid-template-columns:1fr 1fr">
 <div class="tile fund" style="grid-row:auto"><div class="lab">মোট ফান্ড</div><div class="big">${money(fundSummary.fund||0)} <small>টাকা</small></div></div>
 <div class="tile peach"><div class="lab">এই মাসে আদায়</div><div class="big">${money(fundSummary.collected||0)}</div></div></div>`;
 if(m){const d=memberDue(m),profit=sum(S.profitLedger.filter(p=>p.memberId===m.id),p=>+p.amount);
  const deps=[...memberDeposits(m.id)].sort((a,b)=>b.date.localeCompare(a.date));
  inner+=`<div class="sect"><h3>আমার হিসাব — ${esc(m.name)}</h3></div>
  <div class="stat3"><div class="stat"><div class="v">${money(d.paid)}</div><div class="l">মোট জমা</div></div>
  <div class="stat"><div class="v" style="color:${d.due?'var(--rose-ink)':'var(--green)'}">${money(d.due)}</div><div class="l">বকেয়া</div></div>
  <div class="stat"><div class="v">${money(profit)}</div><div class="l">লাভ পেয়েছি</div></div></div>
  <div class="sect"><h3>আমার রসিদ</h3></div>
  <div class="card flush">${deps.length?deps.map(x=>`<div class="row"><div style="flex:1">
   <div class="nm">${taka(x.amount)}</div><div class="sm">রসিদ ${bn(x.receiptNo)} · ${monthLabel(x.forMonth)}</div></div>
   <div class="amt"><div class="sm">${dateLabel(x.date)}</div></div></div>`).join(''):emptyState('কোনো জমা নেই')}</div>`;
 }else inner+=`<div class="card">${emptyState('আপনার হিসাব এখনো সদস্যের সঙ্গে যুক্ত হয়নি। অ্যাডমিনকে বলুন।')}</div>`;
 inner+=`<div class="sect"><h3>নোটিশ ও সভা</h3></div>
 <div class="card flush">${notices.length?notices.map(n=>`<div class="row" style="align-items:flex-start">
 <div style="flex:1"><div class="nm">${esc(n.title)}</div><div class="sm">${dateLabel(n.date)}</div>
 ${n.body?`<div style="font-size:14px;line-height:1.7;white-space:pre-wrap">${esc(n.body)}</div>`:''}</div></div>`).join(''):emptyState('কোনো নোটিশ নেই')}</div>
 <div class="btnrow"><a class="btn soft" href="#/purpose">আমাদের উদ্দেশ্য</a></div>`;
 $('#app').innerHTML=`<div class="wrap" style="padding-bottom:40px">${inner}</div>`}
/* ---------- router ---------- */
function render(){
 if(recoveryTokens){viewLogin('reset');return}
 closeSheet();window.scrollTo(0,0);
 const hash=location.hash.replace(/^#\//,'')||'home';
 const[route,param]=hash.split('/');
 if(route!=='settings'){openSettingsSection=null;settingsDirty=false}
 if(ONLINE&&!session){
  if(route==='purpose-public'){viewPurposePublic();return}
  viewLogin();return}
 if(set().pinOn&&set().pin&&sessionStorage.getItem('unlocked')!=='1'){viewLock();return}
 if(isMemberRole()){
  if(route==='purpose'){viewPurpose();return}
  viewMemberHome();return}
 const routes={home:viewHome,members:viewMembers,member:()=>viewMember(param),
  collect:()=>viewCollect(param),deposits:viewDeposits,receipt:()=>viewReceipt(param),due:viewDue,
  entries:viewEntries,investments:viewInvestments,investment:()=>viewInvestment(param),
  profit:viewProfit,service:viewService,qard:viewQard,loan:()=>viewLoan(param),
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
 <div class="sumrow"><span>জমার সময়</span><b>প্রতি মাসের ${bn(s.windowStart)}–${bn(s.windowEnd)} তারিখ</b></div>
 <div class="sumrow"><span>লাভ থেকে জনসেবা</span><b>${bn(s.publicPct)}%</b></div></div>
 <div class="btnrow"><a class="btn" href="#/home">লগইন করুন</a></div></div>`}
window.addEventListener('hashchange',render);
let installPromptEvent=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPromptEvent=e;
 if((location.hash||'#/home').includes('home'))render()});
async function doInstall(){if(!installPromptEvent)return;installPromptEvent.prompt();
 await installPromptEvent.userChoice;installPromptEvent=null;render()}
function animateDashboard(){
 const arc=document.getElementById('ring-arc');
 if(arc)requestAnimationFrame(()=>{arc.style.strokeDashoffset=arc.dataset.off});
 const el=document.getElementById('fund-amt');if(!el)return;
 const target=+el.dataset.val;if(!target||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const t0=performance.now(),dur=750;
 const step=t=>{const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);
  el.textContent=money(target*e);if(k<1)requestAnimationFrame(step)};
 el.textContent=money(0);requestAnimationFrame(step)}
(async function init(){
 const hp=new URLSearchParams(location.hash.replace(/^#/,''));
 if(hp.get('type')==='recovery'&&hp.get('access_token')){
  recoveryTokens={access_token:hp.get('access_token'),refresh_token:hp.get('refresh_token')};
  history.replaceState(null,'',location.pathname+location.search+'#/home');
  viewLogin('reset');
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
  return}
 if(ONLINE&&session){
  $('#app').innerHTML='<div class="wrap"><div class="skel" style="height:64px;margin-bottom:12px"></div><div class="skel" style="height:190px;margin-bottom:12px"></div><div class="skel" style="height:130px"></div></div>';
  await loadProfile().catch(()=>{});await loadRemote()}
 render();
 if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
