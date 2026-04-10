/**
 * Watchlist page — displays saved movies from localStorage
 */
import { Header } from "@/components/Header";
import { MovieCard } from "@/components/MovieCard";
import { useWatchlist } from "@/hooks/useWatchlist";
import { Bookmark } from "lucide-react";
import { Link } from "react-router-dom";

export default function WatchlistPage() {
  const { watchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-2 mb-6">
          <Bookmark className="w-5 h-5 text-primary" />
          <h1 className="text-2xl font-bold text-foreground">My Watchlist</h1>
          <span className="text-sm text-muted-foreground ml-2">({watchlist.length} movies)</span>
        </div>

        {watchlist.length === 0 ? (
          <div className="text-center py-20 animate-fade-in">
            <Bookmark className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-lg text-muted-foreground">Your watchlist is empty</p>
            <p className="text-sm text-muted-foreground mt-1">Start adding movies to keep track of what to watch</p>
            <Link
              to="/"
              className="inline-block mt-4 px-5 py-2 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Browse Movies
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {watchlist.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                isInWatchlist={isInWatchlist(movie.id)}
                onToggleWatchlist={() => removeFromWatchlist(movie.id)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
