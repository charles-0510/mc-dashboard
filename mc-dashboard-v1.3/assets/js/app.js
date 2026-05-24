
(function(){
 const html=document.documentElement;
 const saved=localStorage.getItem('pp-theme')||'dark'; html.dataset.theme=saved;
 const collapsed=localStorage.getItem('pp-sidebar-collapsed')==='1';
 if(collapsed) document.body.classList.add('sidebar-collapsed');
 function sync(){
  document.querySelectorAll('[data-theme-label]').forEach(e=>e.textContent=html.dataset.theme==='dark'?'Dark':'Light');
  document.querySelectorAll('[data-theme-icon]').forEach(e=>e.textContent=html.dataset.theme==='dark'?'☾':'☀');
  document.querySelectorAll('[data-collapse-icon]').forEach(e=>e.textContent=document.body.classList.contains('sidebar-collapsed')?'›':'‹');
 }
 window.toggleTheme=function(){html.dataset.theme=html.dataset.theme==='dark'?'light':'dark';localStorage.setItem('pp-theme',html.dataset.theme);sync();}
 window.toggleFilter=function(id){const el=document.getElementById(id||'filterPanel'); if(el) el.classList.toggle('open');}
 window.toggleSidebarRail=function(){document.body.classList.toggle('sidebar-collapsed');localStorage.setItem('pp-sidebar-collapsed',document.body.classList.contains('sidebar-collapsed')?'1':'0');sync();}
 window.toggleMobileSidebar=function(){document.querySelector('.sidebar')?.classList.toggle('open')}
 window.toggleSidebar=window.toggleMobileSidebar;
 window.logout=function(){alert('Logout placeholder — connect your sign-out API here.');}
 document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();alert('Command search placeholder — connect your global search here.')}});
 document.addEventListener('DOMContentLoaded',sync);sync();
})();
