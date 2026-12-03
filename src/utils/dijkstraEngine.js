export function calcularRecomendacionDijkstra({
  fechaTentativa,
  pesoNuevo,
  estudiantesCurso,
  actividades,
  feriados,
  diasHabilesVentana,
  params = { K: 10, lambda: 5, beta: 1, mu: 20 }
}) {
  const { K, lambda, beta, mu } = params;

  const nodosCandidatos = diasHabilesVentana.filter(
    (d) => !feriados.includes(d.fecha)
  );

  const resultados = nodosCandidatos.map((nodo) => {
    let sumaDelta = 0;
    let nSobrecargados = 0;
    let sumaPorcentajesResultantes = 0;

    estudiantesCurso.forEach((estId) => {
      const actsDia = actividades.filter(
        (a) => a.fecha === nodo.fecha && a.estudiantes.includes(estId)
      );
      const csActual = actsDia.reduce((acc, a) => acc + a.peso, 0);
      const csNuevo = csActual + pesoNuevo;

      sumaDelta += Math.pow(csNuevo, 2) - Math.pow(csActual, 2);
      if (csNuevo > K) nSobrecargados += 1;

      const pct = Math.min(100, (100 * csNuevo) / K);
      sumaPorcentajesResultantes += pct;
    });

    const nEst = estudiantesCurso.length || 1;
    const deltaPromedio = sumaDelta / nEst;
    const cargaGrupoResultante = Math.round(sumaPorcentajesResultantes / nEst);

    const distanciaDias = Math.abs(nodo.offset);
    const adelantoDias = nodo.offset < 0 ? Math.abs(nodo.offset) : 0;

    const costoDistancia = lambda * distanciaDias;
    const costoAdelanto = beta * pesoNuevo * adelantoDias;
    const costoSobrecarga = mu * nSobrecargados;

    const costoTotal = Math.round(
      deltaPromedio + costoDistancia + costoAdelanto + costoSobrecarga
    );

    return {
      ...nodo,
      costoTotal,
      cargaGrupoResultante,
      nSobrecargados,
      esTentativa: nodo.fecha === fechaTentativa
    };
  });

  return resultados.sort((a, b) => a.costoTotal - b.costoTotal);
}