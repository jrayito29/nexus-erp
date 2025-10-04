import { Alert } from "flowbite-react";
import { Controller, useForm, type SubmitHandler } from "react-hook-form";
import { Navigate } from "react-router";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useUserStore } from "../store/userStore";
import { toast } from "sonner";

export const Login = () => {
  const { user, verifySession, login } = useUserStore((state) => state);
  const { isLoading } = useQuery({
    queryKey: ["verfy-session"],
    queryFn: verifySession,
  });

  const { mutate, error } = useMutation({
    mutationKey: ["login"],
    mutationFn: (data: UserLogin) => login(data),
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const { control, handleSubmit } = useForm({
    defaultValues: {
      company: "",
      email: "",
      password: "",
    },
  });

  const onSubmit: SubmitHandler<UserLogin> = (data: UserLogin) => {
    mutate(data);
    /*login(data)
      .then((userResponse: AuthResponse) => {
        const { auth } = userResponse;
        if (auth) {
          //navigate("/", { viewTransition: true });
        }
        //setResponse(userResponse);
      })
      .catch((err) => console.error("Error:", err));*/
  };

  if (isLoading) return <h1>Cargando desde loading login</h1>;

  if (user) return <Navigate to="/" />;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Sign In
        </h2>
        {error && (
          <Alert color="failure" className="mb-3">
            <span className="font-medium">{error.message}</span>
          </Alert>
        )}
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre o número de empresa:
            </label>
            <Controller
              name="company"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <input
                  {...field}
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  placeholder="mi sistema"
                />
              )}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Coreeo electrónico:
            </label>
            <Controller
              name="email"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <input
                  {...field}
                  type="email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  placeholder="your@email.com"
                />
              )}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contraseña:
            </label>
            <Controller
              name="password"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <input
                  {...field}
                  type="password"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  placeholder="••••••••"
                />
              )}
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span className="ml-2 text-sm text-gray-600">Remember me</span>
            </label>
            <a
              href="#"
              className="text-sm text-indigo-600 hover:text-indigo-500"
            >
              Forgot password?
            </a>
          </div>

          <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors">
            Sign In
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          Don't have an account?
          <a
            href="#"
            className="text-indigo-600 hover:text-indigo-500 font-medium"
          >
            Sign up
          </a>
        </div>
      </div>
    </div>
  );
};
