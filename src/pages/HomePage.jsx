
import { useState, useEffect, useCallback, useRef } from "react";
import { Header } from "@/components/Header";
import { MovieCard } from "@/components/MovieCard";
import { MovieGridSkeleton } from "@/components/Skeletons";
import { getTrending, searchMovies, discoverByGenres } from "@/services/tmdb";
import { useWatchlist } from "@/hooks/useWatchlist";
import { useRecentlyViewed } from "@/hooks/useRecentlyViewed";
import { useDebounce } from "@/hooks/useDebounce";
import { AlertCircle, TrendingUp, Sparkles } from "lucide-react";

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const debouncedQuery = useDebounce(searchQuery, 400);
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const { getRecommendedGenres } = useRecentlyViewed();
  const observerRef = useRef(null);
  const sentinelRef = useRef(null);

  const fetchMovies = useCallback(async (query, pageNum, append = false) => {
    if (!append) setLoading(true);
    else setLoadingMore(true);
    setError("");

    try {
      const data = query
        ? await searchMovies(query, pageNum)
        : await getTrending(pageNum);

      setMovies((prev) => (append ? [...prev, ...data.results] : data.results));
      setTotalPages(data.total_pages);
    } catch {
      setError("Failed to fetch movies. Please try again.");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    const genres = getRecommendedGenres();
    if (genres.length > 0) {
      discoverByGenres(genres)
        .then((data) => setRecommended(data.results.slice(0, 10)))
        .catch(() => {});
    }
  }, [getRecommendedGenres]);

  useEffect(() => {
    setPage(1);
    fetchMovies(debouncedQuery, 1);
  }, [debouncedQuery, fetchMovies]);

  useEffect(() => {
    if (observerRef.current) observerRef.current.disconnect();

    observerRef.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !loadingMore && page < totalPages) {
        const nextPage = page + 1;
        setPage(nextPage);
        fetchMovies(debouncedQuery, nextPage, true);
      }
    });

    if (sentinelRef.current) observerRef.current.observe(sentinelRef.current);

    return () => observerRef.current?.disconnect();
  }, [page, totalPages, loadingMore, debouncedQuery, fetchMovies]);

  const handleToggleWatchlist = (movie) => {
    if (isInWatchlist(movie.id)) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="container mx-auto px-4 py-6 space-y-8">
        {!debouncedQuery && recommended.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold text-foreground">Recommended for You</h2>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {recommended.map((movie) => (
                <div key={movie.id} className="shrink-0 w-40">
                  <MovieCard
                    movie={movie}
                    isInWatchlist={isInWatchlist(movie.id)}
                    onToggleWatchlist={handleToggleWatchlist}
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        <section>
          <div className="flex items-center gap-2 mb-4">
            {debouncedQuery ? (
              <h2 className="text-xl font-bold text-foreground">
                Results for "{debouncedQuery}"
              </h2>
            ) : (
              <>
                <TrendingUp className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-bold text-foreground">Trending Now</h2>
              </>
            )}
          </div>

          {error && (
            <div className="flex items-center gap-2 p-4 rounded-lg bg-destructive/10 text-destructive mb-4">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {loading ? (
            <MovieGridSkeleton />
          ) : movies.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-lg text-muted-foreground">No movies found</p>
              {debouncedQuery && (
                <p className="text-sm text-muted-foreground mt-1">Try a different search term</p>
              )}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {movies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    isInWatchlist={isInWatchlist(movie.id)}
                    onToggleWatchlist={handleToggleWatchlist}
                  />
                ))}
              </div>

              <div ref={sentinelRef} className="h-10 flex items-center justify-center">
                {loadingMore && (
                  <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                )}
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}
