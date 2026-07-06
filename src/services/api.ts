import axios from 'axios';
import router from '@/router'; // Pastikan untuk meng-import router Anda
export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
    headers: {
        'Content-Type': 'application/json',
    },
});
// Interceptor untuk Request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});
// Interceptor untuk Response
api.interceptors.response.use(
    (response) => {
        return response; // Lanjutkan jika response berhasil
    },
    (error) => {
        // Jika response error dengan status 401 (Unauthorized)
        if (error.response && error.response.status === 401) {
            // Hapus token dan data user yang kedaluwarsa dari storage
            localStorage.removeItem('access_token');
            localStorage.removeItem('user'); // opsional: jika Anda menyimpan data profil di storage
            
            // Arahkan kembali user ke halaman login
            router.push('/login'); 
        }
        return Promise.reject(error);
    }
);