import type { FieldErrors, UseFormRegister } from "react-hook-form"
import type { RutaForm } from "../../types"
import ErrorMessage from "../ErrorMessage"

type RutaFormProps = {
    errors : FieldErrors<RutaForm>
    register: UseFormRegister<RutaForm>
}

export default function RutaFormulario({errors, register}: RutaFormProps) {

    return (
        <>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-5'>
                <div className="flex flex-col gap-2">
                    <label htmlFor="salida" className="font-semibold text-gray-700">
                        Salida*
                    </label>
                    <input
                        type="text"
                        id="salida"
                        placeholder="Inicio de la ruta"
                        className="p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        {...register('salida', {
                            required: 'La salida de la ruta es obligatoria'
                        })}
                    />
                    {
                        errors.salida && (
                            <ErrorMessage> {errors.salida?.message} </ErrorMessage>
                        )
                    }
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="destino" className="font-semibold text-gray-700">
                        Destino*
                    </label>
                    <input
                        type="text"
                        id="destino"
                        placeholder="Llegada de la ruta"
                        className="p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        {...register('destino',{
                            required: 'El destino es obligatorio'
                        })}
                    />
                    {
                        errors.destino && (
                            <ErrorMessage> {errors.destino?.message} </ErrorMessage>
                        )
                    }
                </div>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-5'>
                <div className="flex flex-col gap-2">
                    <label htmlFor="horario" className="font-semibold text-gray-700">
                        Horario*
                    </label>
                    <input
                        type="text"
                        id="horario"
                        placeholder="Ej: 6:00 am - 8:00 pm"
                        className="p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        {...register('horario', {
                            required: 'El horario es obligatorio'
                        })}
                    />
                    {
                        errors.horario && (
                            <ErrorMessage> {errors.horario?.message} </ErrorMessage>
                        )
                    }
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="tarifa" className="font-semibold text-gray-700">
                        Tarifa*
                    </label>
                    <input
                        type="number"
                        id="tarifa"
                        placeholder="Ej: 6500 (Escribelo sin puntos ni comas)"
                        className="p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        {...register('tarifa', {
                            required: 'La tarifa es obligatoria'
                        })}
                    />
                    {
                        errors.tarifa && (
                            <ErrorMessage> {errors.tarifa?.message} </ErrorMessage>
                        )
                    }
                </div>
            </div>

            <div className="flex flex-col gap-2 mb-5">
                <label htmlFor="compania" className="font-semibold text-gray-700">
                    Compañía*
                </label>
                <select
                    id="compania"
                    className="p-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:text-white"
                    {...register('compañia', {
                        required: 'La compañía es obligatoria',
                        validate: (value) => value !== '--Seleccione--' || 'Debes seleccionar una compañía válida'
                    })}
                >
                    <option value="--Seleccione--">--Seleccione--</option>
                    <option value="SOTRAM">SOTRAM</option>
                    <option value="TRAINES">TRAINES</option>
                    <option value="URBANO">URBANO</option>
                    <option value="COLECTIVO">COLECTIVO</option>
                </select>
                {
                    errors.compañia && (
                        <ErrorMessage>{errors.compañia?.message}</ErrorMessage>
                    )
                }
            </div>
        </>
    )
}
