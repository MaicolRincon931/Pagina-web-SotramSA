import { useForm } from "react-hook-form";
import type { dataLogin } from "../../types";
import ErrorMessage from "../../components/ErrorMessage";
import { loginSchema, login } from "../../api/AuthAPI";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Login() {
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors }, setError } = useForm<dataLogin>({
        resolver: zodResolver(loginSchema)
    });

    const loginForm = async (data: dataLogin) => {
        try {
            await login(data);
            toast.success("Bienvenido");
            navigate("/admin");
        } catch (error: any) {
            setError("correo", { message: error?.response?.data?.error || "Error de autenticación" });
            setError("password", { message: error?.response?.data?.error || "Error de autenticación" });
        }
    };

    return (
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#179c3c]/10 via-white to-gray-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 px-4 py-12 transition-colors">
        <div className="w-full max-w-md bg-white/95 dark:bg-gray-900/95 p-10 rounded-3xl shadow-2xl border border-[#179c3c]/20 dark:border-[#179c3c]/30 relative">
          <h2 className="text-3xl font-extrabold mb-8 text-center text-[#179c3c] dark:text-[#179c3c] drop-shadow-lg tracking-tight">Iniciar sesión</h2>

          <form className="flex flex-col space-y-6" onSubmit={handleSubmit(loginForm)}>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold mb-2 text-[#179c3c]">Correo electrónico</label>
              <input
                type="email"
                id="correo"
                placeholder="usuario@correo.com"
                className="w-full px-4 py-3 rounded-lg bg-white dark:bg-gray-900 border border-[#179c3c]/30 dark:border-[#179c3c]/40 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#179c3c]"
                {...register("correo")}
              />
              {errors.correo && (
                <ErrorMessage>{errors.correo?.message as String}</ErrorMessage>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold mb-2 text-[#179c3c]">Contraseña</label>
              <input
                type="password"
                id="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-lg bg-white dark:bg-gray-900 border border-[#179c3c]/30 dark:border-[#179c3c]/40 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#179c3c]"
                {...register('password')}
              />
              {errors.password && (
                <ErrorMessage>
                  {errors.password.message}
                </ErrorMessage>
              )}
            </div>

            <button
              type="submit"
              className="bg-[#179c3c] hover:bg-green-800 text-white font-bold py-3 rounded-lg shadow-lg transition-colors text-lg tracking-wide"
            >
              Ingresar
            </button>
          </form>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-8 text-center">
            ¿No tienes una cuenta? Comunícate al área de Sistemas<br />
            <span className="font-semibold text-[#179c3c]">maicol.antonio@sotramsa.com</span>
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-6 text-center">
            <a href="/" className="text-[#179c3c] hover:underline">Regresar a la página principal</a>
          </p>
        </div>
      </section>
    );
}
