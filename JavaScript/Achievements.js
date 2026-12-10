/* ==========================================================
   Achievements.js
   1. The data
   2. Small helpers (icons, badges, colours)
   3. The numbers at the top of the page
   4. The four highlighted cards
   5. The honours list
   6. Search and filters
   ========================================================== */

/* ---------- 1. The data ---------- */

/* One object per achievement. Add a new object and the page,
   the numbers and the filters all update by themselves. */
const achievements = [
  {
    year: 2026,
    title: 'National robotics day',
    place: '2nd place',
    category: 'Competition',
    scope: 'National',
    hackathon: false,
    club: 'Mechatronics club',
    description: 'Mechatronics club beat 42 teams from 11 universities with an autonomous robot built in eight weeks.',
    icon: 'trophy',
    featured: true
  },
  {
    year: 2026,
    title: 'Cairo university hackathon',
    place: '1st place',
    category: 'Competition',
    scope: 'National',
    hackathon: true,
    club: 'Tech Innovators',
    description: 'A 36-hour build of a lost-and-found app for campus, picked from 60 teams.',
    icon: 'flag',
    featured: false
  },
  {
    year: 2025,
    title: 'Best student initiative',
    place: 'Winner',
    category: 'Award',
    scope: 'National',
    hackathon: false,
    club: 'Portal team',
    description: 'The portal team won for rebuilding club discovery for 3,200 students in one semester.',
    icon: 'medal',
    featured: true
  },
  {
    year: 2025,
    title: 'Google Developer challenge',
    place: 'Top 10',
    category: 'Competition',
    scope: 'International',
    hackathon: false,
    club: 'CS students',
    description: 'Two CS students shipped an accessibility tool now used by three faculties.',
    icon: 'star',
    featured: true
  },
  {
    year: 2025,
    title: 'Smart campus hackathon',
    place: '3rd place',
    category: 'Competition',
    scope: 'National',
    hackathon: true,
    club: 'IoT club',
    description: 'Sensors that cut the library seat search down to a single tap on a phone.',
    icon: 'trophy',
    featured: false
  },
  {
    year: 2024,
    title: 'Community impact award',
    place: 'Winner',
    category: 'Award',
    scope: 'National',
    hackathon: false,
    club: 'Community service',
    description: '1,200 tutoring hours delivered by the community service club.',
    icon: 'heart',
    featured: true
  },
  {
    year: 2024,
    title: 'Inter-university debate cup',
    place: 'Finalist',
    category: 'Competition',
    scope: 'National',
    hackathon: false,
    club: 'Debate society',
    description: 'Four rounds undefeated before the final against Cairo University.',
    icon: 'medal',
    featured: false
  },
  {
    year: 2024,
    title: 'Arab collegiate programming contest',
    place: 'Honourable mention',
    category: 'Competition',
    scope: 'International',
    hackathon: false,
    club: 'Competitive programming',
    description: 'Ranked 14th of 78 teams in the regional round, our best result so far.',
    icon: 'star',
    featured: false
  },
  {
    year: 2023,
    title: 'AI for good hackathon',
    place: '1st place',
    category: 'Competition',
    scope: 'International',
    hackathon: true,
    club: 'AI society',
    description: 'A sign language translator trained on 4,000 local clips in one weekend.',
    icon: 'trophy',
    featured: false
  },
  {
    year: 2023,
    title: 'Best club of the year',
    place: 'Winner',
    category: 'Award',
    scope: 'National',
    hackathon: false,
    club: 'Student affairs',
    description: 'Awarded for the highest member retention across the faculty.',
    icon: 'heart',
    featured: false
  },
  {
    year: 2023,
    title: 'Cybersecurity capture the flag',
    place: '2nd place',
    category: 'Competition',
    scope: 'National',
    hackathon: true,
    club: 'Cyber security club',
    description: 'Second of 31 teams in the national student CTF.',
    icon: 'flag',
    featured: false
  },
  {
    year: 2022,
    title: 'First robotics lab opened',
    place: 'Milestone',
    category: 'Milestone',
    scope: 'University',
    hackathon: false,
    club: 'Engineering faculty',
    description: 'A 40 m2 lab with three 3D printers, built with a faculty grant.',
    icon: 'flag',
    featured: false
  },
  {
    year: 2022,
    title: 'Green campus hackathon',
    place: 'Finalist',
    category: 'Competition',
    scope: 'National',
    hackathon: true,
    club: 'Environmental club',
    description: 'A recycling route planner tested on two faculties.',
    icon: 'star',
    featured: false
  },
  {
    year: 2021,
    title: 'Club portal launched',
    place: 'Milestone',
    category: 'Milestone',
    scope: 'University',
    hackathon: false,
    club: 'Portal team',
    description: 'The first version of this portal went live with six clubs.',
    icon: 'flag',
    featured: false
  }
];

/* ---------- 2. Helpers ---------- */

/* A small drawing for each kind of achievement. */
const ICONS = {
  trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"/><path d="M8 5H5v2a3 3 0 0 0 3 3"/><path d="M16 5h3v2a3 3 0 0 1-3 3"/><path d="M12 13v4"/><path d="M10 17h4l1 3H9l1-3Z"/></svg>',
  medal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="5"/><path d="m8.5 10.5-2.5-6h3l2 4"/><path d="m15.5 10.5 2.5-6h-3l-2 4"/><path d="m12 13 .9 1.8 2 .3-1.4 1.4.3 2-1.8-1-1.8 1 .3-2-1.4-1.4 2-.3L12 13Z"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8L12 3.5Z"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 4.7-7 9-7 9Z"/></svg>',
  flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 21V4"/><path d="M6 5h11l-2.5 4L17 13H6"/></svg>'
};

/* The badge colour comes from the result itself. */
function resultTone(place) {
  if (place === 'Milestone') return 'success';
  if (place === 'Top 10') return 'info';
  if (place === 'Finalist' || place === 'Honourable mention') return 'neutral';
  return 'warning';
}

/* Build one badge: <span class="badge badge--warning">2026</span> */
function createBadge(text, tone) {
  const badge = document.createElement('span');
  badge.className = 'badge badge--' + tone;
  badge.textContent = text;
  return badge;
}

/* ---------- 3. The numbers at the top ---------- */

function countWhere(test) {
  return achievements.filter(test).length;
}

function renderStats() {
  const years = achievements.map(function (item) {
    return item.year;
  });

  document.getElementById('statTotal').textContent = achievements.length;
  document.getElementById('statNational').textContent = countWhere(function (item) {
    return item.scope === 'National';
  });
  document.getElementById('statInternational').textContent = countWhere(function (item) {
    return item.scope === 'International';
  });
  document.getElementById('statHackathon').textContent = countWhere(function (item) {
    return item.hackathon;
  });

  document.getElementById('awardPill').textContent =
    achievements.length + ' awards since ' + Math.min.apply(null, years);
}

/* ---------- 4. The four highlighted cards ---------- */

function createCard(item) {
  const card = document.createElement('li');
  card.className = 'award-card';

  const top = document.createElement('div');
  top.className = 'award-card-top';

  const tile = document.createElement('span');
  tile.className = 'icon-tile';
  tile.setAttribute('aria-hidden', 'true');
  tile.innerHTML = ICONS[item.icon] || ICONS.star;

  top.appendChild(tile);
  top.appendChild(createBadge(item.year, resultTone(item.place)));

  const title = document.createElement('h3');
  title.textContent = item.title;

  const meta = document.createElement('p');
  meta.className = 'award-card-meta';
  meta.textContent = item.place + ' · ' + item.club;

  const text = document.createElement('p');
  text.className = 'award-card-text';
  text.textContent = item.description;

  card.appendChild(top);
  card.appendChild(title);
  card.appendChild(meta);
  card.appendChild(text);

  return card;
}

function renderHighlighted() {
  const list = document.getElementById('highlightedList');
  list.innerHTML = '';

  achievements
    .filter(function (item) {
      return item.featured;
    })
    .forEach(function (item) {
      list.appendChild(createCard(item));
    });
}

/* ---------- 5. The honours list ---------- */

function createRow(item) {
  const row = document.createElement('li');
  row.className = 'honour-row';

  const year = document.createElement('span');
  year.className = 'honour-year';
  year.textContent = item.year;

  const main = document.createElement('div');
  main.className = 'honour-main';

  const title = document.createElement('h3');
  title.className = 'honour-title';
  title.textContent = item.title;

  /* the small line under the title: place, category and club,
     without saying the same word twice (a milestone is both) */
  const parts = [item.place, item.category, item.club].filter(function (part, index, all) {
    return all.indexOf(part) === index;
  });

  const meta = document.createElement('p');
  meta.className = 'honour-meta';
  meta.textContent = parts.join(' · ');

  main.appendChild(title);
  main.appendChild(meta);

  row.appendChild(year);
  row.appendChild(main);
  row.appendChild(createBadge(item.place, resultTone(item.place)));

  return row;
}

/* ---------- 6. Search and filters ---------- */

const searchInput = document.getElementById('searchInput');
const categorySelect = document.getElementById('categorySelect');
const yearSelect = document.getElementById('yearSelect');
const filterBar = document.getElementById('filterBar');
const honoursList = document.getElementById('honoursList');
const resultsCount = document.getElementById('resultsCount');
const emptyState = document.getElementById('emptyState');

/* Fill the two selects with the categories and years found in the data. */
function fillSelects() {
  const categories = [];
  const years = [];

  achievements.forEach(function (item) {
    if (!categories.includes(item.category)) categories.push(item.category);
    if (!years.includes(item.year)) years.push(item.year);
  });

  years.sort(function (a, b) {
    return b - a;
  });

  categories.forEach(function (category) {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categorySelect.appendChild(option);
  });

  years.forEach(function (year) {
    const option = document.createElement('option');
    option.value = String(year);
    option.textContent = year;
    yearSelect.appendChild(option);
  });
}

/* Does this achievement contain the words the user typed? */
function matchesSearch(item, words) {
  if (words === '') return true;

  const text = [item.title, item.club, item.description, item.place, item.category, item.year]
    .join(' ')
    .toLowerCase();

  return text.includes(words);
}

function getVisibleItems() {
  const words = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value;
  const year = yearSelect.value;

  return achievements.filter(function (item) {
    const sameCategory = category === '' || item.category === category;
    const sameYear = year === '' || String(item.year) === year;
    return matchesSearch(item, words) && sameCategory && sameYear;
  });
}

function renderList() {
  const visible = getVisibleItems();

  honoursList.innerHTML = '';
  visible.forEach(function (item) {
    honoursList.appendChild(createRow(item));
  });

  resultsCount.textContent =
    'Showing ' + visible.length + ' of ' + achievements.length + ' achievements';

  emptyState.hidden = visible.length > 0;
}

function clearFilters() {
  searchInput.value = '';
  categorySelect.value = '';
  yearSelect.value = '';
  renderList();
  searchInput.focus();
}

/* Typing and choosing re-draw the list straight away. */
searchInput.addEventListener('input', renderList);
categorySelect.addEventListener('change', renderList);
yearSelect.addEventListener('change', renderList);

/* The bar is a form, so pressing Enter must not reload the page. */
filterBar.addEventListener('submit', function (event) {
  event.preventDefault();
});

document.getElementById('clearFilters').addEventListener('click', clearFilters);
document.getElementById('emptyReset').addEventListener('click', clearFilters);

/* ---------- Start ---------- */

renderStats();
renderHighlighted();
fillSelects();
renderList();
