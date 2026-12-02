import { createFileRoute } from "@tanstack/react-router";
import { movieQuery } from "../../queries/movies";
import { useSuspenseQuery } from "@tanstack/react-query";
import { imamgeUrl } from "../../lib/tmdb";
import { FavoriteButton } from "../../components/FavoriteButton";

export const Route = createFileRoute("/movies/$movieId")({
  loader: ({ context: { queryClient }, params }) =>
    queryClient.query({ ...movieQuery(params.movieId), staleTime: "static" }),
  errorComponent: ({ error }) => (
    <p className="px-12 pt-32">
      불러오지 못했어요:{" "}
      {error instanceof Error ? error.message : "알 수 없는 오류"}
    </p>
  ),
  component: MovieDetail,
});

function MovieDetail() {
  const { movieId } = Route.useParams();
  const { data: movie } = useSuspenseQuery(movieQuery(movieId));

  if (!movie) return <p className="px-12 pt-32">영화를 찾을 수 없어요.</p>;

  return (
    <main className="flex flex-col gap-8 px-6 pt-32 md:flex-row md:px-12">
      <title>{`${movie.title} | MY-FLIX`}</title>
      <img
        src={imamgeUrl(movie.backdrop_path, "original")}
        alt=""
        className="absolute inset-x-0 top-0 h-[60vh] w-full object-cover opacity-40"
      />
      <div className="relative flex flex-col gap-8 px-6 pt-40 md:flex-row md:px-12">
        <img
          src={imamgeUrl(movie.poster_path, "original")}
          alt={movie.title}
          className="w-48 self-start rounded shadow-2xl md:w-64"
        />

        <div className="flex max-w-2xl flex-col gap-4">
          <h1 className="font-display text-5xl">{movie.title}</h1>
          {movie.tagline && (
            <p className="text-lg text-white/70 italic">{movie.tagline}</p>
          )}
          <p className="text-sm text-white/60">
            {movie.release_date} · {movie.runtime}분 · ★{" "}
            {movie.vote_average.toFixed(1)}
          </p>
          <ul className="flex flex-wrap gap-2">
            {movie.genres.map((g) => (
              <li
                key={g.id}
                className="rounded border border-white/30 px-2 py-0.5 text-xs"
              >
                {g.name}
              </li>
            ))}
          </ul>
          <p className="leading-relaxed text-white/80">{movie.overview}</p>
          <FavoriteButton movie={movie} className="size-10" />
        </div>
      </div>
    </main>
  );
}
