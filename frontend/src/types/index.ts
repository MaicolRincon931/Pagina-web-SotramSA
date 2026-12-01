import { z } from 'zod'

export type PQRSForm = {
    tipo: string
    nombre: string
    correo: string
    numero: string
    asunto: string
    descripcion: string
}

export type dataLogin = {
    correo: string
    password: string
}


export const empresaSchema = z.object({
    _id: z.string(),
    nombre: z.string(),
    logo: z.string(),
    mision: z.string(),
    vision: z.string(),
    historia: z.string()
})

export const trabajoSchema = z.object({
    _id: z.string(),
    titulo: z.string(),
    descripcion: z.string(),
    requisitos: z.array(z.string()),
    imagen: z.string(),
    activo: z.boolean(),
});

export const rutaSchema = z.object({
    _id: z.string(),
    salida: z.string(),
    destino: z.string(),
    horario: z.string(),
    tarifa: z.number(),
    compañia: z.string(),
    activo: z.boolean()
})

export const pqrsSchema = z.object({
    _id: z.string(),
    tipo: z.string(),
    nombre: z.string(),
    correo: z.string(),
    numero: z.string(),
    asunto: z.string(),
    descripcion: z.string(),
    archivo: z.string()
})

export type Empresa = z.infer<typeof empresaSchema>
export type Trabajo = z.infer<typeof trabajoSchema>
export type Ruta = z.infer<typeof rutaSchema>
export type Pqrs = z.infer<typeof pqrsSchema>

export type EmpresaForm = Pick<Empresa, 'historia' | 'logo' | 'mision' | 'vision'>
export type TrabajoForm = Pick<Trabajo, 'descripcion' | 'requisitos' | 'titulo'>
export type RutaForm = Pick<Ruta, 'salida' | 'destino' | 'horario' | 'tarifa' |'compañia' |'activo'>


export const viewTrabajoSchema = z.array(
    trabajoSchema.pick({
        _id: true,
        titulo: true,
        descripcion: true,
        requisitos: true,
        imagen: true,
        activo: true,
    })
)

export const viewRoutesSchema = z.array(
    rutaSchema.pick({
        _id: true,
        salida: true,
        destino: true,
        horario: true,
        tarifa: true,
        compañia: true,
        activo: true
    })
)

export const pqrsItemSchema = z.object({
    _id: z.string(),
    tipo: z.string(),
    nombre: z.string(),
    correo: z.string(),
    numero: z.string(),
    asunto: z.string(),
    descripcion: z.string(),
    archivo: z.string().optional(),
    createdAt: z.string().optional(),
    updatedAt: z.string().optional(),
    __v: z.number().optional()
});

export const viewPQRSSchema = z.object({
    pqrs: z.array(pqrsItemSchema),
    total: z.number(),
    currentPage: z.number(),
    totalPages: z.number()
});

export type PqrsResponse = z.infer<typeof viewPQRSSchema>;

export type PQRS = {
    _id: string;
    tipo: string;
    nombre: string;
    correo: string;
    numero: string;
    asunto: string;
    descripcion: string;
    archivo?: string;
    createdAt?: string;
    updateAt?: string; // si tu modelo lo tiene
}

