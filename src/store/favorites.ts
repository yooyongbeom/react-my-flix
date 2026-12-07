import { create } from "zustand";
import type { Movie } from "../types";
import { persist } from "zustand/middleware";

type FavoriteStore = {
  movies: Movie[];
  toggle: (movie: Movie) => void;
  reorder: (from: number, to: number) => void;
};

export const useFavorites = create<FavoriteStore>()(
  persist(
    (set) => ({
      movies: [],
      toggle: (movie) =>
        set((s) => ({
          movies: s.movies.some((m) => m.id === movie.id)
            ? s.movies.filter((m) => m.id !== movie.id)
            : [...s.movies, movie],
        })),
      reorder: (from, to) =>
        set((s) => {
          const movies = [...s.movies];
          const [moved] = movies.splice(from, 1);
          movies.splice(to, 0, moved);
          return { movies };
        }),
    }),
    { name: "my-flix-favorites" },
  ),
);

/* 이처럼 set get을 쓰는게 보기에 더 편함
export const useFavorites = create<FavoriteStore>()(
  persist(
    (set, get) => ({
      movies: [],

      toggle(movie) {
        const movies = get().movies;
        const isSaved = movies.some((m) => m.id === movie.id);

        if (isSaved) {
          set({ movies: movies.filter((m) => m.id !== movie.id) });
        } else {
          set({ movies: [...movies, movie] });
        }
      },
    }),
    { name: "my-flix-favorites" }
  )
);
*/
