export async function parsearArchivoSilabo(file) {
  const nombre = file.name.toUpperCase();
  let texto = '';

  if (file.name.endsWith('.txt')) {
    texto = await file.text();
  }

  // Detectar curso por nombre de archivo o contenido del .txt
  const contenido = `${nombre} ${texto.toUpperCase()}`;
  let siglaDetectada = 'IHC';
  let codigoDetectado = '1702241';

  if (contenido.includes('BASE DE DATOS') || contenido.includes('BD') || contenido.includes('1702243')) {
    siglaDetectada = 'BD';
    codigoDetectado = '1702243';
  } else if (contenido.includes('ARQUITECTURA') || contenido.includes('AC') || contenido.includes('1702242')) {
    siglaDetectada = 'AC';
    codigoDetectado = '1702242';
  } else if (contenido.includes('ORGANIZACION') || contenido.includes('OYM') || contenido.includes('1702244')) {
    siglaDetectada = 'OyM';
    codigoDetectado = '1702244';
  } else if (contenido.includes('ESTADISTICA') || contenido.includes('EST') || contenido.includes('1702245')) {
    siglaDetectada = 'EST';
    codigoDetectado = '1702245';
  }

  // Simula extracción de las 3 evaluaciones del sílabo UNSA (Semestre 16 semanas)
  const actividadesExtraidas = [
    {
      id: `sil-${Date.now()}-1`,
      cursoSigla: siglaDetectada,
      ciclo: 'IV',
      semana: 5,
      fecha: '2026-09-23',
      dia: 'Miércoles',
      titulo: `Examen Parcial 1 (${siglaDetectada})`,
      tipo: 'Examen',
      peso: 5,
      estudiantes: ['E1', 'E2', 'E3', 'E4', 'E5']
    },
    {
      id: `sil-${Date.now()}-2`,
      cursoSigla: siglaDetectada,
      ciclo: 'IV',
      semana: 10,
      fecha: '2026-10-28',
      dia: 'Miércoles',
      titulo: `Examen Parcial 2 (${siglaDetectada})`,
      tipo: 'Examen',
      peso: 5,
      estudiantes: ['E1', 'E2', 'E3', 'E4', 'E5']
    },
    {
      id: `sil-${Date.now()}-3`,
      cursoSigla: siglaDetectada,
      ciclo: 'IV',
      semana: 16,
      fecha: '2026-12-09',
      dia: 'Miércoles',
      titulo: `Examen Final (${siglaDetectada})`,
      tipo: 'Examen',
      peso: 5,
      estudiantes: ['E1', 'E2', 'E3', 'E4', 'E5']
    }
  ];

  return { codigoDetectado, siglaDetectada, actividadesExtraidas };
}