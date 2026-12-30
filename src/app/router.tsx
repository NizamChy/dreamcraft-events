import type { ComponentType } from "react";
import { createBrowserRouter } from "react-router-dom";
import { NotFound } from "@/components/layout/NotFound";
import HomePage from "@/features/home/HomePage";
import { ErrorPage } from "./ErrorPage";
import { MainLayout } from "./MainLayout";

// Each page is downloaded when it is first visited.
const page = (path: string, load: () => Promise<{ default: ComponentType }>) => ({
  path,
  lazy: async () => ({ Component: (await load()).default }),
});

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <div className="min-h-screen bg-plum" />,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          { path: "/", element: <HomePage /> },
          page("/services", () => import("@/features/events/EventsPage")),
          page("/service/:id", () => import("@/features/events/EventPage")),
          page("/about", () => import("@/features/home/AboutPage")),
          page("/signin", () => import("@/features/auth/SignInPage")),
          page("/signup", () => import("@/features/auth/SignUpPage")),
          { path: "*", element: <NotFound /> },
        ],
      },
    ],
  },
]);
