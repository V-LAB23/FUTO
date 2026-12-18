function paint(c,m,v,t,ui){
function shape(color,...a){c.beginPath();for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1]);c.closePath();c.fillStyle=color;c.fill()}
function line(col,w,...a){c.beginPath();for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1]);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function gradient(a,b,...colors){let g=c.createLinearGradient(0,a,0,b);colors.forEach((x,i)=>g.addColorStop(i/(colors.length-1),x));return g}
function loop(step,vel,offset,fn){for(let x=-(((vel*t+offset)%step+step)%step)-step;x<1760;x+=step)fn(x)}
c.fillStyle=gradient(0,560,'#a195d7','#ecabce','#ffb6ab');c.fillRect(0,0,1672,941)
for(let j=0;j<4;j++)loop(2200,8+j*2,2100-j*450,x=>{
let y=[217,92,339,176][j];c.save();c.translate(x,y);c.scale(.8+j*.18,.75);
shape('#ffdad367',0,0,110,-19,165,-42,220,-44,272,-92,317,-101,372,-65,406,-61,434,-31,550,-18,605,-7,220,1);
shape('#ecb1d29e',32,-2,218,-30,305,-65,375,-35,403,-32,463,-19,579,-7);c.restore()})
c.fillStyle='#ffdfaa';c.beginPath();c.arc(1584,453,48,0,7);c.fill()
for(let x=-(((35*t+572)%2022+2022)%2022)-2022;x<1673;x+=2022)c.drawImage(v,x,258,2172,641)
c.save();c.transform(1,.058,0,1,0,753)
loop(1040,248,835,x=>{
for(let y of [-229,-216,-193]){
c.strokeStyle='#66415d';c.lineWidth=1.7;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+520,y+144,x+1040,y);c.stroke()}
shape('#61475b',x-7,8,x-3,-247,x+3,-247,x+9,8)
line('#f5b592',2,x+3,-247,x+9,8);line('#694056',6,x-38,-213,x+38,-213)
for(let i of [-28,28])line('#67425c',4,x+i,-211,x+i,-227)
line('#67425c',3,x-32,-213,x,-185,x+33,-213)
})
c.fillStyle=gradient(0,165,'#a7698b','#bf86a1','#805685');c.fillRect(0,0,1673,210)
line('#ffd7ab',5,0,7,1672,7)
loop(310,512,0,x=>shape('#ffe3be',x,114,x+140,114,x+176,122,x+28,122))
loop(180,409.6,0,x=>{line('#51465f',12,x,-32,x,0);line('#ce998a',3,x+6,-32,x+6,0)})
line('#665a71',14,0,-26,1672,-26);line('#ffcb9d',4,0,-33,1672,-33)
loop(180,409.6,0,x=>line('#44355b',4,x,-27,x+4,-27))
c.restore()
shape('#41234dae',391,865,536,846,926,875,887,890,655,888)
c.save();c.beginPath();c.moveTo(519,830)
for(let [x,y] of [[527,796],[531,767],[569,719],[562,714],[564,709],[605,708],[647,704],[756,707],[780,714],[841,766],[923,791],[944,816],[941,855],[931,863],[902,864]])c.lineTo(x,y)
c.quadraticCurveTo(884,899,849,867);c.lineTo(746,864);c.bezierCurveTo(738,898,691,894,683,864);c.lineTo(591,852);c.bezierCurveTo(582,879,544,874,539,850);c.lineTo(520,840);c.closePath();c.clip();c.drawImage(m,510,695);c.restore()
for(let [x,y,w,h] of [[557,834,16,29],[708,842,22,34]]){
c.save();c.translate(x,y);c.scale(w,h);c.beginPath();c.arc(0,0,1,0,7);c.clip();c.rotate(t*12);c.drawImage(m,x-w-510,y-h-695,w*2,h*2,-1,-1,2,2);c.restore()}
}
function prep(cv,v){cv.width=2172;cv.height=724;let a=cv.getContext('2d');a.drawImage(v,0,0);a.globalCompositeOperation='destination-in';let g=a.createLinearGradient(0,269,0,319);g.addColorStop(0,'transparent');g.addColorStop(1,'black');a.fillStyle=g;a.fillRect(0,0,2172,724);g=a.createLinearGradient(0,0,150,0);g.addColorStop(0,'transparent');g.addColorStop(1,'black');a.fillStyle=g;a.fillRect(0,0,2172,724);return cv}
if(typeof window!=='undefined') (async()=>{
 const el=id=>document.getElementById(id),cv=el('drive'),ctx=cv.getContext('2d',{alpha:false});
 let cinema=document.body.classList.contains('cinema'),paused=matchMedia('(prefers-reduced-motion: reduce)').matches,s=0,rate=1,last=0,raf,W,drag=null;
 const assets=await Promise.all(['hatch','valley'].map(async key=>{
 const img=new Image();img.src=window.art?.[key]||key+'.webp';await img.decode();return img}));
 const valley=prep(document.createElement('canvas'),assets[1]);
 function frame(now){
 if(last&&drag===null)s=s+Math.min(65,now-last)*.001*rate;
 last=now;paint(ctx,assets[0],valley,s);
 if(!paused&&!document.hidden)raf=requestAnimationFrame(frame)
 }
 function refresh(){
 cancelAnimationFrame(raf);last=0;
 document.body.classList.toggle('cinema',cinema);
 document.body.classList.toggle('paused',paused);
 el('pause').textContent=paused?'▶':'❚❚';
 el('pause').title=paused?'Putar animasi':'Jeda animasi';
 el('pause').setAttribute('aria-label',el('pause').title);
 el('view').textContent=cinema?'Kalkulator':'Lihat jalan';
 el('speed').textContent=rate+'×';
 const k=Math.min(devicePixelRatio||1,1600/innerWidth,1080/innerHeight);
 cv.width=Math.round(innerWidth*k);cv.height=Math.round(innerHeight*k);W=Math.min(1672,Math.max(550,941*cv.width/cv.height));
 const sy=cv.height/941,sx=cv.width/W;
 ctx.setTransform(sx,0,0,sy,-Math.max(0,735-W/2)*sx,0);
 frame(performance.now())
 }
 el('pause').onclick=()=>{paused=!paused;refresh()};
 el('view').onclick=()=>{cinema=!cinema;rate=1;scrollTo(0,0);refresh()};
 el('speed').onclick=()=>{rate=rate===4?1:rate*2;refresh()};
 function seek(dx){
 s=s+dx*W/innerWidth/512;
 if(paused)paint(ctx,assets[0],valley,s)
 }
 window.addEventListener('wheel',e=>{
 if(cinema&&!e.ctrlKey){e.preventDefault();seek(e.deltaY||e.deltaX)}
 },{passive:false});
 window.addEventListener('pointerdown',e=>{if(cinema&&!e.target.closest('button'))drag=e.clientX});
 window.addEventListener('pointermove',e=>{if(drag!==null){seek(drag-e.clientX);drag=e.clientX}});
 for(const type of ['pointerup','pointercancel','blur'])window.addEventListener(type,()=>drag=null);
 addEventListener('resize',refresh);document.addEventListener('visibilitychange',refresh);refresh();
})();
