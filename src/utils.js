// utils.js — funciones de utilidad reutilizables

// Migra materias de formatos viejos al actual (v3: enPromedio + modoAprobacion)
export function migrarMateria(m) {
  // Ya está en v3
  if (m.notas && 'enPromedio' in (m.notas[0] ?? {})) return m

  // Viene de v2 (notas con campo 'tipo')
  if (m.notas) {
    const idxCondicion = m.notas.findIndex(n => n.tipo === 'condicion')
    return {
      ...m,
      notas: m.notas.map(n => ({
        label: n.label,
        valor: n.valor,
        enPromedio: n.tipo === 'promedio',
      })),
      modoAprobacion: idxCondicion !== -1 ? 'nota' : 'promedio',
      notaAprobacion: idxCondicion !== -1 ? idxCondicion : 0,
      promedioMin: m.promedioMin ?? 6,
      notaMin: m.condicionMin ?? 4,
    }
  }

  // Viene de v1 (nota1/nota2/nota3 como campos sueltos)
  // eslint-disable-next-line no-unused-vars
  const { nota1, nota2, nota3, ...rest } = m
  return {
    ...rest,
    notas: [
      { label: 'Nota 1', valor: nota1 ?? '', enPromedio: true },
      { label: 'Nota 2', valor: nota2 ?? '', enPromedio: true },
      { label: 'Nota 3', valor: nota3 ?? '', enPromedio: true },
    ],
    modoAprobacion: 'promedio',
    notaAprobacion: 0,
    promedioMin: 6,
    notaMin: 4,
  }
}

// Calcula el promedio de las notas marcadas con enPromedio = true
export function calcularPromedio(notas = []) {
  const vals = (notas || [])
    .filter(n => n.enPromedio && String(n.valor ?? '').trim() !== '' && !isNaN(Number(n.valor)))
    .map(n => Number(n.valor))
  if (vals.length === 0) return null
  return (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1)
}

// Devuelve true/false/null (null = sin datos suficientes para determinar)
export function estaAprobada(m) {
  if (m.modoAprobacion === 'nota') {
    const nota = (m.notas || [])[m.notaAprobacion ?? 0]
    if (!nota || String(nota.valor ?? '').trim() === '') return null
    return Number(nota.valor) >= (m.notaMin ?? 4)
  }
  const prom = calcularPromedio(m.notas)
  if (prom === null) return null
  return Number(prom) >= (m.promedioMin ?? 6)
}

// Aplica búsqueda, filtro de resultado y orden a una lista de materias
export function aplicarFiltros(materias, filtro) {
  let resultado = [...materias]

  // 1. Filtro por texto
  if (filtro.busqueda.trim()) {
    const q = filtro.busqueda.toLowerCase()
    resultado = resultado.filter(m =>
      m.nombre.toLowerCase().includes(q) ||
      m.profesor.toLowerCase().includes(q)
    )
  }

  // 2. Filtro por resultado (usa estaAprobada para respetar el modo de cada materia)
  if (filtro.resultado !== 'todas') {
    resultado = resultado.filter(m => {
      const aprobada = estaAprobada(m)
      if (filtro.resultado === 'sin_notas')    return aprobada === null
      if (filtro.resultado === 'aprobadas')    return aprobada === true
      if (filtro.resultado === 'desaprobadas') return aprobada === false
      return true
    })
  }

  // 3. Ordenamiento
  if (filtro.orden === 'az') {
    resultado.sort((a, b) => a.nombre.localeCompare(b.nombre))
  } else if (filtro.orden === 'za') {
    resultado.sort((a, b) => b.nombre.localeCompare(a.nombre))
  } else if (filtro.orden === 'promedio') {
    resultado.sort((a, b) => {
      const pa = Number(calcularPromedio(a.notas)) || 0
      const pb = Number(calcularPromedio(b.notas)) || 0
      return pb - pa
    })
  }

  return resultado
}



