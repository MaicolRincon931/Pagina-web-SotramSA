import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getNosotros, updateNosotros } from "../../api/NosotrosAPI";
import { useState, useRef, useEffect } from "react";
import { Pencil, Save, UploadCloud, X } from "lucide-react";
import { useRequireAuth } from "../../hooks/useRequireAuth";

export type EmpresaType = {
  _id: string;
  nombre: string;
  logo: string;
  mision: string;
  vision: string;
  historia: string;
};

export default function NosotrosAdmin() {
  useRequireAuth();
  const queryClient = useQueryClient();
  const { data, isLoading, isError, error } = useQuery<EmpresaType>({
    queryKey: ["empresa"],
    queryFn: getNosotros,
  });
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState<EmpresaType | null>(null);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (data) {
      console.log('Logo almacenado en DB:', data.logo);
      console.log('URL construida:', getLogoUrl(data.logo));
    }
  }, [data]);

  const mutation = useMutation({
    mutationFn: async (form: EmpresaType & { logoFile?: File | null }) => {
      const formToSend = new FormData();
      formToSend.append("nombre", form.nombre);
      formToSend.append("mision", form.mision);
      formToSend.append("vision", form.vision);
      formToSend.append("historia", form.historia);
      if (form.logoFile) {
        formToSend.append("logo", form.logoFile);
      }
      
      console.log('Enviando FormData:', {
        nombre: form.nombre,
        mision: form.mision,
        vision: form.vision,
        historia: form.historia,
        logoFile: form.logoFile ? form.logoFile.name : 'No file'
      });
      
      const result = await updateNosotros(formToSend);
      console.log('Resultado de la API:', result);
      return result;
    },
    onSuccess: (data) => {
      console.log('Actualización exitosa:', data);
      queryClient.invalidateQueries({ queryKey: ["empresa"] });
      handleCancelEdit();
    },
    onError: (error) => {
      console.error("Error al actualizar:", error);
      alert("Error al actualizar la información: " + error.message);
    },
  });

  const handleStartEdit = () => {
    if (data) {
      setEditing(true);
      setFormData({ ...data });
    }
  };

  const handleCancelEdit = () => {
    setEditing(false);
    setFormData(null);
    setLogoFile(null);
    setLogoPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!editing || !formData) return;
    const { name, value } = e.target;
    setFormData(prev => prev ? { ...prev, [name]: value } : prev);
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Verificar tipo de archivo
      if (!["image/png", "image/svg+xml", "image/jpeg", "image/jpg"].includes(file.type)) {
        alert("Solo se permiten archivos PNG, SVG, JPG o JPEG.");
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
        return;
      }
      
      // Verificar tamaño (máximo 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("El archivo es demasiado grande. Máximo 5MB.");
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
        return;
      }
      
      setLogoFile(file);
      setLogoPreview(URL.createObjectURL(file));
      console.log('Archivo seleccionado:', file.name, file.type, file.size);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData) return;

    // Validaciones básicas
    if (!formData.nombre.trim()) {
      alert("El nombre es requerido");
      return;
    }
    if (!formData.mision.trim()) {
      alert("La misión es requerida");
      return;
    }
    if (!formData.vision.trim()) {
      alert("La visión es requerida");
      return;
    }
    if (!formData.historia.trim()) {
      alert("La historia es requerida");
      return;
    }

    console.log('Enviando formulario con datos:', formData);
    console.log('Archivo de logo:', logoFile);
    
    mutation.mutate({ ...formData, logoFile });
  };

  // Función corregida para construir la URL del logo
  const getLogoUrl = (logoName: string) => {
    if (!logoName) return null;

    // Si ya es una URL absoluta, la usamos
    if (logoName.startsWith('http://') || logoName.startsWith('https://')) {
      return logoName;
    }

    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'dvcivmg4z';
    
    // Construir URL con el public_id completo (incluye la carpeta)
    // El backend guarda el public_id que ya incluye la carpeta 'sotram'
    return `https://res.cloudinary.com/${cloudName}/image/upload/${logoName}`;
  };

  // Componente para mostrar logo con fallback y mejor manejo de errores
  const LogoDisplay = ({ logoUrl }: { logoUrl: string | null }) => {
    const [loadError, setLoadError] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    if (!logoUrl) {
      return (
        <div className="w-32 h-32 bg-gray-200 rounded-md border border-gray-300 flex items-center justify-center">
          <span className="text-gray-500 text-sm">Sin logo</span>
        </div>
      );
    }

    if (loadError) {
      return (
        <div className="w-32 h-32 bg-red-50 rounded-md border border-red-300 flex items-center justify-center">
          <span className="text-red-500 text-sm">Error al cargar</span>
        </div>
      );
    }

    return (
      <div className="relative w-32 h-32">
        {isLoading && (
          <div className="absolute inset-0 bg-gray-200 rounded-md border border-gray-300 flex items-center justify-center">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-600"></div>
          </div>
        )}
        <img
          src={logoUrl}
          alt="Logo de la empresa"
          className="w-32 h-32 object-contain rounded-md border border-gray-300 bg-gray-50"
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setLoadError(true);
            setIsLoading(false);
            console.error('Error al cargar imagen:', logoUrl);
          }}
        />
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto mt-10 px-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-800 mx-auto mb-4"></div>
          <p className="text-slate-600">Cargando información...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="max-w-5xl mx-auto mt-10 px-4">
        <div className="text-center bg-red-50 p-6 rounded-lg">
          <p className="text-red-600">Error al cargar la información: {error.message}</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="max-w-5xl mx-auto mt-10 px-4">
        <div className="text-center bg-gray-50 p-6 rounded-lg">
          <p className="text-gray-600">No hay datos para mostrar.</p>
        </div>
      </div>
    );
  }

  // Usar los datos correctos según el estado
  const empresa = editing && formData ? formData : data;

  return (
    <div className="max-w-5xl mx-auto mt-10 px-4 bg-white dark:bg-gray-900 rounded-xl shadow-md">
      <h2 className="text-3xl font-bold text-center text-slate-800 mb-8">
        Información de la Empresa
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Sección del Logo y Nombre */}
        <div className="flex flex-col md:flex-row items-center gap-6 mb-10 bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md">
          <div className="relative group">
            {logoPreview ? (
              <img
                src={logoPreview}
                alt="Preview del logo"
                className="w-32 h-32 object-contain rounded-md border border-gray-300 bg-gray-50"
              />
            ) : (
              <LogoDisplay logoUrl={getLogoUrl(empresa.logo)} />
            )}
            {editing && (
              <div className="absolute bottom-2 right-2 flex gap-2">
                <button
                  type="button"
                  className="bg-slate-800 text-white p-2 rounded-full shadow-lg hover:bg-slate-900 transition flex items-center"
                  onClick={() => fileInputRef.current?.click()}
                  title="Cambiar logo"
                >
                  <UploadCloud size={18} />
                </button>
                {logoFile && (
                  <button
                    type="button"
                    className="bg-red-600 text-white p-2 rounded-full shadow-lg hover:bg-red-700 transition flex items-center"
                    onClick={() => {
                      setLogoFile(null);
                      setLogoPreview(null);
                      if (fileInputRef.current) {
                        fileInputRef.current.value = '';
                      }
                    }}
                    title="Quitar logo seleccionado"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png, image/svg+xml, image/jpeg, image/jpg"
              className="hidden"
              onChange={handleLogoChange}
            />
          </div>

          <div className="text-center md:text-left w-full">
            {editing ? (
              <input
                type="text"
                name="nombre"
                value={empresa.nombre}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-2 text-lg font-semibold focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                maxLength={50}
                required
                placeholder="Nombre de la empresa"
              />
            ) : (
              <h3 className="text-2xl font-bold text-slate-900">{empresa.nombre}</h3>
            )}
            <p className="text-sm text-gray-500 mt-1">Identidad corporativa</p>
            {logoFile && (
              <p className="text-sm text-green-600 mt-1">
                Nuevo logo seleccionado: {logoFile.name}
              </p>
            )}
          </div>
        </div>

        {/* Secciones de contenido */}
        <SectionCard
          title="Misión"
          name="mision"
          value={empresa.mision}
          editing={editing}
          handleChange={handleChange}
        />
        <SectionCard
          title="Visión"
          name="vision"
          value={empresa.vision}
          editing={editing}
          handleChange={handleChange}
        />
        <SectionCard
          title="Historia"
          name="historia"
          value={empresa.historia}
          editing={editing}
          handleChange={handleChange}
        />

        {/* Botones de acción */}
        <div className="flex justify-end gap-3 mt-10">
          {editing ? (
            <>
              <button
                type="button"
                className="flex items-center gap-2 bg-gray-500 text-white px-5 py-2 rounded-md hover:bg-gray-600 transition shadow"
                onClick={handleCancelEdit}
                disabled={mutation.status === "pending"}
              >
                <X size={18} /> Cancelar
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 bg-green-700 text-white px-5 py-2 rounded-md hover:bg-green-800 transition shadow disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={mutation.status === "pending"}
              >
                <Save size={18} />
                {mutation.status === "pending" ? "Guardando..." : "Guardar"}
              </button>
            </>
          ) : (
            <button
              type="button"
              className="flex items-center gap-2 bg-slate-800 text-white px-5 py-2 rounded-md hover:bg-slate-900 transition shadow"
              onClick={handleStartEdit}
            >
              <Pencil size={18} /> Editar Información
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

function SectionCard({
  title,
  name,
  value,
  editing,
  handleChange,
}: {
  title: string;
  name: keyof EmpresaType;
  value: string;
  editing: boolean;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}) {
  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md">
      <h4 className="text-lg font-semibold text-slate-700 dark:text-green-200 mb-2">{title}</h4>
      {editing ? (
        <textarea
          name={name}
          value={value}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md p-2 min-h-[100px] resize-y focus:ring-2 focus:ring-slate-500 focus:border-transparent"
          placeholder={`Ingrese la ${title.toLowerCase()}`}
          required
        />
      ) : (
        <p className="text-gray-700 dark:text-gray-200 whitespace-pre-line">
          {value || `No hay ${title.toLowerCase()} definida`}
        </p>
      )}
    </div>
  );
}