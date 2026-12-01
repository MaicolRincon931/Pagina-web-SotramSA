import type { SolicitudTrabajoForm } from "../views/TrabajoForm";

function val(s: any): string { return (s ?? '').toString(); }

export function buildRespuestasPorEtiqueta(values: SolicitudTrabajoForm): Record<string, string> {
  const respuestas: Record<string, string> = {};

  // Información General (según hoja "Datos")
  respuestas['Fecha actual'] = new Date().toString();
  respuestas['Rol'] = val(values.tipoRol);
  respuestas['Codigo Cargo o Vehiculo'] = val(values.codigoVehiculo);
  respuestas['Primer Apellido'] = val(values.primerApellido);
  respuestas['Segundo Apellido'] = val(values.segundoApellido);
  respuestas['Nombres'] = val(values.nombres || values.nombre);
  respuestas['Dirección'] = val(values.direccion);
  respuestas['Ciudad'] = val(values.ciudad);
  respuestas['Telefono'] = val(values.telefono);
  respuestas['Correo'] = val(values.correo);
  respuestas['Fecha de nacimiento'] = val(values.fechaNacimiento);
  respuestas['Tipo de Identificación'] = val(values.tipoIdentificacion);
  respuestas['Número de identificación'] = val(values.cedula);
  respuestas['Profesió u Oficio'] = val(values.profesion);
  respuestas['Nacionalidad'] = val(values.nacionalidad);
  respuestas['Años de experiencia laboral'] = val(values.aniosExperiencia);
  respuestas['Libreta Militar Nro'] = val(values.libretaMilitar);
  respuestas['Vehiculo'] = val(values.esPropietarioVehiculo);
  respuestas['Categoria Licencia'] = val(values.categoriaLicencia);
  respuestas['Número Licencia'] = val(values.numeroLicencia);

  // Información Personal
  respuestas['Esta trabajando actualmente'] = val(values.trabajaActualmente);
  respuestas['Empresa Actual'] = val(values.empresaActual);
  respuestas['Tipo de Vinculación'] = val(values.tipoVinculacion);
  respuestas['Tipo de Contrato'] = val(values.tipoContrato);
  respuestas['Trabajo antes en esta empresa'] = val(values.trabajoAntesEnEmpresa);
  respuestas['Solicitio trabajo en esta empresa'] = val(values.solicitoTrabajoAntes);
  respuestas['Fecha trabajo anterior en la empresa'] = val(values.fechaTrabajoAntes);
  respuestas['Pariente en la empresa'] = val(values.tieneParienteEnEmpresa);
  respuestas['Nombre del pariente'] = val(values.parienteNombre);
  respuestas['Dependecia del pariente'] = val(values.parienteDependencia);
  respuestas['Como tuvo conocimiento de la vacante'] = val(values.conocimientoVacante);
  respuestas['Ciudad en la que ha vivido la mayor parte de su vida'] = val(values.ciudadVidaMayorVida);
  respuestas['En que ciudades ha trabajado'] = val(values.ciudadesRegionesTrabajado);
  respuestas['Aceptaria trabajar en una ciudad diferente'] = val(values.aceptariaTrabajarOtroSitio);
  respuestas['Tipo de Vivienda'] = val(values.tipoVivienda);
  respuestas['Nombre del arrendador'] = val(values.arrendadorNombre);
  respuestas['Telefono del arrendador'] = val(values.arrendadorTelefono);
  respuestas['Hace cuanto recide en este lugar'] = val(values.tiempoResidencia);
  respuestas['Tiene algun ingreso adicional'] = val(values.tieneIngresoAdicional);
  respuestas['Valor del ingreso mensual'] = val(values.valorIngresoAdicional);
  respuestas['Cuanto suman sus obligaciones mensuales'] = val(values.obligacionesMensuales);
  respuestas['Por que conceptos'] = val((values as any).obligacionesConceptos ?? (values as any).conceptosObligaciones);
  respuestas['Aspiración salarial'] = val(values.aspiracionSalarial);
  respuestas['Cuales son sus aficiones'] = val(values.aficiones);
  respuestas['Practica algun deporte'] = val(values.practicaDeporte);
  respuestas['Cual deporte practica'] = val(values.deporteCual);
  respuestas['Tiene reconocimientos'] = val(values.tieneReconocimientos);
  respuestas['¿Pertenece a asociaciones?'] = val(values.perteneceAsociaciones);
  respuestas['Detalle de asociaciones'] = val(values.asociacionesDetalle);
  respuestas['Objetivo profesional'] = val(values.objetivo);

  // Información Familiar
  respuestas['Numero de personas a su Cargo'] = val(values.numeroDependientesEconomicos);
  respuestas['Nombre del padre'] = val(values.padreNombre);
  respuestas['Profesion del padre'] = val(values.padreProfesion);
  respuestas['Telefono del padre'] = val(values.padreTelefono);
  respuestas['Nombre de la madre'] = val(values.madreNombre);
  respuestas['Profesion de la madre'] = val(values.madreProfesion);
  respuestas['Telefono de la madre'] = val(values.madreTelefono);

  // Pareja / Conyuge
  respuestas['Nombre Esposa(o)'] = val(values.conyugeNombre);
  respuestas['Profesion de la pareja'] = val(values.conyugeProfesion);
  respuestas['Empresa donde trabaja'] = val(values.conyugeEmpresa);
  respuestas['Cargo actual'] = val(values.conyugeCargo);
  respuestas['Dirección pareja'] = val(values.conyugeDireccion);
  respuestas['Telefono pareja'] = val(values.conyugeTelefono);
  respuestas['Ciudad pareja'] = val(values.conyugeCiudad);
  respuestas['Numero de personas que depende economicamente'] = val(values.numeroDependientesEconomicos);
  respuestas['Parentesco'] = val((values as any).parentescoDependientes || '');
  respuestas['Edades'] = val((values as any).edadesDependientes || '');
  // Hermanos 1..3 (si existen)
  const h = values.hermanos || [];
  const h0 = h[0] || {}; const h1 = h[1] || {}; const h2 = h[2] || {};
  respuestas['Nombre hermano #1'] = val(h0.nombre);
  respuestas['Profesion hermano #1'] = val(h0.profesion);
  respuestas['Edad hermano #1'] = val(h0.edad);
  respuestas['Telefono hermano #1'] = val(h0.telefono);
  respuestas['Nombre hermano #2'] = val(h1.nombre);
  respuestas['Profesion hermano #2'] = val(h1.profesion);
  respuestas['Edad hermano #2'] = val(h1.edad);
  respuestas['Telefono hermano #2'] = val(h1.telefono);
  respuestas['Nombre hermano #3'] = val(h2.nombre);
  respuestas['Profesion hermano #3'] = val(h2.profesion);
  respuestas['Edad hermano #3'] = val(h2.edad);
  respuestas['Telefono hermano #3'] = val(h2.telefono);

  // Formación Académica básica primaria
  respuestas['Formación Academica'] = val((values as any).formacionAcademicaTitulo || '');
  respuestas['Primaria año de finalización'] = val(values.basicaPrimariaAniosFinalizada);
  respuestas['Primaria años cursados'] = val(values.basicaPrimariaAniosCursado);
  respuestas['Primaria Titulo obtenido'] = val(values.basicaPrimariaTituloObtenido);
  respuestas['Primaria nombre de la institución'] = val(values.basicaPrimariaInstitucion);
  respuestas['Primaria ciudad'] = val(values.basicaPrimariaCiudad);
  // Educación superior (checkboxes)
  respuestas['Tecnico'] = val(values.superiorTecnico);
  respuestas['Tecnologico'] = val(values.superiorTecnologico);
  respuestas['Profesional'] = val(values.superiorProfesional);
  respuestas['Posgrado'] = val(values.posgradoHasCursos);

  // Educación Superior (detalles)
  respuestas['Educación Superior año de finalización'] = val((values as any).superiorAniosFinalizada);
  respuestas['Educación Superior Años cursados'] = val((values as any).superiorAniosCursados);
  respuestas['Educación Superior titulo obtenido'] = val(values.superiorTituloObtenido);
  respuestas['Educación Superior Nombre de la institución'] = val(values.superiorInstitucion);
  respuestas['Educación Superior Ciudad'] = val(values.superiorCiudad);

  // Posgrados (detalles principales si estuvieran)
  respuestas['Posgrados año de finalización'] = val((values as any).posgradoAnioFinalizacion);
  respuestas['Posgrados Años cursados'] = val((values as any).posgradoAniosCursados);
  respuestas['Posgrados titulo obtenido'] = val((values as any).posgradoTituloObtenido);
  respuestas['Posgrados Nombre de la institución'] = val((values as any).posgradoInstitucionPrincipal || values.posgradoInstitucion);
  respuestas['Posgrado Ciudad'] = val((values as any).posgradoCiudad);

  // Cursos / Diplomados / Seminarios
  respuestas['Ha realizado cursos, diplomados o seminarios'] = val(values.posgradoHasCursos);
  respuestas['Intensidad horaria del curso'] = val(values.posgradoIntensidadHorario);
  respuestas['Nombre del curso'] = val(values.posgradoProgramaNombre);
  respuestas['Institución del curso'] = val(values.posgradoInstitucion);

  // Estudios actuales
  respuestas['Cursa estudios actualmente'] = val(values.posgradoEstudiaActualmente);
  respuestas['Que tipo de estudios'] = val(values.posgradoTipoEstudios);
  respuestas['Duracion'] = val(values.posgradoDuracion);
  respuestas['Año/ semestre que cursa'] = val(values.posgradoAnioSemestreQueCursa);
  respuestas['Nombre de la institución'] = val(values.posgradoInstitucion);
  respuestas['Horario'] = val(values.posgradoHorario);

  // Sistemas / Programas
  respuestas['Sistemas'] = val(values.conocimientosSistemas);
  respuestas['Programa #1'] = val(values.programasManeja1);
  respuestas['Programa #1 Nivel'] = val(values.programasManeja1Nivel);
  respuestas['Programa #2'] = val(values.programasManeja2);
  respuestas['Programa #2 Nivel'] = val(values.programasManeja2Nivel);
  respuestas['Programa #3'] = val(values.programasManeja3);
  respuestas['Programa #3 Nivel'] = val(values.programasManeja3Nivel);
  respuestas['Programa #4'] = val(values.programasManeja4);
  respuestas['Programa #4 Nivel'] = val(values.programasManeja4Nivel);

  // Idiomas
  respuestas['Idiomas'] = val(values.conoceIdiomas);
  const idi = Array.isArray(values.idiomas) ? values.idiomas : [];
  const i0 = idi[0] || { idioma: '', lectura: '', escritura: '', hablado: '' };
  const i1 = idi[1] || { idioma: '', lectura: '', escritura: '', hablado: '' };
  respuestas['Idiomas #1'] = val(i0.idioma);
  respuestas['idioma #1 escritura'] = val(i0.escritura);
  respuestas['idioma #1 lectura'] = val(i0.lectura);
  respuestas['idioma #1 hablado'] = val(i0.hablado);
  respuestas['Idiomas #2'] = val(i1.idioma);
  respuestas['idioma #2 escritura'] = val(i1.escritura);
  respuestas['idioma #2 lectura'] = val(i1.lectura);
  respuestas['idioma #2 hablado'] = val(i1.hablado);

  // Trayectoria por empresas
  respuestas['Trayectoria por empresas'] = 'Trayectoria por empresas';
  const trayEmpSel = Array.isArray(values.trayectoriasEmpresasSeleccionadas) ? values.trayectoriasEmpresasSeleccionadas.filter((x: string) => x && x.toLowerCase() !== 'otras') : [];
  respuestas['Mencione las empresas de transporte con\n las que ha estado vinculado'] = trayEmpSel.join(', ');
  respuestas['otras empresas transporte vinculado'] = val(values.trayectoriasEmpresasOtra);
  respuestas['Otras empresas'] = val(values.trayectoriasEmpresasOtra);

  // Experiencia Laboral (hasta 3)
  respuestas['Experiencia Laboral'] = 'Experiencia Laboral';
  const exps = Array.isArray(values.experienciasLaborales) ? values.experienciasLaborales : [];
  const e = (i: number) => exps[i] || {};
  for (let i = 0; i < 3; i++) {
    const idx = i + 1;
    const ei = e(i) as any;
    respuestas[`Nombre de la empresa #${idx}`] = val(ei.empresaNombre);
    respuestas[`Jefe inmediato #${idx}`] = val(ei.jefeInmediato);
    respuestas[`Direccion empresa #${idx}`] = val(ei.direccion);
    respuestas[`Ciudad empresa #${idx}`] = val(ei.ciudad);
    respuestas[`Sueldo Inicial #${idx}`] = val(ei.sueldoInicial);
    respuestas[`Sueldo final #${idx}`] = val(ei.sueldoFinal);
    respuestas[`Cargo desempeñado #${idx}`] = val(ei.cargo);
    respuestas[`Telefonos empresa #${idx}`] = val(ei.telefonos);
    respuestas[`Fecha ingreso #${idx}`] = val(ei.fechaIngreso);
    respuestas[`Fecha de retiro #${idx}`] = val(ei.fechaRetiro);
    respuestas[`horario de trabajo #${idx}`] = val(ei.horarioTrabajo);
    respuestas[`Tipo de Contrato #${idx}`] = val(ei.tipoContrato);
    respuestas[`Total tiempo servido #${idx}`] = val(ei.totalTiempoServicio);
    respuestas[`Logros obtenidos #${idx}`] = val(ei.logros);
    respuestas[`Motivo del retiro #${idx}`] = val(ei.motivoRetiro);
    respuestas[`Funciones realizadas #${idx}`] = val(ei.funciones);
    respuestas[`Observaciones #${idx}`] = val(ei.observaciones);
  }

  // Seguridad Social: usar etiquetas exactas de la hoja
  const epsVal = val(values.epsAfiliado);
  const epsAf = epsVal.toLowerCase();
  if (epsAf === 'no') {
    respuestas['Entidad promotora de salud'] = 'No';
    respuestas['Cual entidad'] = '';
    respuestas['Fecha de afiliacion eps'] = '';
    respuestas['Cotizante o beneficiario'] = '';
    // compatibilidad previa
    respuestas['EPS afiliado'] = 'No';
    respuestas['EPS nombre'] = '';
    respuestas['EPS fecha de afiliación'] = '';
    respuestas['EPS tipo de afiliado'] = '';
  } else {
    respuestas['Entidad promotora de salud'] = epsVal;
    respuestas['Cual entidad'] = val(values.epsNombre);
    respuestas['Fecha de afiliacion eps'] = val(values.epsFechaAfiliacion);
    respuestas['Cotizante o beneficiario'] = val(values.epsTipoAfiliado);
    // compatibilidad previa
    respuestas['EPS afiliado'] = epsVal;
    respuestas['EPS nombre'] = val(values.epsNombre);
    respuestas['EPS fecha de afiliación'] = val(values.epsFechaAfiliacion);
    respuestas['EPS tipo de afiliado'] = val(values.epsTipoAfiliado);
  }

  const pensVal = val(values.fondoPensionesAfiliado);
  const pensAf = pensVal.toLowerCase();
  if (pensAf === 'no') {
    respuestas['Fondo de pensiones'] = 'No';
    respuestas['Cual fondo de pensiones'] = '';
    respuestas['Fecha de afilicion a pensiones'] = '';
    // compatibilidad previa
    respuestas['Fondo de pensiones afiliado'] = 'No';
    respuestas['Fondo de pensiones nombre'] = '';
    respuestas['Fondo de pensiones fecha de afiliación'] = '';
  } else {
    respuestas['Fondo de pensiones'] = pensVal;
    respuestas['Cual fondo de pensiones'] = val(values.fondoPensionesNombre);
    respuestas['Fecha de afilicion a pensiones'] = val(values.fondoPensionesFechaAfiliacion);
    // compatibilidad previa
    respuestas['Fondo de pensiones afiliado'] = pensVal;
    respuestas['Fondo de pensiones nombre'] = val(values.fondoPensionesNombre);
    respuestas['Fondo de pensiones fecha de afiliación'] = val(values.fondoPensionesFechaAfiliacion);
  }

  const cesVal = val(values.fondoCesantiasAfiliado);
  const cesAf = cesVal.toLowerCase();
  if (cesAf === 'no') {
    respuestas['Fondo de cesantias'] = 'No';
    respuestas['Cual fondo de cesantias'] = '';
    respuestas['Fecha de afiliacion de cesantias'] = '';
    // compatibilidad previa
    respuestas['Fondo de cesantías afiliado'] = 'No';
    respuestas['Fondo de cesantías nombre'] = '';
    respuestas['Fondo de cesantías fecha de afiliación'] = '';
  } else {
    respuestas['Fondo de cesantias'] = cesVal;
    respuestas['Cual fondo de cesantias'] = val(values.fondoCesantiasNombre);
    respuestas['Fecha de afiliacion de cesantias'] = val(values.fondoCesantiasFechaAfiliacion);
    // compatibilidad previa
    respuestas['Fondo de cesantías afiliado'] = cesVal;
    respuestas['Fondo de cesantías nombre'] = val(values.fondoCesantiasNombre);
    respuestas['Fondo de cesantías fecha de afiliación'] = val(values.fondoCesantiasFechaAfiliacion);
  }

  // Referencias personales
  const r0 = values.referenciasPersonales?.[0] || { nombre: '', ocupacion: '', direccion: '', telefono: '' };
  const r1 = values.referenciasPersonales?.[1] || { nombre: '', ocupacion: '', direccion: '', telefono: '' };
  respuestas['Nombre #1'] = val(r0.nombre);
  respuestas['Ocupación #1'] = val(r0.ocupacion);
  respuestas['Direccion #1'] = val(r0.direccion);
  respuestas['Telefono #1'] = val(r0.telefono);
  respuestas['Nombre #2'] = val(r1.nombre);
  respuestas['Ocupación #2'] = val(r1.ocupacion);
  respuestas['Direccion #2'] = val(r1.direccion);
  respuestas['Telefono #2'] = val(r1.telefono);

  if (values.referenciaFamiliar) {
    respuestas['Nombre #3'] = val(values.referenciaFamiliar.nombre);
    respuestas['Ocupación #3'] = val(values.referenciaFamiliar.ocupacion);
    respuestas['Direccion #3'] = val(values.referenciaFamiliar.direccion);
    respuestas['Telefono #3'] = val(values.referenciaFamiliar.telefono);
  }

  return respuestas;
}