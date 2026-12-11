document.addEventListener('DOMContentLoaded',()=>{const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');if(toggle&&nav){toggle.addEventListener('click',()=>{let open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Close ✕':'Menu ☰'});}const grid=document.getElementById('product-grid');if(grid){const cards=[...grid.querySelectorAll('[data-category]')],search=document.getElementById('search'),category=document.getElementById('category'),sort=document.getElementById('sort'),count=document.getElementById('result-count'),empty=document.getElementById('empty-state');const filter=()=>{let q=search.value.trim().toLowerCase(),cat=category.value;let matches=cards.filter(c=>(cat==='all'||c.dataset.category===cat)&&c.dataset.search.includes(q));matches.sort((a,b)=>sort.value==='price-asc'?Number(a.dataset.price)-Number(b.dataset.price):sort.value==='price-desc'?Number(b.dataset.price)-Number(a.dataset.price):Number(a.dataset.order)-Number(b.dataset.order));cards.forEach(c=>c.hidden=true);matches.forEach(c=>{c.hidden=false;grid.appendChild(c)});count.textContent=`Showing ${matches.length} of ${cards.length} demo items`;empty.hidden=matches.length!==0;};[search,category,sort].forEach(el=>el.addEventListener(el===search?'input':'change',filter));filter();}document.querySelectorAll('[data-demo-action]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();alert('This is a demonstration listing. No real items are available or transactions are supported.');}));const form=document.getElementById('contact-form');if(form){form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;document.getElementById('form-status').textContent='Demo only: your message has not been sent or stored. Please do not submit personal information.';form.reset();});}document.querySelectorAll('[data-track]').forEach(el=>el.addEventListener('click',()=>{if(typeof window.gtag==='function'&&window.ECOSWAP_GA4_ENABLED){window.gtag('event',el.dataset.track,{page_location:location.href});}}));});

/* DMIP Part C - Additional GA4 Event Tracking */

document.addEventListener('DOMContentLoaded', function () {

  function trackEvent(eventName, parameters = {}) {
    if (
      typeof window.gtag === 'function' &&
      window.ECOSWAP_GA4_ENABLED
    ) {
      window.gtag('event', eventName, parameters);
    }
  }

  const search = document.getElementById('search');

  if (search) {
    let searchTimer;

    search.addEventListener('input', function () {
      clearTimeout(searchTimer);

      searchTimer = setTimeout(function () {
        if (search.value.trim()) {
          trackEvent('search_used');
        }
      }, 1000);
    });
  }

  const category = document.getElementById('category');

  if (category) {
    category.addEventListener('change', function () {
      trackEvent('filter_used', {
        item_category: category.value
      });
    });
  }

  document.querySelectorAll('[data-demo-action]')
    .forEach(function (item) {
      item.addEventListener('click', function () {
        trackEvent('demo_item_click');
      });
    });

  document.querySelectorAll('a[href="contact.html"]')
    .forEach(function (link) {
      link.addEventListener('click', function () {
        trackEvent('contact_click');
      });
    });

});
