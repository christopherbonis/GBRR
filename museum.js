/* The Relics Museum — scene code. Artifact data lives in catalogue.js; scans live in models/, photos in images/. */
(()=>{
const T=THREE,$=id=>document.getElementById(id),PI=Math.PI;
const R=new T.WebGLRenderer({antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.2;
document.body.prepend(R.domElement);

/* ---------- environment (soft studio reflections for glass + metal) ---------- */
function makeEnv(){const s=new T.Scene(),b=(c,k)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.BackSide});
 s.add(new T.Mesh(new T.BoxGeometry(30,14,30),b(0x15110d,1)));
 [[0,6.5,0,8,.2,8,0xffd9a0,6],[-9,2,2,.2,5,8,0xffc888,3],[9,2,-2,.2,5,6,0xcfd8ff,1.5]].forEach(a=>{const m=new T.Mesh(new T.BoxGeometry(a[3],a[4],a[5]),b(a[6],a[7]));m.material.side=T.FrontSide;m.position.set(a[0],a[1],a[2]);s.add(m)});
 const p=new T.PMREMGenerator(R),t=p.fromScene(s,.04).texture;p.dispose();return t}
const ENV=makeEnv();

/* ---------- procedural aged-metal materials ---------- */
function cv(base,sp,sz=256){const c=document.createElement('canvas');c.width=c.height=sz;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,sz,sz);
 for(let i=0;i<900;i++){x.globalAlpha=.1+Math.random()*.25;x.fillStyle=sp[i%sp.length];x.beginPath();x.arc(Math.random()*sz,Math.random()*sz,1+Math.random()*Math.random()*16,0,7);x.fill()}
 x.globalAlpha=1;const d=x.getImageData(0,0,sz,sz),a=d.data;for(let i=0;i<a.length;i+=4){const n=(Math.random()-.5)*30;a[i]+=n;a[i+1]+=n;a[i+2]+=n}x.putImageData(d,0,0);return c}
function mat(base,sp,o){const t=new T.CanvasTexture(cv(base,sp));t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(2,2);t.encoding=T.sRGBEncoding;t.anisotropy=4;
 return new T.MeshStandardMaterial(Object.assign({map:t,bumpMap:t,bumpScale:1.6,side:T.DoubleSide},o))}
const MT={
 iron:mat('#3b2c23',['#7b4421','#5a2f19','#1a1411','#8a5a30'],{roughness:.92,metalness:.45}),
 copper:mat('#6e4b33',['#4f7a62','#3d6a57','#4a3020','#8a5a38'],{roughness:.72,metalness:.6}),
 silver:mat('#8e8c85',['#4b4844','#a7a59d','#6a655d'],{roughness:.5,metalness:.85}),
 brass:mat('#8c6b32',['#4a3818','#5c6b4a','#b08a42','#3a2a14'],{roughness:.58,metalness:.8}),
 lead:mat('#6d6d6f',['#a3a39f','#444446','#8a8a85'],{roughness:.8,metalness:.35})};

/* ---------- geometry helpers: smooth multi-octave displacement = worn, irregular surfaces ---------- */
const nz=(x,y,z)=>Math.sin(x*3.1+y*2.3)*Math.cos(y*3.7-z*2.9)+.7*Math.sin(z*4.1+x*1.7);
function age(g,a,f=12){const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
 const o=k=>{let s=0,q=1,w=1;for(let j=0;j<3;j++){s+=w*nz(x*f*q+k,y*f*q+k*2,z*f*q-k);q*=2.1;w*=.5}return s};
 p.setXYZ(i,x+o(0)*a,y+o(7)*a,z+o(13)*a)}g.computeVertexNormals();return g}
const mesh=(g,m,a,f)=>{if(a)age(g,a,f);const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;return o};
const grp=(...c)=>{const g=new T.Group();g.add(...c);return g};
const lathe=(p,s=72)=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),s);
const tube=(p,r,cl,seg=80,rad=10)=>new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q)),cl),seg,r,rad,cl);

/* ---------- placeholder artifact builders (each returns a Group lying flat, centred on x/z) ---------- */
const B={
 coin:(r,m,a)=>()=>{const p=[[0,0],[r,0]];for(let i=30;i>=0;i--){const t=i/30;p.push([r*t,.012+(t>.9?.012:0)+(t>.5&&t<.6?.004:0)+(t<.3?.004*Math.cos(t*10):0)])}return grp(mesh(lathe(p),MT[m],a,14))},
 button:(r,m,ring)=>()=>{const p=[[0,0],[r,0],[r,.02]];for(let i=20;i>=0;i--){const t=i/20;p.push([r*t,.02+.04*(1-t*t)+(ring&&t>.72&&t<.82?.008:0)+(ring&&t<.2?.01:0)])}
  const s=mesh(new T.TorusGeometry(.035,.011,8,20),MT[m],.002);s.position.y=-.03;return grp(mesh(lathe(p),MT[m],.004,14),s)},
 shoe:(R,t0,t1,a)=>()=>{const p=[];for(let i=0;i<=16;i++){const q=t0+(t1-t0)*i/16;p.push([R*Math.sin(q),0,-R*1.15*Math.cos(q)])}
  const m=mesh(tube(p,.05,false,90,10),MT.iron,a,10);m.scale.y=.5;return grp(m)},
 key:()=>{const k=MT.iron,sh=mesh(new T.CylinderGeometry(.028,.032,.7,12,40),k,.005,14);sh.rotation.z=PI/2;
  const bow=mesh(new T.TorusGeometry(.1,.03,10,36),k,.005,14);bow.position.x=-.43;bow.rotation.x=PI/2;
  const col=mesh(new T.CylinderGeometry(.045,.045,.04,12,2),k,.004,14);col.rotation.z=PI/2;col.position.x=-.28;
  const b1=mesh(new T.BoxGeometry(.12,.03,.12,6,2,6),k,.006,14);b1.position.set(.31,0,.07);
  const b2=mesh(new T.BoxGeometry(.07,.03,.08,4,2,4),k,.006,14);b2.position.set(.2,0,.05);return grp(sh,bow,col,b1,b2)},
 buckle:(pts,m,bx)=>()=>{const t=mesh(tube(pts.map(p=>[p[0],0,p[1]]),.03,true,70,10),MT[m],.006,10);t.scale.y=.6;
  const b=mesh(new T.CylinderGeometry(.022,.022,.3,10,12),MT[m],.004,12);b.rotation.x=PI/2;b.position.x=bx;return grp(t,b)},
 finial:()=>{const c=new T.SplineCurve([[0,0],[.07,0],[.075,.05],[.04,.1],[.05,.17],[.09,.24],[.07,.31],[.025,.37],[0,.4]].map(p=>new T.Vector2(...p)));
  const m=mesh(lathe(c.getPoints(60).map(v=>[Math.max(v.x,0),v.y]),32),MT.brass,.004,14);m.rotation.z=PI/2;return grp(m)},
 balls:()=>grp(...[[-.1,.05,.095],[.1,.03,.09],[0,-.12,.092]].map(([x,z,r],i)=>{const s=mesh(new T.SphereGeometry(r,28,18),MT.lead,.006,10+i*2);s.position.set(x,r,z);return s})),
 oxshoe:()=>{const sh=new T.Shape();sh.moveTo(-.06,-.25);sh.bezierCurveTo(-.16,-.1,-.12,.15,.02,.27);sh.lineTo(.08,.25);sh.bezierCurveTo(-.02,.12,0,-.02,.1,-.1);sh.bezierCurveTo(.16,-.15,.17,-.22,.15,-.25);sh.lineTo(-.06,-.25);
  const mk=sx=>{const m=mesh(new T.ExtrudeGeometry(sh,{depth:.02,bevelEnabled:true,bevelSize:.006,bevelThickness:.005,curveSegments:28}),MT.iron,.004,9);m.rotation.x=-PI/2;m.scale.x=sx;m.position.x=sx*.12;return m};return grp(mk(1),mk(-1))},
 bell:()=>{const p=[[.17,0],[.165,.03],[.15,.1],[.12,.2],[.09,.29],[.06,.35],[.04,.38],[0,.39],[0,.375],[.035,.365],[.055,.335],[.085,.27],[.115,.18],[.14,.1],[.153,.03],[.158,0]];
  const b=mesh(lathe(p,48),MT.brass,.004,12);const l=mesh(new T.TorusGeometry(.04,.012,8,16),MT.brass,.002);l.position.y=.43;return grp(b,l)},
 frame:()=>{const pts=[[-.2,-.12],[-.08,-.16],[.08,-.14],[.2,-.1],[.22,0],[.2,.1],[.08,.15],[-.08,.13],[-.2,.1],[-.23,0]];const t=mesh(tube(pts.map(q=>[q[0],0,q[1]]),.024,true,80,10),MT.brass,.006,10);t.scale.y=.55;return grp(t)},
 flat:()=>{const s=mesh(new T.SphereGeometry(.12,36,22),MT.lead,.012,8);s.scale.set(1.25,.32,1);s.rotation.y=.5;return grp(s)},
 iron:()=>grp(mesh(tube([[-.3,0,0],[-.12,.03,.1],[.1,0,.12],[.3,.06,-.02]],.04,false,60,10),MT.iron,.012,9),(()=>{const e=mesh(new T.BoxGeometry(.14,.025,.12,8,2,8),MT.iron,.012,9);e.position.set(.33,.05,-.02);return e})()),
 plate:()=>{const i=mesh(new T.CylinderGeometry(.2,.2,.2,40,10,true,0,2.3),MT.brass,.007,12);i.rotation.y=-1.15;
  [-.05,.05].forEach(y=>{const s=mesh(new T.SphereGeometry(.022,10,8),MT.brass,.002);s.position.set(.2*Math.sin(1.15),y,.2*Math.cos(1.15));i.add(s)});
  const o=grp(i);o.rotation.z=PI/2;return grp(o)}
};

/* ---------- CATALOGUE — all placeholder text lives here; edit freely ----------
   To use a real scan: add  model:'finds/name.glb', inches:4.5  (real length of its longest edge; 1 scene unit = 5 in)
   to any entry. It loads over the placeholder, keeps its position, plinth, plaque and text. */
const rect=[[-.22,-.14],[0,-.15],[.22,-.14],[.24,0],[.22,.14],[0,.15],[-.22,.14],[-.24,0]];
const dee=[[-.22,-.15],[.05,-.2],[.23,-.08],[.25,.1],[.05,.2],[-.22,.15]];
const F='Placeholder field site · depth ≈ 5 in · [date]';
const A=window.CATALOGUE;

/* ---------- main scene ---------- */
const scene=new T.Scene();scene.background=new T.Color(0x070605);scene.fog=new T.FogExp2(0x070605,.045);scene.environment=ENV;
const cam=new T.PerspectiveCamera(38,1,.1,100);cam.position.set(0,1.6,innerWidth<innerHeight?10:6.8);
const ctl=new T.OrbitControls(cam,R.domElement);ctl.target.set(0,.6,0);ctl.enableDamping=true;ctl.dampingFactor=.07;ctl.minDistance=1.6;ctl.maxDistance=12;ctl.maxPolarAngle=PI*.53;
const lo=new T.Vector3(-3,0,-2),hi=new T.Vector3(3,2.2,2);ctl.addEventListener('change',()=>ctl.target.clamp(lo,hi));

const W=5,D=2.6,H=2.1;
const wc=document.createElement('canvas');wc.width=wc.height=512;const wx=wc.getContext('2d');wx.fillStyle='#35210f';wx.fillRect(0,0,512,512);
for(let i=0;i<260;i++){wx.strokeStyle=`rgba(${Math.random()<.5?'10,5,0':'120,80,40'},${.05+Math.random()*.12})`;wx.lineWidth=1+Math.random()*3;wx.beginPath();const y=Math.random()*512,ph=Math.random()*6,am=2+Math.random()*6;for(let x=0;x<=512;x+=16)wx.lineTo(x,y+Math.sin(x*.02+ph)*am);wx.stroke()}
const wt=new T.CanvasTexture(wc);wt.encoding=T.sRGBEncoding;wt.wrapS=wt.wrapT=T.RepeatWrapping;
const walnut=new T.MeshStandardMaterial({map:wt,roughness:.45,metalness:0});
const frameM=new T.MeshStandardMaterial({color:0x1a1510,roughness:.35,metalness:.85});
const velvet=new T.MeshStandardMaterial({color:0x171513,roughness:1,metalness:0});
const stand=new T.MeshStandardMaterial({color:0x1b1917,roughness:.45,metalness:.3});
const glass=new T.MeshPhysicalMaterial({color:0xffffff,roughness:.03,metalness:0,transparent:true,opacity:.12,envMapIntensity:2.4,side:T.DoubleSide,depthWrite:false});
const box=(w,h,d,m,x,y,z,sh=true)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=sh;scene.add(o);return o};
box(W+.4,.9,D+.4,walnut,0,-.45,0);box(W+.6,.12,D+.6,frameM,0,-.84,0);
const fl=new T.Mesh(new T.PlaneGeometry(W,D),velvet);fl.rotation.x=-PI/2;fl.position.y=.002;fl.receiveShadow=true;scene.add(fl);
box(W-.2,.45,.9,velvet,0,.225,-.75);
box(W,H,.05,walnut,0,H/2,-D/2+.025);
[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sz])=>box(.07,H,.07,frameM,sx*W/2,H/2,sz*D/2,false));
[0,H].forEach(y=>{box(W,.06,.07,frameM,0,y,D/2,false);box(W,.06,.07,frameM,0,y,-D/2,false);box(.07,.06,D,frameM,-W/2,y,0,false);box(.07,.06,D,frameM,W/2,y,0,false)});
const pane=(w,h,x,y,z,ry,rx)=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),glass);o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,0);o.renderOrder=5;scene.add(o)};
pane(W,H,0,H/2,D/2);pane(D,H,-W/2,H/2,0,PI/2);pane(D,H,W/2,H/2,0,PI/2);pane(W,D,0,H,0,0,PI/2);
const room=new T.Mesh(new T.CircleGeometry(16,64),new T.MeshStandardMaterial({color:0x0b0908,roughness:.5,metalness:.1}));room.rotation.x=-PI/2;room.position.y=-.9;room.receiveShadow=true;scene.add(room);

scene.add(new T.HemisphereLight(0xffe6c0,0x1a120a,.4));
[-1.7,0,1.7].forEach(x=>{const s=new T.SpotLight(0xffd8a0,1.5,0,.55,.7);s.position.set(x,4.2,1.4);s.target.position.set(x,0,-.1);s.castShadow=true;s.shadow.mapSize.set(1024,1024);s.shadow.bias=-.0004;scene.add(s,s.target)});

/* concealed LED strips, wall wash and soft fill, like a real vitrine */
const led=new T.MeshBasicMaterial({color:new T.Color(0xffe2b0).multiplyScalar(2.2)});
[1,-1].forEach(sz=>{const o=new T.Mesh(new T.BoxGeometry(W-.3,.012,.035),led);o.position.set(0,H-.07,sz*(D/2-.1));scene.add(o)});
[-1.25,1.25].forEach(x=>{const s=new T.SpotLight(0xffd6a0,1,0,.95,.9);s.position.set(x,H-.1,D/2-.12);s.target.position.set(x,.9,-D/2);scene.add(s,s.target)});
const fill=new T.PointLight(0xffd9aa,.6,5);fill.position.set(0,H-.2,.3);scene.add(fill);

/* ---------- place artifacts, plinths, plaques ---------- */
const groups=[];
function place(g,a){g.position.set(a.x,0,a.z);g.rotation.set(a.tilt||0,a.ry||0,0);g.updateMatrixWorld(true);
 const b=new T.Box3().setFromObject(g);g.position.y+=a.lv+(a.st?.06:0)-b.min.y+.004}
function plaque(a){const c=document.createElement('canvas');c.width=704;c.height=256;const x=c.getContext('2d');x.scale(2,2);
 x.fillStyle='#1d1812';x.fillRect(0,0,352,128);x.strokeStyle='#b8964e';x.lineWidth=3;x.strokeRect(7,7,338,114);x.fillStyle='#f3ead4';x.textAlign='center';
 x.font='700 34px Georgia';x.fillText(String(a.no).padStart(2,'0'),176,48);let fs=30;do{x.font=`italic 600 ${fs--}px Georgia`}while(x.measureText(a.n).width>310&&fs>10);x.fillText(a.n,176,94);
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;
 const m=new T.Mesh(new T.PlaneGeometry(.44,.16),new T.MeshStandardMaterial({map:t,color:0xb4b4b4,roughness:1,metalness:0,envMapIntensity:.25}));if(a.lift!==undefined){m.rotation.x=-.05;m.position.set(a.x,a.lv-.12,a.z+.06)}else{m.rotation.x=-1.2;m.position.set(a.x,a.lv+.035,a.pz)}m.receiveShadow=true;scene.add(m)}
const loader=T.GLTFLoader?new T.GLTFLoader():null;let pend=0;
A.forEach((a,i)=>{a.no=i+1;
 if(a.back){a.lv=a.lift??.45;a.z=a.lift!==undefined?-1.07:-.75;a.pz=-.38}else{a.lv=0;a.z=a.z??.5;a.pz=a.z+.33;a.ry=a.ry??0}
 if(a.st){const p=new T.Mesh(new T.CylinderGeometry(.2,.22,.06,40),stand);p.position.set(a.x,a.lv+.03,a.z);p.castShadow=p.receiveShadow=true;scene.add(p)}
 const g=grp((B[a.placeholder]||B.balls)());if(a.model)g.children[0].visible=false;Object.defineProperty(g.userData,'a',{value:a,enumerable:false});a.g=g;place(g,a);scene.add(g);groups.push(g);plaque(a);loadModel(a)});

function load1(u,ok,_,err){loader.load(u,ok,undefined,err)}
function loadModel(a){if(!a.model||!loader)return;pend++;const done=()=>{if(--pend===0){const l=$('loading');l.style.opacity=0;setTimeout(()=>l.remove(),700)}};load1(a.model,gl=>{const m=gl.scene,s=new T.Box3().setFromObject(m).getSize(new T.Vector3());
 m.scale.multiplyScalar(a.native?1:(a.inches?a.inches/5:(a.size||.5))/Math.max(s.x,s.y,s.z));m.position.sub(new T.Box3().setFromObject(m).getCenter(new T.Vector3()));
 m.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;/* scans are photos with light already baked in: tone them down so the museum lights don't double-expose them */const q=o.material;q.color.multiplyScalar(a.exp||.55);q.envMapIntensity=a.env??.35;q.roughness=1}});const pv=grp(m);a.g.remove(a.g.children[0]);a.g.add(pv);place(a.g,a);done()},undefined,e=>{console.warn('Model failed',a.model,e);done()})}

/* ---------- inspection scene ---------- */
const iS=new T.Scene();iS.background=new T.Color(0x0b0907);iS.environment=ENV;
const iC=new T.PerspectiveCamera(40,1,.01,50),iCtl=new T.OrbitControls(iC,R.domElement);
iCtl.enabled=false;iCtl.enableRotate=false;iCtl.enableDamping=true;iCtl.dampingFactor=.08;iCtl.minDistance=.45;iCtl.maxDistance=5;iCtl.screenSpacePanning=true;
iS.add(new T.HemisphereLight(0xffe6c0,0x5a4a3a,.6));
const key=new T.DirectionalLight(0xffd8a0,1.5);key.position.set(1.5,2,1);const fil=new T.DirectionalLight(0xffe2bc,.9);fil.position.set(-2,-1,1);iC.add(key,fil);iS.add(iC); /* lights ride on the camera, so whichever side you turn toward you stays evenly lit */
const rim=new T.DirectionalLight(0xcdb690,.8);rim.position.set(-3,1.5,-2.5);iS.add(rim);
let cur=null,mode='main',busy=false;let curA=null,scM=0;
const fd=$('fade'),pn=$('panel'),ui=[$('title'),$('hint')];
const swap=fn=>{busy=true;fd.style.opacity=1;setTimeout(()=>{try{fn()}catch(err){console.error(err)}fd.style.opacity=0;setTimeout(()=>busy=false,320)},330)};
/* close-up only: swap the light model for the full-detail scan once it has downloaded */
function loadHi(a,g){const tag=$('detail');
 const use=pv=>{if(cur&&cur.children[0]===g){g.remove(g.children[0]);g.add(pv.clone(true))}tag.style.opacity=0};
 if(a.hi){use(a.hi);return}tag.style.opacity=1;
 loader.load(a.modelHi,gl=>{const m=gl.scene;m.traverse(o=>{if(o.isMesh){const q=o.material;q.color.multiplyScalar(a.exp||.55);q.envMapIntensity=a.env??.35;q.roughness=1}});
  const s=new T.Box3().setFromObject(m).getSize(new T.Vector3());m.scale.multiplyScalar(a.native?1:(a.inches?a.inches/5:(a.size||.5))/Math.max(s.x,s.y,s.z));
  m.position.sub(new T.Box3().setFromObject(m).getCenter(new T.Vector3()));a.hi=grp(m);use(a.hi)},undefined,e=>{console.warn('Detail model failed',a.modelHi,e);tag.style.opacity=0})}
function openA(a){if(busy)return;swap(()=>{
 if(cur)iS.remove(cur);const g=a.g.clone(true);g.position.set(0,0,0);g.rotation.set(0,0,0);g.updateMatrixWorld(true);
 const b=new T.Box3().setFromObject(g),c=b.getCenter(new T.Vector3()),s=b.getSize(new T.Vector3()).length();
 g.position.sub(c);cur=a.flat?grp():grp(g);cur.scale.setScalar(1.6/s);iS.add(cur);curA=a;a.upi=1.6/(5*s);document.body.classList.add('insp');syncScale();if(a.modelHi&&loader&&!a.flat)loadHi(a,g);
 const fl=$('flat');fl.textContent='';fl.classList.toggle('on',!!a.flat);setFull(false);pn.classList.toggle('flat',!!a.flat);$('rst').style.display=a.flat?'none':'';
 (a.flat||[]).forEach((g,_k,L)=>{const f=document.createElement('figure');const i=new Image();i.onload=()=>{alphaBox(i);flatScale()};i.src=g.src;i.alt=g.cap;i.title=g.cap;i.onclick=()=>lbOpen(g,L);f.appendChild(i);if(g.tag){const t=document.createElement('figcaption');t.textContent=g.tag;f.appendChild(t)}fl.appendChild(f)});
 iC.position.set(0,1.25,2.3);iCtl.target.set(0,0,0);iCtl.update();
 $('pNo').textContent='Cat. No. '+String(a.no).padStart(3,'0');$('pName').textContent=a.n;$('pPer').textContent=a.per||'—';$('pMat').textContent=a.mat||'—';$('pFound').textContent=a.f||'—';$('pCond').textContent=a.cond||'';$('pMfr').textContent=a.mfr||'';$('pMfrT').style.display=$('pMfr').style.display=a.mfr?'':'none';$('pCondT').style.display=$('pCond').style.display=a.cond?'':'none';$('pSub').textContent=a.sub||'';const pd=$('pDesc');pd.textContent='';(Array.isArray(a.d)?a.d:(a.d||'').split('\n')).forEach(t=>{const e=document.createElement('span');e.textContent=t;pd.appendChild(e)});
 const gl=$('pGal');gl.textContent='';(a.gal||[]).forEach((g,_k,L)=>{const i=new Image();i.src=g.src;i.alt=g.cap;i.title=g.cap;i.onclick=()=>lbOpen(g,L);gl.appendChild(i)});$('pGalT').style.display=a.gal?'block':'none';pn.scrollTop=0;
 const ph=$('pPhotos');ph.textContent='';(a.photos||[]).forEach((g,_k,L)=>{const f=document.createElement('figure');f.className='ph'+(g.full?' full':'');const i=new Image();i.src=g.src;i.alt=g.cap;i.title=g.cap;i.onclick=()=>lbOpen(g,L);f.appendChild(i);if(g.tag){const t=document.createElement('figcaption');t.textContent=g.tag;f.appendChild(t)}ph.appendChild(f)});ph.style.display=a.photos?'grid':'none';
 const v=$('pVid');if(a.video){v.href=a.video;v.style.display='block'}else v.style.display='none';
 pn.classList.add('on');ui.forEach(e=>e.style.opacity=0);ctl.enabled=false;iCtl.enabled=true;mode='inspect';tip.style.opacity=0})}

/* ---------- scale reference (ruler / coin) ---------- */
const NICE=[.125,.25,.5,1,2,3,4,5,6,8,10,12],QTR=.955,SCL=['Scale: off','Scale: ruler','Scale: coin'];
const pickL=(ppi,maxPx)=>{let L=NICE[0];NICE.forEach(n=>{if(n*ppi<=maxPx)L=n});return L};
const fmtIn=v=>String(+v.toFixed(3)).replace(/^0\./,'.');
function fillRuler(e,L,ppi){e.textContent='';e.style.width=L*ppi+'px';const m=L<=2?.125:.25,M=L<=2?.5:1;
 for(let v=0;v<=L+1e-6;v+=m){const t=document.createElement('i');const mj=Math.abs(v/M-Math.round(v/M))<1e-6;t.className=mj?'mj':'mn';t.style.left=v*ppi+'px';e.appendChild(t);
  if(mj){const l=document.createElement('b');l.style.left=v*ppi+'px';l.textContent=fmtIn(v)+(Math.abs(v-L)<1e-6?' in':'');e.appendChild(l)}}}
function mkCoin(ppi){const w=document.createElement('div');w.className='coinw';const c=document.createElement('div');c.className='coin';c.style.width=c.style.height=QTR*ppi+'px';c.innerHTML='<span>25¢</span>';const l=document.createElement('div');l.className='coinl';l.textContent='US quarter · .955 in';w.append(c,l);return w}
function alphaBox(img){try{const k=Math.min(1,400/Math.max(img.naturalWidth,img.naturalHeight)),w=Math.max(1,Math.round(img.naturalWidth*k)),h=Math.max(1,Math.round(img.naturalHeight*k));
 const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(img,0,0,w,h);const d=x.getImageData(0,0,w,h).data;let x0=w,x1=-1,y0=h,y1=-1;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(d[(j*w+i)*4+3]>60){if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j}
 if(x1>=0)img._bb={w:(x1-x0+1)/k,h:(y1-y0+1)/k}}catch(e){}}
function flatScale(){const fl=$('flat');fl.querySelectorAll('.fsc').forEach(n=>n.remove());if(!scM||!curA||!curA.flat)return;const size=curA.real||curA.inches;if(!size)return;
 fl.querySelectorAll('figure').forEach(f=>{const i=f.querySelector('img');if(!i||!i.naturalWidth)return;const r=i.getBoundingClientRect();if(!r.width)return;
  const bb=i._bb||{w:i.naturalWidth,h:i.naturalHeight},ppi=Math.max(bb.w,bb.h)*(r.width/i.naturalWidth)/size;if(!isFinite(ppi)||ppi<=0)return;
  const box=document.createElement('div');box.className='fsc';
  if(scM===1){const L=pickL(ppi,r.width),e=document.createElement('div');e.className='ruler';fillRuler(e,L,ppi);box.appendChild(e)}else box.appendChild(mkCoin(ppi));
  i.after(box)})}
let l3=0,p3=0;const r3=document.createElement('div');r3.className='ruler';
function upd3(){const w=$('sc3');if(!scM||!curA||curA.flat||!curA.upi||document.body.classList.contains('sheetfull')){if(w.style.display!=='none')w.style.display='none';return}
 const d=iC.position.distanceTo(iCtl.target),ppi=(innerHeight/2)/(Math.tan(iC.fov*Math.PI/360)*d)*curA.upi;if(!isFinite(ppi)||ppi<=0)return;
 w.style.display='block';const area=innerWidth>800?innerWidth-Math.min(Math.max(380,innerWidth/3),640)-60:innerWidth-60;
 if(scM===1){const L=pickL(ppi,Math.min(340,area*.7));if(w.dataset.m!=='1'){w.textContent='';w.appendChild(r3);w.dataset.m='1';l3=0}
  if(L!==l3||Math.abs(ppi-p3)>.25){fillRuler(r3,L,ppi);l3=L;p3=ppi}}
 else{if(w.dataset.m!=='2'){w.textContent='';w.dataset.m='2'}const c=w.firstChild;if(!c||!c.classList||!c.classList.contains('coinw')){w.textContent='';w.appendChild(mkCoin(ppi))}else{const o=c.firstChild;o.style.width=o.style.height=QTR*ppi+'px'}}}
function syncScale(){const b=$('scBtn');b.textContent=SCL[scM];b.classList.toggle('on',!!scM);$('sc3').dataset.m='';flatScale()}
$('scBtn').onclick=()=>{scM=(scM+1)%3;syncScale()};
addEventListener('resize',()=>{if(mode==='inspect')flatScale()});
function closeA(){if(busy||mode!=='inspect')return;swap(()=>{document.body.classList.remove('insp');$('sc3').style.display='none';$('flat').classList.remove('on');setFull(false);pn.classList.remove('on');ui.forEach(e=>e.style.opacity=1);iCtl.enabled=false;ctl.enabled=true;mode='main'})}
const lb=$('lb');
const lbI=$('lbI');let lz=1,ltx=0,lty=0,lpt=new Map(),lmoved=0,lpd=0;
function lbApply(){if(lz<=1.001){lz=1;ltx=lty=0}lbI.style.transform='translate('+ltx+'px,'+lty+'px) scale('+lz+')';lbI.style.cursor=lz>1?'grab':'zoom-in'}
function lbZoomAt(nz,cx,cy){nz=Math.max(1,Math.min(8,nz));const r=lbI.getBoundingClientRect();const px=cx-(r.left+r.width/2),py=cy-(r.top+r.height/2),k=nz/lz;ltx-=px*(k-1);lty-=py*(k-1);lz=nz;lbApply()}
let lbL=[],lbN=0;
function lbShow(n){lbN=(n+lbL.length)%lbL.length;const g=lbL[lbN];lz=1;ltx=lty=0;lbApply();lbI.src=g.src;const c=$('lbC');c.textContent=g.cap;const m=document.createElement('small');m.textContent=(g.credit?'Source: '+g.credit:'');c.appendChild(m);const multi=lbL.length>1;$('lbP').style.display=$('lbX').style.display=multi?'':'none';$('lbK').textContent=multi?(lbN+1)+' / '+lbL.length:'';lb.classList.add('on')}
function lbOpen(g,list){lbL=list&&list.length?list:[g];lbShow(Math.max(0,lbL.indexOf(g)))}
$('lbP').onclick=e=>{e.stopPropagation();lbShow(lbN-1)};$('lbX').onclick=e=>{e.stopPropagation();lbShow(lbN+1)};
lb.addEventListener('wheel',e=>{e.preventDefault();lbZoomAt(lz*Math.exp(-e.deltaY*0.0018),e.clientX,e.clientY)},{passive:false});
lbI.addEventListener('pointerdown',e=>{e.stopPropagation();lbI.setPointerCapture(e.pointerId);lpt.set(e.pointerId,[e.clientX,e.clientY]);lmoved=0;lpd=0});
lbI.addEventListener('pointermove',e=>{if(!lpt.has(e.pointerId))return;const p=lpt.get(e.pointerId);
 if(lpt.size===2){const o=[...lpt.entries()].find(x=>x[0]!==e.pointerId)[1];const d0=Math.hypot(p[0]-o[0],p[1]-o[1]);const d1=Math.hypot(e.clientX-o[0],e.clientY-o[1]);if(d0>0)lbZoomAt(lz*d1/d0,(e.clientX+o[0])/2,(e.clientY+o[1])/2);lmoved=9}
 else if(lz>1){ltx+=e.clientX-p[0];lty+=e.clientY-p[1];lbApply();lmoved+=Math.abs(e.clientX-p[0])+Math.abs(e.clientY-p[1])}
 lpt.set(e.pointerId,[e.clientX,e.clientY])});
const lbUp=e=>{lpt.delete(e.pointerId)};lbI.addEventListener('pointerup',lbUp);lbI.addEventListener('pointercancel',lbUp);
lbI.addEventListener('click',e=>e.stopPropagation());
lbI.addEventListener('dblclick',e=>{e.stopPropagation();lz>1?(lz=1,lbApply()):lbZoomAt(3,e.clientX,e.clientY)});
lb.onclick=e=>{if(e.target===lbI)return;lb.classList.remove('on')};
$('rst').onclick=()=>{if(cur){cur.quaternion.identity();iC.position.set(0,1.25,2.3);iCtl.target.set(0,0,0);iCtl.update()}};
$('close').onclick=closeA;addEventListener('keydown',e=>{if(lb.classList.contains('on')&&lbL.length>1&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();lbShow(lbN+(e.key==='ArrowRight'?1:-1));return}if(e.key==='Escape'){if(lb.classList.contains('on'))lb.classList.remove('on');else closeA()}});

/* ---------- picking ---------- */
const ray=new T.Raycaster(),mv=new T.Vector2(),tip=$('tip');let down=null;
const bx=new T.Box3(),v3=new T.Vector3();
function pick(e){const r=R.domElement.getBoundingClientRect();mv.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);cam.updateMatrixWorld();ray.setFromCamera(mv,cam);
 const h=ray.intersectObjects(groups,true)[0];if(h){let o=h.object;while(o&&!o.userData.a)o=o.parent;if(o)return o.userData.a}
 /* forgiving fallback: nearest artifact centre within 34px, so thin or tiny objects are easy to hit */
 let best=null,bd=34;groups.forEach(g=>{g.updateMatrixWorld(true);bx.setFromObject(g).getCenter(v3).project(cam);const d=Math.hypot((v3.x-mv.x)*r.width/2,(v3.y-mv.y)*r.height/2);if(v3.z<1&&d<bd){bd=d;best=g.userData.a}});return best}
/* window + capture phase so OrbitControls can never swallow the click */
addEventListener('pointerdown',e=>{if(e.target===R.domElement)down=[e.clientX,e.clientY]},true);
addEventListener('pointerup',e=>{if(mode!=='main'||!down)return;const d=Math.hypot(e.clientX-down[0],e.clientY-down[1]);down=null;if(d<6){const a=pick(e);if(a)openA(a)}},true);
R.domElement.addEventListener('pointermove',e=>{if(mode!=='main'||e.buttons)return;const a=pick(e);R.domElement.style.cursor=a?'pointer':'grab';
 if(a){tip.textContent=a.n;tip.style.left=e.clientX+'px';tip.style.top=e.clientY+'px';tip.style.opacity=1}else tip.style.opacity=0});

/* free rotation in the close-up: dragging spins the object itself (no fixed "up"), so any side can face you */
const dq=new T.Quaternion(),dv=new T.Vector3(),tp=new Set();let dr=null;
R.domElement.style.touchAction='none';
addEventListener('pointerdown',e=>{if(e.target!==R.domElement||mode!=='inspect')return;if(e.pointerType==='touch')tp.add(e.pointerId);dr=(e.button===0&&!e.shiftKey&&!e.ctrlKey&&!e.metaKey&&tp.size<2)?[e.clientX,e.clientY]:null},true);
addEventListener('pointermove',e=>{if(!dr||mode!=='inspect'||!cur||tp.size>1)return;const dx=e.clientX-dr[0],dy=e.clientY-dr[1];dr=[e.clientX,e.clientY];iC.updateMatrixWorld();
 cur.quaternion.premultiply(dq.setFromAxisAngle(dv.set(0,1,0).transformDirection(iC.matrixWorld),dx*.008));
 cur.quaternion.premultiply(dq.setFromAxisAngle(dv.set(1,0,0).transformDirection(iC.matrixWorld),dy*.008))},true);
addEventListener('pointerup',e=>{tp.delete(e.pointerId);dr=null},true);addEventListener('pointercancel',e=>{tp.delete(e.pointerId);dr=null},true);

/* zoom toward the cursor (OrbitControls r128 only zooms to the centre): scale camera and target about the point under the mouse */
const zr=new T.Raycaster(),zv=new T.Vector2(),zd=new T.Vector3(),zp=new T.Vector3(),zn=new T.Vector3();
function zoomAt(e,C,K,objs,lo,hi){
 const r=R.domElement.getBoundingClientRect();zv.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);
 C.updateMatrixWorld();zr.setFromCamera(zv,C);C.getWorldDirection(zd);
 const h=zr.intersectObjects(objs,true)[0];
 if(h)zp.copy(h.point);else{const t=zn.copy(K.target).sub(zr.ray.origin).dot(zd)/zr.ray.direction.dot(zd);zp.copy(zr.ray.origin).addScaledVector(zr.ray.direction,t)}
 const d=C.position.distanceTo(K.target),s=Math.min(Math.max(d*Math.exp(e.deltaY*(e.deltaMode===1?.05:.0015)),K.minDistance),K.maxDistance)/d;
 C.position.sub(zp).multiplyScalar(s).add(zp);K.target.sub(zp).multiplyScalar(s).add(zp);
 if(lo){const c=K.target.clone().clamp(lo,hi);C.position.add(c.clone().sub(K.target));K.target.copy(c)}
 K.update()}
addEventListener('wheel',e=>{if(e.target!==R.domElement)return;e.preventDefault();e.stopPropagation();
 if(mode==='main')zoomAt(e,cam,ctl,groups,lo,hi);else if(cur)zoomAt(e,iC,iCtl,[cur],null)},{capture:true,passive:false});

function rs(){const w=innerWidth,h=innerHeight;R.setSize(w,h);cam.aspect=iC.aspect=w/h;cam.updateProjectionMatrix();
 if(w>800)iC.setViewOffset(w,h,w*.16,0,w,h);else iC.setViewOffset(w,h,0,h*.14,w,h);iC.updateProjectionMatrix()}
addEventListener('resize',rs);rs();
R.setAnimationLoop(()=>{if(mode==='inspect'){iCtl.update();upd3();R.render(iS,iC)}else{ctl.update();R.render(scene,cam)}});
/* mobile bottom sheet: swipe the label up to read full-screen, down to return to the object */
const mq=matchMedia('(max-width:800px)');
function setFull(v){document.body.classList.toggle('sheetfull',!!v);pn.classList.toggle('full',!!v);$('flat').classList.toggle('off',!!v);if(!v)pn.scrollTop=0}
(function(){const g=$('grab');let y0=null,t0=0;
 g.addEventListener('click',()=>{if(mq.matches)setFull(!pn.classList.contains('full'))});
 pn.addEventListener('touchstart',e=>{y0=e.touches[0].clientY;t0=pn.scrollTop},{passive:true});
 pn.addEventListener('touchend',e=>{if(y0===null||!mq.matches)return;const dy=e.changedTouches[0].clientY-y0;y0=null;const full=pn.classList.contains('full');
  if(!full&&dy<-30)setFull(true);else if(full&&dy>50&&t0<=0&&pn.scrollTop<=0)setFull(false)},{passive:true});
})();

})();
