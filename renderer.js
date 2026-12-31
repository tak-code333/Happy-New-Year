const pages=[...document.querySelectorAll('.page')];
const steps=[...document.querySelectorAll('.step')];
let current=0, photo=1;
function showPage(index){
  current=(index+3)%3;
  pages.forEach((p,i)=>{p.classList.toggle('active',i===current);p.style.display=i===current?'flex':'none';});
  steps.forEach((s,i)=>s.classList.toggle('active',i===current));
  window.scrollTo({top:0,behavior:'smooth'});
}
steps.forEach(s=>s.addEventListener('click',()=>showPage(Number(s.dataset.page))));
document.getElementById('startBtn').addEventListener('click',()=>{burst();showPage(1)});
document.getElementById('replayBtn').addEventListener('click',()=>{burst();showPage(0)});
document.querySelectorAll('.photo-card').forEach(card=>card.addEventListener('click',()=>openPhoto(Number(card.dataset.photo))));
const lightbox=document.getElementById('lightbox'), lightboxImg=document.getElementById('lightboxImg');
function openPhoto(n){photo=n;lightboxImg.src=`mahi-${photo}.webp`;document.getElementById('lightboxCount').textContent=`0${photo} / 05`;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false')}
function closePhoto(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true')}
function changePhoto(d){photo=((photo-1+d+5)%5)+1;openPhoto(photo)}
document.getElementById('closeLightbox').onclick=closePhoto;
document.getElementById('prevPhoto').onclick=()=>changePhoto(-1);
document.getElementById('nextPhoto').onclick=()=>changePhoto(1);
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closePhoto()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePhoto();if(lightbox.classList.contains('open')&&e.key==='ArrowRight')changePhoto(1);if(lightbox.classList.contains('open')&&e.key==='ArrowLeft')changePhoto(-1)});

// Lightweight animated star field and celebratory particle burst.
const canvas=document.getElementById('stars'),ctx=canvas.getContext('2d');let stars=[];
function resize(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);stars=Array.from({length:85},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.5+.3,a:Math.random(),v:Math.random()*.008+.002}))}
function draw(){ctx.clearRect(0,0,innerWidth,innerHeight);stars.forEach(s=>{s.a+=s.v;if(s.a>1||s.a<.15)s.v*=-1;ctx.globalAlpha=s.a;ctx.fillStyle='#f7dcae';ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill()});ctx.globalAlpha=1;requestAnimationFrame(draw)}
addEventListener('resize',resize);resize();draw();
function burst(){for(let i=0;i<65;i++){const el=document.createElement('i');el.className='confetti';const hue=[40,340,22,285][i%4];el.style.cssText=`position:fixed;z-index:20;left:${45+Math.random()*10}%;top:48%;width:6px;height:10px;background:hsl(${hue} 75% 75%);pointer-events:none;border-radius:2px;`;document.body.appendChild(el);const x=(Math.random()-.5)*innerWidth*.9,y=-(Math.random()*innerHeight*.8+100);el.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${x}px,${y+innerHeight}px) rotate(${Math.random()*900}deg)`,opacity:0}],{duration:1500+Math.random()*1200,easing:'cubic-bezier(.1,.7,.3,1)'}).onfinish=()=>el.remove()}}
showPage(0);