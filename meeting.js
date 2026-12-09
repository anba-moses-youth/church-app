/* اجتماع الأنبا موسى · منصة الاجتماع — طبقة إضافية فوق تطبيق الكنيسة.
   لا تحذف ولا تعدّل أي شاشة موجودة: بتضيف تاب جديد وتشتغل جنب القديم. */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var L=function(k,d){try{var v=JSON.parse(localStorage.getItem('chc_'+k));return v===null||v===undefined?d:v}catch(e){return d}};
var S=function(k,v){localStorage.setItem('chc_'+k,JSON.stringify(v))};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var AR=function(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})};
var uid=function(){return Math.random().toString(36).slice(2,9)};
var M={sub:null,x:null,y:null};   // حالة شاشات الاجتماع
var BUILD='v4 · ٩ ديسمبر ١٠:٤٠ م';

/* ---------- التواريخ ---------- */
var DAYN=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
var MON=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function iso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function dparse(s){var p=String(s).split('-');return new Date(+p[0],+p[1]-1,+p[2])}
function dfmt(s){if(!s)return '';var d=dparse(s);return DAYN[d.getDay()]+' '+AR(d.getDate())+' '+MON[d.getMonth()]}
function daysBetween(a,b){return Math.round((dparse(b)-dparse(a))/864e5)}
function nextFriday(){var n=new Date();n.setHours(0,0,0,0);var d=(5-n.getDay()+7)%7;if(d===0&&new Date().getHours()>=21)d=7;n.setDate(n.getDate()+d);return iso(n)}
function today(){return iso(new Date())}

/* ---------- عدّاد ٤٣ Loading ---------- */
var LOAD_START='2026-11-25', LOAD_END='2027-01-07';
function loadInfo(){
  var t=today(),tot=daysBetween(LOAD_START,LOAD_END),done=daysBetween(LOAD_START,t);
  if(done<0)done=0; if(done>tot)done=tot;
  return {tot:tot,done:done,left:Math.max(0,tot-done),pct:Math.round(done/tot*100)};
}

/* ---------- محطات ٤٣ Loading ---------- */
var ST0=[
 {id:'s1',w:1,date:'2026-12-04',ic:'✈️',n:'وضع طيران',v:'فَادْخُلْ إِلَى مِخْدَعِكَ وَأَغْلِقْ بَابَكَ',vr:'مت ٦:٦',g:'',sm:'',q:[],gm:[],f:[]},
 {id:'s2',w:2,date:'2026-12-11',ic:'📶',n:'إشارة قوية',v:'لِيَكُنْ لِي كَقَوْلِكَ',vr:'لو ١:٣٨',g:'أبونا فلتاؤس',sm:'',q:[],gm:[],f:[]},
 {id:'s3',w:3,date:'2026-12-18',ic:'📡',n:'بث مباشر',v:'',vr:'',g:'',sm:'',q:[],gm:[],f:[]},
 {id:'s4',w:4,date:'2026-12-25',ic:'🔄',n:'إعادة ضبط المصنع',v:'',vr:'',g:'أبونا إيساك روؤف',sm:'',q:[],gm:[],f:[]},
 {id:'s5',w:5,date:'2027-01-01',ic:'🎁',n:'تم التحديث',v:'',vr:'',g:'',sm:'',q:[],gm:[],f:[]}
];
function stations(){
  var a=L('st43',ST0);
  a.forEach(function(x){if(x.g==='أبونا فيلمون نجدي')x.g='أبونا فلتاؤس'});
  return a;
}
function stById(id){return stations().filter(function(x){return x.id===id})[0]}
function curStation(){var t=today(),a=stations().slice().sort(function(x,y){return x.date<y.date?-1:1});return a.filter(function(x){return x.date>=t})[0]||a[a.length-1]}

/* ---------- خطة الجمعة ---------- */
function planTpl(){
  return {tpl:true,note:'قالب مبدئي: عدّل الفقرات والمسؤولين والتوقيت على مزاج الاجتماع.',items:[
    {id:uid(),t:'6:00',n:'استقبال وتسجيل الحضور',w:'',m:10,f:[]},
    {id:uid(),t:'6:10',n:'صلاة افتتاحية',w:'',m:5,f:[]},
    {id:uid(),t:'6:15',n:'ترانيم الجمعة',w:'',m:10,f:[]},
    {id:uid(),t:'6:25',n:'فقرة الألعاب والتحدي',w:'',m:10,f:[]},
    {id:uid(),t:'6:35',n:'شخصية مجهولة',w:'',m:5,f:[]},
    {id:uid(),t:'6:40',n:'العظة',w:'',m:20,f:[]},
    {id:uid(),t:'7:00',n:'أسئلة ومناقشة',w:'',m:10,f:[]},
    {id:uid(),t:'7:10',n:'حفظ الآية والمسابقة',w:'',m:10,f:[]},
    {id:uid(),t:'7:20',n:'إعلانات وختام',w:'',m:10,f:[]}
  ]}
}
var SEEDP={
 '2026-12-11':[
  {t:'6:00',n:'ترانيم',w:'شكيم',m:20},
  {t:'6:20',n:'صلاة وتمجيد',w:'شكيم',m:20},
  {t:'6:40',n:'فقرة طقسية «ثيؤطوكس»',w:'أبرام ناصف',m:10},
  {t:'6:50',n:'تحفيظ ثيؤطوكسية الجمعة',w:'شكيم عاطف',m:10},
  {t:'7:00',n:'دراسة رسالة فيلبي',w:'بيشوي مهاود',m:10},
  {t:'7:10',n:'لعبة / تحدي',w:'حنا سمير',m:10},
  {t:'7:20',n:'العظة «إشارة قوية»',w:'أبونا فلتاؤس',m:30}
 ]
};
function plans(){return L('plans',{})}
function planFor(d){
  var p=plans(),s=SEEDP[d];
  if(s&&(!p[d]||p[d].tpl)){
    p[d]={tpl:false,items:s.map(function(x){return {id:uid(),t:x.t,n:x.n,w:x.w,m:x.m,f:[]}})};
    S('plans',p);return p[d];
  }
  if(!p[d]){p[d]=planTpl();S('plans',p)}
  return p[d];
}
function savePlan(d,o){var p=plans();p[d]=o;S('plans',p)}
function myName(){return L('me','')}
function myNameBtn(){
  var n=myName();
  return '<div class="item row"><div class="ico">🧑‍🏫</div><span class="f"><small>اسمك في الخدمة</small><b>'+(n?esc(n):'<span style="color:#8b7650">اكتب اسمك عشان تشوف فقرتك</span>')+'</b></span><button class="btn s" onclick="MTG.setMe()">'+(n?'تغيير':'أضف اسمك')+'</button></div>';
}

/* ---------- المجموعات ---------- */
var GRP0=['ثانوي عام ١','ثانوي عام ٢','ثانوي عام ٣','ثانوي فني ١','ثانوي فني ٢','ثانوي فني ٣','كليات ١','كليات ٢','كليات ٣','كليات ٤','خريجين كليات','خريجين فني'];
function groups(){
  var g=L('grp',null);
  if(!g||!g.length){g=GRP0.map(function(n,i){return {id:'g'+(i+1),n:n,sv:'',bonus:0}});S('grp',g)}
  return g;
}
function kids(){return L('kids',[])}
function saveKids(k){S('kids',k)}
function grpKids(gid){return kids().filter(function(k){return k.grp===gid})}
function grpPts(g){var s=g.bonus||0;grpKids(g.id).forEach(function(k){s+=(+k.pts||0)});return s}
function ranking(){return groups().slice().sort(function(a,b){return grpPts(b)-grpPts(a)})}
function att2(){return L('att2',{})}
function attOn(d){return att2()[d]||{}}
function setAtt(d,kidId,on){var a=att2();a[d]=a[d]||{};if(on)a[d][kidId]=1;else delete a[d][kidId];S('att2',a)}
function grpAttPct(g,date){var ks=grpKids(g.id);if(!ks.length)return 0;var A=attOn(date),n=0;ks.forEach(function(k){if(A[k.id])n++});return Math.round(n/ks.length*100)}

function stamp(){
  if(document.getElementById('bstamp'))return;
  var d=document.createElement('div');
  d.id='bstamp';d.textContent=BUILD;
  d.setAttribute('style','position:fixed;bottom:calc(66px + env(safe-area-inset-bottom));left:8px;background:#8a5a2b;color:#fff;font-size:10px;padding:2px 8px;border-radius:9px;opacity:.9;z-index:50;pointer-events:none;font-family:inherit');
  document.body.appendChild(d);
}

/* ---------- شاشة الاجتماع (الرئيسية) ---------- */
function hub(){
  var li=loadInfo(), cs=curStation(), nf=nextFriday();
  var bar='<div class="bar"><i style="width:'+li.pct+'%"></i></div>';
  var h='<div class="hdrc"><small>سلسلة ٤٣ Loading ⏳</small><h1>'+AR(li.left)+' يوم</h1>'+
    '<small>٤٣ يوم ممكن يغيروا حاجة فيك</small><div style="margin-top:10px">'+bar+'</div>'+
    '<div style="margin-top:6px;font-size:13px;opacity:.95">'+AR(li.done)+' من '+AR(li.tot)+' يوم · '+AR(li.pct)+'٪</div></div>';
  h+='<div class="card hero"><small>الجمعة الجاية · '+dfmt(nf)+'</small><h2>'+(cs?(cs.ic+' '+esc(cs.n)):'—')+'</h2>'+
     '<div>الساعة ٦ مساءً · كنيسة السيدة العذراء مريم دير ابوحنس</div>'+
     '<button class="btn s" style="margin-top:8px;background:#ffffff28" onclick="MTG.go(\'plan\',\''+nf+'\')">خطة الجمعة</button></div>';
  var T=[['plan','🗒️','خطة الجمعة','الفقرات والمسؤولين والتوقيت'],
         ['st','🚉','محطات ٤٣ Loading','العظة والأسئلة والآية والملفات'],
         ['grp','👥','المجموعات','١٢ مجموعة وترتيبها بالنقاط'],
         ['card','🎟️','الحضور والكارت','كارت المخدوم وتسجيل بكود']];
  h+='<div class="grid">'+T.map(function(x){return '<button class="tile" onclick="MTG.go(\''+x[0]+'\')"><i>'+x[1]+'</i>'+x[2]+'</button>'}).join('')+'</div>';
  h+=myNameBtn();
  h+='<p class="note">كل البيانات على موبايلك بس · اضغط 🗓️ تحت<br>نسخة '+BUILD+'</p>';
  $('#m').innerHTML=h;
}

/* ---------- خطة الجمعة ---------- */
function planScreen(){
  var d=M.x||nextFriday(), p=planFor(d), cs=stations().filter(function(s){return s.date===d})[0]||curStation();
  var mine=M.y==='mine', me=myName();
  var items=p.items.slice();
  if(mine&&me)items=items.filter(function(i){return (i.w||'').indexOf(me)>=0});
  var tot=0;items.forEach(function(i){tot+=(+i.m||0)});
  var h='<div class="card"><div class="row"><button class="btn s" onclick="MTG.shift(-7)">‹ السابقة</button>'+
    '<span class="f" style="text-align:center"><b>'+dfmt(d)+'</b><small>'+(cs?esc(cs.n):'')+'</small></span>'+
    '<button class="btn s" onclick="MTG.shift(7)">التالية ›</button></div></div>';
  h+='<div class="row" style="margin-bottom:10px"><button class="chip '+(mine?'':'on')+'" onclick="MTG.mine(0)">الخطة كاملة</button>'+
     '<button class="chip '+(mine?'on':'')+'" onclick="MTG.mine(1)">فقراتي'+(me?' · '+esc(me):'')+'</button></div>';
  if(p.tpl)h+='<p class="note">'+esc(p.note)+'</p>';
  if(!items.length)h+='<div class="item">'+(mine?'مفيش فقرات مكتوب عليها اسمك':'مفيش فقرات')+'</div>';
  h+=items.map(function(i){
    var idx=p.items.indexOf(i);
    return '<div class="item" onclick="MTG.editSeg(\''+d+'\','+idx+')"><div class="row">'+
      '<span class="tag">'+esc(i.t)+'</span><span class="f"><b>'+esc(i.n)+'</b>'+
      '<small>'+(i.w?'مسؤول: '+esc(i.w):'<span style="color:#c0392b">مفيش مسؤول</span>')+' · '+AR(i.m||0)+' دقيقة'+(i.f&&i.f.length?' · 📎 '+AR(i.f.length):'')+'</small></span>›</div></div>';
  }).join('');
  h+='<div class="card"><div class="row"><span class="f"><b>إجمالي الوقت</b><small>'+AR(tot)+' دقيقة</small></span></div>'+
     '<button class="btn" onclick="MTG.addSeg(\''+d+'\')">+ فقرة جديدة</button>'+
     '<button class="btn s" style="margin-top:8px" onclick="MTG.copyPlan(\''+d+'\')">📋 نسخ الخطة للجروب</button>'+
     '<button class="btn s g" style="margin-top:8px" onclick="MTG.tplReset(\''+d+'\')">إرجاع القالب</button></div>';
  $('#m').innerHTML=h;
}
function editSeg(d,idx){
  var p=planFor(d), i=p.items[idx]; if(!i)return;
  var h='<div class="card"><h3>'+esc(i.n)+'</h3>'+
   '<button class="btn" onclick="MTG.segField(\''+d+'\','+idx+',\'n\')">اسم الفقرة: '+esc(i.n)+'</button>'+
   '<button class="btn s" style="margin-top:8px" onclick="MTG.segField(\''+d+'\','+idx+',\'w\')">المسؤول: '+(i.w?esc(i.w):'—')+'</button>'+
   '<button class="btn s" style="margin-top:8px" onclick="MTG.segField(\''+d+'\','+idx+',\'t\')">التوقيت: '+esc(i.t)+'</button>'+
   '<button class="btn s" style="margin-top:8px" onclick="MTG.segField(\''+d+'\','+idx+',\'m\')">المدة: '+AR(i.m||0)+' دقيقة</button></div>';
  h+='<div class="card"><h3>📎 ملفات الفقرة</h3>'+((i.f||[]).map(function(f,j){
     return '<div class="item row"><span class="f"><b>'+esc(f.n)+'</b><small>'+esc(f.u)+'</small></span>'+
       '<a class="btn s" style="text-decoration:none" href="'+esc(f.u)+'" target="_blank" rel="noopener">فتح</a>'+
       '<button class="btn s g" onclick="MTG.delFile(\''+d+'\','+idx+','+j+')">حذف</button></div>'
   }).join('')||'<p class="note">مفيش ملفات</p>')+
   '<button class="btn s" onclick="MTG.addFile(\''+d+'\','+idx+')">+ إضافة ملف/لينك</button></div>';
  h+='<div class="card"><button class="btn s" onclick="MTG.moveSeg(\''+d+'\','+idx+',-1)">⬆️ فوق</button>'+
     '<button class="btn s" onclick="MTG.moveSeg(\''+d+'\','+idx+',1)">⬇️ تحت</button>'+
     '<button class="btn s g" onclick="MTG.delSeg(\''+d+'\','+idx+')">حذف الفقرة</button></div>';
  $('#m').innerHTML=h;
}

/* ---------- المحطات ---------- */
function stList(){
  var t=today(), a=stations().slice().sort(function(x,y){return x.date<y.date?-1:1});
  var h='<div class="card hero"><small>٤٣ Loading</small><h2>محطات السلسلة</h2><div>٥ محطات من صوم الميلاد للعيد</div></div>';
  h+=a.map(function(s){
    var done=s.date<t, nx=s.date>=t;
    return '<div class="item row" onclick="MTG.stx(\''+s.id+'\')"><div class="ico">'+s.ic+'</div><span class="f"><b>'+esc(s.n)+'</b>'+
      '<small>محطة '+AR(s.w)+' · '+dfmt(s.date)+(s.g?' · '+esc(s.g):'')+'</small></span>'+
      (done?'<span class="tag">خلصت</span>':(nx?'<span class="tag">الجاية</span>':''))+'</div>';
  }).join('');
  h+='<p class="note">كل محطة فيها: الآية، العظة، الأسئلة، الألعاب، الملفات.</p>';
  $('#m').innerHTML=h;
}
function stDetail(id){
  var s=stById(id); if(!s){M.sub='st';return stList()}
  var h='<div class="card hero"><small>محطة '+AR(s.w)+' · '+dfmt(s.date)+'</small><h2>'+s.ic+' '+esc(s.n)+'</h2>'+
    (s.g?'<div>ضيف: '+esc(s.g)+'</div>':'')+'</div>';
  h+='<div class="card"><h3>📜 آية المحطة</h3><div class="txt">'+(s.v?esc(s.v):'<span style="color:#8b7650">لسه مفيش آية</span>')+'</div>'+
    '<b>'+(s.vr?esc(s.vr):'')+'</b><button class="btn s" style="margin-top:8px" onclick="MTG.stField(\''+id+'\',\'v\')">تعديل الآية</button></div>';
  h+='<div class="card"><h3>🎤 العظة</h3>'+
    (s.sm?'<div class="item row"><span class="f"><b>ملف العظة</b><small>'+esc(s.sm)+'</small></span><a class="btn s" style="text-decoration:none" href="'+esc(s.sm)+'" target="_blank" rel="noopener">فتح</a></div>':'<p class="note">مفيش ملف عظة</p>')+
    '<button class="btn s" onclick="MTG.stField(\''+id+'\',\'sm\')">'+(s.sm?'تغيير':'إضافة لينك العظة')+'</button></div>';
  h+='<div class="card"><h3>❓ أسئلة المحطة</h3>'+((s.q||[]).map(function(q,j){
      return '<div class="item row"><span class="f">'+esc(q.q)+'</span><button class="btn s g" onclick="MTG.delQ(\''+id+'\','+j+')">حذف</button></div>'
    }).join('')||'<p class="note">مفيش أسئلة</p>')+
    '<button class="btn s" onclick="MTG.addQ(\''+id+'\')">+ سؤال</button></div>';
  h+='<div class="card"><h3>🎲 ألعاب المحطة</h3>'+((s.gm||[]).map(function(g,j){
      return '<div class="item row"><span class="f">'+esc(g)+'</span><button class="btn s g" onclick="MTG.delGm(\''+id+'\','+j+')">حذف</button></div>'
    }).join('')||'<p class="note">مفيش ألعاب</p>')+
    '<button class="btn s" onclick="MTG.addGm(\''+id+'\')">+ لعبة</button></div>';
  h+='<div class="card"><h3>📎 ملفات المحطة</h3>'+((s.f||[]).map(function(f,j){
      return '<div class="item row"><span class="f"><b>'+esc(f.n)+'</b><small>'+esc(f.u)+'</small></span>'+
        '<a class="btn s" style="text-decoration:none" href="'+esc(f.u)+'" target="_blank" rel="noopener">فتح</a>'+
        '<button class="btn s g" onclick="MTG.stDelFile(\''+id+'\','+j+')">حذف</button></div>'
    }).join('')||'<p class="note">مفيش ملفات</p>')+
    '<button class="btn s" onclick="MTG.stAddFile(\''+id+'\')">+ ملف/لينك</button></div>';
  $('#m').innerHTML=h;
}

/* ---------- المجموعات ---------- */
function grpList(){
  var t=nextFriday(), r=ranking();
  var h='<div class="card hero"><small>ترتيب المجموعات</small><h2>'+AR(groups().length)+' مجموعة</h2><div>بالنقاط · حضور '+dfmt(t)+'</div></div>';
  h+=r.map(function(g,i){
    var ks=grpKids(g.id),pct=grpAttPct(g,t);
    return '<div class="item row" onclick="MTG.grpx(\''+g.id+'\')"><div class="ico">'+(i===0?'🥇':(i===1?'🥈':(i===2?'🥉':AR(i+1))))+'</div>'+
      '<span class="f"><b>'+esc(g.n)+'</b><small>'+(g.sv?'مسؤول: '+esc(g.sv):'مفيش مسؤول')+' · '+AR(ks.length)+' مخدوم · حضور '+AR(pct)+'٪</small></span>'+
      '<span class="tag">'+AR(grpPts(g))+' نقطة</span></div>';
  }).join('');
  h+='<p class="note">النقاط = نقاط المخدومين + بونص المجموعة.</p>';
  $('#m').innerHTML=h;
}
function grpPage(id){
  var g=groups().filter(function(x){return x.id===id})[0]; if(!g){M.sub='grp';return grpList()}
  var ks=grpKids(id), t=nextFriday(), pct=grpAttPct(g,t);
  var h='<div class="card hero"><small>مجموعة</small><h2>'+esc(g.n)+'</h2>'+
    '<div>'+(g.sv?'مسؤول: '+esc(g.sv):'مفيش مسؤول')+'</div><div>'+AR(grpPts(g))+' نقطة · حضور '+AR(pct)+'٪</div></div>';
  h+='<div class="row" style="margin-bottom:10px"><button class="btn s" onclick="MTG.grpField(\''+id+'\',\'sv\')">اسم المسؤول</button>'+
     '<button class="btn s" onclick="MTG.grpField(\''+id+'\',\'n\')">اسم المجموعة</button>'+
     '<button class="btn s" onclick="MTG.grpBonus(\''+id+'\')">بونص نقاط</button></div>';
  h+=ks.length?ks.map(function(k){
    return '<div class="item"><div class="row"><span class="f"><b>'+esc(k.n)+'</b><small>'+(k.ph?'📞 '+esc(k.ph):'')+'</small></span>'+
      '<span class="tag">'+AR(k.pts||0)+'</span><button class="btn s" onclick="MTG.pt(\''+k.id+'\',5)">+٥</button>'+
      '<button class="btn s" onclick="MTG.pt(\''+k.id+'\',-5)">-٥</button></div>'+
      '<div class="row" style="margin-top:6px"><button class="btn s" onclick="MTG.openCard(\''+k.id+'\')">🎟️ الكارت</button>'+
      '<button class="btn s '+(attOn(today())[k.id]?'':'g')+'" onclick="MTG.tg(\''+k.id+'\')">'+(attOn(today())[k.id]?'حاضر':'غايب')+'</button></div></div>';
  }).join(''):'<p class="note">مفيش مخدومين في المجموعة</p>';
  h+='<button class="btn" onclick="MTG.assignPick(\''+id+'\')">+ ضم مخدوم للمجموعة</button>';
  $('#m').innerHTML=h;
}

/* ---------- الكارت والحضور ---------- */
function kidById(id){return kids().filter(function(k){return k.id===id})[0]}
function ensureCode(k){
  var all=kids();
  if(k.code)return k.code;
  var used={};all.forEach(function(x){if(x.code)used[x.code]=1});
  var c;do{c=String(Math.floor(1000+Math.random()*9000))}while(used[c]);
  var t=kidById(k.id)||k;t.code=c;saveKids(all.map(function(x){return x.id===k.id?t:x}));
  return c;
}
function grpName(k){var g=groups().filter(function(x){return x.id===k.grp})[0];return g?g.n:'بدون مجموعة'}
function qrSvg(txt){
  try{ if(typeof qrcode!=='function')return '';
    var q=qrcode(0,'M'); q.addData(txt); q.make();
    return q.createSvgTag({cellSize:5,margin:2,scalable:true});
  }catch(e){return ''}
}
function cardList(){
  var ks=kids().slice().sort(function(a,b){return (a.n||'').localeCompare(b.n||'')});
  var h='<div class="card hero"><small>كارت المخدوم</small><h2>'+AR(ks.length)+' مخدوم</h2><div>كارت بكود وQR · تسجيل حضور بكود</div></div>';
  h+='<div class="row" style="margin-bottom:10px"><button class="btn s" onclick="MTG.att()">✅ تسجيل حضور الجمعة</button>'+
     '<button class="btn s" onclick="MTG.scan()">📷 مسح QR</button></div>';
  h+=ks.length?ks.map(function(k){
    return '<div class="item row" onclick="MTG.card(\''+k.id+'\')"><div class="ico">🎟️</div><span class="f"><b>'+esc(k.n)+'</b>'+
      '<small>'+esc(grpName(k))+(k.code?' · كود '+AR(k.code):'')+'</small></span>›</div>';
  }).join(''):'<p class="note">ضيف مخدومين من «خدمتي Pro» أو من زر الضم في المجموعات</p>';
  $('#m').innerHTML=h;
}
function cardView(id){
  var k=kidById(id); if(!k){M.sub='card';return cardList()}
  var code=ensureCode(k), att=attOn(today())[id];
  var g=groups().filter(function(x){return x.id===k.grp})[0];
  var h='<div class="card" style="text-align:center;background:linear-gradient(160deg,#fffaf0,#f6e8c8)">'+
    '<small style="color:#8b7650">اجتماع القوي الأنبا موسى الأسود · ثانوي وشباب</small>'+
    '<h2 style="margin:8px 0 2px;color:#8a5a2b">'+esc(k.n)+'</h2>'+
    '<div style="color:#7a4a1d">'+(g?esc(g.n):'بدون مجموعة')+'</div>'+
    '<div style="margin:12px auto;max-width:230px;background:#fff;padding:8px;border-radius:14px;border:1px solid #e0cfa6">'+qrSvg('AM|'+code)+'</div>'+
    '<div style="font-size:26px;font-weight:700;letter-spacing:6px;color:#8a5a2b">'+AR(code)+'</div>'+
    '<small style="color:#8b7650">كود المخدوم</small></div>';
  h+='<div class="card"><div class="row"><span class="f"><b>حضور النهاردة</b><small>'+dfmt(today())+'</small></span>'+
     '<button class="btn s '+(att?'':'g')+'" onclick="MTG.tg(\''+id+'\')">'+(att?'✅ حاضر':'تسجيل حضور')+'</button></div>'+
     '<div class="row" style="margin-top:8px"><button class="btn s" onclick="MTG.copyCode(\''+code+'\')">نسخ الكود</button>'+
     '<button class="btn s" onclick="MTG.share(\''+id+'\')">مشاركة الكارت</button></div></div>';
  $('#m').innerHTML=h;
}
function attScreen(){
  var d=M.x||today(), ks=kids(), A=attOn(d);
  var present=ks.filter(function(k){return A[k.id]}).length;
  var h='<div class="card hero"><small>حضور '+dfmt(d)+'</small><h2>'+AR(present)+' من '+AR(ks.length)+'</h2>'+
    '<div class="bar" style="background:#ffffff40"><i style="width:'+(ks.length?Math.round(present/ks.length*100):0)+'%;background:#fff"></i></div></div>';
  h+='<div class="card"><h3>تسجيل بكود</h3><div class="row"><input id="cd" inputmode="numeric" placeholder="كود المخدوم" style="margin:0">'+
     '<button class="btn s" onclick="MTG.codeGo()">سجّل</button></div>'+
     '<button class="btn s" style="margin-top:8px" onclick="MTG.scan()">📷 مسح QR بالكاميرا</button>'+
     '<div class="row" style="margin-top:8px"><button class="btn s" onclick="MTG.attDay(-7)">‹ الجمعة اللي فاتت</button>'+
     '<button class="btn s" onclick="MTG.attDay(0)">النهاردة</button></div></div>';
  var gs=groups();
  gs.forEach(function(g){
    var m=grpKids(g.id); if(!m.length)return;
    h+='<div class="sec">'+esc(g.n)+' <span class="tag">'+AR(m.filter(function(k){return A[k.id]}).length)+'/'+AR(m.length)+'</span></div>';
    h+=m.map(function(k){
      return '<div class="item row"><span class="f"><b>'+esc(k.n)+'</b></span>'+
        '<button class="btn s '+(A[k.id]?'':'g')+'" onclick="MTG.tg(\''+k.id+'\',\''+d+'\')">'+(A[k.id]?'حاضر':'غايب')+'</button></div>';
    }).join('');
  });
  var noG=ks.filter(function(k){return !k.grp||!gs.some(function(g){return g.id===k.grp})});
  if(noG.length){
    h+='<div class="sec">بدون مجموعة <span class="tag">'+AR(noG.length)+'</span></div>';
    h+=noG.map(function(k){
      return '<div class="item row"><span class="f"><b>'+esc(k.n)+'</b></span>'+
        '<button class="btn s '+(A[k.id]?'':'g')+'" onclick="MTG.tg(\''+k.id+'\',\''+d+'\')">'+(A[k.id]?'حاضر':'غايب')+'</button></div>';
    }).join('');
  }
  if(!ks.length)h+='<p class="note">مفيش مخدومين لسه</p>';
  $('#m').innerHTML=h;
}

/* ---------- مسح QR ---------- */
function scan(){
  if(!('BarcodeDetector' in window)){alert('المتصفح ده مش بيدعم قراءة QR. استخدم الكود بالأرقام.');return}
  var ov=document.createElement('div');
  ov.id='ovl';ov.setAttribute('style','position:fixed;inset:0;background:#000;z-index:9999;display:flex;flex-direction:column');
  ov.innerHTML='<div style="color:#fff;padding:12px;text-align:center;font-size:15px">وجّه الكاميرا على كارت المخدوم</div>'+
    '<video id="vv" playsinline muted style="flex:1;width:100%;object-fit:cover"></video>'+
    '<button class="btn" style="margin:12px" onclick="MTG.scanStop()">إلغاء</button>';
  document.body.appendChild(ov);
  var det=new BarcodeDetector({formats:['qr_code']});
  navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}}}).then(function(st){
    window.__st=st;var v=document.getElementById('vv');v.srcObject=st;v.play();
    var stop=false;
    function tick(){
      if(stop)return;
      det.detect(v).then(function(r){
        if(r&&r.length){stop=true;var txt=r[0].rawValue||'';scanHit(txt);return}
        setTimeout(tick,400);
      }).catch(function(){setTimeout(tick,600)});
    }
    v.onloadeddata=function(){tick()};
  }).catch(function(e){alert('مش قادر أفتح الكاميرا. اكتب الكود بالأرقام.');scanStop()});
}
function scanHit(txt){
  var code=String(txt).replace(/^AM\|/,'').trim();
  var k=kids().filter(function(x){return String(x.code)===code})[0];
  scanStop();
  if(!k){alert('الكود ده مش لمخدوم عندك');return}
  var d=M.sub==='att'?(M.x||today()):today();
  setAtt(d,k.id,true);
  alert('✅ تم تسجيل حضور '+k.n);
  render();
}
function scanStop(){
  try{window.__st.getTracks().forEach(function(t){t.stop()})}catch(e){}
  var o=document.getElementById('ovl');if(o)o.remove();
}

/* ---------- تشغيل الشاشات ---------- */
var HIST=[];
function enter(sub,x,y){HIST.push({s:M.sub,x:M.x,y:M.y});M.sub=sub;M.x=x==null?null:x;M.y=y==null?null:y;render()}
function mtgRender(){
  switch(M.sub){
    case 'plan':return planScreen();
    case 'seg':return editSeg(M.x,M.y);
    case 'st':return stList();
    case 'stx':return stDetail(M.x);
    case 'grp':return grpList();
    case 'grpx':return grpPage(M.x);
    case 'card':return cardList();
    case 'mcard':return cardView(M.x);
    case 'att':return attScreen();
    case 'assign':return assignPickScreen(M.x);
    default:return hub();
  }
}
function assignPickScreen(gid){
  var ks=kids(),g=groups().filter(function(x){return x.id===gid})[0];
  var h='<div class="card"><h3>ضم مخدوم لـ '+esc(g?g.n:'')+'</h3>'+
    '<p class="note">دوس على الاسم يتحول للمجموعة دي</p>'+
    (ks.length?ks.map(function(k){
      var inG=k.grp===gid;
      return '<div class="item row" onclick="MTG.assign(\''+k.id+'\',\''+gid+'\')"><span class="f"><b>'+esc(k.n)+'</b><small>'+esc(grpName(k))+'</small></span>'+
        (inG?'<span class="tag">فيها</span>':'+')+'</div>';
    }).join(''):'<p class="note">مفيش مخدومين. ضيفهم من «خدمتي Pro»</p>')+'</div>';
  $('#m').innerHTML=h;
}

/* ---------- أدوات الحفظ ---------- */
function saveSt(id,fn){
  var a=stations().map(function(s){if(s.id===id){s=fn(JSON.parse(JSON.stringify(s)))}return s});
  S('st43',a);
}
function saveGrp(id,fn){
  var a=groups().map(function(g){if(g.id===id){g=fn(g)}return g});
  S('grp',a);
}
function cp(txt){
  try{navigator.clipboard.writeText(txt);return true}catch(e){}
  try{var t=document.createElement('textarea');t.value=txt;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove();return true}catch(e){return false}
}

window.MTG={
 go:function(sub,x){enter(sub,x)},
 setMe:function(){var v=prompt('اسمك في الخدمة (زي ما بيتكتب في الخطة):',myName());if(v!=null){S('me',v.trim());render()}},
 shift:function(days){var d=M.x||nextFriday();var nd=dparse(d);nd.setDate(nd.getDate()+days);M.x=iso(nd);render()},
 mine:function(f){M.y=f?'mine':null;render()},
 editSeg:function(d,i){enter('seg',d,i)},
 segField:function(d,i,f){
   var p=planFor(d),it=p.items[i];if(!it)return;
   var cur=f==='m'?String(it.m||0):(it[f]||'');
   var lab=f==='n'?'اسم الفقرة':f==='w'?'اسم المسؤول':f==='t'?'التوقيت (مثال 6:30)':'المدة بالدقايق';
   var v=prompt(lab,cur);if(v==null)return;
   it[f]=f==='m'?(+v||0):v.trim();savePlan(d,p);render();
 },
 addSeg:function(d){var p=planFor(d);p.tpl=false;p.items.push({id:uid(),t:'',n:'فقرة جديدة',w:'',m:10,f:[]});savePlan(d,p);render()},
 delSeg:function(d,i){var p=planFor(d);if(!confirm('حذف الفقرة: '+p.items[i].n+'؟'))return;p.items.splice(i,1);savePlan(d,p);HIST.pop();M.sub='plan';M.y=null;render()},
 moveSeg:function(d,i,dir){var p=planFor(d),j=i+dir;if(j<0||j>=p.items.length)return;var t=p.items[i];p.items[i]=p.items[j];p.items[j]=t;savePlan(d,p);M.y=j;render()},
 addFile:function(d,i){
   var n=prompt('اسم الملف (مثال: عظة الجمعة PDF)');if(!n)return;
   var u=prompt('اللينك (Google Drive / PDF / يوتيوب)');if(!u)return;
   var p=planFor(d);p.items[i].f=p.items[i].f||[];p.items[i].f.push({n:n.trim(),u:u.trim()});savePlan(d,p);render();
 },
 delFile:function(d,i,j){var p=planFor(d);p.items[i].f.splice(j,1);savePlan(d,p);render()},
 copyPlan:function(d){
   var p=planFor(d),cs=stations().filter(function(s){return s.date===d})[0];
   var t='🗓️ خطة اجتماع الجمعة '+dfmt(d)+'\n'+(cs?'📶 '+cs.n+'\n':'')+'\n';
   p.items.forEach(function(i){t+='⏰ '+i.t+' — '+i.n+(i.w?' (مسؤول: '+i.w+')':'')+' · '+i.m+' دقيقة\n'});
   var tot=0;p.items.forEach(function(i){tot+=+i.m||0});
   t+='\n⏳ الإجمالي: '+tot+' دقيقة';
   alert(cp(t)?'تم نسخ الخطة، الصقها في جروب الخدام':'مش قادر أنسخ');
 },
 tplReset:function(d){if(!confirm('إرجاع خطة القالب لهذا اليوم؟'))return;savePlan(d,planTpl());render()},
 stx:function(id){enter('stx',id)},
 stField:function(id,f){
   var s=stById(id);if(!s)return;
   var lab=f==='v'?'نص الآية':f==='vr'?'مرجع الآية':f==='sm'?'لينك ملف العظة':'اسم الضيف';
   var v=prompt(lab,s[f]||'');if(v==null)return;
   saveSt(id,function(x){x[f]=v.trim();return x});render();
 },
 addQ:function(id){var q=prompt('السؤال');if(!q)return;saveSt(id,function(x){x.q=x.q||[];x.q.push({q:q.trim()});return x});render()},
 delQ:function(id,j){saveSt(id,function(x){x.q.splice(j,1);return x});render()},
 addGm:function(id){var g=prompt('اسم اللعبة أو التحدي');if(!g)return;saveSt(id,function(x){x.gm=x.gm||[];x.gm.push(g.trim());return x});render()},
 delGm:function(id,j){saveSt(id,function(x){x.gm.splice(j,1);return x});render()},
 stAddFile:function(id){
   var n=prompt('اسم الملف');if(!n)return;var u=prompt('اللينك');if(!u)return;
   saveSt(id,function(x){x.f=x.f||[];x.f.push({n:n.trim(),u:u.trim()});return x});render();
 },
 stDelFile:function(id,j){saveSt(id,function(x){x.f.splice(j,1);return x});render()},
 grpx:function(id){enter('grpx',id)},
 grpField:function(id,f){
   var g=groups().filter(function(x){return x.id===id})[0];if(!g)return;
   var v=prompt(f==='sv'?'اسم مسؤول المجموعة':'اسم المجموعة',g[f]||'');if(v==null)return;
   saveGrp(id,function(x){x[f]=v.trim();return x});render();
 },
 grpBonus:function(id){
   var g=groups().filter(function(x){return x.id===id})[0];
   var v=prompt('بونص نقاط للمجموعة (ممكن يكون سالب)',String(g.bonus||0));if(v==null)return;
   saveGrp(id,function(x){x.bonus=+v||0;return x});render();
 },
 pt:function(kid,delta){var a=kids().map(function(k){if(k.id===kid)k.pts=(+k.pts||0)+delta;return k});saveKids(a);render()},
 tg:function(kid,d){d=d||(M.sub==='att'?(M.x||today()):today());var on=!attOn(d)[kid];setAtt(d,kid,on);render()},
 card:function(id){enter('mcard',id)},
 openCard:function(id){enter('mcard',id)},
 copyCode:function(c){alert(cp(String(c))?'تم نسخ الكود':'مش قادر أنسخ')},
 share:function(id){
   var k=kidById(id);if(!k)return;var code=ensureCode(k);
   var txt='كارت المخدوم · اجتماع الأنبا موسى\n'+k.n+'\n'+grpName(k)+'\nكود الحضور: '+code;
   if(navigator.share){navigator.share({title:'كارت '+k.n,text:txt}).catch(function(){})}
   else alert(cp(txt)?'تم نسخ بيانات الكارت':'مش قادر');
 },
 assignPick:function(gid){enter('assign',gid)},
 assign:function(kid,gid){var a=kids().map(function(k){if(k.id===kid)k.grp=gid;return k});saveKids(a);render()},
 att:function(){enter('att',today())},
 attDay:function(delta){var d=new Date();d.setDate(d.getDate()+delta);M.x=iso(d);render()},
 codeGo:function(){
   var el=document.getElementById('cd');if(!el)return;
   var code=String(el.value||'').replace(/\D/g,'');if(!code)return;
   var k=kids().filter(function(x){return String(x.code)===code})[0];
   if(!k){alert('مفيش مخدوم بالكود ده');return}
   var d=M.x||today();setAtt(d,k.id,true);el.value='';alert('✅ '+k.n);render();
 },
 scan:scan, scanStop:scanStop
};

/* ---------- الربط بالتاب الجديد ---------- */
try{
  tabs.splice(1,0,['mtg','🗓️','الاجتماع']);
  var _r0=render0;
  render0=function(){
    if(cur==='mtg'){
      nav();
      var deep=!!M.sub||HIST.length;
      $('#back').style.display=deep?'':'none';
      $('#m').scrollTop=0;
      mtgRender();
      return;
    }
    _r0();
  };
  var _bk=back;
  back=function(){
    if(cur==='mtg'&&(M.sub||HIST.length)){
      var h=HIST.pop()||{s:null,x:null,y:null};
      M.sub=h.s;M.x=h.x;M.y=h.y;render();return;
    }
    _bk();
  };
  var _go=go;
  go=function(t){M.sub=null;M.x=null;M.y=null;HIST=[];_go(t)};
  stamp();
  if(typeof render==='function')render();
}catch(e){console.warn('MTG patch failed',e)}

})();
