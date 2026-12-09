import type { HeaderSettings } from "@navigation/types/headerTypes.ts";
import type { RouteObject } from "react-router";

export type Handle = {
  header: HeaderSettings;
};

export type RouteTypes = RouteObject & {
  handle?: Handle;
  children?: RouteTypes[];
};
