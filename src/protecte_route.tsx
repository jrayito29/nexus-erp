import { Navigate, Outlet } from "react-router";
import { Sidebar } from "./Components/Sidebar";
import { customTheme } from "./Hooks/use_theme";
import { ThemeProvider } from "flowbite-react";
import { Toaster } from "sonner";
import { useUserStore } from "./store/userStore";
import { useQuery } from "@tanstack/react-query";

export const ProtecteRoute = () => {
  const { user, verifySession } = useUserStore((state) => state);
  const { isLoading, isError } = useQuery({
    queryKey: ["verfy-session"],
    queryFn: verifySession,
    enabled: !user, // Only run if user is not authenticated
  });

  if (isLoading) return <h1>Cargando desde protecte route</h1>;

  if (!user || isError) return <Navigate to="/login" />;

  return (
    <>
      <ThemeProvider theme={customTheme}>
        <Sidebar />
        <Toaster position="top-right" richColors />
        <div className="p-4 sm:ml-64 font-rubik text-black bg-white dark:bg-[#212121] dark:text-white h-screen overflow-auto">
          <div className="p-4">
            <Outlet />
          </div>
        </div>
      </ThemeProvider>
    </>
  );
};
