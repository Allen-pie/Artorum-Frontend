import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// import App from './App.tsx'
import HomePage from "./pages/home.tsx";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router";
import NavBar from "./custom-components/navbar.tsx";
import {
  QueryClient,
  QueryClientProvider
} from "@tanstack/react-query";

const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <NavBar />
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>
);
