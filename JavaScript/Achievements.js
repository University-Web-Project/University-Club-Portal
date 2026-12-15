/* ==========================================================
   Achievements.js
   1. The achievements
   2. Helpers: icons, badge colours, small builders
   3. The numbers at the top of the page
   4. The four highlighted cards
   5. The category chips
   6. The honours list and the filter
   7. The mobile menu
   ========================================================== */

/* ---------- 1. The achievements ---------- */

/* One object per achievement. Add one here and the stats, the
   chips, the counts and the list all follow by themselves.

   year         the year the result was recorded
   title        the achievement
   place        the result, shown as a badge
   club         the club or team that won it
   description  one line about what was won
   category     one of the categories in CATEGORY_ORDER
   scope        National, International or University
   hackathon    true when the result came from a hackathon or sprint
   icon         trophy, medal, star, heart or flag
   featured     true for the four highlighted cards */
const achievements = [
  {
    year: 2026,
    title: 'National robotics day',
    place: '2nd place',
    club: 'Mechatronics club',
    description: 'Second of 42 teams from 11 universities in a 24-hour build of a maze-solving robot.',
    category: 'Competitions',
    scope: 'National',
    hackathon: true,
    icon: 'trophy',
    featured: true
  },
  {
    year: 2026,
    title: 'Cairo university hackathon',
    place: '1st place',
    club: 'Tech Innovators',
    description: 'A 36-hour build of a lost-and-found app for campus, first of 60 teams.',
    category: 'Competitions',
    scope: 'National',
    hackathon: true,
    icon: 'flag',
    featured: false
  },
  {
    year: 2026,
    title: 'Smart campus hackathon',
    place: '3rd place',
    club: 'IoT club',
    description: 'Seat sensors that cut the library search down to one tap on a phone.',
    category: 'Competitions',
    scope: 'National',
    hackathon: true,
    icon: 'trophy',
    featured: false
  },
  {
    year: 2026,
    title: 'Faculty sports day relay',
    place: 'Winner',
    club: 'Campus run club',
    description: 'Took the 4 x 400 m relay with 24 teams entered across the faculty.',
    category: 'Sports',
    scope: 'University',
    hackathon: false,
    icon: 'medal',
    featured: false
  },
  {
    year: 2025,
    title: 'Best student initiative',
    place: 'Winner',
    club: 'Portal team',
    description: 'A faculty award for rebuilding club discovery for 3,200 students in one semester.',
    category: 'Awards',
    scope: 'National',
    hackathon: false,
    icon: 'medal',
    featured: true
  },
  {
    year: 2025,
    title: 'Google Developer challenge',
    place: 'Top 10',
    club: 'CS students',
    description: 'Two students reached the MENA top ten with an accessibility tool now used by three faculties.',
    category: 'Competitions',
    scope: 'International',
    hackathon: true,
    icon: 'star',
    featured: true
  },
  {
    year: 2025,
    title: 'Arab collegiate programming contest',
    place: 'Honourable mention',
    club: 'Competitive programming',
    description: 'Ranked 14th of 78 teams in the regional round, our best result so far.',
    category: 'Competitions',
    scope: 'International',
    hackathon: false,
    icon: 'star',
    featured: false
  },
  {
    year: 2025,
    title: 'Cybersecurity capture the flag',
    place: '2nd place',
    club: 'Cyber security club',
    description: 'Second of 31 teams in the national student CTF, with 9 of 12 challenges solved.',
    category: 'Competitions',
    scope: 'National',
    hackathon: true,
    icon: 'flag',
    featured: false
  },
  {
    year: 2024,
    title: 'Community impact award',
    place: 'Winner',
    club: 'Community service',
    description: '1,200 tutoring hours delivered across six public schools in one year.',
    category: 'Community',
    scope: 'National',
    hackathon: false,
    icon: 'heart',
    featured: true
  },
  {
    year: 2024,
    title: 'Inter-university debate cup',
    place: 'Finalist',
    club: 'Debate society',
    description: 'Four rounds undefeated before the final against Cairo University.',
    category: 'Competitions',
    scope: 'National',
    hackathon: false,
    icon: 'medal',
    featured: false
  },
  {
    year: 2024,
    title: 'AI for good hackathon',
    place: '1st place',
    club: 'AI society',
    description: 'A sign language translator trained on 4,000 local clips in one weekend.',
    category: 'Competitions',
    scope: 'International',
    hackathon: true,
    icon: 'trophy',
    featured: false
  },
  {
    year: 2024,
    title: 'Inter-faculty football league',
    place: 'Winner',
    club: 'Football team',
    description: 'Unbeaten in seven matches, with the league top scorer in our squad.',
    category: 'Sports',
    scope: 'University',
    hackathon: false,
    icon: 'medal',
    featured: false
  },
  {
    year: 2023,
    title: 'Green campus hackathon',
    place: 'Finalist',
    club: 'Environmental club',
    description: 'A recycling route planner tested on two faculties in one weekend.',
    category: 'Competitions',
    scope: 'National',
    hackathon: true,
    icon: 'star',
    featured: false
  },
  {
    year: 2023,
    title: 'Club check-in design sprint',
    place: '1st place',
    club: 'Design circle',
    description: 'A 48-hour sprint on a one-tap check-in flow, first of 18 teams.',
    category: 'Competitions',
    scope: 'University',
    hackathon: true,
    icon: 'trophy',
    featured: false
  },
  {
    year: 2023,
    title: 'Best club of the year',
    place: 'Winner',
    club: 'Student affairs',
    description: 'Awarded for the highest member retention across the faculty.',
    category: 'Awards',
    scope: 'University',
    hackathon: false,
    icon: 'star',
    featured: false
  },
  {
    year: 2023,
    title: 'Graduation project of the year',
    place: 'Winner',
    club: 'Software development department',
    description: 'A campus navigation app for six buildings, chosen from 40 projects.',
    category: 'Academic',
    scope: 'University',
    hackathon: false,
    icon: 'star',
    featured: false
  },
  {
    year: 2022,
    title: 'Accessibility hackathon',
    place: '1st place',
    club: 'Design circle',
    description: 'A screen-reader audit tool for faculty sites, first of 14 teams in 24 hours.',
    category: 'Community',
    scope: 'University',
    hackathon: true,
    icon: 'heart',
    featured: false
  },
  {
    year: 2022,
    title: 'Health data hackathon',
    place: '2nd place',
    club: 'Data science club',
    description: 'A clinic waiting-time dashboard built from two years of anonymised records.',
    category: 'Competitions',
    scope: 'National',
    hackathon: true,
    icon: 'trophy',
    featured: false
  },
  {
    year: 2022,
    title: 'Open source sprint',
    place: 'Selected',
    club: 'Open Source Club',
    description: 'Six pull requests merged into the faculty open course-notes project in one sprint.',
    category: 'Technical',
    scope: 'University',
    hackathon: true,
    icon: 'flag',
    featured: false
  },
  {
    year: 2021,
    title: 'Chess league, first season',
    place: 'Winner',
    club: 'Chess Masters',
    description: 'Won the first inter-faculty chess league, 6.5 points from eight boards.',
    category: 'Competitions',
    scope: 'University',
    hackathon: false,
    icon: 'medal',
    featured: false
  },
  {
    year: 2021,
    title: 'Cloud skills challenge',
    place: 'Top 10',
    club: 'Cloud club',
    description: 'Five members finished in the top ten of the faculty cloud skills challenge.',
    category: 'Technical',
    scope: 'University',
    hackathon: true,
    icon: 'flag',
    featured: false
  },
  {
    year: 2021,
    title: 'Student activity report of the year',
    place: 'Winner',
    club: 'Student affairs',
    description: 'Chosen from 48 clubs for the clearest annual report on members and spending.',
    category: 'Awards',
    scope: 'University',
    hackathon: false,
    icon: 'star',
    featured: false
  },
  {
    year: 2020,
    title: 'First robotics lab opened',
    place: 'Milestone',
    club: 'Engineering faculty',
    description: 'A 40 square metre lab with three 3D printers, built with a faculty grant.',
    category: 'Milestones',
    scope: 'University',
    hackathon: false,
    icon: 'flag',
    featured: false
  },
  {
    year: 2020,
    title: 'Research datathon',
    place: '3rd place',
    club: 'Data science club',
    description: 'Third of 21 teams in a 48-hour datathon on campus energy use.',
    category: 'Academic',
    scope: 'University',
    hackathon: true,
    icon: 'star',
    featured: false
  },
  {
    year: 2019,
    title: 'Volunteer tutoring programme',
    place: 'Milestone',
    club: 'Community service',
    description: 'A weekly programme that has run every semester since, with 40 tutors a year.',
    category: 'Community',
    scope: 'University',
    hackathon: false,
    icon: 'heart',
    featured: false
  },
  {
    year: 2019,
    title: 'Faculty programming contest',
    place: 'Winner',
    club: 'Competitive programming',
    description: 'First of 24 teams, and the youngest squad in the final round.',
    category: 'Academic',
    scope: 'University',
    hackathon: true,
    icon: 'trophy',
    featured: false
  },
  {
    year: 2018,
    title: 'Club portal launched',
    place: 'Milestone',
    club: 'Portal team',
    description: 'The first version of this portal went live with six clubs and one shared calendar.',
    category: 'Milestones',
    scope: 'University',
    hackathon: false,
    icon: 'flag',
    featured: false
  }
];

/* The chips, in the order they should appear. */
const CATEGORY_ORDER = [
  'Competitions',
  'Awards',
  'Academic',
  'Community',
  'Technical',
  'Sports',
  'Milestones'
];

/* ---------- 2. Helpers ---------- */

/* A small drawing for each kind of achievement. */
const ICONS = {
  trophy:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"/><path d="M8 5H5v2a3 3 0 0 0 3 3"/><path d="M16 5h3v2a3 3 0 0 1-3 3"/><path d="M12 13v4"/><path d="M10 17h4l1 3H9l1-3Z"/></svg>',
  medal:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="5"/><path d="m8.5 10.5-2.5-6h3l2 4"/><path d="m15.5 10.5 2.5-6h-3l-2 4"/><path d="m12 13 .9 1.8 2 .3-1.4 1.4.3 2-1.8-1-1.8 1 .3-2-1.4-1.4 2-.3L12 13Z"/></svg>',
  star:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8L12 3.5Z"/></svg>',
  heart:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 4.7-7 9-7 9Z"/></svg>',
  flag:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 21V4"/><path d="M6 5h11l-2.5 4L17 13H6"/></svg>'
};

/* The badge colour follows the result: a win is amber, a top-ten
   finish or a selection is blue, a final or a mention is grey, and
   a milestone is green. */
const RESULT_TONES = {
  '1st place': 'warning',
  '2nd place': 'warning',
  '3rd place': 'warning',
  Winner: 'warning',
  'Top 10': 'info',
  Selected: 'info',
  Finalist: 'neutral',
  'Honourable mention': 'neutral',
  Milestone: 'success'
};

function toneFor(place) {
  return RESULT_TONES[place] || 'neutral';
}

/* <span class="badge badge--warning">Winner</span> */
function createBadge(text, tone) {
  const badge = document.createElement('span');
  badge.className = 'badge badge--' + tone;
  badge.textContent = text;
  return badge;
}

/* <span class="cat-tag">Competitions</span> */
function createCategoryTag(category) {
  const tag = document.createElement('span');
  tag.className = 'cat-tag';
  tag.textContent = category;
  return tag;
}

function createIconTile(name) {
  const tile = document.createElement('span');
  tile.className = 'icon-tile';
  tile.setAttribute('aria-hidden', 'true');
  tile.innerHTML = ICONS[name] || ICONS.star;
  return tile;
}

/* ---------- 3. The numbers at the top of the page ---------- */

function renderStats() {
  const years = achievements.map(function (item) {
    return item.year;
  });

  document.getElementById('statTotal').textContent = achievements.length;
  document.getElementById('statNational').textContent = achievements.filter(function (item) {
    return item.scope === 'National';
  }).length;
  document.getElementById('statInternational').textContent = achievements.filter(function (item) {
    return item.scope === 'International';
  }).length;
  document.getElementById('statHackathon').textContent = achievements.filter(function (item) {
    return item.hackathon;
  }).length;

  document.getElementById('awardPillText').textContent =
    achievements.length + ' awards since ' + Math.min.apply(null, years);
}

/* ---------- 4. The four highlighted cards ---------- */

function createCard(item) {
  const card = document.createElement('li');
  card.className = 'award-card';

  const top = document.createElement('div');
  top.className = 'award-card-top';
  top.appendChild(createIconTile(item.icon));
  top.appendChild(createBadge(String(item.year), toneFor(item.place)));

  const title = document.createElement('h3');
  title.textContent = item.title;

  const meta = document.createElement('p');
  meta.className = 'award-card-meta';
  const place = document.createElement('strong');
  place.textContent = item.place;
  meta.appendChild(place);
  meta.appendChild(document.createTextNode(' \u00b7 ' + item.club));

  const text = document.createElement('p');
  text.className = 'award-card-text';
  text.textContent = item.description;

  card.appendChild(top);
  card.appendChild(title);
  card.appendChild(meta);
  card.appendChild(text);
  card.appendChild(createCategoryTag(item.category));

  return card;
}

function renderHighlighted() {
  const list = document.getElementById('highlightedList');

  achievements
    .filter(function (item) {
      return item.featured;
    })
    .forEach(function (item) {
      list.appendChild(createCard(item));
    });
}

/* ---------- 5. The category chips ---------- */

const chipsBox = document.getElementById('categoryChips');
const searchInput = document.getElementById('searchInput');
const honoursList = document.getElementById('honoursList');
const resultsCount = document.getElementById('resultsCount');
const emptyState = document.getElementById('emptyState');

let activeCategory = 'All';

function countInCategory(category) {
  if (category === 'All') return achievements.length;
  return achievements.filter(function (item) {
    return item.category === category;
  }).length;
}

function createChip(label) {
  const chip = document.createElement('button');
  chip.type = 'button';
  chip.className = 'chip';
  chip.dataset.category = label;
  chip.setAttribute('aria-pressed', String(label === activeCategory));
  chip.textContent = label;

  const count = document.createElement('span');
  count.className = 'chip-count';
  count.textContent = countInCategory(label);
  chip.appendChild(count);

  chip.addEventListener('click', function () {
    setCategory(label);
  });

  return chip;
}

function renderChips() {
  chipsBox.appendChild(createChip('All'));

  CATEGORY_ORDER.forEach(function (category) {
    const hasItems = achievements.some(function (item) {
      return item.category === category;
    });
    if (hasItems) chipsBox.appendChild(createChip(category));
  });
}

function setCategory(category) {
  activeCategory = category;

  Array.prototype.forEach.call(chipsBox.children, function (chip) {
    chip.setAttribute('aria-pressed', String(chip.dataset.category === category));
  });

  renderList();
}

/* ---------- 6. The honours list and the filter ---------- */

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

  const meta = document.createElement('p');
  meta.className = 'honour-meta';
  meta.textContent = item.place + ' \u00b7 ' + item.club;

  main.appendChild(title);
  main.appendChild(meta);

  const tags = document.createElement('div');
  tags.className = 'honour-tags';
  tags.appendChild(createCategoryTag(item.category));
  tags.appendChild(createBadge(item.place, toneFor(item.place)));

  row.appendChild(year);
  row.appendChild(main);
  row.appendChild(tags);

  return row;
}

/* Does this achievement contain what the user typed? */
function matchesSearch(item, query) {
  if (query === '') return true;

  const text = [item.title, item.club, item.description, item.place, item.category, item.year]
    .join(' ')
    .toLowerCase();

  return text.indexOf(query) !== -1;
}

function visibleItems() {
  const query = searchInput.value.trim().toLowerCase();

  return achievements.filter(function (item) {
    const sameCategory = activeCategory === 'All' || item.category === activeCategory;
    return sameCategory && matchesSearch(item, query);
  });
}

function renderList() {
  const visible = visibleItems();

  honoursList.innerHTML = '';
  visible.forEach(function (item) {
    honoursList.appendChild(createRow(item));
  });

  const noun = visible.length === 1 ? 'achievement' : 'achievements';
  resultsCount.textContent =
    'Showing ' + visible.length + ' of ' + achievements.length + ' ' + noun +
    (activeCategory === 'All' ? '' : ' in ' + activeCategory);

  emptyState.hidden = visible.length > 0;
  honoursList.hidden = visible.length === 0;
}

function resetFilters() {
  searchInput.value = '';
  setCategory('All');
  searchInput.focus();
}

searchInput.addEventListener('input', renderList);
document.getElementById('emptyReset').addEventListener('click', resetFilters);

/* ---------- 7. The mobile menu ---------- */

const header = document.getElementById('siteHeader');
const navToggle = document.getElementById('navToggle');

if (header && navToggle) {
  /* The stylesheet only collapses the menu once this class is on,
     so the links stay usable if the script never runs. */
  header.classList.add('nav-ready');
  navToggle.hidden = false;

  navToggle.addEventListener('click', function () {
    const isOpen = header.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && header.classList.contains('nav-open')) {
      header.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open menu');
      navToggle.focus();
    }
  });
}

/* ---------- Start ---------- */

renderStats();
renderHighlighted();
renderChips();
renderList();

