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
 bell:()=>{/* profile traced from the cleaned side photo: squat flared body, a conical lip ring below the incised line, a small shoulder lip, a flat crown and a square cast lug with its hole (1.85 in tall, 1 unit = 5 in) */
  const K=.925,O=[[.187,0],[.1965,.0095],[.194,.0426],[.1775,.0852],[.1755,.0885],[.156,.1278],[.1278,.175],[.1065,.2225],[.1004,.27],[.097,.3077],[.0975,.315],[.1018,.322],[.09,.3335],[.0663,.338],[.0473,.34],[0,.341]],
   I=[[0,.325],[.04,.322],[.075,.318],[.08,.3],[.083,.27],[.095,.2225],[.12,.175],[.148,.1278],[.168,.0852],[.185,.0426],[.188,.012],[.18,0]],
   p=O.concat(I).map(q=>[q[0]*K,q[1]*K]);
  if(!MT.bellM)MT.bellM=mat('#6a645a',['#4b463e','#7a766a','#58503f','#8a8472'],{roughness:.5,metalness:.75});
  const b=mesh(lathe(p,56),MT.bellM,.004,12);
  const lug=mesh(new T.BoxGeometry(.088*K,.06*K,.07*K),MT.bellM,.003,10);lug.position.y=(.341+.03)*K-.002;
  const hole=new T.Mesh(new T.CylinderGeometry(.013*K,.013*K,.08*K,16),new T.MeshBasicMaterial({color:0x0a0806}));hole.rotation.x=PI/2;hole.position.y=lug.position.y;
  return grp(b,lug,hole)},
 band:()=>{if(!MT.band){const t=new T.TextureLoader().load('pine-band-front.webp');t.encoding=T.sRGBEncoding;t.anisotropy=4;MT.band=new T.MeshStandardMaterial({map:t,alphaTest:.5,side:T.DoubleSide,roughness:.9,metalness:.15,color:0x9a9a9a,envMapIntensity:.1})}
  const w=.43,h=w*477/1528,p=new T.Mesh(new T.PlaneGeometry(w,h),MT.band);p.castShadow=true;return grp(p)},
 milkcap:()=>{if(!MT.mcap){const t=new T.TextureLoader().load('milkcap-front.webp');t.encoding=T.sRGBEncoding;t.anisotropy=4;MT.mcap=new T.MeshStandardMaterial({map:t,alphaTest:.5,side:T.DoubleSide,roughness:.9,metalness:.15,color:0x9a9a9a,envMapIntensity:.1})}
  const w=.35,p=new T.Mesh(new T.PlaneGeometry(w,w*1190/1157),MT.mcap);p.castShadow=true;return grp(p)},
 spoon:()=>{if(!MT.spoon){const t=new T.TextureLoader().load('spoon-front.webp');t.encoding=T.sRGBEncoding;t.anisotropy=4;MT.spoon=new T.MeshStandardMaterial({map:t,alphaTest:.5,side:T.DoubleSide,roughness:.8,metalness:.3,color:0x7a7a7a,envMapIntensity:.08})}
  const h=1.2,p=new T.Mesh(new T.PlaneGeometry(h*610/1600,h),MT.spoon);p.castShadow=true;return grp(p)},
 pencil:()=>{if(!MT.penOK){MT.penOK=1;const t=new T.TextureLoader().load('wahl-pencil-full.webp');t.encoding=T.sRGBEncoding;t.anisotropy=8;t.repeat.set(.1,.877);t.offset.set(.45,.0613);MT.pen=new T.MeshStandardMaterial({map:t,roughness:.5,metalness:.25,color:0xa89c7c,envMapIntensity:.25})}
  const L=1.05,p=[];for(let i=0;i<=60;i++){const u=i/60;let r=u<.12?.004+.022*u/.12:.026;if(u>.8&&u<.86)r=.026+.003*Math.sin((u-.8)/.06*Math.PI);if(u>=.86&&u<.92)r=.027;if(u>=.92)r=.027+.011*Math.min(1,(u-.92)/.04)-(u>.985?.004:0);if(u>.995)r=.0;p.push([r,u*L])}
  const m=mesh(lathe(p,40),MT.pen,.002);m.rotation.z=-Math.PI/2;m.position.set(-.525,.04,0);return grp(m)},
 jar:()=>{if(!MT.jarOK){MT.jarOK=1;const L=new T.TextureLoader(),tx=(u,r,o,m)=>{const t=L.load(u);t.encoding=T.sRGBEncoding;t.anisotropy=4;t.repeat.set(r[0],r[1]);t.offset.set(o[0],o[1]);if(m){t.wrapS=T.MirroredRepeatWrapping}return t};
   /* real photo textures: cap top from ponds-cleaned-top, cap band from ponds-cleaned-side (alpha bbox crops) */
   MT.capTop=new T.MeshStandardMaterial({map:tx('ponds-cleaned-top.webp',[925/1124,939/1077],[130/1124,1-1008/1077]),roughness:.8,metalness:.25,color:0xd8d8d8,envMapIntensity:.3});
   const cs=(o,r)=>{const t=L.load('jar-cap-side.jpg');t.encoding=T.sRGBEncoding;t.anisotropy=4;t.repeat.set(1,r);t.offset.set(0,o);return new T.MeshStandardMaterial({map:t,roughness:.85,metalness:.2,color:0xe0e0e0,envMapIntensity:.25})};
   MT.capSide=cs(.381,.619);MT.capFlange=cs(0,.381);
   MT.glass=new T.MeshPhysicalMaterial({color:0xe9e6dc,roughness:.34,metalness:0,clearcoat:.5,clearcoatRoughness:.3,envMapIntensity:.5,side:T.DoubleSide})}
  /* 1.75 in tall milk-glass cream jar (longest edge), body about 1.2 in wide, cap nearly as wide as the body, as in the photos (1 unit = 5 in) */
  const body=mesh(lathe([[0,0],[.112,0],[.12,.01],[.12,.232],[.116,.246],[.1,.252],[.092,.254],[0,.254]],64),MT.glass,0);
  /* proportions taken from the side photo: the cap is about three quarters of the jar's width and sits on a slightly wider ring (the flange) */
  const cap=new T.Mesh(new T.CylinderGeometry(.089,.089,.056,64,1,true),MT.capSide);cap.position.y=.317;cap.castShadow=true;
  const fl=new T.Mesh(new T.CylinderGeometry(.095,.095,.035,64,1,true),MT.capFlange);fl.position.y=.2715;fl.castShadow=true;
  const top=new T.Mesh(new T.CircleGeometry(.089,64),MT.capTop);top.rotation.x=-PI/2;top.position.y=.345;
  const jg=grp(body,cap,fl,top);jg.scale.set(1.18,1,1.18);return jg},
 lighter:()=>{if(!MT.ltOK){MT.ltOK=1;const L=new T.TextureLoader(),tx=(u,r,o)=>{const t=L.load(u);t.encoding=T.sRGBEncoding;t.anisotropy=8;if(r){t.repeat.set(r[0],r[1]);t.offset.set(o[0],o[1])}return t},fm=(u,r,o)=>new T.MeshStandardMaterial({map:tx(u,r,o),roughness:.5,metalness:.4,color:0xd6d6d6,envMapIntensity:.3,side:T.DoubleSide,alphaTest:.5});
   MT.ltF=fm('lighter-front.webp');MT.ltB=fm('lighter-back.webp');MT.ltLF=fm('lighter-front.webp',[249/1343,250/1400],[611/1343,1-335/1400]);MT.ltLB=fm('lighter-back.webp',[249/1358,257/1400],[466/1358,1-345/1400]);
   MT.ltS=new T.MeshStandardMaterial({color:0x8f8c84,roughness:.55,metalness:.5,envMapIntensity:.3});MT.ltR=new T.MeshStandardMaterial({color:0x56402f,roughness:.9,metalness:.15,envMapIntensity:.1});MT.ltM=new T.MeshStandardMaterial({color:0xbdbab0,roughness:.45,metalness:.6,envMapIntensity:.3})}
  /* Ronson-style flat lighter, 1.5 in wide (1 unit = 5 in). Body is lofted from the silhouette of the real front photo; the front and back faces carry the real cutout photos; the posts on top are simple solids. */
  const PF=[[127,1225],[89,1253],[99,1241],[111,1223],[120,1219],[119,1217],[123,1217],[127,1217],[132,1213],[134,1206],[137,1204],[141,1200],[143,1199],[147,1192],[152,1188],[155,1185],[160,1178],[165,1177],[170,1169],[175,1165],[172,1160],[172,1170],[194,1170],[298,1149],[530,974]],PB=[[92,1265],[91,1264],[120,1243],[124,1242],[129,1239],[133,1238],[137,1237],[143,1235],[146,1233],[151,1230],[155,1229],[159,1229],[167,1221],[170,1221],[176,1215],[186,1217],[194,1206],[203,1198],[210,1194],[218,1190],[218,1188],[211,1191],[224,1182],[274,1110],[476,864]],U=.000258,N=24,nn=3,K=.331,M=56,J=28,WF=1343,HF=1400,WB=1358,HB=1400,RF0=350,RF1=1296,RB0=392,RB1=1296,Hb=(RF1-RF0)*U;
  const sg=v=>v<0?-1:1,A=i=>(PF[i][1]-PF[i][0])/2*U,Y=i=>Hb*(1-i/N),ring=(i,th)=>{const c=Math.cos(th),s=Math.sin(th);return[A(i)*sg(c)*Math.pow(Math.abs(c),2/nn),A(i)*K*sg(s)*Math.pow(Math.abs(s),2/nn)]};
  const gridIdx=(rows,cols)=>{const id=[];for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const a=i*(cols+1)+j,b=a+cols+1;id.push(a,b,a+1,b,b+1,a+1)}return id};
  const bp=[];for(let i=0;i<=N;i++)for(let k=0;k<=M;k++){const q=ring(i,k/M*PI*2);bp.push(q[0],Y(i),q[1])}
  const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(bp,3));bg.setIndex(gridIdx(N,M));bg.computeVertexNormals();
  const body=new T.Mesh(bg,MT.ltS);body.castShadow=true;
  const face=(P,sgn,W,H,R0,R1)=>{const p=[],uv=[];for(let i=0;i<=N;i++)for(let j=0;j<=J;j++){const t=j/J,s=2*t-1,a=A(i),b=a*K;p.push(sgn*s*a,Y(i),sgn*(b*Math.pow(1-Math.pow(Math.abs(s),nn),1/nn)+.0007));uv.push((P[i][0]+t*(P[i][1]-P[i][0]))/W,1-(R0+(R1-R0)*i/N)/H)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(gridIdx(N,J));g.computeVertexNormals();return g};
  const fF=new T.Mesh(face(PF,1,WF,HF,RF0,RF1),MT.ltF),fB=new T.Mesh(face(PB,-1,WB,HB,RB0,RB1),MT.ltB);
  const cap=(i,y,m,up)=>{const sh=new T.Shape();for(let k=0;k<=M;k++){const q=ring(i,k/M*PI*2);k?sh.lineTo(q[0],q[1]):sh.moveTo(q[0],q[1])}const g=new T.ShapeGeometry(sh);g.rotateX(up?-PI/2:PI/2);const c=new T.Mesh(g,m);c.position.y=y;return c};
  const top=cap(0,Hb+.0006,MT.ltM,true),bot=cap(N,-.0004,MT.ltR,false);
  const yt=Hb+.0006,pc=new T.Mesh(new T.CylinderGeometry(.021,.024,.02,24),MT.ltM);pc.position.set(-.067,yt+.01,0);
  const pl=new T.Mesh(new T.IcosahedronGeometry(.03,1),MT.ltR);pl.scale.set(1,.8,.95);pl.position.set(-.067,yt+.033,0);
  const lid=new T.Mesh(new T.BoxGeometry(.064,.0645,.012),[MT.ltS,MT.ltS,MT.ltS,MT.ltS,MT.ltLF,MT.ltLB]);lid.position.set(.0165,yt+.032,0);
  const tb=new T.Mesh(new T.CylinderGeometry(.0217,.0217,.044,24),MT.ltM);tb.position.set(.098,yt+.022,0);const tt=new T.Mesh(new T.CylinderGeometry(.0185,.0185,.005,24),MT.ltR);tt.position.set(.098,yt+.0465,0);
  const g=grp(body,fF,fB,top,bot,pc,pl,lid,tb,tt);g.children.forEach(c=>c.castShadow=true);return g},
 compact:()=>{if(!MT.stork){const t=new T.TextureLoader().load('stork-cleaned-front.webp');t.encoding=T.sRGBEncoding;t.anisotropy=4;t.repeat.set(1073/1223,1075/1225);t.offset.set(75/1223,1-1150/1225);
   MT.stork=new T.MeshStandardMaterial({map:t,color:0x55554c,roughness:.95,metalness:.1,envMapIntensity:.08});MT.storkSide=new T.MeshStandardMaterial({color:0x4a4636,roughness:.9,metalness:.2,envMapIntensity:.12})}
  /* 2.5 in wide round powder compact, about 0.45 in thick; top is the real cleaned photo (1 unit = 5 in) */
  const body=mesh(lathe([[0,0],[.244,0],[.25,.008],[.25,.05],[.246,.056],[0,.056]],72),MT.storkSide,0);
  const top=new T.Mesh(new T.CircleGeometry(.248,72),MT.stork);top.rotation.x=-PI/2;top.position.y=.0566;
  const tab=mesh(new T.BoxGeometry(.07,.012,.03),MT.storkSide,0);tab.position.set(0,.048,-.255);
  return grp(body,top,tab)},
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
const cam=new T.PerspectiveCamera(38,1,.1,100);const FD=innerWidth<innerHeight?Math.max(18.5,5.3/(.344*innerWidth/innerHeight)):12.2;cam.position.set(0,innerWidth<innerHeight?FD*.14:3.0,FD);
const ctl=new T.OrbitControls(cam,R.domElement);ctl.target.set(0,.95,0);ctl.enableDamping=true;ctl.dampingFactor=.07;ctl.minDistance=1.6;ctl.maxDistance=Math.max(15,FD*1.25);ctl.maxPolarAngle=PI*.53;
const lo=new T.Vector3(-4.6,0,-3.4),hi=new T.Vector3(4.6,2.6,3.4);ctl.addEventListener('change',()=>ctl.target.clamp(lo,hi));

const W=8.8,D=6.2,H=2.6,DZ=(D-2.6)/2;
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
box(W-.2,.45,.9,velvet,0,.225,-.75-DZ);const MH=.2,PF=-.3-DZ;box(W-.4,MH,2.2,velvet,0,MH/2,PF+1.1);box(W-.4,.03,.025,frameM,0,MH-.012,PF+2.2,false);
box(W,H,.05,walnut,0,H/2,-D/2+.025);
[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sz])=>box(.07,H,.07,frameM,sx*W/2,H/2,sz*D/2,false));
[0,H].forEach(y=>{box(W,.06,.07,frameM,0,y,D/2,false);box(W,.06,.07,frameM,0,y,-D/2,false);box(.07,.06,D,frameM,-W/2,y,0,false);box(.07,.06,D,frameM,W/2,y,0,false)});
const pane=(w,h,x,y,z,ry,rx)=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),glass);o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,0);o.renderOrder=5;scene.add(o)};
pane(W,H,0,H/2,D/2);pane(D,H,-W/2,H/2,0,PI/2);pane(D,H,W/2,H/2,0,PI/2);pane(W,D,0,H,0,0,PI/2);
/* an 8-inch brass rule hung on the back wall for scale (1 scene unit = 5 in, so 1 in = .2) */
(()=>{const PX=96,M=24,c=document.createElement('canvas');c.width=PX;c.height=8*PX+2*M;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,PX,0);g.addColorStop(0,'#8f7436');g.addColorStop(.5,'#c9ab63');g.addColorStop(1,'#9a7d3c');x.fillStyle=g;x.fillRect(0,0,PX,c.height);
 x.strokeStyle='#2a1f0f';x.fillStyle='#2a1f0f';x.lineWidth=2;x.font='bold 24px Georgia,serif';x.textBaseline='middle';
 for(let k=0;k<=64;k++){const y=c.height-M-k*PX/8,L=k%8===0?46:k%4===0?34:k%2===0?24:14;x.beginPath();x.moveTo(0,y);x.lineTo(L,y);x.stroke();if(k%8===0&&k)x.fillText(String(k/8),56,y)}
 x.font='bold 15px Georgia,serif';x.fillText('IN',56,c.height-M);
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;const m=new T.Mesh(new T.PlaneGeometry(.2,(8*PX+2*M)/PX*.2),new T.MeshStandardMaterial({map:t,roughness:.5,metalness:.45,color:0xb0b0b0}));
 m.position.set(-3.85,.45+(8*PX+2*M)/PX*.1-.05,-D/2+.06);scene.add(m)})();
const room=new T.Mesh(new T.CircleGeometry(16,64),new T.MeshStandardMaterial({color:0x0b0908,roughness:.5,metalness:.1}));room.rotation.x=-PI/2;room.position.y=-.9;room.receiveShadow=true;scene.add(room);


scene.add(new T.HemisphereLight(0xffe6c0,0x1a120a,.4));
[-2.3,0,2.3].forEach(x=>{const s=new T.SpotLight(0xffd8a0,1.5,0,.55,.7);s.position.set(x,4.2,1.4);s.target.position.set(x,0,-.1);s.castShadow=true;s.shadow.mapSize.set(2048,2048);s.shadow.bias=-.0004;scene.add(s,s.target)});

/* concealed LED strips, wall wash and soft fill, like a real vitrine */
const led=new T.MeshBasicMaterial({color:new T.Color(0xffe2b0).multiplyScalar(2.2)});
[1,-1].forEach(sz=>{const o=new T.Mesh(new T.BoxGeometry(W-.3,.012,.035),led);o.position.set(0,H-.07,sz*(D/2-.1));scene.add(o)});
[-1.6,1.6].forEach(x=>{const s=new T.SpotLight(0xffd6a0,1,0,.95,.9);s.position.set(x,H-.1,D/2-.12);s.target.position.set(x,.9,-D/2);scene.add(s,s.target)});
const fill=new T.PointLight(0xffd9aa,.6,5);fill.position.set(0,H-.2,.3);scene.add(fill);
/* hover / tour spotlight: a soft pool of light follows the relic under the cursor while the rest of the case dims a little */
const HL=new T.SpotLight(0xffe2b0,0,0,.32,.85,1);HL.position.set(0,3,3);scene.add(HL,HL.target);
let hovA=null,hlV=0,hlBase=null,hlA=null;
function hlTick(){if(!hlBase){hlBase=[];scene.traverse(o=>{if(o.isLight&&o!==HL)hlBase.push([o,o.intensity])})}
 const want=(hovA&&mode==='main'&&!busy)?1:0;if(hlV===want&&!want&&!hlA)return;hlV+=(want-hlV)*.12;if(Math.abs(want-hlV)<.003)hlV=want;
 if(hovA&&hovA!==hlA){hlA=hovA;const c=relicBox(hovA).getCenter(new T.Vector3());HL.position.set(c.x,c.y+2.2,c.z+1.4);HL.target.position.copy(c)}
 HL.intensity=hlV*2.4;hlBase.forEach(([l,b])=>{l.intensity=b*(1-.5*hlV)});if(!want&&hlV===0)hlA=null}

/* ---------- place artifacts, plinths, plaques ---------- */
const groups=[],vg=()=>groups.filter(g=>g.visible);
/* small-relics tray: front and centre. Any catalogue entry with "tray":1 sits on it automatically, evenly spaced, in catalogue order */
const TR=A.filter(a=>a.tray).sort((p,q)=>(q.sortSize||q.inches||q.size*5||2)-(p.sortSize||p.inches||p.size*5||2)),TZ=.88+DZ,TH=.07,TSP=.88,TW=Math.max(1.5,TR.length*TSP+.4),TD=.5,trayPick=[],trayX=[];
if(TR.length){const gold=new T.MeshStandardMaterial({color:0xb8964e,roughness:.35,metalness:.7});
 trayPick.push(box(TW,TH,TD,walnut,0,TH/2,TZ),box(TW-.1,.012,TD-.1,velvet,0,TH+.004,TZ));trayPick[1].castShadow=false;
 [[TW,.014,.018,0,TZ-TD/2+.012],[TW,.014,.018,0,TZ+TD/2-.012],[.018,.014,TD,-TW/2+.012,TZ],[.018,.014,TD,TW/2-.012,TZ]].forEach(([w,h,d,x,z])=>trayX.push(box(w,h,d,gold,x,TH+.008,z,false)))}
const CSM=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),r=x.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(0,0,0,.95)');r.addColorStop(.5,'rgba(0,0,0,.55)');r.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=r;x.fillRect(0,0,128,128);return new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})})();
function place(g,a){g.position.set(a.x,0,a.z);g.rotation.set(a.tilt||0,a.ry||0,0);g.updateMatrixWorld(true);
 const b=new T.Box3().setFromObject(g);g.position.y+=a.lv+(a.st?.06:0)-b.min.y+.004;
 /* contact shadow: a soft dark patch where the object meets the shelf, so nothing looks like it floats */
 if(a.lift===undefined){g.updateMatrixWorld(true);const bb=new T.Box3().setFromObject(g),c=bb.getCenter(new T.Vector3()),sz=bb.getSize(new T.Vector3());if(!a.cs){a.cs=new T.Mesh(new T.PlaneGeometry(1,1),CSM);a.cs.rotation.x=-Math.PI/2;a.cs.renderOrder=1;scene.add(a.cs)}a.cs.position.set(c.x,bb.min.y+.003,c.z);a.cs.scale.set(sz.x*1.45*(a.csk||1)+.04,sz.z*1.45*(a.csk||1)+.04,1)}}
function plaque(a){const c=document.createElement('canvas');c.width=704;c.height=256;const x=c.getContext('2d');x.scale(2,2);
 x.fillStyle='#1d1812';x.fillRect(0,0,352,128);x.strokeStyle='#b8964e';x.lineWidth=3;x.strokeRect(7,7,338,114);x.fillStyle='#f3ead4';x.textAlign='center';
 x.font='700 34px Georgia';x.fillText(String(a.no).padStart(2,'0'),176,48);let fs=30;do{x.font=`italic 600 ${fs--}px Georgia`}while(x.measureText(a.s||a.n).width>310&&fs>10);x.fillText(a.s||a.n,176,94);
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;
 const m=new T.Mesh(new T.PlaneGeometry(.44,.16),new T.MeshStandardMaterial({map:t,color:(a.back&&a.lift===undefined?0x8a8a8a:0xb4b4b4),roughness:1,metalness:0,envMapIntensity:.25}));if(a.lift!==undefined){m.rotation.x=-.05;m.position.set(a.x+(a.pdx||0),a.lv-.12+(a.pdy||0),a.zz!==undefined?-1.01:a.z+.06)}else{m.rotation.x=-1.2;m.position.set(a.x,a.lv+.035,a.pz)}m.receiveShadow=true;scene.add(m);a.pm=m;fixPl(a)}
/* keep every floor plaque clear of its relic: sit it just in front of the relic's real front edge */
function fixPl(a){if(!a.pm||a.lift!==undefined||!a.g)return;const b=new T.Box3(),t=new T.Box3();a.g.updateMatrixWorld(true);a.g.traverse(o=>{if(!o.isMesh)return;for(let p=o;p&&p!==a.g.parent;p=p.parent)if(!p.visible)return;b.union(t.setFromObject(o))});if(b.isEmpty())return;a.pm.position.z=Math.max(a.pz,b.max.z+.1)}
const place0=place;place=function(g,a){place0(g,a);fixPl(a)};
const loader=T.GLTFLoader?new T.GLTFLoader():null;let pend=0;const prog=new Map(),NM=A.filter(a=>a.model).length;
function loadBar(){if(!NM)return;let t=0;prog.forEach(v=>t+=v);const p=Math.min(100,Math.round(t/NM*100));const f=$('loadFill'),n=$('loadPct');if(f)f.style.width=p+'%';const L=$('lw');if(L)L.style.setProperty('--p',p/100);if(n)n.textContent=p+'%'}
/* ---------- automatic layout ----------
   Any entry WITHOUT an "x" is placed for you, so the display stays balanced as relics are added:
   - plinth relics ("back":1, not suspended) are spread across the plinth with equal gaps between them
   - floor relics are spread evenly across the floor, in catalogue order, in a back row and a front row
     (the front row steers clear of the small-relics tray). Give an entry its own "x" (and "z") to place it by hand. */
(()=>{const R=3.1,wd=a=>a.inches?a.inches/5:(a.size||.5);
 const BK=A.filter(a=>a.back&&a.lift===undefined&&a.x===undefined&&!a.tray);
 if(BK.length){const sum=BK.reduce((s,a)=>s+wd(a),0),n=BK.length,Wu=8.2,g=Math.max(.1,(Wu-sum)/(n+1));let x=-Wu/2+g;BK.forEach(a=>{a.x=x+wd(a)/2;x+=wd(a)+g})}
 /* floor relics sit in tiers: the largest on the middle platform (two rows), the smallest on the floor (two rows), biggest at the back and smallest at the front.
    Inside each row they are grouped by "type" (plate, container, other) and then by size. Give an entry its own "x" (and "z") to place it by hand. */
 const FL=A.filter(a=>!a.tray&&!a.back&&a.x===undefined),n=FL.length;
 if(n){const TY={plate:0,container:1},ty=a=>TY[a.type]??2,sz=a=>a.sortSize||a.inches||a.size*5||2;
  const rows=[{z:-.75-DZ,lv:.45},{z:PF+.55,lv:MH},{z:PF+1.5,lv:MH},{z:.7,lv:0},{z:1.65,lv:0}],nr=n<=5?1:5,SP=7.8;
  const srt=FL.slice().sort((p,q)=>sz(q)-sz(p));let k=0;
  const R=[];for(let r=0;r<nr;r++){const cnt=nr===1?n:Math.round(n*(r+1)/nr)-Math.round(n*r/nr);R.push(srt.slice(k,k+cnt).sort((p,q)=>sz(q)-sz(p)));k+=cnt}
  /* rows come in pairs (back, front); the front row of each pair is staggered so every item sits in a gap of the row behind it */
  R.forEach((it,r)=>{const m=it.length,front=nr>1&&r%2===1,bk=front?R[r-1].length:m,pb=SP/bk;
   it.forEach((a,i)=>{a.x=front?(-SP/2+(i+1)*(m>=bk?SP/(m+1):pb)):(-SP/2+(i+.5)*SP/m);a.z=nr===1?.3:rows[r].z;a.tierLv=nr===1?0:rows[r].lv})})}})();
/* numbering follows the display: back to front, left to right (wall, back plinth, middle platform rows, floor rows, tray) */
{const fz=[...new Set(A.filter(a=>!a.tray&&!a.back).map(a=>Math.round((a.z??.5)*100)))].sort((p,q)=>p-q),
 rk=a=>a.tray?99:a.back?(a.lift!==undefined?0:1):2+fz.indexOf(Math.round((a.z??.5)*100));
 A.sort((p,q)=>rk(p)-rk(q)||(p.x??0)-(q.x??0))}
A.forEach((a,i)=>{a.no=i+1;
 if(a.tray){a.x=(TR.indexOf(a)-(TR.length-1)/2)*TSP;a.z=TZ-.08;a.lv=TH+.006;a.pz=TZ+.17;a.ry=a.ry??0}else if(a.back){a.lv=a.lift??.45;a.z=a.zz??(a.lift!==undefined?-1.07-DZ:-.75-DZ);a.pz=-.38-DZ}else{a.lv=a.tierLv||0;a.z=a.z??.5;a.pz=a.z+(a.placeholder==='compact'?.33:.2);a.ry=a.ry??0}
 if(a.st){const p=new T.Mesh(new T.CylinderGeometry(.2,.22,.06,40),stand);p.position.set(a.x,a.lv+.03,a.z);p.castShadow=p.receiveShadow=true;scene.add(p)}
 const g=grp((B[a.placeholder]||B.balls)());if(a.model)g.children[0].visible=false;Object.defineProperty(g.userData,'a',{value:a,enumerable:false});a.g=g;place(g,a);scene.add(g);groups.push(g);plaque(a);loadModel(a)});

function load1(u,ok,_,err){prog.set(u,0);loader.load(u,g=>{prog.set(u,1);loadBar();ok(g)},x=>{if(x.lengthComputable&&x.total){prog.set(u,Math.min(.99,x.loaded/x.total));loadBar()}},e=>{prog.set(u,1);loadBar();err&&err(e)})}
function loadModel(a){if(!a.model||!loader)return;pend++;const done=()=>{if(--pend===0){loadBar();document.documentElement.classList.add('rdy');const l=$('loading'),w=$('lw');if(w)w.classList.add('strike');if(l){setTimeout(()=>{l.style.opacity=0;setTimeout(()=>l.remove(),700)},1100)}}};load1(a.model,gl=>{const m=gl.scene,s=new T.Box3().setFromObject(m).getSize(new T.Vector3());
 m.scale.multiplyScalar(a.native?1:(a.inches?a.inches/5:(a.size||.5))/Math.max(s.x,s.y,s.z));m.position.sub(new T.Box3().setFromObject(m).getCenter(new T.Vector3()));
 m.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;/* scans are photos with light already baked in: tone them down so the museum lights don't double-expose them */const q=o.material;q.color.multiplyScalar(a.exp||.55);q.envMapIntensity=a.env??.35;q.roughness=1}});const pv=grp(m);a.g.remove(a.g.children[0]);a.g.add(pv);place(a.g,a);done()},undefined,e=>{console.warn('Model failed',a.model,e);done()})}

/* ---------- inspection scene ---------- */
const iS=new T.Scene();iS.background=new T.Color(0x0b0907);iS.environment=ENV;
const iC=new T.PerspectiveCamera(40,1,.01,50),iCtl=new T.OrbitControls(iC,R.domElement);
iCtl.enabled=false;iCtl.enableRotate=false;iCtl.enableDamping=true;iCtl.dampingFactor=.08;iCtl.minDistance=.45;iCtl.maxDistance=5;iCtl.screenSpacePanning=true;
iS.add(new T.HemisphereLight(0xffe6c0,0x5a4a3a,.6));
const key=new T.DirectionalLight(0xffd8a0,1.5);key.position.set(1.5,2,1);const fil=new T.DirectionalLight(0xffe2bc,.9);fil.position.set(-2,-1,1);iC.add(key,fil);iS.add(iC); /* lights ride on the camera, so whichever side you turn toward you stays evenly lit */
const rim=new T.DirectionalLight(0xcdb690,.8);rim.position.set(-3,1.5,-2.5);iS.add(rim);
let cur=null,curA=null,mode='main',busy=false;
const fd=$('fade'),pn=$('panel'),ui=[$('title'),$('hint'),$('snd'),$('rnd'),$('tourBtn'),$('tbar'),$('eraBtn')];
const swap=fn=>{busy=true;fd.style.opacity=1;setTimeout(()=>{try{fn()}catch(err){console.error(err)}fd.style.opacity=0;setTimeout(()=>busy=false,320)},330)};
/* close-up only: swap the light model for the full-detail scan once it has downloaded */
function loadHi(a,g){const tag=$('detail');
 const use=pv=>{if(cur&&cur.children[0]===g){g.remove(g.children[0]);g.add(pv.clone(true))}tag.style.opacity=0};
 if(a.hi){use(a.hi);return}tag.style.opacity=1;
 loader.load(a.modelHi,gl=>{const m=gl.scene;m.traverse(o=>{if(o.isMesh){const q=o.material;q.color.multiplyScalar(a.exp||.55);q.envMapIntensity=a.env??.35;q.roughness=1}});
  const s=new T.Box3().setFromObject(m).getSize(new T.Vector3());m.scale.multiplyScalar(a.native?1:(a.inches?a.inches/5:(a.size||.5))/Math.max(s.x,s.y,s.z));
  m.position.sub(new T.Box3().setFromObject(m).getCenter(new T.Vector3()));a.hi=grp(m);use(a.hi)},undefined,e=>{console.warn('Detail model failed',a.modelHi,e);tag.style.opacity=0})}
window.GBRR={open:a=>openA(a),back:null,get busy(){return busy},get mode(){return mode}};

/* ---------- read-aloud: the browser's built-in speech voice (free, nothing uploaded) ---------- */
const TTS='speechSynthesis' in window?speechSynthesis:null;let speaking=0,vcache;
function pickVoice(){const L=TTS.getVoices().filter(v=>/^en[-_](US|GB)/i.test(v.lang)||/^en$/i.test(v.lang));if(!L.length)return null;const pref=[/natural|neural|online/i,/google (us|uk) english/i,/samantha|daniel|serena|karen|ava|allison|aaron|evan|nicky/i,/premium|enhanced/i];for(const r of pref){const v=L.find(v=>r.test(v.name));if(v)return v}return L.find(v=>v.default&&/en/i.test(v.lang))||L[0]}
function stopSpeak(){if(!TTS)return;if(speaking){speaking=0;SND.hold(false)}TTS.cancel();const b=$('pListen');if(b){b.classList.remove('on');b.querySelector('span').textContent='Listen'}}
function speakToggle(a){if(!TTS)return;if(speaking){stopSpeak();return}
 const parts=[a.n+'.',a.sub?a.sub+'.':'',...(Array.isArray(a.d)?a.d:(a.d||'').split('\n'))].filter(Boolean),vo=pickVoice(),id=speaking=Date.now();SND.hold(true);
 const b=$('pListen');b.classList.add('on');b.querySelector('span').textContent='Stop';
 parts.forEach((t,i)=>{const u=new SpeechSynthesisUtterance(t);if(vo){u.voice=vo;u.lang=vo.lang}else u.lang='en-US';u.rate=.94;u.pitch=1;if(i===parts.length-1)u.onend=()=>{if(speaking===id)stopSpeak()};u.onerror=()=>{if(speaking===id&&i===parts.length-1)stopSpeak()};TTS.speak(u)})}
/* read-aloud is switched off for now (browser voices aren't good enough); to re-enable, un-hide #pListen: $('pListen').style.display='' */
function openA(a){if(busy)return;$('eraPanel').classList.remove('on');if(tourOn)setPlay(false);if(tourOn)tourI=Math.max(0,TO.indexOf(a));swap(()=>{tb.classList.remove('on');curA=a;navSet(a);$('spin').style.opacity=a.flat?0:1;
 if(cur)iS.remove(cur);const g=a.g.clone(true);g.position.set(0,0,0);g.rotation.set(a.itilt||0,a.iry||0,0);g.updateMatrixWorld(true);
 const b=new T.Box3().setFromObject(g),c=b.getCenter(new T.Vector3()),s=b.getSize(new T.Vector3()).length();
 g.position.sub(c);cur=a.flat?grp():grp(g);cur.scale.setScalar(1.6/s);iS.add(cur);if(a.modelHi&&loader&&!a.flat)loadHi(a,g);
 const fl=$('flat');fl.textContent='';fl.classList.toggle('on',!!a.flat);fl.classList.toggle('wrap',!!a.flat&&a.flat.some(g=>g.wide));fl.classList.toggle('pairs',!!a.flat&&a.flat.length>=4&&a.flat.length%2==0&&a.flat.every((g,k)=>new RegExp(k%2?'back':'front','i').test(g.tag||'')));setFull(false);pn.classList.toggle('flat',!!a.flat);
 (a.flat||[]).forEach((g,_k,L)=>{const f=document.createElement('figure');if(g.wide)f.className='wide';const i=new Image();i.src=g.src;i.alt=g.cap;i.title=g.cap;i.onclick=()=>lbOpen(g,L);f.appendChild(i);if(g.tag){const t=document.createElement('figcaption');t.textContent=g.tag;f.appendChild(t)}fl.appendChild(f)});
 iC.position.set(0,1.25,2.3);iCtl.target.set(0,0,0);iCtl.update();
 $('pNo').textContent='Cat. No. '+String(a.no).padStart(3,'0');$('pName').textContent=a.n;$('pPer').textContent=a.per||'—';$('pMat').textContent=a.mat||'—';$('pFound').textContent=a.f||'—';$('pCond').textContent=a.cond||'';$('pMfr').textContent=a.mfr||'';$('pMfrT').style.display=$('pMfr').style.display=a.mfr?'':'none';$('pCondT').style.display=$('pCond').style.display=a.cond?'':'none';$('pSub').textContent=a.sub||'';stopSpeak();const pd=$('pDesc');pd.textContent='';(Array.isArray(a.d)?a.d:(a.d||'').split('\n')).forEach(t=>{const e=document.createElement('span');e.textContent=t;pd.appendChild(e)});
 const gl=$('pGal');gl.textContent='';(a.gal||[]).forEach((g,_k,L)=>{const i=new Image();i.src=g.src;i.alt=g.cap;i.title=g.cap;i.onclick=()=>lbOpen(g,L);gl.appendChild(i)});$('pGalT').style.display=a.gal?'block':'none';pn.scrollTop=0;
 const ph=$('pPhotos');ph.textContent='';(a.photos||[]).forEach((g,_k,L)=>{const f=document.createElement('figure');f.className='ph'+(g.full||/found/i.test(g.tag||'')?' nat':'')+(g.full?' full':'')+(g.before?' cmp':'')+(g.wide?' wide':'');const i=new Image();i.src=g.src;i.alt=g.cap;i.title=g.cap;if(!g.before)i.onclick=()=>lbOpen(g,L);f.appendChild(i);if(g.before){const b=new Image();b.src=g.before;b.alt='Before';b.className='bf';f.appendChild(b);const hd=document.createElement('div');hd.className='hd';f.appendChild(hd);[['Before','l'],['After','r']].forEach(([t,c])=>{const e=document.createElement('span');e.className='lb '+c;e.textContent=t;f.appendChild(e)});const setP=p=>{p=Math.max(2,Math.min(98,p));b.style.clipPath='inset(0 '+(100-p)+'% 0 0)';hd.style.left=p+'%'};setP(50);let dr=0;const mv=e=>{const r=f.getBoundingClientRect();setP((e.clientX-r.left)/r.width*100)};f.addEventListener('pointerdown',e=>{dr=1;f.setPointerCapture(e.pointerId);mv(e)});f.addEventListener('pointermove',e=>{if(dr)mv(e)});f.addEventListener('pointerup',()=>dr=0);f.addEventListener('pointercancel',()=>dr=0)}if(g.tag){const t=document.createElement('figcaption');t.textContent=g.tag;f.appendChild(t)}ph.appendChild(f)});ph.style.display=a.photos?'grid':'none';
 const v=$('pVid');if(a.video){v.href=a.video;v.style.display='block'}else v.style.display='none';v.onclick=e=>{const m=(a.video||'').match(/(?:shorts\/|v=|youtu\.be\/|embed\/)([\w-]{11})/);if(!m||e.ctrlKey||e.metaKey)return;e.preventDefault();vidOpen(m[1],/shorts\//.test(a.video))};
 pn.classList.add('on');ui.forEach(e=>e.style.opacity=0);ctl.enabled=false;iCtl.enabled=true;mode='inspect';tip.style.opacity=0})}
function closeA(){if(busy||mode!=='inspect')return;stopSpeak();swap(()=>{curA=null;$('spin').style.opacity=0;$('flat').classList.remove('on');setFull(false);pn.classList.remove('on');ui.forEach(e=>e.style.opacity=1);iCtl.enabled=false;ctl.enabled=true;mode='main';if(trayView){$('title').style.opacity=0;tb.classList.add('on')}const bk=window.GBRR.back;if(bk){window.GBRR.back=null;bk()}if(tourOn)setTimeout(()=>tourFocus(tourI,true),60)})}
/* previous / next relic while inspecting (wraps around) */
let lastR=-1;$('rnd').onclick=()=>{const L=A.filter(efOk);if(mode!=='main'||busy||!L.length)return;let i;do{i=Math.floor(Math.random()*L.length)}while(L.length>1&&L[i]===lastR);lastR=L[i];openA(L[i])};
const navStep=d=>{if(mode!=='inspect'||busy||!curA)return;const L=A.filter(efOk);if(L.length<2)return;openA(L[(L.indexOf(curA)+d+L.length)%L.length])};
function navSet(a){const L=A.filter(efOk),n=L[(L.indexOf(a)+1)%L.length]||a;$('navN').title='Next: '+(n.s||n.n)}
$('navN').onclick=()=>navStep(1);
addEventListener('keydown',e=>{if(mode!=='inspect'||$('lb').classList.contains('on'))return;if(e.key==='ArrowRight'){e.preventDefault();navStep(1)}});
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

$('close').onclick=closeA;addEventListener('keydown',e=>{if(lb.classList.contains('on')&&lbL.length>1&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();lbShow(lbN+(e.key==='ArrowRight'?1:-1));return}if(e.key==='Escape'){if(lb.classList.contains('on'))lb.classList.remove('on');else closeA()}});

/* ---------- picking ---------- */
const ray=new T.Raycaster(),mv=new T.Vector2(),tip=$('tip');let down=null;
const bx=new T.Box3(),v3=new T.Vector3();
function pick(e){const r=R.domElement.getBoundingClientRect();mv.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);cam.updateMatrixWorld();ray.setFromCamera(mv,cam);
 const h=ray.intersectObjects(vg(),true)[0];if(h){let o=h.object;while(o&&!o.userData.a)o=o.parent;if(o)return o.userData.a}
 /* forgiving fallback: nearest artifact centre within 34px, so thin or tiny objects are easy to hit */
 let best=null,bd=34;vg().forEach(g=>{g.updateMatrixWorld(true);bx.setFromObject(g).getCenter(v3).project(cam);const d=Math.hypot((v3.x-mv.x)*r.width/2,(v3.y-mv.y)*r.height/2);if(v3.z<1&&d<bd){bd=d;best=g.userData.a}});return best}
/* window + capture phase so OrbitControls can never swallow the click */
addEventListener('pointerdown',e=>{if(e.target===R.domElement)down=[e.clientX,e.clientY]},true);
function trayHit(e){if(!trayPick.length||!trayPick[0].visible)return false;const r=R.domElement.getBoundingClientRect();mv.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);cam.updateMatrixWorld();ray.setFromCamera(mv,cam);return ray.intersectObjects(trayPick,true).length>0}
let trayView=false,saved=null,tw=false,trayT=null,trayD=1,trayMin=1.6;const tb=$('trayBack');
function trayWatch(){if(trayView&&!tw&&mode==='main'&&trayT&&cam.position.distanceTo(trayT)>trayD*1.4){trayView=false;tb.classList.remove('on');$('title').style.opacity=1;ctl.minDistance=trayMin}}
function tween(p1,t1,minD,done){const p0=cam.position.clone(),t0=ctl.target.clone(),st=performance.now();tw=true;ctl.enabled=false;ctl.minDistance=Math.min(ctl.minDistance,minD);
 (function f(){const k=Math.min(1,(performance.now()-st)/900),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;cam.position.lerpVectors(p0,p1,e);ctl.target.lerpVectors(t0,t1,e);ctl.update();
  if(k<1)requestAnimationFrame(f);else{tw=false;ctl.minDistance=minD;if(mode==='main')ctl.enabled=true;done&&done()}})()}
function enterTray(){if(tw||trayView||busy)return;saved={p:cam.position.clone(),t:ctl.target.clone()};trayMin=ctl.minDistance;trayView=true;tb.classList.add('on');tip.style.opacity=0;$('title').style.opacity=0;
 const d=Math.max(1.3,TW*.8+.3),p1=new T.Vector3(0,1.0,TZ+d),t1=new T.Vector3(0,.08,TZ-.05);trayT=t1;trayD=p1.distanceTo(t1);tween(p1,t1,.5)}
function exitTray(){if(tw||!trayView||!saved)return;trayView=false;tb.classList.remove('on');$('title').style.opacity=1;tween(saved.p,saved.t,1.6)}
tb.onclick=exitTray;
/* ---------- guided tour: steps through the display in catalogue order (back to front, left to right), centring each relic without opening it ---------- */
let tourOn=false,tourI=0,tourMode=0,tourPlay=false,tourTimer=0;const TDWELL=7000;function setPlay(v){tourPlay=!!v;clearTimeout(tourTimer);const b=$('tPlay');if(b){b.textContent=v?'\u275A\u275A Pause':'\u25B6 Auto-play';b.classList.toggle('on',!!v)}if(v&&tourOn)tourTimer=setTimeout(()=>{if(tourOn&&tourPlay&&mode==='main'&&!busy)tourFocus(tourI+1)},TDWELL)}const tbar=$('tbar');
const yrOf=a=>{if(a.yr)return a.yr;const m=(a.per||'').match(/(?<!\d)1[5-9]\d\d(?!\d)/g);if(m)return Math.min(...m.map(Number));return /civil war/i.test(a.per||'')?1861:1900};
const ERA=[...A].sort((p,q)=>yrOf(p)-yrOf(q)||A.indexOf(p)-A.indexOf(q));let TO=A;
function setTM(m){const cur=TO[tourI];tourMode=m;TO=(m?ERA:A).filter(efOk);tourI=Math.max(0,TO.indexOf(cur));$('tOrd').classList.toggle('on',!m);$('tEra').classList.toggle('on',!!m);if(tourOn)tourFocus(tourI,true)}

/* ---------- period filter: show only the relics that fall in one period; the rest disappear until it matches again ---------- */
const EF=[{k:'all',t:'All periods',s:'Everything in the case',n:'All'},{k:'col',t:'Colonial & Early Republic',s:'Before 1800',n:'Colonial',a:0,b:1800},{k:'e19',t:'Early 19th century',s:'1800 to 1850',n:'Early 19th',a:1800,b:1850},{k:'l19',t:'Late 19th century',s:'1850 to 1900',n:'Late 19th',a:1850,b:1900},{k:'e20',t:'Early 20th century',s:'1900 to 1925',n:'Early 20th',a:1900,b:1925},{k:'i20',t:'Interwar & Wartime',s:'1925 to 1945',n:'Interwar',a:1925,b:1945},{k:'m20',t:'Mid to late 20th century',s:'1945 to 2000',n:'Mid\u2013late 20th',a:1945,b:2000}];
let efK='all';
const efOk=a=>{if(efK==='all')return true;const r=EF.find(e=>e.k===efK),y=a.yrs||[yrOf(a),yrOf(a)];return y[0]<r.b&&y[1]>r.a};
const eraBtn=$('eraBtn'),eraP=$('eraPanel');
EF.forEach(e=>{e.c=e.k==='all'?A.length:A.filter(a=>{const y=a.yrs||[yrOf(a),yrOf(a)];return y[0]<e.b&&y[1]>e.a}).length;const b=document.createElement('button');b.type='button';b.dataset.k=e.k;b.innerHTML='<b>'+e.t+'</b><small>'+e.s+'</small><i>'+e.c+'</i>';b.onclick=()=>efSet(e.k);eraP.appendChild(b)});
function efApply(){A.forEach(a=>{const v=efOk(a);if(a.g)a.g.visible=v;if(a.pm)a.pm.visible=v;if(a.cs)a.cs.visible=v});
 const tv=A.some(a=>a.tray&&efOk(a));trayPick.concat(trayX).forEach(o=>o.visible=tv);
 TO=(tourMode?ERA:A).filter(efOk);hovA=null;
 const e=EF.find(e=>e.k===efK);eraBtn.querySelector('span').textContent='Period: '+e.n;eraBtn.classList.toggle('on',efK!=='all');
 [...eraP.children].forEach(b=>b.classList.toggle('on',b.dataset.k===efK))}
function efSet(k){if(tourOn)tourEnd();efK=k;efApply();eraP.classList.remove('on');eraBtn.setAttribute('aria-expanded','false')}
eraBtn.onclick=e=>{e.stopPropagation();if(mode!=='main'||busy)return;const o=!eraP.classList.contains('on');eraP.classList.toggle('on',o);eraBtn.setAttribute('aria-expanded',o)};
addEventListener('pointerdown',e=>{if(eraP.classList.contains('on')&&!eraP.contains(e.target)&&e.target!==eraBtn&&!eraBtn.contains(e.target)){eraP.classList.remove('on');eraBtn.setAttribute('aria-expanded','false')}},true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&eraP.classList.contains('on')){eraP.classList.remove('on');e.stopPropagation()}},true);
efApply();
function relicBox(a){const b=new T.Box3(),t=new T.Box3();a.g.updateMatrixWorld(true);a.g.traverse(o=>{if(!o.isMesh)return;for(let p=o;p&&p!==a.g.parent;p=p.parent)if(!p.visible)return;b.union(t.setFromObject(o))});if(b.isEmpty())b.setFromObject(a.g);return b}
function tourFocus(i,quiet){tourI=(i+TO.length)%TO.length;const a=TO[tourI],bx=relicBox(a),c=bx.getCenter(new T.Vector3()),sz=bx.getSize(new T.Vector3()),w=Math.max(sz.x,sz.y*.8,.25),asp=innerWidth/innerHeight;
 const d=Math.min(asp<1?7:5.2,Math.max(1.5,w/((asp<1?.6:.3)*.689*asp)));
 const t=new T.Vector3(c.x,c.y-Math.min(.16,sz.y*.3)-.04,c.z),p=new T.Vector3(c.x,t.y+.28*d,c.z+d);
 hovA=a;$('tLab').textContent=String(tourI+1).padStart(2,'0')+' / '+String(TO.length).padStart(2,'0')+(tourMode?'  ·  c. '+yrOf(a):'');$('tName').textContent=a.s||a.n;
 $('tSub').textContent=a.sub||'';clearTimeout(tourTimer);if(tourPlay)tourTimer=setTimeout(()=>{if(tourOn&&tourPlay&&mode==='main'&&!busy&&!lb.classList.contains('on'))tourFocus(tourI+1)},TDWELL);
 if(tw)return;tween(p,t,1.0)}
function tourStart(){if(mode!=='main'||busy||tw||trayView)return;tourOn=true;tourHome={p:cam.position.clone(),t:ctl.target.clone()};tbar.classList.add('on');$('tourBtn').classList.add('on');$('tourBtn').querySelector('span').textContent='Exit tour';setPlay(true);tourFocus(0,true)}
let tourHome=null;
function tourEnd(){if(!tourOn)return;tourOn=false;setPlay(false);hovA=null;tbar.classList.remove('on');$('tourBtn').classList.remove('on');$('tourBtn').querySelector('span').textContent='Start tour';if(!tw&&tourHome)tween(new T.Vector3(0,innerWidth<innerHeight?FD*.14:3.0,FD),new T.Vector3(0,.95,0),1.6)}
$('tourBtn').onclick=()=>tourOn?tourEnd():tourStart();$('tNext').onclick=()=>{if(tourOn){setPlay(false);tourFocus(tourI+1)}};$('tPrev').onclick=()=>{if(tourOn){setPlay(false);tourFocus(tourI-1)}};$('tPlay').onclick=()=>{if(tourOn){setPlay(!tourPlay);if(tourPlay)tourFocus(tourI+1)}};$('tMore').onclick=()=>{if(tourOn&&mode==='main'&&!busy){setPlay(false);openA(TO[tourI])}};$('tOrd').onclick=()=>setTM(0);$('tEra').onclick=()=>setTM(1);$('tExit').onclick=tourEnd;
addEventListener('keydown',e=>{if(!tourOn||mode!=='main'||lb.classList.contains('on')||$('vb').classList.contains('on'))return;if(e.key==='ArrowRight'){setPlay(false);tourFocus(tourI+1)}else if(e.key==='ArrowLeft'){setPlay(false);tourFocus(tourI-1)}else if(e.key===' '){e.preventDefault();$('tPlay').onclick()}else if(e.key==='Enter')$('tMore').onclick();else if(e.key==='Escape')tourEnd()});

addEventListener('keydown',e=>{if(e.key==='Escape'&&mode==='main'&&trayView&&!lb.classList.contains('on'))exitTray()});
addEventListener('pointerup',e=>{if(mode!=='main'||!down)return;const d=Math.hypot(e.clientX-down[0],e.clientY-down[1]);down=null;if(d<6&&!tw){const a=pick(e);if(a)openA(a);else if(!trayView&&trayHit(e))enterTray()}},true);
R.domElement.addEventListener('pointerdown',()=>{if(tourPlay)setPlay(false)});
R.domElement.addEventListener('pointerleave',()=>{if(!tourOn)hovA=null});
R.domElement.addEventListener('pointermove',e=>{if(mode!=='main'||e.buttons)return;const a=pick(e),th=!a&&!trayView&&trayHit(e);if(!tourOn)hovA=a||null;R.domElement.style.cursor=(a||th)?'pointer':'grab';
 if(th){tip.textContent='Small relics · click to view up close';tip.style.left=e.clientX+'px';tip.style.top=e.clientY+'px';tip.style.opacity=1}else if(a){tip.textContent=a.s||a.n;tip.style.left=e.clientX+'px';tip.style.top=e.clientY+'px';tip.style.opacity=1}else tip.style.opacity=0});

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
 if(mode==='main')zoomAt(e,cam,ctl,vg(),lo,hi);else if(cur)zoomAt(e,iC,iCtl,[cur],null)},{capture:true,passive:false});

function rs(){const w=innerWidth,h=innerHeight;R.setSize(w,h);cam.aspect=iC.aspect=w/h;cam.updateProjectionMatrix();
 if(w>800)iC.setViewOffset(w,h,w*.16,0,w,h);else iC.setViewOffset(w,h,0,h*.14,w,h);iC.updateProjectionMatrix()}
addEventListener('resize',rs);rs();

/* ---------- ambient sound: a quiet, generative smooth-jazz trio (electric piano, bass, brushes) synthesized in the browser, no audio files; off until the visitor turns it on ---------- */
const SND=(()=>{let ac,master,wet,on=false,iv,flag=1,beat=0,nextT=0,held=0;try{flag=localStorage.getItem('gbrrSound')!=='0'}catch(e){}
 const BPM=68,SPB=60/BPM,mf=n=>440*Math.pow(2,(n-69)/12);
 /* eight bars: chord tones (EP voicing), bass root, scale for the occasional vibes line */
 const BARS=[{c:[53,57,60,64],r:38,s:[62,64,65,67,69,72]},{c:[53,59,64,69],r:43,s:[62,64,67,69,71,74]},{c:[52,55,59,62],r:48,s:[64,67,69,71,72,76]},{c:[55,59,60,64],r:45,s:[64,67,69,72,74,76]},
  {c:[55,58,62,64],r:40,s:[62,64,67,69,70,74]},{c:[55,58,61,64],r:45,s:[61,64,67,69,70,73]},{c:[53,57,60,64],r:38,s:[62,64,65,67,69,72]},{c:[53,59,64,69],r:43,s:[62,64,67,69,71,74]}];
 const noiseBuf=()=>{const b=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b};
 let NB;
 const init=()=>{if(ac)return;ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=0;master.connect(ac.destination);
  const ir=ac.createBuffer(2,ac.sampleRate*2.6,ac.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2.4)}
  const cv=ac.createConvolver();cv.buffer=ir;wet=ac.createGain();wet.gain.value=.55;cv.connect(wet);wet.connect(master);ac._cv=cv;NB=noiseBuf()};
 const send=(g,amt)=>{g.connect(master);const w=ac.createGain();w.gain.value=amt;g.connect(w);w.connect(ac._cv)};
 const ep=(t,n,v,dur)=>{const f=mf(n),o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain(),lp=ac.createBiquadFilter();o.type='sine';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2.0;const g2=ac.createGain();g2.gain.value=.22;lp.type='lowpass';lp.frequency.value=2400;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(v*.35,t+.35);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g);o2.connect(g2);g2.connect(g);g.connect(lp);send(lp,.5);o.start(t);o2.start(t);o.stop(t+dur+.1);o2.stop(t+dur+.1)};
 const bass=(t,n,v)=>{const o=ac.createOscillator(),g=ac.createGain(),lp=ac.createBiquadFilter();o.type='triangle';o.frequency.value=mf(n);lp.type='lowpass';lp.frequency.value=520;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+SPB*.95);o.connect(lp);lp.connect(g);g.connect(master);o.start(t);o.stop(t+SPB);};
 const brush=(t,v,len)=>{const s=ac.createBufferSource();s.buffer=NB;const hp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=5200;const g=ac.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(hp);hp.connect(g);g.connect(master);s.start(t);s.stop(t+len+.05)};
 const vibes=(t,n,v)=>{const f=mf(n),o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+1.8);o.connect(g);send(g,.8);o.start(t);o.stop(t+1.9)};
 /* one bar = 4 beats; swing the off-beat eighths */
 const bar=(t,k)=>{const B=BARS[k%8],N=BARS[(k+1)%8];
  const sw=SPB*.64;
  /* piano comping: chord on 1, a short stab on the "and" of 2, sometimes on 4 */
  B.c.forEach((n,i)=>ep(t+i*.022,n,.034,2.6));
  if(Math.random()<.8)B.c.forEach((n,i)=>ep(t+SPB*1+sw+i*.02,n,.024,.9));
  if(Math.random()<.4)B.c.forEach((n,i)=>ep(t+SPB*3+i*.02,n,.02,.8));
  /* walking bass: root, fifth/third, passing tone, approach to next root */
  const r=B.r+12,nx=N.r+12;bass(t,r,.16);bass(t+SPB,r+(Math.random()<.5?7:4),.12);bass(t+SPB*2,r+(Math.random()<.5?9:12),.12);bass(t+SPB*3,nx+(nx>r?-1:1),.13);
  /* brushes: ride pattern with swing, soft backbeat swish on 2 and 4 */
  for(let b=0;b<4;b++){brush(t+SPB*b,.03,.12);brush(t+SPB*b+sw,.018,.08);if(b%2)brush(t+SPB*b,.045,.28)}
  /* sparse vibes line */
  if(Math.random()<.6){const m=1+Math.floor(Math.random()*3);for(let i=0;i<m;i++)vibes(t+SPB*(1+Math.random()*2.4),B.s[Math.floor(Math.random()*B.s.length)]+12,.028)}};
 const tick=()=>{while(nextT<ac.currentTime+1.2){bar(nextT,beat++);nextT+=SPB*4}};
 const tone=(f0,f1,dur,vol)=>{const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);send(g,.6);o.start(t);o.stop(t+dur+.1)};
const trk=(()=>{try{const a=new Audio('ambient-jazz.mp3');a.loop=true;a.preload='none';a.volume=0;let seeked=0;a.addEventListener('loadedmetadata',()=>{if(!seeked&&isFinite(a.duration)&&a.duration>60){seeked=1;a.currentTime=a.duration*Math.floor(Math.random()*30)/30}});/* start at one of thirty points, one per minute of the 30-minute track, chosen at random each visit */a.addEventListener('error',()=>{const c=a.error&&a.error.code;if(c===1)return;trkBad=1;if(on)synthOn()});return a}catch(e){return null}})();let trkBad=0,fto;
 const fade=(to,cb)=>{clearInterval(fto);fto=setInterval(()=>{const d=to-trk.volume;if(Math.abs(d)<.02){trk.volume=to;clearInterval(fto);cb&&cb()}else trk.volume=Math.max(0,Math.min(1,trk.volume+Math.sign(d)*.02))},60)};
 const synthOn=()=>{if(!iv&&ac){nextT=ac.currentTime+.2;iv=setInterval(tick,250);tick()}};
 const api={
  get on(){return on},
  set(v){on=v;try{localStorage.setItem('gbrrSound',v?'1':'0')}catch(e){}
   if(v){init();ac.resume();master.gain.cancelScheduledValues(ac.currentTime);master.gain.linearRampToValueAtTime(.8,ac.currentTime+1.5);
    if(trk&&!trkBad){trk.play().then(()=>fade(.4)).catch(e=>{const nm=e&&e.name;if(nm==='NotAllowedError')return;if(nm==='AbortError'){setTimeout(()=>{if(on&&!held&&!trkBad)trk.play().then(()=>fade(.4)).catch(()=>{})},400);return}trkBad=1;synthOn()})}else synthOn()}
   else if(ac){master.gain.cancelScheduledValues(ac.currentTime);master.gain.linearRampToValueAtTime(0,ac.currentTime+.9);if(trk){fade(0,()=>{if(!on)trk.pause()})}const x=iv;setTimeout(()=>{if(!on&&iv===x){clearInterval(iv);iv=0}},1200)}
   const b=document.getElementById('snd');if(b){b.classList.toggle('on',v);b.setAttribute('aria-pressed',v);b.querySelector('span').textContent=v?'Music on':'Music off'}},
  hold(v){held=v;if(!on)return;if(v){if(trk)fade(0,()=>{if(held)trk.pause()});if(ac){master.gain.cancelScheduledValues(ac.currentTime);master.gain.linearRampToValueAtTime(0,ac.currentTime+.4)}}else{if(ac){master.gain.cancelScheduledValues(ac.currentTime);master.gain.linearRampToValueAtTime(.8,ac.currentTime+.8)}if(trk&&!trkBad)trk.play().then(()=>fade(.4)).catch(()=>{})}},
  fx(k){if(!on||!ac||held)return;if(ac.state==='suspended')ac.resume();const t=ac.currentTime;
  /* effects go straight to the speakers (not through the music fader) and sit in the mid range so laptop and phone speakers can actually play them */
  const out=ac.createGain();out.gain.value=1.2;out.connect(ac.destination);
  const puff=(f0,f1,len,v,type,q)=>{const s=ac.createBufferSource();s.buffer=NB;const fl=ac.createBiquadFilter();fl.type=type||'lowpass';fl.Q.value=q||.7;fl.frequency.setValueAtTime(f0,t);fl.frequency.exponentialRampToValueAtTime(f1,t+len);const g=ac.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(fl);fl.connect(g);g.connect(out);s.start(t,Math.random()*.5);s.stop(t+len+.05)};
  const knock=(f0,f1,len,v)=>{const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+len);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g);g.connect(out);o.start(t);o.stop(t+len+.05)};
  const ping=(f,len,v)=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t+.01);g.gain.linearRampToValueAtTime(v,t+.014);g.gain.exponentialRampToValueAtTime(.0001,t+.01+len);o.connect(g);g.connect(out);send(g,.5);o.start(t+.01);o.stop(t+len+.1)};
  if(k==='open'){puff(700,2400,.4,.9,'bandpass',.9);knock(320,180,.16,.45);ping(2300,.22,.05)}      /* felt lifted off the tray, a wooden knock, a faint glass ping */
  else if(k==='close'){puff(2000,500,.32,.8,'lowpass');knock(230,120,.2,.45)}                         /* set back down */
  else if(k==='step'){puff(500,1500,.4,.35,'bandpass',.7);ping(1700,.18,.03)}}};
 document.addEventListener('visibilitychange',()=>{if(trk&&on&&!trkBad&&!held){document.hidden?trk.pause():trk.play().catch(()=>{})}if(!ac)return;if(document.hidden)ac.suspend();else if(on){ac.resume();nextT=Math.max(nextT,ac.currentTime+.2)}});
 const b=document.getElementById('snd');if(b){b.onclick=()=>api.set(!on)}
 if(flag){api.set(true);const go=()=>{if(on)api.set(true);['pointerdown','keydown','touchstart'].forEach(t=>removeEventListener(t,go,true))};['pointerdown','keydown','touchstart'].forEach(t=>addEventListener(t,go,true))}
 return api})();
R.setAnimationLoop(()=>{if(mode==='inspect'){iCtl.update();R.render(iS,iC)}else{ctl.update();trayWatch();hlTick();R.render(scene,cam)}});
/* mobile bottom sheet: swipe the label up to read full-screen, down to return to the object */
const mq=matchMedia('(max-width:800px)');
function vidOpen(id,short){SND.hold(true);const b=$('vb'),f=$('vbF');f.className=short?'short':'';f.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0&playsinline=1" title="Discovery video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';b.classList.add('on')}
function vidClose(){SND.hold(false);$('vb').classList.remove('on');$('vbF').innerHTML=''}
$('vbX').onclick=vidClose;$('vb').onclick=e=>{if(e.target.id==='vb')vidClose()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('vb').classList.contains('on')){e.stopImmediatePropagation();vidClose()}},true);
function setFull(v){$('spin').style.visibility=v?'hidden':'';pn.classList.toggle('full',!!v);$('flat').classList.toggle('off',!!v);if(!v)pn.scrollTop=0}
(function(){const g=$('grab');let y0=null,t0=0;
 g.addEventListener('click',()=>{if(mq.matches)setFull(!pn.classList.contains('full'))});
 pn.addEventListener('touchstart',e=>{y0=e.touches[0].clientY;t0=pn.scrollTop},{passive:true});
 pn.addEventListener('touchend',e=>{if(y0===null||!mq.matches)return;const dy=e.changedTouches[0].clientY-y0;y0=null;const full=pn.classList.contains('full');
  if(!full&&dy<-30)setFull(true);else if(full&&dy>50&&t0<=0&&pn.scrollTop<=0)setFull(false)},{passive:true});
})();

})();
