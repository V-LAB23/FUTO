(() => {
  "use strict";
  const $=id=>document.getElementById(id),cv=$('drive'),c=cv.getContext('2d',{alpha:false});
  const image=new Image(),mod=(x,n)=>((x%n)+n)%n;
  let ready=false,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,cinema=false,t=0,rate=1,w=0,h=0,dpr=1,last=0,raf=0;
  // All 12 frames share the same vehicle contour. Original animated highlights are retained.
  const clip=new Path2D('M145 246 L158 241 L160 226 L166 208 L174 199 L193 193 L229 188 L254 150 Q261 139 290 139 Q338 134 355 144 Q367 151 375 181 L380 185 Q391 184 390 194 L383 203 L386 216 L394 226 L399 239 L389 272 L381 286 L368 299 L360 314 Q356 324 340 325 L328 325 L320 308 Q294 311 272 307 L228 301 Q214 308 194 303 Q184 301 180 277 L157 270 L146 263 Z');
  // Deterministic light distribution, reused indefinitely.
  function rng(seed){let x=seed>>>0;return()=>((x=(x*1664525+1013904223)>>>0)/4294967296)}
  const random=rng(3182);
  const lights=Array.from({length:96},()=>({x:random(),y:random(),s:random(),p:random()}));
  const stars=Array.from({length:28},()=>({x:random(),y:random(),s:random()}));
  function polygon(fill,points){c.fillStyle=fill;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()}
  function line(color,width,...pts){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.lineWidth=width;c.strokeStyle=color;c.stroke()}
  function grad(y0,y1,...cols){const g=c.createLinearGradient(0,y0,0,y1);cols.forEach((color,i)=>g.addColorStop(i/(cols.length-1),color));return g}
  function radial(x,y,rx,ry,color,outer='transparent'){
    c.save();c.translate(x,y);c.scale(rx,ry);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,color);g.addColorStop(1,outer);c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
  }
  function render(){
    if(!ready||!w||!h)return;
    c.setTransform(dpr,0,0,dpr,0,0);
    const center=w*.5, roadH=h*.596, roadD=h-roadH, scale=Math.min(h/380,w/430);
    const carX=center-272*scale,carY=h*.86-325*scale, vp=center+h*.50;
    // Camera looks toward the front of the car. As it drives forward, the road moves away from the camera.
    const P=(lane,z)=>[vp+lane*h/z,roadH+roadD/z];
    c.fillStyle=grad(0,roadH,'#100e18','#211217','#2b1118');c.fillRect(0,0,w,h);
    const distant=grad(roadH-h*.22,roadH,'#2c111a00','#6c1926','#3a1421');c.fillStyle=distant;c.fillRect(0,roadH-h*.22,w,h*.22);
    // Far-off moving city lights; independent of the roadway perspective.
    for(const p of stars){
      let x=mod(p.x*w+t*(7+p.s*5),w+80)-40,y=p.y*roadH*.65;
      c.fillStyle='rgba(210,194,193,.08)';c.fillRect(x,y,4+p.s*16,1);
    }
    for(const p of lights){
      let x=mod(p.x*(w+80)+t*(18+p.s*12),w+80)-40,y=roadH-h*(.065+p.y*p.y*.105),r=(1+p.s*3.8)*Math.max(.85,h/455);
      c.globalAlpha=.34+p.s*.5;radial(x,y,r*3,r*3,'#ff252a8c');c.fillStyle=p.p>.8?'#fca07d':'#f24444';c.beginPath();c.arc(x,y,r*.72,0,Math.PI*2);c.fill();
    }
    c.globalAlpha=1;
    // Continuous barrier and asphalt, no texture tiling or old markings.
    polygon('#151321',[[0,roadH-h*.069],[w,roadH-h*.024],[w,roadH+2],[0,roadH+2]]);
    line('#74505d',Math.max(1,h*.0025),[0,roadH-h*.069],[w,roadH-h*.024]);
    c.fillStyle=grad(roadH,h,'#161b2e','#2d3958','#445d81');c.fillRect(0,roadH,w,roadD);
    radial(center-h*.10,h*.91,h*.90,h*.34,'#8aaef536');
    // A single three-lane carriageway. Each line follows the same vanishing point.
    const leftEdge=-2.21,rightEdge=.88;
    const bottomLeft=P(leftEdge,1),bottomRight=P(rightEdge,1);
    polygon('#172237b2',[[0,roadH],[vp,roadH],bottomLeft,[0,h]]);
    polygon('#172237b2',[[w,roadH],[vp,roadH],bottomRight,[w,h]]);
    for(const lane of [leftEdge,rightEdge]){
      polygon('#8197b077',[[vp,roadH],P(lane-.011,1),P(lane+.011,1)]);
    }
    const gap=2.8,dash=1.42,phase=mod(t*5.1,gap);
    for(const lane of [-1.18,-.15]){
      const half=.032;
      for(let k=Math.ceil(26/gap);k>=-1;k--){
        const near=Math.max(1,k*gap+phase),far=Math.min(30,k*gap+phase+dash);
        if(far<=near||near>30)continue;
        const a=P(lane-half,near),b=P(lane+half,near),d=P(lane-half,far),e=P(lane+half,far);
        const alpha=.35+.57/Math.sqrt(near);
        polygon('rgba(212,225,246,'+alpha+')',[a,b,e,d]);
      }
    }
    // Roadside light posts are projected from the same vanishing point.
    const spacing=9.5,postPhase=mod(t*5.1,spacing);
    for(let k=4;k>=-1;k--){
      const z=k*spacing+4.1+postPhase;if(z<.68)continue;
      for(const side of [-1,1]){
        const [x,y]=P(side<0?-2.30:.97,z),height=h*1.04/z,arm=h*.22/z,thick=Math.max(.8,h*.016/z);
        if(x<-h*.15||x>w+h*.15)continue;
        const top=y-height,lamp=x-side*arm;
        line('#101725',thick*1.5,[x,y],[x,top],[lamp,top-h*.026/z]);
        line('#7181a2',Math.max(.7,thick*.22),[x+thick*.3,y],[x+thick*.3,top]);
        radial(lamp,top-h*.026/z,arm*.9+2,arm*.51+1,'#63cfff5c');
        line('#d6f4ff',Math.max(1,thick*.38),[lamp-side*arm*.22,top-h*.026/z],[lamp+side*arm*.4,top-h*.012/z]);
      }
    }
    // Headlight spill and grounded shadow. The sprite contains NO road pixels outside the car.
    const cy=carY+310*scale,cx=carX+270*scale;
    radial(cx-35*scale,Math.min(h,cy+42*scale),183*scale,50*scale,'#8ebfff36');
    c.save();c.translate(carX,carY);c.scale(scale,scale);
    polygon('#05070bd9',[[173,296],[363,285],[397,293],[352,332],[292,334],[187,321],[156,309]]);
    const frame=Math.floor(mod(t*12,12)),sx=frame%4*500,sy=Math.floor(frame/4)*380;
    c.save();c.clip(clip);c.drawImage(image,sx,sy,500,380,0,0,500,380);c.restore();
    c.restore();
    const top=grad(0,h*.29,'#100e19','#100e1900');c.fillStyle=top;c.fillRect(0,0,w,h*.29);
    const vignette=c.createLinearGradient(0,0,w,0);vignette.addColorStop(0,'#060c1d50');vignette.addColorStop(.24,'#060c1d00');vignette.addColorStop(.76,'#060c1d00');vignette.addColorStop(1,'#060c1d50');c.fillStyle=vignette;c.fillRect(0,0,w,h);
  }
  function size(){const r=cv.getBoundingClientRect();w=r.width;h=r.height;if(!w||!h)return;dpr=Math.min(devicePixelRatio||1,1.6,1920/w,1000/h);cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);render()}
  function tick(now){if(!playing||document.hidden)return;if(last)t+=Math.min(.10,(now-last)/1000)*rate;last=now;render();raf=requestAnimationFrame(tick)}
  function refresh(){cancelAnimationFrame(raf);last=0;document.body.classList.toggle('paused',!playing);document.body.classList.toggle('cinema',cinema);
    $('pause').textContent=playing?'Jeda':'Putar';$('pause').setAttribute('aria-label',playing?'Jeda animasi':'Putar animasi');$('view').textContent=cinema?'Kalkulator':'Lihat jalan';$('speed').textContent=rate+'×';size();if(ready&&playing&&!document.hidden)raf=requestAnimationFrame(tick)}
  $('view').onclick=()=>{cinema=!cinema;rate=1;scrollTo(0,0);refresh()};$('pause').onclick=()=>{playing=!playing;refresh()};$('speed').onclick=()=>{rate=rate===2?1:2;refresh()};
  addEventListener('resize',size);document.addEventListener('visibilitychange',refresh);
  image.onload=()=>{ready=true;refresh()};image.src=window.FUTO_DRIVE||'drive.webp';
})();
