import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/my-list")({
  component: MyList,
});

function MyList() {
  return (
    <main className="px-6 pt-24 md:px-12">
      <h1 className="text-2xl font-bold">내가 찜한 콘텐츠</h1>
    </main>
  );
}
