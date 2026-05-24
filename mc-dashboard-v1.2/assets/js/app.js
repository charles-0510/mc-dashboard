
(function(){
 const html=document.documentElement;
 const saved=localStorage.getItem('pp-theme')||'dark'; html.dataset.theme=saved;
 function sync(){document.querySelectorAll('[data-theme-label]').forEach(e=>e.textContent=html.dataset.theme==='dark'?'Dark':'Light');document.querySelectorAll('[data-theme-icon]').forEach(e=>e.textContent=html.dataset.theme==='dark'?'☾':'☀');}
 window.toggleTheme=function(){html.dataset.theme=html.dataset.theme==='dark'?'light':'dark';localStorage.setItem('pp-theme',html.dataset.theme);sync();}
 window.toggleFilter=function(id){const el=document.getElementById(id||'filterPanel'); if(el) el.classList.toggle('open');}
 window.toggleSidebar=function(){document.querySelector('.sidebar')?.classList.toggle('open')}
 document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();alert('Command search placeholder — connect your global search here.')}});
 document.addEventListener('DOMContentLoaded',sync);
 sync();
})();
