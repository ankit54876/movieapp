
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Star, Clock, Calendar, Plus, Check } from "lucide-react";
import { getMovieDetails, getCredits, getBackdropUrl, getPosterUrl } from "@/services/tmdb";
import { CastCard } from "@/components/CastCard";
import { DetailsSkeleton } from "@/components/Skeletons";
import { useWatchlist } from "@/hooks/useWatchlist";
import { useRecentlyViewed } from "@/hooks/useRecentlyViewed";
import { Header } from "@/components/Header";

export default function MovieDetailsPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const { addViewed } = useRecentlyViewed();

  useEffect(() => {
    if (!id) return;
    const movieId = Number(id);
    setLoading(true);
    setError("");

    Promise.all([getMovieDetails(movieId), getCredits(movieId)])
      .then(([details, credits]) => {
        setMovie(details);
        setCast(credits.cast.slice(0, 20));
        addViewed(details);
      })
      .catch(() => setError("Failed to load movie details"))
      .finally(() => setLoading(false));
  }, [id, addViewed]);

  if (loading) return (
    <div className="min-h-screen bg-background">
      <Header />
      <DetailsSkeleton />
    </div>
  );

  if (error || !movie) return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-lg text-destructive">{error || "Movie not found"}</p>
        <Link to="/" className="text-primary hover:underline mt-4 inline-block">Back to Home</Link>
      </div>
    </div>
  );

  const backdrop = getBackdropUrl(movie.backdrop_path);
  const inWatchlist = isInWatchlist(movie.id);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        {backdrop ? (
          <img src={backdrop} alt="" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-muted" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </div>

      <div className="container mx-auto px-4 -mt-40 relative z-10 animate-fade-in">
        <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="shrink-0 w-48 md:w-64">
            <img src={getPosterUrl(movie.poster_path)} alt={movie.title} className="w-full rounded-xl shadow-lg" />
          </div>

          <div className="flex-1 space-y-4">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">{movie.title}</h1>

            {movie.tagline && (
              <p className="text-muted-foreground italic">"{movie.tagline}"</p>
            )}

            <div className="flex flex-wrap items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-primary fill-primary" />
                <span className="font-semibold text-foreground">{movie.vote_average.toFixed(1)}</span>
              </div>
              {movie.runtime > 0 && (
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>{Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m</span>
                </div>
              )}
              <div className="flex items-center gap-1 text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span>{movie.release_date}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {movie.genres.map((g) => (
                <span key={g.id} className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                  {g.name}
                </span>
              ))}
            </div>

            <button
              onClick={() => inWatchlist ? removeFromWatchlist(movie.id) : addToWatchlist(movie)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm transition-all ${
                inWatchlist
                  ? "bg-primary/10 text-primary hover:bg-primary/20"
                  : "bg-primary text-primary-foreground hover:opacity-90"
              }`}
            >
              {inWatchlist ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              {inWatchlist ? "In Watchlist" : "Add to Watchlist"}
            </button>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">Overview</h2>
              <p className="text-muted-foreground leading-relaxed">{movie.overview || "No overview available."}</p>
            </div>
          </div>
        </div>

        {cast.length > 0 && (
          <section className="mt-12 mb-8">
            <h2 className="text-xl font-bold text-foreground mb-4">Cast</h2>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {cast.map((c) => (
                <CastCard key={c.id} cast={c} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
