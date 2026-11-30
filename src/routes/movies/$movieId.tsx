import { createFileRoute } from "@tanstack/react-router";
import { dummyMovies } from "../../data/dummy";

export const Route = createFileRoute("/movies/$movieId")({
  component: MovieDetail,
});

function MovieDetail() {
  const { movieId } = Route.useParams();
  const movie = dummyMovies.find((m) => m.id === Number(movieId));
  if (!movie) return <p className="px-12 pt-32">영화를 찾을 수 없어요.</p>;

  return (
    <main className="flex flex-col gap-8 px-6 pt-32 md:flex-row md:px-12">
      <title>{`${movie.title} | MY-FLIX`}</title>
      <img
        src={movie.poster_path ?? ""}
        alt={movie.title}
        className="w-48 self-start rounded md:w-64"
      />
      <div className="flex max-w-2xl flex-col gap-4">
        <h1 className="font-display text-5xl">{movie.title}</h1>
        <p className="text-sm text-white/60">
          {movie.release_date} · ★ {movie.vote_average.toFixed(1)}
        </p>
        <p className="leading-relaxed text-white/80">{movie.overview}</p>
      </div>
    </main>
  );
}
