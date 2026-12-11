# Project Plan

## Project
**Name:** 
Movie Diary Project

**Team members:** 
Adrian Firgau, 
Daniel Rohrlack, 
Sebastian Thimm  

**Repository:** 
https://github.com/Arthag/movie-diary-project  

**Presentation:** TBD

## Goal
Build a two-page diary app using vanilla JavaScript. Users can browse popular movies, search for items, save favourites with personal notes, and manage them in a journal.

## Team Guidelines
- Share responsibility for the project and communicate before editing shared files, especially `main.js`.
- Create small feature branches and merge all changes into `main` through Pull Requests.
- Review teammates’ Pull Requests before merging.
- Use the same Git email on every machine. It must match the progress email above.
- Ask teammates or the instructor for help if blocked for more than 30 minutes.

## Technical Constraints
- Use vanilla JavaScript, HTML, and Tailwind CSS via CDN.
- Do not use build tools, npm packages, Vite, or ES modules.
- Use `fetch` for API data, DOM manipulation to render the interface, and `localStorage` to store favourites.
- For Movie Diary, copy `./src/config.example.js` to `./src/config.js` and keep the TMDB token out of Git.

## Pages and Files
- `index.html`, `main.js`: homepage, popular items, and search.
- `journal.html`, `journal.js`: saved favourites and notes.
- Both pages include a navbar linking to the homepage and journal.
- `src/tmdb.js`: Bundled function for the communication with the TMDB Api 

## Work Plan
1. [ ] Agree as a group on Movie Diary or Pokédex Diary.
2. [ ] Create one public repository from the starter template.
3. [ ] Set up the two pages, scripts, navbar, and Tailwind CDN.
4. [ ] Confirm Git identity and branch protection for `main`.
5. [ ] Build and review the homepage data fetching and card rendering.
6. [ ] Add search and the results dialog.
7. [ ] Add `localStorage` favourites and card state toggling.
8. [ ] Build the journal page, notes, and removal behavior.
9. [ ] Add loading, empty, and error states.
10. [ ] Test the complete user flow as a group.
11. [ ] Prepare the mandatory presentation.
