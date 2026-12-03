export async function parsearArchivoSilabo(file, cursosLista = []) {
  const nombreArchivo = file.name.toUpperCase();
  let textoPlano = '';

  if (file.name.toLowerCase().endsWith('.txt')) {
    textoPlano = await file.text();
  }

  const contenidoCompleto = `${nombreArchivo}\n${textoPlano.toUpperCase()}`;

  // Buscar coincidencia exacta por código (ej. 2502225) o por nombre de asignatura
  let cursoEncontrado = cursosLista.find(
    (c) =>
      contenidoCompleto.includes(c.codigo) ||
      contenidoCompleto.includes(c.nombre.toUpperCase())
  );

  // Fallback por palabras clave del Ciclo IV
  if (!cursoEncontrado) {
    if (contenidoCompleto.includes('ALGORITMOS') || contenidoCompleto.includes('ADA')) {
      cursoEncontrado = cursosLista.find((c) => c.codigo === '2502225');
    } else if (contenidoCompleto.includes('ECOLOGIA') || contenidoCompleto.includes('ECOLOGÍA')) {
      cursoEncontrado = cursosLista.find((c) => c.codigo === '2502228');
    } else if (contenidoCompleto.includes('POLITICAS') || contenidoCompleto.includes('POLÍTICAS')) {
      cursoEncontrado = cursosLista.find((c) => c.codigo === '2502229');
    } else if (contenidoCompleto.includes('BASE DE DATOS')) {
      cursoEncontrado = cursosLista.find((c) => c.codigo === '2503242');
    } else {
      cursoEncontrado = cursosLista.find((c) => c.codigo === '2502226') || {
        codigo: '2502225',
        sigla: 'ADA',
        ciclo: 'IV',
        creditos: 4
      };
    }
  }

  // Si el .txt tiene líneas con formato "Semana X: Actividad (Peso Y)" o fechas, las extrae
  const actividadesExtraidas = [];
  const lineas = textoPlano.split('\n').map((l) => l.trim()).filter(Boolean);

  lineas.forEach((linea, index) => {
    const matchSemana = linea.match(/semana\s*(\d+)/i);
    if (matchSemana) {
      const sem = parseInt(matchSemana[1], 10);
      const matchPeso = linea.match(/peso\s*([1-5])/i);
      const peso = matchPeso ? parseInt(matchPeso[1], 10) : 4;
      const esExamen = /examen|parcial|final/i.test(linea);

      actividadesExtraidas.push({
        id: `txt-${Date.now()}-${index}`,
        cursoSigla: cursoEncontrado.sigla,
        grupo: 'A',
        ciclo: cursoEncontrado.ciclo,
        semana: sem,
        fecha: sem <= 6 ? '2026-10-07' : sem <= 12 ? '2026-11-17' : '2026-12-09',
        dia: `Sem ${sem}`,
        titulo: linea.replace(/semana\s*\d+[:\-]?\s*/i, '').slice(0, 45) || `Evaluación S${sem}`,
        tipo: esExamen ? 'Examen' : 'Práctica',
        peso,
        estudiantes: ['E01', 'E02', 'E03', 'E04', 'E05']
      });
    }
  });

  // Si el .txt no tenía líneas con "Semana X", crea las 3 evaluaciones estándar del sílabo UNSA
  if (actividadesExtraidas.length === 0) {
    actividadesExtraidas.push(
      {
        id: `sil-${Date.now()}-1`,
        cursoSigla: cursoEncontrado.sigla,
        grupo: 'A',
        ciclo: cursoEncontrado.ciclo,
        semana: 6,
        fecha: '2026-10-07',
        dia: 'Mié 07/10',
        titulo: `Examen Parcial 1 (${cursoEncontrado.sigla})`,
        tipo: 'Examen',
        peso: 5,
        estudiantes: ['E01', 'E02', 'E03', 'E04', 'E05']
      },
      {
        id: `sil-${Date.now()}-2`,
        cursoSigla: cursoEncontrado.sigla,
        grupo: 'A',
        ciclo: cursoEncontrado.ciclo,
        semana: 12,
        fecha: '2026-11-17',
        dia: 'Mar 17/11',
        titulo: `Examen Parcial 2 (${cursoEncontrado.sigla})`,
        tipo: 'Examen',
        peso: 5,
        estudiantes: ['E01', 'E02', 'E03', 'E04', 'E05']
      },
      {
        id: `sil-${Date.now()}-3`,
        cursoSigla: cursoEncontrado.sigla,
        grupo: 'A',
        ciclo: cursoEncontrado.ciclo,
        semana: 16,
        fecha: '2026-12-09',
        dia: 'Mié 09/12',
        titulo: `Examen Final (${cursoEncontrado.sigla})`,
        tipo: 'Examen',
        peso: 5,
        estudiantes: ['E01', 'E02', 'E03', 'E04', 'E05']
      }
    );
  }

  return {
    codigoDetectado: cursoEncontrado.codigo,
    siglaDetectada: cursoEncontrado.sigla,
    nombreDetectado: cursoEncontrado.nombre,
    creditosDetectados: cursoEncontrado.creditos,
    actividadesExtraidas
  };
}