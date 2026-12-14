(()=>{
/* Content lives in js/data.js */
const DATA=window.PORTFOLIO_DATA;

const AREAS=[
 {k:'about',slug:'about',place:'Farmhouse',label:'About me',icon:'house'},
 {k:'skills',slug:'skills',place:'Skill field',label:'Skills',icon:'sprout'},
 {k:'work',slug:'experience',place:'Work barn',label:'Experience',icon:'case'},
 {k:'proj',slug:'projects',place:'Project greenhouse',label:'Projects',icon:'gem'},
 {k:'edu',slug:'education',place:'Schoolhouse',label:'Education',icon:'book'},
 {k:'awards',slug:'achievements',place:'Trophy hall',label:'Achievements',icon:'cup'},
 {k:'contact',slug:'contact',place:'Mail pier',label:'Contact',icon:'mail'}];
const N=AREAS.length;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const url=u=>/^https?:/.test(u)?u:'https://'+u;

/* ---------- pixel icons ---------- */
const PAL={r:'#3f8f8a',w:'#f4e2bd',b:'#7fc7ef',d:'#6e3a1c',g:'#4fae3c',k:'#b0702f',y:'#f2c443',o:'#c98a2c',c:'#5fd3e8',e:'#2b8fb0',p:'#8a4a2a',x:'#c2402f',s:'#ffffff'};
const ICONS={
 house:['...rr...','..rrrr..','.rrrrrr.','rrrrrrrr','.wwwwww.','.wbwwdw.','.wwwwdw.','.wwwwdw.'],
 sprout:['........','.gg..gg.','gggggggg','.gg.ggg.','...gg...','...g....','.kkkkkk.','..kkkk..'],
 case:['........','..dddd..','..d..d..','kkkkkkkk','kkkyykkk','kkkkkkkk','kkkkkkkk','........'],
 gem:['........','..cccc..','.csccec.','csccccce','.ccccee.','..ccce..','...ce...','........'],
 book:['..pppppp','.pwwwwwp','.pwddwwp','.pwwwwwp','.pwdddwp','.pwwwwwp','pppppppp','........'],
 cup:['.yyyyyy.','yyyyyyyy','y.yyyy.y','.yyyyyy.','..yyyy..','...yy...','..oooo..','.oooooo.'],
 mail:['........','pppppppp','pwwwwwwp','ppwwwwpp','pwpxxpwp','pwwwwwwp','pppppppp','........']};
function icon(n){const c=document.createElement('canvas');c.width=c.height=8;const x=c.getContext('2d');ICONS[n].forEach((r,y)=>[...r].forEach((ch,i)=>{if(PAL[ch]){x.fillStyle=PAL[ch];x.fillRect(i,y,1,1)}}));return c}

/* ---------- section content ---------- */
const D=DATA;
const RENDER={
 about:()=>`<h2>${esc(D.name)}</h2><p class=meta>${esc(D.headline||D.role)}</p><p class=meta>${esc(D.degree)} · ${esc(D.place)}</p>${(D.bio||[]).map(p=>`<p>${esc(p)}</p>`).join('')||SOON}<div class=stats>${D.stats.map(([n,l])=>`<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</div>${D.interests&&D.interests.length?`<h3 style="margin-top:12px">Currently into</h3><div class=chips>${D.interests.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:''}`,
 skills:()=>!D.skills.length?'':D.skills.map(g=>`<article><h3><span class=sw style="display:inline-block;margin-right:8px;background:${esc(g.color)}"></span>${esc(g.cat)}</h3><div class=chips>${g.items.map(t=>`<span>${esc(t)}</span>`).join('')}</div></article>`).join('')+`<p class=hint>Technologies I have explored or worked with, not a proficiency score. Each soil row is one category and each crop one technology.</p>`,
 work:()=>D.jobs.map(j=>`<article><h3>${esc(j.role)}</h3><p class=meta>${[j.org,j.when].filter(Boolean).map(esc).join(' · ')}</p><ul>${j.pts.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></article>`).join(''),
 proj:()=>!D.projects.length?'':D.projects.map(p=>`<article><h3><span class=gemdot style="background:${esc(p.color)}"></span>${esc(p.name)}</h3><p class=meta>${esc(p.cat||'')}</p>${(Array.isArray(p.desc)?p.desc:[p.desc]).map(t=>`<p>${esc(t)}</p>`).join('')}<div class=chips>${p.tech.map(t=>`<span>${esc(t)}</span>`).join('')}</div>${p.note?`<p class=hint>${esc(p.note)}</p>`:''}${p.url?`<p><a href="${esc(url(p.url))}" target="_blank" rel="noopener">View project</a></p>`:''}</article>`).join('')+`<p class=hint>Each glowing crystal in the greenhouse is one project.</p>`,
 edu:()=>D.edu.map(e=>`<article><h3>${esc(e.what)}</h3><p class=meta>${[e.where,e.when].filter(Boolean).map(esc).join(' · ')}</p>${e.note?`<p>${esc(e.note)}</p>`:''}</article>`).join('')+(D.certs.length?`<h3 style="margin-top:10px">Certificates</h3><ul>${D.certs.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`:''),
 awards:()=>D.awards.map(a=>`<article><h3>${esc(a.name)}${a.year?` <span class=meta>· ${esc(a.year)}</span>`:''}</h3><p>${esc(a.note)}</p></article>`).join(''),
 contact:()=>{const c=D.contact,lnk=(l,v)=>v?`<div class=crow><span>${l}</span><a href="${esc(url(v))}" target="_blank" rel="noopener">${esc(v)}</a></div>`:'';return `<p>Thanks for walking the valley. The mailbox is open.</p>
   ${c.email?`<div class=crow><span>Email</span><b>${esc(c.email)}</b></div>`:''}
   ${lnk('GitHub',c.github)}${lnk('LinkedIn',c.linkedin)}${lnk('Website',c.site)}
   ${c.email?`<p style="margin-top:12px"><button class="btn red copy">Copy email</button></p>`:''}`}};
const SOON='<p class=meta>This section is being filled in. Check back soon.</p>';
const sectionHTML=k=>RENDER[k]()||SOON;

$('tName').textContent=D.name;$('tRole').textContent=D.headline||(D.role+' · '+D.place);
$('cVis').textContent='Visited 0/'+N;
const now=new Date();$('cDay').textContent=now.toLocaleDateString('en-US',{weekday:'short'})+'. '+now.getDate();

/* hotbar */
const bar=$('bar');
AREAS.forEach((a,i)=>{const b=document.createElement('button');b.className='slot';b.title=a.label;b.setAttribute('aria-label',`${i+1}: ${a.place}, ${a.label}`);b.innerHTML=`<b>${i+1}</b>`;b.appendChild(icon(a.icon));b.onclick=()=>jump(i);bar.appendChild(b)});
const slots=[...bar.children];
function jump(i,instant){const m=document.documentElement.scrollHeight-innerHeight;scrollTo({top:((i+0.64)/N)*m,behavior:instant||reduce?'auto':'smooth'})}
/* shareable links: #about, #skills, #experience, #projects, #education, #achievements, #contact */
const fromHash=()=>AREAS.findIndex(a=>'#'+a.slug===location.hash);
function setHash(i,open){const want=open?'#'+AREAS[i].slug:'';if(location.hash!==want)history.replaceState(null,'',want||location.pathname+location.search)}
addEventListener('hashchange',()=>{const i=fromHash();if(i>=0)jump(i)});
if('scrollRestoration' in history&&fromHash()>=0)history.scrollRestoration='manual';
if(fromHash()>=0)jump(fromHash(),true);

/* journal */
$('jPages').innerHTML=AREAS.map(a=>`<section><p class=jh>${esc(a.place)} · ${esc(a.label)}</p>${a.k==='about'?'':`<h2>${esc(a.label)}</h2>`}${sectionHTML(a.k)}</section>`).join('');
const J=$('journal');
let jFrom=null;
const openJ=()=>{jFrom=document.activeElement;J.classList.add('on');document.documentElement.classList.add('jopen');$('jclose').focus()};
const closeJ=()=>{J.classList.remove('on');document.documentElement.classList.remove('jopen');(jFrom&&jFrom.isConnected&&jFrom!==document.body?jFrom:$('jbtn')).focus()};
/* keep Tab inside the open journal */
J.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=[...J.querySelectorAll('button,a[href]')],a=f[0],z=f[f.length-1];
 if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
$('jbtn').onclick=openJ;$('tj').onclick=openJ;$('jclose').onclick=closeJ;
J.addEventListener('click',e=>{if(e.target===J)closeJ()});
$('start').onclick=()=>jump(0);
document.addEventListener('click',e=>{const b=e.target.closest('.copy');if(!b)return;
  (navigator.clipboard?navigator.clipboard.writeText(D.contact.email):Promise.reject()).then(()=>b.textContent='Copied!',()=>b.textContent='Select the email above').finally(()=>setTimeout(()=>b.textContent='Copy email',1800))});
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='Escape'&&J.classList.contains('on'))closeJ();else if(e.key==='j'||e.key==='J'){J.classList.contains('on')?closeJ():openJ()}else if(/^[1-9]$/.test(e.key)&&+e.key<=N&&!J.classList.contains('on'))jump(+e.key-1)});

/* panel */
let curArea=-1,typer;
function setArea(i){curArea=i;const a=AREAS[i];
  $('pHead').innerHTML=`<div><strong></strong><span>${esc(a.label)}</span></div>`;$('pHead').prepend(icon(a.icon));
  const st=$('pHead').querySelector('strong');clearInterval(typer);
  if(reduce)st.textContent=a.place;else{let k=0;typer=setInterval(()=>{st.textContent=a.place.slice(0,++k);if(k>=a.place.length)clearInterval(typer)},40)}
  $('pBody').innerHTML=sectionHTML(a.k);$('pBody').scrollTop=0;
  slots.forEach((s,k)=>s.classList.toggle('on',k===i));
}
let bannerT;
function banner(i){const a=AREAS[i],b=$('banner');b.innerHTML=`${esc(a.place)}<small>${esc(a.label)}</small>`;b.classList.add('on');clearTimeout(bannerT);bannerT=setTimeout(()=>b.classList.remove('on'),1900)}

/* fallback when 3D can't run: panels still follow the scroll */
function lite(msg){$('c').style.display='none';$('hint').textContent=msg;
 const upd=()=>{const m=document.documentElement.scrollHeight-innerHeight,t=m>0?scrollY/m:0,x=Math.min(.99999,t)*N,i=Math.floor(x),s=x-i;
  if(i!==curArea)setArea(i);$('panel').classList.toggle('on',i>0||s>.12);setHash(i,i>0||s>.12);$('title').classList.toggle('off',!(i===0&&s<.12));$('hint').style.opacity=i===0&&s<.12?1:0};
 addEventListener('scroll',upd,{passive:true});upd()}
if(!window.THREE){lite('The 3D valley could not load. Scroll or open the journal to read everything.');return}

/* =================== 3D WORLD =================== */
let s0=7;const rnd=()=>(s0=(s0*16807)%2147483647)/2147483647;
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const lerp=(a,b,k)=>a+(b-a)*k;
const V3=THREE.Vector3;
const cv=$('c');
let R;try{R=new THREE.WebGLRenderer({canvas:cv,antialias:false})}catch(err){lite('Your browser can\'t show the 3D valley. Scroll or open the journal to read everything.');return}
R.shadowMap.enabled=true;R.shadowMap.type=THREE.BasicShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#5f9e3e');
const cam=new THREE.OrthographicCamera(-1,1,1,-1,1,300);

const hemi=new THREE.HemisphereLight('#d9ecff','#5a7a3a',0.6);scene.add(hemi);
const sun=new THREE.DirectionalLight('#fff4e0',0.95);sun.castShadow=true;
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:140});
scene.add(sun,sun.target);
const glow=new THREE.PointLight('#ffb35a',0,11,1.5);scene.add(glow);

const BG=new THREE.BoxGeometry(1,1,1);
const mats={};
const mat=c=>typeof c==='object'?c:(mats[c]||(mats[c]=new THREE.MeshLambertMaterial({color:c})));
function box(p,w,h,d,c,x,y,z){const m=new THREE.Mesh(BG,mat(c));m.scale.set(w,h,d);m.position.set(x,y+h/2,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
function grp(p,x=0,y=0,z=0){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g}
function roof(p,w,h,d,c,x,y,z){const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.lineTo(-w/2,0);
  const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);const m=new THREE.Mesh(g,mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
function cyl(p,r,h,c,x,y,z,seg=8){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,seg),mat(c));m.position.set(x,y+h/2,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
const winMat=new THREE.MeshLambertMaterial({color:'#8fd0f2',emissive:'#ffc35c',emissiveIntensity:0});
const lampMat=new THREE.MeshLambertMaterial({color:'#ffe9a8',emissive:'#ffb840',emissiveIntensity:0});
const glass=new THREE.MeshLambertMaterial({color:'#c4ecff',transparent:true,opacity:.3,depthWrite:false});
function tex(sz,draw,rep){const c=document.createElement('canvas');c.width=c.height=sz;draw(c.getContext('2d'),sz);const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rep)t.repeat.set(...rep);return t}

/* ground */
const grassT=tex(16,(x,s)=>{x.fillStyle='#6db446';x.fillRect(0,0,s,s);const c=['#62a63f','#7ac24f','#5c9b3a','#86cc5c'];for(let k=0;k<46;k++){x.fillStyle=c[k%4];x.fillRect(rnd()*s|0,rnd()*s|0,1,1+(rnd()*2|0))}},[120,70]);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(240,140),new THREE.MeshLambertMaterial({map:grassT}));
ground.rotation.x=-Math.PI/2;ground.position.set(50,0,-5);ground.receiveShadow=true;scene.add(ground);

/* stations & path */
const ST=[[0,0],[17,3],[34,-1],[51,3],[68,0],[85,3],[101,1]].map(([x,z])=>new V3(x,0,z));
const BC=ST.map(v=>v.clone().add(new V3(0,0,-7)));
const curve=new THREE.CatmullRomCurve3(ST,false,'catmullrom',.5);
const tiles=new Map();
const addT=(x,z)=>{x=Math.round(x);z=Math.round(z);tiles.set(x+','+z,[x,z])};
for(let u=0;u<=1;u+=.0015){const p=curve.getPoint(u);for(const dx of[-.6,.6])for(const dz of[-.6,.6])addT(p.x+dx,p.z+dz)}
for(let z=0;z>=-4;z--){addT(-.4,z);addT(.4,z)}
[2,4,5].forEach(i=>{for(let z=ST[i].z;z>=BC[i].z+3;z-=.5){addT(ST[i].x-.4,z);addT(ST[i].x+.4,z)}});
for(let u=0;u<=1;u+=.05){addT(lerp(101,103,u),lerp(1,-3,u));addT(lerp(102,104,u),lerp(1,-3,u))}
const tl=[...tiles.values()];
const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_v=new V3(),_s=new V3(),_e=new THREE.Euler(),_c=new THREE.Color();
function inst(geo,m,n){const im=new THREE.InstancedMesh(geo,m,n);im.castShadow=im.receiveShadow=true;scene.add(im);return im}
function setI(im,k,x,y,z,sx,sy,sz,ry=0,col){_q.setFromEuler(_e.set(0,ry,0));im.setMatrixAt(k,_m.compose(_v.set(x,y,z),_q,_s.set(sx,sy,sz)));if(col)im.setColorAt(k,_c.set(col))}
const pathI=inst(BG,new THREE.MeshLambertMaterial({color:'#fff'}),tl.length);pathI.castShadow=false;
tl.forEach(([x,z],k)=>{setI(pathI,k,x,.03,z,1,.06,1,0,null);pathI.setColorAt(k,_c.set('#c99a5c').offsetHSL(0,0,(rnd()-.5)*.06))});

/* pond */
const PC=new V3(104,0,-9.5);const inPond=(x,z,g=0)=>((x-PC.x)/(8+g))**2+((z-PC.z)/(5.5+g))**2<1;
const waterT=tex(16,(x,s)=>{x.fillStyle='#3f9fd8';x.fillRect(0,0,s,s);x.fillStyle='#69bdec';for(let k=0;k<6;k++)x.fillRect(rnd()*s|0,rnd()*s|0,3,1);x.fillStyle='#2f86c0';for(let k=0;k<5;k++)x.fillRect(rnd()*s|0,rnd()*s|0,2,1)});
const wl=[],sl=[];for(let x=90;x<120;x++)for(let z=-20;z<2;z++){if(inPond(x,z))wl.push([x,z]);else if(inPond(x,z,1.3))sl.push([x,z])}
const waterI=inst(BG,new THREE.MeshLambertMaterial({map:waterT}),wl.length);waterI.castShadow=false;wl.forEach(([x,z],k)=>setI(waterI,k,x,.02,z,1,.04,1));
const sandI=inst(BG,new THREE.MeshLambertMaterial({color:'#fff'}),sl.length);sandI.castShadow=false;sl.forEach(([x,z],k)=>{setI(sandI,k,x,.04,z,1,.08,1);sandI.setColorAt(k,_c.set('#e8d39a').offsetHSL(0,0,(rnd()-.5)*.05))});

/* scenery: trees, flowers, tufts, rocks */
function free(x,z,r){if(inPond(x,z,2.5))return false;
  for(const b of BC)if(Math.abs(x-b.x)<8.5&&Math.abs(z-b.z)<7.5)return false;
  for(let dx=-r;dx<=r;dx++)for(let dz=-r;dz<=r;dz++)if(tiles.has(Math.round(x+dx)+','+Math.round(z+dz)))return false;return true}
function shadeFront(x,z){for(let dz=0;dz<=8;dz++)for(let dx=-1;dx<=1;dx++)if(tiles.has(Math.round(x+dx)+','+Math.round(z-dz)))return true;return false}
const trees=[];for(let k=0;k<2600&&trees.length<190;k++){const x=-34+rnd()*170,z=-28+rnd()*48;if(free(x,z,3)&&!shadeFront(x,z)&&!trees.some(t=>Math.hypot(t[0]-x,t[1]-z)<2.6))trees.push([x,z,.8+rnd()*.5,rnd()])}
const trunkI=inst(BG,mat('#7a4a26'),trees.length),leafA=inst(BG,new THREE.MeshLambertMaterial({color:'#fff'}),trees.length),leafB=inst(BG,new THREE.MeshLambertMaterial({color:'#fff'}),trees.length);
const leafC=['#3f8f3a','#4b9e3c','#2f7a3a','#5aa83f','#d9862e'];
trees.forEach(([x,z,s,r],k)=>{const c=leafC[r<.06?4:(r*4|0)];setI(trunkI,k,x,.7*s,z,.5*s,1.4*s,.5*s,r*6);setI(leafA,k,x,1.9*s,z,2.3*s,1.5*s,2.3*s,r*6,c);setI(leafB,k,x,3*s,z,1.5*s,1*s,1.5*s,r*6+.4,_c.set(c).offsetHSL(0,0,.06).getStyle())});
const fl=[];for(let k=0;k<3000&&fl.length<420;k++){const x=-30+rnd()*160,z=-26+rnd()*44;if(free(x,z,0))fl.push([x,z,rnd()])}
const flowI=inst(BG,new THREE.MeshLambertMaterial({color:'#fff'}),fl.length);flowI.castShadow=false;
const fc=['#ff6b8b','#ffd84a','#ffffff','#b48cff','#ff9f43','#3f8f3a','#3f8f3a','#4a9a3c'];
fl.forEach(([x,z,r],k)=>{const c=fc[r*8|0],tuft=r>.62;setI(flowI,k,x,tuft?.2:.15,z,tuft?.16:.26,tuft?.4:.26,tuft?.16:.26,r*9,c)});
const rk=[];for(let k=0;k<600&&rk.length<40;k++){const x=-30+rnd()*160,z=-26+rnd()*44;if(free(x,z,1))rk.push([x,z,rnd()])}
const rockI=inst(BG,new THREE.MeshLambertMaterial({color:'#fff'}),rk.length);rk.forEach(([x,z,r],k)=>setI(rockI,k,x,.25,z,.6+r*.6,.5,.5+r*.5,r*5,r>.5?'#9a9a94':'#86867f'));
[pathI,waterI,sandI,leafA,leafB,flowI,rockI].forEach(m=>{if(m.instanceColor)m.instanceColor.needsUpdate=true});

/* clouds: invisible, only their shadows drift over the valley */
const cloudMat=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false});
const clouds=[];for(let k=0;k<7;k++){const g=grp(scene,-30+k*24,22,-20+rnd()*30);for(let j=0;j<3;j++){const m=new THREE.Mesh(BG,cloudMat);m.scale.set(5+rnd()*4,1,3+rnd()*2);m.position.set(j*3-3,0,rnd()*2);m.castShadow=true;g.add(m)}clouds.push(g)}

function lantern(x,z){box(scene,.18,1.8,.18,'#5a3a22',x,0,z);box(scene,.46,.5,.46,lampMat,x,1.8,z);box(scene,.62,.12,.62,'#3a2a1a',x,2.3,z)}
ST.forEach((s,i)=>lantern(s.x-2.8,s.z+1.6));

/* ---- 0 farmhouse (opens up) ---- */
const H0=grp(scene,BC[0].x,0,BC[0].z);{
 const W=7,Dp=6,Hh=3.2,wall='#f0dcb4',trim='#7a4a2a';
 box(H0,W,.2,Dp,'#a8743f',0,0,0);
 box(H0,W,Hh,.3,wall,0,0,-Dp/2+.15);box(H0,.3,Hh,Dp,wall,-W/2+.15,0,0);box(H0,.3,Hh,Dp,wall,W/2-.15,0,0);
 box(H0,2.9,Hh,.3,wall,-2.05,0,Dp/2-.15);box(H0,2.9,Hh,.3,wall,2.05,0,Dp/2-.15);box(H0,1.2,Hh-2.2,.3,wall,0,2.2,Dp/2-.15);
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>box(H0,.42,Hh+.1,.42,trim,a*(W/2),0,b*(Dp/2)));
 [-2.05,2.05].forEach(x=>{box(H0,1.2,1,.14,trim,x,1.1,Dp/2+.02);box(H0,.95,.78,.16,winMat,x,1.21,Dp/2+.04);box(H0,1.3,.14,.35,'#d46a6a',x,.95,Dp/2+.12)});
 box(H0,1.4,.12,1,'#9a6a3a',0,0,Dp/2+.6);
 // interior
 box(H0,1.5,.5,2.3,'#8b5a2b',-2.1,.2,-1.6);box(H0,1.4,.16,1.6,'#c0392b',-2.1,.7,-1.25);box(H0,1.2,.2,.5,'#ffffff',-2.1,.7,-2.4);
 box(H0,2.6,.05,2,'#d9a64c',0,.2,.4);box(H0,1.1,.75,1.1,'#a0522d',2,.2,-.4);box(H0,.3,.4,.3,'#f2c443',2,.95,-.4);
 box(H0,1.6,1.7,.6,'#8f8f8a',1.6,.2,-2.5);box(H0,.8,.5,.2,lampMat,1.6,.4,-2.18);
 box(H0,.5,.5,.5,'#b0702f',-3,.2,1.8);box(H0,.7,.8,.7,'#4fae3c',-3,.7,1.8);
 box(H0,1.6,2,.5,'#7a4a26',-.9,.2,-2.5);[.7,1.3,1.9].forEach((y,k)=>box(H0,1.4,.35,.3,['#c2402f','#3d7fe0','#f2c443'][k],-.9,y,-2.4));
}
const door=grp(H0,-.6,.2,3-.15);box(door,1.2,2,.16,'#8b5a2b',.6,0,0);box(door,.14,.14,.1,'#f2c443',1,1,.1);
const roofG=grp(H0,0,3.2,0);roof(roofG,8,2.5,6.8,'#3f8f8a',0,0,0);box(roofG,8,.2,6.8,'#2f6f6b',0,-.05,0);box(roofG,.7,2.2,.7,'#9a5b3c',2.2,.4,-1);

/* ---- 1 skill field ---- */
const F=grp(scene,BC[1].x,0,BC[1].z);const crops=[];
/* one soil row per skill category, one crop per technology in it (up to 8) */
const rowStep=Math.min(1.7,6/Math.max(1,D.skills.length-1));
D.skills.forEach((sk,r)=>{const c=sk.color,z=2.4-r*rowStep,n=Math.max(1,Math.min(8,sk.items.length));box(F,9.8,.12,.85,'#6b4426',0,0,z);
 for(let k=0;k<n;k++){const g=grp(F,(k-(n-1)/2)*1.2,.1,z);box(g,.1,.7,.1,'#3f8f2e',0,0,0);box(g,.6,.1,.18,'#4fae3c',0,.3,0);box(g,.18,.1,.5,'#4fae3c',0,.45,0);box(g,.36,.36,.36,c,0,.62,0);g.scale.setScalar(.001);crops.push({g,size:1+rnd()*.25,k})}});
for(let x=-5.4;x<=5.41;x+=1.2){if(Math.abs(x)>.7)box(F,.2,.9,.2,'#8a5a32',x,0,3.4);box(F,.2,.9,.2,'#8a5a32',x,0,-4.6)}
for(let z=3.4;z>=-4.61;z-=1.2){box(F,.2,.9,.2,'#8a5a32',-5.4,0,z);box(F,.2,.9,.2,'#8a5a32',5.4,0,z)}
box(F,4.6,.12,.1,'#a8743f',-3.1,.6,3.4);box(F,4.6,.12,.1,'#a8743f',3.1,.6,3.4);box(F,10.8,.12,.1,'#a8743f',0,.6,-4.6);box(F,.1,.12,8,'#a8743f',-5.4,.6,-.6);box(F,.1,.12,8,'#a8743f',5.4,.6,-.6);
const sc=grp(F,7,0,-1);box(sc,.15,2.2,.15,'#7a4a26',0,0,0);box(sc,1.6,.15,.15,'#7a4a26',0,1.5,0);box(sc,.7,.8,.4,'#c2402f',0,1.2,0);box(sc,.5,.5,.5,'#e8c25a',0,2,0);box(sc,.9,.1,.9,'#c9a040',0,2.5,0);

/* ---- 2 barn ---- */
const B=grp(scene,BC[2].x,0,BC[2].z);
box(B,8,4,6,'#b0473b',0,0,0);roof(B,9,3,6.8,'#5b3b32',0,4,0);box(B,2.8,3,.1,'#5a2a22',0,0,3.02);
[[.7],[-.7]].forEach(([r])=>{const m=box(B,.18,3.9,.1,'#f4ead8',0,-.45,3.08);m.rotation.z=r});
box(B,3.1,.2,.12,'#f4ead8',0,3,3.06);box(B,1.2,.9,.1,'#5a2a22',0,4.6,3.42);
[[-1,1],[1,1]].forEach(([a])=>box(B,.3,4,.3,'#f4ead8',a*4,0,3));
cyl(B,1.4,6.5,'#c9c3b5',6,0,-1,10);const dome=new THREE.Mesh(new THREE.SphereGeometry(1.4,10,6,0,Math.PI*2,0,Math.PI/2),mat('#7a7f86'));dome.position.set(6,6.5,-1);dome.castShadow=true;B.add(dome);
[[-3.4,4.2],[-2.3,4.6],[3.3,4.3]].forEach(([x,z])=>box(B,1,.8,.7,'#e8c25a',x,0,z));box(B,.9,.9,.9,'#9a6a3a',4.3,0,4.6);box(B,1.8,.5,.6,'#8a5a32',-4.8,0,2);
const chickens=[];for(let k=0;k<4;k++){const g=grp(scene,BC[2].x-3+k*2,0,BC[2].z+5);const b=grp(g);box(b,.42,.34,.5,'#fafafa',0,.14,0);const hd=grp(b,0,.4,.22);box(hd,.24,.26,.22,'#fafafa',0,0,0);box(hd,.1,.12,.14,'#e0402a',0,.26,0);box(hd,.1,.08,.12,'#f2a33a',0,.1,.15);box(g,.06,.14,.06,'#f2a33a',-.1,0,0);box(g,.06,.14,.06,'#f2a33a',.1,0,0);chickens.push({g,b,hd,t:0,tx:g.position.x,tz:g.position.z})}

/* ---- 3 greenhouse ---- */
const G=grp(scene,BC[3].x,0,BC[3].z);
box(G,9.4,.5,6.2,'#9c9a92',0,0,0);const gb=box(G,9,3,5.8,glass,0,.5,0);gb.castShadow=false;gb.receiveShadow=false;const gr=roof(G,9.2,1.8,5.8,glass,0,3.5,0);gr.castShadow=false;
for(let x=-4.5;x<=4.51;x+=1.5){box(G,.14,3,.14,'#f4f4f0',x,.5,2.9);box(G,.14,3,.14,'#f4f4f0',x,.5,-2.9)}
box(G,9.1,.14,.14,'#f4f4f0',0,3.5,2.9);box(G,9.1,.14,.14,'#f4f4f0',0,3.5,-2.9);box(G,.14,.14,5.8,'#f4f4f0',0,5.25,0);
box(G,7.2,.7,1.4,'#8a5a32',0,.5,0);const crystals=[];
D.projects.forEach((p,k,a)=>{const x=a.length>1?-2.7+k*(5.4/(a.length-1)):0;box(G,.6,.45,.6,'#b0702f',x,1.2,0);
 const m=new THREE.Mesh(new THREE.OctahedronGeometry(.45),new THREE.MeshLambertMaterial({color:p.color,emissive:p.color,emissiveIntensity:.45}));m.position.set(x,2.3,0);m.castShadow=true;G.add(m);crystals.push(m)});

/* ---- 4 schoolhouse ---- */
const S=grp(scene,BC[4].x,0,BC[4].z);
box(S,8,3.5,6,'#c9744f',0,0,0);roof(S,9,2.6,6.8,'#4a5a8a',0,3.5,0);box(S,1.8,2,1.8,'#efe2c4',0,5,0);
const cone=new THREE.Mesh(new THREE.ConeGeometry(1.4,1.4,4),mat('#4a5a8a'));cone.rotation.y=Math.PI/4;cone.position.set(0,7.7,0);cone.castShadow=true;S.add(cone);
box(S,.6,.6,.6,'#f2c443',0,5.5,.7);box(S,1.8,2.4,.1,'#6e3a1c',0,0,3.02);box(S,.08,2.4,.12,'#f2c443',0,0,3.08);box(S,2.6,.3,1,'#a59f94',0,0,3.4);
[-2.8,2.8].forEach(x=>{box(S,1.3,1.2,.12,'#efe2c4',x,1.3,3.02);box(S,1.05,.95,.14,winMat,x,1.42,3.04)});
box(S,.12,5.5,.12,'#d9d9d9',5.4,0,3.5);const flag=grp(S,5.46,4.6,3.5);box(flag,1.4,.8,.06,'#e0505a',.7,0,0);
box(S,1.4,1,.1,'#2f5a3a',-5.3,.8,3.2);box(S,.1,.8,.1,'#7a4a26',-5.8,0,3.2);box(S,.1,.8,.1,'#7a4a26',-4.8,0,3.2);

/* ---- 5 trophy hall ---- */
const M=grp(scene,BC[5].x,0,BC[5].z);
box(M,10,.4,7,'#d8d2c2',0,0,0);box(M,9,3.6,5,'#ece6d6',0,.4,-.6);roof(M,10.2,1.6,7,'#cfc8b6',0,4,0);
for(let k=0;k<6;k++)cyl(M,.3,3.6,'#f7f3ea',-3.75+k*1.5,.4,2.9,8);box(M,1.6,2.4,.1,'#5a4a3a',0,.4,1.92);
const trophies=[];D.awards.forEach((a,k,arr)=>{const x=arr.length>1?-3+k*(6/(arr.length-1)):0;box(M,.9,1.1,.9,'#bdb6a4',x,0,5.2);
 const t=grp(M,x,1.1,5.2);box(t,.5,.12,.5,'#8a6a2a',0,0,0);box(t,.12,.35,.12,'#e8b830',0,.12,0);cyl(t,.3,.45,'#f2c443',0,.47,0,8);box(t,.12,.25,.1,'#f2c443',-.38,.6,0);box(t,.12,.25,.1,'#f2c443',.38,.6,0);trophies.push(t)});

/* ---- 6 mail pier ---- */
const MB=grp(scene,ST[6].x-2.6,0,ST[6].z-1.4);box(MB,.16,1,.16,'#7a4a26',0,0,0);box(MB,.55,.5,.9,'#3d6fb6',0,1,0);box(MB,.6,.12,.95,'#2f5a96',0,1.5,0);
const mflag=grp(MB,.32,1.15,.2);box(mflag,.06,.6,.06,'#c2402f',0,0,0);box(mflag,.06,.22,.3,'#c2402f',0,.38,.15);
for(let z=-3;z>=-12.5;z-=.55){box(scene,2,.12,.45,z%1.1?'#a8743f':'#9a6a3a',103,.22,z)}
for(let z=-3;z>=-12.5;z-=2.4){box(scene,.22,.5,.22,'#6e3a1c',102,0,z);box(scene,.22,.5,.22,'#6e3a1c',104,0,z)}
lantern(102,-12.4);lantern(104,-12.4);
box(scene,1.8,.15,.6,'#a8743f',98.6,.5,-2.6);box(scene,.15,.5,.15,'#6e3a1c',97.9,0,-2.6);box(scene,.15,.5,.15,'#6e3a1c',99.3,0,-2.6);box(scene,1.8,.6,.1,'#a8743f',98.6,.6,-2.9);

/* ---- farmer & dog ---- */
const P=grp(scene);const body=grp(P);
const legL=grp(body,-.18,.7,0),legR=grp(body,.18,.7,0);
[legL,legR].forEach(l=>{box(l,.28,.7,.3,'#3f4a7a',0,-.7,0);box(l,.3,.15,.38,'#4a2c17',0,-.72,.04)});
box(body,.72,.75,.44,'#2f6fb3',0,.7,0);box(body,.74,.12,.46,'#5a3a1f',0,.72,0);box(body,.5,.35,.05,'#3f4a7a',0,.85,.22);
const armL=grp(body,-.48,1.4,0),armR=grp(body,.48,1.4,0);[armL,armR].forEach(a=>{box(a,.22,.6,.26,'#2f6fb3',0,-.6,0);box(a,.2,.16,.22,'#f2c79b',0,-.76,0)});
const head=grp(body,0,1.45,0);box(head,.8,.75,.75,'#f2c79b',0,0,0);box(head,.86,.3,.8,'#6b3a1f',0,.55,0);box(head,.86,.55,.2,'#6b3a1f',0,.1,-.33);
box(head,.1,.15,.04,'#221410',-.18,.28,.38);box(head,.1,.15,.04,'#221410',.18,.28,.38);box(head,.14,.06,.04,'#e08a7a',-.28,.16,.38);box(head,.14,.06,.04,'#e08a7a',.28,.16,.38);
box(head,1.3,.08,1.3,'#e8c25a',0,.72,0);box(head,.78,.32,.78,'#e8c25a',0,.78,0);box(head,.8,.1,.8,'#c2402f',0,.8,0);
P.scale.setScalar(1.15);
const dog=grp(scene,2,0,1);const db=grp(dog);box(db,.42,.4,.9,'#c8894b',0,.3,0);const dh=grp(db,0,.6,.45);box(dh,.42,.4,.42,'#c8894b',0,0,0);box(dh,.24,.18,.2,'#e8c39a',0,0,.26);box(dh,.08,.08,.05,'#221410',0,.12,.36);box(dh,.1,.2,.1,'#7a4a26',-.18,.35,-.05);box(dh,.1,.2,.1,'#7a4a26',.18,.35,-.05);
const tail=grp(db,0,.6,-.45);box(tail,.08,.08,.35,'#c8894b',0,0,-.15);[[-.14,.3],[.14,.3],[-.14,-.3],[.14,-.3]].forEach(([x,z])=>box(db,.1,.3,.1,'#a86d38',x,0,z));

/* ---- particles: fireflies & fireworks ---- */
const FF=80,ffPos=new Float32Array(FF*3),ffBase=[];for(let k=0;k<FF;k++){const p=curve.getPoint(rnd());ffBase.push([p.x+(rnd()-.5)*18,.6+rnd()*2,p.z-4+(rnd()-.5)*14,rnd()*6])}
const ffGeo=new THREE.BufferGeometry();ffGeo.setAttribute('position',new THREE.BufferAttribute(ffPos,3));
const ffMat=new THREE.PointsMaterial({color:'#fff27a',size:3,sizeAttenuation:false,transparent:true,opacity:0,depthWrite:false});scene.add(new THREE.Points(ffGeo,ffMat));
const FW=320,fwPos=new Float32Array(FW*3).fill(-99),fwCol=new Float32Array(FW*3),fwVel=new Float32Array(FW*3),fwLife=new Float32Array(FW);let fwNext=0,fwTimer=0;
const fwGeo=new THREE.BufferGeometry();fwGeo.setAttribute('position',new THREE.BufferAttribute(fwPos,3));fwGeo.setAttribute('color',new THREE.BufferAttribute(fwCol,3));
scene.add(new THREE.Points(fwGeo,new THREE.PointsMaterial({size:4,sizeAttenuation:false,vertexColors:true,depthWrite:false})));
function burst(){const c=new THREE.Color(['#ff6b8b','#ffd84a','#5fd3e8','#b48cff','#9cf06a'][rnd()*5|0]);const ox=PC.x+(rnd()-.5)*8,oy=9+rnd()*3,oz=PC.z+(rnd()-.5)*4;
 for(let k=0;k<40;k++){const j=fwNext++%FW;const a=rnd()*Math.PI*2,b=Math.acos(2*rnd()-1),sp=3+rnd()*2;fwPos.set([ox,oy,oz],j*3);fwVel.set([Math.sin(b)*Math.cos(a)*sp,Math.cos(b)*sp,Math.sin(b)*Math.sin(a)*sp],j*3);fwCol.set([c.r,c.g,c.b],j*3);fwLife[j]=1.4+rnd()*.5}}

/* ---- day cycle ---- */
const KF=[[0,'#ffd2a1',.7,'#ffe3c4',.55,'#ffe7d2'],[.18,'#fff4e0',.95,'#d9ecff',.6,'#ffffff'],[.62,'#fff1d6',.95,'#d9ecff',.6,'#ffffff'],[.8,'#ffb27a',.8,'#ffd6b5',.55,'#ffe0c8'],[.9,'#9aa0e0',.5,'#7a88cc',.65,'#a8aee0'],[1,'#8a94dc',.45,'#6a78b8',.65,'#9aa2d8']].map(k=>[k[0],new THREE.Color(k[1]),k[2],new THREE.Color(k[3]),k[4],new THREE.Color(k[5])]);
const cT=new THREE.Color(),tintEl=$('tint');let tintHex='';
function dayAt(t){let j=0;while(j<KF.length-2&&t>KF[j+1][0])j++;const a=KF[j],b=KF[j+1],k=Math.min(1,Math.max(0,(t-a[0])/(b[0]-a[0])));
 sun.color.copy(a[1]).lerp(b[1],k);sun.intensity=lerp(a[2],b[2],k);hemi.color.copy(a[3]).lerp(b[3],k);hemi.intensity=lerp(a[4],b[4],k);cT.copy(a[5]).lerp(b[5],k);const hx=cT.getHexString();if(hx!==tintHex){tintHex=hx;tintEl.style.background='#'+hx}}

/* ---- scroll → player ---- */
let tS=0,tC=0,T=0,last=performance.now(),Vcur=11,visited=-1,openK=0;
const camT=new V3(0,0,-5),prev=new V3(),dogV=new V3();
function readScroll(){const m=document.documentElement.scrollHeight-innerHeight;tS=m>0?Math.min(1,Math.max(0,scrollY/m)):0}
addEventListener('scroll',readScroll,{passive:true});
const inBed=new V3(-.6,0,BC[0].z+.6),atDoor=new V3(0,0,BC[0].z+3.6),houseView=BC[0].clone().add(new V3(0,0,1.2));
function posAt(i,s,out){if(i===0){const a=inBed,d=atDoor;
   if(s<.2)return out.copy(a);if(s<.3)return out.copy(a).lerp(d,ss(.2,.3,s));return out.copy(d).lerp(ST[0],ss(.3,.42,s))}
 return out.copy(curve.getPoint((i-1+ss(0,.4,s))/(N-1)))}
function resize(){const w=innerWidth,h=innerHeight,px=w<600?2:3;R.setPixelRatio(1);R.setSize(Math.ceil(w/px),Math.ceil(h/px),false);readScroll()}
addEventListener('resize',resize);resize();tC=tS;
const ui={panel:$('panel'),title:$('title'),hint:$('hint'),vis:$('cVis'),time:$('cTime'),e:$('eFill')};let lastTime='',lastE='';
const pos=new V3(),tgt=new V3(),tmp=new V3();let night=0,face=0,walkPh=0,lastArea=-1;

function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;T+=dt;
 tC+=(tS-tC)*Math.min(1,dt*(reduce?20:5));
 const x=Math.min(.99999,tC)*N,i=Math.floor(x),s=x-i;
 night=ss(.8,.92,tC);
 posAt(i,s,pos);const vel=tmp.copy(pos).sub(prev);const spd=vel.length()/Math.max(dt,1e-4);prev.copy(pos);
 P.position.copy(pos);
 const moving=spd>.4;
 if(moving){const want=Math.atan2(vel.x,vel.z);let d=want-face;d=Math.atan2(Math.sin(d),Math.cos(d));face+=d*Math.min(1,dt*12)}else{let d=-face;d=Math.atan2(Math.sin(d),Math.cos(d));face+=d*Math.min(1,dt*3)}
 P.rotation.y=face;walkPh+=dt*(moving?Math.min(16,6+spd*.9):0);const sw=moving?Math.sin(walkPh)*.7:0;
 legL.rotation.x=sw;legR.rotation.x=-sw;armL.rotation.x=-sw*.8;armR.rotation.x=sw*.8;body.position.y=moving?Math.abs(Math.sin(walkPh))*.08:Math.sin(T*2)*.02;
 head.rotation.z=moving?0:Math.sin(T*1.3)*.04;
 // house
 const lift=i===0?ss(.04,.2,s)*(1-ss(.46,.62,s)):0;roofG.position.set(0,3.2+lift*7,-lift*2.2);roofG.rotation.x=-lift*.35;
 door.rotation.y=-(i===0?ss(.16,.24,s)*(1-ss(.44,.5,s)):0)*1.9;
 // crops
 crops.forEach(c=>{const g=i>1?1:i<1?0:ss(.22+c.k*.025,.55+c.k*.025,s);c.g.scale.setScalar(Math.max(.001,g*c.size));c.g.rotation.z=Math.sin(T*2+c.k)*.05*g});
 crystals.forEach((m,k)=>{m.rotation.y=T*1.2+k;m.position.y=2.3+Math.sin(T*2+k)*.15;m.material.emissiveIntensity=.35+(i===3?.4:0)+night*.5});
 trophies.forEach((t,k)=>{t.rotation.y=T*.8+k;t.position.y=1.1+(i===5?Math.abs(Math.sin(T*3+k))*.15:0)});
 flag.rotation.y=Math.sin(T*3)*.25;mflag.rotation.x=-(i===6?ss(.4,.6,s):i>6?1:0)*Math.PI/2;
 // chickens
 chickens.forEach(c=>{c.t-=dt;if(c.t<0){c.t=1.5+rnd()*3;c.tx=BC[2].x+(rnd()-.5)*9;c.tz=BC[2].z+4.5+rnd()*2.5}
  const dx=c.tx-c.g.position.x,dz=c.tz-c.g.position.z,d=Math.hypot(dx,dz);
  if(d>.15){c.g.position.x+=dx/d*dt*1.3;c.g.position.z+=dz/d*dt*1.3;c.g.rotation.y=Math.atan2(dx,dz);c.b.position.y=Math.abs(Math.sin(T*14))*.06;c.hd.rotation.x=0}else{c.b.position.y=0;c.hd.rotation.x=Math.max(0,Math.sin(T*5+c.tx))*.9}});
 // dog follows
 tgt.set(-Math.sin(face)*1.4+Math.cos(face)*1,0,-Math.cos(face)*1.4-Math.sin(face)*1).add(pos);
 dogV.copy(tgt).sub(dog.position);const dd=dogV.length();
 if(dd>.35){dog.position.addScaledVector(dogV,Math.min(1,dt*3.2));dog.rotation.y=Math.atan2(dogV.x,dogV.z);db.position.y=Math.abs(Math.sin(T*16))*.08}else db.position.y=0;
 tail.rotation.y=Math.sin(T*14)*.6;
 clouds.forEach(g=>{g.position.x+=dt*1.6;if(g.position.x>140)g.position.x=-40});
 waterT.offset.set((T*.05)%1,(T*.03)%1);
 // day/night
 dayAt(tC);winMat.emissiveIntensity=lampMat.emissiveIntensity=night*1.4+(i===0?.3:0);
 glow.intensity=night*1.6;glow.position.set(pos.x,2.4,pos.z+.6);
 ffMat.opacity=night*.95;for(let k=0;k<FF;k++){const b=ffBase[k];ffPos[k*3]=b[0]+Math.sin(T*.6+b[3])*1.2;ffPos[k*3+1]=b[1]+Math.sin(T*1.7+b[3]*2)*.4;ffPos[k*3+2]=b[2]+Math.cos(T*.5+b[3])*1.2}ffGeo.attributes.position.needsUpdate=true;
 if(i===6&&s>.5&&!reduce){fwTimer-=dt;if(fwTimer<0){burst();fwTimer=.9+rnd()*.8}}
 for(let k=0;k<FW;k++){if(fwLife[k]>0){fwLife[k]-=dt;fwVel[k*3+1]-=dt*3.2;for(let a=0;a<3;a++)fwPos[k*3+a]+=fwVel[k*3+a]*dt;if(fwLife[k]<=0)fwPos[k*3+1]=-99}}
 fwGeo.attributes.position.needsUpdate=true;fwGeo.attributes.color.needsUpdate=true;
 // ui state
 const open=i===0?s>.42:s>.4;
 if(i!==lastArea){setArea(i);if(lastArea!==-1||i>0)banner(i);lastArea=i}
 ui.panel.classList.toggle('on',open);setHash(i,open);openK+=((open?1:0)-openK)*Math.min(1,dt*4);
 if(open&&i>visited){visited=i;ui.vis.textContent=`Visited ${i+1}/${N}`;slots.forEach((sl,k)=>sl.classList.toggle('seen',k<=i))}
 const showTitle=i===0&&s<.12;ui.title.classList.toggle('off',!showTitle);ui.hint.style.opacity=i===0&&s<.04?1:0;
 const mins=360+Math.floor(tC*108)*10,h=Math.floor(mins/60)%24;const tt=`${h%12||12}:${String(mins%60).padStart(2,'0')}${h<12?'am':'pm'}`;if(tt!==lastTime){lastTime=tt;ui.time.textContent=tt}
 const eh=Math.max(6,(1-tC*.85)*100).toFixed(1)+'%';if(eh!==lastE){lastE=eh;ui.e.style.height=eh;ui.e.style.background=tC>.7?'linear-gradient(90deg,#ffd84a,#e0902a)':''}
 // camera
 const w=innerWidth,hgt=innerHeight,asp=w/hgt;
 const Vb=i===0?lerp(14,19,ss(.1,.42,s)):19;Vcur+=(Vb-Vcur)*Math.min(1,dt*4);
 const V=Vcur*Math.max(1,Math.min(1.7,1/asp));
 tgt.copy(pos).lerp(BC[i],.32);if(i===0&&s<.25)tgt.copy(houseView);
 if(w>900)tgt.x+=V*asp*.17*openK;else tgt.z+=V*.2*openK;
 camT.lerp(tgt,Math.min(1,dt*4));
 cam.left=-V*asp/2;cam.right=V*asp/2;cam.top=V/2;cam.bottom=-V/2;cam.updateProjectionMatrix();
 cam.position.set(camT.x,camT.y+48,camT.z+40);cam.lookAt(camT);
 sun.position.set(camT.x+22,40,camT.z+16);sun.target.position.copy(camT);
 R.render(scene,cam);requestAnimationFrame(frame)}
requestAnimationFrame(frame);
})();
