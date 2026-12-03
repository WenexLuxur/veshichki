/* Мои вещички: хранилище для GitHub Pages.
   Если в config.js заполнены url и key проекта Supabase, аккаунты и картинки
   живут в облаке и видны на всех устройствах. Если нет, сайт хранит всё
   в браузере этого устройства. */
(function(){
  const C=window.VESHI_CFG||{};const url=(C.supabaseUrl||'').replace(/\/+$/,''),key=C.supabaseKey||'';
  if(!url||!key){window.VESHI_STORE=null;return}
  const H={apikey:key,Authorization:'Bearer '+key};
  const rest=(q,o={})=>fetch(url+'/rest/v1/'+q,Object.assign({},o,{headers:Object.assign({},H,{'Content-Type':'application/json'},o.headers||{})})).then(async r=>{if(!r.ok){const e=new Error('db '+r.status);e.code=r.status;throw e}return r.status===204?null:r.text().then(t=>t?JSON.parse(t):null)});
  const enc=encodeURIComponent;
  const db={
    doc(path){const id=path.split('/')[1];return{
      async get(){const rows=await rest('profiles?id=eq.'+enc(id)+'&select=body');const b=rows&&rows[0]&&rows[0].body;return{exists:!!b,data:()=>b}},
      set(body){return rest('profiles',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({id,body})})},
      delete(){return rest('profiles?id=eq.'+enc(id),{method:'DELETE',headers:{Prefer:'return=minimal'}})}}},
    collection(){return{onSnapshot(cb,err){let stop=false,first=true;
      const tick=async()=>{if(stop)return;try{const rows=await rest('profiles?select=id,name:body->>name,pin:body->>pin');cb({docs:rows.map(r=>({id:r.id,data:()=>({name:r.name,pin:r.pin})}))});first=false}catch(e){if(first&&err){err(e);stop=true;return}}if(!stop)setTimeout(tick,document.hidden?60000:20000)};
      tick();return()=>{stop=true}}}}};
  const assets={async upload(blob){const name=Date.now().toString(36)+Math.random().toString(36).slice(2,8)+'.jpg';
    const r=await fetch(url+'/storage/v1/object/img/'+name,{method:'POST',headers:Object.assign({},H,{'Content-Type':blob.type||'image/jpeg','x-upsert':'false'}),body:blob});
    if(!r.ok)throw new Error('upload '+r.status);return{id:name,url:url+'/storage/v1/object/public/img/'+name}}};
  window.VESHI_STORE={db,assets,imgPrefix:url+'/storage/v1/object/public/img/'};
})();
