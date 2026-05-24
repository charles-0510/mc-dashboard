
(function(){
  const saved = localStorage.getItem('paypoint-v8-tone');
  if(saved) document.documentElement.dataset.tone = saved;
})();
function toggleMega(){ const mega=document.getElementById('mega'); if(mega) mega.classList.toggle('open'); }
function toggleTheme(){
  const html=document.documentElement;
  const next=html.dataset.tone==='dark'?'light':'dark';
  html.dataset.tone=next;
  localStorage.setItem('paypoint-v8-tone',next);
}
function toggleFilter(id='filterPanel'){
  const el=document.getElementById(id) || document.querySelector('.filter-panel');
  if(el) el.classList.toggle('open');
}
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
document.addEventListener('DOMContentLoaded',()=>{
  const statusMap={
    'succeeded':'success','success':'success','active':'success','completed':'success','approved':'success',
    'failed':'danger','error':'danger','rejected':'danger','inactive':'danger',
    'processing':'warning','pending':'warning','waiting':'warning',
    'live':'info','enabled':'info'
  };
  document.querySelectorAll('td').forEach(td=>{
    const raw=td.textContent.trim();
    const key=raw.toLowerCase();
    if(statusMap[key] && !td.querySelector('.badge')){
      td.innerHTML=`<span class="badge ${statusMap[key]}">${raw}</span>`;
    }
  });
});


// PayPoint V9 — UX motion layer
(function(){
  const old = localStorage.getItem('paypoint-v8-tone');
  const saved = localStorage.getItem('paypoint-v9-tone') || old;
  if(saved) document.documentElement.dataset.tone = saved;
})();
const __oldToggleTheme = window.toggleTheme;
window.toggleTheme = function(){
  const html=document.documentElement;
  const next=html.dataset.tone==='dark'?'light':'dark';
  html.dataset.tone=next;
  localStorage.setItem('paypoint-v9-tone',next);
  localStorage.setItem('paypoint-v8-tone',next);
  showToast(next==='dark'?'Dark data mode enabled':'Light data mode enabled');
};
function showToast(message){
  const existing=document.querySelector('.v9-toast'); if(existing) existing.remove();
  const el=document.createElement('div'); el.className='v9-toast'; el.innerHTML=`<b>V9</b> · ${message}`; document.body.appendChild(el);
  setTimeout(()=>{ el.style.opacity='0'; el.style.transform='translateY(20px)'; setTimeout(()=>el.remove(),260); },2200);
}
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('.panel,.kpi,.statusbox,.tabs,.filter-panel,.headline,.quickpanel').forEach((el,i)=>{
    el.classList.add('reveal'); el.style.transitionDelay = Math.min(i*38, 260)+'ms';
  });
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{ if(entry.isIntersecting){ entry.target.classList.add('in'); io.unobserve(entry.target); }});
  },{threshold:.08});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  document.querySelectorAll('.btn,.iconbtn,.navchip,.tab').forEach(btn=>{
    btn.addEventListener('pointerdown',e=>{
      const r=btn.getBoundingClientRect(); const s=document.createElement('span'); s.className='ripple';
      s.style.left=(e.clientX-r.left)+'px'; s.style.top=(e.clientY-r.top)+'px'; btn.appendChild(s); setTimeout(()=>s.remove(),700);
    });
  });

  document.querySelectorAll('.kpi strong,.statusbox b').forEach(el=>{
    const raw=el.textContent.trim(); const match=raw.match(/^([0-9][0-9,.]*)(.*)$/); if(!match) return;
    const end=parseFloat(match[1].replace(/,/g,'')); if(!isFinite(end) || end>100000000) return;
    const suffix=match[2]; const decimals=(match[1].split('.')[1]||'').length; const start=performance.now();
    const dur=900; function tick(now){ const p=Math.min(1,(now-start)/dur); const eased=1-Math.pow(1-p,3); const val=end*eased;
      el.textContent=val.toLocaleString('en-US',{maximumFractionDigits:decimals,minimumFractionDigits:decimals})+suffix;
      if(p<1) requestAnimationFrame(tick); else el.textContent=raw;
    } requestAnimationFrame(tick);
  });

  const path=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.topnav .navchip').forEach(a=>{
    const href=a.getAttribute('href')||''; const last=href.split('/').pop();
    if(last===path){ document.querySelectorAll('.topnav .navchip').forEach(x=>x.classList.remove('active')); a.classList.add('active'); }
  });

  document.querySelectorAll('[onclick*="toggleFilter"]').forEach(btn=>{
    btn.setAttribute('aria-expanded','false');
    btn.addEventListener('click',()=>setTimeout(()=>{
      const panel=document.querySelector('.filter-panel'); const open=!!panel?.classList.contains('open');
      btn.setAttribute('aria-expanded',String(open));
      if(/filter/i.test(btn.textContent)) btn.textContent = open ? 'Hide filter' : 'Show filter';
    },0));
  });
});
