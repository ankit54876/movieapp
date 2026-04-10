/**
 * TMDB API service
 * Handles all communication with The Movie Database API
 */

const API_KEY = "2dca580c2a14b55200e784d157207b4d";
const BASE_URL = "https://api.themoviedb.org/3";
export const IMG_BASE = "https://image.tmdb.org/t/p";

async function fetchTMDB(endpoint, params = {}) {
  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.set("api_key", API_KEY);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`TMDB API error: ${res.status}`);
  return res.json();
}

/** Fetch trending movies for the week */
export const getTrending = (page = 1) =>
  fetchTMDB("/trending/movie/week", { page: String(page) });

/** Search movies by query */
export const searchMovies = (query, page = 1) =>
  fetchTMDB("/search/movie", { query, page: String(page) });

/** Get full movie details */
export const getMovieDetails = (id) =>
  fetchTMDB(`/movie/${id}`);

/** Get cast and crew */
export const getCredits = (id) =>
  fetchTMDB(`/movie/${id}/credits`);

/** Discover movies by genre IDs */
export const discoverByGenres = (genreIds, page = 1) =>
  fetchTMDB("/discover/movie", {
    with_genres: genreIds.join(","),
    sort_by: "popularity.desc",
    page: String(page),
  });

/** Get poster URL with fallback */
export const getPosterUrl = (path, size = "w500") =>
  path ? `${IMG_BASE}/${size}${path}` : "/placeholder.svg";

/** Get backdrop URL */
export const getBackdropUrl = (path, size = "w1280") =>
  path ? `${IMG_BASE}/${size}${path}` : null;

/** Get profile image URL */
export const getProfileUrl = (path, size = "w185") =>
  path ? `${IMG_BASE}/${size}${path}` : null;
