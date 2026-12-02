import { cn } from "../lib/cn";
import { useFavorites } from "../store/favorites";
import type { Movie } from "../types";

export const FavoriteButton = ({
  movie,
  className,
}: {
  movie: Movie;
  className?: string;
}) => {
  const isFavorite = useFavorites((s) =>
    s.movies.some((m) => m.id === movie.id)
  );

  const toggle = useFavorites((s) => s.toggle);

  return (
    <button
      type="button"
      onClick={() => toggle(movie)}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? "찜 해제" : "찜하기"}
      className={cn(
        "grid size-8 place-items-center rounded-full border-2 border-white/70 bg-black/50 font-bold transition hover:border-white cursor-pointer",
        isFavorite && "border-brand bg-brand hover:border-brand",
        className
      )}
    >
      {isFavorite ? "✓" : "+"}
    </button>
  );
};
