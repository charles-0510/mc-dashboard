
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
