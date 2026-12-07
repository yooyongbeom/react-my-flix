import { Link } from "@tanstack/react-router";
import { cn } from "../lib/cn";
import type { Movie } from "../types";
import { imageUrl } from "../lib/tmdb";
import { FavoriteButton } from "./FavoriteButton";

import { motion } from "motion/react";

type Props = {
  movie: Movie;
  className?: string;
  layoutId?: string;
  onPreview?: () => void;
};

export const MovieCard = ({ movie, className, layoutId, onPreview }: Props) => {
  return (
    <motion.div
      layoutId={layoutId}
      className={cn(
        "group relative aspect-2/3 overflow-hidden rounded bg-zinc-800",
        className,
      )}
    >
      <Link
        to="/movies/$movieId"
        params={{ movieId: String(movie.id) }}
        className="block h-full"
      >
        <img
          src={imageUrl(movie.poster_path)}
          alt={movie.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
        />
      </Link>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 p-2 opacity-0 transition group-hover:opacity-100">
        {/* <div className="min-w-0">
          <p className="truncate text-sm font-bold">{movie.title}</p>
          <p className="text-xs text-white/70">
            ★ {movie.vote_average.toFixed(1)}
          </p>
        </div>
        <FavoriteButton
          movie={movie}
          className="pointer-events-auto shrink-0"
        /> */}
        <div className="pointer-events-auto flex shrink-0 gap-1">
          {onPreview && (
            <button
              type="button"
              onClick={onPreview}
              aria-label="미리보기"
              className="grid size-8 place-items-center rounded-full border-2 border-white/70 bg-black/50"
            >
              ⓘ
            </button>
          )}
          <FavoriteButton movie={movie} />
        </div>
      </div>
    </motion.div>
  );
};
