/**
 * Watchlist hook — persists movie IDs and data in localStorage
 */
import { useState, useCallback } from "react";

const STORAGE_KEY = "moviedb_watchlist";

function loadWatchlist() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState(loadWatchlist);

  const persist = (movies) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
    setWatchlist(movies);
  };

  const addToWatchlist = useCallback((movie) => {
    const current = loadWatchlist();
    if (!current.find((m) => m.id === movie.id)) {
      persist([...current, movie]);
    }
  }, []);

  const removeFromWatchlist = useCallback((movieId) => {
    persist(loadWatchlist().filter((m) => m.id !== movieId));
  }, []);

  const isInWatchlist = useCallback(
    (movieId) => watchlist.some((m) => m.id === movieId),
    [watchlist]
  );

  return { watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist };
}
