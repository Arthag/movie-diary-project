# Plan

## What we are building

We are building a movie diary for film fans who want to keep a personal list of the movies they like.

We will complete a two-page site: a homepage that loads popular movies from TMDB and searches the whole TMDB catalogue in a pop-up, a favourite button on every movie, and a journal page that lists the saved movies with a personal note on each and a way to remove them.

We leave out user accounts, extra pages and any feature beyond FR001–FR017.

## Team

- Adrian - 74203912+adrianojedaf@users.noreply.github.com
- Daniel - 5699657+Arthag@users.noreply.github.com
- Sebastian - 20282410+sebastianthimm@users.noreply.github.com

## Tasks

### Setup and layout

- [x] Style the UI of both pages with Tailwind CSS utilities via the CDN script, homepage and journal HTML after the design (FR006) - Adrian
- [x] Set up the two pages: index.html with main.js, journal.html with journal.js (FR007) - Daniel
- [x] Navbar on both pages, switching between the homepage and the journal (FR008) - Adrian

### Homepage (`main.js`)

- [X] Fetch popular movies and render them on the homepage on load (FR009) - Adrian
- [X] Search input; show the results or a message in a dialog modal (FR010) - Adrian
- [ ] "Add to my reel" button that stores the movie as an object in an array in localStorage (FR012) - Sebastian
- [ ] Empty and error states: say so when the movies cannot load or a search finds nothing (FR013) - Sebastian
- [ ] Favourite button shows if the movie is already in the journal, and flips on click (FR014) - Sebastian

### Journal (`journal.js`)

- [ ] Journal page lists the favourite movies from localStorage, with image, title and info (FR015) - Daniel
- [ ] Personal text notes on each saved movie, stored in localStorage (FR016) - Daniel
- [ ] Remove a saved movie from localStorage and update the view without a full reload (FR017) - Adrian

## Favourite in localStorage

- Key: `"favourites"`, an array of objects.
- Fields of each object: `id`, `title`, `poster_path`, `release_date`, `vote_average`, `overview`, `note`.
- "The same movie" means the same TMDB `id`: the favourite button, the journal and remove all look a movie up by its id.
