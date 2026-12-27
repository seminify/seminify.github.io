import type { RouteObject } from "react-router";

export default {
  lazy: () => import("./lazy"),
  path: "posts/:slug",
} as RouteObject;
