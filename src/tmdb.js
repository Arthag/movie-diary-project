
import {TMDB_TOKEN} from './config.js';

const tmdbUrl = "https://api.themoviedb.org/3/";
const tmdbSearchPath = "search/movie";
const tmdbPopularPath = "movie/popular";
const tmdbTailerPath = "movie/{movieId}/videos";

export const getTMDBData = async (path, param={}) => {
    const query = new URLSearchParams(param);
    const queryString = query.toString();
    const res = await fetch(`${tmdbUrl}/${path}${queryString ? `?${queryString}` : ''}`, {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${TMDB_TOKEN}`,
        },
    });
    if (!res.ok) {
        throw new Error(`Error: ${res.status}`);
    }
    return await res.json();
}

//Easy function for Search
export const TMDB_Search = (input = {}) => {
  const params =
    typeof input === 'string'
      ? { query: input }
      : input;

  return getTMDBData(tmdbSearchPath, params);
};

//Easy function for Popular
export const TMDB_Popular = (params = {}) => getTMDBData(tmdbPopularPath, params);

//Function to get Trailer
export const TMDB_Trailer = async (movieId) => {
  const pathWithId = tmdbTailerPath.replace("{movieId}",movieId);
  const availableTrailers = await getTMDBData(pathWithId);
  return availableTrailers.results.filter(
    (video) => video.site === "YouTube" && video.type === "Trailer"
  );
};

