/**
 * Reusable MovieCard component
 * Displays poster, title, rating, and year with hover effects
 */
import { Link } from "react-router-dom";
import { Star, Plus, Check } from "lucide-react";
import { getPosterUrl } from "@/services/tmdb";

export function MovieCard({ movie, isInWatchlist, onToggleWatchlist }) {
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : "N/A";

  return (
    <div className="group relative rounded-lg overflow-hidden bg-card transition-all duration-300 hover:scale-105 hover:shadow-[var(--shadow-elevated)] animate-fade-in">
      <Link to={`/movie/${movie.id}`}>
        <div className="aspect-[2/3] overflow-hidden">
          <img
            src={getPosterUrl(movie.poster_path)}
            alt={movie.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
        </div>
      </Link>

      {onToggleWatchlist && (
        <button
          onClick={(e) => { e.preventDefault(); onToggleWatchlist(movie); }}
          className="absolute top-2 right-2 p-1.5 rounded-full bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-primary hover:text-primary-foreground"
          aria-label={isInWatchlist ? "Remove from watchlist" : "Add to watchlist"}
        >
          {isInWatchlist ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </button>
      )}

      <div className="p-3">
        <h3 className="font-semibold text-sm text-card-foreground truncate">{movie.title}</h3>
        <div className="flex items-center justify-between mt-1">
          <span className="text-xs text-muted-foreground">{year}</span>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-primary fill-primary" />
            <span className="text-xs font-medium text-card-foreground">
              {movie.vote_average.toFixed(1)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
