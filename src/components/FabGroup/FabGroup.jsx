// FabGroup.jsx — botones flotantes (FAB = Floating Action Button)
// Recibe: `onAgregar` y `onEliminarTodas`

import { Trash, PlusCircle, Moon, Sun } from '@phosphor-icons/react'
import styles from './FabGroup.module.css'

export default function FabGroup({ onAgregar, onEliminarTodas, darkMode, onToggleDarkMode }) {
  return (
    <div className={styles['fab-group']}>
      <button className={[styles.fab, styles['fab--theme']].join(' ')} onClick={onToggleDarkMode} title={darkMode ? 'Modo claro' : 'Modo oscuro'}>
        {darkMode ? <Sun size={22} weight="fill" /> : <Moon size={22} weight="fill" />}
      </button>
      <button className={[styles.fab, styles['fab--danger']].join(' ')} onClick={onEliminarTodas} title="Borrar todas">
        <Trash size={22} weight="fill" />
      </button>
      <button className={[styles.fab, styles['fab--primary']].join(' ')} onClick={onAgregar} title="Agregar materia">
        <PlusCircle size={26} weight="fill" />
      </button>
    </div>
  )
}
