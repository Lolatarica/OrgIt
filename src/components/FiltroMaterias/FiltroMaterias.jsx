// FiltroMaterias.jsx — barra de búsqueda, filtro por resultado y orden
// Recibe el estado del filtro y funciones para actualizarlo

import { MagnifyingGlass, X } from '@phosphor-icons/react'
import styles from './FiltroMaterias.module.css'

const OPCIONES_ORDEN = [
  { value: 'reciente',  label: 'Más reciente' },
  { value: 'az',        label: 'A → Z' },
  { value: 'za',        label: 'Z → A' },
  { value: 'promedio',  label: 'Mayor promedio' },
]

export default function FiltroMaterias({ filtro, onFiltro }) {
  const OPCIONES_RESULTADO = [
    { value: 'todas',         label: 'Todas' },
    { value: 'aprobadas',    label: 'Aprobadas' },
    { value: 'desaprobadas', label: 'Desaprobadas' },
    { value: 'sin_notas',    label: 'Sin notas' },
  ]

  const hayFiltroActivo =
    filtro.busqueda !== '' ||
    filtro.resultado !== 'todas' ||
    filtro.orden !== 'reciente'

  return (
    <div className={styles['filtro-bar']}>
      {/* Buscador de texto */}
      <div className={styles['filtro-search']}>
        <MagnifyingGlass className={styles['filtro-search-icon']} size={16} weight="bold" />
        <input
          type="text"
          placeholder="Buscar materia o profesor..."
          value={filtro.busqueda}
          onChange={e => onFiltro('busqueda', e.target.value)}
        />
        {filtro.busqueda && (
          <button className={styles['filtro-clear-btn']} onClick={() => onFiltro('busqueda', '')}>
            <X size={14} weight="bold" />
          </button>
        )}
      </div>

      {/* Filtro por resultado */}
      <select
        className={styles['filtro-select']}
        value={filtro.resultado}
        onChange={e => onFiltro('resultado', e.target.value)}
      >
        {OPCIONES_RESULTADO.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>

      {/* Ordenamiento */}
      <select
        className={styles['filtro-select']}
        value={filtro.orden}
        onChange={e => onFiltro('orden', e.target.value)}
      >
        {OPCIONES_ORDEN.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>

      {/* Botón para limpiar todos los filtros */}
      {hayFiltroActivo && (
        <button
          className={styles['filtro-reset']}
          onClick={() => onFiltro('reset', null)}
          title="Limpiar filtros"
        >
          Limpiar
        </button>
      )}
    </div>
  )
}
