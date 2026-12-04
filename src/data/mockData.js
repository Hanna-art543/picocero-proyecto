export const USUARIOS_SISTEMA = [
  { id: 'u-coord', rol: 'coordinacion', nombre: 'Mg. Percy Oscar Huertas Níquen', correo: 'phuertas@unsa.edu.pe', cargo: 'Director de Escuela - EPIS UNSA', pass: '1234' },
  { id: 'u-doc1', rol: 'docente', nombre: 'Mg. William Milton Bornas Rios', correo: 'wbornas@unsa.edu.pe', cargo: 'Docente (IHC · OyM · AC · EMAT)', cursos: ['IHC', 'OyM', 'AC', 'EMAT'], pass: '1234' },
  { id: 'u-del', rol: 'delegado', nombre: 'Camila Mendoza (Delegada · E01)', correo: 'cmendoza@unsa.edu.pe', cargo: 'Delegada · IHC-A, OyM-A, AC-A, EMAT-A', estudianteId: 'E01', pass: '1234' },
  { id: 'u-est1', rol: 'estudiante', nombre: 'Bruno Huamán (E02 · Perfil IHC/AC Grp A)', correo: 'bhuaman@unsa.edu.pe', cargo: 'Estudiante · IHC-A, OyM-A, AC-A, EMAT-A', estudianteId: 'E02', pass: '1234' },
  { id: 'u-est2', rol: 'estudiante', nombre: 'Lucía Paredes (E13 · Perfil OyM Grp B)', correo: 'lparedes@unsa.edu.pe', cargo: 'Estudiante · IHC-A, OyM-B, AC-A, EMAT-A', estudianteId: 'E13', pass: '1234' },
  { id: 'u-est3', rol: 'estudiante', nombre: 'Diego Quispe (E23 · Perfil AC/EMAT Grp B)', correo: 'dquispe@unsa.edu.pe', cargo: 'Estudiante · IHC-B, OyM-A, AC-B, EMAT-B', estudianteId: 'E23', pass: '1234' },
  { id: 'u-est4', rol: 'estudiante', nombre: 'Valeria Soto (E31 · Perfil EMAT Grp A / AC Grp B)', correo: 'vsoto@unsa.edu.pe', cargo: 'Estudiante · IHC-B, OyM-B, AC-B, EMAT-A', estudianteId: 'E31', pass: '1234' },
  { id: 'u-dev', rol: 'desarrollador', nombre: 'Ing. Modo Desarrollador (Auditoría)', correo: 'dev.epis@unsa.edu.pe', cargo: 'Laboratorio de Pruebas Dijkstra & Grafo DAG', pass: '1234' }
];
// Población de 40 estudiantes con matrículas cruzadas entre Grupo A y Grupo B en los 4 cursos
const TODOS_40 = Array.from({ length: 40 }, (_, i) => `E${String(i + 1).padStart(2, '0')}`);
const PERFIL_1_12 = TODOS_40.slice(0, 12);   // E01..E12: IHC-A, OyM-A, AC-A, EMAT-A
const PERFIL_2_10 = TODOS_40.slice(12, 22);  // E13..E22: IHC-A, OyM-B, AC-A, EMAT-A
const PERFIL_3_8  = TODOS_40.slice(22, 30);  // E23..E30: IHC-B, OyM-A, AC-B, EMAT-B
const PERFIL_4_6  = TODOS_40.slice(30, 36);  // E31..E36: IHC-B, OyM-B, AC-B, EMAT-A
const PERFIL_5_4  = TODOS_40.slice(36, 40);  // E37..E40: IHC-A, OyM-B, AC-A, EMAT-B

export const MATRICULAS_POR_CURSO_GRUPO = {
  'IHC-A': [...PERFIL_1_12, ...PERFIL_2_10, ...PERFIL_5_4], // 26 alumnos
  'IHC-B': [...PERFIL_3_8, ...PERFIL_4_6],                  // 14 alumnos
  'OyM-A': [...PERFIL_1_12, ...PERFIL_3_8],                 // 20 alumnos
  'OyM-B': [...PERFIL_2_10, ...PERFIL_4_6, ...PERFIL_5_4],  // 20 alumnos
  'AC-A':  [...PERFIL_1_12, ...PERFIL_2_10, ...PERFIL_5_4], // 26 alumnos
  'AC-B':  [...PERFIL_3_8, ...PERFIL_4_6],                  // 14 alumnos
  'EMAT-A':[...PERFIL_1_12, ...PERFIL_2_10, ...PERFIL_4_6], // 28 alumnos
  'EMAT-B':[...PERFIL_3_8, ...PERFIL_5_4]                   // 12 alumnos
};

export const INITIAL_DATA = {
  sesionActiva: null,
  tabActiva: 'datos',
  periodoActivo: '2026-B',
  anioCicloSeleccionado: 'IV',
  hoySimulado: '2026-11-04',
  semanaActual: 11,
  modoDesarrollador: false,

  feriados: [
    { id: 'f-1', fecha: '2026-07-11', motivo: 'Día del Docente Universitario', tipo: 'Feriado Institucional UNSA' },
    { id: 'f-2', fecha: '2026-07-21', motivo: 'Día del Trabajador Universitario', tipo: 'Feriado Institucional UNSA' },
    { id: 'f-3', fecha: '2026-08-28', motivo: 'Día de San Agustín', tipo: 'Feriado Institucional UNSA' },
    { id: 'f-4', fecha: '2026-09-23', motivo: 'Día del Estudiante', tipo: 'Feriado Institucional UNSA' },
    { id: 'f-5', fecha: '2026-10-08', motivo: 'Combate de Angamos', tipo: 'Feriado Oficial' },
    { id: 'f-6', fecha: '2026-11-01', motivo: 'Día de Todos los Santos', tipo: 'Feriado Oficial' },
    { id: 'f-7', fecha: '2026-11-11', motivo: 'Día de la UNSA', tipo: 'Feriado Institucional UNSA' },
    { id: 'f-8', fecha: '2026-11-15', motivo: 'Paro Universitario / Huelga', tipo: 'Suspensión' },
    { id: 'f-9', fecha: '2026-12-08', motivo: 'Inmaculada Concepción', tipo: 'Feriado Oficial' }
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
    // --- PRIMER AÑO: PRIMER SEMESTRE (I) ---
    { codigo: '2501101', sigla: 'AL', nombre: 'ÁLGEBRA LINEAL', ciclo: 'I', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Dr. Luis Mendoza', estudiantes: ['E01', 'E02'] }, { grupo: 'B', docente: 'Mg. Rosa Torres', estudiantes: ['E03'] }] },
    { codigo: '2501102', sigla: 'ED1', nombre: 'ESTRUCTURAS DISCRETAS I', ciclo: 'I', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Mg. Carlos Pérez', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2501103', sigla: 'IDS', nombre: 'INTRODUCCIÓN AL DESARROLLO DE SOFTWARE', ciclo: 'I', creditos: 5, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ing. Ana Vargas', estudiantes: ['E01', 'E02'] }, { grupo: 'B', docente: 'Ing. Jorge Quispe', estudiantes: ['E03'] }] },
    { codigo: '2501104', sigla: 'II', nombre: 'INTRODUCCIÓN A LA INGENIERÍA', ciclo: 'I', creditos: 3, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Dr. Roberto Flores', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2501105', sigla: 'RH', nombre: 'RELACIONES HUMANAS EN EMPRESAS DE DESARROLLO DE SOFTWARE Y BASE TECNOLÓGICA', ciclo: 'I', creditos: 2, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Lic. Patricia Ramos', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2501106', sigla: 'MTA', nombre: 'METODOLOGÍA DEL TRABAJO ACADÉMICO', ciclo: 'I', creditos: 2, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Dra. Elena Suárez', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2501107', sigla: 'MB', nombre: 'MATEMÁTICA BÁSICA', ciclo: 'I', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Mg. Pedro Castillo', estudiantes: ['E01', 'E02'] }] },

    // --- PRIMER AÑO: SEGUNDO SEMESTRE (II) ---
    { codigo: '2501208', sigla: 'C1V', nombre: 'CÁLCULO EN UNA VARIABLE', ciclo: 'II', creditos: 5, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Dr. Luis Mendoza', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2501209', sigla: 'ED2', nombre: 'ESTRUCTURAS DISCRETAS II', ciclo: 'II', creditos: 3, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Mg. Carlos Pérez', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2501210', sigla: 'IDW', nombre: 'INTRODUCCIÓN AL DESARROLLO WEB', ciclo: 'II', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ing. Ana Vargas', estudiantes: ['E01', 'E02'] }, { grupo: 'B', docente: 'Ing. Luis Paredes', estudiantes: ['E03'] }] },
    { codigo: '2501211', sigla: 'DSOO', nombre: 'DESARROLLO DE SOFTWARE ORIENTADO A OBJETOS', ciclo: 'II', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ing. Jorge Quispe', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2501212', sigla: 'LCRA', nombre: 'LINGÜÍSTICA, COMPRENSIÓN Y REDACCIÓN ACADÉMICA', ciclo: 'II', creditos: 3, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Lic. Patricia Ramos', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2501213', sigla: 'RN', nombre: 'REALIDAD NACIONAL', ciclo: 'II', creditos: 2, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Mg. Mario Gómez', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2501214', sigla: 'TND', nombre: 'TALLER DE NARRATIVA DIGITAL', ciclo: 'II', creditos: 3, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Lic. Sofía Díaz', estudiantes: ['E01', 'E02'] }] },

    // --- SEGUNDO AÑO: TERCER SEMESTRE (III) ---
    { codigo: '2502115', sigla: 'CVV', nombre: 'CÁLCULO EN VARIAS VARIABLES', ciclo: 'III', creditos: 5, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Dr. Luis Mendoza', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2502116', sigla: 'EDA', nombre: 'ESTRUCTURA DE DATOS Y ALGORITMOS', ciclo: 'III', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Mg. Carlos Pérez', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2502117', sigla: 'DAW', nombre: 'DESARROLLO DE APLICACIONES WEB', ciclo: 'III', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ing. Ana Vargas', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2502118', sigla: 'EE', nombre: 'ENFOQUE EMPRESARIAL', ciclo: 'III', creditos: 3, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Lic. Patricia Ramos', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2502119', sigla: 'DE', nombre: 'DESARROLLO EMOCIONAL, GESTIÓN DE CONFLICTOS Y LIDERAZGO', ciclo: 'III', creditos: 2, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ps. Laura Vega', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2502120', sigla: 'ING', nombre: 'INGLÉS', ciclo: 'III', creditos: 2, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Centro de Idiomas UNSA', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2502121', sigla: 'CI', nombre: 'CIUDADANÍA E INTERCULTURALIDAD', ciclo: 'III', creditos: 2, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Mg. Mario Gómez', estudiantes: ['E01', 'E02'] }] },
    { codigo: '2502122', sigla: 'TIOT', nombre: 'TALLER DE INTERNET DE LAS COSAS', ciclo: 'III', creditos: 2, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ing. Jorge Quispe', estudiantes: ['E01', 'E02'] }] },

    // --- SEGUNDO AÑO: CUARTO SEMESTRE (IV - CON MATRÍCULAS CRUZADAS DE 40 ALUMNOS) ---
    {
      codigo: '2502223',
      sigla: 'EMAT',
      nombre: 'ESTADÍSTICA MATEMÁTICA, PROBABILIDADES Y MÉTODOS EMPÍRICOS',
      ciclo: 'IV',
      creditos: 4,
      silaboCargado: true,
      asignaciones: [
        { grupo: 'A', docente: 'Dra. Antonia Quispe Mamani', estudiantes: MATRICULAS_POR_CURSO_GRUPO['EMAT-A'] },
        { grupo: 'B', docente: 'Dra. Antonia Quispe Mamani', estudiantes: MATRICULAS_POR_CURSO_GRUPO['EMAT-B'] }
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
        { grupo: 'A', docente: 'Ing. Jorge Luis Quispe', estudiantes: MATRICULAS_POR_CURSO_GRUPO['AC-A'] },
        { grupo: 'B', docente: 'Ing. Luis Paredes', estudiantes: MATRICULAS_POR_CURSO_GRUPO['AC-B'] }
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
        { grupo: 'A', docente: 'Mg. Carlos Pérez', estudiantes: PERFIL_1_12 },
        { grupo: 'B', docente: 'Mg. Carlos Pérez', estudiantes: PERFIL_3_8 }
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
        { grupo: 'A', docente: 'Mg. William Milton Bornas Rios', estudiantes: MATRICULAS_POR_CURSO_GRUPO['IHC-A'] },
        { grupo: 'B', docente: 'Mg. Edith Giovanna Cano Mamani', estudiantes: MATRICULAS_POR_CURSO_GRUPO['IHC-B'] },
        { grupo: 'C', docente: 'Mg. Diego Alonso Iquira Becerra', estudiantes: ['E09', 'E10'] }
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
        { grupo: 'A', docente: 'Mg. William Milton Bornas Rios', estudiantes: MATRICULAS_POR_CURSO_GRUPO['OyM-A'] },
        { grupo: 'B', docente: 'Mg. William Milton Bornas Rios', estudiantes: MATRICULAS_POR_CURSO_GRUPO['OyM-B'] }
      ]
    },
    { codigo: '2502228', sigla: 'ECA', nombre: 'ECOLOGÍA Y CONSERVACIÓN AMBIENTAL', ciclo: 'IV', creditos: 3, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Blgo. César Morales', estudiantes: ['E01', 'E02', 'E03'] }] },
    { codigo: '2502229', sigla: 'PPA', nombre: 'POLÍTICAS PÚBLICAS Y ANTICORRUPCIÓN', ciclo: 'IV', creditos: 2, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Abg. Silvia Herrera', estudiantes: ['E01', 'E02', 'E04'] }] },

    // --- TERCER AÑO: QUINTO SEMESTRE (V) ---
    { codigo: '2503130', sigla: 'IO', nombre: 'INVESTIGACIÓN DE OPERACIONES', ciclo: 'V', creditos: 3, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Dr. Roberto Flores', estudiantes: ['E01'] }] },
    { codigo: '2503131', sigla: 'RCD', nombre: 'REDES Y COMUNICACIÓN DE DATOS', ciclo: 'V', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ing. Luis Paredes', estudiantes: ['E01'] }] },
    { codigo: '2503132', sigla: 'TAIHC', nombre: 'TÓPICOS AVANZADOS DE LA INTERACCIÓN HUMANO COMPUTADOR', ciclo: 'V', creditos: 3, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'William Milton Bornas Rios', estudiantes: ['E01'] }] },
    { codigo: '2503133', sigla: 'PDIS', nombre: 'PROCESOS DE DESARROLLO E INGENIERÍA DE SOFTWARE', ciclo: 'V', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ing. Ana Vargas', estudiantes: ['E01'] }] },
    { codigo: '2503134', sigla: 'SI', nombre: 'SISTEMAS DE INFORMACIÓN', ciclo: 'V', creditos: 3, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Lic. Patricia Ramos', estudiantes: ['E01'] }] },
    { codigo: '2503135', sigla: 'TICE', nombre: 'TALLER DE INNOVACIÓN, CREATIVIDAD Y EMPRENDIMIENTO', ciclo: 'V', creditos: 2, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Mg. Mario Gómez', estudiantes: ['E01'] }] },
    { codigo: '2503136', sigla: 'MICS', nombre: 'METODOLOGÍA DE LA INVESTIGACIÓN CIENTÍFICA EN SISTEMAS', ciclo: 'V', creditos: 2, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Dra. María Elena Torres', estudiantes: ['E01'] }] },
    { codigo: '2503137', sigla: 'TSL', nombre: 'TALLER DE SIMULACIÓN EN LEGO', ciclo: 'V', creditos: 3, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ing. Jorge Quispe', estudiantes: ['E01'] }] },

    // --- TERCER AÑO: SEXTO SEMESTRE (VI) ---
    { codigo: '2503238', sigla: 'MN', nombre: 'MÉTODOS NUMÉRICOS', ciclo: 'VI', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Dr. Luis Mendoza', estudiantes: ['E01'] }] },
    { codigo: '2503239', sigla: 'SO', nombre: 'SISTEMAS OPERATIVOS', ciclo: 'VI', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ing. Luis Paredes', estudiantes: ['E01'] }] },
    { codigo: '2503240', sigla: 'TO', nombre: 'TECNOLOGÍAS DE OBJETOS', ciclo: 'VI', creditos: 4, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ing. Jorge Quispe', estudiantes: ['E01'] }] },
    { codigo: '2503241', sigla: 'IR', nombre: 'INGENIERÍA DE REQUERIMIENTOS', ciclo: 'VI', creditos: 3, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Ing. Ana Vargas', estudiantes: ['E01'] }] },
    { codigo: '2503242', sigla: 'BD', nombre: 'BASE DE DATOS', ciclo: 'VI', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Mg. Ana Vargas', estudiantes: ['E01'] }] },
    { codigo: '2503243', sigla: 'TBA', nombre: 'TALLER DE BUSINESS ANALYTICS', ciclo: 'VI', creditos: 3, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Dr. Roberto Flores', estudiantes: ['E01'] }] },
    { codigo: '2503244', sigla: 'RAII', nombre: 'REDACCIÓN DE ARTÍCULOS E INFORMES DE INVESTIGACIÓN', ciclo: 'VI', creditos: 2, silaboCargado: true, asignaciones: [{ grupo: 'A', docente: 'Dra. María Elena Torres', estudiantes: ['E01'] }] },

    // --- CUARTO AÑO: SÉPTIMO SEMESTRE (VII) ---
    { codigo: '2504145', sigla: 'FC', nombre: 'FÍSICA COMPUTACIONAL', ciclo: 'VII', creditos: 3, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Dr. Luis Mendoza', estudiantes: ['E01'] }] },
    { codigo: '2504146', sigla: 'IA', nombre: 'INTELIGENCIA ARTIFICIAL', ciclo: 'VII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Dr. Roberto Flores', estudiantes: ['E01'] }] },
    { codigo: '2504147', sigla: 'SI2', nombre: 'SEGURIDAD INFORMÁTICA', ciclo: 'VII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Ing. Luis Paredes', estudiantes: ['E01'] }] },
    { codigo: '2504148', sigla: 'SDP', nombre: 'SISTEMAS DISTRIBUIDOS Y PARALELOS', ciclo: 'VII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Ing. Jorge Quispe', estudiantes: ['E01'] }] },
    { codigo: '2504149', sigla: 'DAS', nombre: 'DISEÑO Y ARQUITECTURA DE SOFTWARE', ciclo: 'VII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Ing. Ana Vargas', estudiantes: ['E01'] }] },
    { codigo: '2504150', sigla: 'CPS', nombre: 'CALIDAD Y PRUEBAS DE SOFTWARE', ciclo: 'VII', creditos: 3, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Dra. María Elena Torres', estudiantes: ['E01'] }] },
    { codigo: '2504151', sigla: 'TB', nombre: 'TALLER DE BLOCKCHAIN', ciclo: 'VII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Mg. Carlos Mendoza', estudiantes: ['E01'] }] },

    // --- CUARTO AÑO: OCTAVO SEMESTRE (VIII) ---
    { codigo: '2504252', sigla: 'GP', nombre: 'GESTIÓN DE PROYECTOS', ciclo: 'VIII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Lic. Patricia Ramos', estudiantes: ['E01'] }] },
    { codigo: '2504253', sigla: 'MCDE', nombre: 'MANTENIMIENTO, CONFIGURACIÓN, DESPLIEGUE Y EVOLUCIÓN DE SOFTWARE', ciclo: 'VIII', creditos: 5, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Ing. Ana Vargas', estudiantes: ['E01'] }] },
    { codigo: '2504254', sigla: 'TI', nombre: 'TECNOLOGÍAS DE INFORMACIÓN', ciclo: 'VIII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Mg. Mario Gómez', estudiantes: ['E01'] }] },
    { codigo: '2504255', sigla: 'IDSA', nombre: 'INTRODUCCIÓN AL DESARROLLO DE SOFTWARE ÁGIL (E)', ciclo: 'VIII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Ing. Ana Vargas', estudiantes: ['E01'] }] },
    { codigo: '2504256', sigla: 'IDM', nombre: 'INTRODUCCIÓN AL DESARROLLO MÓVIL (E)', ciclo: 'VIII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Ing. Jorge Quispe', estudiantes: ['E01'] }] },
    { codigo: '2504257', sigla: 'IDV', nombre: 'INTRODUCCIÓN AL DESARROLLO DE VIDEOJUEGOS (E)', ciclo: 'VIII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Mg. Carlos Mendoza', estudiantes: ['E01'] }] },
    { codigo: '2504258', sigla: 'IC', nombre: 'INTRODUCCIÓN A LA CIBERSEGURIDAD (E)', ciclo: 'VIII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Ing. Luis Paredes', estudiantes: ['E01'] }] },
    { codigo: '2504259', sigla: 'CA', nombre: 'CRIPTOGRAFÍA Y AUTENTICACIÓN (E)', ciclo: 'VIII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Mg. Carlos Pérez', estudiantes: ['E01'] }] },
    { codigo: '2504260', sigla: 'SSHE', nombre: 'SEGURIDAD DE SOFTWARE Y HACKING ÉTICO (E)', ciclo: 'VIII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Ing. Luis Paredes', estudiantes: ['E01'] }] },
    { codigo: '2504261', sigla: 'ML1', nombre: 'MACHINE LEARNING I (E)', ciclo: 'VIII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Dr. Roberto Flores', estudiantes: ['E01'] }] },
    { codigo: '2504262', sigla: 'VD', nombre: 'VISUALIZACIÓN DE DATOS (E)', ciclo: 'VIII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · William Milton Bornas Rios', estudiantes: ['E01'] }] },
    { codigo: '2504263', sigla: 'NOSQL', nombre: 'BASE DE DATOS NOSQL (E)', ciclo: 'VIII', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Mg. Ana Vargas', estudiantes: ['E01'] }] },

    // --- QUINTO AÑO: NOVENO SEMESTRE (IX) ---
    { codigo: '2505164', sigla: 'PI1', nombre: 'PROYECTO INTEGRADOR I', ciclo: 'IX', creditos: 3, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Dra. Elena López', estudiantes: ['E01'] }] },
    { codigo: '2505165', sigla: 'GES', nombre: 'GESTIÓN DE EMPRENDIMIENTO DE SOFTWARE', ciclo: 'IX', creditos: 3, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Lic. Patricia Ramos', estudiantes: ['E01'] }] },
    { codigo: '2505166', sigla: 'FTI', nombre: 'FUNDAMENTOS DE TRABAJO DE INVESTIGACIÓN', ciclo: 'IX', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Dra. María Elena Torres', estudiantes: ['E01'] }] },
    { codigo: '2505167', sigla: 'EGD', nombre: 'ÉTICA GENERAL Y DEONTOLOGÍA', ciclo: 'IX', creditos: 2, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Mg. Mario Gómez', estudiantes: ['E01'] }] },
    { codigo: '2505168', sigla: 'FDSN', nombre: 'FUNDAMENTOS DE DESARROLLO DE SOFTWARE EN LA NUBE (E)', ciclo: 'IX', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Ing. Jorge Quispe', estudiantes: ['E01'] }] },
    { codigo: '2505169', sigla: 'TADM', nombre: 'TÓPICOS AVANZADOS DE DESARROLLO MÓVIL (E)', ciclo: 'IX', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Ing. Jorge Quispe', estudiantes: ['E01'] }] },
    { codigo: '2505170', sigla: 'TTADSA', nombre: 'TÓPICOS Y TÉCNICAS AVANZADAS DE DESARROLLO DE SOFTWARE ÁGIL (E)', ciclo: 'IX', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Ing. Ana Vargas', estudiantes: ['E01'] }] },
    { codigo: '2505171', sigla: 'TAC', nombre: 'TÓPICOS AVANZADOS EN CIBERSEGURIDAD (E)', ciclo: 'IX', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Ing. Luis Paredes', estudiantes: ['E01'] }] },
    { codigo: '2505172', sigla: 'GSI', nombre: 'GOBIERNO DE LA SEGURIDAD DE INFORMACIÓN (E)', ciclo: 'IX', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Mg. Carlos Pérez', estudiantes: ['E01'] }] },
    { codigo: '2505173', sigla: 'SBIA', nombre: 'SEGURIDAD BASADA EN INTELIGENCIA ARTIFICIAL (E)', ciclo: 'IX', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Dr. Roberto Flores', estudiantes: ['E01'] }] },
    { codigo: '2505174', sigla: 'ML2', nombre: 'MACHINE LEARNING II (E)', ciclo: 'IX', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Dr. Roberto Flores', estudiantes: ['E01'] }] },
    { codigo: '2505175', sigla: 'GD', nombre: 'GESTIÓN DE DATOS (E)', ciclo: 'IX', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Mg. Ana Vargas', estudiantes: ['E01'] }] },
    { codigo: '2505176', sigla: 'BDCC', nombre: 'BIG DATA Y CLOUD COMPUTING (E)', ciclo: 'IX', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Ing. Jorge Quispe', estudiantes: ['E01'] }] },

    // --- QUINTO AÑO: DÉCIMO SEMESTRE (X) ---
    { codigo: '2505277', sigla: 'PI2', nombre: 'PROYECTO INTEGRADOR II', ciclo: 'X', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Dra. Elena López', estudiantes: ['E01'] }] },
    { codigo: '2505278', sigla: 'PPP', nombre: 'PRÁCTICAS PREPROFESIONALES', ciclo: 'X', creditos: 3, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Coordinación EPIS', estudiantes: ['E01'] }] },
    { codigo: '2505279', sigla: 'TI2', nombre: 'TRABAJO DE INVESTIGACIÓN', ciclo: 'X', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Dra. María Elena Torres', estudiantes: ['E01'] }] },
    { codigo: '2505280', sigla: 'AE', nombre: 'ARQUITECTURA EMPRESARIAL', ciclo: 'X', creditos: 2, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Lic. Patricia Ramos', estudiantes: ['E01'] }] },
    { codigo: '2505281', sigla: 'TADV', nombre: 'TÓPICOS AVANZADOS DE DESARROLLO DE VIDEOJUEGOS (E)', ciclo: 'X', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Mg. Carlos Mendoza', estudiantes: ['E01'] }] },
    { codigo: '2505282', sigla: 'DANFS', nombre: 'DESARROLLO DE APLICACIONES EN LA NUBE FULL STACK (E)', ciclo: 'X', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Ing. Ana Vargas', estudiantes: ['E01'] }] },
    { codigo: '2505283', sigla: 'ADF', nombre: 'AUDITORIA DIGITAL FORENSE (E)', ciclo: 'X', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Ing. Luis Paredes', estudiantes: ['E01'] }] },
    { codigo: '2505284', sigla: 'ALSCO', nombre: 'ASPECTOS LEGALES DE SEGURIDAD Y CONTINUIDAD DE LA ORGANIZACIÓN (E)', ciclo: 'X', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Mg. Carlos Pérez', estudiantes: ['E01'] }] },
    { codigo: '2505285', sigla: 'DL', nombre: 'DEEP LEARNING (E)', ciclo: 'X', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Dr. Roberto Flores', estudiantes: ['E01'] }] },
    { codigo: '2505286', sigla: 'MD', nombre: 'MINERÍA DE DATOS (E)', ciclo: 'X', creditos: 4, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Electivo · Mg. Ana Vargas', estudiantes: ['E01'] }] },
    { codigo: '2505287', sigla: 'DEVOPS', nombre: 'TALLER DE DEVOPS', ciclo: 'X', creditos: 3, silaboCargado: false, asignaciones: [{ grupo: 'A', docente: 'Ing. Jorge Quispe', estudiantes: ['E01'] }] }
  ],

  actividades: [
    // Semana 11 (2dos Parciales oficiales)
    { id: 'act-1', cursoSigla: 'IHC', grupo: 'A', ciclo: 'IV', semana: 11, fecha: '2026-11-11', dia: 'Mié 11/11', titulo: 'Segunda Evaluación Parcial IHC', tipo: 'Examen', peso: 5, estudiantes: MATRICULAS_POR_CURSO_GRUPO['IHC-A'] },
    { id: 'act-2', cursoSigla: 'OyM', grupo: 'A', ciclo: 'IV', semana: 11, fecha: '2026-11-11', dia: 'Mié 11/11', titulo: 'Segunda Evaluación Parcial OyM', tipo: 'Examen', peso: 5, estudiantes: MATRICULAS_POR_CURSO_GRUPO['OyM-A'] },
    { id: 'act-3', cursoSigla: 'OyM', grupo: 'B', ciclo: 'IV', semana: 11, fecha: '2026-11-13', dia: 'Vie 13/11', titulo: 'Segunda Evaluación Parcial OyM (Grp B)', tipo: 'Examen', peso: 5, estudiantes: MATRICULAS_POR_CURSO_GRUPO['OyM-B'] },

    // Semana 12 (16/11 al 20/11): Carga distribuida entre los 4 cursos y grupos A/B
    { id: 'act-4', cursoSigla: 'AC', grupo: 'A', ciclo: 'IV', semana: 12, fecha: '2026-11-16', dia: 'Lun 16/11', titulo: 'Taller Interrupciones e Interfases (Grp A)', tipo: 'Práctica', peso: 5, estudiantes: MATRICULAS_POR_CURSO_GRUPO['AC-A'] },
    { id: 'act-5', cursoSigla: 'IHC', grupo: 'B', ciclo: 'IV', semana: 12, fecha: '2026-11-17', dia: 'Mar 17/11', titulo: 'Prototipado de Alta Fidelidad (Grp B)', tipo: 'Práctica', peso: 4, estudiantes: MATRICULAS_POR_CURSO_GRUPO['IHC-B'] },
    { id: 'act-6', cursoSigla: 'OyM', grupo: 'B', ciclo: 'IV', semana: 12, fecha: '2026-11-17', dia: 'Mar 17/11', titulo: 'Taller Modelado BPMN (Grp B)', tipo: 'Práctica', peso: 4, estudiantes: MATRICULAS_POR_CURSO_GRUPO['OyM-B'] },
    { id: 'act-7', cursoSigla: 'IHC', grupo: 'A', ciclo: 'IV', semana: 12, fecha: '2026-11-18', dia: 'Mié 18/11', titulo: 'Evaluación de Usabilidad y UX (Grp A)', tipo: 'Trabajo', peso: 3, estudiantes: MATRICULAS_POR_CURSO_GRUPO['IHC-A'] },
    { id: 'act-8', cursoSigla: 'EMAT', grupo: 'A', ciclo: 'IV', semana: 12, fecha: '2026-11-19', dia: 'Jue 19/11', titulo: 'Práctica Prueba de Hipótesis (Grp A)', tipo: 'Práctica', peso: 5, estudiantes: MATRICULAS_POR_CURSO_GRUPO['EMAT-A'] },
    { id: 'act-9', cursoSigla: 'AC', grupo: 'B', ciclo: 'IV', semana: 12, fecha: '2026-11-19', dia: 'Jue 19/11', titulo: 'Laboratorio Buses e Interfases (Grp B)', tipo: 'Práctica', peso: 4, estudiantes: MATRICULAS_POR_CURSO_GRUPO['AC-B'] },
    { id: 'act-10', cursoSigla: 'OyM', grupo: 'A', ciclo: 'IV', semana: 12, fecha: '2026-11-20', dia: 'Vie 20/11', titulo: 'Caso Módulos ERP SUNAT (Grp A)', tipo: 'Trabajo', peso: 4, estudiantes: MATRICULAS_POR_CURSO_GRUPO['OyM-A'] },
    { id: 'act-11', cursoSigla: 'EMAT', grupo: 'B', ciclo: 'IV', semana: 12, fecha: '2026-11-20', dia: 'Vie 20/11', titulo: 'Taller Pruebas de Hipótesis (Grp B)', tipo: 'Práctica', peso: 4, estudiantes: MATRICULAS_POR_CURSO_GRUPO['EMAT-B'] },

    // Semanas siguientes (3ros Parciales)
    { id: 'act-12', cursoSigla: 'EMAT', grupo: 'A', ciclo: 'IV', semana: 13, fecha: '2026-11-26', dia: 'Jue 26/11', titulo: 'Tercera Evaluación Parcial EMAT', tipo: 'Examen', peso: 5, estudiantes: MATRICULAS_POR_CURSO_GRUPO['EMAT-A'] },
    { id: 'act-13', cursoSigla: 'AC', grupo: 'A', ciclo: 'IV', semana: 16, fecha: '2026-12-15', dia: 'Mar 15/12', titulo: 'Tercera Evaluación Parcial AC', tipo: 'Examen', peso: 5, estudiantes: MATRICULAS_POR_CURSO_GRUPO['AC-A'] },
    { id: 'act-14', cursoSigla: 'IHC', grupo: 'A', ciclo: 'IV', semana: 16, fecha: '2026-12-16', dia: 'Mié 16/12', titulo: 'Tercera Evaluación Parcial IHC', tipo: 'Examen', peso: 5, estudiantes: MATRICULAS_POR_CURSO_GRUPO['IHC-A'] }
  ],

  votosEstudiantes: [
    { id: 'v-1', actividadId: 'enc-1', cursoSigla: 'IHC', grupo: 'A', estudiante: 'E01', valoracion: 5, diaAlternativoLabel: 'Vie 13/11', motivo: 'Choca con Examen 2 de OyM y Día de la UNSA', fechaRespuesta: '04/11/2026' },
    { id: 'v-2', actividadId: 'enc-1', cursoSigla: 'IHC', grupo: 'A', estudiante: 'E02', valoracion: 4, diaAlternativoLabel: 'Vie 13/11', motivo: 'Dos parciales el mismo día', fechaRespuesta: '04/11/2026' },
    { id: 'v-3', actividadId: 'enc-1', cursoSigla: 'IHC', grupo: 'A', estudiante: 'E03', valoracion: 5, diaAlternativoLabel: 'Vie 13/11', motivo: 'Sobrecarga extrema', fechaRespuesta: '04/11/2026' },
    { id: 'v-4', actividadId: 'enc-1', cursoSigla: 'IHC', grupo: 'A', estudiante: 'E04', valoracion: 4, diaAlternativoLabel: 'Jue 12/11', motivo: 'Cruce de evaluaciones', fechaRespuesta: '04/11/2026' },
    { id: 'v-5', actividadId: 'enc-1', cursoSigla: 'IHC', grupo: 'A', estudiante: 'E05', valoracion: 2, diaAlternativoLabel: 'Vie 13/11', motivo: 'Puedo rendirlo', fechaRespuesta: '04/11/2026' }
  ],

  encuestas: [
    {
      id: 'enc-1',
      cursoSigla: 'IHC',
      grupo: 'A',
      actividadId: 'act-1',
      titulo: 'Percepción de carga - Semana 11 (2do Parcial IHC vs OyM)',
      creadoPor: 'delegado',
      apertura: '2026-11-04',
      cierre: '2026-11-10',
      maxDiasAlternativos: 3,
      preguntaPrincipal: '¿Qué tan alta es tu carga académica en estos días, considerando tus pendientes en todos tus cursos? (1 = muy baja, 5 = muy alta)',
      estado: 'Abierta'
    }
  ],
  evaluacionesSemanaPasada: [
    { id: 'sp-1', semana: 9, ciclo: 'IV', estudiante: 'E01', puntaje: 3, comentario: 'Semana manejable' },
    { id: 'sp-2', semana: 9, ciclo: 'IV', estudiante: 'E02', puntaje: 3, comentario: 'Normal' },
    { id: 'sp-3', semana: 10, ciclo: 'IV', estudiante: 'E01', puntaje: 4, comentario: 'Varios laboratorios seguidos' },
    { id: 'sp-4', semana: 10, ciclo: 'IV', estudiante: 'E02', puntaje: 5, comentario: 'Muy cargada antes de parciales' },
    { id: 'sp-5', semana: 10, ciclo: 'IV', estudiante: 'E13', puntaje: 4, comentario: 'Cruce de prácticas' }
  ],

  reportesDelegado: [
    {
      id: 'rep-1',
      cursoSigla: 'IHC',
      grupo: 'A',
      actividadTitulo: 'Segunda Evaluación Parcial IHC (Mié 11/11)',
      promedio: 4.0,
      porcentajeSobrecarga: 80,
      totalVotos: 26,
      fechaSugeridaDelegado: '2026-11-13',
      diaSugeridoLabel: 'Vie 13/11',
      mensajeDelegado: '80% del salón (Grupo A) reporta cruce fuerte con Examen 2 de OyM y feriado Día de la UNSA el miércoles 11/11. Sugerimos pasarlo al viernes 13/11.',
      estado: 'enviado_docente'
    }
  ]
};