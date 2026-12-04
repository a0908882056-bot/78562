/* Replace this adapter with Firebase Auth + Cloud Firestore in the integration phase. */
(() => {
  'use strict';
  const KEY='ncu-restroom-demo-v1';
  const weekdays={mon:[['07:00','22:00']],tue:[['07:00','22:00']],wed:[['07:00','22:00']],thu:[['07:00','22:00']],fri:[['07:00','22:00']],sat:[['08:00','18:00']],sun:[]};
  const base=[
    ['g-01','游藝館一樓廁所','游藝館','1F',24.96876,121.19034,{accessible:true,genderNeutral:false,babyChanging:true,ostomate:false,bidet:false},'南側入口旁'],
    ['l-01','圖書館二樓廁所','圖書館','2F',24.96806,121.19422,{accessible:true,genderNeutral:true,babyChanging:false,ostomate:true,bidet:true},'閱覽區東側'],
    ['a-01','行政大樓一樓廁所','行政大樓','1F',24.96876,121.19487,{accessible:true,genderNeutral:false,babyChanging:true,ostomate:false,bidet:false},'大廳服務台旁'],
    ['s-01','教學研究綜合大樓 A 棟','教學研究綜合大樓','2F',24.96998,121.19319,{accessible:true,genderNeutral:false,babyChanging:false,ostomate:false,bidet:true},'A 棟中庭'],
    ['s-02','教學研究綜合大樓 B 棟','教學研究綜合大樓','B1',24.97043,121.19412,{accessible:false,genderNeutral:true,babyChanging:false,ostomate:false,bidet:false},'B 棟地下連通道'],
    ['c-01','志希館三樓廁所','志希館','3F',24.97242,121.19453,{accessible:true,genderNeutral:false,babyChanging:false,ostomate:false,bidet:true},'電梯出口左側'],
    ['t-01','體育館一樓廁所','體育館','1F',24.96591,121.19283,{accessible:true,genderNeutral:false,babyChanging:true,ostomate:true,bidet:false},'觀眾入口旁'],
    ['d-01','女十四舍公共廁所','女十四舍','1F',24.97145,121.18806,{accessible:true,genderNeutral:false,babyChanging:false,ostomate:false,bidet:false},'交誼廳旁'],
    ['e-01','工程五館四樓廁所','工程五館','4F',24.96920,121.19745,{accessible:false,genderNeutral:false,babyChanging:false,ostomate:false,bidet:true},'東側電梯旁'],
    ['m-01','教研大樓 C 棟廁所','教學研究綜合大樓','5F',24.97005,121.19257,{accessible:true,genderNeutral:true,babyChanging:false,ostomate:false,bidet:false},'C 棟西側']
  ];
  const createSeed=()=>({toilets:base.map((v,i)=>({id:v[0],name:v[1],building:v[2],floor:v[3],latitude:v[4],longitude:v[5],facilities:v[6],description:v[7],openingHours:structuredClone(weekdays),temporaryStatus:i===6?{closed:true,reason:'設備維護中',startAt:new Date(Date.now()-3600000).toISOString(),endAt:new Date(Date.now()+86400000).toISOString()}:null,isActive:true,source:'課程展示資料（模擬）',createdAt:new Date(Date.now()-86400000*20).toISOString(),updatedAt:new Date(Date.now()-86400000*(i%5+1)).toISOString(),updatedBy:'展示管理員'})),reports:[{id:'r-demo-1',category:'facility_error',toiletId:'l-01',location:null,details:'圖書館二樓東側的免治馬桶目前無法使用，請協助確認。',status:'pending',submittedAt:new Date(Date.now()-3600000*6).toISOString(),reviewedAt:null,reviewedBy:null,reviewNote:null}],auditLogs:[{id:'a-demo-1',entityType:'toilet',entityId:'l-01',action:'update',actorUid:'demo-admin',actorEmail:'管理員展示帳號',createdAt:new Date(Date.now()-86400000).toISOString(),summary:'更新設施資訊：免治馬桶狀態',changedFields:['facilities.bidet']}]});
  const read=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));if(v&&Array.isArray(v.toilets))return v}catch{}const v=createSeed();localStorage.setItem(KEY,JSON.stringify(v));return v};
  const write=(v)=>{localStorage.setItem(KEY,JSON.stringify(v));return true};
  const clone=(x)=>JSON.parse(JSON.stringify(x));
  const id=(prefix)=>`${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,7)}`;
  const actor=()=>JSON.parse(sessionStorage.getItem('ncu-demo-user')||'null')||{uid:'demo-admin',email:'管理員展示帳號'};
  const log=(db,entityType,entityId,action,summary,changedFields=[])=>db.auditLogs.unshift({id:id('audit'),entityType,entityId,action,actorUid:actor().uid,actorEmail:actor().email,createdAt:new Date().toISOString(),summary,changedFields});
  const service={
    async getToilets(){return clone(read().toilets)},
    async saveToilet(input){const db=read(),now=new Date().toISOString();let item=db.toilets.find(t=>t.id===input.id),action=item?'update':'create';if(item){const changed=Object.keys(input).filter(k=>JSON.stringify(item[k])!==JSON.stringify(input[k]));Object.assign(item,input,{updatedAt:now,updatedBy:actor().email});log(db,'toilet',item.id,action,`更新廁所資料：${item.name}`,changed)}else{item={...input,id:id('toilet'),isActive:true,source:'管理端新增（模擬）',createdAt:now,updatedAt:now,updatedBy:actor().email};db.toilets.push(item);log(db,'toilet',item.id,action,`新增廁所：${item.name}`,Object.keys(input))}write(db);return clone(item)},
    async deactivateToilet(toiletId){const db=read(),t=db.toilets.find(x=>x.id===toiletId);if(!t)return false;t.isActive=false;t.updatedAt=new Date().toISOString();t.updatedBy=actor().email;log(db,'toilet',t.id,'deactivate',`停用廁所：${t.name}`,['isActive']);write(db);return true},
    async submitReport(payload){const db=read(),report={...payload,id:id('report'),status:'pending',submittedAt:new Date().toISOString(),reviewedAt:null,reviewedBy:null,reviewNote:null};db.reports.unshift(report);write(db);return clone(report)},
    async getReports(){return clone(read().reports)},
    async reviewReport(reportId,status,note){const db=read(),r=db.reports.find(x=>x.id===reportId);if(!r)return false;r.status=status;r.reviewNote=note||'';r.reviewedAt=new Date().toISOString();r.reviewedBy=actor().email;if(status==='approved'&&r.toiletId){const t=db.toilets.find(x=>x.id===r.toiletId);if(t){if(r.category==='temporary_closure')t.temporaryStatus={closed:true,reason:r.details||'依回報暫停開放',startAt:r.submittedAt,endAt:new Date(Date.now()+86400000).toISOString()};if(r.category==='location_error'&&r.location){t.latitude=r.location.latitude;t.longitude=r.location.longitude}t.updatedAt=new Date().toISOString();t.updatedBy=actor().email}}log(db,'report',r.id,status==='approved'?'approve':'reject',`${status==='approved'?'核准':'駁回'}回報：${r.category}`,['status','reviewNote']);write(db);return true},
    async getAuditLogs(){return clone(read().auditLogs).sort((a,b)=>b.createdAt.localeCompare(a.createdAt))},
    async importToilets(items){const db=read(),ids=new Set(db.toilets.map(t=>t.id)),added=[];for(const item of items){const incomingId=item.id||id('toilet');if(ids.has(incomingId))throw Error(`重複 ID：${incomingId}`);ids.add(incomingId);const now=new Date().toISOString();added.push({...item,id:incomingId,isActive:true,source:'CSV 匯入（模擬）',createdAt:now,updatedAt:now,updatedBy:actor().email})}db.toilets.push(...added);for(const t of added)log(db,'toilet',t.id,'create',`CSV 匯入廁所：${t.name}`,Object.keys(t));write(db);return added.length},
    async resetDemo(){localStorage.removeItem(KEY);return read()}
  };
  window.RestroomData=service;
})();
