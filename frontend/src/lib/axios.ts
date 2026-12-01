import axios from 'axios'

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true // Enviar cookies de autenticación automáticamente
})

// Interceptor para agregar el token JWT a cada request
api.interceptors.request.use(config => {
    const token = localStorage.getItem('AUTH_TOKEN')
    if (token) {
        config.headers = config.headers || {}
        config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
})

// Interceptor para manejar expiración de token
api.interceptors.response.use(
    response => response,
    error => {
        if (error.response && error.response.status === 401) {
            localStorage.removeItem('AUTH_TOKEN');
            window.location.href = '/login'; // Cambia la ruta si tu login es diferente
        }
        return Promise.reject(error);
    }
);

export default api