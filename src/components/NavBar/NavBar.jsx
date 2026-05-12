// NavBar.jsx — barra de navegación con los 3 botones de sección
// Recibe como props: `vista` (cuál está activa) y `onCambiar` (función para cambiarla)

import { ESTADOS, ESTADO_LABELS } from '../../constants'
import styles from './NavBar.module.css'

export default function NavBar({ vista, onCambiar }) {
  return (
    <header className={[styles.header, styles[`header--${vista}`]].join(' ')}>
      <nav className={styles.nav}>
        {ESTADOS.map(e => (
          <button
            key={e}
            className={[
              styles['nav-btn'],
              styles[`nav-btn--${e}`],
              vista === e ? styles['nav-btn--active'] : ''
            ].filter(Boolean).join(' ')}
            onClick={() => onCambiar(e)}
          >
            {ESTADO_LABELS[e]}
          </button>
        ))}
      </nav>
    </header>
  )
}

// ¿Qué aprendiste?
// - Este componente no tiene estado propio (no usa useState).
// - Solo MUESTRA cosas y avisa hacia arriba cuando el usuario hace click (onCambiar).
// - Ese patrón se llama "componente presentacional" o "dumb component".
