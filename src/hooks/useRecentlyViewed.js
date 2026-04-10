/**
 * Recently viewed movies hook — stores last 20 viewed movies for recommendations
 */
import { useCallback } from "react";

const STORAGE_KEY = "moviedb_recently_viewed";
const MAX_ITEMS = 20;

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export function useRecentlyViewed() {
  const addViewed = useCallback((movie) => {
    const current = load().filter((m) => m.id !== movie.id);
    current.unshift(movie);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current.slice(0, MAX_ITEMS)));
  }, []);

  const getRecommendedGenres = useCallback(() => {
    const movies = load();
    const genreCount = {};
    movies.forEach((m) => {
      (m.genre_ids || m.genres?.map((g) => g.id) || []).forEach((id) => {
        genreCount[id] = (genreCount[id] || 0) + 1;
      });
    });
    return Object.entries(genreCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([id]) => Number(id));
  }, []);

  return { recentlyViewed: load(), addViewed, getRecommendedGenres };
}
