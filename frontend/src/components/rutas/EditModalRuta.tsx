import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useNavigate } from 'react-router';
import type { Ruta, RutaForm } from '../../types';
import { useForm } from 'react-hook-form';
import RutaFormulario from './RutaForm';
import {  useMutation, useQueryClient } from '@tanstack/react-query';
import { updateRoute } from '../../api/RutaAPI';
import { toast } from 'react-toastify'

type EditModalRutaProps = {
    data: Ruta,
    routeId: Ruta['_id']
}

export default function EditModalRuta({ data, routeId }: EditModalRutaProps) {

    const navigate = useNavigate()

    //react hook form
    const { register, handleSubmit, formState: { errors }, reset } = useForm<RutaForm>({
        defaultValues: {
            salida: data.salida,
            destino: data.destino,
            horario: data.horario,
            compañia: data.compañia,
            tarifa: data.tarifa
        },
        mode: "onSubmit",
        shouldFocusError: false,
        criteriaMode: 'all'
    });

    const queryClient = useQueryClient()

    const { mutate} = useMutation({
        mutationFn: updateRoute,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: ()=>{

             queryClient.invalidateQueries({
                queryKey: ['routes']
            })

  
            toast.success('Ruta correctamente actualizada')
            reset()
            navigate(location.pathname, {
                replace: true
            })
            
        }
    })

    const handleEditRoute = (formData: RutaForm) => {

        const data = {
            formData,
            routeId
        }

        mutate(data)
    }

    return (
        <Transition appear show={true} as={Fragment}>
            <Dialog as="div" className="relative z-10" onClose={() =>
                navigate(location.pathname, { replace: true })
            }>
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
                                        Editar Ruta
                                    </Dialog.Title>
                                    <p className="text-lg md:text-xl text-gray-700 dark:text-gray-200 font-semibold text-center mb-6">
                                        Realiza cambios a una ruta en <span className="text-[#179c3c] dark:text-[#179c3c] font-bold">este formulario</span>
                                    </p>
                                    <form className='space-y-6' onSubmit={handleSubmit(handleEditRoute)} noValidate>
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
    )
}
