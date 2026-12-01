import { z } from 'zod';
import axios from '../lib/axios';

export const loginSchema = z.object({
  correo: z.string().email('El correo es obligatorio'),
  password: z.string().min(1, 'La contraseña es obligatoria'),
});

export type LoginInput = z.infer<typeof loginSchema>;

export async function login(data: LoginInput) {
  const response = await axios.post<{ token: string }>('/auth/login', {
    email: data.correo,
    password: data.password,
  });

  localStorage.setItem('AUTH_TOKEN', response.data.token); // ✅ ahora sí guarda el string correcto
  return response.data.token;
}


export async function logout() {
  await axios.post('/auth/logout', {}, { withCredentials: true });
}
