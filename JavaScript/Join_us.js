/* ============================================================
   JoinUs.js
   1. Fills the Field, Club and Second club lists from the chosen
      department
   2. Counts the characters in the motivation box
   3. Saves the draft while the user types, so a refresh does not
      lose it
   4. Validates the form and writes the messages into the .error
      spans
   5. Shows the confirmation with a short summary of the
      application
   6. The mobile menu
   ============================================================ */

/* Each department holds the fields and the clubs that belong to
   it. Add a new department here and the selects update by
   themselves. */
const DEPARTMENTS = {
  software: {
    fields: ['Web Development', 'Mobile Development', 'Backend & APIs', 'Game Development'],
    clubs: ['Tech Innovators', 'Open Source Club', 'Competitive Programming']
  },
  ai: {
    fields: ['Machine Learning', 'Computer Vision', 'Natural Language Processing'],
    clubs: ['AI Society', 'Robotics Club']
  },
  cyber: {
    fields: ['Penetration Testing', 'Digital Forensics', 'Network Security'],
    clubs: ['Cyber Security Club', 'CTF Team']
  },
  network: {
    fields: ['Network Administration', 'Cloud & Infrastructure', 'CCNA Track'],
    clubs: ['Networks Club', 'Cloud Club']
  },
  data: {
    fields: ['Data Analysis', 'Data Engineering', 'BI & Visualization'],
    clubs: ['Data Science Club', 'Analytics Club']
  },
  design: {
    fields: ['UI Design', 'UX Research', 'Graphic Design'],
    clubs: ['Design Circle', 'Fine Arts Club']
  }
};

const DRAFT_KEY = 'joinUsDraft';
const MOTIVATION_LIMIT = 300;

const form = document.getElementById('joinForm');
const departmentSelect = document.getElementById('department');
const fieldSelect = document.getElementById('field');
const clubSelect = document.getElementById('club');
const club2Select = document.getElementById('club2');
const motivationInput = document.getElementById('motivation');
const motivationCount = document.getElementById('motivationCount');
const successMessage = document.getElementById('successMessage');
const successSummary = document.getElementById('successSummary');

/* ---------- 1. Dependent selects ---------- */

function fillSelect(select, placeholder, options) {
  select.innerHTML = '';

  const first = document.createElement('option');
  first.value = '';
  first.textContent = placeholder;
  select.appendChild(first);

  options.forEach(function (option) {
    const item = document.createElement('option');
    item.value = option.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    item.textContent = option;
    select.appendChild(item);
  });
}

function resetDependentSelect(select, placeholder) {
  fillSelect(select, placeholder, []);
  select.disabled = true;
  select.value = '';
}

function fillFromDepartment(departmentKey, keepValues) {
  const department = DEPARTMENTS[departmentKey];

  if (!department) {
    resetDependentSelect(fieldSelect, 'Choose dept. first');
    resetDependentSelect(clubSelect, 'Choose dept. first');
    resetDependentSelect(club2Select, 'Choose dept. first');
    return;
  }

  const fieldValue = keepValues ? fieldSelect.value : '';
  const clubValue = keepValues ? clubSelect.value : '';
  const club2Value = keepValues ? club2Select.value : '';

  fillSelect(fieldSelect, 'Choose a field', department.fields);
  fillSelect(clubSelect, 'Choose a club', department.clubs);
  fillSelect(club2Select, 'No second club', department.clubs);

  fieldSelect.disabled = false;
  clubSelect.disabled = false;
  club2Select.disabled = false;

  fieldSelect.value = fieldValue;
  clubSelect.value = clubValue;
  club2Select.value = club2Value;
}

departmentSelect.addEventListener('change', function () {
  fillFromDepartment(departmentSelect.value, false);
  saveDraft();
});

/* ---------- 2. Character counter ---------- */

function updateCounter() {
  const length = motivationInput.value.length;
  motivationCount.textContent = length + ' / ' + MOTIVATION_LIMIT;
  motivationCount.classList.toggle('near-limit', length > MOTIVATION_LIMIT - 30);
}

motivationInput.addEventListener('input', updateCounter);

/* ---------- 3. Draft saved in the browser ---------- */

function saveDraft() {
  const draft = {};

  form.querySelectorAll('input, select, textarea').forEach(function (input) {
    if (input.type === 'checkbox') {
      draft[input.id] = input.checked;
    } else {
      draft[input.id] = input.value;
    }
  });

  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch (error) {
    /* Private mode can block localStorage. The form still works. */
  }
}

function restoreDraft() {
  let draft;

  try {
    draft = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
  } catch (error) {
    draft = null;
  }

  if (!draft) return;

  Object.keys(draft).forEach(function (id) {
    const input = document.getElementById(id);
    if (!input) return;

    if (input.type === 'checkbox') {
      input.checked = Boolean(draft[id]);
    } else {
      input.value = draft[id];
    }
  });

  /* The dependent selects are rebuilt from the department, then refilled. */
  fillFromDepartment(departmentSelect.value, true);
  updateCounter();
}

function clearDraft() {
  try {
    localStorage.removeItem(DRAFT_KEY);
  } catch (error) {
    /* Nothing to do. */
  }
}

/* ---------- 4. Validation ---------- */

/* Every rule returns an error message, or '' when the value is fine. */
const RULES = {
  fullName: function (value) {
    if (!value) return 'Please write your full name.';
    if (value.length < 3) return 'Your name looks too short.';
    if (!/^[\p{L}\s'.-]+$/u.test(value)) return 'Use letters only.';
    return '';
  },

  email: function (value) {
    if (!value) return 'Please write your email.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return 'That email does not look right.';
    return '';
  },

  phone: function (value) {
    if (!value) return 'Please write your phone number.';
    if (!/^01[0-9]{9}$/.test(value)) return 'Write 11 digits starting with 01.';
    return '';
  },

  universityId: function (value) {
    if (!value) return 'Please write your university ID.';
    if (!/^[0-9]{4,12}$/.test(value)) return 'Numbers only, 4 to 12 digits.';
    return '';
  },

  department: function (value) {
    return value ? '' : 'Please choose a department.';
  },

  year: function (value) {
    return value ? '' : 'Please choose your year.';
  },

  field: function (value) {
    return value ? '' : 'Please choose a field.';
  },

  club: function (value) {
    return value ? '' : 'Please choose a club.';
  },

  motivation: function (value) {
    if (!value) return 'Please tell us why you want to join.';
    if (value.length < 20) return 'A couple of sentences is enough, at least 20 characters.';
    return '';
  },

  agree: function (value, input) {
    return input.checked ? '' : 'You need to agree before sending.';
  }
};

function showError(input, message) {
  const group = input.closest('.form-group');
  const errorSpan = document.getElementById(input.id + 'Error');

  if (errorSpan) errorSpan.textContent = message;
  if (group) group.classList.toggle('invalid', Boolean(message));
}

function validateField(input) {
  const rule = RULES[input.id];
  if (!rule) return true;

  const message = rule(input.value.trim(), input);
  showError(input, message);
  return message === '';
}

function validateForm() {
  let isValid = true;

  form.querySelectorAll('input, select, textarea').forEach(function (input) {
    if (!validateField(input)) isValid = false;
  });

  return isValid;
}

/* Re-check a field as soon as the user fixes it, but only after it has
   been flagged once, so we never shout at someone still typing. */
function revalidate(event) {
  const group = event.target.closest('.form-group');
  if (group && group.classList.contains('invalid')) validateField(event.target);
}

form.addEventListener('input', function (event) {
  revalidate(event);
  updateCounter();
  saveDraft();
});

form.addEventListener('change', function (event) {
  revalidate(event);
  saveDraft();
});

/* ---------- 5. Submit ---------- */

function textOf(select) {
  return select.options[select.selectedIndex] ? select.options[select.selectedIndex].textContent : '';
}

function renderSummary(application) {
  successSummary.innerHTML = '';

  const rows = [
    ['Name', application.fullName],
    ['Department', application.department],
    ['Field', application.field],
    ['Clubs', application.club2 ? application.club + ' and ' + application.club2 : application.club],
    ['Reply to', application.email]
  ];

  rows.forEach(function (row) {
    const term = document.createElement('dt');
    term.textContent = row[0];

    const value = document.createElement('dd');
    value.textContent = row[1];

    successSummary.appendChild(term);
    successSummary.appendChild(value);
  });
}

form.addEventListener('submit', function (event) {
  event.preventDefault();

  if (!validateForm()) {
    const firstInvalid = form.querySelector('.form-group.invalid input, .form-group.invalid select, .form-group.invalid textarea');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  /* No backend yet: nothing leaves the browser. When you add one,
     replace this object with a fetch() call to your API. */
  const application = {
    fullName: form.fullName.value.trim(),
    email: form.email.value.trim(),
    phone: form.phone.value.trim(),
    universityId: form.universityId.value.trim(),
    department: textOf(departmentSelect),
    year: textOf(document.getElementById('year')),
    field: textOf(fieldSelect),
    club: textOf(clubSelect),
    club2: club2Select.value ? textOf(club2Select) : '',
    heard: textOf(document.getElementById('heard')),
    motivation: motivationInput.value.trim()
  };

  console.log('Application ready to send:', application);

  renderSummary(application);

  form.reset();
  resetDependentSelect(fieldSelect, 'Choose dept. first');
  resetDependentSelect(clubSelect, 'Choose dept. first');
  resetDependentSelect(club2Select, 'Choose dept. first');
  clearDraft();
  updateCounter();

  form.querySelectorAll('.form-group.invalid').forEach(function (group) {
    group.classList.remove('invalid');
  });
  form.querySelectorAll('.error').forEach(function (span) {
    span.textContent = '';
  });

  form.hidden = true;
  successMessage.hidden = false;
  successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

/* "Send another application" puts an empty form back on the page. */
document.getElementById('newApplication').addEventListener('click', function () {
  successMessage.hidden = true;
  form.hidden = false;
  form.fullName.focus();
});

/* ---------- 6. The mobile menu ---------- */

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

restoreDraft();
updateCounter();

