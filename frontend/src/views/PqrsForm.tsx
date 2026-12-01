import { useForm } from "react-hook-form";
import { dataPqrs } from "../data/dataPqrs";
import ErrorMessage from "../components/ErrorMessage";
import type { PQRSForm } from "../types";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { postPQRS } from "../api/PQRSApi";
import { toast } from "react-toastify";

//#TODO Falta validar la información del formulario y realizar el envio del correo 

export default function PqrsForm() {

  const [archivo, setArchivo] = useState<File | null>(null);

  const initialValues: PQRSForm = {
    tipo: "",
    nombre: "",
    correo: "",
    numero: "",
    asunto: "",
    descripcion: ""
  }

  //react hook form

  const { register, handleSubmit, formState: { errors },reset } = useForm<PQRSForm>({
    defaultValues: initialValues
  })



  const mutation = useMutation({
    mutationFn: (formData: PQRSForm) => postPQRS(formData, archivo || undefined),
    onSuccess: () => {
      toast.success("PQRS recibido, pronto recibirá respuesta");
      reset();
      setArchivo(null);
    },
    onError: (error: any) => {
      toast.error(error.message || "Error al enviar el pqrs");
    },
  });

  const onSubmit = (data: PQRSForm) => {
    mutation.mutate(data);
  };


  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setArchivo(e.target.files[0]);
    }
  };


  return (
    <section className="min-h-[80vh] bg-gradient-to-b from-[#179c3c] via-green-50 to-white dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 py-12 px-2 transition-colors">
      <div className="w-full max-w-4xl mx-auto">
        {/* Introducción */}
        <div className="bg-white/95 dark:bg-gray-900/95 shadow-xl rounded-2xl p-6 md:p-8 mb-8 border border-[#179c3c]/20 dark:border-[#179c3c]/30 backdrop-blur">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-[#179c3c] dark:text-[#179c3c] mb-4">
              Sistema de PQRS
            </h1>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              En SOTRAM S.A. valoramos tu opinión y estamos comprometidos con brindarte el mejor servicio de transporte. 
              A través de este formulario puedes presentar tus <span className="font-semibold text-[#179c3c]">Peticiones</span>, 
              <span className="font-semibold text-[#179c3c]"> Quejas</span>, 
              <span className="font-semibold text-[#179c3c]"> Reclamos</span> y 
              <span className="font-semibold text-[#179c3c]"> Sugerencias</span>.
            </p>
            <div className="grid md:grid-cols-1 gap-4 text-sm text-gray-600 dark:text-gray-400">
              <div className="bg-[#179c3c]/5 p-4 rounded-lg">
                <h3 className="font-semibold text-[#179c3c] mb-2">📝 ¿Qué puedes hacer aquí?</h3>
                <ul className="space-y-1 text-left">
                  <li>• Reportar problemas con el servicio</li>
                  <li>• Solicitar información</li>
                  <li>• Enviar sugerencias de mejora</li>
                  <li>• Presentar felicitaciones</li>
                </ul>
              </div>
              
            </div>
          </div>
        </div>

        {/* Formulario */}
        <form
          className="bg-white/90 dark:bg-gray-900/90 shadow-2xl rounded-2xl p-8 md:p-12 space-y-8 border border-[#179c3c]/20 dark:border-[#179c3c]/30 backdrop-blur"
          onSubmit={handleSubmit(onSubmit)}
          encType="multipart/form-data"
        >
          <h2 className="text-2xl font-bold text-center mb-8 text-[#179c3c] dark:text-[#179c3c]">
            Completa el formulario
            <span className="block text-sm font-medium text-gray-600 dark:text-gray-400 mt-2">Todos los campos marcados con * son obligatorios</span>
          </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Tipo de Solicitud */}
          <div className="flex flex-col gap-2">
            <label htmlFor="tipo" className="font-semibold text-[#179c3c]">Tipo de Solicitud*</label>
            <select
              id="tipo"
              className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
              {...register("tipo", { required: "Debe seleccionar un tipo de solicitud" })}
              defaultValue=""
            >
              <option value="" disabled hidden>
                -- Seleccione --
              </option>
              {dataPqrs.map((item) => (
                <option key={item.id} value={item.name}>{item.name}</option>
              ))}
            </select>
            {errors.tipo && <ErrorMessage>{errors.tipo?.message as string}</ErrorMessage>}
          </div>

          {/* Nombre */}
          <div className="flex flex-col gap-2">
            <label htmlFor="nombre" className="font-semibold text-[#179c3c]">Nombre y Apellidos o Razón Social*</label>
            <input
              type="text"
              id="nombre"
              placeholder="Nombre completo o razón social"
              className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
              {...register("nombre", { required: "El nombre es obligatorio" })}
            />
            {errors.nombre && <ErrorMessage>{errors.nombre?.message as String}</ErrorMessage>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Correo */}
          <div className="flex flex-col gap-2">
            <label htmlFor="correo" className="font-semibold text-[#179c3c]">Correo Electrónico*</label>
            <input
              type="email"
              id="correo"
              placeholder="correo@ejemplo.com"
              className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
              {...register("correo", {
                required: "El correo es Obligatorio",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Email No Válido'
                }
              })}
            />
            {errors.correo && <ErrorMessage>{errors.correo?.message as String}</ErrorMessage>}
          </div>

          {/* Teléfono */}
          <div className="flex flex-col gap-2">
            <label htmlFor="numero" className="font-semibold text-[#179c3c]">Teléfono*</label>
            <input
              type="tel"
              id="numero"
              placeholder="Teléfono de contacto"
              className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
              {...register("numero", { required: "El número de teléfono es obligatorio" })}
            />
            {errors.numero && <ErrorMessage>{errors.numero?.message as String}</ErrorMessage>}
          </div>
        </div>

        {/* Asunto */}
        <div className="flex flex-col gap-2">
          <label htmlFor="asunto" className="font-semibold text-[#179c3c]">Asunto*</label>
          <input
            type="text"
            id="asunto"
            placeholder="Breve descripción del asunto"
            className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
            {...register('asunto', {
              required: 'El asunto es obligatorio',
              minLength: { value: 5, message: 'El asunto debe tener al menos 5 caracteres' },
              maxLength: { value: 100, message: 'El asunto no puede tener más de 100 caracteres' }
            })}
          />
          {errors.asunto && <ErrorMessage>{errors.asunto?.message as String}</ErrorMessage>}
        </div>

        {/* Descripción */}
        <div className="flex flex-col gap-2">
          <label htmlFor="descripcion" className="font-semibold text-[#179c3c]">Descripción detallada*</label>
          <textarea
            id="descripcion"
            placeholder="Describe tu solicitud en detalle"
            className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
            rows={6}
            {...register('descripcion', {
              required: 'La descripción es Obligatoria',
              minLength: { value: 20, message: 'La descripción debe tener al menos 20 caracteres' }
            })}
          />
          {errors.descripcion && <ErrorMessage>{errors.descripcion?.message as String}</ErrorMessage>}
        </div>

        {/* Adjuntar archivo */}
        <div className="flex flex-col gap-2">
          <label htmlFor="archivo" className="font-semibold text-[#179c3c]">Adjuntar archivo (opcional)</label>
          <input
            type="file"
            id="archivo"
            name="archivo"
            accept=".pdf,.jpg,.png,.doc,.docx,.zip"
            onChange={handleFileChange}
            className="p-1 border border-[#179c3c]/40 rounded-lg file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-[#179c3c]/10 file:text-sm file:font-semibold file:text-[#179c3c] hover:file:bg-[#179c3c]/20 bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
          />
        </div>

        {/* Botón enviar */}
        <div className="flex justify-center pt-4">
          <button
            type="submit"
            className="bg-[#179c3c] hover:bg-green-800 text-white font-bold uppercase px-8 py-3 rounded-lg shadow-lg transition-colors text-lg tracking-wide cursor-pointer"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? 'Enviando...' : 'Enviar'}
          </button>
        </div>
      </form>
      </div>
    </section>
  );
}
