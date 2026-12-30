import { findEvent } from "@/features/events/events";

const TITLES: Record<string, string> = {
  "/services": "Services",
  "/about": "About us",
  "/signin": "Sign in",
  "/signup": "Create an account",
};

export const pageTitle = (pathname: string) => {
  const title = TITLES[pathname] ?? findEvent(/^\/service\/(.+)$/.exec(pathname)?.[1])?.name;
  return title ? `${title} | DreamCraft Events` : "DreamCraft Events";
};
