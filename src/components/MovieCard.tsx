import { Link } from "@tanstack/react-router";
import { cn } from "../lib/cn";
import type { Movie } from "../types";
import { imamgeUrl } from "../lib/tmdb";
import { FavoriteButton } from "./FavoriteButton";

export const MovieCard = ({
  movie,
  className,
}: {
  movie: Movie;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "group relative aspect-2/3 overflow-hidden rounded bg-zinc-800",
        className
      )}
    >
      <Link
        to="/movies/$movieId"
        params={{ movieId: String(movie.id) }}
        className="block h-full"
      >
        <img
          src={imamgeUrl(movie.poster_path)}
          alt={movie.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
        />
      </Link>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 p-2 opacity-0 transition group-hover:opacity-100">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">{movie.title}</p>
          <p className="text-xs text-white/70">
            ★ {movie.vote_average.toFixed(1)}
          </p>
        </div>
        <FavoriteButton
          movie={movie}
          className="pointer-events-auto shrink-0"
        />
      </div>
    </div>
  );
};
