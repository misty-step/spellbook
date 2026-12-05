const themeButton = document.querySelector('#theme');
themeButton.addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  themeButton.setAttribute('aria-pressed', String(dark));
});

const copyButton = document.querySelector('#copy');
const command = document.querySelector('#command');
const copyStatus = document.querySelector('#copy-status');
let copyTimer;

copyButton.addEventListener('click', async () => {
  clearTimeout(copyTimer);
  try {
    await navigator.clipboard.writeText(command.textContent);
    copyButton.textContent = 'Command copied';
    copyStatus.textContent = 'Install command copied to clipboard.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(command);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyButton.textContent = 'Command selected';
    copyStatus.textContent = 'Use your device’s copy shortcut to copy the selected command.';
  }
  copyTimer = setTimeout(() => {
    copyButton.textContent = 'Copy command';
    copyStatus.textContent = '';
  }, 2200);
});

const descriptions = [
  'Write one sentence in the thread that says what will change and why.',
  'List the files you expect to touch and how to roll back the change.',
  'Keep the diff scoped to the brief.',
  'Run the unit and integration suites on a clean checkout.',
  'Pass strict type checks without adding suppressions.',
  'Run the formatter and static analysis. Resolve warnings.',
  'Run a smoke check against the live artifact and attach the evidence to the pull request.'
];
const tabs = Array.from(document.querySelectorAll('.checks button'));
const checkPanel = document.querySelector('#check-panel');
const checkTitle = document.querySelector('#check-title');
const checkIndex = document.querySelector('#check-index');
const checkDescription = document.querySelector('#check-description');

function selectCheck(index) {
  tabs.forEach((tab, position) => {
    tab.setAttribute('aria-selected', String(position === index));
    tab.tabIndex = position === index ? 0 : -1;
  });
  const selected = tabs[index];
  checkPanel.setAttribute('aria-labelledby', selected.id);
  checkTitle.textContent = selected.textContent;
  checkIndex.textContent = `0${index + 1} / 07`;
  checkDescription.textContent = descriptions[index];
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectCheck(index));
  tab.addEventListener('keydown', (event) => {
    const destinations = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    const next = destinations[event.key];
    selectCheck(next);
    tabs[next].focus();
  });
});

const filters = document.querySelector('#filters');
const results = document.querySelector('#results');
const search = document.querySelector('#skill-search');
const count = document.querySelector('#skill-count');
search.disabled = true;

function showMessage(message) {
  const note = document.createElement('p');
  note.textContent = message;
  results.replaceChildren(note);
}

async function loadSkills() {
  let skills;
  try {
    const response = await fetch('/catalog.json');
    if (!response.ok) throw new Error('Catalog unavailable');
    ({ skills } = await response.json());
  } catch {
    showMessage('The catalog could not load. Open the library to browse skills.');
    return;
  }

  const categories = ['all', ...new Set(skills.map((skill) => skill.category).sort())];
  let category = 'all';
  const filterButtons = categories.map((name) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = name[0].toUpperCase() + name.slice(1);
    button.addEventListener('click', () => {
      category = name;
      render();
    });
    return button;
  });

  function render() {
    filterButtons.forEach((button, index) => {
      button.setAttribute('aria-pressed', String(categories[index] === category));
    });
    const query = search.value.trim().toLowerCase();
    const matches = skills.filter((skill) =>
      (category === 'all' || skill.category === category) &&
      (skill.name.includes(query) || skill.name.replaceAll('-', ' ').includes(query) ||
        skill.description.toLowerCase().includes(query))
    );
    count.textContent = `${matches.length} ${matches.length === 1 ? 'skill' : 'skills'}`;
    if (!matches.length) {
      showMessage('No skills match this search.');
      return;
    }
    const rows = matches.map((skill) => {
      const row = document.createElement('a');
      row.className = 'result';
      row.href = skill.name === 'misty' ? '/library/misty/' : `/library/skills/${skill.name}/`;
      const name = document.createElement('span');
      name.className = 'result-name';
      name.textContent = skill.name;
      const type = document.createElement('span');
      type.className = 'result-type';
      type.textContent = skill.category;
      const arrow = document.createElement('span');
      arrow.className = 'result-arrow';
      arrow.textContent = '↗';
      arrow.setAttribute('aria-hidden', 'true');
      row.append(name, type, arrow);
      return row;
    });
    results.replaceChildren(...rows);
    results.scrollTop = 0;
  }

  filters.append(...filterButtons);
  search.disabled = false;
  search.addEventListener('input', render);
  render();
}

loadSkills();
