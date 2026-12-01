import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useLocation, useNavigate } from 'react-router';
import type { RutaForm } from '../../types';
import { useForm } from 'react-hook-form';
import RutaFormulario from './RutaForm';
import { createRuta } from '../../api/RutaAPI';
import { toast } from 'react-toastify'
import { useMutation, useQueryClient } from '@tanstack/react-query';


export default function RutaModel() {

    const navigate = useNavigate()

    const location = useLocation()
    const queryParams = new URLSearchParams(location.search)
    const modalRoute = queryParams.get('newRoute')
    const show = modalRoute ? true : false

    const initialValues: RutaForm = {
        salida: '',
        destino: '',
        horario: '',
        tarifa: 0,
        compañia: '',
        activo: true
    }

    //react hook form
    const { register, handleSubmit, formState: { errors },reset } = useForm<RutaForm>({
        defaultValues: initialValues,
        mode: "onSubmit",
        shouldFocusError: false,
        criteriaMode: 'all'
    });

    const queryClient = useQueryClient()

    const {mutate} = useMutation({
        mutationFn: createRuta,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: ['routes']
            })

            toast.success('Ruta Creada Exitosamente')
            reset()
            navigate(location.pathname, {
                replace: true
            })
        }
    })

    const registerForm = (dataForm: RutaForm) => mutate(dataForm)

    return (
        <>
            <Transition appear show={show} as={Fragment}>
                <Dialog as="div" className="relative z-10" onClose={() => navigate(location.pathname, {
                    replace: true
                })}>
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-black/60" />
                    </Transition.Child>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center p-4 text-center">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-3xl bg-white/95 dark:bg-gray-900/95 text-left align-middle shadow-2xl transition-all p-0">
                                    <div className="bg-gradient-to-b from-[#179c3c]/10 via-white to-gray-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 p-8 md:p-12">
                                        <Dialog.Title
                                            as="h3"
                                            className="font-extrabold text-3xl md:text-4xl text-[#179c3c] dark:text-[#179c3c] mb-2 drop-shadow-lg text-center"
                                        >
                                            Nueva Ruta
                                        </Dialog.Title>
                                        <p className="text-lg md:text-xl text-gray-700 dark:text-gray-200 font-semibold text-center mb-6">
                                            Llena el formulario y crea <span className="text-[#179c3c] dark:text-[#179c3c] font-bold">una Ruta</span>
                                        </p>
                                        <form className='space-y-6' onSubmit={handleSubmit(registerForm)}>
                                            <RutaFormulario
                                                register={register}
                                                errors={errors}
                                            />
                                            <div className='flex flex-col md:flex-row gap-4 justify-end mt-8'>
                                                <button
                                                    type="button"
                                                    className="w-full md:w-auto px-6 py-2 rounded-xl font-bold uppercase bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-700 hover:bg-gray-300 hover:dark:bg-gray-700 transition-colors shadow-sm cursor-pointer"
                                                    onClick={() => navigate(location.pathname, { replace: true })}
                                                >
                                                    Cancelar
                                                </button>
                                                <button
                                                    type='submit'
                                                    className='w-full md:w-auto px-6 py-2 rounded-xl font-bold uppercase bg-[#179c3c] text-white border-2 border-[#179c3c] hover:bg-white hover:text-[#179c3c] hover:dark:bg-gray-900 hover:dark:text-[#179c3c] transition-colors shadow-sm cursor-pointer'
                                                >
                                                    Guardar
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    )
}