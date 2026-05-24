
(function(){
  const saved = localStorage.getItem('paypoint-cosmic-tone');
  if(saved) document.documentElement.dataset.tone = saved;
})();
function toggleMega(){
  const mega=document.getElementById('mega');
  if(mega) mega.classList.toggle('open');
}
function toggleTheme(){
  const html=document.documentElement;
  const next=html.dataset.tone==='light'?'dark':'light';
  html.dataset.tone=next;
  localStorage.setItem('paypoint-cosmic-tone',next);
}
function toggleFilter(id){
  const el=document.getElementById(id);
  if(el) el.classList.toggle('open');
}
document.addEventListener('keydown',(e)=>{
  const meta=e.metaKey||e.ctrlKey;
  if(meta && e.key.toLowerCase()==='k') { e.preventDefault(); toggleMega(); }
  if(e.key==='Escape') { const mega=document.getElementById('mega'); if(mega) mega.classList.remove('open'); }
});
document.addEventListener('click',(e)=>{
  const mega=document.getElementById('mega');
  if(!mega) return;
  const isButton=e.target.closest('[onclick*="toggleMega"]');
  if(mega.classList.contains('open') && !mega.contains(e.target) && !isButton) mega.classList.remove('open');
});
(function canvasStars(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c=document.createElement('canvas');
  c.className='cosmos-canvas';
  document.body.prepend(c);
  const ctx=c.getContext('2d');
  let w=0,h=0,dpr=1,stars=[];
  function resize(){
    dpr=Math.min(window.devicePixelRatio||1,2); w=innerWidth; h=innerHeight;
    c.width=w*dpr; c.height=h*dpr; c.style.width=w+'px'; c.style.height=h+'px'; ctx.setTransform(dpr,0,0,dpr,0,0);
    const count=Math.min(150,Math.floor(w*h/10500));
    stars=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.7+.35,v:Math.random()*.22+.05,a:Math.random()*.7+.18}));
  }
  function tick(){
    ctx.clearRect(0,0,w,h);
    for(const s of stars){
      s.y+=s.v; if(s.y>h+10){s.y=-10;s.x=Math.random()*w}
      ctx.globalAlpha=s.a*(.65+.35*Math.sin(Date.now()/700+s.x));
      ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2); ctx.fillStyle='#9BEFFF'; ctx.fill();
    }
    ctx.globalAlpha=1; requestAnimationFrame(tick);
  }
  addEventListener('resize',resize,{passive:true}); resize(); tick();
})();
(function reveals(){
  const items=[...document.querySelectorAll('.panel,.kpi,.statusbox,.headline')];
  items.forEach(el=>el.classList.add('reveal'));
  const io=new IntersectionObserver((entries)=>entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.12});
  items.forEach(el=>io.observe(el));
})();
