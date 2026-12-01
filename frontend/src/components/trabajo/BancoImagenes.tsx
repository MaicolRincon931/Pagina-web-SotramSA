import { useEffect, useState, useRef } from 'react';
import { FaTrash, FaPlus } from 'react-icons/fa';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL + '/banco-imagenes';

type ImagenCloud = {
  url: string;
  public_id: string;
};

export default function BancoImagenes({
  value,
  onChange,
}: {
  value: string;
  onChange: (img: string) => void;
}) {
  const [imagenes, setImagenes] = useState<ImagenCloud[]>([]);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchImagenes();
  }, []);

  const fetchImagenes = async () => {
    setLoading(true);
    try {
      const res = await axios.get<{ imagenes: ImagenCloud[] }>(API_URL);
      setImagenes(Array.isArray(res.data?.imagenes) ? res.data.imagenes : []);
    } catch {
      setImagenes([]);
    }
    setLoading(false);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    await axios.post(API_URL, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      withCredentials: true,
    });

    fetchImagenes();
  };

  const handleDelete = async (public_id: string) => {
  console.log('🧨 Eliminando imagen con ID:', public_id);
  await axios.delete(`${API_URL}/${encodeURIComponent(public_id)}`);
  fetchImagenes();
  if (value === public_id) onChange('');
};


  return (
    <div className="mb-5">
      <label className="font-semibold text-gray-700 mb-2 block">Imagen de la vacante</label>
      <div className="flex flex-wrap gap-4 items-center">
        {imagenes.map((img) => (
          <div
            key={img.public_id}
            className={`relative border-2 rounded-lg p-1 ${
              value === img.public_id ? 'border-blue-600' : 'border-gray-200'
            }`}
          >
            <img
              src={img.url}
              alt="Imagen subida"
              className={`w-20 h-20 object-cover rounded cursor-pointer ${
                value === img.public_id ? 'ring-2 ring-blue-600' : ''
              }`}
              onClick={() => onChange(img.public_id)}
              style={{ outline: value === img.public_id ? '2px solid #2563eb' : undefined }}
            />
            <button
              type="button"
              className="absolute top-0 right-0 bg-red-600 text-white rounded-full p-1 text-xs"
              onClick={() => handleDelete(img.public_id)}
            >
              <FaTrash />
            </button>
          </div>
        ))}
        <button
          type="button"
          className="w-20 h-20 flex flex-col items-center justify-center border-2 border-dashed border-gray-400 rounded-lg text-gray-400 hover:border-blue-600 hover:text-blue-600 transition"
          onClick={() => fileInputRef.current?.click()}
        >
          <FaPlus className="text-2xl" />
          <span className="text-xs">Agregar</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleUpload}
        />
      </div>
      {loading && <p className="text-xs text-gray-500 mt-2">Cargando imágenes...</p>}
    </div>
  );
}
