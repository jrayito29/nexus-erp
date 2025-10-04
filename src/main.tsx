import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import router from "./routes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createTheme } from "react-data-table-component";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

createTheme("dark", {
  text: {
    //primary: "#268bd2",
    //secondary: "#2aa198",
  },
  background: {
    default: "#212121",
  },
  context: {
    //background: "#cb4b16",
    //text: "#FFFFFF",
  },
  divider: {
    //default: "#073642",
  },
  button: {
    //default: "#2aa198",
    //hover: "rgba(0,0,0,.08)",
    //focus: "rgba(255,255,255,.12)",
    //disabled: "rgba(255, 255, 255, .34)",
  },
  sortFocus: {
    //default: "#2aa198",
  },
});

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <RouterProvider router={router} />
  </QueryClientProvider>
);
