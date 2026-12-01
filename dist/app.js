(() => {
  'use strict';

  const { entries, recipes } = window.PROMPT_POCKET;
  const byId = (id) => document.getElementById(id);
  const search = byId('search');
  const clearSearch = byId('clear-search');
  const cards = byId('cards');
  const filterList = byId('filters');
  const savedToggle = byId('saved');
  const loadMore = byId('load-more');
  const skillsNote = byId('skills-note');
  const task = byId('task');
  const output = byId('output');
  const chips = byId('chips');
  const builderCount = byId('builder-count');
  const toast = byId('toast');
  const pageSize = 12;
  const entryById = new Map(entries.map((entry) => [entry.id, entry]));
  const categories = [...new Set(entries.map((entry) => entry.category))];
  const index = entries.map((entry) => ({
    entry,
    term: normalize(entry.term),
    meaning: normalize(entry.meaning),
    content: normalize([entry.term, entry.meaning, entry.category, entry.kind, entry.collection, entry.description, entry.example].join(' '))
  }));

  const storedFavorites = readStored('pp-favorites', []);
  const favorites = new Set(Array.isArray(storedFavorites)
    ? storedFavorites.map(String).filter((id) => entryById.has(id))
    : []);
  const chosen = new Set();
  const filterButtons = new Map();
  let category = 'All';
  let savedOnly = false;
  let limit = pageSize;
  let lastSurprise;
  let toastTimer;
  let theme = readStored('pp-theme', 'light') === 'dark' ? 'dark' : 'light';

  function readStored(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  }

  function store(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // The current session still works when local storage is blocked.
    }
  }

  function element(tag, className, label) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (label !== undefined) node.textContent = label;
    return node;
  }

  function button(label, className, onClick) {
    const control = element('button', className, label);
    control.type = 'button';
    control.addEventListener('click', onClick);
    return control;
  }

  function normalize(value) {
    return value.toLowerCase()
      .normalize('NFKD')
      .replace(/\p{M}/gu, '')
      .replace(/['’]/g, '')
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim();
  }

  function compact(value) {
    return value.replaceAll(' ', '');
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function focusAndReveal(node) {
    if (!node) return;
    node.focus({ preventScroll: true });
    node.scrollIntoView({
      block: 'nearest',
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  }

  function copyWithSelection(value) {
    const currentFocus = document.activeElement;
    const carrier = element('textarea');
    carrier.value = value;
    carrier.setAttribute('readonly', '');
    carrier.style.cssText = 'position:fixed;inset:0 auto auto 0;opacity:0;pointer-events:none';
    document.body.append(carrier);
    carrier.select();
    try {
      return document.execCommand('copy');
    } finally {
      carrier.remove();
      currentFocus?.focus({ preventScroll: true });
    }
  }

  async function copy(value = '', message, manualTarget) {
    if (!value.trim()) return;
    try {
      await navigator.clipboard.writeText(value);
      showToast(message);
      return;
    } catch {
      try {
        if (copyWithSelection(value)) {
          showToast(message);
          return;
        }
      } catch {
        // Offer manual copying when both clipboard mechanisms are unavailable.
      }
    }
    if (manualTarget instanceof HTMLTextAreaElement) {
      manualTarget.focus({ preventScroll: true });
      manualTarget.select();
    }
    showToast('Clipboard unavailable. Select and copy the text manually.');
  }

  function applyTheme() {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#131c2a' : '#f4f6f8');
    const nextTheme = theme === 'dark' ? 'Light mode' : 'Dark mode';
    byId('theme-label').textContent = nextTheme;
    byId('theme').setAttribute('aria-label', `Switch to ${nextTheme.toLowerCase()}`);
  }

  function matches() {
    const query = normalize(search.value);
    const compactQuery = compact(query);
    const words = query.split(' ').filter(Boolean);
    const found = [];

    for (const item of index) {
      const { entry, term, meaning, content } = item;
      if (category !== 'All' && entry.category !== category) continue;
      if (savedOnly && !favorites.has(entry.id)) continue;

      const compactTerm = compact(term);
      let rank = 0;
      if (query) {
        if (compactTerm === compactQuery) rank = 4;
        else if (meaning === query) rank = 3;
        else if (compactTerm.startsWith(compactQuery)) rank = 2;
        else if (words.every((word) => content.includes(word))) rank = 1;
        else continue;
      }
      found.push({ entry, rank });
    }

    return found.sort((left, right) => right.rank - left.rank).map(({ entry }) => entry);
  }

  function createFilters() {
    for (const name of ['All', ...categories]) {
      const control = button(name === 'All' ? 'All terms' : name, 'filter-button', () => {
        category = name;
        savedOnly = false;
        limit = pageSize;
        renderLibrary();
      });
      if (name !== 'All') control.dataset.category = normalize(name).replaceAll(' ', '-');
      filterButtons.set(name, control);
      filterList.append(control);
    }
  }

  function renderFilters() {
    for (const [name, control] of filterButtons) {
      control.setAttribute('aria-pressed', String(category === name && !savedOnly));
    }
    savedToggle.setAttribute('aria-pressed', String(savedOnly));
    byId('saved-count').textContent = favorites.size;
    clearSearch.hidden = search.value === '';
  }

  function updateStar(control, entry) {
    const isSaved = favorites.has(entry.id);
    control.textContent = isSaved ? '★' : '☆';
    control.setAttribute('aria-pressed', String(isSaved));
    control.setAttribute('aria-label', `Save ${entry.term}`);
  }

  function updateBuilderAction(control, entry) {
    const isSelected = chosen.has(entry.id);
    control.textContent = isSelected ? '✓ Added to builder' : '+ Add to builder';
    control.setAttribute('aria-pressed', String(isSelected));
    control.setAttribute('aria-label', `Add ${entry.term} to the builder`);
  }

  function toggleFavorite(entry, control) {
    const wasSaved = favorites.delete(entry.id);
    if (!wasSaved) favorites.add(entry.id);
    store('pp-favorites', [...favorites]);

    if (savedOnly) {
      const stars = [...cards.querySelectorAll('.star')];
      const previousIndex = stars.indexOf(control);
      renderLibrary();
      const remaining = cards.querySelectorAll('.star');
      (remaining[Math.min(previousIndex, remaining.length - 1)] ?? savedToggle).focus();
    } else {
      updateStar(control, entry);
      renderFilters();
    }
    showToast(wasSaved ? `${entry.term} removed from saved terms.` : `${entry.term} saved.`);
  }

  function cardFor(entry) {
    const card = element('article', 'entry-card');
    card.dataset.entryId = entry.id;
    card.dataset.category = normalize(entry.category).replaceAll(' ', '-');
    const meta = element('div', 'entry-meta');
    const tag = element('span', 'category-tag', entry.collection ?? entry.category);

    const star = button('', 'icon-button star', () => toggleFavorite(entry, star));
    updateStar(star, entry);
    meta.append(tag, star);

    const term = element('h3', 'entry-term', entry.term);
    term.tabIndex = -1;
    const meaning = element('p', 'entry-meaning', entry.meaning);
    const description = element('p', 'entry-description', entry.description);
    const example = element('div', 'entry-example');
    example.append(element('span', 'example-label', 'Example prompt'), element('p', '', entry.example));

    const actions = element('div', 'entry-actions');
    const copyExample = button('Copy example', 'button secondary', () => copy(entry.example, 'Example copied.'));
    copyExample.setAttribute('aria-label', `Copy example for ${entry.term}`);
    actions.append(copyExample);
    if (entry.source) {
      const source = element('a', 'button text', 'View source');
      source.href = entry.source;
      source.setAttribute('aria-label', `View source for ${entry.term} on GitHub`);
      actions.append(source);
    }
    if (entry.builder) {
      const add = button('', 'button text', () => {
        const removed = chosen.delete(entry.id);
        if (!removed) chosen.add(entry.id);
        renderBuilder();
        showToast(removed ? `${entry.term} removed from builder.` : `${entry.term} added to builder.`);
      });
      add.dataset.builderEntry = entry.id;
      updateBuilderAction(add, entry);
      actions.append(add);
    }
    card.append(meta, term, meaning, description, example, actions);
    return card;
  }

  function emptyState() {
    const box = element('div', 'empty-state');
    const hasSearch = search.value.trim() !== '';
    const title = savedOnly && !hasSearch ? 'No saved terms yet' : 'No matching terms';
    const hint = savedOnly && !hasSearch
      ? 'Select the star on any term to save it here.'
      : 'Try the term, skill name or a broader keyword.';
    box.append(element('h3', '', title), element('p', '', hint));
    if (hasSearch) {
      const actions = element('div', 'entry-actions');
      if (savedOnly || category !== 'All') {
        actions.append(button('Search all terms', 'button secondary', () => {
          resetBrowse();
          renderLibrary();
          search.focus();
        }));
      }
      actions.append(button('Clear search', 'button secondary', clearQuery));
      box.append(actions);
    } else if (savedOnly) {
      box.append(button('Browse all terms', 'button secondary', () => {
        resetBrowse();
        renderLibrary();
        filterButtons.get('All').focus();
      }));
    }
    return box;
  }

  function renderLibrary() {
    renderFilters();
    const found = matches();
    const visible = found.slice(0, limit);
    const noun = found.length === 1 ? 'entry' : 'entries';
    byId('count').textContent = found.length > limit
      ? `Showing ${visible.length} of ${found.length} ${noun}`
      : `${found.length} ${noun}`;
    byId('explore-heading').textContent = savedOnly ? 'Saved terms' : 'Browse the glossary';
    skillsNote.hidden = category !== 'Skills' && !visible.some((entry) => entry.source);
    loadMore.hidden = found.length <= limit;
    cards.replaceChildren(...(visible.length ? visible.map(cardFor) : [emptyState()]));
  }

  function resetBrowse() {
    category = 'All';
    savedOnly = false;
    limit = pageSize;
  }

  function recipeFor(recipe) {
    const card = element('article', 'recipe-card');
    const tag = element('span', 'category-tag', recipe.tag);
    const actions = element('div', 'entry-actions');
    const copyPrompt = button('Copy prompt', 'button secondary', () => copy(recipe.prompt, 'Prompt copied.'));
    copyPrompt.setAttribute('aria-label', `Copy prompt for ${recipe.title}`);
    actions.append(
      copyPrompt,
      button('Use recipe', 'button text', () => {
        chosen.clear();
        task.value = recipe.prompt;
        renderBuilder();
        focusAndReveal(task);
        showToast('Recipe loaded into builder.');
      })
    );
    card.append(tag, element('h3', '', recipe.title), element('p', 'recipe-combo', recipe.combo),
      element('p', '', recipe.prompt), actions);
    return card;
  }

  function renderBuilder() {
    const selected = [...chosen].map((id) => entryById.get(id));
    builderCount.hidden = selected.length === 0;
    builderCount.textContent = selected.length;
    byId('builder-link').setAttribute('aria-label', selected.length ? `Builder, ${selected.length} selected` : 'Builder');
    chips.replaceChildren();
    if (selected.length === 0) {
      chips.append(element('p', 'chips-empty', 'Add a term from the glossary.'));
    }
    selected.forEach((entry, position) => {
      const chip = button(`${entry.term} ×`, 'chip', () => {
        chosen.delete(entry.id);
        renderBuilder();
        const remaining = chips.querySelectorAll('button');
        (remaining[Math.min(position, remaining.length - 1)] ?? task).focus();
      });
      chip.setAttribute('aria-label', `Remove ${entry.term} from builder`);
      chips.append(chip);
    });

    const shorthand = selected.map((entry) => entry.term).join(' + ');
    output.value = [shorthand, task.value.trim()].filter(Boolean).join('\n\n');
    byId('copy-built').disabled = output.value === '';
    byId('reset').disabled = chosen.size === 0 && task.value === '';

    for (const control of cards.querySelectorAll('[data-builder-entry]')) {
      updateBuilderAction(control, entryById.get(control.dataset.builderEntry));
    }
  }

  function showTerm(term) {
    resetBrowse();
    search.value = term;
    renderLibrary();
  }

  byId('theme').addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    store('pp-theme', theme);
    applyTheme();
  });

  search.addEventListener('input', () => {
    limit = pageSize;
    renderLibrary();
  });

  function clearQuery() {
    search.value = '';
    limit = pageSize;
    renderLibrary();
    search.focus();
  }

  clearSearch.addEventListener('click', clearQuery);

  document.addEventListener('keydown', (event) => {
    const editingOtherField = event.target !== search && event.target instanceof Element &&
      Boolean(event.target.closest('input, textarea, select, [contenteditable="true"], [role="textbox"]'));
    if (!editingOtherField && (event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey &&
      event.key.toLowerCase() === 'k') {
      event.preventDefault();
      focusAndReveal(search);
      search.select();
    }
    if (event.key === 'Escape' && document.activeElement === search && search.value) {
      event.preventDefault();
      clearQuery();
    }
  });

  savedToggle.addEventListener('click', () => {
    savedOnly = !savedOnly;
    category = 'All';
    if (savedOnly) search.value = '';
    limit = pageSize;
    renderLibrary();
    const heading = byId('explore-heading');
    heading.tabIndex = -1;
    focusAndReveal(heading);
  });

  byId('random-term').addEventListener('click', () => {
    const options = entries.filter((entry) => entry.id !== lastSurprise);
    const choice = options[Math.floor(Math.random() * options.length)];
    lastSurprise = choice.id;
    showTerm(choice.term);
    const heading = [...cards.querySelectorAll('.entry-card')]
      .find((card) => card.dataset.entryId === choice.id)
      ?.querySelector('.entry-term');
    focusAndReveal(heading ?? search);
  });

  loadMore.addEventListener('click', () => {
    const firstNew = limit;
    limit += pageSize;
    renderLibrary();
    focusAndReveal(cards.children[firstNew]?.querySelector('.entry-term'));
  });

  task.addEventListener('input', renderBuilder);
  byId('reset').addEventListener('click', () => {
    task.value = '';
    chosen.clear();
    renderBuilder();
    task.focus();
    showToast('Builder cleared.');
  });
  byId('copy-built').addEventListener('click', () => copy(output.value, 'Prompt copied.', output));

  applyTheme();
  createFilters();
  renderLibrary();
  byId('recipe-cards').replaceChildren(...recipes.map(recipeFor));
  renderBuilder();
})();
