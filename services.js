/* Studio Demo — data kedai. Ubah servis, staf, waktu operasi & ganjaran di sini. */
window.SHOP_SERVICES=[
 {id:'cut',cat:'Rambut',name:'Potong Rambut',desc:'Potong & gaya ikut bentuk muka.',price:35,dur:45,icon:'scissors',popular:true,tag:'PALING LARIS',staff:['aina','faris'],extras:[{id:'wash',name:'Cuci rambut',price:10,dur:15},{id:'tonic',name:'Tonik kulit kepala',price:15,dur:10}]},
 {id:'color',cat:'Rambut',name:'Warna Rambut',desc:'Warna penuh dengan rundingan warna, termasuk cuci.',price:150,dur:120,icon:'drop',deposit:50,popular:true,staff:['aina'],extras:[{id:'keratin',name:'Rawatan keratin',price:40,dur:20}]},
 {id:'beard',cat:'Grooming',name:'Trim Janggut',desc:'Trim, bentuk dan tuala panas.',price:20,dur:20,icon:'comb',staff:['faris'],extras:[{id:'hot',name:'Tuala panas tambahan',price:5,dur:5}]},
 {id:'facial',cat:'Spa',name:'Facial Asas',desc:'Cuci, scrub, masker dan urut muka.',price:90,dur:60,icon:'leaf',tag:'BARU',popular:true,staff:['mei'],extras:[{id:'eye',name:'Masker mata',price:15,dur:10}]},
 {id:'mani',cat:'Kuku',name:'Manicure',desc:'Bentuk, cuticle dan warna pilihan.',price:45,dur:40,icon:'sparkle',staff:['mei'],extras:[{id:'gel',name:'Gel polish',price:20,dur:15}]}
];
window.SHOP_STAFF=[
 {id:'aina',name:'Aina',role:'Senior Stylist',color:'#E1649B',off:[0]},
 {id:'faris',name:'Faris',role:'Barber',color:'#2F8FD0',off:[1]},
 {id:'mei',name:'Mei',role:'Terapis Spa',color:'#5E9E2E',off:[]}
];
window.SHOP_SETTINGS={hours:{0:null,1:['10:00','20:00'],2:['10:00','20:00'],3:['10:00','20:00'],4:['10:00','20:00'],5:['10:00','22:00'],6:['09:00','22:00']},
 slotStep:15,buffer:10,leadMin:60,maxDays:30,cancelHours:24,anyStaff:true,stampTarget:8,pointsPerRM:1,holidays:['2026-12-25'],duitnowName:'STUDIO DEMO ENTERPRISE'};
window.SHOP_REWARDS=[{id:'free',name:'Servis percuma',desc:'Kad cap penuh (8/8)',stamps:true},{id:'rm10',name:'Diskaun RM10',cost:300},{id:'wash',name:'Cuci rambut percuma',cost:200},{id:'scalp',name:'Rawatan kulit kepala',cost:500}];

/* Tetapan yang disimpan oleh admin (localStorage) menindih nilai di atas */
try{Object.assign(window.SHOP_SETTINGS,JSON.parse(localStorage.getItem('bk-settings-v1')||'{}'))}catch(e){}

/* ================= BK: enjin dikongsi app & admin ================= */
window.BK=(function(){
const SV=window.SHOP_SERVICES,STAFF=window.SHOP_STAFF,SET=window.SHOP_SETTINGS;
/* ================= storage ================= */
const MEM={};
const get=(k,f)=>{try{const v=localStorage.getItem(k);if(v!=null)return JSON.parse(v)}catch(e){}return k in MEM?MEM[k]:f};
const put=(k,v)=>{MEM[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const del=k=>{delete MEM[k];try{localStorage.removeItem(k)}catch(e){}};
const bookings=()=>get('bk-bookings-v1',[]);
const saveBookings=l=>put('bk-bookings-v1',l);
const member=()=>get('bk-member-v1',{id:'m1',name:'Aisyah',phone:'012-345 6789',points:0,stamps:0,history:[]});

/* ================= slot engine ================= */
const DAY=864e5,pad=n=>String(n).padStart(2,'0');
const toMin=s=>{const[h,m]=s.split(':').map(Number);return h*60+m};
const toHHMM=m=>pad(Math.floor(m/60))+':'+pad(m%60);
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parseYMD=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const svc=id=>SV.find(s=>s.id===id);
const stf=id=>STAFF.find(s=>s.id===id);
const ACTIVE=b=>b.status!=='cancelled'&&b.status!=='noshow';
const duration=(id,ex)=>{const s=svc(id);return s?s.dur+(ex||[]).reduce((t,e)=>t+((s.extras||[]).find(x=>x.id===e)?.dur||0),0):0};
const priceOf=(id,ex)=>{const s=svc(id);return s?s.price+(ex||[]).reduce((t,e)=>t+((s.extras||[]).find(x=>x.id===e)?.price||0),0):0};
const eligible=id=>{const s=svc(id);return STAFF.filter(p=>!s?.staff?.length||s.staff.includes(p.id))};
function hoursFor(date,p){
  if(SET.holidays.includes(date))return null;
  const dow=parseYMD(date).getDay();
  if(p&&p.off.includes(dow))return null;
  const h=SET.hours[dow];return h?[toMin(h[0]),toMin(h[1])]:null;
}
function busy(date,sid,ign){
  const a=bookings().filter(b=>b.date===date&&b.staffId===sid&&ACTIVE(b)&&b.id!==ign).map(b=>[toMin(b.start),toMin(b.end)+SET.buffer]);
  const k=get('bk-blocks-v1',[]).filter(x=>x.date===date&&(x.staffId===sid||x.staffId==='all')).map(x=>[toMin(x.start),toMin(x.end)]);
  return a.concat(k);
}
function freeFor(date,p,t,dur,ign){
  const h=hoursFor(date,p);if(!h||t<h[0]||t+dur>h[1])return false;
  return !busy(date,p.id,ign).some(([s,e])=>t<e&&s<t+dur);
}
function slots(date,id,ex,sid,ign){
  const dur=duration(id,ex),shop=hoursFor(date,null);if(!dur||!shop)return[];
  const pool=sid==='any'?eligible(id):eligible(id).filter(p=>p.id===sid);
  const now=new Date(),min=date===ymd(now)?now.getHours()*60+now.getMinutes()+SET.leadMin:0,out=[];
  for(let t=shop[0];t+dur<=shop[1];t+=SET.slotStep){if(t>=min&&pool.some(p=>freeFor(date,p,t,dur,ign)))out.push(toHHMM(t))}
  return out;
}
/* Semua slot pada tarikh itu dengan status: free | booked (ditempah) | rest (rehat/disekat) | tight (tak cukup masa). Slot lepas tidak dimasukkan. */
function slotGrid(date,id,ex,sid,ign){
  const dur=duration(id,ex),shop=hoursFor(date,null);if(!dur||!shop)return[];
  const pool=sid==='any'?eligible(id):eligible(id).filter(p=>p.id===sid);if(!pool.length)return[];
  const now=new Date(),min=date===ymd(now)?now.getHours()*60+now.getMinutes()+SET.leadMin:0,out=[];
  const blk=get('bk-blocks-v1',[]).filter(k=>k.date===date),bk=bookings().filter(x=>x.date===date&&ACTIVE(x)&&x.id!==ign);
  for(let t=shop[0];t+dur<=shop[1];t+=SET.slotStep){
    if(t<min)continue;
    const free=pool.filter(p=>freeFor(date,p,t,dur,ign));
    let state='free';
    if(!free.length){
      /* Kenapa tidak boleh: ditempah (ada temujanji pada masa ini), rehat (blok), atau tak muat (tempoh servis bertembung kemudian) */
      const working=pool.filter(p=>hoursFor(date,p));
      const at=(p,kind)=>kind==='bk'
        ?bk.some(x=>x.staffId===p.id&&toMin(x.start)<=t&&t<toMin(x.end))
        :blk.some(k=>(k.staffId===p.id||k.staffId==='all')&&toMin(k.start)<=t&&t<toMin(k.end));
      state=!working.length?'booked':working.every(p=>at(p,'bk')||at(p,'blk'))?(working.some(p=>at(p,'bk'))?'booked':'rest'):'tight';
    }
    out.push({t:toHHMM(t),state,free:free.length,of:pool.length});
  }
  return out;
}
function assign(date,id,ex,start,ign){
  const dur=duration(id,ex),t=toMin(start),free=eligible(id).filter(p=>freeFor(date,p,t,dur,ign));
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

/* ================= demo data ================= */
function seedDemo(force){
  if(!force&&get('bk-bookings-v1',null))return;
  const today=new Date();today.setHours(0,0,0,0);
  const D=n=>ymd(new Date(today.getTime()+n*DAY));
  const openDay=(n,dir)=>{let i=n;while(!hoursFor(D(i),null))i+=dir;return i};
  const names=['Hana','Iman','Zara','Amir','Danish','Sofia','Nurul','Haziq','Lina','Aiman','Mira','Farah'];
  const mk=(i,off,sid,id,start,status,x={})=>{const ex=x.extras||[];return Object.assign({id:'B'+(1000+i),code:genCode(4),memberId:'c'+i,name:names[i%names.length],phone:'01'+(2+i%7)+'-555 '+(1000+i),
    serviceId:id,extras:ex,staffId:sid,date:D(off),start,end:toHHMM(toMin(start)+duration(id,ex)),price:priceOf(id,ex),deposit:0,pay:'counter',payStatus:'none',status,note:'',source:'app',createdAt:Date.now()},x)};
  const me={memberId:'m1',name:'Aisyah',phone:'012-345 6789'};
  let ad=1;while(!hoursFor(D(ad),stf('aina')))ad++;
  const list=[
    mk(1,openDay(-6,-1),'aina','cut','11:00','done',{...me,extras:['wash'],awarded:true}),mk(2,openDay(-5,-1),'faris','beard','15:00','done'),
    mk(3,openDay(-4,-1),'mei','facial','12:00','done',{...me,awarded:true}),mk(4,openDay(-3,-1),'aina','color','10:00','done'),
    mk(5,openDay(-3,-1),'faris','cut','17:00','cancelled'),mk(6,openDay(-2,-1),'mei','mani','14:00','noshow'),
    mk(9,0,'aina','cut','10:00','done'),mk(10,0,'faris','beard','11:00','arrived'),mk(11,0,'mei','facial','15:00','confirmed'),
    mk(12,0,'aina','color','14:00','confirmed',{deposit:50}),mk(13,0,'faris','cut','16:30','confirmed'),
    mk(14,0,'mei','mani','18:00','pending',{pay:'duitnow',payStatus:'pending'}),
    mk(15,ad,'aina','cut','14:30','confirmed',{...me,extras:['wash'],note:'Nak gaya pendek'}),
    mk(16,openDay(3,1),'faris','cut','12:00','confirmed'),mk(17,openDay(4,1),'mei','facial','15:00','confirmed'),mk(18,openDay(5,1),'aina','color','11:00','pending')
  ];
  saveBookings(list);
  put('bk-member-v1',{id:'m1',name:'Aisyah',phone:'012-345 6789',points:1250,stamps:5,history:[
    {t:Date.now()-2*DAY,label:'Facial Asas',pts:90},{t:Date.now()-5*DAY,label:'Potong Rambut + Cuci',pts:45},{t:Date.now()-20*DAY,label:'Bonus ahli baharu',pts:100}]});
  put('bk-blocks-v1',[{id:'K1',date:D(0),staffId:'all',start:'13:00',end:'14:00',label:'Rehat'}]);
}
function award(b){
  if(b.awarded)return;const m=member();
  if(m.id===b.memberId){const pts=Math.round(b.price*SET.pointsPerRM);m.points+=pts;m.stamps=Math.min((m.stamps||0)+1,SET.stampTarget);
    (m.history=m.history||[]).unshift({t:Date.now(),label:svc(b.serviceId).name,pts});put('bk-member-v1',m)}
  b.awarded=true;
}

return {get,put,del,bookings,saveBookings,member,DAY,pad,toMin,toHHMM,ymd,parseYMD,svc,stf,ACTIVE,duration,priceOf,eligible,hoursFor,busy,freeFor,slots,slotGrid,assign,days,HARI,BULAN,fmtTime,fmtDay,period,startDT,endDT,tierOf,genCode,seedDemo,award};
})();
