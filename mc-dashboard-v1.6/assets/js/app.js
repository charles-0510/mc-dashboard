
function toggleMega(){document.getElementById('mega').classList.toggle('open')}
function toggleTheme(){const html=document.documentElement;const next=html.dataset.tone==='light'?'dark':'light';html.dataset.tone=next;localStorage.setItem('pp-nexus-tone',next);document.querySelectorAll('[data-theme-label]').forEach(x=>x.textContent=next==='light'?'Contrast':'Dark')}
function toggleFilter(){const f=document.getElementById('filterPanel'); if(f) f.classList.toggle('open')}
(function(){const saved=localStorage.getItem('pp-nexus-tone')||'dark';document.documentElement.dataset.tone=saved;document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();toggleMega()}})})();
