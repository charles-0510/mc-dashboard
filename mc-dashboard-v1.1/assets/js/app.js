(function(){
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('paypoint-theme');
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  root.dataset.theme = savedTheme || (prefersLight ? 'light' : 'dark');

  function addThemeToggle(){
    document.querySelectorAll('.top-actions').forEach(actions=>{
      if(actions.querySelector('.theme-toggle')) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'theme-toggle';
      btn.setAttribute('aria-label','Toggle dark mode');
      btn.setAttribute('title','Dark / Light mode');
      btn.innerHTML = '<span>🌙</span><span>☀️</span>';
      const avatar = actions.querySelector('.avatar');
      actions.insertBefore(btn, avatar || null);
      btn.addEventListener('click',()=>{
        root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('paypoint-theme', root.dataset.theme);
      });
    });
  }

  function enhanceTables(){
    document.querySelectorAll('table').forEach(table=>{
      if(!table.parentElement.classList.contains('table-wrap')){
        const wrap = document.createElement('div');
        wrap.className = 'table-wrap';
        table.parentNode.insertBefore(wrap, table);
        wrap.appendChild(table);
      }
    });
  }

  document.querySelectorAll('[data-copy]').forEach(btn=>btn.addEventListener('click',()=>navigator.clipboard&&navigator.clipboard.writeText(btn.dataset.copy)));
  addThemeToggle();
  enhanceTables();
})();


// Patch v3: collapsible filter panels
(function(){
  function setupFilterToggles(){
    document.querySelectorAll('[data-filter-toggle]').forEach(btn=>{
      const selector = btn.getAttribute('data-filter-toggle');
      const panel = document.querySelector(selector);
      if(!panel) return;
      const sync=()=>{ btn.textContent = panel.classList.contains('is-collapsed') ? 'Show filter' : 'Hide filter'; btn.setAttribute('aria-expanded', String(!panel.classList.contains('is-collapsed'))); };
      sync();
      btn.addEventListener('click',()=>{ panel.classList.toggle('is-collapsed'); sync(); });
    });
  }
  setupFilterToggles();
})();
