import type { RouteObject } from "react-router";

export default {
  lazy: () => import("./lazy"),
  index: true,
} as RouteObject;
