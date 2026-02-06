import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { Events } from "./pages/Events";
import { Verifications } from "./pages/Verifications";
import { Users } from "./pages/Users";
import { Statistics } from "./pages/Statistics";
import { Settings } from "./pages/Settings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "events", Component: Events },
      { path: "verifications", Component: Verifications },
      { path: "users", Component: Users },
      { path: "statistics", Component: Statistics },
      { path: "settings", Component: Settings },
    ],
  },
]);
