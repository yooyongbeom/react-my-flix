import { createBrowserRouter } from "react-router";
import { RootLayout } from "./pages/RootLayout";
import { Home } from "./pages/Home";
import { MovieDetail } from "./pages/MovieDetail";
import { SearchPage } from "./pages/SearchPage";
import { MyList } from "./pages/MyList";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "movies/:movieId", Component: MovieDetail },
      { path: "search", Component: SearchPage },
      { path: "my-list", Component: MyList },
      {
        path: "*",
        Component: () => <p className="px-12 pt-32">404 Not Found</p>,
      },
    ],
  },
]);
