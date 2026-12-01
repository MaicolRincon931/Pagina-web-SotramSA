import { useForm } from "react-hook-form";
import ErrorMessage from "../components/ErrorMessage";
import { useState, useEffect, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { postSolicitudTrabajo } from "../api/TrabajoAPI";
import { buildRespuestasPorEtiqueta } from "../utils/excelMapping";
import { toast } from "react-toastify";

export type SolicitudTrabajoForm = {
  nombre: string;
  tipoIdentificacion: string;
  cedula: string;
  telefono: string;
  correo: string;
  vacante: string;
  // Paso 1: Información general
  tipoRol?: "Afiliado" | "Propietario" | "Socio" | "Trabajador" | "";
  codigoVehiculo?: string;
  primerApellido?: string;
  segundoApellido?: string;
  nombres?: string;
  direccion?: string;
  ciudad?: string;
  fechaNacimiento?: string;
  profesion?: string;
  nacionalidad?: string;
  aniosExperiencia?: string;
  libretaMilitar?: string;
  esPropietarioVehiculo?: "Si" | "No" | "";
  categoriaLicencia?: string;
  numeroLicencia?: string;
  fechaVencimientoLicencia?: string;

  // Paso 2: Información Personal
  trabajaActualmente?: "Si" | "No" | "";
  empresaActual?: string;
  tipoVinculacion?: "Empleado" | "Independiente" | "";
  tipoContrato?: string;
  trabajoAntesEnEmpresa?: "Si" | "No" | "";
  fechaTrabajoAntes?: string;
  solicitoTrabajoAntes?: "Si" | "No" | "";
  tieneParienteEnEmpresa?: "Si" | "No" | "";
  parienteNombre?: string;
  parienteDependencia?: string;
  conocimientoVacante?: "Anuncio" | "Agencia" | "Amigo" | "Otro" | "";
  conocimientoVacanteDetalle?: string;
  ciudadVidaMayorVida?: string;
  ciudadesRegionesTrabajado?: string;
  aceptariaTrabajarOtroSitio?: "Si" | "No" | "";
  tipoVivienda?: "Familiar" | "Propia" | "Arriendo" | "";
  arrendadorNombre?: string;
  arrendadorTelefono?: string;
  tiempoResidencia?: string;
  tieneIngresoAdicional?: "Si" | "No" | "";
  valorIngresoAdicional?: string;
  obligacionesMensuales?: string;
  conceptosObligaciones?: string;
  aspiracionSalarial?: string;
  aficiones?: string;
  practicaDeporte?: "Si" | "No" | "";
  deporteCual?: string;
  tieneReconocimientos?: "Si" | "No" | "";
  perteneceAsociaciones?: "Si" | "No" | "";
  asociacionesDetalle?: string;
  objetivo?: string;

  // Paso 3: Información Familiar
  numeroDependientesEconomicos?: string;
  parentescoDependientes?: string;
  edadesDependientes?: string;
  conyugeNombre?: string;
  conyugeProfesion?: string;
  conyugeEmpresa?: string;
  conyugeCargo?: string;
  conyugeDireccion?: string;
  conyugeTelefono?: string;
  conyugeCiudad?: string;

  padreNombre?: string;
  padreProfesion?: string;
  padreTelefono?: string;
  padreEdad?: string;

  madreNombre?: string;
  madreProfesion?: string;
  madreTelefono?: string;
  madreEdad?: string;

  hermanos?: Array<{
    nombre?: string;
    profesion?: string;
    edad?: string;
    telefono?: string;
  }>;

  // Paso 4: Formación Académica
  basicaPrimariaAniosFinalizada?: string;
  basicaPrimariaAniosCursado?: string;
  basicaPrimariaTituloObtenido?: string;
  basicaPrimariaInstitucion?: string;
  basicaPrimariaCiudad?: string;

  superiorTecnico?: "Si" | "No" | "";
  superiorTecnologico?: "Si" | "No" | "";
  superiorProfesional?: "Si" | "No" | "";
  superiorAniosFinalizada?: string;
  superiorAniosCursados?: string;
  superiorTituloObtenido?: string;
  superiorInstitucion?: string;
  superiorCiudad?: string;

  // Posgrados (separado de cursos/diplomados)
  posgradoAnioFinalizacion?: string;
  posgradoAniosCursados?: string;
  posgradoTituloObtenido?: string;
  posgradoInstitucionPrincipal?: string;
  posgradoCiudad?: string;

  posgradoHasCursos?: "Si" | "No" | "";
  posgradoIntensidadHorario?: string;
  posgradoProgramaNombre?: string;
  posgradoInstitucion?: string;
  posgradoEstudiaActualmente?: "Si" | "No" | "";
  posgradoTipoEstudios?: string;
  posgradoDuracion?: string;
  posgradoAnioSemestreQueCursa?: string;
  posgradoHorario?: "Diurno" | "Nocturno" | "FinSemana" | "ADistancia" | "";

  conocimientosSistemas?: "Si" | "No" | "";
  programasManeja1?: string;
  programasManeja2?: string;
  programasManeja3?: string;
  programasManeja4?: string;
  programasManeja1Nivel?: "R" | "B" | "MB" | "";
  programasManeja2Nivel?: "R" | "B" | "MB" | "";
  programasManeja3Nivel?: "R" | "B" | "MB" | "";
  programasManeja4Nivel?: "R" | "B" | "MB" | "";

  conoceIdiomas?: "Si" | "No" | "";
  idiomas?: Array<{
    idioma?: string;
    lectura?: "R" | "B" | "MB" | "";
    escritura?: "R" | "B" | "MB" | "";
    hablado?: "R" | "B" | "MB" | "";
  }>;

  // Paso 5: Trayectorias por empresas
  trayectoriasEmpresasSeleccionadas?: string[];
  trayectoriasEmpresasOtra?: string;
  trayectoriasModalidadesSeleccionadas?: string[];
  trayectoriasModalidadOtra?: string;

  // Paso 6: Experiencia Laboral
  tieneExperienciaLaboral?: "Si" | "No" | "";
  experienciasLaborales?: Array<{
    empresaNombre?: string;
    jefeInmediato?: string;
    direccion?: string;
    ciudad?: string;
    sueldoInicial?: string;
    sueldoFinal?: string;
    cargo?: string;
    telefonos?: string;
    fechaIngreso?: string;
    fechaRetiro?: string;
    horarioTrabajo?: string;
    tipoContrato?: string;
    totalTiempoServicio?: string;
    logros?: string;
    funciones?: string;
    motivoRetiro?: string;
    observaciones?: string;
  }>;
  // Paso 7: Seguridad Social
  epsAfiliado?: "Si" | "No" | "";
  epsNombre?: string;
  epsFechaAfiliacion?: string;
  epsTipoAfiliado?: "Cotizante" | "Beneficiario" | "";
  fondoPensionesAfiliado?: "Si" | "No" | "";
  fondoPensionesNombre?: string;
  fondoPensionesFechaAfiliacion?: string;
  fondoCesantiasAfiliado?: "Si" | "No" | "";
  fondoCesantiasNombre?: string;
  fondoCesantiasFechaAfiliacion?: string;
  // Paso 8: Referencias personales
  referenciasPersonales?: Array<{
    nombre?: string;
    ocupacion?: string;
    direccion?: string;
    telefono?: string;
  }>;
  referenciaFamiliar?: {
    nombre?: string;
    ocupacion?: string;
    direccion?: string;
    telefono?: string;
  };
};

export default function TrabajoForm() {
  const [archivo, setArchivo] = useState<File | null>(null);
  const initialValues: SolicitudTrabajoForm = {
    // Backend actual
    nombre: "",
    tipoIdentificacion: "",
    cedula: "",
    telefono: "",
    correo: "",
    vacante: "",
    // Paso 1
    tipoRol: "",
    codigoVehiculo: "",
    primerApellido: "",
    segundoApellido: "",
    nombres: "",
    direccion: "",
    ciudad: "",
    fechaNacimiento: "",
    profesion: "",
    nacionalidad: "",
    aniosExperiencia: "",
    libretaMilitar: "",
    esPropietarioVehiculo: "",
    categoriaLicencia: "",
    numeroLicencia: "",
    fechaVencimientoLicencia: "",
    // Paso 2
    trabajaActualmente: "",
    empresaActual: "",
    tipoVinculacion: "",
    tipoContrato: "",
    trabajoAntesEnEmpresa: "",
    fechaTrabajoAntes: "",
    solicitoTrabajoAntes: "",
    tieneParienteEnEmpresa: "",
    parienteNombre: "",
    parienteDependencia: "",
    conocimientoVacante: "",
    conocimientoVacanteDetalle: "",
    ciudadVidaMayorVida: "",
    ciudadesRegionesTrabajado: "",
    aceptariaTrabajarOtroSitio: "",
    tipoVivienda: "",
    arrendadorNombre: "",
    arrendadorTelefono: "",
    tiempoResidencia: "",
    tieneIngresoAdicional: "",
    valorIngresoAdicional: "",
    obligacionesMensuales: "",
    conceptosObligaciones: "",
    aspiracionSalarial: "",
    aficiones: "",
    practicaDeporte: "",
    deporteCual: "",
    tieneReconocimientos: "",
    perteneceAsociaciones: "",
    asociacionesDetalle: "",
    objetivo: "",
    // Paso 3
    numeroDependientesEconomicos: "",
    parentescoDependientes: "",
    edadesDependientes: "",
    conyugeNombre: "",
    conyugeProfesion: "",
    conyugeEmpresa: "",
    conyugeCargo: "",
    conyugeDireccion: "",
    conyugeTelefono: "",
    conyugeCiudad: "",
    padreNombre: "",
    padreProfesion: "",
    padreTelefono: "",
    padreEdad: "",
    madreNombre: "",
    madreProfesion: "",
    madreTelefono: "",
    madreEdad: "",
    hermanos: [{ nombre: "", profesion: "", edad: "", telefono: "" }, { nombre: "", profesion: "", edad: "", telefono: "" }, { nombre: "", profesion: "", edad: "", telefono: "" }],
    // Paso 4
    basicaPrimariaAniosFinalizada: "",
    basicaPrimariaAniosCursado: "",
    basicaPrimariaTituloObtenido: "",
    basicaPrimariaInstitucion: "",
    basicaPrimariaCiudad: "",
    superiorTecnico: "",
    superiorTecnologico: "",
    superiorProfesional: "",
    superiorTituloObtenido: "",
    superiorInstitucion: "",
    superiorCiudad: "",
    posgradoHasCursos: "",
    posgradoIntensidadHorario: "",
    posgradoProgramaNombre: "",
    posgradoInstitucion: "",
    posgradoEstudiaActualmente: "",
    posgradoTipoEstudios: "",
    posgradoDuracion: "",
    posgradoAnioSemestreQueCursa: "",
    posgradoHorario: "",
    conocimientosSistemas: "",
    programasManeja1: "",
    programasManeja2: "",
    programasManeja3: "",
    programasManeja4: "",
    programasManeja1Nivel: "",
    programasManeja2Nivel: "",
    programasManeja3Nivel: "",
    programasManeja4Nivel: "",
    conoceIdiomas: "",
    idiomas: [{ idioma: "", lectura: "", escritura: "", hablado: "" }, { idioma: "", lectura: "", escritura: "", hablado: "" }],
    // Paso 5
    trayectoriasEmpresasSeleccionadas: [],
    trayectoriasEmpresasOtra: "",
    trayectoriasModalidadesSeleccionadas: [],
    trayectoriasModalidadOtra: "",
    // Paso 6
    tieneExperienciaLaboral: "",
    experienciasLaborales: [
      { empresaNombre: "", jefeInmediato: "", direccion: "", ciudad: "", sueldoInicial: "", sueldoFinal: "", cargo: "", telefonos: "", fechaIngreso: "", fechaRetiro: "", horarioTrabajo: "", tipoContrato: "", totalTiempoServicio: "", logros: "", funciones: "", motivoRetiro: "", observaciones: "" },
      { empresaNombre: "", jefeInmediato: "", direccion: "", ciudad: "", sueldoInicial: "", sueldoFinal: "", cargo: "", telefonos: "", fechaIngreso: "", fechaRetiro: "", horarioTrabajo: "", tipoContrato: "", totalTiempoServicio: "", logros: "", funciones: "", motivoRetiro: "", observaciones: "" },
      { empresaNombre: "", jefeInmediato: "", direccion: "", ciudad: "", sueldoInicial: "", sueldoFinal: "", cargo: "", telefonos: "", fechaIngreso: "", fechaRetiro: "", horarioTrabajo: "", tipoContrato: "", totalTiempoServicio: "", logros: "", funciones: "", motivoRetiro: "", observaciones: "" },
    ],
    // Paso 7: Seguridad Social
    epsAfiliado: "",
    epsNombre: "",
    epsFechaAfiliacion: "",
    epsTipoAfiliado: "",
    fondoPensionesAfiliado: "",
    fondoPensionesNombre: "",
    fondoPensionesFechaAfiliacion: "",
    fondoCesantiasAfiliado: "",
    fondoCesantiasNombre: "",
    fondoCesantiasFechaAfiliacion: "",
    // Paso 8: Referencias personales
    referenciasPersonales: [
      { nombre: "", ocupacion: "", direccion: "", telefono: "" },
      { nombre: "", ocupacion: "", direccion: "", telefono: "" },
    ],
    referenciaFamiliar: { nombre: "", ocupacion: "", direccion: "", telefono: "" },
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    trigger,
    watch,
    setValue,
    setError,
    clearErrors,
  } = useForm<SolicitudTrabajoForm>({ defaultValues: initialValues });

  const FORM_STORAGE_KEY = "trabajoFormState";

  // Cargar datos guardados del almacenamiento local al montar
  useEffect(() => {
    try {
      const saved = localStorage.getItem(FORM_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        reset(parsed);
      }
    } catch {}
  }, [reset]);

  // Persistir cambios del formulario continuamente
  useEffect(() => {
    const subscription = watch((value) => {
      try {
        localStorage.setItem(FORM_STORAGE_KEY, JSON.stringify(value));
      } catch {}
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  const lastSubmittedDataRef = useRef<SolicitudTrabajoForm | null>(null);
  // Descarga de Excel removida: ahora solo se envía por correo

  const mutation = useMutation({
    mutationFn: (formData: any) => postSolicitudTrabajo(formData, archivo || undefined),
    onSuccess: async () => {
      toast.success("Solicitud enviada correctamente. Verifica el Excel adjunto en el correo.");
      reset();
      localStorage.removeItem(FORM_STORAGE_KEY);
      setArchivo(null);
    },
    onError: (error: any) => {
      toast.error(error.message || "Error al enviar la solicitud");
    },
  });

  const onSubmit = (data: SolicitudTrabajoForm) => {
    const respuestas = buildRespuestasPorEtiqueta(data);
    lastSubmittedDataRef.current = data;
    mutation.mutate({ ...data, respuestasPorEtiqueta: respuestas });
  };

  // Input de archivo no presente en este formulario; función eliminada para evitar warning TS6133

  // Navegación por pasos
  const [currentStep, setCurrentStep] = useState(1);
  const steps = [
    "Información general",
    "Información Personal",
    "Información Familiar",
    "Formación Académica",
    "Trayectorias por empresas",
    "Experiencia Laboral",
    "Seguridad Social",
    "Referencias personales",
  ];

  const requiredFieldsStep1: Array<keyof SolicitudTrabajoForm> = [
    "vacante",
    "tipoRol",
    "nombres",
    "primerApellido",
    "telefono",
    "correo",
    "tipoIdentificacion",
    "cedula",
    "direccion",
    "ciudad",
    "fechaNacimiento",
  ];

  const requiredFieldsStep2: Array<keyof SolicitudTrabajoForm> = [
    "trabajaActualmente",
    "trabajoAntesEnEmpresa",
    "solicitoTrabajoAntes",
    "tieneParienteEnEmpresa",
    "conocimientoVacante",
    "ciudadVidaMayorVida",
    "aceptariaTrabajarOtroSitio",
    "tipoVivienda",
    "tiempoResidencia",
    "tieneIngresoAdicional",
    "obligacionesMensuales",
    "conceptosObligaciones",
    "aspiracionSalarial",
    "practicaDeporte",
    "tieneReconocimientos",
    "perteneceAsociaciones",
    "objetivo",
  ];

  const requiredFieldsStep3: Array<keyof SolicitudTrabajoForm> = [
    "numeroDependientesEconomicos",
  ];

  const requiredFieldsStep4: Array<keyof SolicitudTrabajoForm> = [
    "conocimientosSistemas",
    "conoceIdiomas",
  ];

  // Los pasos 5 y 6 no requieren validación específica aquí
  // (se verifica dinámicamente según la UI)
  const requiredFieldsStep7: Array<keyof SolicitudTrabajoForm> = [
    "epsAfiliado",
    "fondoPensionesAfiliado",
    "fondoCesantiasAfiliado",
  ];
  // El paso 8 tampoco tiene validación fija adicional

  const handleNext = async () => {
    if (currentStep === 1) {
      const valid = await trigger(requiredFieldsStep1);
      if (!valid) return;
      // sincronizar "nombre" para backend (nombres + apellidos)
      const primerApellido = watch("primerApellido");
      const segundoApellido = watch("segundoApellido");
      const nombres = watch("nombres");
      setValue("nombre", [nombres, primerApellido, segundoApellido].filter(Boolean).join(" "), {
        shouldValidate: false,
      });
    }
    if (currentStep === 2) {
      let valid = await trigger(requiredFieldsStep2);
      if (!valid) return;
      // Validaciones condicionales
      const trabajaActualmente = watch("trabajaActualmente");
      if (trabajaActualmente === "Si") {
        valid = await trigger(["empresaActual", "tipoVinculacion", "tipoContrato"]);
        if (!valid) return;
      }
      const trabajoAntesEnEmpresa = watch("trabajoAntesEnEmpresa");
      if (trabajoAntesEnEmpresa === "Si") {
        valid = await trigger(["fechaTrabajoAntes"]);
        if (!valid) return;
      }
      const tieneParienteEnEmpresa = watch("tieneParienteEnEmpresa");
      if (tieneParienteEnEmpresa === "Si") {
        valid = await trigger(["parienteNombre", "parienteDependencia"]);
        if (!valid) return;
      }
      const conocimientoVacante = watch("conocimientoVacante");
      if (conocimientoVacante === "Otro") {
        valid = await trigger(["conocimientoVacanteDetalle"]);
        if (!valid) return;
      }
      const tipoVivienda = watch("tipoVivienda");
      if (tipoVivienda === "Arriendo") {
        valid = await trigger(["arrendadorNombre", "arrendadorTelefono"]);
        if (!valid) return;
      }
      const tieneIngresoAdicional = watch("tieneIngresoAdicional");
      if (tieneIngresoAdicional === "Si") {
        valid = await trigger(["valorIngresoAdicional"]);
        if (!valid) return;
      }
      const practicaDeporte = watch("practicaDeporte");
      if (practicaDeporte === "Si") {
        valid = await trigger(["deporteCual"]);
        if (!valid) return;
      }
      const perteneceAsociaciones = watch("perteneceAsociaciones");
      if (perteneceAsociaciones === "Si") {
        valid = await trigger(["asociacionesDetalle"]);
        if (!valid) return;
      }
    }
    if (currentStep === 3) {
      let valid = await trigger(requiredFieldsStep3);
      if (!valid) return;
      // Validaciones condicionales
      const conyugeNombre = watch("conyugeNombre");
      if (conyugeNombre && conyugeNombre.trim() !== "") {
        valid = await trigger(["conyugeTelefono"]);
        if (!valid) return;
      }
      const padreNombre = watch("padreNombre");
      if (padreNombre && padreNombre.trim() !== "") {
        valid = await trigger(["padreTelefono", "padreEdad"]);
        if (!valid) return;
      }
      const madreNombre = watch("madreNombre");
      if (madreNombre && madreNombre.trim() !== "") {
        valid = await trigger(["madreTelefono", "madreEdad"]);
        if (!valid) return;
      }
      const hermanos = watch("hermanos") || [];
      // Si algún hermano tiene nombre, exigir edad y teléfono
      for (let i = 0; i < hermanos.length; i++) {
        const h = hermanos[i];
        if (h?.nombre && h.nombre.trim() !== "") {
          // usar dot notation para validar
          valid = await trigger([`hermanos.${i}.edad`, `hermanos.${i}.telefono`]);
          if (!valid) return;
        }
      }
    }
    if (currentStep === 4) {
      let valid = await trigger(requiredFieldsStep4);
      if (!valid) return;
      // Condicionales
      if (watch("conocimientosSistemas") === "Si") {
        valid = await trigger(["programasManeja1", "programasManeja1Nivel"]);
        if (!valid) return;
        const pm2 = watch("programasManeja2");
        if (pm2 && pm2.trim() !== "") {
          valid = await trigger(["programasManeja2Nivel"]);
          if (!valid) return;
        }
        const pm3 = watch("programasManeja3");
        if (pm3 && pm3.trim() !== "") {
          valid = await trigger(["programasManeja3Nivel"]);
          if (!valid) return;
        }
        const pm4 = watch("programasManeja4");
        if (pm4 && pm4.trim() !== "") {
          valid = await trigger(["programasManeja4Nivel"]);
          if (!valid) return;
        }
      }
      // Educación superior: si indica algún nivel "Si", obligar campos
      const supFlags = [watch("superiorTecnico"), watch("superiorTecnologico"), watch("superiorProfesional")];
      if (supFlags.includes("Si")) {
        valid = await trigger([
          "superiorTituloObtenido",
          "superiorInstitucion",
          "superiorCiudad",
          "superiorAniosFinalizada",
          "superiorAniosCursados",
        ]);
        if (!valid) return;
      }
      // Posgrado principal: si empezó a llenar alguno, validar el resto
      const posMainAny = !!(watch("posgradoTituloObtenido") || watch("posgradoInstitucionPrincipal") || watch("posgradoCiudad") || watch("posgradoAnioFinalizacion") || watch("posgradoAniosCursados"));
      if (posMainAny) {
        valid = await trigger([
          "posgradoTituloObtenido",
          "posgradoInstitucionPrincipal",
          "posgradoCiudad",
          "posgradoAnioFinalizacion",
          "posgradoAniosCursados",
        ]);
        if (!valid) return;
      }
      // Posgrados / cursos: si respondió "Si", obligar detalles
      if (watch("posgradoHasCursos") === "Si") {
        valid = await trigger([
          "posgradoIntensidadHorario",
          "posgradoProgramaNombre",
          "posgradoInstitucion",
        ]);
        if (!valid) return;
      }
      // Estudia actualmente: validar bloque
      if (watch("posgradoEstudiaActualmente") === "Si") {
        valid = await trigger([
          "posgradoTipoEstudios",
          "posgradoDuracion",
          "posgradoAnioSemestreQueCursa",
          "posgradoHorario",
        ]);
        if (!valid) return;
      }
      if (watch("conoceIdiomas") === "Si") {
        valid = await trigger([
          "idiomas.0.idioma",
          "idiomas.0.lectura",
          "idiomas.0.escritura",
          "idiomas.0.hablado",
        ]);
        if (!valid) return;
      }
    }
    if (currentStep === 5) {
      const empresas = watch("trayectoriasEmpresasSeleccionadas") || [];
      const modalidades = watch("trayectoriasModalidadesSeleccionadas") || [];
      if (empresas.includes("Otras")) {
        const valid = await trigger(["trayectoriasEmpresasOtra"]);
        if (!valid) return;
      }
      if (modalidades.includes("Otros")) {
        const valid = await trigger(["trayectoriasModalidadOtra"]);
        if (!valid) return;
      }
    }
    if (currentStep === 6) {
      const tiene = watch("tieneExperienciaLaboral");
      if (tiene === "No") {
        clearErrors("experienciasLaborales");
      } else {
        const exps = watch("experienciasLaborales") || [];
        const indices = exps
          .map((e, i) => ({ i, filled: !!(e?.empresaNombre || e?.cargo || e?.fechaIngreso) }))
          .filter((x) => x.filled)
          .map((x) => x.i);
        if (indices.length === 0) {
          setError("experienciasLaborales" as any, { type: "manual", message: "Agregue al menos una experiencia o seleccione 'No' en la pregunta inicial" });
          return;
        } else {
          clearErrors("experienciasLaborales");
        }
        for (const i of indices) {
          const valid = await trigger([
            `experienciasLaborales.${i}.empresaNombre` as any,
            `experienciasLaborales.${i}.jefeInmediato` as any,
            `experienciasLaborales.${i}.direccion` as any,
            `experienciasLaborales.${i}.ciudad` as any,
            `experienciasLaborales.${i}.cargo` as any,
            `experienciasLaborales.${i}.fechaIngreso` as any,
            `experienciasLaborales.${i}.fechaRetiro` as any,
            `experienciasLaborales.${i}.tipoContrato` as any,
            `experienciasLaborales.${i}.totalTiempoServicio` as any,
          ]);
          if (!valid) return;
        }
      }
    }
    if (currentStep === 7) {
      let valid = await trigger(requiredFieldsStep7);
      if (!valid) return;
      if (watch("epsAfiliado") === "Si") {
        valid = await trigger(["epsNombre", "epsFechaAfiliacion", "epsTipoAfiliado"]);
        if (!valid) return;
      }
      if (watch("fondoPensionesAfiliado") === "Si") {
        valid = await trigger(["fondoPensionesNombre", "fondoPensionesFechaAfiliacion"]);
        if (!valid) return;
      }
      if (watch("fondoCesantiasAfiliado") === "Si") {
        valid = await trigger(["fondoCesantiasNombre", "fondoCesantiasFechaAfiliacion"]);
        if (!valid) return;
      }
    }
    if (currentStep === 8) {
      // Referencias personales: las dos primeras son obligatorias completas
      let valid = await trigger([
        "referenciasPersonales.0.nombre" as any,
        "referenciasPersonales.0.ocupacion" as any,
        "referenciasPersonales.0.direccion" as any,
        "referenciasPersonales.0.telefono" as any,
        "referenciasPersonales.1.nombre" as any,
        "referenciasPersonales.1.ocupacion" as any,
        "referenciasPersonales.1.direccion" as any,
        "referenciasPersonales.1.telefono" as any,
      ]);
      if (!valid) return;
      // Referencia familiar: mínimo nombre y teléfono
      valid = await trigger([
        "referenciaFamiliar.nombre" as any,
        "referenciaFamiliar.telefono" as any,
      ]);
      if (!valid) return;
    }
    setCurrentStep((s) => Math.min(s + 1, steps.length));
  };

  const handlePrev = () => setCurrentStep((s) => Math.max(s - 1, 1));

  return (
    <section className="min-h-[60vh] bg-gradient-to-b from-[#179c3c]/10 via-white to-gray-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 flex items-center py-8 px-2 transition-colors mt-6">
      <form
        className="w-full max-w-7xl mx-auto bg-white/90 dark:bg-gray-900/90 shadow-2xl rounded-2xl p-8 md:p-12 space-y-8 border border-[#179c3c]/20 dark:border-[#179c3c]/30 backdrop-blur"
        onSubmit={handleSubmit(onSubmit)}
        encType="multipart/form-data"
      >
        <h2 className="text-2xl font-bold text-center mb-6 text-[#179c3c] dark:text-[#179c3c] drop-shadow-lg">
          Solicitud de Empleo
        </h2>
        <p className="text-center max-w-96 mx-auto">
          Completa el formulario paso a paso. Los campos con * son obligatorios para continuar.
        </p>

        {/* Stepper (responsivo) */}
        <div className="flex items-center gap-2 overflow-x-auto md:overflow-visible md:justify-between snap-x snap-mandatory scroll-px-4 pb-2" role="tablist" aria-label="Progreso solicitud">
          {steps.map((label, idx) => {
            const stepNumber = idx + 1;
            const isActive = stepNumber === currentStep;
            const isDone = stepNumber < currentStep;
            return (
              <div key={label} className="shrink-0 min-w-[160px] md:min-w-0 md:flex-1 snap-start">
                <div className={`text-[11px] md:text-xs font-semibold text-center mb-1 ${isActive ? "text-[#179c3c]" : "text-gray-500"}`}>
                  {label}
                </div>
                <div className={`h-2 rounded-full ${isDone ? "bg-[#179c3c]" : isActive ? "bg-[#179c3c]/60" : "bg-gray-300 dark:bg-gray-700"}`} />
              </div>
            );
          })}
        </div>

        {/* Descarga de Excel eliminada: ahora se envía solo por correo */}

        {/* Paso 1: Información general */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-[#179c3c]">Paso 1: Información general</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="vacante" className="font-semibold text-[#179c3c]">Vacante a postular*</label>
                <input
                  type="text"
                  id="vacante"
                  placeholder="Vacante de interés"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("vacante", { required: "La vacante es obligatoria" })}
                />
                {errors.vacante && <ErrorMessage>{errors.vacante.message as string}</ErrorMessage>}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="tipoRol" className="font-semibold text-[#179c3c]">Tipo de rol*</label>
                <select
                  id="tipoRol"
                  defaultValue=""
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("tipoRol", { required: "Seleccione el tipo de rol" })}
                >
                  <option value="" disabled hidden>-- Seleccione --</option>
                  <option value="Afiliado">Afiliado</option>
                  <option value="Propietario">Propietario</option>
                  <option value="Socio">Socio</option>
                  <option value="Trabajador">Trabajador</option>
                </select>
                {errors.tipoRol && <ErrorMessage>{errors.tipoRol.message as string}</ErrorMessage>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="codigoVehiculo" className="font-semibold text-[#179c3c]">Código del vehículo</label>
                <input
                  type="text"
                  id="codigoVehiculo"
                  placeholder="Ej: 1234"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("codigoVehiculo")}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="tipoIdentificacion" className="font-semibold text-[#179c3c]">Tipo de identificación*</label>
                <select
                  id="tipoIdentificacion"
                  defaultValue=""
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("tipoIdentificacion", { required: "Seleccione un tipo de identificación" })}
                >
                  <option value="" disabled hidden>-- Seleccione --</option>
                  <option value="CC">Cédula de Ciudadanía</option>
                  <option value="CE">Cédula de Extranjería</option>
                  <option value="TI">Tarjeta de Identidad</option>
                  <option value="Otro">Otro</option>
                </select>
                {errors.tipoIdentificacion && <ErrorMessage>{errors.tipoIdentificacion.message as string}</ErrorMessage>}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="cedula" className="font-semibold text-[#179c3c]">Número de identificación*</label>
                <input
                  type="text"
                  id="cedula"
                  placeholder="Número de identificación"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("cedula", { required: "La identificación es obligatoria" })}
                />
                {errors.cedula && <ErrorMessage>{errors.cedula.message as string}</ErrorMessage>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="nombres" className="font-semibold text-[#179c3c]">Nombres*</label>
                <input
                  type="text"
                  id="nombres"
                  placeholder="Tus nombres"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("nombres", { required: "Los nombres son obligatorios" })}
                />
                {errors.nombres && <ErrorMessage>{errors.nombres.message as string}</ErrorMessage>}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="primerApellido" className="font-semibold text-[#179c3c]">Primer apellido*</label>
                <input
                  type="text"
                  id="primerApellido"
                  placeholder="Primer apellido"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("primerApellido", { required: "El primer apellido es obligatorio" })}
                />
                {errors.primerApellido && <ErrorMessage>{errors.primerApellido.message as string}</ErrorMessage>}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="segundoApellido" className="font-semibold text-[#179c3c]">Segundo apellido</label>
                <input
                  type="text"
                  id="segundoApellido"
                  placeholder="Segundo apellido (opcional)"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("segundoApellido")}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="telefono" className="font-semibold text-[#179c3c]">Teléfono*</label>
                <input
                  type="tel"
                  id="telefono"
                  placeholder="Teléfono de contacto"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("telefono", { required: "El teléfono es obligatorio" })}
                />
                {errors.telefono && <ErrorMessage>{errors.telefono.message as string}</ErrorMessage>}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="correo" className="font-semibold text-[#179c3c]">Correo electrónico*</label>
                <input
                  type="email"
                  id="correo"
                  placeholder="correo@ejemplo.com"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("correo", {
                    required: "El correo es obligatorio",
                    pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Email No Válido" },
                  })}
                />
                {errors.correo && <ErrorMessage>{errors.correo.message as string}</ErrorMessage>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2 md:col-span-2">
                <label htmlFor="direccion" className="font-semibold text-[#179c3c]">Dirección*</label>
                <input
                  type="text"
                  id="direccion"
                  placeholder="Calle, número, barrio"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("direccion", { required: "La dirección es obligatoria" })}
                />
                {errors.direccion && <ErrorMessage>{errors.direccion.message as string}</ErrorMessage>}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="ciudad" className="font-semibold text-[#179c3c]">Ciudad*</label>
                <input
                  type="text"
                  id="ciudad"
                  placeholder="Ciudad de residencia"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("ciudad", { required: "La ciudad es obligatoria" })}
                />
                {errors.ciudad && <ErrorMessage>{errors.ciudad.message as string}</ErrorMessage>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="fechaNacimiento" className="font-semibold text-[#179c3c]">Fecha de nacimiento*</label>
                <input
                  type="date"
                  id="fechaNacimiento"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("fechaNacimiento", { required: "La fecha de nacimiento es obligatoria" })}
                />
                {errors.fechaNacimiento && <ErrorMessage>{errors.fechaNacimiento.message as string}</ErrorMessage>}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="profesion" className="font-semibold text-[#179c3c]">Profesión</label>
                <input
                  type="text"
                  id="profesion"
                  placeholder="Profesión u oficio"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("profesion")}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="nacionalidad" className="font-semibold text-[#179c3c]">Nacionalidad</label>
                <input
                  type="text"
                  id="nacionalidad"
                  placeholder="País de nacionalidad"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("nacionalidad")}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="aniosExperiencia" className="font-semibold text-[#179c3c]">Años de experiencia</label>
                <input
                  type="number"
                  min={0}
                  id="aniosExperiencia"
                  placeholder="Ej: 5"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("aniosExperiencia")}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="libretaMilitar" className="font-semibold text-[#179c3c]">Libreta militar</label>
                <input
                  type="text"
                  id="libretaMilitar"
                  placeholder="Número de libreta (si aplica)"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("libretaMilitar")}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="esPropietarioVehiculo" className="font-semibold text-[#179c3c]">¿Propietario de vehículo?</label>
                <select
                  id="esPropietarioVehiculo"
                  defaultValue=""
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("esPropietarioVehiculo")}
                >
                  <option value="" disabled hidden>-- Seleccione --</option>
                  <option value="Si">Sí</option>
                  <option value="No">No</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="categoriaLicencia" className="font-semibold text-[#179c3c]">Categoría licencia</label>
                <input
                  type="text"
                  id="categoriaLicencia"
                  placeholder="Ej: C2"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("categoriaLicencia")}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="numeroLicencia" className="font-semibold text-[#179c3c]">Número licencia</label>
                <input
                  type="text"
                  id="numeroLicencia"
                  placeholder="Número"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("numeroLicencia")}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="fechaVencimientoLicencia" className="font-semibold text-[#179c3c]">Vencimiento licencia</label>
                <input
                  type="date"
                  id="fechaVencimientoLicencia"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("fechaVencimientoLicencia")}
                />
              </div>
            </div>
          </div>
        )}

        {/* Paso 2: Información Personal */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-[#179c3c]">Paso 2: Información Personal</h3>

            {/* Trabajo actual */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="trabajaActualmente" className="font-semibold text-[#179c3c]">¿Está trabajando actualmente?*</label>
                <select
                  id="trabajaActualmente"
                  defaultValue=""
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("trabajaActualmente", { required: "Este campo es obligatorio" })}
                >
                  <option value="" disabled hidden>-- Seleccione --</option>
                  <option value="Si">Sí</option>
                  <option value="No">No</option>
                </select>
                {errors.trabajaActualmente && <ErrorMessage>{errors.trabajaActualmente.message as string}</ErrorMessage>}
              </div>

              {watch("trabajaActualmente") === "Si" && (
                <>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="empresaActual" className="font-semibold text-[#179c3c]">¿Qué empresa?*</label>
                    <input
                      type="text"
                      id="empresaActual"
                      placeholder="Nombre de la empresa"
                      className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                      {...register("empresaActual", { required: "La empresa es obligatoria" })}
                    />
                    {errors.empresaActual && <ErrorMessage>{errors.empresaActual.message as string}</ErrorMessage>}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="tipoVinculacion" className="font-semibold text-[#179c3c]">Empleado o Independiente?*</label>
                    <select
                      id="tipoVinculacion"
                      defaultValue=""
                      className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                      {...register("tipoVinculacion", { required: "Seleccione una opción" })}
                    >
                      <option value="" disabled hidden>-- Seleccione --</option>
                      <option value="Empleado">Empleado</option>
                      <option value="Independiente">Independiente</option>
                    </select>
                    {errors.tipoVinculacion && <ErrorMessage>{errors.tipoVinculacion.message as string}</ErrorMessage>}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="tipoContrato" className="font-semibold text-[#179c3c]">Tipo de Contrato?*</label>
                    <input
                      type="text"
                      id="tipoContrato"
                      placeholder="Ej: Fijo / Indefinido / Obra"
                      className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                      {...register("tipoContrato", { required: "El tipo de contrato es obligatorio" })}
                    />
                    {errors.tipoContrato && <ErrorMessage>{errors.tipoContrato.message as string}</ErrorMessage>}
                  </div>
                </>
              )}
            </div>

            {/* Trabajó antes / solicitó trabajo */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="trabajoAntesEnEmpresa" className="font-semibold text-[#179c3c]">¿Trabajó antes en esta empresa?*</label>
                <select
                  id="trabajoAntesEnEmpresa"
                  defaultValue=""
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("trabajoAntesEnEmpresa", { required: "Este campo es obligatorio" })}
                >
                  <option value="" disabled hidden>-- Seleccione --</option>
                  <option value="Si">Sí</option>
                  <option value="No">No</option>
                </select>
                {errors.trabajoAntesEnEmpresa && <ErrorMessage>{errors.trabajoAntesEnEmpresa.message as string}</ErrorMessage>}
              </div>

              {watch("trabajoAntesEnEmpresa") === "Si" && (
                <div className="flex flex-col gap-2">
                  <label htmlFor="fechaTrabajoAntes" className="font-semibold text-[#179c3c]">Fecha*</label>
                  <input
                    type="date"
                    id="fechaTrabajoAntes"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("fechaTrabajoAntes", { required: "La fecha es obligatoria" })}
                  />
                  {errors.fechaTrabajoAntes && <ErrorMessage>{errors.fechaTrabajoAntes.message as string}</ErrorMessage>}
                </div>
              )}

              <div className="flex flex-col gap-2">
                <label htmlFor="solicitoTrabajoAntes" className="font-semibold text-[#179c3c]">¿Solicitó trabajo antes?*</label>
                <select
                  id="solicitoTrabajoAntes"
                  defaultValue=""
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("solicitoTrabajoAntes", { required: "Este campo es obligatorio" })}
                >
                  <option value="" disabled hidden>-- Seleccione --</option>
                  <option value="Si">Sí</option>
                  <option value="No">No</option>
                </select>
                {errors.solicitoTrabajoAntes && <ErrorMessage>{errors.solicitoTrabajoAntes.message as string}</ErrorMessage>}
              </div>
            </div>

            {/* Parientes en la empresa */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="tieneParienteEnEmpresa" className="font-semibold text-[#179c3c]">¿Tiene pariente que trabaje aquí?*</label>
                <select
                  id="tieneParienteEnEmpresa"
                  defaultValue=""
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("tieneParienteEnEmpresa", { required: "Este campo es obligatorio" })}
                >
                  <option value="" disabled hidden>-- Seleccione --</option>
                  <option value="Si">Sí</option>
                  <option value="No">No</option>
                </select>
                {errors.tieneParienteEnEmpresa && <ErrorMessage>{errors.tieneParienteEnEmpresa.message as string}</ErrorMessage>}
              </div>

              {watch("tieneParienteEnEmpresa") === "Si" && (
                <>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="parienteNombre" className="font-semibold text-[#179c3c]">Nombre*</label>
                    <input
                      type="text"
                      id="parienteNombre"
                      placeholder="Nombre del pariente"
                      className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                      {...register("parienteNombre", { required: "El nombre es obligatorio" })}
                    />
                    {errors.parienteNombre && <ErrorMessage>{errors.parienteNombre.message as string}</ErrorMessage>}
                  </div>
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label htmlFor="parienteDependencia" className="font-semibold text-[#179c3c]">Dependencia*</label>
                    <input
                      type="text"
                      id="parienteDependencia"
                      placeholder="Área o dependencia"
                      className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                      {...register("parienteDependencia", { required: "La dependencia es obligatoria" })}
                    />
                    {errors.parienteDependencia && <ErrorMessage>{errors.parienteDependencia.message as string}</ErrorMessage>}
                  </div>
                </>
              )}
            </div>

            {/* Conocimiento de la vacante */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="conocimientoVacante" className="font-semibold text-[#179c3c]">¿Cómo conoció la vacante?*</label>
                <select
                  id="conocimientoVacante"
                  defaultValue=""
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("conocimientoVacante", { required: "Seleccione una opción" })}
                >
                  <option value="" disabled hidden>-- Seleccione --</option>
                  <option value="Anuncio">Anuncio</option>
                  <option value="Agencia">Por medio de Agencia</option>
                  <option value="Amigo">Amigo</option>
                  <option value="Otro">Otro</option>
                </select>
                {errors.conocimientoVacante && <ErrorMessage>{errors.conocimientoVacante.message as string}</ErrorMessage>}
              </div>

              {(watch("conocimientoVacante") === "Otro" || watch("conocimientoVacante") === "Amigo") && (
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label htmlFor="conocimientoVacanteDetalle" className="font-semibold text-[#179c3c]">¿Cuál?</label>
                  <input
                    type="text"
                    id="conocimientoVacanteDetalle"
                    placeholder="Detalle"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("conocimientoVacanteDetalle")}
                  />
                </div>
              )}
            </div>

            {/* Ciudades */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="ciudadVidaMayorVida" className="font-semibold text-[#179c3c]">¿En qué ciudad o población ha vivido la mayor parte de su vida?*</label>
                <input
                  type="text"
                  id="ciudadVidaMayorVida"
                  placeholder="Ciudad o población principal"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("ciudadVidaMayorVida", { required: "Este campo es obligatorio" })}
                />
                {errors.ciudadVidaMayorVida && <ErrorMessage>{errors.ciudadVidaMayorVida.message as string}</ErrorMessage>}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="ciudadesRegionesTrabajado" className="font-semibold text-[#179c3c]">¿En qué ciudades o regiones del país ha trabajado?</label>
                <textarea
                  id="ciudadesRegionesTrabajado"
                  placeholder="Separe por comas"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("ciudadesRegionesTrabajado")}
                />
              </div>
            </div>

            {/* Aceptaría trabajar en otro sitio */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="aceptariaTrabajarOtroSitio" className="font-semibold text-[#179c3c]">¿Aceptaría trabajar en un sitio distinto al contratado?*</label>
                <select
                  id="aceptariaTrabajarOtroSitio"
                  defaultValue=""
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("aceptariaTrabajarOtroSitio", { required: "Este campo es obligatorio" })}
                >
                  <option value="" disabled hidden>-- Seleccione --</option>
                  <option value="Si">Sí</option>
                  <option value="No">No</option>
                </select>
                {errors.aceptariaTrabajarOtroSitio && <ErrorMessage>{errors.aceptariaTrabajarOtroSitio.message as string}</ErrorMessage>}
              </div>
            </div>

            {/* Vivienda */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="tipoVivienda" className="font-semibold text-[#179c3c]">¿Vive en casa?*</label>
                <select
                  id="tipoVivienda"
                  defaultValue=""
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("tipoVivienda", { required: "Seleccione una opción" })}
                >
                  <option value="" disabled hidden>-- Seleccione --</option>
                  <option value="Familiar">Familiar</option>
                  <option value="Propia">Propia</option>
                  <option value="Arriendo">Arriendo</option>
                </select>
                {errors.tipoVivienda && <ErrorMessage>{errors.tipoVivienda.message as string}</ErrorMessage>}
              </div>

              {watch("tipoVivienda") === "Arriendo" && (
                <>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="arrendadorNombre" className="font-semibold text-[#179c3c]">Nombre del arrendador*</label>
                    <input
                      type="text"
                      id="arrendadorNombre"
                      placeholder="Nombre completo del arrendador"
                      className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                      {...register("arrendadorNombre", { required: "Este campo es obligatorio" })}
                    />
                    {errors.arrendadorNombre && <ErrorMessage>{errors.arrendadorNombre.message as string}</ErrorMessage>}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="arrendadorTelefono" className="font-semibold text-[#179c3c]">Teléfono del arrendador*</label>
                    <input
                      type="tel"
                      id="arrendadorTelefono"
                      placeholder="Ej: 3001234567"
                      className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                      {...register("arrendadorTelefono", { required: "Este campo es obligatorio" })}
                    />
                    {errors.arrendadorTelefono && <ErrorMessage>{errors.arrendadorTelefono.message as string}</ErrorMessage>}
                  </div>
                </>
              )}

              <div className="flex flex-col gap-2">
                <label htmlFor="tiempoResidencia" className="font-semibold text-[#179c3c]">¿Hace cuánto reside en ese lugar?*</label>
                <input
                  type="text"
                  id="tiempoResidencia"
                  placeholder="Ej: 2 años"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("tiempoResidencia", { required: "Este campo es obligatorio" })}
                />
                {errors.tiempoResidencia && <ErrorMessage>{errors.tiempoResidencia.message as string}</ErrorMessage>}
              </div>
            </div>

            {/* Ingresos y obligaciones */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="tieneIngresoAdicional" className="font-semibold text-[#179c3c]">¿Actualmente tiene algún ingreso adicional?*</label>
                <select
                  id="tieneIngresoAdicional"
                  defaultValue=""
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("tieneIngresoAdicional", { required: "Este campo es obligatorio" })}
                >
                  <option value="" disabled hidden>-- Seleccione --</option>
                  <option value="Si">Sí</option>
                  <option value="No">No</option>
                </select>
                {errors.tieneIngresoAdicional && <ErrorMessage>{errors.tieneIngresoAdicional.message as string}</ErrorMessage>}
              </div>

              {watch("tieneIngresoAdicional") === "Si" && (
                <div className="flex flex-col gap-2">
                  <label htmlFor="valorIngresoAdicional" className="font-semibold text-[#179c3c]">Valor mensual*</label>
                  <input
                    type="number"
                    min={0}
                    id="valorIngresoAdicional"
                    placeholder="Monto mensual"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("valorIngresoAdicional", { required: "Este campo es obligatorio" })}
                  />
                  {errors.valorIngresoAdicional && <ErrorMessage>{errors.valorIngresoAdicional.message as string}</ErrorMessage>}
                </div>
              )}

              <div className="flex flex-col gap-2">
                <label htmlFor="obligacionesMensuales" className="font-semibold text-[#179c3c]">¿Cuánto suman sus obligaciones mensuales?*</label>
                <input
                  type="number"
                  min={0}
                  id="obligacionesMensuales"
                  placeholder="Total mensual"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("obligacionesMensuales", { required: "Este campo es obligatorio" })}
                />
                {errors.obligacionesMensuales && <ErrorMessage>{errors.obligacionesMensuales.message as string}</ErrorMessage>}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="conceptosObligaciones" className="font-semibold text-[#179c3c]">¿Por qué conceptos?*</label>
                <textarea
                  id="conceptosObligaciones"
                  placeholder="Describa sus conceptos (renta, préstamos, etc.)"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("conceptosObligaciones", { required: "Este campo es obligatorio" })}
                />
                {errors.conceptosObligaciones && <ErrorMessage>{errors.conceptosObligaciones.message as string}</ErrorMessage>}
              </div>
            </div>

            {/* Expectativas y otros */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="aspiracionSalarial" className="font-semibold text-[#179c3c]">¿Cuál es su aspiración salarial?*</label>
                <input
                  type="number"
                  min={0}
                  id="aspiracionSalarial"
                  placeholder="Monto"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("aspiracionSalarial", { required: "Este campo es obligatorio" })}
                />
                {errors.aspiracionSalarial && <ErrorMessage>{errors.aspiracionSalarial.message as string}</ErrorMessage>}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="aficiones" className="font-semibold text-[#179c3c]">¿Cuáles son sus aficiones?</label>
                <textarea
                  id="aficiones"
                  placeholder="Pasatiempos, intereses, etc."
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("aficiones")}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="practicaDeporte" className="font-semibold text-[#179c3c]">¿Practica algún deporte?*</label>
                <select
                  id="practicaDeporte"
                  defaultValue=""
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("practicaDeporte", { required: "Este campo es obligatorio" })}
                >
                  <option value="" disabled hidden>-- Seleccione --</option>
                  <option value="Si">Sí</option>
                  <option value="No">No</option>
                </select>
                {errors.practicaDeporte && <ErrorMessage>{errors.practicaDeporte.message as string}</ErrorMessage>}
              </div>

              {watch("practicaDeporte") === "Si" && (
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label htmlFor="deporteCual" className="font-semibold text-[#179c3c]">¿Cuál?*</label>
                  <input
                    type="text"
                    id="deporteCual"
                    placeholder="Deporte que practica"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("deporteCual", { required: "Este campo es obligatorio" })}
                  />
                  {errors.deporteCual && <ErrorMessage>{errors.deporteCual.message as string}</ErrorMessage>}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="tieneReconocimientos" className="font-semibold text-[#179c3c]">¿Ha obtenido distinciones o reconocimientos?*</label>
                <select
                  id="tieneReconocimientos"
                  defaultValue=""
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("tieneReconocimientos", { required: "Este campo es obligatorio" })}
                >
                  <option value="" disabled hidden>-- Seleccione --</option>
                  <option value="Si">Sí</option>
                  <option value="No">No</option>
                </select>
                {errors.tieneReconocimientos && <ErrorMessage>{errors.tieneReconocimientos.message as string}</ErrorMessage>}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="perteneceAsociaciones" className="font-semibold text-[#179c3c]">¿Pertenece a asociaciones/clubes/juntas?*</label>
                <select
                  id="perteneceAsociaciones"
                  defaultValue=""
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("perteneceAsociaciones", { required: "Este campo es obligatorio" })}
                >
                  <option value="" disabled hidden>-- Seleccione --</option>
                  <option value="Si">Sí</option>
                  <option value="No">No</option>
                </select>
                {errors.perteneceAsociaciones && <ErrorMessage>{errors.perteneceAsociaciones.message as string}</ErrorMessage>}
              </div>

              {watch("perteneceAsociaciones") === "Si" && (
                <div className="flex flex-col gap-2">
                  <label htmlFor="asociacionesDetalle" className="font-semibold text-[#179c3c]">Detalle*</label>
                  <textarea
                    id="asociacionesDetalle"
                    placeholder="Indique asociación/club/junta y cargo"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("asociacionesDetalle", { required: "Este campo es obligatorio" })}
                  />
                  {errors.asociacionesDetalle && <ErrorMessage>{errors.asociacionesDetalle.message as string}</ErrorMessage>}
                </div>
              )}
            </div>

            {/* Objetivo */}
            <div className="grid grid-cols-1 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="objetivo" className="font-semibold text-[#179c3c]">OBJETIVO*</label>
                <textarea
                  id="objetivo"
                  placeholder="Mencione expectativas laborales, educativas y personales e indique cómo planea hacerlas realidad"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("objetivo", { required: "Este campo es obligatorio" })}
                />
                {errors.objetivo && <ErrorMessage>{errors.objetivo.message as string}</ErrorMessage>}
              </div>
            </div>
          </div>
        )}

        {/* Paso 3: Información Familiar */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-[#179c3c]">Paso 3: Información Familiar</h3>

            {/* Esposa(o) o Compañera(o) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="conyugeNombre" className="font-semibold text-[#179c3c]">Nombre esposa(o) o compañera(o)</label>
                <input
                  type="text"
                  id="conyugeNombre"
                  placeholder="Nombre completo"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("conyugeNombre")}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="conyugeProfesion" className="font-semibold text-[#179c3c]">Profesión/Ocupación u Oficio</label>
                <input
                  type="text"
                  id="conyugeProfesion"
                  placeholder="Ej: Ingeniera civil"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("conyugeProfesion")}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="conyugeEmpresa" className="font-semibold text-[#179c3c]">Empresa donde trabaja</label>
                <input
                  type="text"
                  id="conyugeEmpresa"
                  placeholder="Ej: ACME S.A."
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("conyugeEmpresa")}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="conyugeCargo" className="font-semibold text-[#179c3c]">Cargo actual</label>
                <input
                  type="text"
                  id="conyugeCargo"
                  placeholder="Ej: Jefe de área"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("conyugeCargo")}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="conyugeDireccion" className="font-semibold text-[#179c3c]">Dirección</label>
                <input
                  type="text"
                  id="conyugeDireccion"
                  placeholder="Ej: Calle 123 #45-67"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("conyugeDireccion")}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="conyugeTelefono" className="font-semibold text-[#179c3c]">Teléfono {watch("conyugeNombre") ? "*" : ""}</label>
                <input
                  type="tel"
                  id="conyugeTelefono"
                  placeholder="Ej: 3001234567"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("conyugeTelefono", watch("conyugeNombre") ? { required: "El teléfono es obligatorio" } : {})}
                />
                {errors.conyugeTelefono && <ErrorMessage>{errors.conyugeTelefono.message as string}</ErrorMessage>}
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="conyugeCiudad" className="font-semibold text-[#179c3c]">Ciudad</label>
                <input
                  type="text"
                  id="conyugeCiudad"
                  placeholder="Ej: Bucaramanga"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("conyugeCiudad")}
                />
              </div>
            </div>

            {/* Dependientes económicos */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="numeroDependientesEconomicos" className="font-semibold text-[#179c3c]">Nº de personas que dependen económicamente del solicitante*</label>
                <input
                  type="number"
                  min={0}
                  id="numeroDependientesEconomicos"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("numeroDependientesEconomicos", { required: "Este campo es obligatorio" })}
                />
                {errors.numeroDependientesEconomicos && <ErrorMessage>{errors.numeroDependientesEconomicos.message as string}</ErrorMessage>}
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="parentescoDependientes" className="font-semibold text-[#179c3c]">Parentesco</label>
                <input
                  type="text"
                  id="parentescoDependientes"
                  placeholder="Ej: Hijos, Padres"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("parentescoDependientes", Number(watch("numeroDependientesEconomicos") || 0) > 0 ? { required: "Este campo es obligatorio si tiene dependientes" } : {})}
                />
                {errors.parentescoDependientes && <ErrorMessage>{errors.parentescoDependientes.message as string}</ErrorMessage>}
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="edadesDependientes" className="font-semibold text-[#179c3c]">Edades</label>
                <input
                  type="text"
                  id="edadesDependientes"
                  placeholder="Ej: 5, 12"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("edadesDependientes", Number(watch("numeroDependientesEconomicos") || 0) > 0 ? { required: "Este campo es obligatorio si tiene dependientes" } : {})}
                />
                {errors.edadesDependientes && <ErrorMessage>{errors.edadesDependientes.message as string}</ErrorMessage>}
              </div>
            </div>

            {/* Padres */}
            <div className="space-y-4">
              <div className="text-sm font-semibold text-[#179c3c]">Nombre(s) padre(s)</div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="flex flex-col gap-2 md:col-span-2">
                <label htmlFor="padreNombre" className="font-semibold text-[#179c3c]">Nombre</label>
                <input
                  type="text"
                  id="padreNombre"
                  placeholder="Nombre del padre"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("padreNombre")}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="padreProfesion" className="font-semibold text-[#179c3c]">Profesión/Ocupación u Oficio</label>
                <input
                  type="text"
                  id="padreProfesion"
                  placeholder="Profesión u oficio"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("padreProfesion")}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="padreTelefono" className="font-semibold text-[#179c3c]">Teléfono {watch("padreNombre") ? "*" : ""}</label>
                <input
                  type="tel"
                  id="padreTelefono"
                  placeholder="Ej: 3001234567"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("padreTelefono", watch("padreNombre") ? { required: "El teléfono es obligatorio" } : {})}
                />
                {errors.padreTelefono && <ErrorMessage>{errors.padreTelefono.message as string}</ErrorMessage>}
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="padreEdad" className="font-semibold text-[#179c3c]">Edad {watch("padreNombre") ? "*" : ""}</label>
                <input
                  type="number"
                  min={0}
                  id="padreEdad"
                  placeholder="Edad del padre"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("padreEdad", watch("padreNombre") ? { required: "La edad es obligatoria" } : {})}
                />
                {errors.padreEdad && <ErrorMessage>{errors.padreEdad.message as string}</ErrorMessage>}
              </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="text-sm font-semibold text-[#179c3c]">Nombre(s) madre(s)</div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="flex flex-col gap-2 md:col-span-2">
                <label htmlFor="madreNombre" className="font-semibold text-[#179c3c]">Nombre</label>
                <input
                  type="text"
                  id="madreNombre"
                  placeholder="Nombre de la madre"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("madreNombre")}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="madreProfesion" className="font-semibold text-[#179c3c]">Profesión/Ocupación u Oficio</label>
                <input
                  type="text"
                  id="madreProfesion"
                  placeholder="Profesión u oficio"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("madreProfesion")}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="madreTelefono" className="font-semibold text-[#179c3c]">Teléfono {watch("madreNombre") ? "*" : ""}</label>
                <input
                  type="tel"
                  id="madreTelefono"
                  placeholder="Ej: 3001234567"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("madreTelefono", watch("madreNombre") ? { required: "El teléfono es obligatorio" } : {})}
                />
                {errors.madreTelefono && <ErrorMessage>{errors.madreTelefono.message as string}</ErrorMessage>}
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="madreEdad" className="font-semibold text-[#179c3c]">Edad {watch("madreNombre") ? "*" : ""}</label>
                <input
                  type="number"
                  min={0}
                  id="madreEdad"
                  placeholder="Edad de la madre"
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("madreEdad", watch("madreNombre") ? { required: "La edad es obligatoria" } : {})}
                />
                {errors.madreEdad && <ErrorMessage>{errors.madreEdad.message as string}</ErrorMessage>}
              </div>
              </div>
            </div>

            {/* Hermanos */}
            <div className="space-y-4">
              <div className="text-sm font-semibold text-[#179c3c]">Nombre(s) hermano(s)</div>
              {[0,1,2].map((i) => (
                <div key={i} className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="font-semibold text-[#179c3c]">Nombre #{i+1}</label>
                  <input
                    type="text"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    placeholder="Nombre del hermano"
                    {...register(`hermanos.${i}.nombre`)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-semibold text-[#179c3c]">Profesión/Ocupación u Oficio</label>
                  <input
                    type="text"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    placeholder="Profesión u oficio"
                    {...register(`hermanos.${i}.profesion`)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-semibold text-[#179c3c]">Edad {watch(`hermanos.${i}.nombre`) ? "*" : ""}</label>
                  <input
                    type="number"
                    min={0}
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    placeholder="Edad del hermano"
                    {...register(`hermanos.${i}.edad`, watch(`hermanos.${i}.nombre`) ? { required: "La edad es obligatoria" } : {})}
                  />
                  {errors?.hermanos && (errors.hermanos as any)[i]?.edad && (
                    <ErrorMessage>{((errors.hermanos as any)[i]?.edad?.message) as string}</ErrorMessage>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-semibold text-[#179c3c]">Teléfono {watch(`hermanos.${i}.nombre`) ? "*" : ""}</label>
                  <input
                    type="tel"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    placeholder="Ej: 3001234567"
                    {...register(`hermanos.${i}.telefono`, watch(`hermanos.${i}.nombre`) ? { required: "El teléfono es obligatorio" } : {})}
                  />
                  {errors?.hermanos && (errors.hermanos as any)[i]?.telefono && (
                    <ErrorMessage>{((errors.hermanos as any)[i]?.telefono?.message) as string}</ErrorMessage>
                  )}
                </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Paso 4: Formación Académica */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-[#179c3c]">Paso 4: Formación Académica</h3>

            {/* Educación básica – Primaria */}
            <div className="rounded-lg border border-[#179c3c]/30 p-4 space-y-4">
              <div className="text-sm font-semibold text-[#179c3c]">Educación básica (Primaria)</div>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="basicaPrimariaAniosFinalizada" className="font-semibold text-[#179c3c]">Años de finalizada</label>
                  <input
                    type="text"
                    id="basicaPrimariaAniosFinalizada"
                    placeholder="Ej: 1998"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("basicaPrimariaAniosFinalizada")}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="basicaPrimariaAniosCursado" className="font-semibold text-[#179c3c]">Años cursado</label>
                  <input
                    type="text"
                    id="basicaPrimariaAniosCursado"
                    placeholder="Ej: 5 años"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("basicaPrimariaAniosCursado")}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="basicaPrimariaTituloObtenido" className="font-semibold text-[#179c3c]">Título obtenido</label>
                  <input
                    type="text"
                    id="basicaPrimariaTituloObtenido"
                    placeholder="Ej: Primaria completa"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("basicaPrimariaTituloObtenido")}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="basicaPrimariaInstitucion" className="font-semibold text-[#179c3c]">Nombre de la institución</label>
                  <input
                    type="text"
                    id="basicaPrimariaInstitucion"
                    placeholder="Colegio o escuela"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("basicaPrimariaInstitucion")}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="basicaPrimariaCiudad" className="font-semibold text-[#179c3c]">Ciudad</label>
                  <input
                    type="text"
                    id="basicaPrimariaCiudad"
                    placeholder="Ciudad"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("basicaPrimariaCiudad")}
                  />
                </div>
              </div>
            </div>

            {/* Educación superior */}
            <div className="rounded-lg border border-[#179c3c]/30 p-4 space-y-4">
              <div className="text-sm font-semibold text-[#179c3c]">Educación superior</div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-semibold text-[#179c3c]">Técnico</label>
                  <select
                    defaultValue=""
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("superiorTecnico")}
                  >
                    <option value="" disabled hidden>-- Seleccione --</option>
                    <option value="Si">Sí</option>
                    <option value="No">No</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-semibold text-[#179c3c]">Tecnológico</label>
                  <select
                    defaultValue=""
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("superiorTecnologico")}
                  >
                    <option value="" disabled hidden>-- Seleccione --</option>
                    <option value="Si">Sí</option>
                    <option value="No">No</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-semibold text-[#179c3c]">Profesional</label>
                  <select
                    defaultValue=""
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("superiorProfesional")}
                  >
                    <option value="" disabled hidden>-- Seleccione --</option>
                    <option value="Si">Sí</option>
                    <option value="No">No</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="superiorTituloObtenido" className="font-semibold text-[#179c3c]">Título obtenido {([watch("superiorTecnico"), watch("superiorTecnologico"), watch("superiorProfesional")].includes("Si")) ? "*" : ""}</label>
                  <input
                    type="text"
                    id="superiorTituloObtenido"
                    placeholder="Ej: Tecnólogo en sistemas"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("superiorTituloObtenido", ([watch("superiorTecnico"), watch("superiorTecnologico"), watch("superiorProfesional")].includes("Si")) ? { required: "El título es obligatorio" } : {})}
                  />
                  {errors.superiorTituloObtenido && <ErrorMessage>{errors.superiorTituloObtenido.message as string}</ErrorMessage>}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="superiorInstitucion" className="font-semibold text-[#179c3c]">Nombre de la institución {([watch("superiorTecnico"), watch("superiorTecnologico"), watch("superiorProfesional")].includes("Si")) ? "*" : ""}</label>
                  <input
                    type="text"
                    id="superiorInstitucion"
                    placeholder="Universidad/Institución"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("superiorInstitucion", ([watch("superiorTecnico"), watch("superiorTecnologico"), watch("superiorProfesional")].includes("Si")) ? { required: "La institución es obligatoria" } : {})}
                  />
                  {errors.superiorInstitucion && <ErrorMessage>{errors.superiorInstitucion.message as string}</ErrorMessage>}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="superiorCiudad" className="font-semibold text-[#179c3c]">Ciudad {([watch("superiorTecnico"), watch("superiorTecnologico"), watch("superiorProfesional")].includes("Si")) ? "*" : ""}</label>
                  <input
                    type="text"
                    id="superiorCiudad"
                    placeholder="Ciudad"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("superiorCiudad", ([watch("superiorTecnico"), watch("superiorTecnologico"), watch("superiorProfesional")].includes("Si")) ? { required: "La ciudad es obligatoria" } : {})}
                  />
                  {errors.superiorCiudad && <ErrorMessage>{errors.superiorCiudad.message as string}</ErrorMessage>}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="superiorAniosFinalizada" className="font-semibold text-[#179c3c]">Año de finalización {([watch("superiorTecnico"), watch("superiorTecnologico"), watch("superiorProfesional")].includes("Si")) ? "*" : ""}</label>
                  <input
                    type="text"
                    id="superiorAniosFinalizada"
                    placeholder="Ej: 2012"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("superiorAniosFinalizada", ([watch("superiorTecnico"), watch("superiorTecnologico"), watch("superiorProfesional")].includes("Si")) ? { required: "El año de finalización es obligatorio" } : {})}
                  />
                  {errors.superiorAniosFinalizada && <ErrorMessage>{errors.superiorAniosFinalizada.message as string}</ErrorMessage>}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="superiorAniosCursados" className="font-semibold text-[#179c3c]">Años cursados {([watch("superiorTecnico"), watch("superiorTecnologico"), watch("superiorProfesional")].includes("Si")) ? "*" : ""}</label>
                  <input
                    type="text"
                    id="superiorAniosCursados"
                    placeholder="Ej: 5 años"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("superiorAniosCursados", ([watch("superiorTecnico"), watch("superiorTecnologico"), watch("superiorProfesional")].includes("Si")) ? { required: "Los años cursados son obligatorios" } : {})}
                  />
                  {errors.superiorAniosCursados && <ErrorMessage>{errors.superiorAniosCursados.message as string}</ErrorMessage>}
                </div>
              </div>
            </div>

            {/* Posgrados (sección separada) */}
            <div className="rounded-lg border border-[#179c3c]/30 p-4 space-y-4">
              <div className="text-sm font-semibold text-[#179c3c]">Posgrados</div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="posgradoTituloObtenido" className="font-semibold text-[#179c3c]">Título obtenido {(watch("posgradoTituloObtenido") || watch("posgradoInstitucionPrincipal") || watch("posgradoCiudad") || watch("posgradoAnioFinalizacion") || watch("posgradoAniosCursados")) ? "*" : ""}</label>
                  <input
                    type="text"
                    id="posgradoTituloObtenido"
                    placeholder="Ej: Especialización en seguridad vial"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("posgradoTituloObtenido", (watch("posgradoInstitucionPrincipal") || watch("posgradoCiudad") || watch("posgradoAnioFinalizacion") || watch("posgradoAniosCursados")) ? { required: "El título es obligatorio" } : {})}
                  />
                  {errors.posgradoTituloObtenido && <ErrorMessage>{errors.posgradoTituloObtenido.message as string}</ErrorMessage>}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="posgradoInstitucionPrincipal" className="font-semibold text-[#179c3c]">Nombre de la institución {(watch("posgradoTituloObtenido") || watch("posgradoInstitucionPrincipal") || watch("posgradoCiudad") || watch("posgradoAnioFinalizacion") || watch("posgradoAniosCursados")) ? "*" : ""}</label>
                  <input
                    type="text"
                    id="posgradoInstitucionPrincipal"
                    placeholder="Universidad/Institución"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("posgradoInstitucionPrincipal", (watch("posgradoTituloObtenido") || watch("posgradoCiudad") || watch("posgradoAnioFinalizacion") || watch("posgradoAniosCursados")) ? { required: "La institución es obligatoria" } : {})}
                  />
                  {errors.posgradoInstitucionPrincipal && <ErrorMessage>{errors.posgradoInstitucionPrincipal.message as string}</ErrorMessage>}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="posgradoCiudad" className="font-semibold text-[#179c3c]">Ciudad {(watch("posgradoTituloObtenido") || watch("posgradoInstitucionPrincipal") || watch("posgradoCiudad") || watch("posgradoAnioFinalizacion") || watch("posgradoAniosCursados")) ? "*" : ""}</label>
                  <input
                    type="text"
                    id="posgradoCiudad"
                    placeholder="Ciudad"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("posgradoCiudad", (watch("posgradoTituloObtenido") || watch("posgradoInstitucionPrincipal") || watch("posgradoAnioFinalizacion") || watch("posgradoAniosCursados")) ? { required: "La ciudad es obligatoria" } : {})}
                  />
                  {errors.posgradoCiudad && <ErrorMessage>{errors.posgradoCiudad.message as string}</ErrorMessage>}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="posgradoAnioFinalizacion" className="font-semibold text-[#179c3c]">Año de finalización {(watch("posgradoTituloObtenido") || watch("posgradoInstitucionPrincipal") || watch("posgradoCiudad") || watch("posgradoAnioFinalizacion") || watch("posgradoAniosCursados")) ? "*" : ""}</label>
                  <input
                    type="text"
                    id="posgradoAnioFinalizacion"
                    placeholder="Ej: 2020"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("posgradoAnioFinalizacion", (watch("posgradoTituloObtenido") || watch("posgradoInstitucionPrincipal") || watch("posgradoCiudad")) ? { required: "El año de finalización es obligatorio" } : {})}
                  />
                  {errors.posgradoAnioFinalizacion && <ErrorMessage>{errors.posgradoAnioFinalizacion.message as string}</ErrorMessage>}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="posgradoAniosCursados" className="font-semibold text-[#179c3c]">Años cursados {(watch("posgradoTituloObtenido") || watch("posgradoInstitucionPrincipal") || watch("posgradoCiudad") || watch("posgradoAnioFinalizacion") || watch("posgradoAniosCursados")) ? "*" : ""}</label>
                  <input
                    type="text"
                    id="posgradoAniosCursados"
                    placeholder="Ej: 2 años"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("posgradoAniosCursados", (watch("posgradoTituloObtenido") || watch("posgradoInstitucionPrincipal") || watch("posgradoCiudad")) ? { required: "Los años cursados son obligatorios" } : {})}
                  />
                  {errors.posgradoAniosCursados && <ErrorMessage>{errors.posgradoAniosCursados.message as string}</ErrorMessage>}
                </div>
              </div>
            </div>

            {/* Posgrados / cursos */}
            <div className="rounded-lg border border-[#179c3c]/30 p-4 space-y-4">
              <div className="text-sm font-semibold text-[#179c3c]">Posgrados / cursos, diplomados, seminarios</div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="posgradoHasCursos" className="font-semibold text-[#179c3c]">¿Ha realizado cursos/diplomados/seminarios? *</label>
                  <select
                    id="posgradoHasCursos"
                    defaultValue=""
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("posgradoHasCursos", { required: "Seleccione una opción" })}
                  >
                    <option value="" disabled hidden>-- Seleccione --</option>
                    <option value="Si">Sí</option>
                    <option value="No">No</option>
                  </select>
                  {errors.posgradoHasCursos && <ErrorMessage>{errors.posgradoHasCursos.message as string}</ErrorMessage>}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="posgradoIntensidadHorario" className="font-semibold text-[#179c3c]">Intensidad de horario {watch("posgradoHasCursos") === "Si" ? "*" : ""}</label>
                  <input
                    type="text"
                    id="posgradoIntensidadHorario"
                    placeholder="Ej: 120 horas"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("posgradoIntensidadHorario", watch("posgradoHasCursos") === "Si" ? { required: "La intensidad es obligatoria" } : {})}
                  />
                  {errors.posgradoIntensidadHorario && <ErrorMessage>{errors.posgradoIntensidadHorario.message as string}</ErrorMessage>}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="posgradoProgramaNombre" className="font-semibold text-[#179c3c]">Nombre del programa {watch("posgradoHasCursos") === "Si" ? "*" : ""}</label>
                  <input
                    type="text"
                    id="posgradoProgramaNombre"
                    placeholder="Nombre del programa"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("posgradoProgramaNombre", watch("posgradoHasCursos") === "Si" ? { required: "El nombre del programa es obligatorio" } : {})}
                  />
                  {errors.posgradoProgramaNombre && <ErrorMessage>{errors.posgradoProgramaNombre.message as string}</ErrorMessage>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label htmlFor="posgradoInstitucion" className="font-semibold text-[#179c3c]">Institución {watch("posgradoHasCursos") === "Si" ? "*" : ""}</label>
                  <input
                    type="text"
                    id="posgradoInstitucion"
                    placeholder="Institución"
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("posgradoInstitucion", watch("posgradoHasCursos") === "Si" ? { required: "La institución es obligatoria" } : {})}
                  />
                  {errors.posgradoInstitucion && <ErrorMessage>{errors.posgradoInstitucion.message as string}</ErrorMessage>}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="posgradoEstudiaActualmente" className="font-semibold text-[#179c3c]">¿Cursa estudios actualmente? *</label>
                  <select
                    id="posgradoEstudiaActualmente"
                    defaultValue=""
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("posgradoEstudiaActualmente", { required: "Seleccione una opción" })}
                  >
                    <option value="" disabled hidden>-- Seleccione --</option>
                    <option value="Si">Sí</option>
                    <option value="No">No</option>
                  </select>
                  {errors.posgradoEstudiaActualmente && <ErrorMessage>{errors.posgradoEstudiaActualmente.message as string}</ErrorMessage>}
                </div>
              </div>

              {watch("posgradoEstudiaActualmente") === "Si" && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label htmlFor="posgradoTipoEstudios" className="font-semibold text-[#179c3c]">¿Qué tipo de estudios? *</label>
                    <input
                      type="text"
                      id="posgradoTipoEstudios"
                      placeholder="Ej: Maestría en administración"
                      className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                      {...register("posgradoTipoEstudios", { required: "El tipo de estudios es obligatorio" })}
                    />
                    {errors.posgradoTipoEstudios && <ErrorMessage>{errors.posgradoTipoEstudios.message as string}</ErrorMessage>}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="posgradoDuracion" className="font-semibold text-[#179c3c]">Duración (años/semestres/meses) *</label>
                    <input
                      type="text"
                      id="posgradoDuracion"
                      placeholder="Ej: 4 semestres"
                      className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                      {...register("posgradoDuracion", { required: "La duración es obligatoria" })}
                    />
                    {errors.posgradoDuracion && <ErrorMessage>{errors.posgradoDuracion.message as string}</ErrorMessage>}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="posgradoAnioSemestreQueCursa" className="font-semibold text-[#179c3c]">Año/semestre que cursa *</label>
                    <input
                      type="text"
                      id="posgradoAnioSemestreQueCursa"
                      placeholder="Ej: 3er semestre"
                      className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                      {...register("posgradoAnioSemestreQueCursa", { required: "El año/semestre es obligatorio" })}
                    />
                    {errors.posgradoAnioSemestreQueCursa && <ErrorMessage>{errors.posgradoAnioSemestreQueCursa.message as string}</ErrorMessage>}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="posgradoHorario" className="font-semibold text-[#179c3c]">Horario {watch("posgradoEstudiaActualmente") === "Si" ? "*" : ""}</label>
                  <select
                    id="posgradoHorario"
                    defaultValue=""
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("posgradoHorario", watch("posgradoEstudiaActualmente") === "Si" ? { required: "Seleccione un horario" } : {})}
                  >
                    <option value="" disabled hidden>-- Seleccione --</option>
                    <option value="Diurno">Diurno</option>
                    <option value="Nocturno">Nocturno</option>
                    <option value="FinSemana">Fin de semana</option>
                    <option value="ADistancia">A distancia</option>
                  </select>
                  {errors.posgradoHorario && <ErrorMessage>{errors.posgradoHorario.message as string}</ErrorMessage>}
                </div>
              </div>
            </div>

            {/* Otros conocimientos */}
            <div className="rounded-lg border border-[#179c3c]/30 p-4 space-y-6">
              <div className="text-sm font-semibold text-[#179c3c]">Otros conocimientos</div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="conocimientosSistemas" className="font-semibold text-[#179c3c]">Sistemas (indique si posee conocimientos)*</label>
                  <select
                    id="conocimientosSistemas"
                    defaultValue=""
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("conocimientosSistemas", { required: "Seleccione una opción" })}
                  >
                    <option value="" disabled hidden>-- Seleccione --</option>
                    <option value="Si">Sí</option>
                    <option value="No">No</option>
                  </select>
                </div>
              </div>

              {watch("conocimientosSistemas") === "Si" && (
                <div className="space-y-3">
                  <div className="text-xs text-gray-600 dark:text-gray-300">¿Qué programas maneja? Seleccione además el nivel (Regular, Bien, Muy bien).</div>
                  <div className="space-y-4">
                    {/* Programa 1 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <input type="text" placeholder="1. Programa" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register("programasManeja1", { required: "Indique al menos un programa" })} />
                        {errors.programasManeja1 && <ErrorMessage>{errors.programasManeja1.message as string}</ErrorMessage>}
                      </div>
                      <div className="flex flex-col gap-2">
                        <select defaultValue="" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register("programasManeja1Nivel", { required: "Seleccione el nivel" })}>
                          <option value="" disabled hidden>-- Nivel --</option>
                          <option value="R">Regular</option>
                          <option value="B">Bien</option>
                          <option value="MB">Muy bien</option>
                        </select>
                        {errors.programasManeja1Nivel && <ErrorMessage>{errors.programasManeja1Nivel.message as string}</ErrorMessage>}
                      </div>
                    </div>
                    {/* Programa 2 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <input type="text" placeholder="2. Programa" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register("programasManeja2")} />
                      </div>
                      <div className="flex flex-col gap-2">
                        <select defaultValue="" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register("programasManeja2Nivel")}>
                          <option value="" disabled hidden>-- Nivel --</option>
                          <option value="R">Regular</option>
                          <option value="B">Bien</option>
                          <option value="MB">Muy bien</option>
                        </select>
                      </div>
                    </div>
                    {/* Programa 3 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <input type="text" placeholder="3. Programa" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register("programasManeja3")} />
                      </div>
                      <div className="flex flex-col gap-2">
                        <select defaultValue="" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register("programasManeja3Nivel")}>
                          <option value="" disabled hidden>-- Nivel --</option>
                          <option value="R">Regular</option>
                          <option value="B">Bien</option>
                          <option value="MB">Muy bien</option>
                        </select>
                      </div>
                    </div>
                    {/* Programa 4 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <input type="text" placeholder="4. Programa" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register("programasManeja4")} />
                      </div>
                      <div className="flex flex-col gap-2">
                        <select defaultValue="" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register("programasManeja4Nivel")}>
                          <option value="" disabled hidden>-- Nivel --</option>
                          <option value="R">Regular</option>
                          <option value="B">Bien</option>
                          <option value="MB">Muy bien</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="conoceIdiomas" className="font-semibold text-[#179c3c]">¿Conoce idiomas?*</label>
                  <select
                    id="conoceIdiomas"
                    defaultValue=""
                    className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("conoceIdiomas", { required: "Seleccione una opción" })}
                  >
                    <option value="" disabled hidden>-- Seleccione --</option>
                    <option value="Si">Sí</option>
                    <option value="No">No</option>
                  </select>
                </div>
              </div>

              {watch("conoceIdiomas") === "Si" && (
                <div className="space-y-4">
                  {[0,1].map((i) => (
                    <div key={i} className="grid grid-cols-1 md:grid-cols-4 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="font-semibold text-[#179c3c]">Idioma {i+1}*</label>
                        <input
                          type="text"
                          placeholder="Ej: Inglés"
                          className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                          {...register(`idiomas.${i}.idioma`, { required: "El idioma es obligatorio" })}
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-semibold text-[#179c3c]">Lectura*</label>
                        <select
                          defaultValue=""
                          className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                          {...register(`idiomas.${i}.lectura`, { required: "Seleccione nivel" })}
                        >
                          <option value="" disabled hidden>-- Nivel --</option>
                          <option value="R">R (Regular)</option>
                          <option value="B">B (Bien)</option>
                          <option value="MB">MB (Muy bien)</option>
                        </select>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-semibold text-[#179c3c]">Escritura*</label>
                        <select
                          defaultValue=""
                          className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                          {...register(`idiomas.${i}.escritura`, { required: "Seleccione nivel" })}
                        >
                          <option value="" disabled hidden>-- Nivel --</option>
                          <option value="R">R (Regular)</option>
                          <option value="B">B (Bien)</option>
                          <option value="MB">MB (Muy bien)</option>
                        </select>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-semibold text-[#179c3c]">Hablado*</label>
                        <select
                          defaultValue=""
                          className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                          {...register(`idiomas.${i}.hablado`, { required: "Seleccione nivel" })}
                        >
                          <option value="" disabled hidden>-- Nivel --</option>
                          <option value="R">R (Regular)</option>
                          <option value="B">B (Bien)</option>
                          <option value="MB">MB (Muy bien)</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Paso 5: Trayectorias por empresas */}
        {currentStep === 5 && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-[#179c3c]">Paso 5: Trayectorias por empresas</h3>

            {/* Empresas vinculadas */}
            <div className="rounded-lg border border-[#179c3c]/30 p-4">
              <div className="text-sm font-semibold text-[#179c3c] mb-3">Mencione las empresas de transporte con las que ha estado vinculado</div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  {[
                    "Bolivariano","Berlinas","San Vicente","Sabana","Transoriente","Comofu","Aguila","Cotransmosquera","Cotransfunza","Teusaca","Expreso El Sol","Metropolitana","Cotransfontibon","Buses Blancos"
                  ].map((emp) => (
                    <label key={emp} className="flex items-center gap-3 text-sm">
                      <input type="checkbox" value={emp} {...register("trayectoriasEmpresasSeleccionadas")} />
                      <span>{emp}</span>
                    </label>
                  ))}
                </div>
                <div className="space-y-2">
                  {[
                    "Ayacucho","Americana","Cundinamarca","Villetax","Autofaca","COTRANSROSAL","Andina"
                  ].map((emp) => (
                    <label key={emp} className="flex items-center gap-3 text-sm">
                      <input type="checkbox" value={emp} {...register("trayectoriasEmpresasSeleccionadas")} />
                      <span>{emp}</span>
                    </label>
                  ))}
                  <label className="flex items-center gap-3 text-sm">
                    <input type="checkbox" value="Otras" {...register("trayectoriasEmpresasSeleccionadas")} />
                    <span>Otras ¿Cuáles?</span>
                  </label>
                  {watch("trayectoriasEmpresasSeleccionadas")?.includes("Otras") && (
                    <input
                      type="text"
                      placeholder="Especifique otras empresas"
                      className="mt-2 w-full p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                      {...register("trayectoriasEmpresasOtra", { required: "Indique las otras empresas" })}
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Modalidades de transporte vinculadas */}
            <div className="rounded-lg border border-[#179c3c]/30 p-4">
              <div className="text-sm font-semibold text-[#179c3c] mb-3">Modalidad de transporte vinculado</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  {[
                    "Carga","Pasajeros por carretera","Taxi","Transporte Mixto","Urbano Veredal","Urbano Nacional","Transporte Especial","Transporte Escolar"
                  ].map((mod) => (
                    <label key={mod} className="flex items-center gap-3 text-sm">
                      <input type="checkbox" value={mod} {...register("trayectoriasModalidadesSeleccionadas")} />
                      <span>{mod}</span>
                    </label>
                  ))}
                </div>
                <div className="space-y-2">
                  {[
                    "Transporte férreo","Transporte aéreo","Transporte marítimo"
                  ].map((mod) => (
                    <label key={mod} className="flex items-center gap-3 text-sm">
                      <input type="checkbox" value={mod} {...register("trayectoriasModalidadesSeleccionadas")} />
                      <span>{mod}</span>
                    </label>
                  ))}
                  <label className="flex items-center gap-3 text-sm">
                    <input type="checkbox" value="Otros" {...register("trayectoriasModalidadesSeleccionadas")} />
                    <span>Otros ¿Cuáles?</span>
                  </label>
                  {watch("trayectoriasModalidadesSeleccionadas")?.includes("Otros") && (
                    <input
                      type="text"
                      placeholder="Especifique otras modalidades"
                      className="mt-2 w-full p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                      {...register("trayectoriasModalidadOtra", { required: "Indique las otras modalidades" })}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Paso 6: Experiencia Laboral */}
        {currentStep === 6 && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-[#179c3c]">Paso 6: Experiencia Laboral</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="tieneExperienciaLaboral" className="font-semibold text-[#179c3c]">¿Tiene experiencia laboral?</label>
                <select
                  id="tieneExperienciaLaboral"
                  defaultValue=""
                  className="p-3 border border-[#179c3c]/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                  {...register("tieneExperienciaLaboral", { required: "Seleccione una opción" })}
                >
                  <option value="" disabled hidden>-- Seleccione --</option>
                  <option value="Si">Sí</option>
                  <option value="No">No tengo</option>
                </select>
                {errors.tieneExperienciaLaboral && <ErrorMessage>{errors.tieneExperienciaLaboral.message as string}</ErrorMessage>}
              </div>
            </div>

            {watch("tieneExperienciaLaboral") !== "No" && (
              <div className="space-y-8">
                {[0,1,2].map((i) => (
                  <div key={i} className="rounded-lg border border-[#179c3c]/30 p-4 space-y-4">
                    <div className="text-sm font-semibold text-[#179c3c]">Experiencia #{i+1}</div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                      <div className="flex flex-col gap-2 md:col-span-2">
                        <label className="font-semibold text-[#179c3c]">Nombre de la empresa{watch(`experienciasLaborales.${i}.cargo`) || watch(`experienciasLaborales.${i}.fechaIngreso`) ? " *" : ""}</label>
                        <input
                          type="text"
                          placeholder="Empresa"
                          className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                          {...register(`experienciasLaborales.${i}.empresaNombre`, (watch(`experienciasLaborales.${i}.cargo`) || watch(`experienciasLaborales.${i}.fechaIngreso`)) ? { required: "Este campo es obligatorio" } : {})}
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-semibold text-[#179c3c]">Jefe inmediato</label>
                        <input type="text" placeholder="Nombre del jefe" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register(`experienciasLaborales.${i}.jefeInmediato`)} />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-semibold text-[#179c3c]">Dirección</label>
                        <input type="text" placeholder="Dirección" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register(`experienciasLaborales.${i}.direccion`)} />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-semibold text-[#179c3c]">Ciudad</label>
                        <input type="text" placeholder="Ciudad" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register(`experienciasLaborales.${i}.ciudad`)} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="font-semibold text-[#179c3c]">Sueldo inicial</label>
                        <input type="number" min={0} placeholder="Monto" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register(`experienciasLaborales.${i}.sueldoInicial`)} />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-semibold text-[#179c3c]">Sueldo final</label>
                        <input type="number" min={0} placeholder="Monto" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register(`experienciasLaborales.${i}.sueldoFinal`)} />
                      </div>
                      <div className="flex flex-col gap-2 md:col-span-2">
                        <label className="font-semibold text-[#179c3c]">Cargo desempeñado por usted{watch(`experienciasLaborales.${i}.empresaNombre`) ? " *" : ""}</label>
                        <input type="text" placeholder="Cargo" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register(`experienciasLaborales.${i}.cargo`, watch(`experienciasLaborales.${i}.empresaNombre`) ? { required: "El cargo es obligatorio" } : {})} />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-semibold text-[#179c3c]">Teléfonos</label>
                        <input type="text" placeholder="Ej: 3001234567" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register(`experienciasLaborales.${i}.telefonos`)} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="font-semibold text-[#179c3c]">Fecha de ingreso{watch(`experienciasLaborales.${i}.empresaNombre`) ? " *" : ""}</label>
                        <input type="text" placeholder="Ej: 01/05/2020" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register(`experienciasLaborales.${i}.fechaIngreso`, watch(`experienciasLaborales.${i}.empresaNombre`) ? { required: "La fecha de ingreso es obligatoria" } : {})} />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-semibold text-[#179c3c]">Fecha de retiro{watch(`experienciasLaborales.${i}.empresaNombre`) ? " *" : ""}</label>
                        <input type="text" placeholder="Ej: 30/08/2022" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register(`experienciasLaborales.${i}.fechaRetiro`, watch(`experienciasLaborales.${i}.empresaNombre`) ? { required: "La fecha de retiro es obligatoria" } : {})} />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-semibold text-[#179c3c]">Horario de trabajo</label>
                        <input type="text" placeholder="Ej: Diurno" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register(`experienciasLaborales.${i}.horarioTrabajo`)} />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-semibold text-[#179c3c]">Tipo de contrato{watch(`experienciasLaborales.${i}.empresaNombre`) ? " *" : ""}</label>
                        <input type="text" placeholder="Ej: Fijo/Indefinido" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register(`experienciasLaborales.${i}.tipoContrato`, watch(`experienciasLaborales.${i}.empresaNombre`) ? { required: "El tipo de contrato es obligatorio" } : {})} />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-semibold text-[#179c3c]">Total tiempo de servicio{watch(`experienciasLaborales.${i}.empresaNombre`) ? " *" : ""}</label>
                        <input type="text" placeholder="Ej: 2 años" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register(`experienciasLaborales.${i}.totalTiempoServicio`, watch(`experienciasLaborales.${i}.empresaNombre`) ? { required: "El total de tiempo es obligatorio" } : {})} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="font-semibold text-[#179c3c]">Logros obtenidos</label>
                    <textarea placeholder="Describa sus logros" className="p-3 min-h-24 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register(`experienciasLaborales.${i}.logros`)} />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-semibold text-[#179c3c]">Motivo del retiro</label>
                    <textarea placeholder="Explique el motivo" className="p-3 min-h-24 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register(`experienciasLaborales.${i}.motivoRetiro`)} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="font-semibold text-[#179c3c]">Funciones realizadas</label>
                    <textarea placeholder="Enumere funciones y responsabilidades" className="p-3 min-h-24 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register(`experienciasLaborales.${i}.funciones`)} />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-semibold text-[#179c3c]">Observaciones</label>
                    <textarea placeholder="Observaciones adicionales" className="p-3 min-h-24 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register(`experienciasLaborales.${i}.observaciones`)} />
                      </div>
                    </div>
                  </div>
                ))}
                {errors?.experienciasLaborales && (
                  <ErrorMessage>{(errors.experienciasLaborales as any)?.message as string}</ErrorMessage>
                )}
              </div>
            )}
          </div>
        )}

        {/* Paso 7: Información de Seguridad Social */}
        {currentStep === 7 && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-[#179c3c]">Paso 7: Información de Seguridad Social</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* EPS */}
              <div className="rounded-lg border border-[#179c3c]/30 p-4 space-y-3">
                <div className="text-sm font-semibold text-[#179c3c]">Entidad Promotora de Salud (EPS)</div>
                <div className="flex flex-col gap-2">
                  <label className="font-semibold text-[#179c3c]">¿Está afiliado?</label>
                  <select
                    defaultValue=""
                    className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("epsAfiliado", { required: "Seleccione Sí o No" })}
                  >
                    <option value="" disabled hidden>-- Seleccione --</option>
                    <option value="Si">Sí</option>
                    <option value="No">No</option>
                  </select>
                  {errors.epsAfiliado && <ErrorMessage>{errors.epsAfiliado.message as string}</ErrorMessage>}
                </div>

                {watch("epsAfiliado") === "Si" && (
                  <div className="space-y-3">
                    <div className="flex flex-col gap-2">
                      <label className="font-semibold text-[#179c3c]">¿Cuál?</label>
                      <input type="text" placeholder="Nombre de la EPS" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register("epsNombre", { required: "Indique la EPS" })} />
                      {errors.epsNombre && <ErrorMessage>{errors.epsNombre.message as string}</ErrorMessage>}
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="font-semibold text-[#179c3c]">Fecha de afiliación</label>
                      <input type="text" placeholder="Ej: 15/06/2018" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register("epsFechaAfiliacion", { required: "Indique la fecha" })} />
                      {errors.epsFechaAfiliacion && <ErrorMessage>{errors.epsFechaAfiliacion.message as string}</ErrorMessage>}
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="font-semibold text-[#179c3c]">Tipo de afiliado</label>
                      <select
                        defaultValue=""
                        className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                        {...register("epsTipoAfiliado", { required: "Seleccione el tipo" })}
                      >
                        <option value="" disabled hidden>-- Seleccione --</option>
                        <option value="Cotizante">Cotizante</option>
                        <option value="Beneficiario">Beneficiario</option>
                      </select>
                      {errors.epsTipoAfiliado && <ErrorMessage>{errors.epsTipoAfiliado.message as string}</ErrorMessage>}
                    </div>
                  </div>
                )}
              </div>

              {/* Pensiones */}
              <div className="rounded-lg border border-[#179c3c]/30 p-4 space-y-3">
                <div className="text-sm font-semibold text-[#179c3c]">Fondo de pensiones</div>
                <div className="flex flex-col gap-2">
                  <label className="font-semibold text-[#179c3c]">¿Está afiliado?</label>
                  <select
                    defaultValue=""
                    className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("fondoPensionesAfiliado", { required: "Seleccione Sí o No" })}
                  >
                    <option value="" disabled hidden>-- Seleccione --</option>
                    <option value="Si">Sí</option>
                    <option value="No">No</option>
                  </select>
                  {errors.fondoPensionesAfiliado && <ErrorMessage>{errors.fondoPensionesAfiliado.message as string}</ErrorMessage>}
                </div>
                {watch("fondoPensionesAfiliado") === "Si" && (
                  <div className="space-y-3">
                    <div className="flex flex-col gap-2">
                      <label className="font-semibold text-[#179c3c]">¿Cuál?</label>
                      <input type="text" placeholder="Nombre del fondo" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register("fondoPensionesNombre", { required: "Indique el fondo" })} />
                      {errors.fondoPensionesNombre && <ErrorMessage>{errors.fondoPensionesNombre.message as string}</ErrorMessage>}
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="font-semibold text-[#179c3c]">Fecha de afiliación</label>
                      <input type="text" placeholder="Ej: 12/04/2016" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register("fondoPensionesFechaAfiliacion", { required: "Indique la fecha" })} />
                      {errors.fondoPensionesFechaAfiliacion && <ErrorMessage>{errors.fondoPensionesFechaAfiliacion.message as string}</ErrorMessage>}
                    </div>
                  </div>
                )}
              </div>

              {/* Cesantías */}
              <div className="rounded-lg border border-[#179c3c]/30 p-4 space-y-3">
                <div className="text-sm font-semibold text-[#179c3c]">Fondo de cesantías</div>
                <div className="flex flex-col gap-2">
                  <label className="font-semibold text-[#179c3c]">¿Está afiliado?</label>
                  <select
                    defaultValue=""
                    className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white"
                    {...register("fondoCesantiasAfiliado", { required: "Seleccione Sí o No" })}
                  >
                    <option value="" disabled hidden>-- Seleccione --</option>
                    <option value="Si">Sí</option>
                    <option value="No">No</option>
                  </select>
                  {errors.fondoCesantiasAfiliado && <ErrorMessage>{errors.fondoCesantiasAfiliado.message as string}</ErrorMessage>}
                </div>
                {watch("fondoCesantiasAfiliado") === "Si" && (
                  <div className="space-y-3">
                    <div className="flex flex-col gap-2">
                      <label className="font-semibold text-[#179c3c]">¿Cuál?</label>
                      <input type="text" placeholder="Nombre del fondo" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register("fondoCesantiasNombre", { required: "Indique el fondo" })} />
                      {errors.fondoCesantiasNombre && <ErrorMessage>{errors.fondoCesantiasNombre.message as string}</ErrorMessage>}
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="font-semibold text-[#179c3c]">Fecha de afiliación</label>
                      <input type="text" placeholder="Ej: 02/03/2019" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register("fondoCesantiasFechaAfiliacion", { required: "Indique la fecha" })} />
                      {errors.fondoCesantiasFechaAfiliacion && <ErrorMessage>{errors.fondoCesantiasFechaAfiliacion.message as string}</ErrorMessage>}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Paso 8: Referencias personales */}
        {currentStep === 8 && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-[#179c3c]">Paso 8: Referencias personales</h3>

            <div className="rounded-lg border border-[#179c3c]/30 p-4 space-y-4">
              <div className="text-sm font-semibold text-[#179c3c]">Relacione dos nombres de personas distinta a familiares o empleadores</div>
              {[0,1].map((i) => (
                <div key={i} className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="font-semibold text-[#179c3c]">Nombre*</label>
                    <input type="text" placeholder="Nombre completo" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register(`referenciasPersonales.${i}.nombre`, { required: "Ingrese el nombre" })} />
                    {(errors.referenciasPersonales?.[i]?.nombre) && <ErrorMessage>{(errors.referenciasPersonales?.[i]?.nombre as any)?.message as string}</ErrorMessage>}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-semibold text-[#179c3c]">Ocupación*</label>
                    <input type="text" placeholder="Profesión u ocupación" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register(`referenciasPersonales.${i}.ocupacion`, { required: "Ingrese la ocupación" })} />
                    {(errors.referenciasPersonales?.[i]?.ocupacion) && <ErrorMessage>{(errors.referenciasPersonales?.[i]?.ocupacion as any)?.message as string}</ErrorMessage>}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-semibold text-[#179c3c]">Dirección*</label>
                    <input type="text" placeholder="Dirección de residencia o trabajo" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register(`referenciasPersonales.${i}.direccion`, { required: "Ingrese la dirección" })} />
                    {(errors.referenciasPersonales?.[i]?.direccion) && <ErrorMessage>{(errors.referenciasPersonales?.[i]?.direccion as any)?.message as string}</ErrorMessage>}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-semibold text-[#179c3c]">Teléfono*</label>
                    <input type="text" placeholder="Ej: 3001234567" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register(`referenciasPersonales.${i}.telefono`, { required: "Ingrese el teléfono" })} />
                    {(errors.referenciasPersonales?.[i]?.telefono) && <ErrorMessage>{(errors.referenciasPersonales?.[i]?.telefono as any)?.message as string}</ErrorMessage>}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-[#179c3c]/30 p-4 space-y-4">
              <div className="text-sm font-semibold text-[#179c3c]">Nombre de un familiar para contacto en caso de no localizarlo</div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-semibold text-[#179c3c]">Nombre*</label>
                  <input type="text" placeholder="Nombre del familiar" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register("referenciaFamiliar.nombre", { required: "Ingrese el nombre del familiar" })} />
                  {errors.referenciaFamiliar?.nombre && <ErrorMessage>{errors.referenciaFamiliar?.nombre?.message as string}</ErrorMessage>}
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-semibold text-[#179c3c]">Ocupación</label>
                  <input type="text" placeholder="Ocupación del familiar" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register("referenciaFamiliar.ocupacion")} />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-semibold text-[#179c3c]">Dirección</label>
                  <input type="text" placeholder="Dirección del familiar" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register("referenciaFamiliar.direccion")} />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-semibold text-[#179c3c]">Teléfono*</label>
                  <input type="text" placeholder="Ej: 3001234567" className="p-3 border border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white" {...register("referenciaFamiliar.telefono", { required: "Ingrese el teléfono del familiar" })} />
                  {errors.referenciaFamiliar?.telefono && <ErrorMessage>{errors.referenciaFamiliar?.telefono?.message as string}</ErrorMessage>}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Eliminado: no hay más pasos, solo 8 módulos */}

        <div className="flex justify-between pt-2">
          <button
            type="button"
            onClick={handlePrev}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold px-6 py-2 rounded-lg shadow cursor-pointer disabled:opacity-50"
            disabled={currentStep === 1}
          >
            Atrás
          </button>

          {currentStep < steps.length ? (
            <button
              type="button"
              onClick={handleNext}
              className="bg-[#179c3c] hover:bg-green-800 text-white font-bold px-6 py-2 rounded-lg shadow cursor-pointer"
            >
              Siguiente
            </button>
          ) : (
            <button
              type="submit"
              className="bg-[#179c3c] hover:bg-green-800 text-white font-bold uppercase px-8 py-3 rounded-lg shadow-lg transition-colors text-lg tracking-wide cursor-pointer"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? 'Enviando...' : 'Enviar'}
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
