// constants.js — valores que se usan en varios componentes

export const ESTADOS = ['cursando', 'cursadas', 'restantes']

export const ESTADO_LABELS = {
  cursando:  'Cursando',
  cursadas:  'Cursadas',
  restantes: 'Restantes',
}

export const FORM_VACIO = {
  nombre: '', profesor: '', horario: '', aula: '', estado: 'cursando',
  notas: [
    { label: 'Nota 1', valor: '', enPromedio: true },
    { label: 'Nota 2', valor: '', enPromedio: true },
    { label: 'Nota 3', valor: '', enPromedio: true },
  ],
  modoAprobacion: 'promedio', // 'promedio' | 'nota'
  notaAprobacion: 0,           // índice de la nota condición (solo aplica cuando modo === 'nota')
  promedioMin: 6,
  notaMin: 4,
}
