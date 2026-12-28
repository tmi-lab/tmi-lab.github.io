// Theme button, phone menu, current section in the menu, and the publication topics.
(function () {
  const root = document.documentElement;

  const theme = document.querySelector('.theme');
  const showTheme = () => theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  showTheme();
  theme.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) { }
    showTheme();
  });

  const menu = document.querySelector('.menu');
  const nav = document.getElementById('nav');
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
  };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
  });

  const links = [...nav.querySelectorAll('a')];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const link = links.find((a) => a.hash === '#' + entry.target.id);
      if (entry.isIntersecting) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-35% 0px -64% 0px' });
  links.forEach((a) => spy.observe(document.querySelector(a.hash)));

  // Topic buttons above the publications. All years open while a topic is chosen.
  const filter = document.querySelector('.filter');
  const years = [...document.querySelectorAll('.year')];
  const wasOpen = years.map((year) => year.open);
  const status = document.getElementById('filter-status');
  filter.hidden = false;
  filter.addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (!button) return;
    const topic = button.dataset.topic;
    filter.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    years.forEach((year, i) => {
      let shown = 0;
      year.querySelectorAll('li').forEach((item) => {
        item.hidden = topic !== 'all' && !item.dataset.topics.split(' ').includes(topic);
        if (!item.hidden) shown += 1;
      });
      year.hidden = shown === 0;
      year.open = topic === 'all' ? wasOpen[i] : true;
    });
    status.textContent = 'Showing ' + button.textContent;
  });
})();
