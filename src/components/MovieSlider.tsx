import { AnimatePresence } from "motion/react";
import { motion } from "motion/react";
import type { Movie } from "../types";
import { MovieCard } from "./MovieCard";
import { imageUrl } from "../lib/tmdb";
import { Link } from "@tanstack/react-router";
import { useState } from "react";

const PER_PAGE = 6;
const slideVariants = {
  enter: (direction: number) => ({ x: direction > 0 ? "100%" : "-100%" }),
  center: { x: 0 },
  exit: (direction: number) => ({ x: direction > 0 ? "-100%" : "100%" }),
};

export function MovieSlider({
  title,
  movies,
}: {
  title: string;
  movies: Movie[];
}) {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const [preview, setPreview] = useState<Movie | null>(null);

  const pageCount = Math.ceil(movies.length / PER_PAGE);
  const visible = movies.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

  const paginate = (dir: number) => {
    setDirection(dir);
    setPage((p) => (p + dir + pageCount) % pageCount);
  };

  return (
    <section className="group/slider relative flex flex-col gap-3 px-6 md:px-12">
      <h2 className="text-xl font-bold">{title}</h2>
      <div className="relative overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={page}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "tween", duration: 0.6 }}
            className="grid grid-cols-3 gap-2 md:grid-cols-6"
          >
            {visible.map((m) => (
              <MovieCard
                key={m.id}
                movie={m}
                layoutId={`${title}-${m.id}`}
                onPreview={() => setPreview(m)}
              ></MovieCard>
            ))}
          </motion.div>
        </AnimatePresence>
        <button
          onClick={() => paginate(-1)}
          aria-label="이전"
          className="absolute inset-y-0 left-0 z-10 w-10 bg-black/50 text-3xl opacity-0 transition group-hover/slider:opacity-100"
        >
          {"<"}
        </button>
        <button
          onClick={() => paginate(1)}
          aria-label="다음"
          className="absolute inset-y-0 right-0 z-10 w-10 bg-black/50 text-3xl opacity-0 transition group-hover/slider:opacity-100"
        >
          {">"}
        </button>
      </div>
      <AnimatePresence>
        {preview && (
          <motion.div
            key="overlay"
            className="fixed inset-0 z-[60] flex items-start justify-center bg-black/70 px-4 pt-24"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreview(null)}
          >
            <motion.div
              layoutId={`${title}-${preview.id}`}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-lg bg-zinc-900"
            >
              <img
                src={imageUrl(preview.backdrop_path, "original")}
                alt=""
                className="aspect-video w-full object-cover"
              />
              <div className="flex flex-col gap-3 p-6">
                <h3 className="text-2xl font-bold">{preview.title}</h3>
                <p className="line-clamp-4 text-white/70">{preview.overview}</p>
                <Link
                  to="/movies/$movieId"
                  params={{ movieId: String(preview.id) }}
                  className="self-start rounded bg-white px-4 py-2 font-bold text-ink"
                >
                  상세 페이지로
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
