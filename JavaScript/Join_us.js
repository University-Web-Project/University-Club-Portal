/* ==========================================================
   JoinUs.js
   1. Department, field and club lists
   2. Character counter
   3. Draft saved in the browser
   4. Validation
   5. Sending the form
   ========================================================== */

/* ---------- 1. Department, field and club lists ---------- */

/* Each department has its own fields and clubs.
   Add a new department here and the three lists update by themselves. */
const departments = {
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

const form = document.getElementById('joinForm');
const departmentSelect = document.getElementById('department');
const fieldSelect = document.getElementById('field');
const clubSelect = document.getElementById('club');
const club2Select = document.getElementById('club2');
const motivationInput = document.getElementById('motivation');
const motivationCount = document.getElementById('motivationCount');
const successMessage = document.getElementById('successMessage');
const successSummary = document.getElementById('successSummary');

const DRAFT_KEY = 'joinUsDraft';
const MOTIVATION_LIMIT = 300;

/* Put a list of options inside a select, after the grey first line. */
function fillSelect(select, firstLine, options) {
  select.innerHTML = '';

  const first = document.createElement('option');
  first.value = '';
  first.textContent = firstLine;
  select.appendChild(first);

  options.forEach(function (text) {
    const option = document.createElement('option');
    option.value = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    option.textContent = text;
    select.appendChild(option);
  });
}

/* Empty a select and disable it again. */
function lockSelect(select, firstLine) {
  fillSelect(select, firstLine, []);
  select.disabled = true;
}

/* Fill field, club and second club from the chosen department. */
function updateLists(keepOldValues) {
  const department = departments[departmentSelect.value];

  if (!department) {
    lockSelect(fieldSelect, 'Choose a department first');
    lockSelect(clubSelect, 'Choose a department first');
    lockSelect(club2Select, 'Choose a department first');
    return;
  }

  const oldField = keepOldValues ? fieldSelect.value : '';
  const oldClub = keepOldValues ? clubSelect.value : '';
  const oldClub2 = keepOldValues ? club2Select.value : '';

  fillSelect(fieldSelect, 'Choose a field', department.fields);
  fillSelect(clubSelect, 'Choose a club', department.clubs);
  fillSelect(club2Select, 'No second club', department.clubs);

  fieldSelect.disabled = false;
  clubSelect.disabled = false;
  club2Select.disabled = false;

  fieldSelect.value = oldField;
  clubSelect.value = oldClub;
  club2Select.value = oldClub2;
}

departmentSelect.addEventListener('change', function () {
  updateLists(false);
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

/* Every field is saved in localStorage while the user types,
   so a refresh does not lose the form. */
function saveDraft() {
  const draft = {};

  form.querySelectorAll('input, select, textarea').forEach(function (input) {
    draft[input.id] = input.type === 'checkbox' ? input.checked : input.value;
  });

  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch (error) {
    /* Private mode can block localStorage. The form still works. */
  }
}

function restoreDraft() {
  let draft = null;

  try {
    draft = JSON.parse(localStorage.getItem(DRAFT_KEY));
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

  /* The lists are built from the department, so fill them again. */
  updateLists(true);
  updateCounter();
}

function clearDraft() {
  try {
    localStorage.removeItem(DRAFT_KEY);
  } catch (error) {
    /* Nothing to remove. */
  }
}

/* ---------- 4. Validation ---------- */

/* One rule per field. Each rule returns an error message,
   or an empty string when the value is fine. */
const rules = {
  fullName: function (value) {
    if (value === '') return 'Please write your full name.';
    if (value.length < 3) return 'Your name looks too short.';
    if (!/^[\p{L}\s'.-]+$/u.test(value)) return 'Use letters only.';
    return '';
  },

  email: function (value) {
    if (value === '') return 'Please write your email.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      return 'That email does not look right.';
    }
    return '';
  },

  phone: function (value) {
    if (value === '') return 'Please write your phone number.';
    if (!/^01[0-9]{9}$/.test(value)) {
      return 'Write 11 digits starting with 01.';
    }
    return '';
  },

  universityId: function (value) {
    if (value === '') return 'Please write your university ID.';
    if (!/^[0-9]{4,12}$/.test(value)) {
      return 'Numbers only, 4 to 12 digits.';
    }
    return '';
  },

  department: function (value) {
    return value === '' ? 'Please choose a department.' : '';
  },

  year: function (value) {
    return value === '' ? 'Please choose your year.' : '';
  },

  field: function (value) {
    return value === '' ? 'Please choose a field.' : '';
  },

  club: function (value) {
    return value === '' ? 'Please choose a club.' : '';
  },

  motivation: function (value) {
    if (value === '') return 'Please tell us why you want to join.';
    if (value.length < 20) {
      return 'A couple of sentences is enough, at least 20 characters.';
    }
    return '';
  },

  agree: function (value, input) {
    return input.checked ? '' : 'You need to agree before sending.';
  }
};

/* Write the message under one field and colour the field red. */
function checkField(input) {
  const rule = rules[input.id];
  if (!rule) return true;

  const message = rule(input.value.trim(), input);
  const errorSpan = document.getElementById(input.id + 'Error');
  const group = input.closest('.form-group');

  if (errorSpan) errorSpan.textContent = message;
  if (group) group.classList.toggle('invalid', message !== '');

  input.setAttribute('aria-invalid', message !== '' ? 'true' : 'false');

  return message === '';
}

function checkForm() {
  let isValid = true;

  form.querySelectorAll('input, select, textarea').forEach(function (input) {
    if (!checkField(input)) isValid = false;
  });

  return isValid;
}

/* Check a field again only after it was flagged once,
   so we do not shout at someone who is still typing. */
function recheck(event) {
  const group = event.target.closest('.form-group');
  if (group && group.classList.contains('invalid')) {
    checkField(event.target);
  }
}

form.addEventListener('input', function (event) {
  recheck(event);
  updateCounter();
  saveDraft();
});

form.addEventListener('change', function (event) {
  recheck(event);
  saveDraft();
});

/* ---------- 5. Sending the form ---------- */

/* The text of the chosen option, not its value. */
function chosenText(select) {
  return select.options[select.selectedIndex]
    ? select.options[select.selectedIndex].textContent
    : '';
}

function showSummary(application) {
  successSummary.innerHTML = '';

  const rows = [
    ['Name', application.fullName],
    ['Department', application.department],
    [
      'Clubs',
      application.club2
        ? application.club + ' and ' + application.club2
        : application.club
    ],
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
  successMessage.hidden = true;

  if (!checkForm()) {
    const firstInvalid = form.querySelector(
      '.form-group.invalid input, ' +
      '.form-group.invalid select, ' +
      '.form-group.invalid textarea'
    );

    if (firstInvalid) firstInvalid.focus();
    return;
  }

  /* No backend yet: nothing leaves the browser.
     When you add one, send this object with fetch(). */
  const application = {
    fullName: form.fullName.value.trim(),
    email: form.email.value.trim(),
    phone: form.phone.value.trim(),
    universityId: form.universityId.value.trim(),
    department: chosenText(departmentSelect),
    year: chosenText(document.getElementById('year')),
    field: chosenText(fieldSelect),
    club: chosenText(clubSelect),
    club2: club2Select.value === '' ? '' : chosenText(club2Select),
    heard: chosenText(document.getElementById('heard')),
    motivation: motivationInput.value.trim()
  };

  showSummary(application);

  form.reset();
  lockSelect(fieldSelect, 'Choose a department first');
  lockSelect(clubSelect, 'Choose a department first');
  lockSelect(club2Select, 'Choose a department first');
  clearDraft();
  updateCounter();

  form.querySelectorAll('.form-group.invalid').forEach(function (group) {
    group.classList.remove('invalid');
  });

  form.querySelectorAll('.error').forEach(function (span) {
    span.textContent = '';
  });

  form.querySelectorAll('[aria-invalid]').forEach(function (input) {
    input.removeAttribute('aria-invalid');
  });

  successMessage.hidden = false;
  successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

/* ---------- Start ---------- */

restoreDraft();
updateCounter();
