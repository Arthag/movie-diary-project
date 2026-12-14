/*
##### EXAMPLE FOR YOU, IF YOU WANT TO TEST HAVE a look in test-tmdb.js
import { getTMDBData, TMDB_Popular, TMDB_Search } from './src/tmdb.js';
const basic = await getTMDBData('movie/popular');
console.log("getTMDBData:", basic);
*/

import { getTMDBData, TMDB_Popular, TMDB_Search, TMDB_Trailer } from './src/tmdb.js';
let favouriteMoviesObjects;
let favouriteMoviesIds;

function loadFavourites() {
  favouriteMoviesObjects = JSON.parse(localStorage.getItem('favourites')) || [];
  favouriteMoviesIds = favouriteMoviesObjects.map((movie) => movie.id);
};

loadFavourites();
updateReelCount(favouriteMoviesObjects.length);

// main.js — Homepage
//
// This file is yours to type. The section markers below are landmarks and
// nothing else: they name each requirement so that the brief, your GitHub
// issues, the agent and this file all use the same words for the same thing.
//
// Nothing depends on them. Move them, rename them, delete them, write your code
// in a different order — the harness looks at what your code *does*, never at
// where these comments are.
//
// Split them into functions however you like. There are no stubs here on
// purpose: how you break the work up is part of the work.


// ─── FR009 · Fetch popular movies ────────────────────────────────────────────
// Fetch the popular movies from TMDB and show them on this page.

const popularMoviesContainer = document.querySelector("#popular-movies");
const popularMoviesContainerWrapper = document.querySelector("#popular-movies .popular-movies-wrapper");

try {
    const popularMoviesResponse = await getTMDBData('movie/popular');
    const popularMovies = popularMoviesResponse.results;

    if (popularMovies.length === 0) {
        addErrorMessage('No popular films to show right now.', popularMoviesContainerWrapper);
    } else {
        popularMovies.forEach((movie) => {
            popularMoviesContainerWrapper.append(createMovieCard(movie));
        })
    }
} catch (error) {
    console.error(error);
    addErrorMessage('The films could not be loaded. Please try again later.', popularMoviesContainer);
}

function addErrorMessage(text, container) {
    let messageElement = document.createElement('span');
    messageElement.textContent = text;
    container.append(messageElement);
}

// ─── FR011 · Movie cards ─────────────────────────────────────────────────────
// One card per movie: image, title, and enough info to be worth looking at.
function createMovieCard(movie) {
  console.log(movie);
  let year = '—';
  if (movie.release_date) {
    year = movie.release_date.slice(0, 4);
  }

  let poster = 'img/no-poster.jpg';
  if (movie.poster_path) {
    poster = 'https://image.tmdb.org/t/p/w500' + movie.poster_path;
  }

  const article = document.createElement('article');
  article.className = 'flex overflow-hidden rounded-lg bg-frame shadow-lg ring-1 ring-white/5 transition before:film-strip-card after:film-strip-card';

  const content = document.createElement('div');
  content.className = 'flex min-w-0 flex-1 flex-col py-3';

  const img = document.createElement('img');
  img.src = poster;
  img.alt = movie.title + ' poster';
  img.className = 'aspect-2/3 w-full rounded-sm object-cover';

  const posterButton = createPosterButton(movie, img);
  posterButton.classList.add('w-full', 'rounded-sm');

  const info = document.createElement('div');
  info.className = 'flex flex-1 flex-col px-1 pt-3';

  const h3 = document.createElement('h3');
  h3.className = 'truncate font-semibold';
  h3.title = movie.title;
  h3.textContent = movie.title;

  const p = document.createElement('p');
  p.className = 'mt-1 flex items-center gap-2 text-xs text-dust';

  const yearSpan = document.createElement('span');
  yearSpan.textContent = year;

  const dot = document.createElement('span');
  dot.setAttribute('aria-hidden', 'true');
  dot.textContent = '·';

  const ratingSpan = document.createElement('span');
  ratingSpan.className = 'text-amber';
  ratingSpan.textContent = '★ ' + movie.vote_average.toFixed(1);

  p.append(yearSpan, dot, ratingSpan);

  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.movieId = movie.id;
  button.setAttribute('aria-pressed', isFavourite(movie));
  button.className = 'group mt-3 flex items-center justify-center gap-2 rounded-full border border-amber/40 py-2 text-xs font-semibold text-amber transition hover:bg-amber/10 aria-pressed:border-amber aria-pressed:bg-amber aria-pressed:text-white aria-pressed:hover:bg-amber-light';

  button.addEventListener('click', () => {
    const isSaved = toggleFavourite(movie);
    const sameMovieButtons = document.querySelectorAll(`button[data-movie-id="${movie.id}"]`);

    sameMovieButtons.forEach((movieButton) => {
      movieButton.setAttribute('aria-pressed', isSaved);
    });
  });

  const plus = document.createElement('span');
  plus.className = 'max-[361px]:hidden';
  plus.textContent = '＋ ';

  const addText = document.createElement('span');
  addText.className = 'group-aria-pressed:hidden';
  addText.append(plus, 'Add to my reel');

  const onReelText = document.createElement('span');
  onReelText.className = 'hidden group-aria-pressed:inline';
  onReelText.textContent = '✓ On my reel';

  button.append(addText, onReelText);
  info.append(h3, p, button);
  content.append(posterButton, info);
  article.append(content);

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

// ─── FR010 · Search with dialog ──────────────────────────────────────────────
// A search bar. On submit, show the results — or a "nothing found" message — in
// a <dialog>.

const searchForm = document.querySelector('#search-form');
searchForm.addEventListener('submit', handleSearchDialog);

async function handleSearchDialog(e) {
    e.preventDefault();

    let searchInput = document.querySelector('#search-input');
    let searchInputValue = searchInput.value.trim();

    if (!searchInputValue) {
        return
    }

    let searchDialogElement = document.querySelector('#search-dialog');
    let searchDialogResults = document.querySelector('#search-results');
    
    searchDialogResults.replaceChildren();
    
    try {
      let searchResult = await TMDB_Search(searchInputValue);
      let searchMovieResult = searchResult.results;
      
      if (searchMovieResult.length === 0) {
        addErrorMessage('No matching films found.', searchDialogResults);
      } else {
        searchMovieResult.forEach((movie) => {
            searchDialogResults.append(createMovieCard(movie));
        })
      }
    } catch (error) {
      console.error(error);
      addErrorMessage('The search results could not be loaded. Please try again later.', searchDialogResults);
    }

    searchForm.reset();
    searchDialogElement.showModal();
}


// ─── FR012 · Add to favourites ───────────────────────────────────────────────
// An "add to favourites" button. The movie is stored as an object, in an array,
// in localStorage — the Journal page reads it back out from there.

function toggleFavourite(movie) {
  let returnValue;
  if (favouriteMoviesIds.includes(movie.id)) {
    favouriteMoviesIds = favouriteMoviesIds.filter((id) => id !== movie.id);
    favouriteMoviesObjects = favouriteMoviesObjects.filter((storedMovie) => storedMovie.id !== movie.id);
    returnValue = false;
  } else {
    const { id, title, poster_path, release_date, vote_average, overview } = movie;
    favouriteMoviesIds.push(movie.id);
    const movieObject = { id, title, poster_path, release_date, vote_average, overview, note: '' };
    favouriteMoviesObjects.push(movieObject);
    returnValue = true;
  }
  localStorage.setItem('favourites', JSON.stringify(favouriteMoviesObjects));
  updateReelCount(favouriteMoviesObjects.length);
  return returnValue;
}

function updateReelCount(count) {
  const badge = document.querySelector('#reel-count');
  badge.textContent = count > 99 ? '99+' : count;
  badge.hidden = count === 0;
}

function isFavourite(movie) {
  return favouriteMoviesIds.includes(movie.id);
}



// ─── FR013 · Empty and error states ──────────────────────────────────────────
// When the films cannot be loaded — TMDB is down, the token is wrong, the wifi
// is gone — the page says so instead of sitting empty. Same when a search finds
// nothing.




// ─── FR014 · The favourite button knows ──────────────────────────────────────
// A card's favourite button shows whether that film is already in the journal,
// and flips when clicked, without the whole list being drawn again.

window.addEventListener('storage', (e) => {
  if (e.key !== 'favourites') return;
  loadFavourites();
  let allFavouriteButtons = document.querySelectorAll('button[data-movie-id]');
  allFavouriteButtons.forEach((button) => {
    const isSaved = favouriteMoviesIds.includes(Number(button.dataset.movieId));
    button.setAttribute('aria-pressed', isSaved);
  });
})