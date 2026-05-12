// ListaMaterias.jsx — muestra la lista de cards o el estado vacío
// Recibe: `materias`, `vista`, `onAgregar`, `onVerDetalle`, props de selección

import { Books } from '@phosphor-icons/react'
import { ESTADO_LABELS } from '../../constants'
import MateriaCard from '../MateriaCard/MateriaCard'
import styles from './ListaMaterias.module.css'

export default function ListaMaterias({
  materias, vista, onAgregar, onVerDetalle,
  modoSeleccion, seleccionadas, onToggleSeleccion, onActivarSeleccion
}) {
  return (
    <main className={styles.main}>
      {/* Título de sección + contador + botón seleccionar */}
      <div className={styles['section-header']}>
        <span className={styles.contador}>
          {materias.length} materia{materias.length !== 1 ? 's' : ''}
        </span>
        {materias.length > 0 && (
          modoSeleccion
            ? <span className={styles['seleccion-info']}>
                {seleccionadas.size} seleccionada{seleccionadas.size !== 1 ? 's' : ''}
              </span>
            : <button className={styles['btn-seleccionar']} onClick={onActivarSeleccion}>
                Seleccionar
              </button>
        )}
      </div>

      {/* Lista de cards o mensaje vacío */}
      <div className={styles['grid-materias']}>
        {materias.length === 0
          ? (
            <div className={styles['empty-state']}>
              <Books className={styles['empty-icon']} size={48} weight="fill" />
              <p>No hay materias en esta sección todavía</p>
              <button className={styles['empty-btn']} onClick={onAgregar}>Agregar una materia</button>
            </div>
          )
          : materias.map(m => (
            <MateriaCard
              key={m.id}
              materia={m}
              onVerDetalle={onVerDetalle}
              modoSeleccion={modoSeleccion}
              seleccionada={seleccionadas.has(m.id)}
              onToggleSeleccion={onToggleSeleccion}
            />
          ))
        }
      </div>
    </main>
  )
}
// - El componente "sabe" cuántas materias hay y muestra el mensaje vacío si es 0.
