
(function(){
  const saved = localStorage.getItem('paypoint-aurora-v7-tone');
  if(saved) document.documentElement.dataset.tone = saved;
})();
function toggleMega(){ const mega=document.getElementById('mega'); if(mega) mega.classList.toggle('open'); }
function toggleTheme(){
  const html=document.documentElement;
  const next=html.dataset.tone==='light'?'dark':'light';
  html.dataset.tone=next;
  localStorage.setItem('paypoint-aurora-v7-tone',next);
}
function toggleFilter(id){ const el=document.getElementById(id); if(el) el.classList.toggle('open'); }
document.addEventListener('keydown',(e)=>{
  const meta=e.metaKey||e.ctrlKey;
  if(meta && e.key.toLowerCase()==='k'){ e.preventDefault(); toggleMega(); }
  if(e.key==='Escape'){ const mega=document.getElementById('mega'); if(mega) mega.classList.remove('open'); }
});
document.addEventListener('click',(e)=>{
  const mega=document.getElementById('mega'); if(!mega) return;
  const isButton=e.target.closest('[onclick*="toggleMega"]');
  if(mega.classList.contains('open') && !mega.contains(e.target) && !isButton) mega.classList.remove('open');
});
(function auroraParticles(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c=document.createElement('canvas'); c.className='cosmos-canvas'; document.body.prepend(c);
  const ctx=c.getContext('2d'); let w=0,h=0,dpr=1,dots=[];
  const palette=['#6EE7FF','#A78BFA','#FB5DBA','#FFE66D','#8CFFBA'];
  function resize(){
    dpr=Math.min(window.devicePixelRatio||1,2); w=innerWidth; h=innerHeight;
    c.width=w*dpr; c.height=h*dpr; c.style.width=w+'px'; c.style.height=h+'px'; ctx.setTransform(dpr,0,0,dpr,0,0);
    const count=Math.min(86,Math.floor(w*h/15000));
    dots=Array.from({length:count},(_,i)=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2.2+.6,vx:(Math.random()-.5)*.16,vy:(Math.random()-.5)*.16,a:Math.random()*.42+.15,c:palette[i%palette.length]}));
  }
  function tick(){
    ctx.clearRect(0,0,w,h);
    for(let i=0;i<dots.length;i++){
      const p=dots[i]; p.x+=p.vx; p.y+=p.vy;
      if(p.x<-20)p.x=w+20; if(p.x>w+20)p.x=-20; if(p.y<-20)p.y=h+20; if(p.y>h+20)p.y=-20;
      for(let j=i+1;j<dots.length;j+=9){
        const q=dots[j], dx=p.x-q.x, dy=p.y-q.y, dist=Math.hypot(dx,dy);
        if(dist<150){ctx.globalAlpha=(1-dist/150)*.09; ctx.strokeStyle=p.c; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y); ctx.stroke();}
      }
      ctx.globalAlpha=p.a*(.7+.3*Math.sin(Date.now()/650+p.x)); ctx.fillStyle=p.c; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
    }
    ctx.globalAlpha=1; requestAnimationFrame(tick);
  }
  addEventListener('resize',resize,{passive:true}); resize(); tick();
})();
(function reveals(){
  const items=[...document.querySelectorAll('.panel,.kpi,.statusbox,.headline,.tabs,.filter-panel')];
  items.forEach(el=>el.classList.add('reveal'));
  const io=new IntersectionObserver((entries)=>entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }}),{threshold:.1});
  items.forEach(el=>io.observe(el));
})();
(function cursorBloom(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const b=document.createElement('div'); b.className='cursor-bloom'; document.body.appendChild(b);
  let t; document.addEventListener('pointermove',e=>{ b.style.left=e.clientX+'px'; b.style.top=e.clientY+'px'; b.style.opacity='.55'; clearTimeout(t); t=setTimeout(()=>b.style.opacity='0',120); },{passive:true});
})();
