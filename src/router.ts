import { createBrowserRouter } from "react-router";
import Layout, { HydrateFallback, action, loader } from "./components/Layout";
import about from "./route/about";
import index from "./route/index";
import notFound from "./route/not-found";
import post from "./route/posts/$slug";

export default createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    HydrateFallback,
    loader,
    action,
    children: [index, post, about, notFound],
  },
]);
