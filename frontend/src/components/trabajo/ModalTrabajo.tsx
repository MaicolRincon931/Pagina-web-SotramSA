import { Fragment, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useLocation, useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTrabajo, updateTrabajo } from '../../api/TrabajoAPI';
import { toast } from 'react-toastify';
import BancoImagenes from './BancoImagenes';

export default function ModalTrabajo({ initialData, isEdit }: { initialData?: any, isEdit?: boolean }) {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const show = queryParams.get(isEdit ? 'editWork' : 'newWork') ? true : false;

  const { register, handleSubmit, setValue, formState: { errors }, reset, watch } = useForm({
    defaultValues: initialData || {
      titulo: '',
      descripcion: '',
      requisitos: [],
      imagen: '',
      activo: true
    },
    mode: 'onSubmit',
    shouldFocusError: false,
    criteriaMode: 'all'
  });

  useEffect(() => {
    if (show) {
      if (initialData) {
        reset(initialData);
      } else {
        reset({
          titulo: '',
          descripcion: '',
          requisitos: [],
          imagen: '',
          activo: true
        });
      }
    }
  }, [show, initialData, reset]);

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: isEdit ? updateTrabajo : createTrabajo,
    onError: (error: any) => toast.error(error.message),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vacantes'] });
      toast.success(isEdit ? 'Vacante actualizada' : 'Vacante creada');
      reset();
      navigate(location.pathname, { replace: true });
    }
  });

  const onSubmit = (data: any) => {
    mutation.mutate(data);
    reset()
  };

  return (
    <Transition appear show={show} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={() => navigate(location.pathname, { replace: true })}>
        <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
          <div className="fixed inset-0 bg-black/60" />
        </Transition.Child>
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0 scale-95" enterTo="opacity-100 scale-100" leave="ease-in duration-200" leaveFrom="opacity-100 scale-100" leaveTo="opacity-0 scale-95">
              <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-3xl bg-white/95 dark:bg-gray-900/95 text-left align-middle shadow-2xl transition-all p-0">
                <div className="bg-gradient-to-b from-[#179c3c]/10 via-white to-gray-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 p-8 md:p-12">
                  <Dialog.Title as="h3" className="font-extrabold text-3xl md:text-4xl text-[#179c3c] dark:text-[#179c3c] mb-2 drop-shadow-lg text-center">
                    {isEdit ? 'Editar Vacante' : 'Nueva Vacante'}
                  </Dialog.Title>
                  <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-2">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="titulo" className="font-semibold text-gray-700 dark:text-gray-200">Título*</label>
                        <input type="text" id="titulo" {...register('titulo', { required: 'El título es obligatorio' })} className="p-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100" />
                        {errors.titulo && <span className="text-red-500 text-xs">{errors.titulo.message as string}</span>}
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor="descripcion" className="font-semibold text-gray-700 dark:text-gray-200">Descripción*</label>
                        <textarea id="descripcion" {...register('descripcion', { required: 'La descripción es obligatoria' })} className="p-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] min-h-[80px] bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100" />
                        {errors.descripcion && <span className="text-red-500 text-xs">{errors.descripcion.message as string}</span>}
                      </div>
                    </div>
                    <div className="mb-2">
                      <label className="font-semibold text-gray-700 dark:text-gray-200">Requisitos (uno por línea)</label>
                      <textarea
                        value={Array.isArray(watch('requisitos')) ? watch('requisitos').join('\n') : watch('requisitos') || ''}
                        onChange={e => setValue('requisitos', e.target.value.replace(/\r/g, '').split('\n'))}
                        className="p-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] w-full min-h-[80px] bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
                        placeholder="Ej:\nLicencia C2\nHoja de vida actualizada\nSin comparendos"
                      />
                    </div>
                    <BancoImagenes value={watch('imagen')} onChange={img => setValue('imagen', img)} />
                    <div className="flex flex-col md:flex-row items-center gap-4 mt-6 justify-end">
                      <label className="flex items-center gap-2 cursor-pointer mr-auto">
                        <input type="checkbox" {...register('activo')} className="form-checkbox h-5 w-5 text-[#179c3c]" />
                        <span className="text-sm text-gray-700 dark:text-gray-200">Vacante activa</span>
                      </label>
                      <button
                        type="button"
                        className="w-full md:w-auto px-6 py-2 rounded-xl font-bold uppercase bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-700 hover:bg-gray-300 hover:dark:bg-gray-700 transition-colors shadow-sm cursor-pointer"
                        onClick={() => {
                          reset();
                          navigate(location.pathname, { replace: true });
                        }}
                      >
                        Cancelar
                      </button>
                      <button type="submit" className="w-full md:w-auto px-6 py-2 rounded-xl font-bold uppercase bg-[#179c3c] text-white border-2 border-[#179c3c] hover:bg-white hover:text-[#179c3c] hover:dark:bg-gray-900 hover:dark:text-[#179c3c] transition-colors shadow-sm cursor-pointer">{isEdit ? 'Guardar Cambios' : 'Crear Vacante'}</button>
                    </div>
                  </form>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
