// BarraSeleccion.jsx — barra de acciones que aparece al seleccionar materias
// Recibe: count, vista (actual), onMover, onEliminar, onCancelar

import { Trash } from '@phosphor-icons/react'
import { ESTADOS, ESTADO_LABELS } from '../../constants'
import styles from './BarraSeleccion.module.css'

export default function BarraSeleccion({ count, vista, onMover, onEliminar, onCancelar }) {
  const otrasVistas = ESTADOS.filter(e => e !== vista)

  return (
    <div className={styles.barra}>
      <div className={styles.fila}>
        <span className={styles.count}>
          {count} seleccionada{count !== 1 ? 's' : ''}
        </span>
        <button className={styles['btn-cancelar']} onClick={onCancelar}>
          Cancelar
        </button>
      </div>

      <div className={styles.acciones}>
        <span className={styles.label}>Mover a:</span>
        {otrasVistas.map(e => (
          <button
            key={e}
            className={[styles.btn, styles[`btn--${e}`]].join(' ')}
            onClick={() => onMover(e)}
            disabled={count === 0}
          >
            {ESTADO_LABELS[e]}
          </button>
        ))}
        <button
          className={[styles.btn, styles['btn--danger']].join(' ')}
          onClick={onEliminar}
          disabled={count === 0}
        >
          <Trash size={14} weight="fill" />
          Eliminar
        </button>
      </div>
    </div>
  )
}
