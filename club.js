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

const albums = document.querySelector('#albums');
if (albums) {
  const covers = [...albums.children];
  const controls = document.querySelector('#photos .browse');
  const [back, forward] = controls.children;
  controls.hidden = false;

  function updateArrows() {
    back.disabled = albums.scrollLeft <= 1;
    forward.disabled = albums.scrollLeft + albums.clientWidth >= albums.scrollWidth - 1;
  }
  function scrollAlbums(direction) {
    const gap = parseFloat(getComputedStyle(albums).columnGap);
    const step = covers[1].offsetWidth + gap;
    albums.scrollBy({ left: direction * Math.floor((albums.clientWidth + gap + 1) / step) * step });
  }
  back.addEventListener('click', () => scrollAlbums(-1));
  forward.addEventListener('click', () => scrollAlbums(1));
  albums.addEventListener('scroll', updateArrows, { passive: true });
  window.addEventListener('resize', updateArrows);
  updateArrows();

  const viewer = document.querySelector('#viewer');
  if (viewer?.showModal) {
    const frame = viewer.querySelector('.frame img');
    const source = viewer.querySelector('.text-link');
    const [previous, next] = viewer.querySelectorAll('.browse button');
    let index = 0;

    function showPhoto(position) {
      index = (position + covers.length) % covers.length;
      const cover = covers[index];
      const thumb = cover.querySelector('img');
      frame.alt = thumb.alt;
      frame.src = thumb.src;
      // Only request the photographer's full preview after the visitor opens it.
      if (cover.dataset.preview) {
        const preview = new Image();
        preview.referrerPolicy = 'no-referrer';
        preview.onload = () => {
          if (viewer.open && covers[index] === cover) frame.src = preview.src;
        };
        preview.src = cover.dataset.preview;
      }
      viewer.querySelector('h3').textContent = cover.querySelector('strong').textContent;
      viewer.querySelector('.caption div span').textContent = cover.querySelector('span').textContent;
      source.href = cover.href;
      source.querySelector('span').textContent = cover.dataset.preview ? 'Full album' : 'Bluesky profile';
    }

    for (const link of [...covers, ...list.querySelectorAll('a[href^="#photo-"]')]) {
      const cover = link.hash ? document.getElementById(link.hash.slice(1)) : link;
      link.setAttribute('aria-haspopup', 'dialog');
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        showPhoto(covers.indexOf(cover));
        viewer.showModal();
      });
    }
    previous.addEventListener('click', () => showPhoto(index - 1));
    next.addEventListener('click', () => showPhoto(index + 1));
    viewer.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') showPhoto(index - 1);
      if (event.key === 'ArrowRight') showPhoto(index + 1);
    });
    viewer.addEventListener('click', event => {
      if (event.target === viewer) viewer.close();
    });
  }
}
