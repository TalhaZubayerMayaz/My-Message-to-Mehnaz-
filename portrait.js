/* portrait.js: the living ASCII portrait, played after "Our Date" ticket, before the bloom finale.
   Loaded after extras.js. The 3 images live in portrait-data.js (loaded only when needed). */
(function(){
'use strict';
if(typeof FLOW === 'undefined' || typeof nextStep === 'undefined'){ console.error('portrait.js: main page not found'); return; }

const st = document.createElement('style'); st.textContent = "\n#xpo{position:fixed;inset:0;z-index:90;display:none;touch-action:none;overflow:hidden;background:radial-gradient(circle at 50% 40%,#2b000d 0%,#140006 50%,#050002 100%)}\n#xpo.on{display:block}\n#xq,#xfinal{box-sizing:border-box}\nhtml.xpo-on .stage,html.xpo-on .heart-particle,html.xpo-on .burst-heart{visibility:hidden}\nhtml.xpo-on #bg{display:none}\n.xpg{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 45%,rgba(255,12,70,.16) 0%,transparent 70%);animation:xamb 6s ease-in-out infinite alternate}\n@keyframes xamb{0%{opacity:.5;transform:scale(1)}100%{opacity:1;transform:scale(1.08)}}\n#xpo canvas{position:relative;display:block;width:100%;height:100%}\n#xq{position:absolute;opacity:0;transform:translateY(14px);border:2px dashed rgba(255,157,177,.55);border-radius:12px;padding:20px 22px;color:#ffe3e8;background:rgba(28,0,10,.72);\n font-family:'Great Vibes',cursive;font-size:clamp(26px,2.7vw,40px);line-height:1.3;text-align:center;text-shadow:0 0 14px rgba(255,12,70,.7);\n right:5%;top:50%;width:min(360px,30vw);margin-top:-110px;transition:opacity 1.2s ease,transform 1.2s ease,border-color 2s ease}\n#xq.on{opacity:1;transform:none;border-color:rgba(255,157,177,.9);animation:xglow 4s ease-in-out 3.5s infinite}\n#xq .w{display:inline-block;opacity:0;filter:blur(9px);transform:translateY(14px) scale(1.08);transition:opacity .9s ease,filter .9s ease,transform .9s ease;transition-delay:calc(.5s + var(--i)*.24s)}\n#xq.ww .w{opacity:1;filter:none;transform:none}\n@keyframes xglow{0%,100%{box-shadow:0 0 0 rgba(255,12,70,0)}50%{box-shadow:0 0 30px rgba(255,12,70,.3)}}\n#xfinal{display:block;margin:14px auto 0;padding:11px 20px;font:800 13px 'Trebuchet MS','Segoe UI',sans-serif;letter-spacing:1px;text-transform:uppercase;text-shadow:none;\n color:var(--red,#e23b4e);background:#fff8f4;border:3px dashed var(--coral,#d97b73);border-radius:8px;box-shadow:0 4px 0 rgba(217,123,115,.4);cursor:pointer;\n opacity:0;pointer-events:none;transition:opacity 1.4s ease,transform .12s ease;touch-action:manipulation}\n#xfinal:active{transform:translateY(2px)}\n#xfinal.on{opacity:1;pointer-events:auto}\n.xh{margin-top:10px;font:11px 'Trebuchet MS','Segoe UI',sans-serif;letter-spacing:1.5px;color:#ff9db1;text-shadow:none;opacity:.85}\n@media (max-aspect-ratio:1/1){#xq{right:auto;left:50%;top:auto;bottom:calc(env(safe-area-inset-bottom,0px) + 16px);width:88%;margin:0 0 0 -44%;padding:12px 14px;font-size:clamp(24px,6.6vw,32px)}}\n@media (max-height:480px) and (min-aspect-ratio:1/1){#xq{padding:10px 12px;font-size:22px;margin-top:-70px;width:min(300px,34vw)}#xfinal{padding:8px 14px;font-size:12px}}\n"; document.head.appendChild(st);
const ov = document.createElement('div'); ov.id = 'xpo';
ov.innerHTML = '<div class="xpg"></div><canvas></canvas><div id="xq">' + ["\u201cEven", "the", "Butterfly", "knows", ",", "Who", "is", "the", "Moon\u201d"].map((w,i)=>'<span class="w" style="--i:'+i+'">'+w+'</span>').join(' ') +
  '<button id="xfinal" type="button">my final message to you \u2665</button><div class="xh">tap the picture to watch it form again</div></div>';
document.body.appendChild(ov);

/* ---------- the original engine (scoped) ---------- */
const TR = 1, TG = 0.92, TB = 0.95;   /* soft rose tint of the characters (1,1,1 = original photo colours) */
const GAIN = 1;   /* brightness of the characters: 1 = original, try 1.15 or 1.3 for brighter */
let maskF=null,MW=0,MH=0;
const cv=ov.querySelector('canvas'),ctx=cv.getContext('2d'),q=ov.querySelector('#xq'),fb=ov.querySelector('#xfinal');let ON=false;
const RAMP=" .'`,:;-~+=*?%#@";
let BX=0,BY=0,BS=1,lastT=0,phase=0,parx=0,pary=0;const mouse={x:-999,y:-999,vx:0,vy:0},cl2=v=>Math.min(1,Math.max(0,v));let W,H,dpr,cols,rows,cw,ch,ox,oy,cells=[],t0=performance.now(),img=new Image();
const rc=()=>RAMP[1+Math.floor(Math.random()*(RAMP.length-1))];
function build(){
  dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;
  cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  const wide=W>H*1.0,aw=wide?W*0.64:W,ah=wide?H:H*0.66,ar=img.width/img.height;
  ch=Math.max(8,Math.round(Math.min(aw,ah)/70));cw=ch*0.62;
  rows=Math.floor(ah*0.96/ch);cols=Math.floor(rows*ch*ar/cw);
  if(cols*cw>aw*0.96){cols=Math.floor(aw*0.96/cw);rows=Math.floor(cols*cw/ar/ch);}
  ox=(aw-cols*cw)/2;oy=(ah-rows*ch)/2;BX=ox+cols*cw*0.40;BS=cols*cw*0.36;BY=oy+rows*ch*0.36;
  const o=document.createElement('canvas');o.width=cols;o.height=rows;
  const x=o.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,cols,rows);
  x.drawImage(img,0,0,cols,rows);
  const d=x.getImageData(0,0,cols,rows).data;cells=[];
  const cx=aw/2,cy=ah/2,far=Math.max(W,H);
  const cl=v=>Math.min(1,Math.max(0,v));
  const o2=document.createElement('canvas');o2.width=cols*2;o2.height=rows*2;
  const x2=o2.getContext('2d');x2.fillStyle='#000';x2.fillRect(0,0,o2.width,o2.height);x2.imageSmoothingQuality='high';x2.drawImage(img,0,0,o2.width,o2.height);
  const D2=x2.getImageData(0,0,o2.width,o2.height).data,W2=o2.width,H2=o2.height,L2=new Float32Array(W2*H2);
  for(let j=0;j<L2.length;j++)L2[j]=(0.299*D2[j*4]+0.587*D2[j*4+1]+0.114*D2[j*4+2])/255;
  MW=W2;MH=H2;{const om=document.createElement('canvas');om.width=W2;om.height=H2;const xm=om.getContext('2d');xm.imageSmoothingQuality='high';xm.drawImage(mimg,0,0,W2,H2);
  const MD=xm.getImageData(0,0,W2,H2).data;maskF=new Uint8Array(W2*H2);for(let j=0;j<maskF.length;j++)maskF[j]=MD[j*4]>110?1:0;}
  const op=document.createElement('canvas');op.width=W2;op.height=H2;const xp=op.getContext('2d');xp.fillStyle='#000';xp.fillRect(0,0,W2,H2);xp.imageSmoothingQuality='high';xp.drawImage(pimg,0,0,W2,H2);
  const DP=xp.getImageData(0,0,W2,H2).data,LP=new Float32Array(W2*H2);
  for(let j=0;j<LP.length;j++)LP[j]=(0.299*DP[j*4]+0.587*DP[j*4+1]+0.114*DP[j*4+2])/255;
  const fineAt=(D,Lq,fy,fx)=>{const j=fy*W2+fx;let m=0,n=0;
    for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const yy=fy+dy,xx=fx+dx;if(yy>=0&&yy<H2&&xx>=0&&xx<W2){m+=Lq[yy*W2+xx];n++}}
    m/=n;const l=Lq[j],b=cl(0.42+0.5*cl((l-0.08)*1.5)+1.6*(l-m));if(b<0.12)return null;
    const R=D[j*4],G=D[j*4+1],B=D[j*4+2],mx=Math.max(R,G,B,1),f=Math.min(2.6,Math.max(1,235/mx));
    return{b,col:[Math.min(255,R*f)|0,Math.min(255,G*f)|0,Math.min(255,B*f)|0],ch:RAMP[Math.floor(b*(RAMP.length-1))]||'.'};};
  const addFine=(r,c)=>{for(let sr=0;sr<2;sr++)for(let sc=0;sc<2;sc++){
    const fy=r*2+sr,fx=c*2+sc,inM=maskF[fy*W2+fx];
    const mk=(o,ul)=>{if(!o)return;const a=Math.random()*6.283,rad=far*(0.4+Math.random()*0.9);
      cells.push({fs:0.5,isB:!!inM&&!ul,ul,col:o.col,b:o.b,ch:o.ch,fx:ox+c*cw+sc*cw/2,fy:oy+r*ch+sr*ch/2,sx:cx+Math.cos(a)*rad,sy:cy+Math.sin(a)*rad,cur:rc(),del:Math.random()*2.6,dur:1.6+Math.random()*1.6,cv:(Math.random()-.5)*260,ph:Math.random()*6.283});};
    mk(fineAt(D2,L2,fy,fx),false);if(inM)mk(fineAt(DP,LP,fy,fx),true);}};
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
    const i=(r*cols+c)*4;
    let b=(0.299*d[i]+0.587*d[i+1]+0.114*d[i+2])/255;
    b=Math.min(1,Math.max(0,(b-0.08)*1.35));
    {const j0=(r*2)*W2+c*2;if(maskF[j0]+maskF[j0+1]+maskF[j0+W2]+maskF[j0+W2+1]>0){addFine(r,c);continue;}}
    if(b<0.04)continue;
    const mx=Math.max(d[i],d[i+1],d[i+2],1),f=Math.min(2.2,Math.max(1,205/mx)),col=[Math.min(255,d[i]*f)|0,Math.min(255,d[i+1]*f)|0,Math.min(255,d[i+2]*f)|0];
    const a=Math.random()*6.283,rad=far*(0.4+Math.random()*0.9);
    cells.push({col,fx:ox+c*cw,fy:oy+r*ch,sx:cx+Math.cos(a)*rad,sy:cy+Math.sin(a)*rad,b,
      ch:RAMP[Math.floor(b*(RAMP.length-1))]||'.',cur:rc(),del:Math.random()*2.6,dur:1.6+Math.random()*1.6,
      cv:(Math.random()-.5)*260,ph:Math.random()*6.283});
  }
  cells.sort((a,b)=>(a.fs||1)-(b.fs||1)||(a.ul?0:1)-(b.ul?0:1));
}
function frame(now){if(!ON)return;
  const e=(now-t0)/1000,dt=Math.min(0.05,(now-lastT)/1000);lastT=now;
  const pdx=mouse.x-BX,pdy=mouse.y-BY,prox=mouse.x<-900?0:cl2(1-Math.hypot(pdx,pdy)/(Math.min(W,H)*0.7));
  phase+=dt*(6+4*prox);
  const wv=0.5+0.5*Math.sin(phase),on=cl2(e-4.5),F=cl2(on*Math.pow(wv,0.85)*(0.6+0.4*prox)*(0.8+0.2*Math.sin(e*0.7))),
    lean=Math.max(-8,Math.min(8,pdx*0.02))*prox,MR=Math.max(70,ch*8),
    sW=1-0.45*F,ys=1-0.08*F,LF=0.38,bob=-ch*2.2*F,hx=on*Math.sin(e*1.1)*ch*0.9,hy=on*Math.cos(e*1.7)*ch*0.7;
  mouse.vx*=0.88;mouse.vy*=0.88;
  parx+=((mouse.x<-900?0:((mouse.x-W/2)/W)*14)-parx)*0.08;pary+=((mouse.y<-900?0:((mouse.y-H/2)/H)*10)-pary)*0.08;
  ctx.clearRect(0,0,W,H);
  ctx.font=ch+"px 'Courier New',monospace";ctx.textBaseline='top';let lf=1;
  for(const k of cells){
    let p=(e-k.del)/k.dur;if(p<=0)continue;
    if(k.ul&&p<1)continue;
    const fs=k.fs||1;if(fs!==lf){ctx.font=(ch*fs)+"px 'Courier New',monospace";lf=fs}
    let x,y,al;
    if(p>=1){
      if(k.ul){const dxs=(k.fx-hx-lean*F-BX)/sW,six=BX+dxs+cw/4,siy=BY+(k.fy-bob-hy+Math.abs(dxs)*LF*F-BY)/ys+ch/4,fi=Math.floor((six-ox)/(cw/2)),fj=Math.floor((siy-oy)/(ch/2));
        if(fi>=0&&fi<MW&&fj>=0&&fj<MH&&maskF[fj*MW+fi])continue;}
      if(k.ox===undefined){k.ox=k.oy=k.vx=k.vy=0;k.sc=0}
      let px=k.fx,py=k.fy;
      if(k.isB){px=BX+(k.fx-BX)*sW+lean*F+hx;py=BY+(k.fy-BY)*ys-Math.abs(k.fx-BX)*LF*F+bob+hy;}
      const dx=mouse.x-px,dy=mouse.y-py,dist=Math.hypot(dx,dy);
      if(dist<MR*1.8){const g=Math.exp(-(dist*dist)/(MR*MR)*1.6),rf=0.4+Math.sin(k.fy*0.9)*0.5+0.5;
        k.vx+=g*(mouse.vx*0.2*rf+dx*0.004);k.vy+=g*(mouse.vy*0.1+dy*0.004);}
      k.vx-=k.ox*0.08;k.vy-=k.oy*0.08;k.vx*=0.86;k.vy*=0.86;k.ox+=k.vx;k.oy+=k.vy;
      if(k.sc>0){k.sc--;if(Math.random()<0.3)k.cur=rc();}else k.cur=k.ch;
      x=px+k.ox+parx*(k.b-0.4);y=py+k.oy+pary*(k.b-0.4);
      al=Math.min(1,(0.35+0.65*k.b+0.12*Math.sin(k.fy*0.05-e*2.4))*GAIN);}
    else{
      const t=1-Math.pow(1-p,3),dx=k.fx-k.sx,dy=k.fy-k.sy,m=Math.hypot(dx,dy)||1,w=Math.sin(p*Math.PI)*k.cv;
      x=k.sx+dx*t+(-dy/m)*w;y=k.sy+dy*t+(dx/m)*w;
      if(Math.random()<0.35)k.cur=rc();al=Math.min(1,p*3)*(0.35+0.65*p);
    }
    ctx.fillStyle=`rgba(${k.col[0]*TR|0},${k.col[1]*TG|0},${k.col[2]*TB|0},${al})`;ctx.fillText(k.cur,x,y);
  }
  if(e>4.2)q.classList.add('on','ww');if(e>8.5)fb.classList.add('on');
  requestAnimationFrame(frame);
}
const mvv=(X,Y)=>{if(mouse.x>-900){mouse.vx=Math.max(-40,Math.min(40,X-mouse.x));mouse.vy=Math.max(-40,Math.min(40,Y-mouse.y))}mouse.x=X;mouse.y=Y};
ov.addEventListener('mousemove',e=>mvv(e.clientX,e.clientY));
ov.addEventListener('touchmove',e=>mvv(e.touches[0].clientX,e.touches[0].clientY),{passive:true});
ov.addEventListener('touchstart',e=>{mouse.x=e.touches[0].clientX;mouse.y=e.touches[0].clientY},{passive:true});
ov.addEventListener('touchend',()=>{mouse.x=-999;mouse.y=-999;mouse.vx=mouse.vy=0});
addEventListener('resize',()=>{if(ON&&img.width){build();t0=performance.now()-6000}});

const mimg = new Image(), pimg = new Image();

/* ---------- loading (images come from portrait-data.js) ---------- */
let dataP = null;
function loadData(){
  return dataP || (dataP = new Promise((res, rej)=>{
    if(window.PORTRAIT_IMG) return res();
    const s = document.createElement('script'); s.src = 'portrait-data.js?v=1'; s.onload = res; s.onerror = ()=>{ dataP = null; rej(); };
    document.head.appendChild(s);
  }));
}
function loadImgs(){
  if(img.width && mimg.width && pimg.width) return Promise.resolve();
  return new Promise((res, rej)=>{
    let n = 0; const ok = ()=>{ if(++n === 3) res(); };
    img.onload = mimg.onload = pimg.onload = ok; img.onerror = mimg.onerror = pimg.onerror = rej;
    img.src = PORTRAIT_IMG.SRC; mimg.src = PORTRAIT_IMG.MASK; pimg.src = PORTRAIT_IMG.PLATE;
  });
}
const pre = document.getElementById('toQuestions');          // start downloading while she answers the questions
if(pre) pre.addEventListener('click', ()=>{ loadData().catch(()=>{}); });

/* ---------- flow: after the ticket, before the bloom ---------- */
async function enter(){
  try{ await loadData(); await loadImgs(); }catch(e){ nextStep(); return; }   // could not load: just carry on
  q.classList.remove('on','ww'); fb.classList.remove('on');
  mouse.x = mouse.y = -999; mouse.vx = mouse.vy = 0;
  ov.style.pointerEvents = ''; document.documentElement.classList.add('xpo-on');   // hide the page behind: no ticket peeking through
  ov.classList.add('on'); ON = true; build();
  t0 = performance.now(); lastT = t0; requestAnimationFrame(frame);
}
/* tap the portrait (not the card, not a drag) to watch it form again */
let pd = null;
ov.addEventListener('pointerdown', e=>{ pd = {x:e.clientX, y:e.clientY, t:performance.now()}; });
ov.addEventListener('pointerup', e=>{
  if(!pd || !ON) return; const d = Math.hypot(e.clientX-pd.x, e.clientY-pd.y), dt = performance.now()-pd.t; pd = null;
  if(d > 12 || dt > 600 || e.target.closest('#xq')) return;
  q.classList.remove('ww'); t0 = performance.now(); for(const k of cells) k.del = Math.random()*2.6;
});
fb.addEventListener('click', ()=>{
  ov.style.pointerEvents = 'none';
  nextStep();                       // the bloom fades in ON TOP of the portrait, so nothing else shows in between
  setTimeout(()=>{ ON = false; ov.classList.remove('on'); document.documentElement.classList.remove('xpo-on'); }, 1700);
});
FLOW.push({t:'xportrait', mood:'night'});
const _n = nextStep;
nextStep = function(){
  const s = FLOW[fi + 1];
  if(s && s.t === 'xportrait'){ fi++; setMood('night'); enter(); } else _n();
};
})();
