import { createFileRoute } from "@tanstack/react-router";
import { useFavorites } from "../store/favorites";
import { MovieCard } from "../components/MovieCard";

export const Route = createFileRoute("/my-list")({
  component: MyList,
});

function MyList() {
  const movies = useFavorites((s) => s.movies);

  return (
    <main className="flex flex-col gap-6 px-6 pt-24 md:px-12">
      <title>내가 찜한 콘텐츠 | MY-FLIX</title>
      <h1 className="text-2xl font-bold">내가 찜한 콘텐츠</h1>
      {movies.length === 0 ? (
        <p className="text-white/60">
          아직 찜한 영화가 없어요. 포스터의 + 버튼을 눌러보세요.
        </p>
      ) : (
        <div className="grid grid-cols-3 gap-2 md:grid-cols-6">
          {movies.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      )}
    </main>
  );
}
