import { Dialog, Transition } from "@headlessui/react";
import { useLocation, useNavigate } from "react-router";
import { Fragment } from "react/jsx-runtime";
import PqrsDetail from "./PqrsDetail";
import { useQuery } from "@tanstack/react-query";
import { getPqrsById } from "../../api/PQRSApi";

export default function PqrsModal() {

    const navigate = useNavigate()

    const location = useLocation()
    const queryParams = new URLSearchParams(location.search)
    const pqrsID = queryParams.get('pqrsId')
    const show = pqrsID ? true : false

    const { data, isLoading, isError } = useQuery({
        queryKey: ['pqrss', pqrsID ],
        queryFn: () => getPqrsById(pqrsID!),
        enabled: !!pqrsID
    })

   if(!pqrsID) return null
   if(isLoading) return <p className="text-center text-slate-600">Cargando...</p>;
    if (isError || !data) return <p className="text-center text-red-600">Error al cargar el pqrs.</p>;

  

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
                                <Dialog.Panel className="w-full max-w-3xl transform overflow-hidden rounded-3xl bg-white/95 dark:bg-gray-900/95 text-left align-middle shadow-2xl border border-[#179c3c]/20 dark:border-[#179c3c]/30 transition-all p-8 md:p-12">
                                    <Dialog.Title
                                        as="h3"
                                        className="font-extrabold text-3xl text-[#179c3c] dark:text-[#179c3c] mb-4 drop-shadow-lg tracking-tight"
                                    >
                                       Detalles de PQRS
                                    </Dialog.Title>

                                    <form className='mt-6'>
                                       <PqrsDetail data={data} />
                                        <div className='max-w-100 mx-auto gap-6 mt-10'>
                                            <div className="flex flex-col gap-2">
                                                <button 
                                                type="button"
                                                className='bg-[#179c3c] hover:bg-green-800 rounded-lg text-white p-3 uppercase font-bold shadow-lg transition-colors text-lg tracking-wide cursor-pointer'
                                                    onClick={() => navigate(location.pathname, {
                                                        replace: true
                                                    })}>
                                                    Cerrar
                                                </button>
                                            </div>

                                        </div>

                                    </form>

                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
  )
}
