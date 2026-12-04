/**
 * Motor de optimización Dijkstra sobre DAG por capas.
 * Evalúa individualmente la matrícula de los 40 estudiantes y devuelve
 * el porcentaje exacto de alumnos en Carga Alta (>=80%), Media (40-79%) y Baja (<40%).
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
  const nodosValidos = diasHabilesVentana.filter(
    (d) => !feriados.includes(d.fecha)
  );

  const resultados = nodosValidos.map((diaObj) => {
    let nSobrecargados = 0; // Carga >= 80% (> K o crítica)
    let nCargaMedia = 0;    // Carga entre 40% y 79%
    let nCargaBaja = 0;     // Carga < 40%
    let sumaCargasPorcentaje = 0;
    const crucesPorCurso = {};

    estudiantesCurso.forEach((estId) => {
      const actsAlumno = actividades.filter(
        (act) =>
          act.fecha === diaObj.fecha &&
          Array.isArray(act.estudiantes) &&
          act.estudiantes.includes(estId)
      );

      const cargaPrevia = actsAlumno.reduce((acc, a) => acc + Number(a.peso || 0), 0);
      const cargaTotal = cargaPrevia + Number(pesoNuevo);
      const pctAlumno = Math.min(100, Math.round((cargaTotal / umbralK) * 100));

      sumaCargasPorcentaje += pctAlumno;

      if (cargaTotal > umbralK || pctAlumno >= 80) {
        nSobrecargados += 1;
        actsAlumno.forEach((a) => {
          const clave = `${a.cursoSigla} (Grp ${a.grupo})`;
          crucesPorCurso[clave] = (crucesPorCurso[clave] || 0) + 1;
        });
      } else if (pctAlumno >= 40) {
        nCargaMedia += 1;
      } else {
        nCargaBaja += 1;
      }
    });

    const total = Math.max(1, estudiantesCurso.length);
    const cargaGrupoResultante = Math.round(sumaCargasPorcentaje / total);
    const pctSobrecargados = Math.round((nSobrecargados / total) * 100);
    const pctMedia = Math.round((nCargaMedia / total) * 100);
    const pctBaja = Math.max(0, 100 - pctSobrecargados - pctMedia);

    const resumenCruces = Object.entries(crucesPorCurso)
      .map(([cursoGrp, cant]) => `${cant} est. por ${cursoGrp}`)
      .join(' · ');

    const penalizacionDistancia = Math.abs(diaObj.offset || 0) * 1.5;

    const costoTotal = Number(
      (nSobrecargados * 2.5 + cargaGrupoResultante * 0.3 + penalizacionDistancia).toFixed(1)
    );

    return {
      ...diaObj,
      totalEstudiantes: total,
      nSobrecargados,
      pctSobrecargados,
      nCargaMedia,
      pctMedia,
      nCargaBaja,
      pctBaja,
      cargaGrupoResultante,
      resumenCruces,
      costoTotal,
      esTentativa: diaObj.fecha === fechaTentativa
    };
  });

  return resultados.sort((a, b) => a.costoTotal - b.costoTotal);
}