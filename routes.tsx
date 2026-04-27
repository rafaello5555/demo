import { createBrowserRouter } from "react-router";
import { Landing } from "./pages/Landing";
import { Assessment } from "./pages/Assessment";
import { Payment } from "./pages/Payment";
import { Results } from "./pages/Results";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Landing,
  },
  {
    path: "/assessment",
    Component: Assessment,
  },
  {
    path: "/payment",
    Component: Payment,
  },
  {
    path: "/results",
    Component: Results,
  },
]);
