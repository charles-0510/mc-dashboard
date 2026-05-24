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
 function showToast(text){
  let t=document.querySelector('.toast');
  if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t)}
  t.textContent=text;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200);
 }
 window.toggleTheme=function(){html.dataset.theme=html.dataset.theme==='dark'?'light':'dark';localStorage.setItem('pp-theme',html.dataset.theme);sync();showToast(html.dataset.theme==='dark'?'Dark mode enabled':'Light mode enabled')}
 window.toggleFilter=function(id){const el=document.getElementById(id||'filterPanel'); if(el) el.classList.toggle('open');}
 window.toggleSidebarRail=function(){document.body.classList.toggle('sidebar-collapsed');localStorage.setItem('pp-sidebar-collapsed',document.body.classList.contains('sidebar-collapsed')?'1':'0');sync();}
 window.toggleMobileSidebar=function(){document.querySelector('.sidebar')?.classList.toggle('open')}
 window.toggleSidebar=window.toggleMobileSidebar;
 window.logout=function(){showToast('Logout placeholder — connect your sign-out API here.');}
 function rel(path){return location.pathname.includes('/pages/')?path:'pages/'+path}
 function openCommand(){let m=document.querySelector('.command-modal'); if(!m){m=document.createElement('div');m.className='command-modal';m.innerHTML=`<div class="command-box"><input placeholder="Search pages, transactions, payouts, integration..." autofocus><div class="command-list">
   <a href="${location.pathname.includes('/pages/')?'../index.html':'index.html'}"><span>Dashboard</span><span class="command-hint">Overview</span></a>
   <a href="${rel('payin.html')}"><span>Payin Transaction</span><span class="command-hint">Collection</span></a>
   <a href="${rel('payout.html')}"><span>Payout Transaction</span><span class="command-hint">Disbursement</span></a>
   <a href="${rel('integration-basic.html')}"><span>Basic Integration</span><span class="command-hint">API keys</span></a>
   <a href="${rel('account-info.html')}"><span>Account</span><span class="command-hint">Profile</span></a>
  </div></div>`;document.body.appendChild(m);m.addEventListener('click',e=>{if(e.target===m)m.classList.remove('open')});}
  m.classList.add('open');m.querySelector('input')?.focus();}
 document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openCommand()} if(e.key==='Escape'){document.querySelector('.command-modal')?.classList.remove('open');}});
 document.addEventListener('DOMContentLoaded',()=>{
  sync();
  document.querySelector('.searchbox')?.addEventListener('click',openCommand);
  if(!document.querySelector('.page-orb')){const orb=document.createElement('div');orb.className='page-orb';document.body.appendChild(orb)}
 });
 sync();
})();
