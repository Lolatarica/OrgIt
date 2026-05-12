// MateriaCard.jsx — tarjeta individual de una materia

import { User, Clock, Door, CheckCircle, Circle } from '@phosphor-icons/react'
import { calcularPromedio } from '../../utils'
import styles from './MateriaCard.module.css'

export default function MateriaCard({ materia, onVerDetalle, modoSeleccion, seleccionada, onToggleSeleccion }) {
  const promedio     = calcularPromedio(materia.notas)
  const promedioMin  = materia.promedioMin ?? 6
  const esNotaUnica  = materia.modoAprobacion === 'nota'
  const idxCond      = materia.notaAprobacion ?? 0
  const notaMin      = materia.notaMin ?? 4

  function handleClick() {
    if (modoSeleccion) onToggleSeleccion(materia.id)
    else onVerDetalle(materia)
  }

  return (
    <button
      className={[
        styles.card,
        styles['card--clickable'],
        seleccionada ? styles['card--seleccionada'] : '',
        seleccionada ? styles[`card--seleccionada--${materia.estado}`] : ''
      ].filter(Boolean).join(' ')}
      onClick={handleClick}
    >
      <div className={[styles['card-accent'], styles[`card-accent--${materia.estado}`]].join(' ')} />

      <div className={styles['card-content']}>
        <div className={styles['card-header']}>
          <h2 className={styles['card-title']}>{materia.nombre}</h2>
          {modoSeleccion
            ? <span className={[styles['card-check'], seleccionada ? styles['card-check--on'] : ''].filter(Boolean).join(' ')}>
                {seleccionada ? <CheckCircle size={20} weight="fill" /> : <Circle size={20} weight="regular" />}
              </span>
            : <span className={styles['card-chevron']}>›</span>
          }
        </div>

        <div className={styles['card-info']}>
          <span className={styles['info-item']}><User size={13} weight="fill" /> {materia.profesor}</span>
          <span className={styles['info-item']}><Clock size={13} weight="fill" /> {materia.horario}</span>
          <span className={styles['info-item']}><Door size={13} weight="fill" /> Aula {materia.aula}</span>
        </div>

        {/* Notas */}
        {(materia.notas || []).some(n => String(n.valor ?? '').trim() !== '') && (
          <div className={styles['card-notas']}>
            {(materia.notas || []).map((n, i) => {
              if (String(n.valor ?? '').trim() === '') return null

              // Nota condición (modo nota única)
              if (esNotaUnica && i === idxCond) {
                const ok = Number(n.valor) >= notaMin
                return (
                  <span key={i} className={[styles['nota-badge'], ok ? styles['nota-badge--aprobado'] : styles['nota-badge--reprobado']].join(' ')}>
                    {n.label}: {n.valor}
                  </span>
                )
              }

              // Nota normal
              return (
                <span key={i} className={[
                  styles['nota-badge'],
                  !n.enPromedio ? styles['nota-badge--no-promedio'] : ''
                ].filter(Boolean).join(' ')}>
                  {n.label}: {n.valor}
                </span>
              )
            })}

            {/* Badge de promedio — solo en modo promedio */}
            {!esNotaUnica && promedio && (
              <span className={[
                styles['nota-badge'],
                styles['nota-badge--promedio'],
                Number(promedio) >= promedioMin ? styles['nota-badge--aprobado'] : styles['nota-badge--reprobado']
              ].join(' ')}>
                Promedio: {promedio}
              </span>
            )}
          </div>
        )}
      </div>
    </button>
  )
}

