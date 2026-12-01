import axios from 'axios';

const API_URL = '/api/banco-imagenes'; // ✅ Asegúrate de que esta ruta coincida con tu backend

// Obtener las imágenes desde Cloudinary (ya no vienen como nombres, sino como URLs + public_id)
export async function getBancoImagenes(): Promise<{ url: string; public_id: string }[]> {
  const res = await axios.get<{ imagenes: { url: string; public_id: string }[] }>(API_URL);
  return res.data.imagenes || [];
}

// Subir imagen a Cloudinary
export async function uploadImagen(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);

  const res = await axios.post<{ url: string }>(
    API_URL,
    formData,
    {
      headers: { 'Content-Type': 'multipart/form-data' },
      withCredentials: true
    }
  );

  return res.data.url; // ✅ URL pública de la imagen subida
}

// Eliminar imagen de Cloudinary por public_id
export async function deleteImagen(publicId: string) {
  await axios.delete(`${API_URL}/${publicId}`, { withCredentials: true });
}
