import { createFileRoute, redirect } from "@tanstack/react-router";
import { useFavorites } from "../store/favorites";
import { useAuth } from "../store/auth";
import { useQuery } from "@tanstack/react-query";
import { meQuery } from "../queries/me";
import { useShallow } from "zustand/react/shallow";

import {
  DragDropContext,
  Draggable,
  Droppable,
  type DropResult,
} from "@hello-pangea/dnd";
import { imageUrl } from "../lib/tmdb";
import { FavoriteButton } from "../components/FavoriteButton";
import { cn } from "../lib/cn";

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

  const { movies, reorder } = useFavorites(
    useShallow((s) => ({
      movies: s.movies,
      reorder: s.reorder,
    })),
  );

  // 아래처럼 값을 하나씩 꺼내는걸 권장함
  // const movies = useFavorites((s) => s.movies);
  // const reorder = useFavorites((s) => s.reorder);

  const onDragEnd = ({ source, destination }: DropResult) => {
    if (!destination || destination.index === source.index) return;
    reorder(source.index, destination.index);
  };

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
        // <div className="grid grid-cols-3 gap-2 md:grid-cols-6">
        //   {movies.map((m) => (
        //     <MovieCard key={m.id} movie={m} />
        //   ))}
        // </div>
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="my-list">
            {(provided) => (
              <ol
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="flex max-w-2xl flex-col gap-2"
              >
                {movies.map((movie, index) => (
                  <Draggable
                    key={movie.id}
                    draggableId={String(movie.id)}
                    index={index}
                  >
                    {(provided, snapshot) => (
                      <li
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className={cn(
                          "flex items-center gap-4 rounded bg-zinc-900 p-2",
                          snapshot.isDragging && "ring-2 ring-brand",
                        )}
                      >
                        <span className="w-6 text-center text-white/50">
                          {index + 1}
                        </span>
                        <img
                          src={imageUrl(movie.poster_path)}
                          alt=""
                          className="w-12 rounded"
                        />
                        <span className="flex-1 font-bold">{movie.title}</span>
                        <FavoriteButton movie={movie} />
                      </li>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </ol>
            )}
          </Droppable>
        </DragDropContext>
      )}
    </main>
  );
}
