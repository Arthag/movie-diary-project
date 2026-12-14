// journal.js — Journal page
//
// Yours to type, same as main.js. The markers are landmarks, not structure.
// import { getTMDBData, TMDB_Popular, TMDB_Search } from './src/tmdb.js';
import { TMDB_Trailer } from './src/tmdb.js';

const storageKey = 'favourites';
const favoritesListElement = document.querySelector('#favourites-list');
const favoritesCountElement = document.querySelector('#favourites-count');
let favoritesList = JSON.parse(localStorage.getItem(storageKey) || '[]');
const originalOrder = favoritesList.map((movie) => movie.id);

const createFavoriteMovieCard = (movie) => {
  let year = '—';
  if (movie.release_date) {
    year = movie.release_date.slice(0, 4);
  }

  let poster = 'img/no-poster.jpg';
  if (movie.poster_path) {
    poster = 'https://image.tmdb.org/t/p/w500' + movie.poster_path;
  }

  let rating = '–';
  if (typeof movie.vote_average === 'number') {
    rating = movie.vote_average.toFixed(1);
  }

  const article = document.createElement('article');
  article.dataset.movieId = movie.id;
  article.className = 'flex overflow-hidden rounded-xl bg-frame ring-1 ring-white/5';

  const stripLeft = document.createElement('div');
  stripLeft.className = 'film-strip-entry';

  const stripRight = document.createElement('div');
  stripRight.className = 'film-strip-entry';

  const grid = document.createElement('div');
  grid.className = 'grid flex-1 gap-6 py-5 pr-2 sm:entry-grid';

  const img = document.createElement('img');
  img.src = poster;
  img.alt = movie.title + ' poster';
  img.className = 'mx-auto aspect-2/3 w-32 rounded object-cover sm:w-36';

  const posterButton = createPosterButton(movie, img);
  posterButton.classList.add('mx-auto', 'w-fit', 'self-start', 'rounded');

  const content = document.createElement('div');
  content.className = 'flex min-w-0 flex-col';

  // Header: title + year/rating on the left, Cut button on the right
  const header = document.createElement('div');
  header.className = 'flex items-start justify-between gap-4';

  const titleBox = document.createElement('div');

  const h2 = document.createElement('h2');
  h2.className = 'font-display text-2xl font-bold';
  h2.textContent = movie.title;

  const p = document.createElement('p');
  p.className = 'mt-1 text-sm text-dust';

  const yearSpan = document.createElement('span');
  yearSpan.textContent = year;

  const dot = document.createElement('span');
  dot.setAttribute('aria-hidden', 'true');
  dot.textContent = ' · ';

  const ratingSpan = document.createElement('span');
  ratingSpan.className = 'text-amber';
  ratingSpan.textContent = '★ ' + rating;

  p.append(yearSpan, dot, ratingSpan);
  titleBox.append(h2, p);

  const cutButton = document.createElement('button');
  cutButton.type = 'button';
  cutButton.dataset.action = 'remove';
  cutButton.className = 'flex shrink-0 items-center gap-1.5 rounded-full border border-frame bg-ink/40 px-3 py-1.5 text-xs text-dust transition hover:border-alarm hover:text-alarm';
  cutButton.textContent = 'Cut';

  header.append(titleBox, cutButton);

  const overview = document.createElement('p');
  overview.className = 'mt-3 line-clamp-2 text-sm text-dust/90';
  overview.textContent = movie.overview || '';

  // Note: label + textarea
  const noteId = 'note-' + movie.id;

  const label = document.createElement('label');
  label.htmlFor = noteId;
  label.className = 'mt-4 mb-1.5 font-type text-xs tracking-widest text-dust';
  label.textContent = 'MY NOTE';

  const noteBox = document.createElement('div');
  noteBox.className = 'rounded-lg bg-cream p-1 shadow-inner';

  const textarea = document.createElement('textarea');
  textarea.id = noteId;
  textarea.rows = 2;
  textarea.placeholder = 'What did you think? Where did you watch it?';
  textarea.className = 'note-lines block w-full resize-none rounded-md bg-cream px-3 py-1 font-type text-sm leading-6 text-ink placeholder:text-ink/40 focus:outline-none';
  textarea.value = movie.note || '';
  textarea.addEventListener('input', () => {
    savedText.classList.add('hidden');
  });

  noteBox.append(textarea);

  const noteActions = document.createElement('div');
  noteActions.className = 'mt-2 flex items-center justify-end gap-3';

  const savedText = document.createElement('span');
  savedText.dataset.saved = '';
  savedText.className = 'hidden font-type text-xs text-amber';
  savedText.textContent = '✓ NOTE SAVED';

  const saveButton = document.createElement('button');
  saveButton.type = 'button';
  saveButton.dataset.action = 'save-note';
  saveButton.dataset.noteId = noteId;
  
  saveButton.className = 'rounded-full bg-amber px-4 py-1.5 text-xs font-semibold text-ink hover:bg-amber-light';
  saveButton.textContent = 'Save note';
  saveButton.addEventListener('click',saveNote);

  // Cut toggles: removes the film from localStorage but keeps the card on screen,
  // so a second click (Undo) puts it back. A reload shows only what is stored.
  cutButton.addEventListener('click', () => {
    const isStored = toggleCut(movie);
    cutButton.textContent = isStored ? 'Cut' : 'Undo';
    cutButton.setAttribute('aria-pressed', !isStored);
    article.classList.toggle('opacity-40', !isStored);
    textarea.disabled = !isStored;
    saveButton.disabled = !isStored;
    updateCount();
  });

  noteActions.append(savedText, saveButton);

  content.append(header, overview, label, noteBox, noteActions);
  grid.append(posterButton, content);
  article.append(stripLeft, grid, stripRight);

  return article;
}

function createPosterButton(movie, img) {
  const posterButton = document.createElement('button');
  posterButton.type = 'button';
  posterButton.className = 'group/poster relative flex overflow-hidden';
  posterButton.setAttribute('aria-label', 'Play trailer: ' + movie.title);
  posterButton.addEventListener('click', () => openTrailer(movie));

  const overlay = document.createElement('span');
  overlay.className = 'absolute inset-0 flex items-center justify-center bg-ink/60 opacity-0 transition group-hover/poster:opacity-100 group-focus-visible/poster:opacity-100';
  overlay.innerHTML = '<span class="flex size-14 scale-90 items-center justify-center rounded-full bg-amber text-ink shadow-lg ring-4 ring-amber/30 transition group-hover/poster:scale-100"><svg class="ml-1 size-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg></span>';

  posterButton.append(img, overlay);
  return posterButton;
}

async function openTrailer(movie) {
  const dialog = document.querySelector('#trailer-dialog');
  const player = document.querySelector('#trailer-player');

  document.querySelector('#trailer-title').textContent = movie.title;
  player.replaceChildren('Loading trailer…');
  dialog.onclose = () => player.replaceChildren();
  dialog.showModal();

  try {
    const trailers = await TMDB_Trailer(movie.id);
    if (!dialog.open) return;

    if (trailers.length === 0) {
      player.replaceChildren('The trailer could not be loaded.');
      return;
    }

    const iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube.com/embed/' + trailers[0].key + '?autoplay=1';
    iframe.title = movie.title + ' trailer';
    iframe.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.className = 'size-full';
    player.replaceChildren(iframe);
  } catch (error) {
    console.error(error);
    player.replaceChildren('The trailer could not be loaded.');
  }
}

// ─── FR015 · Journal page display ────────────────────────────────────────────
// Read the favourites back out of localStorage and list them: image, title,
// info. Think about what this page should say when there aren't any yet.



const updateReelCount = (count) => {
  const badge = document.querySelector('#reel-count');
  badge.textContent = count > 99 ? '99+' : count;
  badge.hidden = count === 0;
};

const updateCount = () => {
  updateReelCount(favoritesList.length);
  if (favoritesList.length === 0) {
    favoritesCountElement.textContent = '';
  } else if (favoritesList.length === 1) {
    favoritesCountElement.textContent = '1 FRAME ON THIS REEL';
  } else {
    favoritesCountElement.textContent = favoritesList.length + ' FRAMES ON THIS REEL';
  }
};

const renderFavourites = () => {
  favoritesListElement.replaceChildren();

  if (favoritesList.length === 0) {
    updateCount();
    const empty = document.createElement('p');
    empty.className = 'px-6 py-16 text-center text-dust';
    empty.textContent = 'You have no favorites yet :(';
    favoritesListElement.append(empty);
    return;
  }

  updateCount();

  favoritesList.forEach((movie) => {
    favoritesListElement.prepend(createFavoriteMovieCard(movie));
  });
}

// ─── FR016 · Personal notes ───────────────────────────────────────────────────
// Let someone write a note on a movie, and persist it on the same object in
// localStorage so it is still there after a reload.

const saveNote = (e) => {
  const article = e.currentTarget.closest('article');
  const movieId = Number(article.dataset.movieId);
  const textarea = article.querySelector('textarea');

  const favorite = favoritesList.find((item) => item.id === movieId);

  if (!favorite) return;
  if (textarea.value === (favorite.note || '')) return;

  favorite.note = textarea.value;
  localStorage.setItem(storageKey, JSON.stringify(favoritesList));
  const savedText = article.querySelector('[data-saved]');
  savedText.classList.remove('hidden');
};

// ─── FR017 · Remove a film ────────────────────────────────────────────────────
// Take a film back out of the journal. It stays gone after a reload, and the
// page still works once the last one is removed.

// Returns true if the movie is stored afterwards, false if it was just cut.
function toggleCut(movie) {
  const isStored = favoritesList.some((item) => item.id === movie.id);

  if (isStored) {
    favoritesList = favoritesList.filter((item) => item.id !== movie.id);
  } else {
    favoritesList.push(movie);
    favoritesList.sort((a, b) => originalOrder.indexOf(a.id) - originalOrder.indexOf(b.id));
  }

  localStorage.setItem(storageKey, JSON.stringify(favoritesList));
  return !isStored;
}

renderFavourites();