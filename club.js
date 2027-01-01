const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
menu.hidden = false;
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open);
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => toggleMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

const room = document.querySelector('#rec-room');
if (room?.showModal) {
  document.querySelector('#visit').addEventListener('click', event => {
    event.preventDefault();
    room.showModal();
  });
  room.addEventListener('click', event => {
    if (event.target === room) room.close();
  });
}

const links = [...nav.querySelectorAll('a[href^="#"]')];
if (links.length) {
  function updateSection() {
    const current = links.findLast(link => document.querySelector(link.hash).getBoundingClientRect().top <= 120);
    for (const link of links) {
      if (link === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll', updateSection, { passive: true });
  updateSection();
}

const list = document.querySelector('#editions');
if (list) {
  const events = [...list.children];
  const year = document.querySelector('#year');
  const order = document.querySelector('#order');
  const more = document.querySelector('.more');
  const previewSize = 6;
  const saved = history.state?.archive;
  let newest = saved?.newest ?? true;
  let expanded = saved?.expanded ?? false;

  for (const value of new Set(events.map(event => event.dataset.year))) {
    year.add(new Option(value, value));
  }
  year.value = saved?.year ?? '';
  if (!newest) list.append(...events.reverse());
  document.querySelector('.controls').hidden = false;

  function displayEvents() {
    order.querySelector('span').textContent = newest ? 'Newest first' : 'Oldest first';
    order.setAttribute('aria-label', newest ? 'Newest first. Sort oldest first' : 'Oldest first. Sort newest first');
    let count = 0;
    for (const event of events) {
      const match = !year.value || year.value === event.dataset.year;
      event.hidden = !match || (!year.value && !expanded && count >= previewSize);
      if (!event.hidden) count++;
    }
    more.hidden = !!year.value;
    more.setAttribute('aria-expanded', expanded);
    more.querySelector('span').textContent = expanded ? 'Show fewer tournaments' : `View all ${events.length} tournaments`;
    document.querySelector('#count').textContent = `Showing ${count} of ${events.length} tournaments`;
    history.replaceState({ archive: { year: year.value, newest, expanded } }, '');
  }

  year.addEventListener('change', displayEvents);
  order.addEventListener('click', () => {
    newest = !newest;
    list.append(...events.reverse());
    displayEvents();
  });
  more.addEventListener('click', () => {
    expanded = !expanded;
    displayEvents();
    if (expanded) {
      events[previewSize].querySelector('a').focus();
    } else {
      year.focus({ preventScroll: true });
      document.querySelector('#archive').scrollIntoView();
    }
  });
  displayEvents();
}
