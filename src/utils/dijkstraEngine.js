/**
 * Motor de optimización basado en Dijkstra en grafo dirigido acíclico (DAG) por capas.
 * Calcula el costo real evaluando individualmente la matrícula heterogénea de cada estudiante
 * (cursos en distintos grupos A/B y cursos de otros ciclos).
 */
export function calcularRecomendacionDijkstra({
  fechaTentativa,
  pesoNuevo,
  estudiantesCurso,
  actividades,
  feriados = [],
  diasHabilesVentana = [],
  umbralK = 10
}) {
  // 1. Filtrar días válidos (excluir feriados/suspensiones establecidos por Coordinación UNSA)
  const nodosValidos = diasHabilesVentana.filter(
    (d) => !feriados.includes(d.fecha)
  );

  // 2. Evaluar costo de arista (Origen -> Día_i -> Fin) recorriendo la matrícula individual de cada estudiante
  const resultados = nodosValidos.map((diaObj) => {
    let nSobrecargados = 0;
    let sumaCargasPorcentaje = 0;
    const detalleAfectados = [];

    estudiantesCurso.forEach((estId) => {
      // Buscar SOLO las actividades de los cursos/grupos en los que este estudiante está matriculado ese día
      const actsEstudianteEseDia = actividades.filter(
        (act) =>
          act.fecha === diaObj.fecha &&
          Array.isArray(act.estudiantes) &&
          act.estudiantes.includes(estId)
      );

      const cargaPrevia = actsEstudianteEseDia.reduce(
        (acc, a) => acc + Number(a.peso || 0),
        0
      );

      const cargaTotal = cargaPrevia + Number(pesoNuevo);
      const pctIndividual = Math.min(100, Math.round((cargaTotal / umbralK) * 100));
      sumaCargasPorcentaje += pctIndividual;

      if (cargaTotal > umbralK) {
        nSobrecargados += 1;
        const cursosCruce = actsEstudianteEseDia
          .map((a) => `${a.cursoSigla} (Grp ${a.grupo})`)
          .join(' + ');
        detalleAfectados.push({
          estudiante: estId,
          cargaTotal,
          motivo: cursosCruce || 'Excede umbral diario'
        });
      }
    });

    const totalEst = Math.max(1, estudiantesCurso.length);
    const cargaGrupoResultante = Math.round(sumaCargasPorcentaje / totalEst);
    const penalizacionDistancia = Math.abs(diaObj.offset || 0) * 1.5;

    // Función de costo de arista en Dijkstra:
    // Prioriza minimizar alumnos individuales sobrecargados (peso 15), luego carga promedio y cercanía
    const costoTotal = Number(
      (nSobrecargados * 15 + cargaGrupoResultante * 0.25 + penalizacionDistancia).toFixed(1)
    );

    return {
      ...diaObj,
      nSobrecargados,
      cargaGrupoResultante,
      costoTotal,
      detalleAfectados,
      esTentativa: diaObj.fecha === fechaTentativa
    };
  });

  // 3. Relajación / Ordenamiento de ruta mínima de Dijkstra (menor costo primero)
  return resultados.sort((a, b) => a.costoTotal - b.costoTotal);
}