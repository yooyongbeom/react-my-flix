//import moduleName from 'module';

import { Link } from "@tanstack/react-router";
import type { Movie } from "../types";
import { imageUrl } from "../lib/tmdb";

import { motion } from "motion/react";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export const Hero = ({ movie }: { movie: Movie }) => {
  return (
    <section className="relative h-[70vh] min-h-105 w-full">
      <img
        src={imageUrl(movie.backdrop_path, "original")}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from -ink via-ink/40 to-transparent" />
      {/* <div className="relative flex h-full max-w-2xl flex-col justify-end gap-4 px-6 pb-16 md:px-12">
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
      </div> */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative flex h-full max-w-2xl flex-col justify-end gap-4 px-6 pb-16 md:px-12"
      >
        <motion.h1
          variants={item}
          className="font-display text-5xl md:text-7xl"
        >
          {movie.title}
        </motion.h1>
        <motion.p variants={item} className="line-clamp-3 text-white/80">
          {movie.overview}
        </motion.p>
        <motion.div variants={item} className="flex gap-3">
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
        </motion.div>
      </motion.div>
    </section>
  );
};
