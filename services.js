/* Studio Raya Edition — data pakej, set studio, waktu operasi, sela 15 minit & ganjaran. */
window.SHOP_SERVICES=[
 {id:'mini',cat:'Keluarga',name:'Mini Raya',desc:'Sesi pantas untuk 1–4 orang. 1 tema set pilihan & semua gambar softcopy siap edit.',price:120,dur:30,icon:'camera',deposit:40,popular:true,tag:'PALING LARIS',staff:['set1','set2','set3'],extras:[{id:'pax',name:'Tambah ahli (+1–2 org)',price:30,dur:0},{id:'print',name:'Cetakan 4R (5 keping)',price:25,dur:0},{id:'rush',name:'Edit pantas 24 jam',price:40,dur:0}]},
 {id:'family',cat:'Keluarga',name:'Keluarga Besar',desc:'Sesuai untuk 5–12 ahli keluarga. Pelbagai susunan gaya & potret beramai-ramai.',price:250,dur:45,icon:'users',deposit:80,popular:true,tag:'POPULAR',staff:['set1','set2','set3'],extras:[{id:'ext15',name:'Tambah masa 15 min',price:60,dur:15},{id:'frame',name:'Frame A3 siap cetak',price:85,dur:0},{id:'rush',name:'Edit pantas 24 jam',price:50,dur:0}]},
 {id:'couple',cat:'Pasangan',name:'Couple Raya',desc:'Potret romantik Aidilfitri untuk pasangan. Termasuk props pelita, ketupat & bunga.',price:150,dur:30,icon:'heart',deposit:50,popular:true,staff:['set1','set2','set3'],extras:[{id:'polaroid',name:'Set Polaroid (4 keping)',price:35,dur:0},{id:'ext15',name:'Tambah masa 15 min',price:50,dur:15}]},
 {id:'solo',cat:'Individu',name:'Solo / OOTD Raya',desc:'Abadikan gaya baju raya anda! 1 orang dengan pencahayaan studio lembut & kemas.',price:89,dur:30,icon:'sparkle',deposit:30,tag:'JIMAT',staff:['set1','set2'],extras:[{id:'outfit',name:'Tukar 1 persalinan (+15 min)',price:45,dur:15},{id:'retouch',name:'Beauty retouch (5 foto)',price:30,dur:0}]},
 {id:'premium',cat:'VIP',name:'Premium Raya',desc:'Akses 2 set tema, sesi santai 60 minit, galeri penuh & album mini eksklusif.',price:380,dur:60,icon:'moon',deposit:120,tag:'EDISI RAYA',staff:['set1','set2','set3'],extras:[{id:'video',name:'Reels video 30 saat',price:90,dur:15},{id:'makeup',name:'Touch-up mekap ringan',price:60,dur:15}]},
 {id:'kids',cat:'Keluarga',name:'Raya Si Cilik',desc:'Sesi mesra kanak-kanak (bawah 10 tahun) dengan props raya comel & suasana ceria.',price:130,dur:30,icon:'gift',deposit:40,staff:['set3','set2'],extras:[{id:'props',name:'Props belon & mainan raya',price:20,dur:0},{id:'print',name:'Cetakan 4R (5 keping)',price:25,dur:0}]}
];
window.SHOP_STAFF=[
 {id:'set1',name:'Set Klasik',role:'Anjung Kayu · Aqil',color:'#0F766E',off:[]},
 {id:'set2',name:'Set Moden',role:'Krem Minimalis · Nabila',color:'#B45309',off:[]},
 {id:'set3',name:'Set Kampung',role:'Beranda Tradisi · Hafiz',color:'#4D7C0F',off:[]}
];
window.SHOP_SETTINGS={
 hours:{0:['09:00','22:00'],1:['10:00','22:00'],2:['10:00','22:00'],3:['10:00','22:00'],4:['10:00','22:00'],5:['10:00','22:00'],6:['09:00','22:00']},
 slotStep:15,
 buffer:15, // Jarak 15 minit wajib antara setiap tempahan slot
 leadMin:30,
 maxDays:30,
 cancelHours:24,
 anyStaff:true,
 stampTarget:5,
 pointsPerRM:1,
 holidays:[],
 duitnowName:'STUDIO RAYA EDITION'
};
window.SHOP_REWARDS=[
 {id:'freealbum',name:'Album Mini Raya Percuma',desc:'Kad cap penuh (5/5)',stamps:true},
 {id:'rm20',name:'Diskaun RM20',cost:300},
 {id:'polaroid',name:'Set Polaroid (4 keping)',cost:200},
 {id:'frame',name:'Frame A4 Eksklusif',cost:500}
];

/* Simpan salinan asal pakej & set studio untuk fungsi Kembali ke asal */
const DEFAULT_SERVICES=JSON.parse(JSON.stringify(window.SHOP_SERVICES));
const DEFAULT_STAFF=JSON.parse(JSON.stringify(window.SHOP_STAFF));

/* Kunci storan khusus edisi Raya */
const KEYS={bookings:'raya-bookings-v1',member:'raya-member-v1',blocks:'raya-blocks-v1',settings:'raya-settings-v1',services:'raya-services-v1',staff:'raya-staff-v1',locks:'raya-locks-v1',holder:'raya-holder-v1',theme:'raya-theme-v1',admin:'raya-admin-v1'};

/* Tetapan, pakej & set studio yang disimpan oleh admin (localStorage) menindih nilai di atas */
try{Object.assign(window.SHOP_SETTINGS,JSON.parse(localStorage.getItem(KEYS.settings)||'{}'))}catch(e){}
try{const savedSvc=JSON.parse(localStorage.getItem(KEYS.services)||'null');if(Array.isArray(savedSvc)&&savedSvc.length){window.SHOP_SERVICES.splice(0,window.SHOP_SERVICES.length,...savedSvc)}}catch(e){}
try{const savedStf=JSON.parse(localStorage.getItem(KEYS.staff)||'null');if(Array.isArray(savedStf)&&savedStf.length){window.SHOP_STAFF.splice(0,window.SHOP_STAFF.length,...savedStf)}}catch(e){}

/* ================= BK: enjin dikongsi app & admin ================= */
window.BK=(function(){
const SV=window.SHOP_SERVICES,STAFF=window.SHOP_STAFF,SET=window.SHOP_SETTINGS;
/* ================= storage ================= */
const MEM={};
const get=(k,f)=>{try{const v=localStorage.getItem(k);if(v!=null)return JSON.parse(v)}catch(e){}return k in MEM?MEM[k]:f};
const put=(k,v)=>{MEM[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const del=k=>{delete MEM[k];try{localStorage.removeItem(k)}catch(e){}};
const bookings=()=>get(KEYS.bookings,[]);
const saveBookings=l=>put(KEYS.bookings,l);
function saveServices(l){put(KEYS.services,l);SV.splice(0,SV.length,...JSON.parse(JSON.stringify(l)))}
function resetServices(){del(KEYS.services);const copy=JSON.parse(JSON.stringify(DEFAULT_SERVICES));SV.splice(0,SV.length,...copy);return copy}
function reloadServices(){const saved=get(KEYS.services,null);const next=Array.isArray(saved)&&saved.length?saved:DEFAULT_SERVICES;SV.splice(0,SV.length,...JSON.parse(JSON.stringify(next)))}
function saveStaff(l){put(KEYS.staff,l);STAFF.splice(0,STAFF.length,...JSON.parse(JSON.stringify(l)))}
function resetStaff(){del(KEYS.staff);const copy=JSON.parse(JSON.stringify(DEFAULT_STAFF));STAFF.splice(0,STAFF.length,...copy);return copy}
function reloadStaff(){const saved=get(KEYS.staff,null);const next=Array.isArray(saved)&&saved.length?saved:DEFAULT_STAFF;STAFF.splice(0,STAFF.length,...JSON.parse(JSON.stringify(next)))}
const member=()=>get(KEYS.member,{id:'m1',name:'Aisyah',phone:'012-345 6789',points:0,stamps:0,history:[]});

/* ================= 10-minute temporary slot locks ================= */
const LOCK_TTL_MS=10*60*1000;
let SERVER_LOCKS=null,CLOCK_OFFSET=0,MEM_HOLDER='';
function holderId(){
  if(MEM_HOLDER)return MEM_HOLDER;
  try{
    let h=sessionStorage.getItem(KEYS.holder);
    if(!h){h='H'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);sessionStorage.setItem(KEYS.holder,h)}
    MEM_HOLDER=h;return h;
  }catch(e){MEM_HOLDER='H'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);return MEM_HOLDER}
}
const lockNow=()=>Date.now()+CLOCK_OFFSET;
const fmtLockLeft=exp=>{const s=Math.max(0,Math.ceil((exp-lockNow())/1000));return pad(Math.floor(s/60))+':'+pad(s%60)};
function locks(){
  const now=lockNow();
  const raw=Array.isArray(SERVER_LOCKS)?SERVER_LOCKS:get(KEYS.locks,[]);
  const active=(Array.isArray(raw)?raw:[]).filter(l=>l&&l.expiresAt>now);
  if(Array.isArray(SERVER_LOCKS)&&active.length!==SERVER_LOCKS.length)SERVER_LOCKS=active;
  if(Array.isArray(raw)&&active.length!==raw.length)put(KEYS.locks,active);
  return active;
}
function saveLocalLocks(list){
  const now=lockNow();
  const active=(Array.isArray(list)?list:[]).filter(l=>l&&l.expiresAt>now);
  SERVER_LOCKS=active;put(KEYS.locks,active);return active;
}
async function syncLocksFromServer(){
  if(typeof fetch!=='function')return locks();
  try{
    const r=await fetch('/api/locks',{cache:'no-store'});
    if(!r.ok)return locks();
    const d=await r.json();
    if(typeof d.now==='number')CLOCK_OFFSET=d.now-Date.now();
    if(Array.isArray(d.locks))return saveLocalLocks(d.locks);
  }catch(e){}
  return locks();
}
function otherLocks(ignLockId,includeOwn){
  const me=holderId();
  return locks().filter(l=>{
    if(ignLockId&&l.id===ignLockId)return false;
    if(!includeOwn&&l.holderId===me)return false;
    return true;
  });
}
async function acquireLock({date,serviceId,extras,staffId,start,resId,prevLockId}){
  const dur=duration(serviceId,extras);if(!dur)return{ok:false,error:'Pakej tidak sah.'};
  const end=toHHMM(toMin(start)+dur),buf=Math.max(0,Number(SET.buffer)||0);
  const s=svc(serviceId),me=holderId();
  const targetId=staffId==='any'?assign(date,serviceId,extras,start,resId,prevLockId):staffId;
  if(!targetId)return{ok:false,error:'Slot ini baru sahaja ditempah atau sedang dikunci pelanggan lain.'};
  const payload={lockId:prevLockId||'',holderId:me,date,staffId:targetId,start,end,buffer:buf,serviceId:serviceId||'',serviceName:s?.name||serviceId||'',label:s?.name||'Tempahan Raya'};
  if(typeof fetch==='function'){
    try{
      const r=await fetch('/api/locks',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
      const d=await r.json();
      if(typeof d.now==='number')CLOCK_OFFSET=d.now-Date.now();
      if(Array.isArray(d.locks))saveLocalLocks(d.locks);
      if(!r.ok||!d.ok)return{ok:false,error:d.error||'Slot sedang dikunci pelanggan lain.',conflict:d.conflict};
      return{ok:true,lock:d.lock};
    }catch(e){}
  }
  /* Sandaran localStorage jika luar talian */
  const now=lockNow(),cur=locks();
  const sM=toMin(start),eM=toMin(end);
  const conflict=cur.find(l=>l.holderId!==me&&l.id!==prevLockId&&l.date===date&&l.staffId===targetId&&(sM<toMin(l.end)+Math.max(buf,l.buffer||0))&&(toMin(l.start)-Math.max(buf,l.buffer||0)<eM));
  if(conflict)return{ok:false,error:'Slot ini sedang dikunci sementara oleh pelanggan lain.',conflict};
  const next=cur.filter(l=>l.holderId!==me&&l.id!==prevLockId);
  const lock={id:prevLockId||('LK'+now.toString(36)+Math.random().toString(36).slice(2,6)),holderId:me,date,staffId:targetId,start,end,buffer:buf,serviceId:payload.serviceId,serviceName:payload.serviceName,label:payload.label,createdAt:now,expiresAt:now+LOCK_TTL_MS};
  next.push(lock);saveLocalLocks(next);
  return{ok:true,lock};
}
async function releaseLock(lockId,force){
  if(!lockId)return;
  const me=holderId();
  const next=locks().filter(l=>l.id!==lockId||(!force&&l.holderId!==me));
  saveLocalLocks(next);
  if(typeof fetch==='function'){
    try{
      const q=force?'':`?holderId=${encodeURIComponent(me)}`;
      const r=await fetch(`/api/locks/${encodeURIComponent(lockId)}${q}`,{method:'DELETE'});
      if(r.ok){const d=await r.json();if(Array.isArray(d.locks))saveLocalLocks(d.locks)}
    }catch(e){}
  }
}

/* ================= slot engine ================= */
const DAY=864e5,pad=n=>String(n).padStart(2,'0');
const toMin=s=>{const[h,m]=s.split(':').map(Number);return h*60+m};
const toHHMM=m=>pad(Math.floor(m/60))+':'+pad(m%60);
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parseYMD=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const svc=id=>SV.find(s=>s.id===id);
const stf=id=>STAFF.find(p=>p.id===id);
const ACTIVE=b=>b.status!=='cancelled'&&b.status!=='noshow';
const duration=(id,ex)=>{const s=svc(id);return s?s.dur+(ex||[]).reduce((t,e)=>t+((s.extras||[]).find(x=>x.id===e)?.dur||0),0):0};
const priceOf=(id,ex)=>{const s=svc(id);return s?s.price+(ex||[]).reduce((t,e)=>t+((s.extras||[]).find(x=>x.id===e)?.price||0),0):0};
const eligible=id=>{const s=svc(id);const active=STAFF.filter(p=>p.active!==false);return active.filter(p=>!s?.staff?.length||s.staff.includes(p.id))};
function hoursFor(date,p){
  if((SET.holidays||[]).includes(date))return null;
  const dow=parseYMD(date).getDay();
  if(p&&p.off.includes(dow))return null;
  const h=SET.hours[dow];return h?[toMin(h[0]),toMin(h[1])]:null;
}
/* Sela wajib (buffer) disimpan sebelum & selepas setiap tempahan aktif & kunci 10 minit supaya tiada pertindihan */
function busy(date,sid,ign,ignLockId){
  const buf=Math.max(0,Number(SET.buffer)||0);
  const a=bookings().filter(b=>b.date===date&&b.staffId===sid&&ACTIVE(b)&&b.id!==ign).map(b=>[toMin(b.start),toMin(b.end),buf,'bk']);
  const lk=otherLocks(ignLockId,false).filter(l=>l.date===date&&l.staffId===sid).map(l=>[toMin(l.start),toMin(l.end),Math.max(buf,Number(l.buffer)||0),'lk']);
  const k=get(KEYS.blocks,[]).filter(x=>x.date===date&&(x.staffId===sid||x.staffId==='all')).map(x=>[toMin(x.start),toMin(x.end),0,'blk']);
  return a.concat(lk,k);
}
function freeFor(date,p,t,dur,ign,ignLockId){
  const h=hoursFor(date,p);if(!h||t<h[0]||t+dur>h[1])return false;
  return !busy(date,p.id,ign,ignLockId).some(([s,e,buf])=>{
    const blkStart=s-buf;
    const blkEnd=e+buf;
    return t<blkEnd&&blkStart<t+dur;
  });
}
function slots(date,id,ex,sid,ign,ignLockId){
  const dur=duration(id,ex),shop=hoursFor(date,null);if(!dur||!shop)return[];
  const pool=sid==='any'?eligible(id):eligible(id).filter(p=>p.id===sid);
  const now=new Date(),min=date===ymd(now)?now.getHours()*60+now.getMinutes()+SET.leadMin:0,out=[];
  for(let t=shop[0];t+dur<=shop[1];t+=SET.slotStep){if(t>=min&&pool.some(p=>freeFor(date,p,t,dur,ign,ignLockId)))out.push(toHHMM(t))}
  return out;
}
/* Semua slot pada tarikh itu dengan status: free | booked (ditempah) | locked (dikunci sementara 10m) | gap (sela 15m) | rest (rehat) | tight (tak muat). */
function slotGrid(date,id,ex,sid,ign,ignLockId){
  const dur=duration(id,ex),shop=hoursFor(date,null);if(!dur||!shop)return[];
  const pool=sid==='any'?eligible(id):eligible(id).filter(p=>p.id===sid);if(!pool.length)return[];
  const buf=Math.max(0,Number(SET.buffer)||0);
  const now=new Date(),min=date===ymd(now)?now.getHours()*60+now.getMinutes()+SET.leadMin:0,out=[];
  const blk=get(KEYS.blocks,[]).filter(k=>k.date===date),bk=bookings().filter(x=>x.date===date&&ACTIVE(x)&&x.id!==ign);
  const lkAll=otherLocks(ignLockId,false).filter(l=>l.date===date);
  for(let t=shop[0];t+dur<=shop[1];t+=SET.slotStep){
    if(t<min)continue;
    const free=pool.filter(p=>freeFor(date,p,t,dur,ign,ignLockId));
    let state='free',lockExp=0;
    if(!free.length){
      const working=pool.filter(p=>hoursFor(date,p));
      const inBooking=p=>bk.some(x=>x.staffId===p.id&&toMin(x.start)<=t&&t<toMin(x.end));
      const locksAt=p=>lkAll.filter(x=>x.staffId===p.id&&toMin(x.start)<=t&&t<toMin(x.end));
      const inLock=p=>locksAt(p).length>0;
      const inGap=p=>buf>0&&(bk.some(x=>x.staffId===p.id&&toMin(x.end)<=t&&t<toMin(x.end)+buf)||lkAll.some(x=>x.staffId===p.id&&toMin(x.end)<=t&&t<toMin(x.end)+Math.max(buf,Number(x.buffer)||0)));
      const inBlock=p=>blk.some(k=>(k.staffId===p.id||k.staffId==='all')&&toMin(k.start)<=t&&t<toMin(k.end));
      if(!working.length)state='booked';
      else if(working.every(p=>inBooking(p)||inLock(p)||inGap(p)||inBlock(p))){
        if(working.some(inBooking))state='booked';
        else if(working.some(inLock)){
          state='locked';
          const exps=working.flatMap(locksAt).map(x=>x.expiresAt);
          if(exps.length)lockExp=Math.min(...exps);
        }else state=working.some(inGap)?'gap':'rest';
      }else{
        state='tight';
      }
    }
    out.push({t:toHHMM(t),state,free:free.length,of:pool.length,lockExp});
  }
  return out;
}
function assign(date,id,ex,start,ign,ignLockId){
  const dur=duration(id,ex),t=toMin(start),free=eligible(id).filter(p=>freeFor(date,p,t,dur,ign,ignLockId));
  if(!free.length)return null;
  const load=pid=>bookings().filter(b=>b.date===date&&b.staffId===pid&&ACTIVE(b)).length;
  return free.sort((a,b)=>load(a.id)-load(b.id))[0].id;
}
function days(id,ex,sid,ign){
  const base=new Date();base.setHours(0,0,0,0);const out=[];
  for(let i=0;i<14;i++){const k=ymd(new Date(base.getTime()+i*DAY));
    if(!hoursFor(k,null)){out.push({date:k,state:'closed'});continue}
    const c=slots(k,id,ex,sid,ign).length;out.push({date:k,state:c===0?'full':c<=3?'few':'ok'})}
  return out;
}
const HARI=['Ahad','Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu'],BULAN=['Jan','Feb','Mac','Apr','Mei','Jun','Jul','Ogo','Sep','Okt','Nov','Dis'];
const fmtTime=s=>{const m=toMin(s),h=Math.floor(m/60);return((h+11)%12+1)+':'+pad(m%60)+(h<12?' PG':' PTG')};
function fmtDay(s){const d=parseYMD(s),t=new Date();t.setHours(0,0,0,0);const n=Math.round((d-t)/DAY);
  return n===0?'Hari ini':n===1?'Esok':n===-1?'Semalam':HARI[d.getDay()]+', '+d.getDate()+' '+BULAN[d.getMonth()]}
const period=s=>{const h=toMin(s)/60;return h<12?'Pagi':h<18?'Petang':'Malam'};
const startDT=b=>{const d=parseYMD(b.date);d.setMinutes(toMin(b.start));return d};
const endDT=b=>{const d=parseYMD(b.date);d.setMinutes(toMin(b.end));return d};
const tierOf=p=>p>=2500?'Platinum':p>=1000?'Gold':p>=500?'Silver':'Bronze';
const genCode=n=>{const c='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<n;i++)s+=c[Math.floor(Math.random()*c.length)];return s};

/* ================= demo data (Studio Raya Edition) ================= */
function seedDemo(force){
  if(!force&&get(KEYS.bookings,null))return;
  const today=new Date();today.setHours(0,0,0,0);
  const D=n=>ymd(new Date(today.getTime()+n*DAY));
  const openDay=(n,dir)=>{let i=n;while(!hoursFor(D(i),null))i+=dir;return i};
  const names=['Hana & Family','Iman','Zara & Adam','Amirul','Danish & Co','Sofia','Nurul Huda','Haziq','Lina','Aiman','Mira & Suami','Farah'];
  const mk=(i,off,sid,id,start,status,x={})=>{const ex=x.extras||[];const s=svc(id);return Object.assign({id:'RY'+(1000+i),code:genCode(4),memberId:'c'+i,name:names[i%names.length],phone:'01'+(2+i%7)+'-555 '+(1000+i),
    serviceId:id,extras:ex,staffId:sid,date:D(off),start,end:toHHMM(toMin(start)+duration(id,ex)),price:priceOf(id,ex),deposit:s?.deposit||0,pay:'counter',payStatus:'none',status,note:'',source:'app',createdAt:Date.now()},x)};
  const me={memberId:'m1',name:'Aisyah',phone:'012-345 6789'};
  let ad=1;while(ad<14&&!hoursFor(D(ad),stf('set1')||STAFF[0]))ad++;
  /* Setiap sesi demo pada hari sama mematuhi jarak 15 minit antara tamat -> mula sesi berikutnya */
  const list=[
    mk(1,openDay(-6,-1),'set1','mini','11:00','done',{...me,extras:['print'],awarded:true}),
    mk(2,openDay(-5,-1),'set2','couple','15:00','done'),
    mk(3,openDay(-4,-1),'set3','family','12:00','done',{...me,awarded:true}),
    mk(4,openDay(-3,-1),'set1','premium','10:00','done'),
    mk(5,openDay(-3,-1),'set2','solo','17:00','cancelled'),
    mk(6,openDay(-2,-1),'set3','kids','14:00','noshow'),
    mk(9,0,'set1','mini','10:00','done',{pay:'duitnow',payStatus:'verified'}),
    mk(10,0,'set1','couple','10:45','arrived',{pay:'duitnow',payStatus:'verified'}), // 10:30 tamat + 15m sela -> 10:45
    mk(11,0,'set1','family','15:00','confirmed',{pay:'duitnow',payStatus:'verified'}),
    mk(12,0,'set2','premium','11:00','confirmed',{pay:'duitnow',payStatus:'verified'}),
    mk(13,0,'set2','solo','14:30','confirmed'),
    mk(14,0,'set2','mini','15:15','pending',{pay:'duitnow',payStatus:'pending'}), // 15:00 tamat + 15m sela -> 15:15
    mk(15,0,'set3','kids','16:00','confirmed'),
    mk(16,0,'set3','couple','18:00','pending',{pay:'duitnow',payStatus:'pending'}),
    mk(17,ad,'set1','family','14:30','confirmed',{...me,extras:['frame'],note:'Tema baju emerald & krim',pay:'duitnow',payStatus:'verified'}),
    mk(18,openDay(2,1),'set2','couple','12:00','confirmed'),
    mk(19,openDay(3,1),'set3','mini','15:00','confirmed'),
    mk(20,openDay(4,1),'set1','premium','11:00','pending',{pay:'duitnow',payStatus:'pending'})
  ];
  saveBookings(list);
  put(KEYS.member,{id:'m1',name:'Aisyah',phone:'012-345 6789',points:640,stamps:3,history:[
    {t:Date.now()-4*DAY,label:'Keluarga Besar',pts:250},
    {t:Date.now()-6*DAY,label:'Mini Raya + Cetakan 4R',pts:145},
    {t:Date.now()-20*DAY,label:'Bonus ahli baharu',pts:100}]});
  put(KEYS.blocks,[{id:'K1',date:D(0),staffId:'all',start:'13:00',end:'14:00',label:'Rehat & Zohor'}]);
}
function award(b){
  if(b.awarded)return;const m=member();
  if(m.id===b.memberId){const pts=Math.round(b.price*SET.pointsPerRM);m.points+=pts;m.stamps=Math.min((m.stamps||0)+1,SET.stampTarget);
    (m.history=m.history||[]).unshift({t:Date.now(),label:(svc(b.serviceId)?.name||b.serviceName||'Sesi Raya'),pts});put(KEYS.member,m)}
  b.awarded=true;
}

function makeQR(str,cls='qr'){
  if(typeof window.qrcode==='function'){
    const q=window.qrcode(0,'M');q.addData(String(str));q.make();
    const n=q.getModuleCount(),pad=2;let r='';
    for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))r+=`<rect x="${x+pad}" y="${y+pad}" width="1.02" height="1.02"/>`;
    return `<svg class="${cls}" viewBox="0 0 ${n+pad*2} ${n+pad*2}" role="img" aria-label="Kod QR ${String(str).replace(/"/g,'')}" shape-rendering="crispEdges"><rect width="${n+pad*2}" height="${n+pad*2}" fill="#fff"/><g fill="#111">${r}</g></svg>`;
  }
  return `<div class="${cls}" style="display:grid;place-items:center;background:#fff;color:#111;font-size:12px;padding:8px;text-align:center">QR tidak dapat dimuat</div>`;
}
function parseQR(raw){
  const t=String(raw||'').trim();if(!t)return{raw:'',id:'',code:'',receiptNo:''};
  const parts=t.split(':').map(x=>x.trim());
  if((parts[0]==='RY'||parts[0]==='BK')&&parts.length>=3)return{raw:t,id:parts[1],code:parts[2],receiptNo:''};
  if(parts[0]==='RES'&&parts.length>=4)return{raw:t,receiptNo:parts[1],id:parts[2],code:parts[3]};
  return{raw:t,id:t,code:t,receiptNo:''};
}
function findBookingByQR(raw){
  const p=parseQR(raw),all=bookings();
  const idU=p.id.toUpperCase(),codeU=p.code.toUpperCase(),rawU=p.raw.toUpperCase();
  return all.find(b=>b.id.toUpperCase()===idU&&b.code.toUpperCase()===codeU)
    ||all.find(b=>b.id.toUpperCase()===idU||b.code.toUpperCase()===codeU)
    ||all.find(b=>b.receiptNo&&b.receiptNo.toUpperCase()===rawU)
    ||all.find(b=>b.id.toUpperCase()===rawU||b.code.toUpperCase()===rawU)
    ||null;
}
function ensureReceipt(b){
  if(!b)return null;
  let changed=false;
  if(!b.receiptNo){const yr=(b.date||'2026').slice(0,4);const num=String(b.id||'').replace(/\D/g,'').slice(-4)||genCode(4);b.receiptNo=`RES-${yr}-${num}`;changed=true}
  if(!b.completedAt){b.completedAt=Date.now();changed=true}
  return changed;
}
const escH=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const moneyRM=n=>'RM'+Number(n||0).toFixed(2);
const fmtDT=ts=>{if(!ts)return'-';const d=new Date(ts);return d.toLocaleDateString('ms-MY',{day:'2-digit',month:'short',year:'numeric'})+', '+d.toLocaleTimeString('ms-MY',{hour:'numeric',minute:'2-digit',hour12:true})};
function receiptItems(b){
  const s=svc(b.serviceId),items=[{label:`${s?s.name:(b.serviceName||b.serviceId)}${s?` (${s.dur} min)`:''}`,price:s?s.price:b.price}];
  (b.extras||[]).forEach(eid=>{const ex=s?.extras?.find(x=>x.id===eid);if(ex)items.push({label:`Tambahan: ${ex.name}`,price:ex.price})});
  return items;
}
function receiptHTML(b){
  ensureReceipt(b);
  const items=receiptItems(b),p=stf(b.staffId),dep=Number(b.deposit||0),bal=Math.max(0,Number(b.price)-dep);
  const payLbl=b.pay==='duitnow'?'DuitNow QR (Disahkan)':'Bayaran di Studio (Tunai / QR)';
  const qrPayload=`RES:${b.receiptNo}:${b.id}:${b.code}`;
  return `<div class="rcp" id="rcpCard">
    <div class="rcp-hd">
      <div class="rcp-brand">studio raya.</div>
      <div class="rcp-tag">RESIT RASMI</div>
      <div class="rcp-sub">Studio Raya Edition, Seksyen 7, Shah Alam · Tel: 03-5510 2026</div>
    </div>
    <div class="rcp-meta">
      <div><span>No. Resit</span><b>${escH(b.receiptNo)}</b></div>
      <div><span>Tarikh Resit</span><b>${escH(fmtDT(b.completedAt))}</b></div>
      <div><span>Status</span><b class="rcp-paid">LUNAS · SELESAI</b></div>
      ${b.checkedInAt?`<div><span>Daftar Masuk (QR)</span><b>${escH(fmtDT(b.checkedInAt))}</b></div>`:''}
    </div>
    <div class="rcp-sec">
      <div class="rcp-row"><span>Pelanggan</span><b>${escH(b.name)}</b></div>
      <div class="rcp-row"><span>Telefon</span><b>${escH(b.phone||'-')}</b></div>
      <div class="rcp-row"><span>Kod Tempahan</span><b>#${escH(b.id)} · ${escH(b.code)}</b></div>
      <div class="rcp-row"><span>Set Studio</span><b>${escH(p?p.name:(b.staffName||b.staffId||'-'))}</b></div>
      <div class="rcp-row"><span>Sesi</span><b>${escH(fmtDay(b.date))}, ${escH(fmtTime(b.start))} – ${escH(fmtTime(b.end))}</b></div>
    </div>
    <div class="rcp-sec">
      <div class="rcp-th"><span>Butiran</span><span>Jumlah</span></div>
      ${items.map(it=>`<div class="rcp-row"><span>${escH(it.label)}</span><b>${moneyRM(it.price)}</b></div>`).join('')}
    </div>
    <div class="rcp-tot">
      <div class="rcp-row rcp-grand"><span>Jumlah Keseluruhan</span><b>${moneyRM(b.price)}</b></div>
      ${dep?`<div class="rcp-row"><span>Deposit</span><b>${moneyRM(dep)}</b></div><div class="rcp-row"><span>Baki Dibayar</span><b>${moneyRM(bal)}</b></div>`:''}
      <div class="rcp-row"><span>Kaedah Bayaran</span><b>${payLbl}</b></div>
    </div>
    <div class="rcp-qr">${makeQR(qrPayload,'rcp-qr-img')}<div><small>Kod pengesahan resit</small><br><b>${escH(b.receiptNo)}</b></div></div>
    <div class="rcp-ft">Terima kasih memilih Studio Raya Edition.<br>Selamat Hari Raya Aidilfitri, Maaf Zahir & Batin!</div>
  </div>`;
}
function receiptText(b){
  ensureReceipt(b);
  const items=receiptItems(b),p=stf(b.staffId),dep=Number(b.deposit||0),bal=Math.max(0,Number(b.price)-dep);
  const lines=[
    'RESIT RASMI — STUDIO RAYA EDITION',
    'Seksyen 7, Shah Alam · 03-5510 2026',
    '--------------------------------',
    `No. Resit: ${b.receiptNo}`,
    `Tarikh: ${fmtDT(b.completedAt)}`,
    `Pelanggan: ${b.name} (${b.phone||'-'})`,
    `Tempahan: #${b.id} · Kod ${b.code}`,
    `Set: ${p?p.name:(b.staffName||b.staffId||'-')}`,
    `Sesi: ${fmtDay(b.date)}, ${fmtTime(b.start)} – ${fmtTime(b.end)}`,
    '--------------------------------',
    ...items.map(it=>`${it.label}: ${moneyRM(it.price)}`),
    '--------------------------------',
    `JUMLAH: ${moneyRM(b.price)}`,
    ...(dep?[`Deposit: ${moneyRM(dep)}`,`Baki Dibayar: ${moneyRM(bal)}`]:[]),
    `Bayaran: ${b.pay==='duitnow'?'DuitNow QR (Disahkan)':'Di Studio'}`,
    'Status: LUNAS · SELESAI',
    '--------------------------------',
    'Terima kasih & Selamat Hari Raya Aidilfitri!'
  ];
  return lines.join('\n');
}
function downloadReceiptPNG(b){
  ensureReceipt(b);
  const items=receiptItems(b),p=stf(b.staffId),dep=Number(b.deposit||0),bal=Math.max(0,Number(b.price)-dep);
  const W=720,M=44;
  let H=620+items.length*38+(dep?72:0)+(b.checkedInAt?32:0);
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;
  const ctx=cv.getContext('2d');
  ctx.fillStyle='#ffffff';ctx.fillRect(0,0,W,H);
  // Header banner
  ctx.fillStyle='#062c22';ctx.fillRect(0,0,W,150);
  ctx.fillStyle='#f5c451';ctx.font='700 15px sans-serif';ctx.textAlign='center';
  ctx.fillText('RESIT RASMI',W/2,44);
  ctx.fillStyle='#ffffff';ctx.font='800 38px sans-serif';
  ctx.fillText('studio raya.',W/2,92);
  ctx.fillStyle='#bdd6cc';ctx.font='400 15px sans-serif';
  ctx.fillText('Studio Raya Edition, Seksyen 7, Shah Alam · 03-5510 2026',W/2,124);
  let y=190;
  const row=(l,v,bold,col)=>{
    ctx.textAlign='left';ctx.fillStyle=bold?'#111827':'#6b7280';ctx.font=(bold?'700 ':'400 ')+'18px sans-serif';ctx.fillText(l,M,y);
    ctx.textAlign='right';ctx.fillStyle=col||'#111827';ctx.font='700 18px sans-serif';ctx.fillText(v,W-M,y);
    y+=32;
  };
  const line=()=>{ctx.strokeStyle='#e5e7eb';ctx.lineWidth=1.5;ctx.setLineDash([6,6]);ctx.beginPath();ctx.moveTo(M,y-10);ctx.lineTo(W-M,y-10);ctx.stroke();ctx.setLineDash([]);y+=18};
  row('No. Resit',b.receiptNo);
  row('Tarikh Resit',fmtDT(b.completedAt));
  if(b.checkedInAt)row('Daftar Masuk (QR)',fmtDT(b.checkedInAt));
  row('Status','LUNAS · SELESAI',false,'#15803d');
  line();
  row('Pelanggan',b.name);
  row('Telefon',b.phone||'-');
  row('Tempahan',`#${b.id} · ${b.code}`);
  row('Set Studio',p?p.name:(b.staffName||b.staffId||'-'));
  row('Sesi',`${fmtDay(b.date)}, ${fmtTime(b.start)} – ${fmtTime(b.end)}`);
  line();
  items.forEach(it=>row(it.label,moneyRM(it.price)));
  line();
  row('Jumlah Keseluruhan',moneyRM(b.price),true,'#062c22');
  if(dep){row('Deposit',moneyRM(dep));row('Baki Dibayar',moneyRM(bal))}
  row('Kaedah Bayaran',b.pay==='duitnow'?'DuitNow QR (Disahkan)':'Di Studio');
  line();
  // Real QR on canvas
  if(typeof window.qrcode==='function'){
    const q=window.qrcode(0,'M');q.addData(`RES:${b.receiptNo}:${b.id}:${b.code}`);q.make();
    const n=q.getModuleCount(),cell=Math.floor(110/n),sz=n*cell,qx=M,qy=y;
    ctx.fillStyle='#f9fafb';ctx.fillRect(qx-8,qy-8,sz+16,sz+16);
    ctx.fillStyle='#111827';
    for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))ctx.fillRect(qx+c*cell,qy+r*cell,cell,cell);
    ctx.textAlign='left';ctx.fillStyle='#6b7280';ctx.font='400 15px sans-serif';
    ctx.fillText('Kod pengesahan resit',qx+sz+24,qy+40);
    ctx.fillStyle='#111827';ctx.font='700 20px sans-serif';
    ctx.fillText(b.receiptNo,qx+sz+24,qy+68);
    y+=sz+36;
  }
  ctx.textAlign='center';ctx.fillStyle='#6b7280';ctx.font='400 15px sans-serif';
  ctx.fillText('Terima kasih memilih Studio Raya Edition.',W/2,H-54);
  ctx.fillText('Selamat Hari Raya Aidilfitri, Maaf Zahir & Batin!',W/2,H-30);
  const a=document.createElement('a');
  a.href=cv.toDataURL('image/png');
  a.download=`${b.receiptNo}.png`;
  document.body.appendChild(a);a.click();a.remove();
}

return {KEYS,LOCK_TTL_MS,get,put,del,bookings,saveBookings,saveServices,resetServices,reloadServices,saveStaff,resetStaff,reloadStaff,holderId,locks,syncLocksFromServer,acquireLock,releaseLock,fmtLockLeft,lockNow,member,DAY,pad,toMin,toHHMM,ymd,parseYMD,svc,stf,ACTIVE,duration,priceOf,eligible,hoursFor,busy,freeFor,slots,slotGrid,assign,days,HARI,BULAN,fmtTime,fmtDay,period,startDT,endDT,tierOf,genCode,seedDemo,award,makeQR,parseQR,findBookingByQR,ensureReceipt,receiptHTML,receiptText,downloadReceiptPNG};
})();
