import { createBrowserRouter } from "react-router-dom";
import { HomePage } from "@/pages/home";
import { RootLayout } from "./RootLayout";

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "*", element: <HomePage /> },
    ],
  },
]);
