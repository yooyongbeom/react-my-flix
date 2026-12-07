import { createFileRoute, redirect } from "@tanstack/react-router";
import { useFavorites } from "../store/favorites";
import { MovieCard } from "../components/MovieCard";
import { useAuth } from "../store/auth";
import { useQuery } from "@tanstack/react-query";
import { meQuery } from "../queries/me";

export const Route = createFileRoute("/my-list")({
  beforeLoad: ({ location }) => {
    if (!useAuth.getState().user) {
      throw redirect({ to: "/login", search: { redirect: location.href } });
    }
  },
  component: MyList,
});

function MyList() {
  const { data: me } = useQuery(meQuery);

  const movies = useFavorites((s) => s.movies);

  const heading = me ? `${me.name}님이 찜한 콘텐츠` : "내가 찜한 콘텐츠";

  return (
    <main className="flex flex-col gap-6 px-6 pt-24 md:px-12">
      <title>{`${heading} | MY-FLIX`}</title>
      <h1 className="text-2xl font-bold">{heading}</h1>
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
