/**
 * Cast card component for horizontal scroll layout
 */
import { getProfileUrl } from "@/services/tmdb";
import { User } from "lucide-react";

export function CastCard({ cast }) {
  const imgUrl = getProfileUrl(cast.profile_path);

  return (
    <div className="shrink-0 w-32 text-center group">
      <div className="w-24 h-24 mx-auto rounded-full overflow-hidden bg-muted mb-2">
        {imgUrl ? (
          <img
            src={imgUrl}
            alt={cast.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <User className="w-8 h-8 text-muted-foreground" />
          </div>
        )}
      </div>
      <p className="text-sm font-medium text-foreground truncate">{cast.name}</p>
      <p className="text-xs text-muted-foreground truncate">{cast.character}</p>
    </div>
  );
}
