import { create } from "zustand";
import { checkSesion, login } from "../Controllers/employees_controller";

type UserStore = {
  user: string | null;
  login: (user: UserLogin) => Promise<AuthResponse>;
  verifySession: () => Promise<AuthResponse>;
};

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  login: async (user: UserLogin) => {
    const data = await login(user);
    if (!data.auth) {
      throw new Error(data.message ?? "Ocurrio un error al iniciar sesión");
    }
    set({ user: "hay un usuario desde login" });
    return data;
  },
  verifySession: async () => {
    console.log("verificando la sesión");
    const data: AuthResponse = await checkSesion();
    if (!data.auth) throw new Error(data.message);
    set({ user: "Hay un usuario autenticado" });
    return data;
  },
}));
