(() => {
  'use strict';
  const root = document.documentElement;
  const header = document.querySelector('.site-header');
  const home = document.querySelector('main.home');
  let pendingFrame = false;

  const navToggle = header?.querySelector('.nav-toggle');
  if (navToggle) {
    const mobileNav = window.matchMedia('(max-width: 600px)');
    const setNavOpen = open => {
      navToggle.setAttribute('aria-expanded', String(open));
      header.classList.toggle('nav-open', open);
    };
    header.classList.add('nav-ready');
    navToggle.hidden = false;
    navToggle.addEventListener('click', () => setNavOpen(navToggle.getAttribute('aria-expanded') !== 'true'));
    header.querySelector('nav').addEventListener('click', event => {
      if (event.target.closest('a')) setNavOpen(false);
    });
    document.addEventListener('click', event => {
      if (!header.contains(event.target)) setNavOpen(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setNavOpen(false);
        navToggle.focus();
      }
    });
    mobileNav.addEventListener('change', () => setNavOpen(false));
  }

  // All content stays readable without JavaScript; filters are enabled on setup.
  document.querySelectorAll('.publications').forEach(publications => {
    const legend = publications.previousElementSibling?.previousElementSibling;
    if (!legend?.matches('.publication-legend')) return;
    const announcement = publications.previousElementSibling;
    const buttons = [...legend.querySelectorAll('[data-filter]')];
    const groups = [...publications.querySelectorAll('.publication-group')];
    let selected = 'all';
    const filter = (area, announce = true) => {
      selected = area;
      let total = 0;
      groups.forEach(group => {
        let visible = 0;
        group.querySelectorAll('.publication-entry').forEach(card => {
          const show = area === 'all' || card.dataset.area === area;
          card.closest('li').hidden = !show;
          if (show) visible++;
        });
        group.hidden = visible === 0;
        total += visible;
      });
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === area)));
      if (announce) announcement.textContent = `${total} ${total === 1 ? 'paper' : 'papers'} shown. ${area === 'all' ? 'All research areas.' : buttons.find(b => b.dataset.filter === area).textContent.trim() + '.'}`;
      scheduleUpdate();
    };
    buttons.forEach(button => {
      button.hidden = false;
      button.addEventListener('click', () => filter(button.dataset.filter === selected ? 'all' : button.dataset.filter));
    });
    legend.querySelector('.all-areas').hidden = false;
    legend.querySelectorAll('.filter-label').forEach(label => { label.hidden = true; });
    filter('all', false);
  });

  // Keep navigation aligned with the section being read.
  const navigation = home ? [...document.querySelectorAll('.site-header nav a')].map(link => {
    const url = new URL(link.href, window.location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname) return null;
    const target = url.hash ? document.getElementById(decodeURIComponent(url.hash.slice(1))) : document.getElementById('intro-title');
    return target ? { link, target } : null;
  }).filter(Boolean) : [];
  function update() {
    pendingFrame = false;
    const headerHeight = header?.getBoundingClientRect().height || 0;
    root.style.setProperty('--header-offset', `${headerHeight + 24}px`);
    let current = navigation[0];
    navigation.forEach(item => {
      if (item.target.getBoundingClientRect().top <= headerHeight + 56) current = item;
    });
    navigation.forEach(item => {
      if (item === current) item.link.setAttribute('aria-current', 'location');
      else item.link.removeAttribute('aria-current');
    });
  }
  function scheduleUpdate() {
    if (!pendingFrame) {
      pendingFrame = true;
      requestAnimationFrame(update);
    }
  }
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
  window.addEventListener('load', scheduleUpdate, { once: true });
  if (header && 'ResizeObserver' in window) new ResizeObserver(scheduleUpdate).observe(header);
  update();

  document.querySelectorAll('.earlier-news').forEach(details => {
    details.addEventListener('toggle', scheduleUpdate);
  });
})();
