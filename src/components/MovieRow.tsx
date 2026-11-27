import type { Movie } from "../types";
import { MovieCard } from "./MovieCard";

export const MovieRow = ({
  title,
  movies,
}: {
  title: string;
  movies: Movie[];
}) => {
  return (
    <section className="flex flex-col gap-3 px-6 md:px-12">
      <h2 className="text-xl font-bold">{title}</h2>
      <div className="flex gap-2 overflow-x-auto pb-4">
        {movies.map((m) => (
          <MovieCard key={m.id} movie={m} className="w-36 shrink-0 md:w-44" />
        ))}
      </div>
    </section>
  );
};
