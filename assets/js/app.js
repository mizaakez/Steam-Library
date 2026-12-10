const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const P={"Minecraft":"com.mojang.minecraftpe","Roblox":"com.roblox.client","Genshin Impact":"com.miHoYo.GenshinImpact","PUBG Mobile":"com.tencent.ig","Call of Duty Mobile":"com.activision.callofduty.shooter","Free Fire":"com.dts.freefireth","Clash of Clans":"com.supercell.clashofclans","Clash Royale":"com.supercell.clashroyale","Brawl Stars":"com.supercell.brawlstars","Among Us":"com.innersloth.spacemafia","Subway Surfers":"com.kiloo.subwaysurf","Mobile Legends":"com.mobile.legends","Terraria":"com.and.games505.TerrariaPaid","Steam":"com.valvesoftware.android.steam.community"};
Object.assign(P,{"Honkai: Star Rail":"com.HoYoverse.hkrpgoversea","Zenless Zone Zero":"com.HoYoverse.Nap","Candy Crush Saga":"com.king.candycrushsaga","Geometry Dash":"com.robtopx.geometryjump","Stardew Valley":"com.chucklefish.stardewvalley","Pokémon GO":"com.nianticlabs.pokemongo","Pokémon UNITE":"com.pokemon.unite","8 Ball Pool":"com.miniclip.eightballpool","Coin Master":"com.moonactive.coinmaster","Hill Climb Racing":"com.fingersoft.hillclimb","Plants vs. Zombies 2":"com.ea.game.pvz2_row","Standoff 2":"com.axlebolt.standoff2","Blockman GO":"com.sandboxol.blockymods","Granny":"com.dvloper.granny","GTA San Andreas":"com.rockstargames.gtasa","GTA III":"com.rockstargames.gta3","GTA Vice City":"com.rockstargames.gtavc","Temple Run 2":"com.imangi.templerun2","Discord":"com.discord","Asphalt 9":"com.gameloft.android.ANMP.GloftA9HM","Cookie Run Kingdom":"com.devsisters.ck","Angry Birds 2":"com.rovio.baba","Fruit Ninja":"com.halfbrick.fruitninjafree"});
let S={games:[],open:{},user:'Guest'};
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('steamlib',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function load(){try{const d=await idb();const v=await new Promise((ok,no)=>{const q=d.transaction('k').objectStore('k').get('s');q.onsuccess=()=>ok(q.result);q.onerror=no});if(v)S=v}catch(e){try{const v=localStorage.getItem('s');if(v)S=JSON.parse(v)}catch(e){}}}
async function save(){try{const d=await idb();d.transaction('k','readwrite').objectStore('k').put(S,'s')}catch(e){try{localStorage.setItem('s',JSON.stringify(S))}catch(e){}}}
function toast(t){snd('n');const e=$('#toast');e.style.top=$('#dlg').classList.contains('on')?'calc(4px + env(safe-area-inset-top,0px))':'';e.textContent=t;e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',2600)}
/* single tap = launch, scrolling never taps, long press = options */
function press(el,tap,hold){let x,y,t,done;const stop=()=>clearTimeout(t);
 el.addEventListener('pointerdown',e=>{x=e.clientX;y=e.clientY;done=false;stop();t=setTimeout(()=>{done=true;navigator.vibrate&&navigator.vibrate(20);hold()},500)});
 el.addEventListener('pointermove',e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>8){stop();done=true}});
 el.addEventListener('pointerup',()=>{stop();if(!done){done=true;tap()}});
 el.addEventListener('pointercancel',()=>{stop();done=true});
 el.addEventListener('contextmenu',e=>e.preventDefault())}
const find=id=>S.games.find(g=>g.id===id);
function launch(g){snd('go');if(!g.pkg){toast('Hold the game and set its app package first');return}
 g.last=Date.now();g.plays=(g.plays||0)+1;S.cur={id:g.id,t:g.last};save();render();
 if(window.Android){if(!Android.launch(g.pkg))toast('That app isn’t installed');return}
 toast('Launching '+g.name+'…');
 const fb=encodeURIComponent('https://play.google.com/store/apps/details?id='+g.pkg);
 location.href='intent:#Intent;action=android.intent.action.MAIN;category=android.intent.category.LAUNCHER;package='+g.pkg+';S.browser_fallback_url='+fb+';end'}
const ico=g=>g.icon?`<img src="${g.icon}">`:`<i>${esc((g.name[0]||'?').toUpperCase())}</i>`;
const hue=n=>{let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))%360;return h};
const born=g=>+String(g.id).slice(0,13)||0,isNew=g=>!g.plays&&born(g)>1e12&&Date.now()-born(g)<14*864e5;
const tile=g=>`<div class="tile" data-id="${g.id}">${g.cover?`<img src="${g.cover}">`:g.icon?`<div class="ac"><div class="bg" style="background-image:url('${g.icon}')"></div><img src="${g.icon}"><b>${esc(g.name)}</b></div>`:`<div class="ph" style="background:linear-gradient(160deg,hsl(${hue(g.name)} 55% 38%),hsl(${hue(g.name)} 60% 14%))">${esc(g.name)}</div>`}${g.fav?'<b class="st">★</b>':''}${isNew(g)?'<span class="nl">NEW TO LIBRARY</span>':''}</div>`;
const fmt=ms=>{const m=Math.round(ms/60000);return m>=60?Math.floor(m/60)+'h '+m%60+'m':m+'m'};
function settle(){const c=S.cur;if(!c)return;S.cur=null;const g=find(c.id),dt=Date.now()-c.t;if(g&&dt>5000&&dt<216e5){g.ms=(g.ms||0)+dt;g.sum={t:Date.now(),ms:dt};g.sumx=0}save();render()}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)settle()});
const go=u=>{const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove()};
let V=null,H=[null],hi=0,INF={},ANIM=0,TAB={},CACHE={},PEND={};
const isOff=()=>S.st=='off'||S.st=='inv';const STN={on:'Online',away:'Away',inv:'Invisible',off:'Offline'};
let INST=null;const notInst=g=>INST&&g.pkg&&!INST.has(g.pkg);function loadInst(){try{if(window.Android){INST=new Set(getApps().map(a=>a.pkg));render()}}catch(e){}}const nav=id=>{if(H[hi]!==id){H=H.slice(0,hi+1);H.push(id);hi++}V=id;ANIM=1;render();$('#main').scrollTop=0};
const fmtL=ms=>{const m=Math.round(ms/60000);return m<1?'Less than a minute':m<60?m+' minute'+(m==1?'':'s'):(m/60).toFixed(1).replace(/\.0$/,'')+' hours'};
const SL={store:i=>`https://store.steampowered.com/app/${i}`,dlc:i=>`https://store.steampowered.com/dlc/${i}/`,hub:i=>`https://steamcommunity.com/app/${i}`,disc:i=>`https://steamcommunity.com/app/${i}/discussions/`,guides:i=>`https://steamcommunity.com/app/${i}/guides/`,ws:i=>`https://steamcommunity.com/app/${i}/workshop/`,sup:i=>`https://help.steampowered.com/en/wizard/HelpWithGame/?appid=${i}`};
const IN=new Set(['store','dlc','hub','disc','guides','ws']);
function openLk(g,k){
 if(!g.appid){finderDlg(g,k);return}
 if(IN.has(k)){TAB[g.id]=TAB[g.id]==k?null:k;ANIM=0;render();if(TAB[g.id])setTimeout(()=>{const t=$('.tabs');t&&t.scrollIntoView({behavior:'smooth',block:'start'})},60);return}
 go(SL[k](g.appid))}
function askApp(g,k){finderDlg(g,k)}
function linkApp(g,id,k){g.appid=id;g.det=null;g.heroTried=0;g.hero=g.heroCustom?g.hero:'';save();close();toast('Linked to Steam App ID '+id);render();if(INF[g.id])loadDet(g);if(k)openLk(g,k)}
/* App ID finder: search Steam by name, tap a result to get its App ID */
/* v15: Steam artwork resolver. Newer games use hashed asset paths, so ask Steam's store API for the real URLs */
const ASSET_CACHE={},DCACHE={},SA='https://shared.steamstatic.com/store_item_assets/',LG='https://cdn.cloudflare.steamstatic.com/steam/apps/';
const HOSTS=['https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/','https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/','https://cdn.cloudflare.steamstatic.com/steam/apps/','https://cdn.akamai.steamstatic.com/steam/apps/','https://cdn.fastly.steamstatic.com/steam/apps/'];
const mk=(id,names)=>{const o=[];for(const n of names)for(const h of HOSTS)o.push(h+id+'/'+n);return o};
async function steamAssets(ids){
 const need=[...new Set(ids.map(Number))].filter(i=>i&&!(ASSET_CACHE[i]&&ASSET_CACHE[i].ok));
 if(need.length){let got=0;try{
  const j=await jget('https://api.steampowered.com/IStoreBrowseService/GetItems/v1?input_json='+encodeURIComponent(JSON.stringify({ids:need.map(a=>({appid:a})),context:{language:'english',country_code:'US'},data_request:{include_assets:true}})));
  for(const it of(((j||{}).response||{}).store_items)||[]){
   if(!it.appid)continue;const a=it.assets||{},fmt=a.asset_url_format,f=n=>n&&fmt?SA+fmt.split('${FILENAME}').join(n):'';
   got++;ASSET_CACHE[it.appid]={ok:1,type:it.type,name:it.name,cover:f(a.library_capsule_2x)||f(a.library_capsule),hero:f(a.library_hero),hero2:f(a.library_hero_2x),logo:f(a.library_logo)||f(a.library_logo_2x),ico:a.community_icon?'https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/apps/'+it.appid+'/'+String(a.community_icon).replace(/\.jpg$/,'')+'.jpg':'',header:f(a.header),cap:f(a.main_capsule),small:f(a.small_capsule)}}
  }catch(e){}
  /* never cache a failed lookup: a flaky first request must not blank a game's art forever */
  need.forEach(i=>{if(!ASSET_CACHE[i])ASSET_CACHE[i]={ok:0}})}
 return ids.map(i=>ASSET_CACHE[+i]||{})}
/* second source: appdetails (header, capsule, background) */
async function appD(id){if(DCACHE[id])return DCACHE[id];let r={};try{const j=await jget('https://store.steampowered.com/api/appdetails?appids='+id+'&l=english'),d=j&&j[id]&&j[id].data;if(d){r={header:d.header_image,cap:d.capsule_imagev5||d.capsule_image,bg:d.background_raw||d.background};DCACHE[id]=r}}catch(e){}return r}
async function artUrls(id){const A=(await steamAssets([id]))[0]||{};let D={};if(!A.header||!A.hero)D=await appD(id);
 return{hero:[A.hero,A.hero2,...mk(id,['library_hero.jpg','library_hero_2x.jpg','page_bg_generated_v6b.jpg'])].filter(Boolean),
  cover:[A.cover,...mk(id,['library_600x900_2x.jpg','library_600x900.jpg','portrait.png'])].filter(Boolean),
  ico:A.ico||'',logo:[A.logo,...[A.hero,A.hero2,A.cover].filter(Boolean).flatMap(u=>{const b=u.replace(/[^\/?]*(\?.*)?$/,''),q=(u.match(/\?.*$/)||[''])[0];return[b+'logo_2x.png'+q,b+'logo.png'+q]}),...mk(id,['logo.png','logo_2x.png','library_logo.png'])].filter(Boolean),
  header:[A.header,D.header,D.cap,...mk(id,['header.jpg','capsule_616x353.jpg'])].filter(Boolean)}}
/* icon: Steam community icon if known, else the game's logo on a darkened banner crop (a squeezed cover looks like mush at 64px) */
const imgEl=u=>new Promise(ok=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>ok(i);i.onerror=()=>ok(null);setTimeout(()=>ok(null),7000);i.src=u});
async function mkIcon(U,hero,cover){try{
 if(U.ico){const r=await fromUrl(U.ico,128,128,'image/jpeg');if(r)return r}
 const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
 const bg=await imgEl(hero||cover);if(!bg)return '';
 const s=Math.max(128/bg.width,128/bg.height),w=bg.width*s,h=bg.height*s;x.drawImage(bg,(128-w)/2,(128-h)/2,w,h);x.fillStyle='rgba(8,12,18,.55)';x.fillRect(0,0,128,128);
 let lg=null;for(const u of U.logo.slice(0,6)){if(await loads(u)){lg=await imgEl(u);if(lg)break}}
 if(lg){const k=Math.min(112/lg.width,64/lg.height),lw=lg.width*k,lh=lg.height*k;x.shadowColor='#000';x.shadowBlur=6;x.drawImage(lg,(128-lw)/2,(128-lh)/2,lw,lh)}
 return c.toDataURL('image/png')}catch(e){return ''}}
const firstLoad=async L=>{const seen=new Set();for(const u of L){if(!u||seen.has(u))continue;seen.add(u);if(await loads(u))return u}return ''};
const PH='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 231 87"><rect width="231" height="87" fill="#25303d"/><path d="M70 62l30-34 18 22 12-14 31 26z" fill="#33414f"/><circle cx="92" cy="30" r="6" fill="#3d4d5e"/></svg>');
/* image fallback chain: try every known URL for this app, then a neutral placeholder (never an empty gap) */
async function imgNext(img,id,kind){
 if(!img._L){img._n=0;try{const A=(await steamAssets([id]))[0]||{},D=A.header&&A.small?{}:await appD(id);
  const sm=kind=='sm';img._L=[...(sm?[A.small,A.cap,A.header,D.cap,D.header]:[A.header,D.header,A.cap,D.cap]),...mk(id,sm?['capsule_231x87.jpg','capsule_184x69.jpg','capsule_sm_120.jpg','header.jpg']:['header.jpg','capsule_616x353.jpg'])].filter(Boolean)}catch(e){img._L=[]}}
 const cur=img.currentSrc||img.src;let u;while((u=img._L[img._n++])&&u===cur);
 if(u){img.src=u}else{img.onerror=null;img.src=PH;img.classList.add('noart')}}
const hdrFix=(img,id)=>imgNext(img,id,'hd'),smFix=(img,id)=>imgNext(img,id,'sm');
function finder(el,name,pick){
 el.innerHTML=`<div class="fdr"><input type="text" id="fdq" placeholder="Search Steam by game name" value="${esc(name)}" autocomplete="off"><button class="btn b" data-fd="go">SEARCH</button></div><div id="fdr" class="fdl"></div>`;
 let t,tok=0;
 const run=async()=>{const q=$('#fdq').value.trim(),r=$('#fdr'),my=++tok;if(!r)return;if(!q){r.innerHTML='';return}r.innerHTML='<div class="tl">Searching Steam…</div>';
  try{const j=await jget(`https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(q)}&cc=us&l=en`);if(my!=tok||!$('#fdr'))return;const L0=(j.items||[]).slice(0,10),AA=await steamAssets(L0.map(i=>+i.id));if(my!=tok||!$('#fdr'))return;
   const L=L0.map((i,k)=>({i,A:AA[k]||{}})).sort((x,y)=>((x.A.type||0)!==0)-((y.A.type||0)!==0));
   $('#fdr').innerHTML=L.length?L.map(({i,A})=>`<div class="fdi" data-fid="${+i.id}"><img src="${esc(i.tiny_image||A.small||SA+'steam/apps/'+(+i.id)+'/capsule_231x87.jpg')}" onerror="smFix(this,${+i.id})"><div><b>${esc(i.name)}</b><span>App ID ${+i.id}${A.type?' · DLC, add-on or tool':''}</span></div><u>SELECT</u></div>`).join(''):'<div class="tl">No results. Try a shorter name.</div>'}
  catch(e){if(my==tok&&$('#fdr'))$('#fdr').innerHTML='<div class="tl">Couldn’t reach Steam. Check your connection, or paste the App ID.</div>'}};
 $('#fdq').oninput=()=>{clearTimeout(t);t=setTimeout(run,450)};
 $('#fdq').onkeydown=e=>{if(e.key=='Enter'){clearTimeout(t);run()}};
 el.onclick=e=>{if(e.target.closest('[data-fd]')){clearTimeout(t);run();return}const i=e.target.closest('[data-fid]');if(i)pick(+i.dataset.fid)};
 if(name)run()}
function finderDlg(g,k){const box=$('#dlg .box');box.className='box';
 box.innerHTML=`<h3>FIND APP ID · ${esc(g.name).toUpperCase()}</h3><p class="fdp">Search Steam by name to get this game’s App ID. Linking it unlocks the Store Page, DLC and Community Hub right inside the app.</p><div id="fdb"></div><label>OR PASTE AN APP ID / STORE LINK</label><div class="fdr"><input type="text" id="aid" placeholder="e.g. 1080110 or store.steampowered.com/app/…" autocapitalize="off" autocomplete="off"><button class="btn g" data-a="ok">LINK</button></div><div style="margin-top:12px"><button class="btn" data-a="x">CANCEL</button></div>`;
 finder($('#fdb'),g.name,id=>linkApp(g,id,k));
 box.onclick=e=>{const a=e.target.closest('[data-a]');if(!a)return;if(a.dataset.a=='ok'){const id=parseId($('#aid').value);if(!id){toast('Paste a Steam store link or App ID');return}linkApp(g,id,k)}else close()};
 $('#dlg').classList.add('on')}
/* in-app Steam pages (Store Page, DLC, Community Hub) built from Steam’s public web APIs */
const strip=h=>{const d=new DOMParser().parseFromString(String(h||'').replace(/<br\s*\/?>/gi,'\n').replace(/<\/(li|p|h\d|div)>/gi,'\n'),'text/html');return(d.body.textContent||'').replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim()};
const num=n=>Number(n).toLocaleString(),ST='https://store.steampowered.com/';
const rvLine=q=>q&&q.total_reviews?`<b class="rv">${esc(q.review_score_desc)}</b> (${num(q.total_reviews)} reviews)`:'No user reviews yet';
async function tabData(g,k){const id=g.appid,key=id+':'+k;if(CACHE[key])return CACHE[key];let r;
 const rev=()=>jget(`${ST}appreviews/${id}?json=1&language=all&purchase_type=all&num_per_page=0`).then(x=>x.query_summary).catch(()=>null);
 if(k=='hub'){const[n,p,rv]=await Promise.all([jget(`https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=${id}&count=8&maxlength=400&format=json`).catch(()=>null),jget(`https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=${id}`).catch(()=>null),rev()]);
  if(!n&&!p&&!rv)throw 0;r={news:(n&&n.appnews&&n.appnews.newsitems)||[],pl:p&&p.response&&p.response.player_count,rv}}
 else if(k=='disc'||k=='guides'||k=='ws'){if(!NAT())throw 0;
  const u=k=='disc'?`https://steamcommunity.com/app/${id}/discussions/?l=english`:`https://steamcommunity.com/workshop/browse/?appid=${id}&browsesort=trend&section=${k=='ws'?'readytouseitems':'guides'}&l=english`,
   doc=new DOMParser().parseFromString(await nget(u,1),'text/html'),tx=(e,q)=>((e.querySelector(q)||{}).textContent||'').replace(/\s+/g,' ').trim(),ok=x=>/^https:\/\/steamcommunity\.com\//.test(x||'')?x:'';
  r={items:k=='disc'?[...doc.querySelectorAll('.forum_topic')].slice(0,15).map(e=>({t:tx(e,'.forum_topic_name'),u:ok((e.querySelector('a.forum_topic_overlay')||e.querySelector('a')||{getAttribute:()=>''}).getAttribute('href')),a:tx(e,'.forum_topic_op'),n:tx(e,'.forum_topic_reply_count')})).filter(x=>x.t)
   :[...doc.querySelectorAll('.workshopItem')].slice(0,18).map(e=>{const a=e.querySelector('a.ugc,a.item_link,a'),im=e.querySelector('img.workshopItemPreviewImage,img');return{t:tx(e,'.workshopItemTitle'),u:ok(a&&a.getAttribute('href')),a:tx(e,'.workshopItemAuthorName'),i:/^https:\/\//.test((im&&im.getAttribute('src'))||'')?im.getAttribute('src'):''}}).filter(x=>x.t)}}
 else{const j=await jget(`${ST}api/appdetails?appids=${id}&l=english`),d=j[id]&&j[id].success&&j[id].data;if(!d)throw 'nf';
  if(k=='store')r={d,rv:await rev()};
  else{const ids=(d.dlc||[]).slice(0,20),L=await Promise.all(ids.map(i=>jget(`${ST}api/appdetails?appids=${i}&filters=basic,price_overview&l=english`).then(x=>x[i]&&x[i].success?{...x[i].data,id:i}:{id:i}).catch(()=>({id:i}))));r={total:(d.dlc||[]).length,L}}}
 CACHE[key]=r;return r}
const XL={disc:'DISCUSSIONS',guides:'GUIDES',ws:'WORKSHOP'};
const WC=x=>`<div class="dcd" ${x.u?`data-go="${esc(x.u)}"`:''}>${x.i?`<img src="${esc(x.i)}" onerror="this.style.visibility='hidden'">`:'<img>'}<div><b>${esc(x.t)}</b><span>${esc(x.a)}</span></div></div>`;
const XP=(k,g,body)=>`<div class="spb" style="margin:0 0 10px"><span class="pr">${XL[k]} · ${esc(g.name.toUpperCase())}</span><button class="btn g" data-ext="${k}">OPEN ON STEAM ↗</button></div>`+(body||`<div class="tl">Steam doesn’t share this list with apps. Tap OPEN ON STEAM to read it.</div>`);
const PAN={
 store:(g,r)=>{const d=r.d,p=d.price_overview,price=d.is_free?'Free To Play':p?esc(p.final_formatted)+(p.discount_percent?`<em class="dc">-${+p.discount_percent}%</em>`:''):'Not available',
  plat=['windows','mac','linux'].filter(x=>d.platforms&&d.platforms[x]).map(x=>({windows:'Windows',mac:'macOS',linux:'Linux'}[x])).join(' · '),
  tags=[...(d.genres||[]).map(x=>x.description),...(d.categories||[]).map(x=>x.description)].slice(0,8),
  shots=(d.screenshots||[]).slice(0,8),req=d.pc_requirements&&d.pc_requirements.minimum?strip(d.pc_requirements.minimum):'',about=strip(d.about_the_game||d.detailed_description||'').slice(0,900);
  return `<div class="sph"><img class="spi" src="https://cdn.cloudflare.steamstatic.com/steam/apps/${g.appid}/header.jpg" onerror="hdrFix(this,${g.appid})"><div class="spt"><b>${esc(d.name||g.name)}</b><div class="spd">${esc(d.short_description||'')}</div><div class="spm">ALL REVIEWS: ${rvLine(r.rv)}</div>${d.release_date&&d.release_date.date?`<div class="spm">RELEASE DATE: <b>${esc(d.release_date.date)}</b></div>`:''}${(d.developers||[]).length?`<div class="spm">DEVELOPER: <b>${esc(d.developers.join(', '))}</b></div>`:''}${(d.publishers||[]).filter(Boolean).length?`<div class="spm">PUBLISHER: <b>${esc(d.publishers.join(', '))}</b></div>`:''}${plat?`<div class="spm">PLATFORMS: <b>${plat}</b></div>`:''}<div class="tg">${tags.map(t=>`<i>${esc(t)}</i>`).join('')}</div></div></div>
  <div class="spb"><span class="pr">${price}</span><button class="btn g" data-ext="store">${d.is_free||!p?'VIEW ON STEAM ↗':'BUY ON STEAM ↗'}</button></div>
  ${shots.length?`<h5>SCREENSHOTS</h5><div class="shots">${shots.map(x=>`<img loading="lazy" src="${esc(x.path_thumbnail)}">`).join('')}</div>`:''}
  ${about?`<h5>ABOUT THIS GAME</h5><div class="rq" style="color:#c6d4df">${esc(about)}${about.length>=900?'…':''}</div>`:''}
  ${req?`<h5>MINIMUM SYSTEM REQUIREMENTS</h5><div class="rq">${esc(req)}</div>`:''}`},
 dlc:(g,r)=>r.L.length?`<h5 style="margin-top:0">${r.total} DLC FOR ${esc(g.name.toUpperCase())}</h5><div class="dlg2">${r.L.map(x=>`<div class="dcd" data-go="${ST}app/${+x.id}"><img src="https://cdn.cloudflare.steamstatic.com/steam/apps/${+x.id}/header.jpg" onerror="hdrFix(this,${+x.id})"><div><b>${esc(x.name||'App '+x.id)}</b><span>${x.is_free?'Free':x.price_overview?esc(x.price_overview.final_formatted):'—'}</span></div></div>`).join('')}</div>${r.total>r.L.length?`<div style="margin-top:10px"><button class="btn" data-ext="dlc">SEE ALL ${r.total} ON STEAM ↗</button></div>`:''}`:`<div class="tl">${esc(g.name)} has no DLC on Steam.</div>`,
 disc:(g,r)=>XP('disc',g,r.items.length?r.items.map(x=>`<div class="nw" ${x.u?`data-go="${esc(x.u)}"`:''}><b>${esc(x.t)}</b><span>${esc(x.a)}${x.n?' · '+esc(x.n)+' replies':''}</span></div>`).join(''):''),
 guides:(g,r)=>XP('guides',g,r.items.length?`<div class="dlg2">${r.items.map(WC).join('')}</div>`:''),
 ws:(g,r)=>XP('ws',g,r.items.length?`<div class="dlg2">${r.items.map(WC).join('')}</div>`:''),
 hub:(g,r)=>`<div class="hst"><div><b>${r.pl!=null?num(r.pl):'—'}</b><span>PLAYING NOW</span></div><div><b style="font-size:14px">${r.rv&&r.rv.total_reviews?esc(r.rv.review_score_desc):'No reviews'}</b><span>${r.rv&&r.rv.total_reviews?num(r.rv.total_reviews)+' USER REVIEWS':'USER REVIEWS'}</span></div></div>
  <h5>COMMUNITY ANNOUNCEMENTS</h5>${r.news.length?r.news.map(n=>{const t=String(n.contents||'').replace(/\{STEAM_CLAN_IMAGE\}\S*/g,'').replace(/\[\/?[a-z0-9*]+(?:=[^\]]*)?\]/gi,''),x=strip(t).replace(/\s+/g,' ').slice(0,220);return `<div class="nw" ${/^https?:\/\//.test(n.url||'')?`data-go="${esc(n.url)}"`:''}><b>${esc(n.title||'')}</b><span>${new Date((n.date||0)*1000).toLocaleDateString()}${n.feedlabel?' · '+esc(n.feedlabel):''}</span><p>${esc(x)}${x.length>=220?'…':''}</p></div>`}).join(''):'<div class="tl">No announcements.</div>'}
  <h5>MORE FROM THE COMMUNITY</h5><button class="btn" data-ext="disc">DISCUSSIONS ↗</button><button class="btn" data-ext="guides">GUIDES ↗</button><button class="btn" data-ext="ws">WORKSHOP ↗</button><button class="btn" data-ext="hub">FULL HUB ↗</button>`};
async function fillTab(g){const k=TAB[g.id];if(!k||!g.appid||!IN.has(k))return;const key=g.appid+':'+k;
 const paint=h=>{const e=$('#tp');if(e&&TAB[g.id]===k&&V===g.id)e.innerHTML=h};
 if(CACHE[key]){paint(PAN[k](g,CACHE[key]));return}
 if(PEND[key])return;PEND[key]=1;
 if(k=='disc'||k=='guides'||k=='ws')paint(XP(k,g,'<div class="tl">Checking Steam…</div>'));
 if(k=='hub')paint(`<div class="spb" style="margin:0 0 10px"><span class="pr">COMMUNITY HUB · ${esc(g.name.toUpperCase())}</span><button class="btn g" data-ext="hub">OPEN ON STEAM ↗</button></div><div class="tl">Checking Steam…</div>`);
 if(k=='store'){const d=g.det||{};paint(`<div class="sph"><img class="spi" src="https://cdn.cloudflare.steamstatic.com/steam/apps/${g.appid}/header.jpg" onerror="hdrFix(this,${g.appid})"><div class="spt"><b>${esc(g.name)}</b>${d.desc?`<div class="spd">${esc(d.desc)}</div>`:''}${d.rel?`<div class="spm">RELEASE DATE: <b>${esc(d.rel)}</b></div>`:''}${d.dev?`<div class="spm">DEVELOPER: <b>${esc(d.dev)}</b></div>`:''}${d.pub?`<div class="spm">PUBLISHER: <b>${esc(d.pub)}</b></div>`:''}<div class="tg">${(d.cats||[]).slice(0,6).map(t=>`<i>${esc(t)}</i>`).join('')}</div></div></div><div class="tl">Loading more…</div>`)}
 try{paint(PAN[k](g,await Promise.race([tabData(g,k),new Promise((_,n)=>setTimeout(n,k=='disc'||k=='guides'||k=='ws'?7000:12000))])))}
 catch(e){paint(`<div class="tl">Couldn’t load this page right now. Check your connection.</div><button class="btn b" data-ext="${k=='dlc'?'dlc':k}">OPEN ON STEAM ↗</button>`)}
 delete PEND[key]}
async function loadDet(g){if(!g.appid||g.det)return;try{const j=await jget(`https://store.steampowered.com/api/appdetails?appids=${g.appid}&l=english`),d=j[g.appid].data;g.det={desc:d.short_description,dev:(d.developers||[]).join(', '),pub:(d.publishers||[]).join(', '),rel:(d.release_date||{}).date||'',cats:(d.categories||[]).map(c=>c.description).slice(0,7)};save();if(V===g.id)render()}catch(e){}}
const detHTML=g=>{const d=g.det||{},cap=g.cover||g.icon;return `<div class="det">${cap?`<img src="${cap}">`:'<div></div>'}<div class="dd1">${d.desc?esc(d.desc):'Installed app · '+esc(g.pkg||'added manually')}</div><div class="dd2">${d.dev?`<div><span>Developer:</span> <b>${esc(d.dev)}</b></div>`:''}${d.pub?`<div><span>Publisher:</span> <b>${esc(d.pub)}</b></div>`:''}${d.rel?`<div><span>Release Date:</span> <b>${esc(d.rel)}</b></div>`:''}<div><span>Added:</span> <b>${born(g)?sdate(born(g)):'—'}</b></div></div><div class="dd3">${(d.cats||[]).map(c=>`<div>${esc(c)}</div>`).join('')||'<div style="color:var(--dim)">'+(g.appid?'Details unavailable offline':'Link to Steam to see details')+'</div>'}</div></div>`};
/* ---- Steam profile sync v2: native -> direct -> proxies, XML first, HTML fallback ---- */
const lvc=n=>['#9b9b9b','#c02942','#d95b43','#fecc23','#467a3c','#4e8ddb','#7652c9','#c252c9','#542437','#997c52'][Math.floor((n%100)/10)];
const PFL=['Badges','Games','Inventory','Screenshots','Videos','Workshop Items','Reviews','Guides','Groups','Friends'];
const pfc=l=>{const sp=S.sp,C=sp&&sp.cnt;if(!sp)return l=='Badges'?'0':l=='Games'?S.games.length:'';if(C&&C[l]!=null)return C[l];if(l=='Groups'&&sp.grp.length)return sp.grp.length;return l=='Badges'||l=='Games'?(sp.priv=='public'?'0':''):''};
const GR=()=>(S.sp&&S.sp.grp)||[];
function steamKey(l){const m=String(l||'').match(/steamcommunity\.com\/(profiles|id)\/([^\/?#\s]+)/i);return m?{t:m[1].toLowerCase(),v:m[2]}:null}
const dec=s=>String(s||'').replace(/&#x([\da-f]+);/gi,(_,h)=>String.fromCodePoint(parseInt(h,16))).replace(/&#(\d+);/g,(_,d)=>String.fromCodePoint(+d)).replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,'&');
const xtag=(s,t)=>{const m=String(s).match(new RegExp('<'+t+'(?:\\s[^>]*)?>\\s*(?:<!\\[CDATA\\[([\\s\\S]*?)\\]\\]>|([\\s\\S]*?))\\s*</'+t+'>'));return m?(m[1]!=null?m[1]:dec(m[2]||'')).trim():''};
const xall=(s,t)=>{const o=[],r=new RegExp('<'+t+'(?:\\s[^>]*)?>([\\s\\S]*?)</'+t+'>','g');let m;while((m=r.exec(s)))o.push(m[1]);return o};
function parseXml(xml){
 if(!xml||xml.indexOf('<profile')<0)return null;
 const top=xml.replace(/<mostPlayedGames>[\s\S]*?<\/mostPlayedGames>/,'').replace(/<groups>[\s\S]*?<\/groups>/,''),g=t=>xtag(top,t);
 const id=g('steamID64');if(!id)return null;
 return{id,name:g('steamID'),st:g('onlineState')||'offline',msg:g('stateMessage'),priv:g('privacyState')||'public',av:g('avatarFull')||g('avatarMedium')||g('avatarIcon'),real:g('realname'),loc:g('location'),since:g('memberSince'),sum:g('summary'),h2:g('hoursPlayed2Wk'),vac:g('vacBanned')=='1',trade:g('tradeBanState'),lim:g('isLimitedAccount')=='1',
  top:xall(xml,'mostPlayedGame').slice(0,5).map(b=>({n:xtag(b,'gameName'),i:xtag(b,'gameIcon'),h:xtag(b,'hoursOnRecord')})).filter(x=>x.n),
  grp:xall(xml,'group').slice(0,12).map(b=>({n:xtag(b,'groupName'),i:xtag(b,'avatarIcon'),m:xtag(b,'memberCount')})).filter(x=>x.n)}}
function parseHtml(h){
 const doc=new DOMParser().parseFromString(h,'text/html'),t=(e,q)=>((e.querySelector(q)||{}).textContent||'').replace(/\s+/g,' ').trim(),o={cnt:{},rec:[],fb:null,lvl:null};
 const m=h.match(/g_rgProfileData\s*=\s*(\{[\s\S]*?\});/);if(m){try{const j=JSON.parse(m[1]);o.id=j.steamid;o.name=j.personaname;o.sum=j.summary}catch(e){}}
 o.name=o.name||t(doc,'.actual_persona_name')||t(doc,'title').replace(/^Steam Community\s*::\s*/i,'');
 const ai=doc.querySelectorAll('.playerAvatarAutoSizeInner img'),av=ai.length?ai[ai.length-1].getAttribute('src'):(doc.querySelector('meta[property="og:image"]')||{getAttribute:()=>''}).getAttribute('content');
 if(/^https:\/\//.test(av||''))o.av=av;
 o.priv=doc.querySelector('.profile_private_info')?'private':'public';
 o.st=doc.querySelector('.profile_in_game.in-game')?'in-game':doc.querySelector('.profile_in_game.online')?'online':'offline';
 const lv=t(doc,'.friendPlayerLevelNum');if(/^\d+$/.test(lv))o.lvl=+lv;
 doc.querySelectorAll('.profile_count_link').forEach(e=>{const l=t(e,'.count_link_label'),n=(t(e,'.profile_count_link_total').match(/[\d,]+/)||[''])[0].replace(/,/g,'');if(l&&n!=='')o.cnt[l]=+n});
 const fb=doc.querySelector('.favorite_badge'),fi=fb&&fb.querySelector('img'),fs=fi&&fi.getAttribute('src');if(fb&&/^https:\/\//.test(fs||''))o.fb={img:fs,name:t(fb,'.name')||'Featured badge'};
 doc.querySelectorAll('.recent_game').forEach(e=>{if(o.rec.length>=4)return;const im=e.querySelector('img.game_capsule'),i=im&&im.getAttribute('src');o.rec.push({n:t(e,'.game_name'),i:/^https:\/\//.test(i||'')?i:'',d:t(e,'.game_info_details').slice(0,60)})});
 return o}
/* one text fetch with every route we have */
async function sget(u){
 const ok=r=>typeof r=='string'&&r.length>80&&!/^__/.test(r)?r:null;
 if(NAT()){for(let i=0;i<2;i++){try{const r=ok(await nget(u,1));if(r)return r}catch(e){}}}
 const tx=async(url)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),9000);try{const r=await fetch(url,{signal:c.signal});return r.ok?ok(await r.text()):null}finally{clearTimeout(t)}};
 try{const r=await tx(u);if(r)return r}catch(e){}
 for(const p of PX){try{const r=await tx(p+encodeURIComponent(u));if(r)return r}catch(e){}}
 throw 0}
async function syncProfile(full){const k=steamKey(S.link);if(!k)return{err:'link'};
 const base=`https://steamcommunity.com/${k.t}/${encodeURIComponent(k.v)}/`;let xml=null,html=null,P=null,H=null,nf=false;
 try{xml=await sget(base+'?xml=1');P=parseXml(xml);if(!P&&/<error>/i.test(xml||''))nf=true}catch(e){}
 if(!P||P.priv=='public'){try{html=await sget(base+'?l=english');H=parseHtml(html);if(!H.name&&!H.id)H=null}catch(e){}}
 if(!P&&!H)return{err:nf?'nf':'net'};
 const pick=(a,b)=>a!=null&&a!==''?a:b,sp={t:Date.now(),id:pick(P&&P.id,H&&H.id)||'',name:pick(P&&P.name,H&&H.name)||'',st:pick(P&&P.st,H&&H.st)||'offline',msg:strip((P&&P.msg)||'').replace(/\s+/g,' '),priv:pick(P&&P.priv,H&&H.priv)||'public',real:(P&&P.real)||'',loc:(P&&P.loc)||'',since:(P&&P.since)||'',sum:strip(pick(P&&P.sum,H&&H.sum)||'').slice(0,400),h2:(P&&P.h2)||'',vac:!!(P&&P.vac),trade:(P&&P.trade)||'',lim:!!(P&&P.lim),lvl:H?H.lvl:null,cnt:H?H.cnt:{},fb:H?H.fb:null,rec:H?H.rec:[],top:(P&&P.top)||[],grp:(P&&P.grp)||[]};
 if(!sp.name)return{err:'net'};
 const acc=(()=>{try{return String(BigInt(sp.id)-76561197960265728n)}catch(e){return ''}})();
 if(S.wkey&&sp.id){const K=encodeURIComponent(S.wkey),A='https://api.steampowered.com/IPlayerService/',q=m=>A+m+'/v1/?key='+K+'&steamid='+sp.id;
  try{const r=((await jget(q('GetBadges')))||{}).response;if(r){if(r.player_level!=null)sp.lvl=r.player_level;if(r.badges)sp.cnt.Badges=r.badges.length}}catch(e){}
  try{const r=((await jget(q('GetOwnedGames')+'&include_played_free_games=1'))||{}).response;if(r&&r.game_count!=null)sp.cnt.Games=r.game_count}catch(e){}}
 if(sp.lvl==null&&acc){try{const j=JSON.parse(await sget('https://steamcommunity.com/miniprofile/'+acc+'/json'));if(j&&j.level!=null)sp.lvl=+j.level}catch(e){}}
 S.sp=sp;
 if(full){S.user=sp.name.slice(0,24);const av=pick(P&&P.av,H&&H.av);if(av){const d=await fromUrl(av,128,128,'image/jpeg');S.pfp=d||av}}
 await save();return{ok:sp}}
const syncMsg=r=>r.err=='link'?'Add a Steam profile link first':r.err=='net'?'Couldn’t reach Steam. Check your connection and try again.':r.err=='nf'?'Couldn’t find that Steam profile. Check the link.':r.ok.priv!='public'?'Linked: '+r.ok.name+'. Profile is private, so only name and picture synced':'Synced: '+r.ok.name+(r.ok.lvl!=null?' · Level '+r.ok.lvl:'');
const yos=s=>{const m=String(s||'').match(/(\d{4})\s*$/);if(!m)return s?'New member':'';const y=new Date().getFullYear()-(+m[1]);return y>0?y+' year'+(y>1?'s':'')+' of service':''};
const pchips=sp=>{if(!sp)return'';const c=[];const y=yos(sp.since);if(y)c.push(['#5ba32b',y]);if(sp.vac)c.push(['#c0392b','VAC ban on record']);if(sp.trade&&sp.trade!='None')c.push(['#c0392b','Trade: '+sp.trade]);if(sp.lim)c.push(['#8f98a0','Limited account']);return c.length?'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">'+c.map(([k,t])=>`<span style="font-size:11px;padding:3px 8px;border:1px solid ${k};color:${k};letter-spacing:.4px">${esc(t)}</span>`).join('')+'</div>':''};
const pmost=sp=>sp&&sp.top&&sp.top.length?`<h4>MOST PLAYED</h4>${sp.top.map(r=>`<div class="ra">${r.i?`<img src="${esc(r.i)}" onerror="this.remove()" style="width:32px;height:32px;flex:none">`:''}<span>${esc(r.n)}</span><em>${esc(r.h)} hrs</em></div>`).join('')}`:'';
/* ---- Steam-style Store (public store endpoints; buying opens on Steam) ---- */
const CM={PHP:'ph',USD:'us',GBP:'gb',EUR:'de',CAD:'ca',AUD:'au',INR:'in',IDR:'id',MYR:'my',SGD:'sg',THB:'th',VND:'vn',JPY:'jp',BRL:'br',MXN:'mx',TRY:'tr'},ccs=()=>S.cc||S.ccA||((navigator.language||'').split('-')[1]||'us').toLowerCase(),ccq=()=>S.cc?'&cc='+S.cc:'',SCH={},REG=[['','Auto (by your connection)'],['ph','Philippines · PHP'],['us','United States · USD'],['gb','United Kingdom · GBP'],['de','Europe · EUR'],['ca','Canada · CAD'],['au','Australia · AUD'],['in','India · INR'],['id','Indonesia · IDR'],['my','Malaysia · MYR'],['sg','Singapore · SGD'],['th','Thailand · THB'],['vn','Vietnam · VND'],['jp','Japan · JPY'],['br','Brazil · BRL'],['mx','Mexico · MXN'],['tr','Turkey · TRY']],RG=Object.fromEntries(REG);
const sj=u=>SCH[u]?Promise.resolve(SCH[u]):jget(u).then(j=>SCH[u]=j);
const fm=(c,cur)=>{if(!c)return'Free';try{return new Intl.NumberFormat(undefined,{style:'currency',currency:cur||'USD'}).format(c/100)}catch(e){return(c/100).toFixed(2)+' '+(cur||'')}};
const pr=(f,o,d)=>`<span class="sdp">${d?`<b>-${d}%</b><s>${esc(o)}</s>`:''}<i>${esc(f)}</i></span>`;
const prI=it=>it.final_price==null?'':pr(fm(it.final_price,it.currency),fm(it.original_price,it.currency),it.discounted?it.discount_percent:0);
const stIn=()=>$('#sbd');
const isWl=id=>(S.wl||[]).some(w=>w.id==id);
function storeShell(){return `<div class="stw"><div class="stbar"><input type="text" id="sq" placeholder="Search the store" autocomplete="off"><button class="btn b" style="margin:0" data-st="q">SEARCH</button><button class="btn" style="margin:0" data-st="wl">♥ ${(S.wl||[]).length}</button></div><div id="sbd"><div class="sgn">Loading…</div></div></div>`}
function card(i,img,n,p){return `<div class="scd" data-sa="${esc(i)}"><img src="${esc(img||'')}" loading="lazy" onerror="this.remove()"><div>${esc(n)}</div><div>${p||''}</div></div>`}
async function storeHome(){const b=stIn();if(!b)return;
 try{const j=await sj(`https://store.steampowered.com/api/featuredcategories?l=english${ccq()}`);if(!stIn())return;
  {const f=(j.specials&&j.specials.items||[])[0]||(j.top_sellers&&j.top_sellers.items||[])[0],c=f&&CM[f.currency];if(c&&S.ccA!==c){S.ccA=c;save()}}const T=[['specials','Specials'],['top_sellers','Top Sellers'],['new_releases','New & Trending'],['coming_soon','Coming Soon']],hero=(j.top_sellers&&j.top_sellers.items||[])[0];
  b.innerHTML=(hero?`<div class="shero" data-sa="${hero.id}" style="background-image:url('${esc(hero.large_capsule_image||hero.header_image)}')"><div><b>${esc(hero.name)}</b>${prI(hero)}</div></div>`:'')+T.map(([k,t])=>{const it=(j[k]&&j[k].items||[]).slice(0,12);return it.length?`<h4 class="sh2">${t}</h4><div class="srow">${it.map(x=>card(x.id,x.large_capsule_image||x.header_image,x.name,prI(x))).join('')}</div>`:''}).join('')||'<div class="sgn">Nothing to show right now.</div>'
 }catch(e){if(stIn())b.innerHTML='<div class="sgn">Couldn’t reach the Steam store. Check your connection.</div>'}}
async function storeSearch(){const q=($('#sq')||{}).value||'';if(!q.trim()){storeHome();return}const b=stIn();b.innerHTML='<div class="sgn">Searching…</div>';
 try{let it=[];for(const c of [...new Set([ccs(),'us'])]){const j=await sj(`https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(q.trim())}&l=english&cc=${c}`);it=(j&&j.items)||[];if(it.length)break}if(!stIn())return;
  b.innerHTML=it.length?it.map(x=>`<div class="sres" data-sa="${x.id}"><img src="${esc(x.tiny_image||'')}" onerror="this.remove()"><span>${esc(x.name)}</span>${x.price?pr(fm(x.price.final,x.price.currency),fm(x.price.initial,x.price.currency),x.price.initial>x.price.final?Math.round(100-x.price.final*100/x.price.initial):0):'<span class="sdp"><i>Free</i></span>'}</div>`).join(''):'<div class="sgn">No results.</div>'
 }catch(e){if(stIn())b.innerHTML='<div class="sgn">Search failed. Check your connection.</div>'}}
function storeWl(){const b=stIn(),w=S.wl||[];b.innerHTML=`<h4 class="sh2">Wishlist <em>(${w.length})</em></h4>`+(w.length?w.map(x=>`<div class="sres" data-sa="${x.id}"><img src="${esc(x.img||'')}" onerror="this.remove()"><span>${esc(x.name)}</span></div>`).join(''):'<div class="sgn">Tap ♥ on a game page to add it here.</div>')}
async function storeApp(id){const b=stIn();if(!b)return;
 try{const[d,r]=await Promise.all([sj(`https://store.steampowered.com/api/appdetails?appids=${id}&l=english${ccq()}`),sj(`https://store.steampowered.com/appreviews/${id}?json=1&num_per_page=0&language=all&purchase_type=all`).catch(()=>null)]);
  const a=d&&d[id]&&d[id].success&&d[id].data;if(!stIn())return;if(!a){b.innerHTML='<div class="sgn">This page isn’t available in the app.</div><button class="btn b" data-st="buy" data-i="'+esc(id)+'">OPEN ON STEAM ↗</button>';return}
  const po=a.price_overview,p=a.is_free?'<span class="sdp"><i>Free To Play</i></span>':po?pr(po.final_formatted,po.initial_formatted,po.discount_percent):'',rs=r&&r.query_summary,
   L=(a.genres||[]).map(g=>`<span class="stg2">${esc(g.description)}</span>`).join(''),sh=(a.screenshots||[]).slice(0,8).map(s=>`<img class="shot" src="${esc(s.path_thumbnail)}" loading="lazy">`).join(''),
   rq=a.pc_requirements&&a.pc_requirements.minimum?strip(a.pc_requirements.minimum).slice(0,500):'',dev=(a.developers||[]).join(', '),pub=(a.publishers||[]).join(', ');
  b.innerHTML=`<div class="sdh"><img src="${esc(a.header_image)}"><div><h3 style="margin:0 0 6px;color:#fff;font-size:18px">${esc(a.name)}</h3>${rs&&rs.review_score_desc&&rs.total_reviews?`<div class="sgn" style="margin:0 0 6px"><b style="color:#66c0f4">${esc(rs.review_score_desc)}</b> · ${(+rs.total_reviews).toLocaleString()} reviews</div>`:''}<div>${L}</div></div></div>
  <div class="sbuy">${p}<button class="btn g" style="margin:0" data-st="buy" data-i="${esc(id)}">${a.is_free?'VIEW ON STEAM':'BUY ON STEAM'} ↗</button><button class="btn" style="margin:0" data-st="fav" data-i="${esc(id)}" data-n="${esc(a.name)}" data-m="${esc(a.header_image)}">${isWl(id)?'♥ WISHLISTED':'♡ WISHLIST'}</button><button class="btn" style="margin:0" data-st="hub" data-i="${esc(id)}">COMMUNITY HUB ↗</button></div>
  ${sh?`<div class="srow" style="margin-top:12px">${sh}</div>`:''}<p style="color:#c6d4df;font-size:13px;line-height:1.5">${esc(a.short_description||'')}</p>
  <div class="sgn" style="line-height:1.7">${dev?`Developer: <b style="color:#fff">${esc(dev)}</b><br>`:''}${pub?`Publisher: <b style="color:#fff">${esc(pub)}</b><br>`:''}${a.release_date&&a.release_date.date?`Release date: <b style="color:#fff">${esc(a.release_date.date)}</b><br>`:''}${a.metacritic?`Metacritic: <b style="color:#fff">${a.metacritic.score}</b><br>`:''}${a.dlc?`DLC: <b style="color:#fff">${a.dlc.length}</b>`:''}</div>${rq?`<h4 class="sh2">Minimum requirements</h4><div class="sgn" style="white-space:pre-line">${esc(rq)}</div>`:''}`
 }catch(e){if(stIn())b.innerHTML='<div class="sgn">Couldn’t load this game.</div><button class="btn b" data-st="buy" data-i="'+esc(id)+'">OPEN ON STEAM ↗</button>'}}
function storeLoad(){const m=String(V).match(/^sa:(\d+)$/);m?storeApp(m[1]):storeHome();const q=$('#sq');if(q)q.onkeydown=e=>{if(e.key=='Enter')storeSearch()}}
document.addEventListener('click',e=>{const a=e.target.closest('[data-sa],[data-st]');if(!a||!$('#main').contains(a))return;const D=a.dataset;if(D.sa){nav('sa:'+D.sa);return}
 if(D.st=='q')storeSearch();else if(D.st=='wl')storeWl();else if(D.st=='buy')go(SL.store(D.i));else if(D.st=='hub')go(SL.hub(D.i));
 else if(D.st=='fav'){S.wl=S.wl||[];const i=S.wl.findIndex(w=>w.id==D.i);if(i>=0){S.wl.splice(i,1);toast('Removed from wishlist')}else{S.wl.push({id:D.i,name:D.n,img:D.m});toast('Added to wishlist')}save();a.textContent=i>=0?'♡ WISHLIST':'♥ WISHLISTED'}});

const profHTML=()=>{const sp=S.sp,off=sp?sp.st=='offline':isOff(),rec=[...S.games].filter(g=>g.last).sort((a,b)=>b.last-a.last).slice(0,3),tot=S.games.reduce((a,g)=>a+(g.ms||0),0);
 return `<div class="pf"><div class="pfl"><div class="pfa${off?' off':''}" style="${S.pfp?`background-image:url('${S.pfp}')`:''}">${S.pfp?'':esc((S.user||'Guest')[0].toUpperCase())}</div><div class="pfi"><h2>${esc(S.user||'Guest')} <i>▾</i></h2><div class="pfs${off?' off':''}">${sp?(sp.st=='in-game'?'Currently In-Game':sp.st=='online'?'Currently Online':'Currently Offline'):S.st=='away'?'Currently Away':off?'Currently Offline':'Currently Online'}</div>${sp&&sp.st=='offline'&&/last online/i.test(sp.msg||'')?`<div class="pfs2" style="margin-top:3px">${esc(sp.msg)}</div>`:''}${sp&&(sp.real||sp.loc)?`<div class="pfs2" style="margin-top:3px">${esc([sp.real,sp.loc].filter(Boolean).join(' · '))}</div>`:''}<div class="pfs2">${sp&&+sp.h2?esc(sp.h2)+' hrs past 2 weeks':sp?'No recent game activity':tot?fmtL(tot)+' of play time on record':'No game activity yet'}${sp&&sp.since?' · Member since '+esc(sp.since):''}</div>${pchips(sp)}</div></div>
 <div class="pfr"><div class="lvl">Level <b${sp&&sp.lvl!=null?` style="border-color:${lvc(sp.lvl)}"`:''}>${sp&&sp.lvl!=null?sp.lvl:0}</b></div>${sp&&sp.fb?`<div class="pfb" style="display:flex;gap:10px;align-items:center"><img src="${esc(sp.fb.img)}" onerror="this.remove()" style="width:44px;height:44px"><span>${esc(sp.fb.name)}</span></div>`:'<div class="pfb">You can feature one of your Badges here. Select one from your edit profile page.</div>'}<button class="btn b" style="margin:0 0 8px" data-pe>Edit Profile</button><div class="pfm">${PFL.map(l=>[l,pfc(l)]).map(([l,c])=>`<a data-pl="${l}">${l}${c!==''?` <em>${c}</em>`:''}</a>`).join('')}</div></div></div>
 ${sp&&sp.priv!='public'?'<div class="nb"><i>i</i><span>This Steam profile is not public, so only your name and picture can be shown. Set your profile to Public on Steam to show level, badges and games.</span></div>':''}${sp&&sp.sum?`<h4>SUMMARY</h4><div class="pfb" style="white-space:pre-line">${esc(sp.sum)}</div>`:''}${sp&&sp.rec.length?`<h4>STEAM ACTIVITY</h4>${sp.rec.map(r=>`<div class="ra">${r.i?`<img src="${esc(r.i)}" onerror="this.remove()" style="width:92px;height:35px;object-fit:cover;flex:none">`:''}<span>${esc(r.n)}</span><em>${esc(r.d)}</em></div>`).join('')}`:''}${pmost(sp)}${rec.length?`<h4>${sp?'APP LIBRARY ACTIVITY':'RECENT ACTIVITY'}</h4>${rec.map(g=>`<div class="ra">${ico(g)}<span>${esc(g.name)}</span><em>${ago(g.last)}${g.ms?' · '+fmtL(g.ms):''}</em></div>`).join('')}`:''}
 <h4>COMMENTS</h4><div class="cad"><input type="text" id="pcm" placeholder="Add a comment" autocomplete="off"><button class="btn g" style="margin:0" data-pc>POST</button></div>${(S.cmts||[]).map(c=>`<div class="cmt"><b>${esc(S.user||'Guest')}</b><span>${ago(c.t)}</span><div>${esc(c.x)}</div></div>`).join('')}`};
function profLink(l){if(l=='Games'){nav(null);return}const m={Badges:'badges',Inventory:'inventory',Screenshots:'screenshots',Videos:'videos','Workshop Items':'myworkshopfiles/',Reviews:'recommended/',Guides:'myworkshopfiles/?section=guides',Groups:'groups',Friends:'friends'};if(!S.link){toast('Link your Steam profile to open this');account();return}go(S.link.replace(/\/+$/,'')+'/'+m[l])}
const nbHTML=g=>g.appid||g.nlx?'':`<div class="nb"><i>i</i><span>Find ${esc(g.name)}’s Steam App ID to unlock the Store Page, DLC, Community Hub and game details.</span><b data-lnk>FIND APP ID</b><u data-nlx>✕</u></div>`;
const sumHTML=g=>g.sum&&!g.sumx?`<h4 class="hh"><span>POST-GAME SUMMARY</span><u data-sx style="margin-left:auto;cursor:pointer;color:var(--dim);text-decoration:none">✕</u></h4><div class="sum"><div class="s1">${ago(g.sum.t)}</div><div><b>Session finished</b><div>You played ${esc(g.name)} for ${fmtL(g.sum.ms)}.</div><div style="color:var(--dim)">${fmtL(g.ms||0)} total play time</div></div></div>`:'';
const dt=g=>`<div class="hero${g.hero?' real':''}" style="background-image:url('${g.hero||g.cover||g.icon||''}')"></div><div class="dh">${g.logo&&!g.heroCustom?`<img class="logo" src="${esc(g.logo)}" onload="this.nextElementSibling.style.display='none'" onerror="this.remove()">`:''}<h2>${esc(g.name)}</h2><div class="bar">${notInst(g)?'<button class="btn b" style="margin:0" data-get>INSTALL</button>':''}<div class="pbtn"><button class="btn g big" data-play>▶ PLAY</button><button class="btn g dd" data-opt>▾</button></div><div class="ii"><span>LAST PLAYED</span><b>${g.last?ago(g.last):'Never'}</b></div><div class="ii ck"><svg viewBox="0 0 16 16" width="22" height="22"><circle cx="8" cy="8" r="6.5" fill="none" stroke="#c6d4df" stroke-width="1.6"/><path d="M8 4v4.2l2.8 1.6" stroke="#c6d4df" stroke-width="1.6" fill="none"/></svg><div><span>PLAY TIME</span><b>${g.ms?fmtL(g.ms):'None'}</b></div></div><span class="sqs"><i class="sq${INF[g.id]?' on':''}" data-info>i</i><i class="sq${g.fav?' on fv':''}" data-fav>♥</i></span></div></div><div class="tabs">${[['store','Store Page'],['dlc','DLC'],['hub','Community Hub'],['disc','Discussions'],['guides','Guides'],['ws','Workshop'],['sup','Support']].map(([k,l])=>`<a data-lk="${k}"${TAB[g.id]==k?' class="on"':''}>${l}</a>`).join('')}</div>${TAB[g.id]&&g.appid?`<div class="tp" id="tp"><div class="tl">Loading…<br><button class="btn lo" data-ext="${TAB[g.id]}">OPEN ON STEAM ↗</button></div></div>`:''}${nbHTML(g)}${INF[g.id]?detHTML(g):''}${sumHTML(g)}<h4>NOTES</h4><textarea id="gn" placeholder="Add a note…">${esc(g.note||'')}</textarea>`;
const ago=t=>{const d=Math.floor((new Date().setHours(0,0,0,0)-new Date(t).setHours(0,0,0,0))/864e5);return d<=0?'Today':d==1?'Yesterday':d<7?d+' days ago':new Date(t).toLocaleDateString(undefined,{month:'short',day:'numeric'})};
const rtile=g=>`<div class="rt">${tile(g)}<div class="cap">${ago(g.last)}${g.ms?' · '+fmt(g.ms):''}</div></div>`;
const loads=u=>new Promise(ok=>{const i=new Image();i.onload=()=>ok(1);i.onerror=()=>ok(0);setTimeout(()=>ok(0),8000);i.src=u});

const nmz=s=>String(s).toLowerCase().replace(/[^a-z0-9]/g,''),HF=new Set();
async function fetchHero(g){if(g.heroCustom||HF.has(g.id))return;if(g.heroTried===2){if(g.hero&&!g.logo&&g.appid&&!g.logoTried){g.logoTried=1;HF.add(g.id);try{const lg=await firstLoad((await artUrls(g.appid)).logo);if(lg){g.logo=lg;save();if(V===g.id)render()}}catch(e){}HF.delete(g.id)}return}HF.add(g.id);let ok=0,id=g.appid;
 try{if(!id){const j=await jget(`https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(g.name)}&cc=us&l=en`),it=nmz(g.name)&&((j.items||[]).find(i=>nmz(i.name)==nmz(g.name))||(j.items||[]).find(i=>nmz(i.name).startsWith(nmz(g.name))&&(!i.type||i.type=='app')));ok=1;if(it){id=it.id;g.appid=id}}else ok=1}catch(e){}
 if(id){try{const U=await artUrls(id),[hu,cu]=await Promise.all([firstLoad(U.hero),g.cover?'':firstLoad(U.cover.concat(U.header))]);
  if(hu){g.hero=hu}
  if(hu&&!g.logo){const lg=await firstLoad(U.logo);if(lg)g.logo=lg}
  if(cu)g.cover=cu;if(!hu||(!g.cover&&!cu))ok=(g.heroN=(g.heroN||0)+1)>=3?1:0;else if(!hu)ok=0}catch(e){ok=0}}
 if(ok&&(g.hero||g.heroN>=3))g.heroTried=2;
 HF.delete(g.id);save();if(V===g.id&&ok)render()}
const FN={all:'All games',fav:'Favorites',played:'Played',never:'Never played'};
const flt=g=>{const f=S.flt||'all';return f=='fav'?g.fav:f=='played'?g.plays>0:f=='never'?!g.plays:true};
function fmenu(){const box=$('#dlg .box');
 box.innerHTML=`<h3>FILTER</h3>${Object.entries(FN).map(([k,v])=>`<div class="mi" data-f="${k}">${(S.flt||'all')==k?'●':'○'}  ${v}</div>`).join('')}<div style="margin-top:10px"><button class="btn" data-f="x">CLOSE</button></div>`;
 box.onclick=e=>{const m=e.target.closest('[data-f]');if(!m)return;if(m.dataset.f!='x'){S.flt=m.dataset.f;save();render()}close()};$('#dlg').classList.add('on')}
const ntile=g=>wtile(g).replace(/<div class="cap2">.*<\/div><\/div>$/,'<div class="cap2"><span>'+(born(g)>1e12?'Added '+ago(born(g)).replace(/^Today$/,'today').replace(/^Yesterday$/,'yesterday'):'Not played yet')+'</span></div></div>');
const wtile=g=>{const bg=g.hero||g.cover||g.icon||'';return `<div class="rt"><div class="tile wt" data-id="${g.id}">${bg?`<div class="bg${g.hero?' real':''}" style="background-image:url('${bg}')"></div>`:`<div class="bg real ph0"></div>`}<div class="wc">${g.logo&&!g.heroCustom?`<img class="wl" src="${esc(g.logo)}" onload="this.nextElementSibling.style.display='none'" onerror="this.remove()">`:g.icon?`<img class="wi" src="${g.icon}">`:''}<b>${esc(g.name)}</b></div><span class="pl">▶ PLAY</span></div><div class="cap2"><span>${ago(g.last)}</span>${g.ms?'<em>Total: '+fmtL(g.ms)+'</em>':''}</div></div>`};
const SN={az:'Alphabetical',recent:'Recent Activity',ready:'Ready to Play',plays:'Most Played'};
const srt=a=>[...a].sort(S.sort=='ready'?(x,y)=>(notInst(x)?1:0)-(notInst(y)?1:0)||(x.sortName||x.name).localeCompare(y.sortName||y.name):S.sort=='recent'?(x,y)=>(y.last||0)-(x.last||0)||(x.sortName||x.name).localeCompare(y.sortName||y.name):S.sort=='plays'?(x,y)=>(y.ms||0)-(x.ms||0)||(y.plays||0)-(x.plays||0)||(x.sortName||x.name).localeCompare(y.sortName||y.name):(x,y)=>(x.sortName||x.name).localeCompare(y.sortName||y.name));
const cycTw=()=>{S.tw=({100:132,132:164}[S.tw||132])||100;save();render()};
function render(){
 document.body.classList.toggle('bam',!!S.bam);
 const q=$('#q').value.toLowerCase(),L=S.games.filter(g=>g.name.toLowerCase().includes(q)&&flt(g)&&!g.hid);
 $('.ghd').textContent='Games'+((S.flt||'all')!='all'?' · '+FN[S.flt]:'')+'  ⌄';$('.ghd').classList.toggle('on',(S.flt||'all')!='all');
 const G=[['FAVORITES',L.filter(g=>g.fav)]];
 [...new Set(L.map(g=>g.cat).filter(Boolean))].sort().forEach(c=>G.push([c.toUpperCase(),L.filter(g=>g.cat===c)]));
 G.push(['UNCATEGORIZED',L.filter(g=>!g.cat)]);
 $('#cats').innerHTML=G.filter(x=>x[1].length).map(([k,a])=>{const o=S.open[k]!==false;return `<div class="ch" data-k="${esc(k)}">${o?'−':'+'}<span>${esc(k)}</span><em>(${a.length})</em></div>`+(o?srtn(a).map(g=>`<div class="it${g.id===V?' sel':''}${notInst(g)?' ni':''}" data-id="${g.id}">${ico(g)}<span>${esc(g.name)}${notInst(g)?' – Not installed':''}</span></div>`).join(''):'')}).join('')||'';
 const R=L.filter(g=>g.last).sort((a,b)=>b.last-a.last).slice(0,12),UP=L.filter(g=>!g.last&&!g.plays).sort((a,b)=>born(b)-born(a)).slice(0,8);
 $('#main').innerHTML=(S.nr?'':wnHTML())+(R.length&&!S.nr?`<h4 class="sh2">Recent Games <i>⌄</i></h4><div class="row">${R.map(wtile).join('')}</div>`:'')+(UP.length&&!S.nr?`<h4 class="sh2">Play Next <i>⌄</i></h4><div class="row">${UP.map(ntile).join('')}</div>`:'')+(S.shelves||[]).map(k=>{const a=L.filter(g=>k=='FAVORITES'?g.fav:k=='UNCATEGORIZED'?!g.cat:(g.cat||'').toUpperCase()==k);return a.length?`<h4 class="sh2">${esc(k[0]+k.slice(1).toLowerCase())} <i>⌄</i></h4><div class="row">${srt(a).slice(0,12).map(tile).join('')}</div>`:''}).join('')+(S.games.length?`<h4 class="hh sh2"><span>All Games <em>(${L.length})</em> <i>⌄</i></span><span class="srt">SORT BY <b>${SN[S.sort||'az']} ⌄</b></span></h4>`+(L.length?`<div class="grid">${srt(L).map(tile).join('')}</div>`:`<div class="e">No games match your search or filter.</div>`):`<div class="emp"><div class="et">Your library is empty</div><div class="es">Games you add will show up here.</div><button class="btn g" id="eag" style="margin-top:12px">ADD A GAME</button></div>`);
 $('#main').style.setProperty('--tw',(S.tw||132)+'px');$('#bkb').classList.toggle('dim',hi==0);$('#fwd').classList.toggle('dim',hi>=H.length-1);fpr();{const so=V=='store'||/^sa:/.test(V||'');$('#st').classList.toggle('on',so);document.body.classList.toggle('ist',so);if(so)$('#lb').classList.remove('on')}{const gv=V&&find(V);if(gv){$('#main').innerHTML=dt(gv);fetchHero(gv);fillTab(gv)}else if(V=='store'||/^sa:/.test(V||'')){$('#main').innerHTML=storeShell();storeLoad()}else if(V=='p:me'){$('#main').innerHTML=profHTML()}else if(V=='cols'){const C=G.filter(x=>x[1].length);$('#main').innerHTML=`<h4 class="sh2">Collections <em>(${C.length})</em></h4><div class="grid">${C.map(([k,a])=>`<div class="ccd" data-cc="${esc(k)}"><b>${esc(k[0]+k.slice(1).toLowerCase())}</b><span>${a.length} game${a.length==1?'':'s'}${(S.shelves||[]).includes(k)?' · on Home':''}</span><div class="cst">${a.slice(0,4).map(g=>`<i style="background-image:url('${g.cover||g.icon||''}')"></i>`).join('')}</div></div>`).join('')}</div>`}else if(V=='hidden'){const a=S.games.filter(g=>g.hid&&g.name.toLowerCase().includes(q));$('#main').innerHTML=`<h4 class="sh2">Hidden Games <em>(${a.length})</em></h4>`+(a.length?`<div class="grid">${srt(a).map(tile).join('')}</div>`:`<div class="emp"><div class="et">No hidden games</div><div class="es">Use Manage › Hide this game on any game’s menu.</div></div>`)}else if(V&&V.slice(0,2)=='c:'){const k=V.slice(2),a=L.filter(g=>k=='FAVORITES'?g.fav:k=='UNCATEGORIZED'?!g.cat:(g.cat||'').toUpperCase()==k);$('#main').innerHTML=`<h4>${esc(k)} <em>(${a.length})</em> <button class="btn s" id="pinsh" data-k="${esc(k)}" style="margin:0 0 0 10px">${(S.shelves||[]).includes(k)?'UNPIN FROM HOME':'PIN TO HOME'}</button></h4><div class="grid">${srt(a).map(tile).join('')}</div>`}}if(!V)loadNews();
 {const m=$('#main');if(ANIM){m.classList.remove('ent');void m.offsetWidth;m.querySelectorAll('.grid .tile,.row .rt,.row>.tile,.ccd').forEach((el,i)=>el.style.setProperty('--i',Math.min(i,14)));m.classList.add('ent');ANIM=0}else m.classList.remove('ent')}
 $('#dl').innerHTML='<svg viewBox="0 0 16 16" width="17" height="17"><rect x="1.2" y="1.2" width="13.6" height="13.6" rx="2" fill="none" stroke="#fff" stroke-width="1.4"/><path d="M8 3.8v5.6M5.5 7.2L8 9.7l2.5-2.5M4.8 11.8h6.4" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg> Manage Downloads';$('#nm').textContent=S.user||'Guest';$('#pn').textContent=S.user||'Guest';$('#pn').style.color=isOff()?'#898989':'#57cbde';$('#bd').classList.toggle('on',!!S.nu);$('#lb').classList.toggle('on',V!=='p:me'&&V!=='store'&&!/^sa:/.test(V||''));$('#nm').classList.toggle('on',V==='p:me');document.body.classList.toggle('bpm',!!S.bpm);$('#bp').classList.toggle('on',!!S.bpm);const pf=$('#pfp');pf.style.borderColor=isOff()?'#898989':'#57cbde';pf.style.backgroundImage=S.pfp?`url("${S.pfp}")`:'none';pf.textContent=S.pfp?'':(S.user||'Guest')[0].toUpperCase();$('#mid').style.backgroundImage=S.wall?`url("${S.wall}")`:'none';document.body.classList.toggle('wp',!!S.wall);
 $('#pc').innerHTML=[...new Set(S.games.map(g=>g.cat).filter(Boolean))].map(c=>`<option value="${esc(c)}">`).join('');
 document.querySelectorAll('[data-id]').forEach(el=>press(el,()=>{const g=find(el.dataset.id);if(!g)return;if(el.classList.contains('it'))nav(g.id);else launch(g)},()=>{const g=find(el.dataset.id);g&&edit(g)}))}
$('#cats').addEventListener('click',e=>{const h=e.target.closest('.ch');if(h){const k=h.dataset.k;if(e.target.closest('span'))nav('c:'+k);else{S.open[k]=S.open[k]===false;save();render()}}});
$('#q').addEventListener('input',render);
function shrink(file,w,h,type){return new Promise(ok=>{const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),s=Math.max(w/i.width,h/i.height),dw=i.width*s,dh=i.height*s;x.drawImage(i,(w-dw)/2,(h-dh)/2,dw,dh);ok(c.toDataURL(type,.85))};i.onerror=()=>ok(null);i.src=r.result};r.onerror=()=>ok(null);r.readAsDataURL(file)})}
const nraw=f=>new Promise((ok,no)=>{const id='n'+Math.random().toString(36).slice(2);try{f(id)}catch(e){return no()}let n=0;const t=setInterval(()=>{let r=null;try{r=Android.fetchGet(id)}catch(e){clearInterval(t);return no()}if(r!=null){clearInterval(t);r=='__ERR__'?no():ok(r)}else if(++n>500){clearInterval(t);no()}},50)});
const nimg=u=>(typeof Android!=='undefined'&&typeof Android.fetchImg=='function'&&/^https:\/\//.test(u))?nraw(id=>Android.fetchImg(id,u)).then(r=>/^data:image\//.test(r)?r:null).catch(()=>null):Promise.resolve(null);
const fromUrl=(u,w,h,t)=>new Promise(async ok=>{const s0=(await nimg(u))||u,i=new Image();if(!/^data:/.test(s0))i.crossOrigin='anonymous';i.onload=()=>{try{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),s=Math.max(w/i.width,h/i.height),dw=i.width*s,dh=i.height*s;x.drawImage(i,(w-dw)/2,(h-dh)/2,dw,dh);ok(c.toDataURL(t,.85))}catch(e){ok(null)}};i.onerror=()=>ok(null);setTimeout(()=>ok(null),12000);i.src=s0});
const tfetch=u=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),8000);return fetch(u,{signal:c.signal}).then(r=>r.ok?r.json():Promise.reject()).finally(()=>clearTimeout(t))};
const PX=['https://corsproxy.io/?url=','https://api.allorigins.win/raw?url='];
async function viaPx(u){for(const p of PX){try{return await tfetch(p+encodeURIComponent(u))}catch(e){}}throw 0}
const SH=/^https:\/\/(store|api)\.steampowered\.com\//,NAT=()=>window.Android&&typeof Android.fetchStart=='function';
/* native path: the Android app downloads the Steam data itself (no browser CORS block) */
const nget=(u,raw)=>new Promise((ok,no)=>{const id='f'+Math.random().toString(36).slice(2);Android.fetchStart(id,u);let n=0;const t=setInterval(()=>{let r=null;try{r=Android.fetchGet(id)}catch(e){clearInterval(t);return no()}
 if(r!=null){clearInterval(t);if(r=='__ERR__')return no();try{ok(raw?r:JSON.parse(r))}catch(e){no()}}else if(++n>260){clearInterval(t);no()}},60)});
const jget=(u,o)=>SH.test(u)&&NAT()?nget(u):tfetch(u).catch(e=>SH.test(u)?viaPx(u):Promise.reject(e));
const jp=u=>new Promise((ok,no)=>{const k='cb'+Math.random().toString(36).slice(2),e=document.createElement('script');window[k]=d=>{ok(d);e.remove();delete window[k]};e.onerror=()=>{no();e.remove()};e.src=u+'&callback='+k;document.body.appendChild(e);setTimeout(no,5000)});
async function srcs(kind,nm){const c=kind=='cover',q=encodeURIComponent(nm),T=[];
 if(kind=='hero'){const w=nm.split(/\s+/),V=[nm,w.slice(0,-1).join(' '),w.slice(0,2).join(' ')].filter((x,i,a)=>x&&a.indexOf(x)==i);
  for(const t of V){try{const j=await jget(`https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(t)}&cc=us&l=en`);if(j.items.length){const ids=j.items.slice(0,8).map(i=>+i.id),A=await steamAssets(ids);return ids.map((id,k)=>{const u=(A[k]&&A[k].hero)||LG+id+'/library_hero.jpg';return{t:u,u}})}}catch(e){}}return[]}
 if(c)T.push(jget(`https://store.steampowered.com/api/storesearch/?term=${q}&cc=us&l=en`).then(async j=>{const ids=j.items.slice(0,6).map(i=>+i.id),A=await steamAssets(ids);return ids.map((id,k)=>{const u=(A[k]&&A[k].cover)||LG+id+'/library_600x900.jpg';return{t:u,u}})}));
 else T.push(jp(`https://itunes.apple.com/search?term=${q}&entity=software&limit=10`).then(j=>j.results.map(r=>({t:r.artworkUrl100,u:r.artworkUrl512}))));
 T.push(jget(`https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${q}%20video%20game&gsrlimit=8&prop=pageimages&piprop=thumbnail&pithumbsize=${c?400:160}&format=json&origin=*`).then(j=>Object.values(j.query?.pages||{}).filter(p=>p.thumbnail).map(p=>({t:p.thumbnail.source,u:p.thumbnail.source}))));
 return (await Promise.allSettled(T.map(p=>Promise.race([p,new Promise((_,n)=>setTimeout(n,5000))])))).flatMap(r=>r.status=='fulfilled'?r.value:[])}
async function browse(kind,nm,bs){const c=kind=='cover',q=encodeURIComponent(nm+(kind=='hero'?' steam library hero banner':c?' cover art':' icon'));bs.style.display='block';bs.innerHTML='Searching for “'+esc(nm)+'”…';
 const seen=new Set(),L=(await srcs(kind,nm)).filter(i=>i&&i.u&&i.t&&!seen.has(i.u)&&seen.add(i.u)),
 links=[['Google Images',`https://www.google.com/search?tbm=isch&q=${q}`]].map(([t,u])=>`<a class="btn b" target="_blank" rel="noopener" href="${u}">${t}</a>`).join('');
 bs.innerHTML=(L.length?`Tap an image to use it.<div style="display:flex;flex-wrap:wrap;gap:6px;max-height:210px;overflow-y:auto;margin:6px 0">${L.map(i=>`<img data-u="${esc(i.u)}" src="${esc(i.t)}" onerror="this.remove()" style="width:${kind=='hero'?150:c?70:56}px;height:${kind=='hero'?48:c?105:56}px;object-fit:cover;background:#1b2838;border:1px solid #2a3a4c">`).join('')}</div>`:'Nothing found in the app for that name.')+`<div style="margin-top:4px">Or search the web:<br>${links}</div>`}

/* Built-in SteamGridDB key: paste yours here once (free: steamgriddb.com > profile > Preferences > API) and every user gets the big image library with no setup. */
const SGDB_KEY='3a3c0ebe3bf4d9f9f17e593db9dc1c92';
const fitImg=(i,w)=>{const s=Math.min(1,w/i.width),c=document.createElement('canvas');c.width=Math.max(1,Math.round(i.width*s));c.height=Math.max(1,Math.round(i.height*s));c.getContext('2d').drawImage(i,0,0,c.width,c.height);return c.toDataURL('image/png')};
const fitUrl=(u,w)=>new Promise(async ok=>{const s0=(await nimg(u))||u,i=new Image();if(!/^data:/.test(s0))i.crossOrigin='anonymous';i.onload=()=>{try{ok(fitImg(i,w))}catch(e){ok(null)}};i.onerror=()=>ok(null);setTimeout(()=>ok(null),12000);i.src=s0});
const fitFile=(f,w)=>new Promise(ok=>{const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{try{ok(fitImg(i,w))}catch(e){ok(null)}};i.onerror=()=>ok(null);i.src=r.result};r.onerror=()=>ok(null);r.readAsDataURL(f)});
function sgKey(){const box=$('#dlg .box');box.className='box';box.innerHTML=`<h3>ARTWORK KEY</h3><p style="font-size:12px;color:#67768a">Optional. Use your own key for the online artwork library instead of the built-in one.</p><input type="text" id="kk" value="${esc(S.sgdb||'')}" placeholder="paste key" autocomplete="off" autocapitalize="off"><div style="margin-top:12px"><button class="btn g" data-a="ok">SAVE</button><button class="btn" data-a="b">← BACK</button></div>`;box.onclick=e=>{const a=e.target.closest('[data-a]');if(!a)return;if(a.dataset.a=='ok'){S.sgdb=$('#kk').value.trim();save();toast(S.sgdb?'Key saved':'Key removed')}menu('lib')};$('#dlg').classList.add('on')}
const parseId=v=>{const m=String(v).match(/app\/(\d+)|^\s*(\d{3,8})\s*$/);return m?+(m[1]||m[2]):0};
function edit(g,tab){
 const n=!g,d=n?{name:'',pkg:'',cat:'',fav:false,cover:'',icon:''}:{...g},box=$('#dlg .box');box.className='box pd';
 const bt=k=>`<button class="btn s" data-b="${k}">Browse online</button><button class="btn s" data-f="${k}">Choose from phone</button>`;
 box.innerHTML=`<div class="ph2"><span>${n?'ADD A GAME':esc(d.name||'Game')+' — PROPERTIES'}</span><u data-a="x">✕</u></div>
 <div class="pb2"><div class="pnv"><div data-pt="g" class="on">General</div><div data-pt="a">Artwork</div></div><div class="pc2">
 <div class="pane on" id="pg">${n?'':`<div class="mt">Launched ${d.plays||0}× · ${fmt(d.ms||0)} played</div>`}
  <label>NAME</label><input type="text" id="fn" value="${esc(d.name)}" placeholder="e.g. Minecraft" autocomplete="off"><label>SORT TITLE (optional)</label><input type="text" id="fst" value="${esc(d.sortName||'')}" placeholder="How it sorts in your library" autocomplete="off">
  <label>APP PACKAGE (the app that gets launched)</label><input type="text" id="fp" value="${esc(d.pkg)}" placeholder="com.mojang.minecraftpe" autocomplete="off" autocapitalize="off">
  <label>STEAM APP ID (optional) · loads the banner, logo, cover and icon</label><input type="text" id="fa" value="${d.appid||''}" placeholder="e.g. 1080110 or a store.steampowered.com/app/… link" autocomplete="off" autocapitalize="off">
  <button class="btn s" data-a="fid">FIND APP ID BY NAME</button><div id="fres"></div>
  <label>CATEGORY</label><input type="text" id="fc" list="pc" value="${esc(d.cat)}" placeholder="e.g. Action" autocomplete="off">
  <label class="chk"><input type="checkbox" id="ff" ${d.fav?'checked':''}> Add to FAVORITES</label></div>
 <div class="pane" id="pa"><div class="art3"><div><label>GAME BANNER</label><div class="pv bn" id="pbn"></div>${bt('hero')}${d.hero?'<button class="btn s" data-a="rb">Remove banner</button>':''}</div><div><label>COVER</label><div class="pv cv" id="pcv"></div>${bt('cover')}</div><div><label>ICON</label><div class="pv ic" id="pic"></div>${bt('icon')}</div></div>
  <div class="art3 a2"><div><label>GAME LOGO</label><div class="pv lg" id="plg"></div><button class="btn s" data-b="logo">Browse online</button><button class="btn s" data-f="logo">Choose from phone</button><button class="btn s" data-a="rl">Remove logo</button></div></div>
  <button class="btn b s" data-a="auto" style="margin-top:12px">AUTO-FILL FROM STEAM</button><div id="bs"></div></div>
 </div></div><input type="file" accept="image/*" id="fi" hidden>
 <div class="pf2"><span class="fas" id="fas"></span>${n?'':'<button class="btn r" data-a="del">REMOVE</button>'}<button class="btn" data-a="x">CANCEL</button><button class="btn g" data-a="ok">${n?'ADD':'SAVE'}</button></div>`;
 const pv=()=>{$('#pcv').style.backgroundImage=d.cover?`url(${d.cover})`:'none';$('#pic').style.backgroundImage=d.icon?`url(${d.icon})`:'none';$('#pbn').style.backgroundImage=d.hero?`url(${d.hero})`:'none';$('#plg').style.backgroundImage=d.logo?`url(${d.logo})`:'none'};pv();
 const st=t=>{const s=$('#fas');if(s)s.textContent=t};let tok=0,ft;
 async function steamArt(id,soft){const my=++tok;st('Looking up Steam artwork…');const U=await artUrls(id);
  const[hu,cu0]=await Promise.all([firstLoad(U.hero),firstLoad(U.cover)]);if(my!==tok)return false;
  const cu=cu0||await firstLoad(U.header);if(my!==tok)return false;
  if(!hu&&!cu){st('No Steam artwork found for App ID '+id);return false}
  d.appid=id;$('#fa').value=id;
  if(hu){d.hero=hu;d.heroCustom=0;d.heroTried=2;d.logo=await firstLoad(U.logo)}
  if(cu&&(!soft||!d.cover))d.cover=(await fromUrl(cu,300,450,'image/jpeg'))||cu;
  if(!soft||!d.icon){const ic=await mkIcon(U,hu,cu);d.icon=ic||(cu&&(await fromUrl(cu,128,128,'image/png')))||d.icon||''}
  if(my!==tok)return false;pv();st('Artwork loaded from Steam · App ID '+id);
  try{const j=await jget(`https://store.steampowered.com/api/appdetails?appids=${id}&l=english`),nn=j[id].data.name;if(nn){if(!$('#fn').value.trim())$('#fn').value=nn;st('Loaded “'+nn+'” from Steam · App ID '+id)}}catch(e){}
  return true}
 async function autoName(force){const v=$('#fn').value.trim();if(!v||parseId($('#fa').value)&&!force)return;if(!force&&(d.appid||d.hero))return;st('Searching Steam…');
  try{const j=await jget(`https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(v)}&cc=us&l=en`),it=(j.items||[]).find(i=>nmz(i.name)==nmz(v));if(it)await steamArt(it.id,!force);else st('No exact match on Steam. Enter its App ID, or use Browse online.')}catch(e){st('Couldn’t reach Steam. Check your connection.')}}
 const apps=()=>window.Android?getApps():[];
 $('#fn').onchange=e=>{const k=Object.keys(P).find(k=>k.toLowerCase()===e.target.value.trim().toLowerCase());if(k&&!$('#fp').value)$('#fp').value=P[k];autoName()};
 $('#fp').onchange=e=>{const v=e.target.value.trim(),a=apps().find(x=>x.pkg===v);if(a){if(!$('#fn').value.trim())$('#fn').value=a.name;if(!d.icon&&a.icon){d.icon=a.icon;pv()}}else{const k=Object.keys(P).find(k=>P[k]===v);if(k&&!$('#fn').value.trim())$('#fn').value=k}autoName()};
 $('#fa').oninput=()=>{clearTimeout(ft);const id=parseId($('#fa').value);if(id)ft=setTimeout(()=>steamArt(id,false),700);else st('')};
 let kind,armed=false;
 /* ---- SteamGridDB picker ---- */
 const SGKEY=()=>S.sgdb||SGDB_KEY;
 const SG={k:'',gid:0,gname:'',cands:[],page:1,items:[],more:0,busy:0,nf:0};
 const SGP={hero:'heroes',logo:'logos',cover:'grids',icon:'icons'},SGQ={hero:'&dimensions=1920x620,3840x1240,1600x650',cover:'&dimensions=600x900,342x482,660x930',logo:'',icon:''},SGL={hero:'banners',logo:'logos',cover:'covers',icon:'icons'};
 const sgf=async p=>{const KEY=SGKEY(),u='https://www.steamgriddb.com/api/v2/'+p,o={headers:{Authorization:'Bearer '+KEY}};let r=null;
  if(typeof Android!=='undefined'&&typeof Android.fetchApi=='function'){const t=await nraw(id=>Android.fetchApi(id,u,KEY)).catch(()=>null);if(t==null)throw 'net';if(t=='__H401'||t=='__H403')throw 'key';if(t=='__H404')return{success:true,data:[]};if(t.startsWith('__'))throw 'http';let j;try{j=JSON.parse(t)}catch(e){throw 'http'}if(!j.success)throw(/auth|key|token/i.test(JSON.stringify(j.errors||''))?'key':'http');return j}
  for(const m of [x=>x,x=>'https://corsproxy.io/?url='+encodeURIComponent(x),x=>'https://thingproxy.freeboard.io/fetch/'+x]){try{const t=await Promise.race([fetch(m(u),o),new Promise((_,n)=>setTimeout(n,9000))]);if(t.status==401||t.status==403){r=t;continue}if(t.ok||t.status==404){r=t;break}r=r||t}catch(e){}}
  if(!r)throw 'net';if(r.status==401||r.status==403)throw 'key';if(r.status==404)return{success:true,data:[]};if(!r.ok)throw 'http';const j=await r.json();if(!j.success)throw 'key';return j};
 async function sgOpen(k){SG.k=k;kind=k;const bs=$('#bs');bs.style.display='block';bs.scrollIntoView({block:'nearest',behavior:'smooth'});
  if(!SGKEY()){bs.innerHTML='Searching “'+esc($('#fn').value.trim()||d.name||'game')+'”…';try{await sgSteam(k)}catch(e){bs.innerHTML='Nothing found. Try the exact game name, or use Choose from phone.'}return}
  if(0){bs.innerHTML=`<b style="color:#fff">SteamGridDB</b> has thousands of community banners, logos, covers and icons for almost every game. It needs a free key, saved once on this phone:<br>1. Open steamgriddb.com and sign in<br>2. Profile → Preferences → API → copy your key<input type="text" id="sgk" placeholder="Paste your SteamGridDB API key" autocomplete="off" autocapitalize="off" style="margin-top:8px"><div style="margin-top:8px"><button class="btn g s" data-sgx="save">SAVE KEY</button><a class="btn s" target="_blank" rel="noopener" href="https://www.steamgriddb.com/profile/preferences/api">GET A KEY ↗</a></div>`;return}
  SG.page=1;SG.items=[];SG.nf=0;bs.innerHTML='Looking up “'+esc($('#fn').value.trim()||d.name||'game')+'”…';
  try{if(!SG.gid||SG.q!==($('#fn').value.trim()+'|'+parseId($('#fa').value)))await sgGame();await sgLoad()}catch(e){e==='key'?sgErr('key'):sgFall()}}
 async function sgFall(){const k=SG.k;try{if(k=='icon')return browse(k,$('#fn').value.trim()||'game',$('#bs'));await sgSteam(k);$('#bs').insertAdjacentHTML('afterbegin','<div class="sgn" style="color:#e8b64c;margin-bottom:6px">SteamGridDB didn’t respond, so these are Steam’s own images.</div>')}catch(e){$('#bs').innerHTML='Nothing found for that name. Check the name or App ID, or use Choose from phone.'}}
 async function sgSteam(k){const nm=$('#fn').value.trim()||d.name||'',aid=parseId($('#fa').value)||d.appid;let ids=aid?[+aid]:[];
  const w=nm.split(/\s+/),V=[nm,w.slice(0,-1).join(' '),w.slice(0,2).join(' ')].filter((x,i,a)=>x&&a.indexOf(x)==i);
  for(const t of V){if(ids.length>3)break;try{const j=await jget(`https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(t)}&cc=us&l=en`);ids=[...ids,...j.items.slice(0,8).map(i=>+i.id)].filter((x,i,a)=>a.indexOf(x)==i)}catch(e){}}
  if(!ids.length)throw 'none';ids=ids.slice(0,8);const A=await steamAssets(ids).catch(()=>[]);
  const F={hero:[(a,id)=>a&&a.hero,id=>LG+id+'/library_hero.jpg'],cover:[(a,id)=>a&&a.cover,id=>LG+id+'/library_600x900.jpg'],logo:[(a,id)=>a&&a.logo,id=>LG+id+'/logo.png']}[k];
  SG.k=k;SG.gname=nm;SG.more=0;SG.items=ids.map((id,i)=>{const u=F[0](A[i],id)||F[1](id);return{url:u,thumb:u}});sgDraw();
  const bs=$('#bs');bs.insertAdjacentHTML('beforeend','<div class="sgn" style="margin-top:4px">Not the right one? Search the web: <a class="btn s b" target="_blank" rel="noopener" href="https://www.google.com/search?tbm=isch&q='+encodeURIComponent(nm+' '+(k=='logo'?'logo png':k=='hero'?'steam library hero':'cover'))+'">Google Images</a></div>');bs.querySelectorAll('[data-sgx=chg],[data-sgx=key]').forEach(x=>x.remove())}
 async function sgGame(){const aid=parseId($('#fa').value)||d.appid,nm=$('#fn').value.trim()||d.name||'';SG.q=nm+'|'+parseId($('#fa').value);SG.cands=[];SG.gid=0;SG.gname='';
  if(aid){try{const j=await sgf('games/steam/'+aid);if(j.data&&j.data.id){SG.gid=j.data.id;SG.gname=j.data.name;SG.cands=[{id:j.data.id,name:j.data.name}]}}catch(e){if(e==='key')throw e}}
  if(nm){try{const j=await sgf('search/autocomplete/'+encodeURIComponent(nm)),L=(j.data||[]).slice(0,8);if(L.length){SG.cands=[...SG.cands,...L.filter(x=>!SG.cands.some(y=>y.id==x.id))];if(!SG.gid){const b=L.find(x=>nmz(x.name)==nmz(nm))||L[0];SG.gid=b.id;SG.gname=b.name}}}catch(e){if(e==='key')throw e}}
  if(!SG.gid)throw 'none'}
 async function sgLoad(more){const k=SG.k;if(SG.busy)return;SG.busy=1;
  try{const q=`${SGP[k]}/game/${SG.gid}?page=${SG.page-1}&types=static&nsfw=false&humor=any`;let j=await sgf(q+(SG.nf?'':SGQ[k]));
   if(!(j.data||[]).length&&!SG.nf&&SGQ[k]&&!more){SG.nf=1;j=await sgf(q)}
   const L=(j.data||[]).filter(x=>x&&x.url&&x.thumb);SG.items=more?SG.items.concat(L):L;SG.more=!!L.length&&(j.total||0)>SG.items.length;SG.busy=0;sgDraw()}catch(e){SG.busy=0;if(more)toast('Could not load more');else e==='key'?sgErr('key'):sgFall()}}
 function sgDraw(){const bs=$('#bs'),k=SG.k;
  bs.innerHTML=`<div class="sgh"><span>${esc(SG.gname)} · <b>${SGL[k]}</b></span><button class="btn s" style="margin:0" data-sgx="chg">CHANGE GAME</button></div>`+(SG.items.length?`<div class="sgn" style="margin-top:6px">Tap an image to use it</div><div class="sgg">${SG.items.map((x,i)=>`<img class="sg-${k}" data-sgx="p" data-i="${i}" loading="lazy" onerror="this.remove()" data-full="${esc(x.url)}" src="${esc(x.thumb)}">`).join('')}</div>${SG.more?'<button class="btn s" data-sgx="more">LOAD MORE</button>':''}`:`<div class="sgn" style="margin:10px 0">No ${SGL[k]} for this game. Try CHANGE GAME.</div>`)+(SGKEY()?'':'');sgUp()}
 function sgErr(e){const bs=$('#bs');bs.innerHTML=(e==='key'?'The artwork key wasn’t accepted.':e==='none'?'No match for this game.':'Couldn’t reach the artwork library. Check your connection.')+`<div style="margin-top:8px">${e==='key'?'<button class="btn s b" data-sgx="nokey">USE STEAM ART INSTEAD</button>':e==='none'?'<button class="btn s b" data-sgx="chg">SEARCH BY NAME</button>':'<button class="btn s b" data-sgx="retry">RETRY</button>'}</div>`}
 function sgChange(L){const bs=$('#bs');bs.innerHTML=`<div class="sgh"><input type="text" id="sgq" value="${esc($('#fn').value.trim()||d.name||'')}" placeholder="Game name" autocomplete="off" style="flex:1;min-width:120px"><button class="btn s b" style="margin:0" data-sgx="sq">SEARCH</button></div><div id="sgr">${(L||SG.cands).map((x,i)=>`<div class="mi" data-sgx="g" data-i="${i}">${esc(x.name)}${x.release_date?' · '+new Date(x.release_date*1000).getFullYear():''}</div>`).join('')}</div>`;SG.show=L||SG.cands}
 /* previews: start with SteamGridDB's tiny thumbnail, swap in the full image as each tile scrolls into view */
function sgUp(){if(SG.k!='hero'&&SG.k!='cover')return;const root=$('#bs .sgg');if(!root||!('IntersectionObserver' in window))return;let act=0;const q=[];
 const direct=el=>new Promise(ok=>{const im=new Image();im.onload=()=>{if(el.isConnected)el.src=el.dataset.full;ok()};im.onerror=ok;im.src=el.dataset.full});
 const small=d=>new Promise(ok=>{const im=new Image();im.onload=()=>{try{const w=Math.min(560,im.naturalWidth),c=document.createElement('canvas');c.width=w;c.height=Math.max(1,Math.round(im.naturalHeight*w/im.naturalWidth));c.getContext('2d').drawImage(im,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',.85))}catch(e){ok(null)}};im.onerror=()=>ok(null);im.src=d});
 const pump=()=>{while(act<2&&q.length){const el=q.shift();act++;(async()=>{try{const d=await nimg(el.dataset.full),src=d&&await small(d);if(src){if(el.isConnected)el.src=src}else await direct(el)}catch(e){}act--;pump()})()}};
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);q.push(e.target);pump()}}),{root,rootMargin:'120px',threshold:.01});
 root.querySelectorAll('img[data-full]').forEach(i=>io.observe(i))}
async function sgPick(i){const it=SG.items[i],k=SG.k;if(!it)return;toast('Saving…');let r;
  if(k=='cover')r=await fromUrl(it.url,300,450,'image/jpeg');else if(k=='hero')r=await fromUrl(it.url,960,310,'image/jpeg');else if(k=='icon')r=await fromUrl(it.url,128,128,'image/png');else r=await fitUrl(it.url,640);
  if(k=='hero'){d.hero=r||it.url;d.heroCustom=0;d.heroTried=2}
  else if(k=='logo'){d.logo=r||it.url;d.logoTried=1;d.heroCustom=0;if(d.hero)d.heroTried=2}
  else d[k]=r||it.url;
  pv();document.querySelectorAll('#bs .sgg img').forEach((el,n)=>el.classList.toggle('sel',n==i));toast(r?'Saved':'Saved (online link)')}
 async function sgAct(a,i){
  if(a=='save'){const v=($('#sgk')||{}).value;if(!v||!v.trim()){toast('Paste your key first');return}S.sgdb=v.trim();save();sgOpen(SG.k)}
  else if(a=='key'||a=='nokey'){SG.gid=0;try{await sgSteam(SG.k)}catch(e){sgErr('none')}}
  else if(a=='retry'){SG.gid=0;sgOpen(SG.k)}
  else if(a=='chg')sgChange()
  else if(a=='sq'){const q=($('#sgq')||{}).value;if(!q||!q.trim())return;$('#sgr').innerHTML='<div class="e">Searching…</div>';try{const j=await sgf('search/autocomplete/'+encodeURIComponent(q.trim()));sgChange((j.data||[]).slice(0,10));$('#sgq').value=q.trim();if(!(j.data||[]).length)$('#sgr').innerHTML='<div class="e">No results</div>'}catch(e){sgErr(e)}}
  else if(a=='g'){const x=(SG.show||SG.cands)[+i];if(!x)return;SG.gid=x.id;SG.gname=x.name;SG.q=$('#fn').value.trim()+'|'+parseId($('#fa').value);SG.page=1;SG.items=[];SG.nf=0;$('#bs').innerHTML='Loading…';sgLoad()}
  else if(a=='more'){SG.page++;sgLoad(true)}
  else if(a=='p')sgPick(+i)}
 const pickImg=async u=>{const m=kind=='hero'&&u.match(/apps\/(\d+)\/(?:[0-9a-f]{40}\/)?library_hero/);if(m){toast('Loading from Steam…');await steamArt(+m[1],false);return}
  const[w,h,t]=kind=='cover'?[300,450,'image/jpeg']:kind=='hero'?[960,310,'image/jpeg']:[64,64,'image/png'];toast('Saving…');const r=await fromUrl(u,w,h,t);d[kind]=r||u;if(kind=='hero'){d.heroCustom=1;d.logo=''}pv();toast(r?'Saved':'Saved (online link)')};
 box.onclick=async e=>{const pt=e.target.closest('[data-pt]');if(pt){box.querySelectorAll('[data-pt]').forEach(x=>x.classList.toggle('on',x===pt));$('#pg').classList.toggle('on',pt.dataset.pt=='g');$('#pa').classList.toggle('on',pt.dataset.pt=='a');return}
  const b=e.target.closest('[data-b],[data-f],[data-a],[data-u],[data-sg],[data-sgx]');if(!b)return;const D=b.dataset;if(D.sgx){sgAct(D.sgx,D.i);return}
  if(D.b){kind=D.b;if(D.b=='icon'&&!SGKEY())browse(D.b,$('#fn').value.trim()||'game',$('#bs'));else sgOpen(D.b)}
  if(D.u)pickImg(D.u);
  if(D.f){kind=D.f;$('#fi').click()}
  if(D.a=='x')close();
  if(D.a=='auto'){const id=parseId($('#fa').value);if(id)steamArt(id,false);else if($('#fn').value.trim())autoName(true);else toast('Enter a name or App ID first')}
  if(D.a=='fid'){finder($('#fres'),$('#fn').value.trim(),id=>{$('#fres').innerHTML='';$('#fa').value=id;steamArt(id,false)})}
  if(D.a=='rb'){d.hero='';d.heroCustom=0;d.logo='';d.heroTried=0;pv();toast('Banner removed')}
  if(D.a=='rl'){d.logo='';d.logoTried=1;pv();toast('Logo removed')}
  if(D.a=='del'){if(!armed){armed=true;b.textContent='TAP AGAIN TO REMOVE';return}S.games=S.games.filter(x=>x.id!==g.id);save();render();close()}
  if(D.a=='ok'){const name=$('#fn').value.trim();if(!name){toast('Enter a name');return}const aid=parseId($('#fa').value);
   const v={name,pkg:$('#fp').value.trim(),cat:$('#fc').value.trim(),fav:$('#ff').checked,pin:0,sortName:$('#fst').value.trim(),cover:d.cover,icon:d.icon,hero:d.hero||'',heroCustom:d.heroCustom||0,logo:d.logo||'',heroTried:d.heroTried||0,appid:aid||0};
   if(!n&&(g.appid||0)!==(aid||0))v.det=null;
   if(n&&v.pkg&&S.games.some(x=>x.pkg===v.pkg)){toast('Already in your library');return}
   if(n)notify('Added '+(v.name||'a game')+' to your library');if(n)S.games.push({id:Date.now()+Math.random().toString(36).slice(2,7),...v});else Object.assign(g,v);
   save();render();close()}};
 $('#fi').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  const r=kind=='logo'?await fitFile(f,640):kind=='cover'?await shrink(f,300,450,'image/jpeg'):kind=='hero'?await shrink(f,960,310,'image/jpeg'):await shrink(f,64,64,'image/png');
  if(r){d[kind]=r;if(kind=='hero'){d.heroCustom=1;d.logo=''}if(kind=='logo'){d.heroCustom=0;if(d.hero)d.heroTried=2}pv()}else toast('Could not read that image')};
 $('#dlg').classList.add('on');if(tab=='a')box.querySelector('[data-pt=a]').click();if(d.name&&!d.appid&&!d.hero&&!d.heroCustom)autoName()}
const uid=()=>Date.now()+Math.random().toString(36).slice(2,7);
const raw=f=>new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>ok(null);r.readAsDataURL(f)});
let fk;
function backup(){const box=$('#dlg .box');
 box.innerHTML=`<h3>BACKUP / RESTORE</h3><p style="font-size:12px;color:#67768a;margin:0 0 6px">COPY, then paste it somewhere safe (Notes, Discord DM). To restore, paste it here and tap RESTORE.</p><textarea id="bk" style="width:100%;height:110px;background:#0e1620;color:#c6d4df;border:1px solid #2a3a4c;font-size:11px"></textarea><div style="margin-top:10px"><button class="btn g" data-a="c">COPY</button><button class="btn b" data-a="r">RESTORE</button><button class="btn" data-a="b">← BACK</button></div>`;
 const t=$('#bk');t.value=JSON.stringify(S);
 box.onclick=e=>{const a=e.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;
  if(k=='c'){t.select();let ok=false;try{ok=document.execCommand('copy')}catch(x){}try{navigator.clipboard.writeText(t.value);ok=true}catch(x){}toast(ok?'Copied':'Select all and copy manually')}
  else if(k=='r'){try{const v=JSON.parse(t.value);if(!Array.isArray(v.games))throw 0;S={open:{},user:'Guest',...v};save();render();notify('Library restored from backup');toast('Restored '+v.games.length+' games');menu()}catch(x){toast('That isn’t a valid backup')}}
  else menu('bk')}}
function fpr(){{const fe=$('#fe');if(fe){const lk=!!S.link;fe.innerHTML=`<div class="fsr"><svg viewBox="0 0 16 16" width="13" height="13"><circle cx="6.5" cy="6.5" r="4.5" fill="none" stroke="#8f98a0" stroke-width="1.6"/><path d="M10 10l4 4" stroke="#8f98a0" stroke-width="1.6" stroke-linecap="round"/></svg><span>Search friends</span></div><div class="fsc"><div class="fsh"><i>▾</i>FRIENDS <em>${lk?'':'(0)'}</em></div><div class="fbd">${lk?`Your friends list and chat live on Steam.<button class="btn b" data-fr="friends">VIEW FRIENDS ↗</button><button class="btn" data-fr="chat">OPEN CHAT ↗</button>`:`Link your Steam profile to see who’s online and chat.<button class="btn b" data-fr="link">LINK STEAM PROFILE</button>`}</div></div><div class="fsc"><div class="fsh"><i>▾</i>GROUPS <em>(${GR().length})</em></div><div class="fbd" style="padding-bottom:6px">${GR().length?GR().map(g=>`<div class="ra" style="padding:5px 0">${g.i?`<img src="${esc(g.i)}" onerror="this.remove()" style="width:24px;height:24px;flex:none">`:''}<span>${esc(g.n)}</span>${g.m?`<em>${esc(g.m)}</em>`:''}</div>`).join(''):'No groups yet.'}</div></div><div class="fsc"><div class="fsh"><i>▾</i>RECENT CHATS <em>(0)</em></div><div class="fbd" style="padding-bottom:6px">No recent chats.</div></div>`}}const a=$('#fpf');a.style.backgroundImage=S.pfp?`url("${S.pfp}")`:'none';a.textContent=S.pfp?'':(S.user||'Guest')[0].toUpperCase();a.style.borderColor=isOff()?'#898989':'#57cbde';$('#fpn').textContent=S.user||'Guest';$('#fps').textContent=STN[S.st||'on']+'  ⌄'}
const notify=x=>{S.nt=[{t:Date.now(),x},...(S.nt||[])].slice(0,20);S.nu=1;save()};
function news(){const box=$('#dlg .box'),N=[['Game banners','Set your own wide banner for any game: open the game, tap ▾ next to PLAY, then Set game banner.'],['Steam pages in the app','Store Page, DLC and Community Hub now open right inside the game page using its App ID. Don’t know the App ID? Tap Find App ID and search by name.'],['Post-game summary','See how long you played right after you come back from a game.'],['Big Picture','Tap the monitor icon for a view without the sidebar and with bigger tiles.'],['Notifications','The bell keeps a list of what happened in your library.']];
 box.innerHTML=`<h3>WHAT’S NEW</h3>${N.map(([a,b])=>`<div class="sro" style="display:block"><b style="color:#fff">${a}</b><div style="text-align:left;color:var(--dim);font-size:12px">${b}</div></div>`).join('')}<div style="margin-top:10px"><button class="btn">CLOSE</button></div>`;box.onclick=close;$('#dlg').classList.add('on')}
function bells(){const box=$('#dlg .box'),L=S.nt||[];S.nu=0;save();render();
 box.innerHTML=`<h3>NOTIFICATIONS</h3>${L.length?L.map(n=>`<div class="sro"><span>${esc(n.x)}</span><div>${ago(n.t)}</div></div>`).join(''):'<p style="color:var(--dim);margin:8px 0 12px">You’re all caught up.</p>'}<div style="margin-top:10px"><button class="btn">CLOSE</button>${L.length?'<button class="btn" data-n="c">CLEAR</button>':''}</div>`;
 box.onclick=e=>{if(e.target.closest('[data-n]')){S.nt=[];save()}close()};$('#dlg').classList.add('on')}
function splashFill(){const L=S.games.filter(g=>g.cover||g.icon||g.hero),c=[];
 for(let i=0;i<36;i++){const g=L[i%Math.max(L.length,1)],u=g&&(g.cover||g.hero||g.icon);c.push(`<div style="${u?`background-image:url('${u}');`:`background:linear-gradient(160deg,hsl(${(i*47)%360} 40% 30%),#0e1620);`}filter:hue-rotate(${(i*37)%70-35}deg) brightness(${.7+((i*13)%5)/10});animation-delay:${-(i%7)*.5}s"></div>`)}
 $('#sbg').innerHTML=c.join('');
 const W=L.map(g=>g.hero||g.cover||g.icon).sort(()=>Math.random()-.5).slice(0,4),dur=Math.max(W.length,3)*1.6;
 $('#swp').innerHTML=W.map((u,i)=>`<div style="background-image:url('${u}');animation-duration:${dur}s;animation-delay:${(i*1.6-.4).toFixed(1)}s"></div>`).join('');
 const a=$('#sa');a.style.backgroundImage=S.pfp?`url("${S.pfp}")`:'none';a.textContent=S.pfp?'':(S.user||'Guest')[0].toUpperCase();$('#sn').textContent=S.user||'Guest'}
function pop(el,items,cur,fn,cls){document.querySelectorAll('.pop').forEach(x=>x.remove());const r=el.getBoundingClientRect(),d=document.createElement('div');d.className='pop'+(cls?' '+cls:'');d.style.cssText=cls&&cls.includes('lft')?`top:${r.bottom+2}px;left:${r.left}px`:`top:${r.bottom+2}px;right:${innerWidth-r.right}px`;d.innerHTML=items.map(([v,l])=>v=='-'?'<hr>':`<div data-v="${v}">${cur==v?'✓  ':''}${l}</div>`).join('');d.onclick=e=>{const v=e.target.closest('[data-v]');if(v)fn(v.dataset.v);d.remove()};document.body.appendChild(d);setTimeout(()=>addEventListener('click',()=>d.remove(),{once:true}),0)}
function gmenu(g,sub){const box=$('#dlg .box');
 const mi=(k,t,x)=>`<div class="mi" data-g="${k}"${x||''}>${t}</div>`,bk=mi('bk','← Back');
 const body=sub=='add'?mi('f',g.fav?'Remove from Favorites':'Favorites')+mi('c','Collection…'+(g.cat?' ('+esc(g.cat)+')':''))+bk
  :sub=='mng'?mi('e','Set custom artwork…')+mi('bn','Set game banner…')+mi('h',g.hid?'Unhide this game':'Hide this game')+mi('r','Remove from library',' style="color:#e57373"')+bk
  :mi('play','Play')+mi('sa','Add to&nbsp;&nbsp;›')+mi('sm','Manage&nbsp;&nbsp;›')+mi('pr','Properties…');
 box.innerHTML=`<h3>${esc(g.name)}</h3>${body}<div style="margin-top:10px"><button class="btn" data-g="x">CLOSE</button></div>`;
 box.onclick=e=>{const m=e.target.closest('[data-g]');if(!m)return;const k=m.dataset.g;
  if(k=='play'){close();launch(g)}
  else if(k=='sa')gmenu(g,'add');else if(k=='sm')gmenu(g,'mng');else if(k=='bk')gmenu(g);
  else if(k=='pr')edit(g);
  else if(k=='f'){g.fav=!g.fav;save();render();gmenu(g,'add')}
  else if(k=='c')coll(g);
  else if(k=='bn'){edit(g,'a');const b=document.querySelector('[data-b=hero]');b&&b.click()}
  else if(k=='e')edit(g,'a');
  else if(k=='h'){g.hid=!g.hid;save();toast(g.hid?'Hidden. Find it under Library › Hidden Games':'Game unhidden');if(g.hid&&V===g.id)nav(null);else render();close()}
  else if(k=='r'){if(!m.dataset.s){m.dataset.s=1;m.textContent='Tap again to confirm';return}S.games=S.games.filter(x=>x.id!==g.id);nav(null);save();render();close()}
  else close()};
 $('#dlg').classList.add('on')}
function coll(g){const box=$('#dlg .box'),C=[...new Set(S.games.map(x=>x.cat).filter(Boolean))].sort();
 box.innerHTML=`<h3>ADD TO COLLECTION</h3>${C.map(c=>`<div class="mi" data-c="${esc(c)}">${g.cat===c?'✓  ':''}${esc(c)}</div>`).join('')}<label>NEW COLLECTION</label><input type="text" id="nc" placeholder="e.g. Action" autocomplete="off"><div style="margin-top:10px"><button class="btn g" data-c="+">ADD</button>${g.cat?'<button class="btn" data-c="-">REMOVE</button>':''}<button class="btn" data-c="b">← BACK</button></div>`;
 box.onclick=e=>{const m=e.target.closest('[data-c]');if(!m)return;const k=m.dataset.c;
  if(k=='b'){gmenu(g);return}
  if(k=='+'){const v=$('#nc').value.trim();if(!v){toast('Type a name');return}g.cat=v}else if(k=='-')g.cat='';else g.cat=g.cat===k?'':k;
  save();render();gmenu(g)};$('#dlg').classList.add('on')}
function menu(t){t=t||'acc';const box=$('#dlg .box'),T=[['acc','Account'],['ui','Interface'],['lib','Library'],['bk','Backup']];
 const seg=(k,o,c)=>`<div class="seg">${o.map(([v,l])=>`<button class="btn${c==v?' b':''}" data-s="${k}:${v}">${l}</button>`).join('')}</div>`,row=(l,c)=>`<div class="sro"><span>${l}</span><div>${c}</div></div>`;
 let h='';
 if(t=='acc')h=row('Profile name',esc(S.user||'Guest'))+row('Steam profile',S.link?esc(S.link.replace(/^https?:\/\//,'')):'Not linked')+'<div style="padding:10px 12px"><button class="btn" data-s="acc">EDIT ACCOUNT</button>'+(S.link?'<button class="btn b" data-s="sy">SYNC NOW</button><button class="btn" data-s="ul">UNLINK STEAM</button>':'')+'</div>'+(S.sp?row('Last synced',ago(S.sp.t))+row('Profile privacy',S.sp.priv=='public'?'Public':'Not public · set to Public for level, badges, games'):'');
 if(t=='ui')h=row('Tile size',seg('tw',[[100,'Small'],[132,'Medium'],[164,'Large']],S.tw||132))+row('Big Art Mode',seg('bam',[[1,'On'],[0,'Off']],S.bam?1:0))+row('Interface sounds',seg('snd',[[1,'On'],[0,'Off']],S.snd===0?0:1));
 if(t=='lib')h=row('Default sort',seg('sort',[['az','A–Z'],['recent','Recent'],['plays','Most played']],S.sort||'az'))+row('Recent Games on home',seg('nr',[[0,'Show'],[1,'Hide']],S.nr?1:0))+row('Artwork key (optional)',`<button class="btn" style="margin:0" data-s="sgk">${S.sgdb?'CHANGE KEY':'SET KEY'}</button>`)+row('Steam Web API key (optional)',`<button class="btn" style="margin:0" data-s="wk">${S.wkey?'CHANGE KEY':'SET KEY'}</button>`)+row('Store region',`<button class="btn" style="margin:0" data-s="rg">${esc(RG[S.cc||'']||S.cc)} ▾</button>`);
 if(t=='bk')h=row('Library data','<button class="btn" style="margin:0" data-s="bk">BACKUP / RESTORE</button>');
 box.innerHTML=`<h3>SETTINGS</h3><div class="stg"><div class="tb">${T.map(([k,l])=>`<div data-t="${k}" class="${k==t?'on':''}">${l}</div>`).join('')}</div><div>${h}</div></div><div style="margin-top:10px"><button class="btn" data-s="x">CLOSE</button></div>`;
 box.onclick=e=>{const a=e.target.closest('[data-t]');if(a)return menu(a.dataset.t);const m=e.target.closest('[data-s]');if(!m)return;const[k,v]=m.dataset.s.split(':');
  if(k=='tw'){S.tw=+v;save();render();menu(t)}else if(k=='sort'){S.sort=v;save();render();menu(t)}else if(k=='nr'){S.nr=+v==1;save();render();menu(t)}
  else if(k=='bam'){S.bam=+v;save();render();menu(t)}else if(k=='snd'){S.snd=+v;save();snd('c');menu(t)}else if(k=='acc')account();else if(k=='wall'){fk='w';$('#sf').click()}else if(k=='rw'){S.wall='';S.tw=({88:100,112:132,140:164})[S.tw]||S.tw;save();render();menu(t)}else if(k=='bk')backup();else if(k=='sgk')sgKey();else if(k=='sy'){close();toast('Syncing with Steam…');syncProfile(1).then(r=>{toast(syncMsg(r));render()}).catch(()=>toast(syncMsg({err:'net'})))}else if(k=='ul'){S.link='';S.sp=null;save();render();menu(t)}else if(k=='wk')wKey();else if(k=='rg')pop(m,REG,S.cc||'',v=>{S.cc=v;Object.keys(SCH).forEach(x=>delete SCH[x]);save();menu(t)});else close()};
 $('#dlg').classList.add('on')}
function wKey(){const box=$('#dlg .box');box.innerHTML=`<h3>STEAM WEB API KEY</h3><div style="color:var(--dim);font-size:12px;margin:6px 0 10px">Free at steamcommunity.com/dev/apikey. It makes Level, Badges and Games exact. Saved only on this phone.</div><input type="text" id="wkv" value="${esc(S.wkey||'')}" placeholder="Paste your key" autocomplete="off" autocapitalize="off"><div style="margin-top:12px"><button class="btn g" data-w="ok">SAVE</button><button class="btn" data-w="rm">REMOVE</button><button class="btn" data-w="x">CLOSE</button></div>`;box.onclick=async e=>{const b=e.target.closest('[data-w]');if(!b)return;const k=b.dataset.w;if(k=='ok'){S.wkey=$('#wkv').value.trim().replace(/[^\w]/g,'');await save();close();if(S.link){toast('Syncing with Steam…');let r;try{r=await syncProfile(0)}catch(e){r={err:'net'}}toast(syncMsg(r));render()}}else if(k=='rm'){S.wkey='';save();close()}else close()};$('#dlg').classList.add('on')}
function account(){const box=$('#dlg .box'),off=isOff();
 box.innerHTML=`<h3>ACCOUNT</h3><div style="display:flex;gap:14px;align-items:center;margin:8px 0"><div class="pv" id="apf" style="width:64px;height:64px;border-radius:50%;border:3px solid ${off?'#898989':'#57cbde'};display:flex;align-items:center;justify-content:center;font:700 26px Arial;color:#fff;flex:none"></div><div><div style="color:#fff;font-size:15px">${esc(S.user||'Guest')}</div><div style="color:var(--dim);font-size:11px">${S.sp?'Linked to Steam · synced '+ago(S.sp.t):'Guest account · saved on this phone'}</div></div></div>
 <label>PROFILE NAME</label><input type="text" id="an" value="${esc(S.user||'Guest')}" maxlength="24" autocomplete="off">
 <label>STEAM PROFILE LINK (optional)</label><input type="text" id="al" value="${esc(S.link||'')}" placeholder="steamcommunity.com/id/you" autocapitalize="off" autocomplete="off">
 <div style="margin-top:12px"><button class="btn g" data-a="ok">SAVE</button><button class="btn" data-a="pic">CHANGE PICTURE</button>${S.link?'<button class="btn b" data-a="sync">SYNC FROM STEAM</button><a class="btn" target="_blank" rel="noopener" href="'+esc(S.link)+'">VIEW PROFILE</a>':''}<button class="btn" data-a="x">CLOSE</button></div>`;
 const pf=$('#apf');if(S.pfp)pf.style.backgroundImage=`url("${S.pfp}")`;else pf.textContent=(S.user||'Guest')[0].toUpperCase();
 box.onclick=async e=>{const a=e.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;
  const sv=()=>{S.user=$('#an').value.trim()||'Guest';let l=$('#al').value.trim();if(/^\d{17}$/.test(l))l='https://steamcommunity.com/profiles/'+l;else if(/^[\w-]{2,32}$/.test(l))l='https://steamcommunity.com/id/'+l;else if(l&&!/^https?:/i.test(l))l='https://'+l;S.link=l;if(!l)S.sp=null};
  if(k=='pic'){sv();save();render();fk='p';$('#sf').click()}
  else if(k=='ok'||k=='sync'){const old=S.link;sv();save();render();close();if(S.link&&(k=='sync'||S.link!==old||!S.sp)){toast('Syncing with Steam…');let r;try{r=await syncProfile(1)}catch(e){r={err:'net'}}toast(syncMsg(r));render()}}else close()};
 $('#dlg').classList.add('on')}
$('#sf').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
 if(fk=='w'&&f.type=='image/gif'&&f.size>3e6)toast('Big GIF: may slow the app');
 if(fk=='w'){const v=f.type=='image/gif'?await raw(f):await shrink(f,1280,720,'image/jpeg');if(v){S.wall=v;toast('Wallpaper set')}else toast('Could not read that image')}
 else{const v=await shrink(f,96,96,'image/jpeg');if(v){S.pfp=v;toast('Profile picture updated')}else toast('Could not read that image')}
 save();render();fk=='p'?account():menu(fk=='w'?'ui':'acc')};
/* real app picker: only available inside the Android wrapper app */
let APPS=null;
function getApps(){if(APPS)return APPS;try{APPS=window.Android?JSON.parse(Android.apps()):Object.entries(P).map(([name,pkg])=>({name,pkg,icon:''}))}catch(e){APPS=[]}return APPS}
function pick(){const box=$('#dlg .box'),sel=new Set();let A=[];box.className='box';
 box.innerHTML=`<h3>${window.Android?'BROWSE YOUR APPS':'CHOOSE AN APP'}</h3>${window.Android?'':'<p style="font-size:12px;color:#67768a;margin:0 0 6px">Popular games. Chrome cannot see every app on your phone, so use ENTER MANUALLY for others.</p>'}<input type="text" id="aq" placeholder="Search your apps" autocomplete="off"><div id="al" style="max-height:190px;overflow-y:auto;margin-top:6px"><div class="e">Loading your apps…</div></div><div style="margin-top:10px"><button class="btn g" data-a="ok">ADD SELECTED</button><button class="btn" data-a="m">ENTER MANUALLY</button><button class="btn" data-a="x">CANCEL</button></div>`;
 $('#dlg').classList.add('on');
 const flt=()=>{const l=$('#al');if(!l)return;const q=$('#aq').value.toLowerCase();l.querySelectorAll('.it').forEach(r=>r.style.display=r.dataset.n.includes(q)?'':'none')};
 setTimeout(()=>{const have=new Set(S.games.map(g=>g.pkg));A=getApps().filter(a=>!have.has(a.pkg)).sort((a,b)=>a.name.localeCompare(b.name));
  const l0=$('#al');if(!l0)return;l0.innerHTML=A.length?'':'<div class="e">No apps found</div>';let i=0;
  const chunk=()=>{const l=$('#al');if(!l)return;const e=Math.min(i+25,A.length);let h='';
   for(;i<e;i++){const a=A[i];h+=`<div class="it" data-p="${esc(a.pkg)}" data-n="${esc(a.name.toLowerCase())}" style="padding:6px 4px;font-size:13px"><span class="ck2" style="flex:none;width:18px">☐</span>${a.icon?`<img src="${a.icon}" decoding="async" style="width:30px;height:30px">`:`<i style="width:30px;height:30px;line-height:30px;font-size:14px">${esc(a.name[0])}</i>`}<span>${esc(a.name)}</span></div>`}
   l.insertAdjacentHTML('beforeend',h);flt();if(i<A.length)requestAnimationFrame(chunk)};chunk()},30);
 $('#aq').oninput=flt;
 box.onclick=e=>{const r=e.target.closest('[data-p]');if(r){const p=r.dataset.p;sel.has(p)?sel.delete(p):sel.add(p);r.querySelector('.ck2').textContent=sel.has(p)?'☑':'☐';return}
  const a=e.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;
  if(k=='m')return edit(null);
  if(k=='ok'){const add=A.filter(x=>sel.has(x.pkg)).map(x=>({id:uid(),name:x.name,pkg:x.pkg,icon:x.icon,cover:'',cat:'',fav:false}));
   if(!add.length){toast('Tick at least one app');return}
   S.games.push(...add);save();render();add.length==1?edit(add[0]):close();return}
  close()}}
const close=()=>{$('#dlg').classList.remove('on');$('#dlg .box').className='box'};
$('#add').addEventListener('click',pick);
$('#cm').onclick=()=>go('https://steamcommunity.com');
$('#nm').onclick=()=>nav('p:me');$('#lb').onclick=()=>pop($('#lb'),[['home','Home'],['col','Collections'],['hid','Hidden Games'],['dl','Downloads']],'',v=>{if(v=='home')nav(null);else if(v=='col')nav('cols');else if(v=='hid')nav('hidden');else $('#dl').click()},'acc lft');
$('#pm').onclick=()=>pop($('#pm'),[['prof','View my profile'],['det','Account details'],['-',''],['set','Settings']],'',v=>{if(v=='prof')nav('p:me');else if(v=='det')account();else if(v=='set')menu()},'acc');
$('#bell').onclick=bells;$('#mega').onclick=news;$('#bp').onclick=()=>{S.bpm=!S.bpm;save();render();toast(S.bpm?'Big Picture on':'Big Picture off')};
$('#dlg').addEventListener('click',e=>{if(e.target.id=='dlg')close()});
try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}
$('#flt').onclick=()=>pop($('#flt'),[['az','A–Z'],['recent','Recent activity'],['ready','Ready to play'],['plays','Most played']],S.sort||'az',v=>{S.sort=v;save();render()});$('.ghd').onclick=fmenu;const fpt=()=>{const p=$('#frp');if(p.classList.contains('on'))fpc();else{p.classList.remove('out');p.classList.add('on');$('#fcb').classList.add('act')}};window.fpc=()=>{const p=$('#frp');if(!p.classList.contains('on'))return;p.classList.add('out');$('#fcb').classList.remove('act');setTimeout(()=>{p.classList.remove('on','out')},220)};$('#fcb').onclick=fpt;$('#fx').onclick=fpc;$('#fpf').onclick=account;$('#fps').onclick=()=>pop($('#fps'),[['on','Online'],['away','Away'],['inv','Invisible'],['off','Offline']],S.st||'on',v=>{S.st=v;save();render()});
$('#dl').onclick=()=>{const box=$('#dlg .box'),n=S.games.length;box.innerHTML=`<h3>DOWNLOADS</h3><p style="margin:6px 0">No downloads in progress.</p><p style="color:var(--dim);margin:6px 0 12px">${n} game${n==1?'':'s'} in your library. Games are installed from your phone's app store.</p><button class="btn">CLOSE</button>`;box.onclick=close;$('#dlg').classList.add('on')};
$('#st').onclick=()=>nav('store');
$('.home div').onclick=()=>{$('#q').value='';nav(null);$('#main').scrollTop=0};
$('.home div+div').onclick=cycTw;
$('#main').addEventListener('change',e=>{if(e.target.id=='gn'){const g=find(V);if(g){g.note=e.target.value;save()}}});
$('#bkb').onclick=()=>{if($('#dlg').classList.contains('on'))close();else if($('#frp').classList.contains('on'))fpc();else if(hi>0){hi--;V=H[hi];ANIM=1;render()}};
$('#fwd').onclick=()=>{if(hi<H.length-1){hi++;V=H[hi];ANIM=1;render()}};
$('#main').addEventListener('click',e=>{if(e.target.closest('[data-pe]'))account();{const pl=e.target.closest('[data-pl]');if(pl)profLink(pl.dataset.pl)}if(e.target.closest('[data-pc]')){const t=$('#pcm').value.trim();if(t){S.cmts=[{t:Date.now(),x:t},...(S.cmts||[])].slice(0,50);save();render()}}if(e.target.closest('[data-play]')){const g=find(V);g&&launch(g)}if(e.target.closest('[data-opt]')){const g=find(V);g&&gmenu(g)}
 {const g=find(V);if(g){if(e.target.closest('[data-info]')){INF[g.id]=!INF[g.id];render();if(INF[g.id])loadDet(g)}
  if(e.target.closest('[data-fav]')){g.fav=!g.fav;save();render();const hb=$('.sq.fv');hb&&hb.classList.add('pp')}
  const lk=e.target.closest('[data-lk]');if(lk)openLk(g,lk.dataset.lk);
  if(e.target.closest('[data-lnk]'))askApp(g,null);
  {const ex=e.target.closest('[data-ext]');if(ex&&g.appid)go(SL[ex.dataset.ext](g.appid));const gu=e.target.closest('[data-go]');if(gu&&/^https?:\/\//.test(gu.dataset.go))go(gu.dataset.go)}
  if(e.target.closest('[data-nlx]')){g.nlx=1;save();render()}
  if(e.target.closest('[data-sx]')){g.sumx=1;save();render()}
  if(e.target.closest('[data-get]'))go('https://play.google.com/store/apps/details?id='+encodeURIComponent(g.pkg))}}
 {const cc=e.target.closest('[data-cc]');if(cc)nav('c:'+cc.dataset.cc)}
 if(e.target.closest('.srt'))pop(e.target.closest('.srt'),[['az','A–Z'],['recent','Recent activity'],['ready','Ready to play'],['plays','Most played']],S.sort||'az',v=>{S.sort=v;save();render()})});
load().then(()=>{if(S.user==='Br'+'ickly')S.user='Guest';S.wall='';splashFill();ANIM=1;render();settle();setTimeout(()=>{$('#splash').classList.add('out');document.body.classList.add('go');if(S.link&&(!S.sp||Date.now()-S.sp.t>216e5))syncProfile(!S.sp).then(()=>render()).catch(()=>{});setTimeout(()=>$('#splash').remove(),700)},2800);setTimeout(()=>{const l=$('.lt');if(l)l.textContent='Syncing your library…'},2200);setTimeout(()=>{const l=$('.lt');if(l)l.textContent='Loading user data…'},1400);setTimeout(()=>{getApps();loadInst()},900)});

/* v10 extras */
(function(){
 const p=document.getElementById('spt');
 if(p){let h='';for(let i=0;i<26;i++){const z=2+Math.random()*4;h+=`<span class="pt" style="left:${Math.random()*100}%;width:${z}px;height:${z}px;--dx:${(Math.random()*80-40).toFixed(0)}px;animation-duration:${(5+Math.random()*7).toFixed(1)}s;animation-delay:${(-Math.random()*8).toFixed(1)}s"></span>`}p.innerHTML=h}
 addEventListener('pointerdown',e=>{const t=e.target.closest('.btn,.pop div,.mi,.tabs a');if(t){const r=t.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,s=document.createElement('span');s.className='rpl';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;t.appendChild(s);setTimeout(()=>s.remove(),620)}
  const tl=e.target.closest('.tile');if(tl){tl.classList.add('shn');setTimeout(()=>tl.classList.remove('shn'),650)}},{passive:true});
 const side=document.getElementById('cats');
 if(side)new MutationObserver(()=>{let n=0;side.querySelectorAll('.it,.ch').forEach(el=>el.style.setProperty('--n',Math.min(n++,18)))}).observe(side,{childList:true});
})();

/* v11: UI sounds */
let AC;
function snd(k){if(typeof S!=='undefined'&&S&&S.snd===0)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state=='suspended')AC.resume();const t=AC.currentTime,
 n=(f,d,o,v,ty)=>{const a=AC.createOscillator(),g=AC.createGain();a.type=ty||'sine';a.frequency.setValueAtTime(f,t+o);g.gain.setValueAtTime(.0001,t+o);g.gain.exponentialRampToValueAtTime(v,t+o+.006);g.gain.exponentialRampToValueAtTime(.0001,t+o+d);a.connect(g);g.connect(AC.destination);a.start(t+o);a.stop(t+o+d+.03)};
 if(k=='c')n(1500,.045,0,.045,'triangle');else if(k=='b')n(820,.07,0,.05,'triangle');else if(k=='n'){n(880,.12,0,.055);n(1320,.2,.09,.045)}else if(k=='go'){n(520,.1,0,.06);n(780,.12,.08,.06);n(1040,.22,.16,.05)}else if(k=='m')n(1900,.03,0,.025,'triangle')}catch(e){}}
addEventListener('pointerdown',e=>{const t=e.target;if(t.closest&&t.closest('.ar'))return snd('b');if(t.closest&&t.closest('.btn,.pop div,.mi,.tabs a,.tile,.it,.ch,#top span,.sq,.ib,#bell,#pm,#pfp,.sro .btn'))snd('c')},{passive:true});
document.addEventListener('load',e=>{if(e.target&&e.target.tagName=='IMG')e.target.classList.add('ok')},true);

/* v11: Big Picture keyboard + controller navigation */
(function(){
 let kf=null;
 const items=()=>[...document.querySelectorAll('#main .tile[data-id],#main [data-play]')].filter(e=>e.offsetParent!==null);
 const setF=el=>{document.querySelectorAll('.kf').forEach(x=>x.classList.remove('kf'));kf=el;if(el){(el.closest('.pbtn')||el).classList.add('kf');el.scrollIntoView({block:'nearest',inline:'nearest',behavior:'smooth'})}};
 const move=d=>{const L=items();if(!L.length)return;if(!kf||!L.includes(kf))return setF(L[0]);
  const a=kf.getBoundingClientRect(),ax=a.left+a.width/2,ay=a.top+a.height/2;let best=null,bs=1e9;
  for(const el of L){if(el===kf)continue;const r=el.getBoundingClientRect(),dx=r.left+r.width/2-ax,dy=r.top+r.height/2-ay;
   const ok=d=='r'?dx>8:d=='l'?dx<-8:d=='d'?dy>8:dy<-8;if(!ok)continue;
   const main=(d=='r'||d=='l')?Math.abs(dx):Math.abs(dy),cross=(d=='r'||d=='l')?Math.abs(dy):Math.abs(dx),sc=main+cross*2.5;if(sc<bs){bs=sc;best=el}}
  if(best){setF(best);snd('m')}};
 const act=()=>{const gv=V&&find(V);if(gv){launch(gv);return}if(kf&&kf.dataset&&kf.dataset.id){nav(kf.dataset.id);snd('c')}};
 const back=()=>{snd('b');$('#bkb').click()};
 const on=()=>document.body.classList.contains('bpm')&&!$('#dlg').classList.contains('on');
 addEventListener('keydown',e=>{if(!on()||/INPUT|TEXTAREA/.test((e.target||{}).tagName))return;
  const m={ArrowRight:'r',ArrowLeft:'l',ArrowDown:'d',ArrowUp:'u'}[e.key];
  if(m){e.preventDefault();move(m)}else if(e.key=='Enter'||e.key==' '){e.preventDefault();act()}else if(e.key=='Escape'||e.key=='Backspace'||e.key=='GoBack'){e.preventDefault();back()}});
 let last=0,held={};
 const poll=()=>{try{const gp=[...(navigator.getGamepads?navigator.getGamepads():[])].find(g=>g);
  if(gp&&on()){const b=i=>gp.buttons[i]&&gp.buttons[i].pressed,x=gp.axes[0]||0,y=gp.axes[1]||0,now=Date.now();
   const dirs={l:b(14)||x<-.6,r:b(15)||x>.6,u:b(12)||y<-.6,d:b(13)||y>.6};
   for(const k in dirs){if(dirs[k]&&now-last>170){move(k);last=now}}
   const A=b(0),B=b(1);if(A&&!held.a)act();if(B&&!held.b)back();held.a=A;held.b=B}}catch(e){}
  requestAnimationFrame(poll)};
 requestAnimationFrame(poll);
 new MutationObserver(()=>{if(document.body.classList.contains('bpm')){const L=items();if(L.length&&(!kf||!L.includes(kf)))setF(L[0])}else if(kf)setF(null)}).observe(document.getElementById('main'),{childList:true});
 new MutationObserver(()=>{if(document.body.classList.contains('bpm')){const L=items();if(L.length)setF(L[0])}else setF(null)}).observe(document.body,{attributes:true,attributeFilter:['class']});
})();

/* v12: friends panel actions, fullscreen attempt */
document.getElementById('frp').addEventListener('click',e=>{const sh=e.target.closest('.fsh');if(sh){sh.parentElement.classList.toggle('cl');return}const b=e.target.closest('[data-fr]');if(!b)return;const k=b.dataset.fr;
 if(k=='link'){account();return}const base=(S.link||'').replace(/\/+$/,'');
 if(k=='friends')go(base+'/friends');else if(k=='chat')go('https://steamcommunity.com/chat')});
let FSD=0;addEventListener('pointerdown',()=>{if(FSD)return;FSD=1;try{const d=document.documentElement;(d.requestFullscreen||d.webkitRequestFullscreen||(()=>Promise.reject())).call(d,{navigationUI:'hide'}).catch(()=>{})}catch(e){}},{once:true,passive:true});

/* v13: What's New shelf (Steam news for games with an App ID) */
let NEWS=null,NEWSP=0;
const wnHTML=()=>NEWS&&NEWS.items.length?`<div id="wn"><h4 class="sh2">What’s New <i>⌄</i></h4><div class="row">${NEWS.items.map(n=>`<div class="wnc" data-wn="${esc(n.url)}"><small>${esc(n.game)}</small><b>${esc(n.title)}</b><span>${new Date(n.date*1000).toLocaleDateString(undefined,{month:'short',day:'numeric'})}${n.feed?' · '+esc(n.feed):''}</span></div>`).join('')}</div></div>`:'<div id="wn"></div>';
async function loadNews(){
 if(NEWSP||(NEWS&&Date.now()-NEWS.t<30*60*1e3))return;
 const gs=S.games.filter(g=>g.appid&&!g.hid).sort((a,b)=>(b.last||0)-(a.last||0)).slice(0,6);if(!gs.length)return;
 NEWSP=1;
 try{const res=await Promise.all(gs.map(g=>jget(`https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=${g.appid}&count=2&maxlength=0&format=json`).then(j=>((j&&j.appnews&&j.appnews.newsitems)||[]).map(n=>({game:g.name,title:n.title,url:n.url,date:n.date,feed:n.feedlabel}))).catch(()=>[])));
  const cut=Date.now()/1e3-90*86400,items=res.flat().filter(n=>n.title&&n.url&&n.date>cut).sort((a,b)=>b.date-a.date).slice(0,8);
  NEWS={t:Date.now(),items};
  const w=$('#wn');if(w&&!V&&!S.nr)w.outerHTML=wnHTML()}catch(e){}finally{NEWSP=0}}
document.getElementById('main').addEventListener('click',e=>{const c=e.target.closest('[data-wn]');if(c)go(c.dataset.wn);if(e.target.closest('#eag'))document.getElementById('add').click()});

/* v14: date style, alphabetical sidebar, keyboard-friendly dialogs, shelf pin button */
const sdate=t=>{const d=new Date(t);return d.getDate()+' '+d.toLocaleString('en-US',{month:'short'})+', '+d.getFullYear()};
const srtn=a=>[...a].sort((x,y)=>(x.sortName||x.name).localeCompare(y.sortName||y.name));
(function(){const dlg=document.getElementById('dlg');
 const chk=()=>{const ae=document.activeElement,typing=ae&&/INPUT|TEXTAREA|SELECT/.test(ae.tagName)&&dlg.contains(ae);dlg.classList.toggle('kb',!!typing&&innerHeight<340)};
 dlg.addEventListener('focusin',e=>{setTimeout(()=>{chk();try{e.target.scrollIntoView({block:'center',behavior:'smooth'})}catch(_){}},260)});
 dlg.addEventListener('focusout',()=>setTimeout(chk,200));addEventListener('resize',()=>setTimeout(chk,100));
 document.getElementById('main').addEventListener('click',e=>{const b=e.target.closest('#pinsh');if(!b)return;const k=b.dataset.k;S.shelves=S.shelves||[];const i=S.shelves.indexOf(k);i<0?S.shelves.push(k):S.shelves.splice(i,1);save();b.textContent=i<0?'UNPIN FROM HOME':'PIN TO HOME';toast(i<0?'Pinned to Home':'Removed from Home')});
})();
