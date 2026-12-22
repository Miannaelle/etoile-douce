// ev05.js : moment spécial du fond
export function creer(h){
const T=h.THREE,scene=h.scene,camera=h.camera,rad=Math.PI/180,tel=h.tel,st=h.store;
const mix=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>Math.min(b,Math.max(a,v)),sm=(a,b,v)=>{const t=cl((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const now=()=>performance.now()/1000,rnd=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const $=s=>document.querySelector(s),el=(tag,cls,html)=>{const d=document.createElement(tag);if(cls)d.className=cls;if(html!=null)d.innerHTML=html;return d};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const J=h.jour,annee=J.y,age=annee-2005,leJour=J.m===1&&J.d===5,PREM=2027;
const doux=()=>h.doux();

/* ---------- styles ---------- */
const css=el('style');css.textContent=`
body.m5 .ui{opacity:0!important;pointer-events:none!important;transition:opacity 1.6s}
.m5x{position:fixed;z-index:7;color:#f6f0fa;font:300 17px Jost,system-ui,sans-serif;transition:opacity 1.2s}
.m5b{font:400 17px Jost,system-ui,sans-serif;color:#f6f0fa;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:9px 17px;cursor:pointer;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.m5b.or{background:#f1d9b5;color:#2a2140;border-color:#f1d9b5}
.m5b.encre{background:rgba(60,45,35,.08);color:#3a2e28;border-color:rgba(60,45,35,.35);-webkit-backdrop-filter:none;backdrop-filter:none}
.m5b.encre.or{background:#3a2e28;color:#f3ead8;border-color:#3a2e28}
#m5son{left:50%;bottom:12vh;transform:translateX(-50%);text-align:center;background:rgba(28,22,60,.55);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.2);border-radius:22px;padding:16px 20px;width:max-content;max-width:90vw}
#m5son p{margin:0 0 12px;font:italic 23px/1.3 'Cormorant Garamond',serif}
#m5son div{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
#m5passer{right:16px;bottom:16px;opacity:.8}
#m5nom{left:0;top:0;text-align:center;pointer-events:none;white-space:nowrap;opacity:0}
#m5nom .t{font:300 14px Jost,system-ui,sans-serif;letter-spacing:.24em;text-transform:uppercase;opacity:.85;margin-bottom:12px}
#m5nom .n{font:300 clamp(36px,8vw,58px)/1 'Cormorant Garamond',serif;letter-spacing:.32em;padding-left:.32em;color:#fff8ec;text-shadow:0 0 18px rgba(255,236,200,.75),0 0 2px rgba(255,255,255,.9)}
#m5nom .m{font:400 clamp(23px,4.6vw,32px)/1.4 'Segoe Script','Snell Roundhand','Apple Chancery','Brush Script MT',cursive;color:#fbeedd;text-shadow:0 0 12px rgba(255,226,190,.7);margin-top:8px}
.m5indice{left:50%;transform:translateX(-50%);bottom:15vh;font:italic 24px/1.3 'Cormorant Garamond',serif;text-shadow:0 1px 12px rgba(0,0,0,.6);pointer-events:none;opacity:0;text-align:center;width:max-content;max-width:88vw}
.m5voeu{transform:translate(-50%,-115%);background:rgba(28,22,60,.62);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.25);border-radius:18px;padding:12px 16px;width:max-content;max-width:min(320px,86vw);text-align:center;opacity:0}
.m5voeu p{font:italic 23px/1.25 'Cormorant Garamond',serif;margin:0 0 10px}
#m5lettre{inset:0;display:flex;align-items:flex-start;justify-content:center;background:rgba(10,8,30,.35);opacity:0;overflow:auto;padding:5vh 4vw 8vh;transition:opacity 1.4s}
#m5lettre.on{opacity:1}
.m5papier{position:relative;width:min(560px,92vw);margin:auto;color:#3a2e28;border-radius:5px;padding:34px 28px 28px;box-shadow:0 18px 60px rgba(0,0,0,.45);background-size:cover;overflow:hidden;transition:transform 2.2s cubic-bezier(.5,0,.7,.4),opacity 2.2s}
.m5papier .om,.m5papier .re{position:absolute;inset:0;pointer-events:none}.m5papier .om{mix-blend-mode:multiply}.m5papier .re{mix-blend-mode:screen}
.m5papier .in{position:relative}
.m5papier .lab{font:500 14px Jost,system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#7a6650;margin:0 0 12px}
.m5papier .txt{white-space:pre-wrap;font:400 22px/1.5 'Cormorant Garamond',serif}
.m5papier .pt{font:400 17px/1.5 Jost,system-ui,sans-serif}
.m5papier .act{display:flex;gap:10px;flex-wrap:wrap;margin-top:20px}
.m5papier textarea{width:100%;min-height:140px;margin-top:10px;font:400 21px/1.45 'Cormorant Garamond',serif;color:#3a2e28;background:rgba(255,255,255,.35);border:1px solid rgba(60,45,35,.3);border-radius:8px;padding:10px 12px;resize:vertical}
.m5papier label{display:flex;gap:12px;align-items:center;font:400 18px/1.4 Jost,system-ui,sans-serif;padding:8px 0}
.m5papier input[type=checkbox]{width:22px;height:22px;accent-color:#7a6650;flex:none}
.m5mot{border-top:1px solid rgba(60,45,35,.18);padding:14px 0 6px}.m5mot:first-of-type{border-top:0}
.m5mot b{display:block;font:500 13px Jost,system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#7a6650;margin-bottom:4px}
.m5mot p{margin:0;font:italic 22px/1.4 'Cormorant Garamond',serif}
#m5fermer{position:fixed;top:14px;right:14px;z-index:8}
.m5env{display:block;width:min(300px,78vw);margin:6px auto 4px;cursor:pointer}
.m5env .sg,.m5env .sd{transition:transform 1.2s cubic-bezier(.3,.7,.3,1),opacity 1.2s;transform-box:fill-box;transform-origin:center}
.m5env.casse .sg{transform:translate(-14px,24px) rotate(-30deg);opacity:0}.m5env.casse .sd{transform:translate(14px,28px) rotate(26deg);opacity:0}
.m5env .rabat{transition:transform 1s .55s;transform-box:view-box;transform-origin:110px 22px}.m5env.casse .rabat{transform:scaleY(-1)}
.m5doux .m5env *{transition:opacity 1.2s!important;transform:none!important}
.m5papier.scelle .cire{transform:scale(1);opacity:1}
.m5papier .cire{position:absolute;right:22px;bottom:18px;width:64px;transform:scale(2.2);opacity:0;transition:transform .6s cubic-bezier(.2,1.4,.4,1),opacity .4s}
.m5papier.envol{transform:translateY(-75vh) scale(.05);opacity:0}
.m5doux .m5papier.envol{transform:none}
.m5ap{animation:m5ap 1.2s both}@keyframes m5ap{from{opacity:0}to{opacity:1}}
`;document.head.append(css);

/* ---------- le ciel : « L'Étoile douce » ---------- */
const cAz=tel?0:-9,cEl=tel?18:15,R=tel?6.2:7.8,DC=700,DM=900;
const dirDe=(az,e)=>{az*=rad;e*=rad;return new T.Vector3(Math.sin(az)*Math.cos(e),Math.sin(e),-Math.cos(az)*Math.cos(e))};
const N=Math.max(6,age),som=[];for(let k=0;k<10;k++){const a=(90+k*36)*rad,r=k%2?R*.48:R;som.push([Math.cos(a)*r,Math.sin(a)*r])}
const uv=[];{const nC=N-2;let Lt=0;const lg=k=>{const p=som[k%10],q=som[(k+1)%10];return Math.hypot(q[0]-p[0],q[1]-p[1])};for(let k=0;k<10;k++)Lt+=lg(k);
 for(let i=0;i<nC;i++){let rem=i*Lt/nC,j=0;for(;;){const l=lg(j);if(rem<=l+1e-9){const p=som[j%10],q=som[(j+1)%10],t=rem/l;uv.push([mix(p[0],q[0],t),mix(p[1],q[1],t)]);break}rem-=l;j++}}}
uv.push([R*.92,R*.98],[R*1.2,R*.7]); // deux petites compagnes
const nC=N-2,DIRS=uv.map(([u,v])=>dirDe(cAz+u/Math.cos(cEl*rad),cEl+v)),CENTRE=dirDe(cAz,cEl);
const DIRCAP=dirDe(cAz+R*1.75/Math.cos(cEl*rad),cEl+R*1.25);
const PAL=[0xcdb6e8,0xf6c9a8,0xf0b9c8,0xb9d4f0,0xecd08c,0xbfe3cf,0xf3e6cf,0xb7b3e6,0xf2b29b,0xc8d6a8,0xe9c4e6];
const ciel=new T.Group();ciel.renderOrder=11;scene.add(ciel);
const pmat=new T.ShaderMaterial({uniforms:{uPix:{value:h.renderer.getPixelRatio()}},transparent:true,depthWrite:false,
 vertexShader:`attribute vec3 aC;attribute float aS,aA;varying vec3 vC;varying float vA;uniform float uPix;void main(){vC=aC;vA=aA;vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=aS*uPix;}`,
 fragmentShader:`varying vec3 vC;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float r=length(d)*2.;if(r>1.)discard;float c=exp(-r*r*38.);float a=exp(-r*r*5.)*.55+c;gl_FragColor=vec4(mix(vC,vec3(1.),c),min(a,1.)*vA);}`});
function nuage(cap){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(cap*3),3));g.setAttribute('aC',new T.BufferAttribute(new Float32Array(cap*3),3));g.setAttribute('aS',new T.BufferAttribute(new Float32Array(cap),1));g.setAttribute('aA',new T.BufferAttribute(new Float32Array(cap),1));const p=new T.Points(g,pmat);p.frustumCulled=false;p.renderOrder=11;ciel.add(p);return p}
const pts=nuage(N+1),mets=nuage(1600);
{const P=pts.geometry.attributes.position.array,C=pts.geometry.attributes.aC.array,c=new T.Color();
 DIRS.forEach((d,i)=>{P.set([d.x*DC,d.y*DC,d.z*DC],i*3);c.set(PAL[i%PAL.length]).lerp(new T.Color(1,.97,.9),.55);C.set([c.r,c.g,c.b],i*3)});
 P.set([DIRCAP.x*DC,DIRCAP.y*DC,DIRCAP.z*DC],N*3);C.set([1,.9,.72],N*3)}
const lg=new T.BufferGeometry(),LP=[],LC=[];
for(let i=0;i<nC;i++){const a=DIRS[i],b=DIRS[(i+1)%nC];LP.push(a.x*DC,a.y*DC,a.z*DC,b.x*DC,b.y*DC,b.z*DC);LC.push(1,.95,.86,0,1,.95,.86,0)}
lg.setAttribute('position',new T.Float32BufferAttribute(LP,3));lg.setAttribute('color',new T.Float32BufferAttribute(LC,4));
const lignes=new T.LineSegments(lg,new T.LineBasicMaterial({vertexColors:true,transparent:true,depthWrite:false}));lignes.frustumCulled=false;ciel.add(lignes);

/* ---------- les étoiles en papier plié ---------- */
const geoE=(()=>{const s=new T.Shape();for(let k=0;k<10;k++){const a=Math.PI/2+k*Math.PI/5,r=k%2?.25:.5,x=Math.cos(a)*r,y=Math.sin(a)*r;k?s.lineTo(x,y):s.moveTo(x,y)}s.closePath();
 const g=new T.ExtrudeGeometry(s,{depth:.06,bevelEnabled:true,bevelThickness:.15,bevelSize:.08,bevelSegments:2,steps:1});g.center();return g})();
const papiers=DIRS.map((d,i)=>{const m=new T.Mesh(geoE,new T.MeshStandardMaterial({color:PAL[i%PAL.length],roughness:.88,flatShading:true,transparent:true,emissive:PAL[i%PAL.length],emissiveIntensity:.1}));
 m.visible=false;m.renderOrder=9;scene.add(m);m.userData.S=new T.Vector3(tel?mix(-12,8,rnd(i,1)):mix(-36,14,rnd(i,1)),-.6,mix(-70,-160,rnd(i,2)));return m});

/* ---------- la fleur de gardénia ---------- */
const fleur=new T.Group();fleur.visible=false;
const petales=[];{const g=new T.PlaneGeometry(1,1.45,6,10).translate(0,.72,0),P=g.attributes.position,col=[];
 for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i);P.setZ(i,-x*x*.55+y*y*.09);const w=Math.max(0,1-x*x*2.2);P.setX(i,x*(.55+.45*Math.sin(Math.min(y/1.45,1)*Math.PI*.92))*(.3+.7*w+.3));const t=y/1.45;col.push(mix(.93,1,t),mix(.9,.99,t),mix(.8,.95,t))}
 g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();
 const mp=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.5,side:T.DoubleSide,transparent:true,emissive:0xfff3dc,emissiveIntensity:.05});
 [[6,0,1,1.32],[6,30,.78,.95],[5,12,.5,.5]].forEach(([n,dec,sc,ouv],w)=>{for(let k=0;k<n;k++){const piv=new T.Group();piv.rotation.y=(dec+k*360/n)*rad;const m=new T.Mesh(g,mp);m.scale.setScalar(sc);piv.add(m);fleur.add(piv);petales.push({m,w,ouv})}});
 fleur.userData.mat=mp;
 const fe=new T.Shape();fe.moveTo(0,0);fe.quadraticCurveTo(.5,.9,0,2);fe.quadraticCurveTo(-.5,.9,0,0);
 const mf=new T.MeshStandardMaterial({color:0x2f5a33,roughness:.32,side:T.DoubleSide,transparent:true});
 [[-40,.95],[150,.85]].forEach(([a,s])=>{const piv=new T.Group();piv.rotation.y=a*rad;const m=new T.Mesh(new T.ShapeGeometry(fe),mf);m.rotation.x=-1.25;m.position.y=.05;m.scale.setScalar(s);piv.add(m);fleur.add(piv)});
 fleur.userData.mf=mf}
function placerFleur(){const a=h.arbre,p=h.sommet();if(!p)return;if(fleur.parent!==a)a.add(fleur);const S=a.scale.x||1;fleur.position.copy(p).add(new T.Vector3(0,.25/S,.35/S));fleur.scale.setScalar((tel?1.25:1.05)/S);
 fleur.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(0,1,.85).normalize())}
function ouvrirFleur(f){fleur.visible=f>0;const dx=doux();petales.forEach(p=>{const fw=dx?1:sm(p.w*.14,.72+p.w*.14,f);p.m.rotation.x=mix(.12,p.ouv,fw)});fleur.userData.mat.opacity=dx?f:1;fleur.userData.mf.opacity=dx?f:1;
 fleur.userData.mat.emissiveIntensity=.05+h.nuit()*.22}

/* ---------- la bouteille ---------- */
const bouteille=new T.Group();bouteille.visible=false;scene.add(bouteille);
{const pr=[[0,0],[.3,0],[.35,.06],[.36,1.3],[.3,1.56],[.14,1.76],[.115,2.08],[.135,2.15],[0,2.16]].map(([x,y])=>new T.Vector2(x,y));
 const verre=new T.Mesh(new T.LatheGeometry(pr,28),new T.MeshPhysicalMaterial({color:0xcfe6dc,roughness:.06,metalness:0,transparent:true,opacity:.38,clearcoat:1,side:T.DoubleSide,depthWrite:false}));verre.renderOrder=6;
 const rouleau=new T.Mesh(new T.CylinderGeometry(.2,.2,1.05,18),new T.MeshStandardMaterial({color:0xefe4cf,roughness:.9}));rouleau.position.y=.72;
 const lien=new T.Mesh(new T.TorusGeometry(.205,.025,6,24),new T.MeshStandardMaterial({color:0xc9a86a,roughness:.5,metalness:.3}));lien.rotation.x=Math.PI/2;lien.position.y=.72;
 const bouchon=new T.Mesh(new T.CylinderGeometry(.12,.1,.3,14),new T.MeshStandardMaterial({color:0x8b6b4a,roughness:.95}));bouchon.position.y=2.2;
 const corps=new T.Group();corps.add(rouleau,lien,bouchon,verre);corps.position.y=-1.08;corps.rotation.set(0,0,0);
 const pivot=new T.Group();pivot.add(corps);pivot.rotation.z=Math.PI/2-.22;bouteille.add(pivot);bouteille.scale.setScalar(1.45);
 const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,240,210,.9)');g.addColorStop(.35,'rgba(255,225,180,.35)');g.addColorStop(1,'rgba(255,220,170,0)');x.fillStyle=g;x.fillRect(0,0,128,128);
 const halo=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0}));halo.scale.setScalar(5.5);bouteille.add(halo);bouteille.userData.halo=halo}
const BX0=tel?-30:-60,BZ0=-330,BX=tel?-1.5:-9,BZ=-26;

/* ---------- le son (fait ici, rien à télécharger) ---------- */
let audio=null;
function son(){try{const A=new(window.AudioContext||window.webkitAudioContext)(),out=A.createGain(),t0=A.currentTime;out.gain.setValueAtTime(0,t0);out.gain.linearRampToValueAtTime(.85,t0+5);out.connect(A.destination);
 const bruit=(rouge)=>{const n=A.sampleRate*6,b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;if(rouge){l=(l+.02*w)/1.02;d[i]=l*3.5}else d[i]=w*.5}const s=A.createBufferSource();s.buffer=b;s.loop=true;return s};
 const lfo=(f,amp,cible)=>{const o=A.createOscillator(),g=A.createGain();o.frequency.value=f;g.gain.value=amp;o.connect(g).connect(cible);o.start()};
 // les vagues
 {const s=bruit(true),f=A.createBiquadFilter(),g=A.createGain();f.type='lowpass';f.frequency.value=480;g.gain.value=.32;lfo(.09,.22,g.gain);lfo(.13,160,f.frequency);s.connect(f).connect(g).connect(out);s.start()}
 // la brise
 {const s=bruit(false),f=A.createBiquadFilter(),g=A.createGain();f.type='bandpass';f.frequency.value=900;f.Q.value=.6;g.gain.value=.035;lfo(.05,.025,g.gain);lfo(.07,300,f.frequency);s.connect(f).connect(g).connect(out);s.start()}
 // une musique douce, composée ici
 const rev=A.createConvolver(),ir=A.createBuffer(2,A.sampleRate*3.5,A.sampleRate);for(let c=0;c<2;c++){const x=ir.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,2.6)}rev.buffer=ir;
 const wet=A.createGain();wet.gain.value=.55;rev.connect(wet).connect(out);const mus=A.createGain();mus.gain.value=.15;const lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1800;mus.connect(lp);lp.connect(out);lp.connect(rev);
 const hz=m=>440*Math.pow(2,(m-69)/12),ACC=[[53,60,64,69],[57,60,64,67],[50,57,62,65],[46,53,57,62]],CL=[72,74,76,79,81,84,86];
 let k=0,tNext=A.currentTime+.5,tCl=A.currentTime+3;
 const nappe=(m,t,dur)=>{[0,4].forEach(dt=>{const o=A.createOscillator(),g=A.createGain();o.type=dt?'triangle':'sine';o.frequency.value=hz(m);o.detune.value=dt;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(dt?.05:.11,t+2.8);g.gain.setValueAtTime(dt?.05:.11,t+dur-3);g.gain.linearRampToValueAtTime(0,t+dur+1.5);o.connect(g).connect(mus);o.start(t);o.stop(t+dur+2)})};
 const cloche=(m,t)=>{const o=A.createOscillator(),g=A.createGain();o.frequency.value=hz(m);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.02);g.gain.exponentialRampToValueAtTime(.0008,t+3.2);o.connect(g).connect(mus);o.start(t);o.stop(t+3.4)};
 const iv=setInterval(()=>{const t=A.currentTime;while(tNext<t+1.5){ACC[k%4].forEach(m=>nappe(m,tNext,8));k++;tNext+=8}while(tCl<t+1.5){cloche(CL[Math.floor(Math.random()*CL.length)],tCl);tCl+=1.6+Math.random()*1.8}},400);
 return{stop(){const t=A.currentTime;out.gain.cancelScheduledValues(t);out.gain.setValueAtTime(out.gain.value,t);out.gain.linearRampToValueAtTime(0,t+3.5);setTimeout(()=>{clearInterval(iv);A.close()},4000)}}}catch(e){return null}}

/* ---------- petits morceaux d'interface ---------- */
let indT=0;const ind=el('div','m5x m5indice');document.body.append(ind);
function indice(txt,d=5000){ind.textContent=txt;ind.style.opacity=1;clearTimeout(indT);indT=setTimeout(()=>ind.style.opacity=0,d)}
const nom=el('div','m5x',`<div class="t">L'Étoile douce</div><div class="n">Orianne</div><div class="m">Miannaelle</div>`);nom.id='m5nom';document.body.append(nom);
const ecran=v=>{const p=v.clone().project(camera);return{x:(p.x+1)/2*innerWidth,y:(1-p.y)/2*innerHeight,ok:p.z<1}};
const enMonde=(d,D)=>d.clone().multiplyScalar(D).add(camera.position);

/* ---------- l'état ---------- */
let T0=-1e9,lance=false,indPluie=false,enCours=false,rejeu=false,passeA=0,restaurer=null,prochaine=0,indBout=0,dejaFleur=false,ouverte=false,boutPasser=null,capCiel=false;
const ycap=(J.m===1&&J.d<5)?annee-1:annee;capCiel=!!st.get('cap'+ycap);
const meteores=[];
const VOEUX=['Que tes mots trouvent leurs lecteurs','Que ton chez-toi t\'attende bientôt','Que ton corps se sente léger','Que l\'amour te fasse du bien','Que tes nuits soient douces','Que tu sois fière de toi, souvent','Que tes histoires prennent leur envol','Que tu ries fort, et souvent','Que les gens qui t\'aiment soient tout près','Que la mer te prête un peu de son calme','Que cette année te ressemble'];
let iv=Math.floor(Math.random()*VOEUX.length);
const E={ETOILE:1.05,VOL:5.2,LIGNES:27.6,NOM:30.5,PLUIE:37,FIN_PLUIE:58,FLEUR:58,BOUT:70,ARRIVE:86};
const e=()=>now()-T0;
const visible=()=>leJour||rejeu;

function demarrer(r){rejeu=!!r;if(rejeu)restaurer=h.forcerMer();enCours=true;h.cartes(false);document.body.classList.toggle('m5doux',doux());
 const q=el('div','m5x',`<p>Aujourd'hui est un jour à part.<br>Avec le son ?</p><div><button class="m5b or" data-s="1">Avec le son</button><button class="m5b" data-s="0">Sans le son</button></div>`);q.id='m5son';q.style.opacity=0;document.body.append(q);requestAnimationFrame(()=>q.style.opacity=1);
 let parti=false;const go=s=>{if(parti)return;parti=true;q.style.opacity=0;setTimeout(()=>q.remove(),1300);if(s)audio=son();T0=now();lance=true;indPluie=false;prochaine=E.PLUIE;dejaFleur=false;passeA=0;
  boutPasser=el('button','m5b m5x','Passer');boutPasser.id='m5passer';boutPasser.onclick=passer;document.body.append(boutPasser)};
 q.querySelectorAll('button').forEach(b=>b.onclick=()=>go(b.dataset.s==='1'));setTimeout(()=>go(false),15000)}
function passer(){if(e()<E.ARRIVE){T0=now()-E.ARRIVE;passeA=now();meteores.length=0}else finir()}
function finir(){enCours=false;lance=false;h.cartes(true);if(audio){audio.stop();audio=null}if(boutPasser){boutPasser.remove();boutPasser=null}ind.style.opacity=0;
 if(rejeu){rejeu=false;if(restaurer)restaurer();restaurer=null}}

/* ---------- chaque image ---------- */
const v=new T.Vector3(),c3=new T.Color();
function maj(){
 const t=now(),E0=e(),dx=doux(),n=h.nuit();ciel.position.copy(camera.position);
 const scene_=enCours&&lance,vis=visible();
 // les étoiles de la constellation
 const A=pts.geometry.attributes.aA.array,S=pts.geometry.attributes.aS.array,base=tel?7.5:9.5;
 const fond=vis?1:.55*sm(.25,.7,n);
 for(let i=0;i<N;i++){let a=fond;const tl=i*E.ETOILE,u=(E0-tl)/E.VOL,m=papiers[i];m.visible=false;
  if(scene_&&E0<E.ARRIVE+1){if(dx)a=sm(tl,tl+1.4,E0);else if(u<=0)a=0;else if(u<1){a=sm(.8,1,u);m.visible=true;const Tt=enMonde(DIRS[i],DC),S0=m.userData.S,eu=u*u*(3-2*u);
    v.copy(S0).lerp(Tt,Math.pow(eu,1.35));v.x+=Math.sin(u*Math.PI*2+i)*(1-u)*6;v.y+=Math.sin(u*Math.PI)*22*(1-u);m.position.copy(v);
    m.scale.setScalar(v.distanceTo(camera.position)*(tel?.034:.027));m.rotation.set(Math.sin(t*.6+i)*.5,t*1.3+i,Math.sin(t*.8+i*2)*.35);m.material.opacity=1-sm(.82,1,u);m.material.emissiveIntensity=.08+n*.5}}
  A[i]=a*(.82+.18*Math.sin(t*1.6+i*2.3));S[i]=(i>=nC?base*.7:base)*(vis?1:.8)}
 A[N]=capCiel?(vis?1:fond)*(.7+.3*Math.sin(t*1.1)):0;S[N]=base*.85;
 pts.geometry.attributes.aA.needsUpdate=pts.geometry.attributes.aS.needsUpdate=true;
 // les traits
 const LCa=lignes.geometry.attributes.color.array,lmax=vis?.42:.2*fond;
 for(let k=0;k<nC;k++){const a=(scene_&&E0<E.ARRIVE+1?sm(E.LIGNES+k*.18,E.LIGNES+k*.18+.9,E0):1)*lmax;LCa[k*8+3]=LCa[k*8+7]=a}lignes.geometry.attributes.color.needsUpdate=true;
 // son nom
 let an=0;if(scene_){an=passeA?sm(0,1.5,t-passeA)*(1-sm(7,9,t-passeA)):sm(E.NOM,E.NOM+3,E0)*(1-sm(60,63,E0))}
 nom.style.opacity=an;if(an>0){const p=ecran(enMonde(dirDe(cAz,cEl-R*1.12),DC));nom.style.transform=`translate(${p.x}px,${p.y}px) translateX(-50%)`;nom.querySelector('.m').style.opacity=passeA?1:sm(E.NOM+2.5,E.NOM+5.5,E0)}
 // la pluie d'étoiles filantes
 if(scene_&&!passeA&&E0>E.PLUIE&&E0<E.FIN_PLUIE&&E0>prochaine){prochaine=E0+(dx?mix(1.4,2.2,Math.random()):mix(.4,.85,Math.random()));
  const az=mix(-40,32,Math.random())+cAz*.4,ev=mix(19,38,Math.random()),s=Math.random()<.5?-1:1;meteores.push({a:dirDe(az,ev),b:dirDe(az+s*mix(7,14,Math.random()),ev-mix(5,10,Math.random())),t0:t,du:dx?2.4:mix(.9,1.5,Math.random())})}
 if(scene_&&!passeA&&!indPluie&&E0>E.PLUIE+1.5){indPluie=true;indice('Touche une étoile filante pour recevoir un vœu',6000)}
 {const P=mets.geometry.attributes.position.array,C=mets.geometry.attributes.aC.array,Sz=mets.geometry.attributes.aS.array,Al=mets.geometry.attributes.aA.array;let k=0;
  for(let i=meteores.length-1;i>=0;i--){const m=meteores[i],u=(t-m.t0)/m.du;if(u>1.25){meteores.splice(i,1);continue}
   for(let j=0;j<36&&k<1600;j++){const p=u-j*.012;if(p<0)break;v.copy(m.a).lerp(m.b,p).normalize().multiplyScalar(DM);P[k*3]=v.x;P[k*3+1]=v.y;P[k*3+2]=v.z;C[k*3]=1;C[k*3+1]=.95;C[k*3+2]=.86;
    Sz[k]=((tel?4.5:6)*(1-j/40)+1)*(m.vu?1.6:1);Al[k]=(1-j/36)*(1-sm(.85,1.2,u))*sm(0,.06,u)*(dx?.8:1.1);k++}}
  mets.geometry.setDrawRange(0,k);['position','aC','aS','aA'].forEach(a=>mets.geometry.attributes[a].needsUpdate=true)}
 // la fleur
 {if(!fleur.parent)placerFleur();let f=1;if(scene_&&E0<E.BOUT)f=passeA?1:(dx?sm(E.FLEUR,E.FLEUR+4,E0):sm(E.FLEUR,E.FLEUR+11,E0));ouvrirFleur(f);
  if(scene_&&!dejaFleur&&E0>E.FLEUR+8&&!passeA){dejaFleur=true;const p=ecran(fleur.getWorldPosition(new T.Vector3()));h.etiquette('La première fleur de ton année',p.x,p.y-30,5500)}
  }
 // la bouteille
 if(vis){const u=scene_?(dx?1:sm(E.BOUT,E.ARRIVE,E0)):1,ap=scene_?(dx?sm(E.BOUT,E.BOUT+3,E0):sm(E.BOUT,E.BOUT+1.5,E0)):1;bouteille.visible=ap>0;
  bouteille.position.set(mix(BX0,BX,u)+Math.sin(t*.4)*.3,.12+Math.sin(t*1.25)*.14,mix(BZ0,BZ,u));bouteille.rotation.set(Math.sin(t*.9)*.12,.5+Math.sin(t*.3)*.15,Math.sin(t*1.1)*.08);
  bouteille.children[0].children[0].children.forEach(o=>{if(o.material){o.material.transparent=true;o.material.opacity=(o.material.userData.o??(o.material.userData.o=o.material.opacity))*ap}});
  const arr=!scene_||E0>=E.ARRIVE;bouteille.userData.halo.material.opacity=arr?(.22+.16*Math.sin(t*2))*(n>.5?1:.7):0;
  if(scene_&&E0>=E.ARRIVE){if(boutPasser&&boutPasser.textContent==='Passer'){boutPasser.textContent='Revenir à mon planner';st.set('vu'+annee,1)}
   if(!ouverte&&t>indBout){indBout=t+25;indice('Une bouteille est arrivée jusqu\'à toi. Touche-la.',6500)}}}
 else bouteille.visible=false}

/* ---------- toucher ---------- */
function toucher(x,y,dist,ray){
 if($('#m5son'))return true;
 const scene_=enCours&&lance,E0=e();
 if(dist>12)return scene_&&E0<E.ARRIVE;
 // la bouteille
 if(bouteille.visible&&(!scene_||E0>=E.ARRIVE-3)){const p=ecran(bouteille.position);if(p.ok&&Math.hypot(p.x-x,p.y-y)<(tel?70:85)){ouvrirLettre();return true}}
 // une étoile filante
 if(meteores.length){let best=null,bd=1e9;for(const m of meteores){const u=(now()-m.t0)/m.du;for(const p of[u,u-.15,u-.3]){if(p<0||p>1)continue;const s=ecran(enMonde(v.copy(m.a).lerp(m.b,p).normalize(),DM));const d=Math.hypot(s.x-x,s.y-y);if(d<bd){bd=d;best=m}}}
  if(best&&bd<(tel?150:170)){best.vu=true;voeu(x,y);return true}}
 // la constellation
 const d=ray.direction.clone().normalize();if(d.dot(CENTRE)>Math.cos(R*1.5*rad)&&(visible()||h.nuit()>.35)){h.etiquette(`L'Étoile douce  ·  née le 5 janvier ${PREM}`,x,y,5000);return true}
 if(capCiel&&d.dot(DIRCAP)>Math.cos(2.5*rad)&&(visible()||h.nuit()>.35)){h.etiquette(`Ton message pour tes ${ycap-2005+1} ans. Il s'ouvrira le 5 janvier ${ycap+1}.`,x,y,5000);return true}
 return scene_&&E0<E.ARRIVE}
function voeu(x,y){const txt=VOEUX[iv++%VOEUX.length],b=el('div','m5x m5voeu',`<p>${esc(txt)}</p><button class="m5b">Garder dans mon vision board</button>`);
 b.style.left=cl(x,170,innerWidth-170)+'px';b.style.top=cl(y,200,innerHeight-40)+'px';document.body.append(b);requestAnimationFrame(()=>b.style.opacity=1);
 let fin=setTimeout(()=>{b.style.opacity=0;setTimeout(()=>b.remove(),1300)},6500);
 b.querySelector('button').onclick=ev=>{ev.stopPropagation();h.garderVoeu(txt);ev.target.textContent='Gardé ✨';ev.target.disabled=true;clearTimeout(fin);fin=setTimeout(()=>{b.style.opacity=0;setTimeout(()=>b.remove(),1300)},2500)}}

/* ---------- la lettre, sur du vrai papier ---------- */
let PAPIER=null;
function papier(){if(PAPIER)return PAPIER;const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle='#f3ead8';x.fillRect(0,0,512,512);
 const im=x.getImageData(0,0,512,512),d=im.data;for(let i=0;i<d.length;i+=4){const r=(Math.random()-.5)*13;d[i]+=r;d[i+1]+=r;d[i+2]+=r*.9}x.putImageData(im,0,0);
 x.strokeStyle='#8a7458';x.globalAlpha=.07;for(let k=0;k<280;k++){x.lineWidth=.2+Math.random()*.8;const a=Math.random()*512,b=Math.random()*512,an=Math.random()*6.28,l=6+Math.random()*24;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+Math.cos(an+.5)*l*.5,b+Math.sin(an+.5)*l*.5,a+Math.cos(an)*l,b+Math.sin(an)*l);x.stroke()}
 x.globalAlpha=1;const g=x.createRadialGradient(256,256,170,256,256,370);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(120,90,50,.16)');x.fillStyle=g;x.fillRect(0,0,512,512);
 return PAPIER=c.toDataURL('image/jpeg',.86)}
function lumiere(){const n=h.nuit(),s=h.soleil();
 if(n>.5)return['linear-gradient(170deg,rgba(175,188,235,.55),rgba(112,122,186,.55))','radial-gradient(circle at 16% 6%,rgba(215,228,255,.38),transparent 62%)'];
 if(s<14)return['linear-gradient(200deg,rgba(255,226,192,.45),rgba(222,168,128,.42))','radial-gradient(circle at 86% 8%,rgba(255,206,150,.5),transparent 60%)'];
 return['linear-gradient(180deg,rgba(255,255,255,0),rgba(205,193,176,.28))','radial-gradient(circle at 82% 4%,rgba(255,250,235,.55),transparent 58%)']}
const SCEAU=`<circle cx="110" cy="88" r="20" fill="#8e1f2c"/><circle cx="110" cy="88" r="15" fill="none" stroke="#b03443" stroke-width="1.5"/><text x="110" y="95" text-anchor="middle" font-family="Cormorant Garamond,serif" font-style="italic" font-size="20" fill="#f1d9b5">O</text>`;
const ENV=`<svg viewBox="0 0 220 150" class="m5env" role="button" aria-label="Briser le sceau"><rect x="10" y="20" width="200" height="120" rx="3" fill="#efe4cf"/><path d="M10 138L85 74M210 138L135 74" stroke="#d8c7a6" stroke-width="1"/><path class="rabat" d="M10 22L110 92L210 22Z" fill="#e8dbc0" stroke="#c9b48e" stroke-width="1.5"/>
 <defs><clipPath id="m5cg"><rect x="80" y="60" width="30" height="60"/></clipPath><clipPath id="m5cd"><rect x="110" y="60" width="30" height="60"/></clipPath></defs><g class="sg"><g clip-path="url(#m5cg)">${SCEAU}</g></g><g class="sd"><g clip-path="url(#m5cd)">${SCEAU}</g></g></svg>`;
const COACHS=[['Moral',`${age} ans. Regarde tout ce que tu as traversé pour arriver jusqu'ici. Aujourd'hui, tu n'as rien à prouver : tu as le droit d'être heureuse, simplement.`],
 ['Sommeil','Ce soir, couche-toi à l\'heure que tu veux, sans culpabilité. Les jours de fête ont le droit d\'être longs. Et demain, la grasse matinée est permise.'],
 ['Assiette','Aujourd\'hui, la seule règle, c\'est le plaisir. Le dessert que tu aimes est sur ordonnance.'],
 ['Écriture','Une année de plus de regards, de sensations et d\'histoires. Tout ce que tu vis nourrit tes pages. Joyeux anniversaire à toi, et à tes personnages.'],
 ['Sport','Pas d\'exercices aujourd\'hui. Si tu bouges, que ce soit pour danser.'],
 ['Droits','Rappel officiel : aujourd\'hui, tu as le droit de dire non, de te reposer, et de prendre toute la place.']];
let fen=null;
function ouvrirLettre(){if(fen)return;ouverte=true;ind.style.opacity=0;
 fen=el('div','m5x'+(doux()?' m5doux':''));fen.id='m5lettre';const ferm=el('button','m5b','Fermer');ferm.id='m5fermer';ferm.onclick=fermerLettre;fen.append(ferm);
 const p=el('div','m5papier');p.style.backgroundImage=`url(${papier()})`;const [om,re]=lumiere();p.innerHTML=`<div class="om" style="background:${om}"></div><div class="re" style="background:${re}"></div><div class="in"></div>`;fen.append(p);document.body.append(fen);
 requestAnimationFrame(()=>fen.classList.add('on'));const ins=p.querySelector('.in');
 const vue=html=>{ins.innerHTML=html;ins.classList.remove('m5ap');void ins.offsetWidth;ins.classList.add('m5ap');fen.scrollTop=0};
 const lettre=()=>{vue(`<p class="lab">Ouverte le 5 janvier</p><div class="txt">${esc(h.lettreTexte())}</div><div class="act"><button class="m5b encre or" data-v="mots">La suite</button></div>`);ins.querySelector('[data-v]').onclick=mots};
 const mots=()=>{vue(`<p class="lab">Tes coachs t'ont laissé un mot</p>${COACHS.map(([n,t])=>`<div class="m5mot"><b>${n}</b><p>${esc(t)}</p></div>`).join('')}<div class="act"><button class="m5b encre or" data-v="defis">Tes défis cadeaux</button></div>`);ins.querySelector('[data-v]').onclick=defis};
 const defis=()=>{const M=h.missions();vue(`<p class="lab">Tes défis cadeaux</p><p class="pt">Aujourd'hui, tes missions normales sont en pause. Voici tes défis cadeaux de la journée.</p>${M.liste.map((t,i)=>`<label><input type="checkbox" data-i="${i}" ${M.faits.includes(i)?'checked':''}>${esc(t)}</label>`).join('')}<div class="act"><button class="m5b encre or" data-v="cap">La capsule</button></div>`);
  ins.querySelectorAll('input').forEach(c=>c.onchange=()=>M.cocher(+c.dataset.i,c.checked));ins.querySelector('[data-v]').onclick=capsule};
 const capsule=()=>{const old=h.capsule.lire(annee-1);vue(`<p class="lab">La capsule</p>${old?`<p class="pt">Le mot que tu t'es écrit il y a un an :</p><div class="txt" style="margin:6px 0 14px">${esc(old)}</div>`:''}<p class="pt">Écris un mot à l'Orianne de tes ${age+1} ans. Il se scellera et s'envolera dans le ciel. Il ne s'ouvrira que le 5 janvier ${annee+1}.</p><textarea aria-label="Ton message">${esc(h.capsule.lire(annee)||'')}</textarea><div class="act"><button class="m5b encre or" data-v="sc">Sceller et l'envoyer</button><button class="m5b encre" data-v="non">Pas maintenant</button></div>`);
  ins.querySelector('[data-v=non]').onclick=fermerLettre;
  ins.querySelector('[data-v=sc]').onclick=()=>{const txt=ins.querySelector('textarea').value.trim();if(!txt){ins.querySelector('textarea').focus();return}h.capsule.ecrire(annee,txt);
   const s=el('div','cire',`<svg viewBox="88 66 44 44">${SCEAU}</svg>`);p.append(s);ins.querySelectorAll('button,textarea').forEach(b=>b.disabled=true);requestAnimationFrame(()=>p.classList.add('scelle'));
   setTimeout(()=>{p.classList.add('envol');if(doux())p.style.opacity=0},1500);
   setTimeout(()=>{st.set('cap'+annee,1);capCiel=true;fermerLettre();setTimeout(()=>indice(`Ton message t'attend dans le ciel, jusqu'au 5 janvier ${annee+1}`,6500),900)},3600)}};
 if(st.get('lettre'+annee)&&!rejeu)return lettre();
 vue(`<p class="lab">Une lettre pour toi</p>${ENV}<p class="pt" style="text-align:center">Touche le sceau pour l'ouvrir.</p>`);
 const env=ins.querySelector('.m5env');env.onclick=()=>{env.onclick=null;env.classList.add('casse');setTimeout(()=>{(h.confettis||confettis)();st.set('lettre'+annee,1);h.ouvert&&h.ouvert();lettre()},doux()?1300:1700)}}
function fermerLettre(){if(!fen)return;const f=fen;fen=null;f.classList.remove('on');setTimeout(()=>f.remove(),1400);ouverte=false;finir()}
function confettis(){const c=document.createElement('canvas');c.style.cssText='position:fixed;inset:0;z-index:9;pointer-events:none';document.body.append(c);const x=c.getContext('2d');const W=c.width=innerWidth,H=c.height=innerHeight;
 const P=[...Array(120)].map(()=>({x:Math.random()*W,y:-Math.random()*H,v:1+Math.random()*2.5,r:2+Math.random()*4,a:Math.random()*6,c:['#d9b77f','#f1d9b5','#e8b994','#fff4e2'][Math.floor(Math.random()*4)]}));
 const t0=performance.now();(function f(t){x.clearRect(0,0,W,H);P.forEach(p=>{p.y+=p.v;p.a+=.05;x.fillStyle=p.c;x.save();x.translate(p.x+Math.sin(p.a)*10,p.y);x.rotate(p.a);x.fillRect(-p.r/2,-p.r,p.r,p.r*2);x.restore()});if(t-t0<7000)requestAnimationFrame(f);else c.remove()})(t0)}

/* ---------- au démarrage ---------- */
if(leJour){h.forcerMer();if(!st.get('vu'+annee))demarrer(false);else{T0=now()-1e6}}
else if(h.zoneReglages){const b=el('button','m5b','Revoir mon 5 janvier');b.style.cssText='font-size:14.5px;padding:7px 12px';b.onclick=()=>{h.fermerReglages&&h.fermerReglages();if(!enCours)demarrer(true)};h.zoneReglages.prepend(b)}

return{maj,toucher,arbre(){if(fleur.parent)placerFleur()},actif:()=>visible()||enCours||meteores.length>0||!!fen}}
