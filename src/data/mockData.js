export const INITIAL_DATA = {
  periodoActivo: '2026-B',
  anioCicloSeleccionado: 'IV',
  rolActual: 'coordinacion',
  usuarioActual: 'William Bornas',
  hoySimulado: '2026-11-04',
  semanaActual: 10,
  modoDesarrollador: false,

  feriados: [
    { fecha: '2026-10-08', motivo: 'Combate de Angamos' },
    { fecha: '2026-11-01', motivo: 'Día de Todos los Santos' },
    { fecha: '2026-12-08', motivo: 'Inmaculada Concepción' }
  ],

  ciclosInfo: [
    { anio: 1, ciclo: 'I', estado: 'Publicado' },
    { anio: 1, ciclo: 'II', estado: 'Publicado' },
    { anio: 2, ciclo: 'III', estado: 'Publicado' },
    { anio: 2, ciclo: 'IV', estado: 'En revisión' },
    { anio: 3, ciclo: 'V', estado: 'Publicado' },
    { anio: 3, ciclo: 'VI', estado: 'En revisión' },
    { anio: 4, ciclo: 'VII', estado: 'Sin cargar' },
    { anio: 4, ciclo: 'VIII', estado: 'Sin cargar' },
    { anio: 5, ciclo: 'IX', estado: 'Sin cargar' },
    { anio: 5, ciclo: 'X', estado: 'Sin cargar' }
  ],

  cursos: [
    // --- PRIMER SEMESTRE (I) ---
    { codigo: '2501101', sigla: 'AL', nombre: 'ÁLGEBRA LINEAL', ciclo: 'I', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Dr. Luis Mendoza', estudiantes: ['E01', 'E02'] }, { grupo: 'B', docente: 'Mg. Rosa Torres', estudiantes: ['E03'] }] },
    { codigo: '2501102', sigla: 'ED1', nombre: 'ESTRUCTURAS DISCRETAS I', ciclo: 'I', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Mg. Carlos Pérez', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2501103', sigla: 'IDS', nombre: 'INTRODUCCIÓN AL DESARROLLO DE SOFTWARE', ciclo: 'I', creditos: 5, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ing. Ana Vargas', estudiantes: ['E01', 'E02'] }, { grupo: 'B', docente: 'Ing. Jorge Quispe', estudiantes: ['E03'] }] },
    { codigo: '2501104', sigla: 'II', nombre: 'INTRODUCCIÓN A LA INGENIERÍA', ciclo: 'I', creditos: 3, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Dr. Roberto Flores', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2501105', sigla: 'RH', nombre: 'RELACIONES HUMANAS EN EMPRESAS DE DESARROLLO DE SOFTWARE Y BASE TECNOLÓGICA', ciclo: 'I', creditos: 2, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Lic. Patricia Ramos', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2501106', sigla: 'MTA', nombre: 'METODOLOGÍA DEL TRABAJO ACADÉMICO', ciclo: 'I', creditos: 2, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Dra. Elena Suárez', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2501107', sigla: 'MB', nombre: 'MATEMÁTICA BÁSICA', ciclo: 'I', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Mg. Pedro Castillo', estudiantes: ['E01', 'E02'] }] },

    // --- SEGUNDO SEMESTRE (II) ---
    { codigo: '2501208', sigla: 'C1V', nombre: 'CÁLCULO EN UNA VARIABLE', ciclo: 'II', creditos: 5, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Dr. Luis Mendoza', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2501209', sigla: 'ED2', nombre: 'ESTRUCTURAS DISCRETAS II', ciclo: 'II', creditos: 3, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Mg. Carlos Pérez', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2501210', sigla: 'IDW', nombre: 'INTRODUCCIÓN AL DESARROLLO WEB', ciclo: 'II', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ing. Ana Vargas', estudiantes: ['E01', 'E02'] }, { grupo: 'B', docente: 'Ing. Luis Paredes', estudiantes: ['E03'] }] },
    { codigo: '2501211', sigla: 'DSOO', nombre: 'DESARROLLO DE SOFTWARE ORIENTADO A OBJETOS', ciclo: 'II', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ing. Jorge Quispe', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2501212', sigla: 'LCRA', nombre: 'LINGÜÍSTICA, COMPRENSIÓN Y REDACCIÓN ACADÉMICA', ciclo: 'II', creditos: 3, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Lic. Patricia Ramos', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2501213', sigla: 'RN', nombre: 'REALIDAD NACIONAL', ciclo: 'II', creditos: 2, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Mg. Mario Gómez', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2501214', sigla: 'TND', nombre: 'TALLER DE NARRATIVA DIGITAL', ciclo: 'II', creditos: 3, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Lic. Sofía Díaz', estudiantes: ['E01', 'E02'] }] },

    // --- TERCER SEMESTRE (III) ---
    { codigo: '2502115', sigla: 'CVV', nombre: 'CÁLCULO EN VARIAS VARIABLES', ciclo: 'III', creditos: 5, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Dr. Luis Mendoza', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2502116', sigla: 'EDA', nombre: 'ESTRUCTURA DE DATOS Y ALGORITMOS', ciclo: 'III', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Mg. Carlos Pérez', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2502117', sigla: 'DAW', nombre: 'DESARROLLO DE APLICACIONES WEB', ciclo: 'III', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ing. Ana Vargas', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2502118', sigla: 'EE', nombre: 'ENFOQUE EMPRESARIAL', ciclo: 'III', creditos: 3, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Lic. Patricia Ramos', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2502119', sigla: 'DE', nombre: 'DESARROLLO EMOCIONAL, GESTIÓN DE CONFLICTOS Y LIDERAZGO', ciclo: 'III', creditos: 2, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ps. Laura Vega', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2502120', sigla: 'ING', nombre: 'INGLÉS', ciclo: 'III', creditos: 2, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Centro de Idiomas UNSA', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2502121', sigla: 'CI', nombre: 'CIUDADANÍA E INTERCULTURALIDAD', ciclo: 'III', creditos: 2, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Mg. Mario Gómez', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2502122', sigla: 'TIOT', nombre: 'TALLER DE INTERNET DE LAS COSAS', ciclo: 'III', creditos: 2, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ing. Jorge Quispe', estudiantes: ['E01', 'E02'] }] },

    // --- CUARTO SEMESTRE (IV - FOCO DE PRUEBAS) ---
    {
      codigo: '2502223',
      sigla: 'EST',
      nombre: 'ESTADÍSTICA MATEMÁTICA, PROBABILIDADES Y MÉTODOS EMPÍRICOS',
      ciclo: 'IV',
      creditos: 4,
      silaboCargado: true,
      asignaciones: [
        { grupo: 'A', docente: 'Dr. Roberto Flores (Curso Ancla)', estudiantes: ['E01', 'E02', 'E03', 'E04', 'E05'] },
        { grupo: 'B', docente: 'Mg. Pedro Castillo', estudiantes: ['E06', 'E07'] }
      ]
    },
    {
      codigo: '2502224',
      sigla: 'AC',
      nombre: 'ARQUITECTURA DE COMPUTADORAS',
      ciclo: 'IV',
      creditos: 3,
      silaboCargado: true,
      asignaciones: [
        { grupo: 'A', docente: 'Ing. Jorge Luis Quispe', estudiantes: ['E01', 'E02', 'E03', 'E05'] },
        { grupo: 'B', docente: 'Ing. Luis Paredes', estudiantes: ['E04', 'E06'] }
      ]
    },
    {
      codigo: '2502225',
      sigla: 'ADA',
      nombre: 'ANÁLISIS Y DISEÑO DE ALGORITMOS',
      ciclo: 'IV',
      creditos: 4,
      silaboCargado: false,
      asignaciones: [
        { grupo: 'A', docente: 'Mg. Carlos Pérez', estudiantes: ['E01', 'E02', 'E04', 'E05'] },
        { grupo: 'B', docente: 'Mg. Carlos Pérez', estudiantes: ['E03', 'E06'] }
      ]
    },
    {
      codigo: '2502226',
      sigla: 'IHC',
      nombre: 'INTERACCIÓN HUMANO COMPUTADOR',
      ciclo: 'IV',
      creditos: 3,
      silaboCargado: true,
      asignaciones: [
        { grupo: 'A', docente: 'William Milton Bornas Rios', estudiantes: ['E01', 'E02', 'E03', 'E04', 'E05'] },
        { grupo: 'B', docente: 'Dra. María Elena Torres', estudiantes: ['E06', 'E07', 'E08'] },
        { grupo: 'C', docente: 'Mg. Carlos Mendoza', estudiantes: ['E09', 'E10'] }
      ]
    },
    {
      codigo: '2502227',
      sigla: 'OyM',
      nombre: 'ORGANIZACIÓN Y MÉTODOS',
      ciclo: 'IV',
      creditos: 3,
      silaboCargado: true,
      asignaciones: [
        { grupo: 'A', docente: 'William Milton Bornas Rios', estudiantes: ['E01', 'E02', 'E03', 'E04'] },
        { grupo: 'B', docente: 'Lic. Patricia Ramos', estudiantes: ['E05', 'E06'] }
      ]
    },
    {
      codigo: '2502228',
      sigla: 'ECA',
      nombre: 'ECOLOGÍA Y CONSERVACIÓN AMBIENTAL',
      ciclo: 'IV',
      creditos: 3,
      silaboCargado: false,
      asignaciones: [
        { grupo: 'A', docente: 'Blgo. César Morales', estudiantes: ['E01', 'E02', 'E03'] }
      ]
    },
    {
      codigo: '2502229',
      sigla: 'PPA',
      nombre: 'POLÍTICAS PÚBLICAS Y ANTICORRUPCIÓN',
      ciclo: 'IV',
      creditos: 2,
      silaboCargado: false,
      asignaciones: [
        { grupo: 'A', docente: 'Abg. Silvia Herrera', estudiantes: ['E01', 'E02', 'E04'] }
      ]
    },

    // --- QUINTO SEMESTRE (V) ---
    { codigo: '2503130', sigla: 'IO', nombre: 'INVESTIGACIÓN DE OPERACIONES', ciclo: 'V', creditos: 3, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Dr. Roberto Flores', estudiantes: ['E01'] }] },
    { codigo: '2503131', sigla: 'RCD', nombre: 'REDES Y COMUNICACIÓN DE DATOS', ciclo: 'V', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ing. Luis Paredes', estudiantes: ['E01'] }] },
    { codigo: '2503132', sigla: 'TAIHC', nombre: 'TÓPICOS AVANZADOS DE LA INTERACCIÓN HUMANO COMPUTADOR', ciclo: 'V', creditos: 3, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'William Milton Bornas Rios', estudiantes: ['E01'] }] },
    { codigo: '2503133', sigla: 'PDIS', nombre: 'PROCESOS DE DESARROLLO E INGENIERÍA DE SOFTWARE', ciclo: 'V', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ing. Ana Vargas', estudiantes: ['E01'] }] },
    { codigo: '2503134', sigla: 'SI', nombre: 'SISTEMAS DE INFORMACIÓN', ciclo: 'V', creditos: 3, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Lic. Patricia Ramos', estudiantes: ['E01'] }] },
    { codigo: '2503135', sigla: 'TICE', nombre: 'TALLER DE INNOVACIÓN, CREATIVIDAD Y EMPRENDIMIENTO', ciclo: 'V', creditos: 2, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Mg. Mario Gómez', estudiantes: ['E01'] }] },
    { codigo: '2503136', sigla: 'MICS', nombre: 'METODOLOGÍA DE LA INVESTIGACIÓN CIENTÍFICA EN SISTEMAS', ciclo: 'V', creditos: 2, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Dra. María Elena Torres', estudiantes: ['E01'] }] },
    { codigo: '2503137', sigla: 'TSL', nombre: 'TALLER DE SIMULACIÓN EN LEGO', ciclo: 'V', creditos: 3, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ing. Jorge Quispe', estudiantes: ['E01'] }] },

    // --- SEXTO SEMESTRE (VI) ---
    { codigo: '2503238', sigla: 'MN', nombre: 'MÉTODOS NUMÉRICOS', ciclo: 'VI', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Dr. Luis Mendoza', estudiantes: ['E01'] }] },
    { codigo: '2503239', sigla: 'SO', nombre: 'SISTEMAS OPERATIVOS', ciclo: 'VI', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ing. Luis Paredes', estudiantes: ['E01'] }] },
    { codigo: '2503240', sigla: 'TO', nombre: 'TECNOLOGÍAS DE OBJETOS', ciclo: 'VI', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ing. Jorge Quispe', estudiantes: ['E01'] }] },
    { codigo: '2503241', sigla: 'IR', nombre: 'INGENIERÍA DE REQUERIMIENTOS', ciclo: 'VI', creditos: 3, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ing. Ana Vargas', estudiantes: ['E01'] }] },
    { codigo: '2503242', sigla: 'BD', nombre: 'BASE DE DATOS', ciclo: 'VI', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Mg. Ana Vargas', estudiantes: ['E01'] }] },
    { codigo: '2503243', sigla: 'TBA', nombre: 'TALLER DE BUSINESS ANALYTICS', ciclo: 'VI', creditos: 3, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Dr. Roberto Flores', estudiantes: ['E01'] }] },
    { codigo: '2503244', sigla: 'RAII', nombre: 'REDACCIÓN DE ARTÍCULOS E INFORMES DE INVESTIGACIÓN', ciclo: 'VI', creditos: 2, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Dra. María Elena Torres', estudiantes: ['E01'] }] },

    // --- SÉPTIMO SEMESTRE (VII) ---
    { codigo: '2504145', sigla: 'FC', nombre: 'FÍSICA COMPUTACIONAL', ciclo: 'VII', creditos: 3, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Por asignar', estudiantes: ['E01'] }] },
    { codigo: '2504146', sigla: 'IA', nombre: 'INTELIGENCIA ARTIFICIAL', ciclo: 'VII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Por asignar', estudiantes: ['E01'] }] },
    { codigo: '2504147', sigla: 'SI2', nombre: 'SEGURIDAD INFORMÁTICA', ciclo: 'VII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Por asignar', estudiantes: ['E01'] }] },
    { codigo: '2504148', sigla: 'SDP', nombre: 'SISTEMAS DISTRIBUIDOS Y PARALELOS', ciclo: 'VII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Por asignar', estudiantes: ['E01'] }] },
    { codigo: '2504149', sigla: 'DAS', nombre: 'DISEÑO Y ARQUITECTURA DE SOFTWARE', ciclo: 'VII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Por asignar', estudiantes: ['E01'] }] },
    { codigo: '2504150', sigla: 'CPS', nombre: 'CALIDAD Y PRUEBAS DE SOFTWARE', ciclo: 'VII', creditos: 3, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Por asignar', estudiantes: ['E01'] }] },
    { codigo: '2504151', sigla: 'TB', nombre: 'TALLER DE BLOCKCHAIN', ciclo: 'VII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Por asignar', estudiantes: ['E01'] }] },

    // --- OCTAVO SEMESTRE (VIII) ---
    { codigo: '2504252', sigla: 'GP', nombre: 'GESTIÓN DE PROYECTOS', ciclo: 'VIII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Por asignar', estudiantes: ['E01'] }] },
    { codigo: '2504253', sigla: 'MCDE', nombre: 'MANTENIMIENTO, CONFIGURACIÓN, DESPLIEGUE Y EVOLUCIÓN DE SOFTWARE', ciclo: 'VIII', creditos: 5, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Por asignar', estudiantes: ['E01'] }] },
    { codigo: '2504254', sigla: 'TI', nombre: 'TECNOLOGÍAS DE INFORMACIÓN', ciclo: 'VIII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Por asignar', estudiantes: ['E01'] }] },
    { codigo: '2504255', sigla: 'IDSA', nombre: 'INTRODUCCIÓN AL DESARROLLO DE SOFTWARE ÁGIL (E)', ciclo: 'VIII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo', estudiantes: ['E01'] }] },
    { codigo: '2504261', sigla: 'ML1', nombre: 'MACHINE LEARNING I (E)', ciclo: 'VIII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo', estudiantes: ['E01'] }] },
    { codigo: '2504263', sigla: 'NOSQL', nombre: 'BASE DE DATOS NOSQL (E)', ciclo: 'VIII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo', estudiantes: ['E01'] }] },

    // --- NOVENO SEMESTRE (IX) ---
    { codigo: '2505164', sigla: 'PI1', nombre: 'PROYECTO INTEGRADOR I', ciclo: 'IX', creditos: 3, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Por asignar', estudiantes: ['E01'] }] },
    { codigo: '2505165', sigla: 'GES', nombre: 'GESTIÓN DE EMPRENDIMIENTO DE SOFTWARE', ciclo: 'IX', creditos: 3, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Por asignar', estudiantes: ['E01'] }] },
    { codigo: '2505166', sigla: 'FTI', nombre: 'FUNDAMENTOS DE TRABAJO DE INVESTIGACIÓN', ciclo: 'IX', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Por asignar', estudiantes: ['E01'] }] },
    { codigo: '2505167', sigla: 'EGD', nombre: 'ÉTICA GENERAL Y DEONTOLOGÍA', ciclo: 'IX', creditos: 2, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Por asignar', estudiantes: ['E01'] }] },
    { codigo: '2505168', sigla: 'FDSN', nombre: 'FUNDAMENTOS DE DESARROLLO DE SOFTWARE EN LA NUBE (E)', ciclo: 'IX', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo', estudiantes: ['E01'] }] },
    { codigo: '2505176', sigla: 'BDCC', nombre: 'BIG DATA Y CLOUD COMPUTING (E)', ciclo: 'IX', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo', estudiantes: ['E01'] }] },

    // --- DÉCIMO SEMESTRE (X) ---
    { codigo: '2505277', sigla: 'PI2', nombre: 'PROYECTO INTEGRADOR II', ciclo: 'X', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Por asignar', estudiantes: ['E01'] }] },
    { codigo: '2505278', sigla: 'PPP', nombre: 'PRÁCTICAS PREPROFESIONALES', ciclo: 'X', creditos: 3, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Por asignar', estudiantes: ['E01'] }] },
    { codigo: '2505279', sigla: 'TI2', nombre: 'TRABAJO DE INVESTIGACIÓN', ciclo: 'X', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Por asignar', estudiantes: ['E01'] }] },
    { codigo: '2505280', sigla: 'AE', nombre: 'ARQUITECTURA EMPRESARIAL', ciclo: 'X', creditos: 2, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Por asignar', estudiantes: ['E01'] }] },
    { codigo: '2505285', sigla: 'DL', nombre: 'DEEP LEARNING (E)', ciclo: 'X', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo', estudiantes: ['E01'] }] },
    { codigo: '2505287', sigla: 'DEVOPS', nombre: 'TALLER DE DEVOPS', ciclo: 'X', creditos: 3, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Por asignar', estudiantes: ['E01'] }] }
  ],

  actividades: [
    { id: 'act-1', cursoSigla: 'IHC', grupo: 'A', ciclo: 'IV', semana: 11, fecha: '2026-11-11', dia: 'Mié 11/11', titulo: 'Examen parcial 2', tipo: 'Examen', peso: 5, estudiantes: ['E01', 'E02', 'E03', 'E04', 'E05'] },
    { id: 'act-2', cursoSigla: 'IHC', grupo: 'A', ciclo: 'IV', semana: 11, fecha: '2026-11-11', dia: 'Mié 11/11', titulo: 'Evaluación continua 2', tipo: 'Evaluación continua', peso: 3, estudiantes: ['E01', 'E02', 'E03', 'E04', 'E05'] },
    { id: 'act-3', cursoSigla: 'OyM', grupo: 'A', ciclo: 'IV', semana: 11, fecha: '2026-11-11', dia: 'Mié 11/11', titulo: 'Examen 2', tipo: 'Examen', peso: 5, estudiantes: ['E01', 'E02', 'E03', 'E04'] },
    { id: 'act-4', cursoSigla: 'OyM', grupo: 'A', ciclo: 'IV', semana: 11, fecha: '2026-11-11', dia: 'Mié 11/11', titulo: 'Evaluación continua 2', tipo: 'Evaluación continua', peso: 3, estudiantes: ['E01', 'E02', 'E03', 'E04'] },
    { id: 'act-5', cursoSigla: 'EST', grupo: 'A', ciclo: 'IV', semana: 12, fecha: '2026-11-16', dia: 'Lun 16/11', titulo: 'Práctica 3', tipo: 'Práctica', peso: 2, estudiantes: ['E01', 'E02', 'E03', 'E05'] },
    { id: 'act-6', cursoSigla: 'OyM', grupo: 'A', ciclo: 'IV', semana: 12, fecha: '2026-11-18', dia: 'Mié 18/11', titulo: 'Caso BPM: modelado AS-IS', tipo: 'Trabajo', peso: 3, estudiantes: ['E01', 'E02', 'E03'] },
    { id: 'act-7', cursoSigla: 'AC', grupo: 'A', ciclo: 'IV', semana: 12, fecha: '2026-11-19', dia: 'Jue 19/11', titulo: 'Informe de laboratorio', tipo: 'Trabajo', peso: 3, estudiantes: ['E01', 'E02', 'E05'] },
    { id: 'act-8', cursoSigla: 'EST', grupo: 'A', ciclo: 'IV', semana: 13, fecha: '2026-11-26', dia: 'Jue 26/11', titulo: 'Examen 3', tipo: 'Examen', peso: 5, estudiantes: ['E01', 'E02', 'E03', 'E04', 'E05'] },
    { id: 'act-9', cursoSigla: 'EST', grupo: 'A', ciclo: 'IV', semana: 13, fecha: '2026-11-26', dia: 'Jue 26/11', titulo: 'Evaluación continua 3', tipo: 'Evaluación continua', peso: 3, estudiantes: ['E01', 'E02', 'E03', 'E04', 'E05'] }
  ],

  votosEstudiantes: [
    { id: 'v-1', actividadId: 'act-1', cursoSigla: 'IHC', grupo: 'A', estudiante: 'E01', valoracion: 5, motivo: 'Examen de OyM el mismo día' },
    { id: 'v-2', actividadId: 'act-1', cursoSigla: 'IHC', grupo: 'A', estudiante: 'E02', valoracion: 4, motivo: 'Proyecto de Arquitectura esa semana' },
    { id: 'v-3', actividadId: 'act-1', cursoSigla: 'IHC', grupo: 'A', estudiante: 'E03', valoracion: 4, motivo: 'Dos evaluaciones el mismo día' },
    { id: 'v-4', actividadId: 'act-1', cursoSigla: 'IHC', grupo: 'A', estudiante: 'E04', valoracion: 3, motivo: 'Carga normal' },
    { id: 'v-5', actividadId: 'act-1', cursoSigla: 'IHC', grupo: 'A', estudiante: 'E05', valoracion: 4, motivo: 'Muchos entregables juntos' }
  ],

  reportesDelegado: [
    {
      id: 'rep-1',
      cursoSigla: 'IHC',
      grupo: 'A',
      actividadTitulo: 'Examen parcial 2 (Mié 11/11)',
      promedio: 4.0,
      porcentajeSobrecarga: 80,
      totalVotos: 5,
      fechaSugeridaDelegado: '2026-11-13',
      diaSugeridoLabel: 'Vie 13/11',
      mensajeDelegado: '80% del salón (Grupo A) reporta cruce fuerte con Examen 2 de OyM el miércoles 11/11. Sugerimos pasarlo al viernes 13/11.',
      estado: 'enviado_docente'
    }
  ]
};