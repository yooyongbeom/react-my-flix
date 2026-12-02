//import moduleName from 'module';

import { Link } from "@tanstack/react-router";
import type { Movie } from "../types";
import { imamgeUrl } from "../lib/tmdb";

export const Hero = ({ movie }: { movie: Movie }) => {
  return (
    <section className="relative h-[70vh] min-h-105 w-full">
      <img
        src={imamgeUrl(movie.backdrop_path, "original")}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from -ink via-ink/40 to-transparent" />
      <div className="relative flex h-full max-w-2xl flex-col justify-end gap-4 px-6 pb-16 md:px-12">
        <h1 className="font-display text-5xl md:text-7xl">{movie.title}</h1>
        <p className="line-clamp-3 text-white/80">{movie.overview}</p>
        <div className="flex gap-3">
          <button className="rounded bg-white px-6 py-2 font-bold text-ink hover:bg-white/80">
            ▶ 재생
          </button>
          <Link
            to="/movies/$movieId"
            params={{ movieId: String(movie.id) }}
            className="rounded bg-white/20 px-6 py-2 font-bold hover:bg-white/30"
          >
            상세 정보
          </Link>
        </div>
      </div>
    </section>
  );
};
