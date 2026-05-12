// ModalDetalle.jsx — popup con los datos completos de una materia
// Recibe: `materia`, `onEditar`, `onEliminar`, `onCerrar`

import { XCircle, PencilSimple, Trash, User, Clock, Door } from '@phosphor-icons/react'
import { calcularPromedio, estaAprobada } from '../../utils'
import { ESTADO_LABELS } from '../../constants'
import modalStyles from '../Modal/Modal.module.css'
import styles from './ModalDetalle.module.css'

const ESTADO_STYLES = {
  cursando:  { bg: 'var(--cursando-mid)',  light: 'var(--cursando-light)',  dark: 'var(--cursando-dark)'  },
  cursadas:  { bg: 'var(--cursadas-mid)',  light: 'var(--cursadas-light)',  dark: 'var(--cursadas-dark)'  },
  restantes: { bg: 'var(--restantes-mid)', light: 'var(--restantes-light)', dark: 'var(--restantes-dark)' },
}

export default function ModalDetalle({ materia, onEditar, onEliminar, onCerrar }) {
  const promedio    = calcularPromedio(materia.notas)
  const aprobada    = estaAprobada(materia)
  const estilo      = ESTADO_STYLES[materia.estado]
  const promedioMin = materia.promedioMin ?? 6
  const esNotaUnica = materia.modoAprobacion === 'nota'
  const idxCond     = materia.notaAprobacion ?? 0
  const notaMin     = materia.notaMin ?? 4
  const notas       = materia.notas || []

  function handleEliminar() {
    onCerrar()
    onEliminar(materia.id)
  }

  function handleEditar() {
    onCerrar()
    onEditar(materia)
  }

  return (
    <div className={modalStyles['modal-overlay']} onClick={onCerrar}>
      <div className={[modalStyles.modal, styles['detalle-modal']].join(' ')} onClick={e => e.stopPropagation()}>

        {/* Cabecera con color del estado */}
        <div className={styles['detalle-header']} style={{ background: estilo.bg }}>
          <div className={styles['detalle-header-top']}>
            <span className={styles['detalle-estado-badge']} style={{ background: 'rgba(255,255,255,0.2)' }}>
              {ESTADO_LABELS[materia.estado]}
            </span>
            <button className={modalStyles['modal-close']} onClick={onCerrar}>
              <XCircle size={20} weight="fill" />
            </button>
          </div>
          <h2 className={styles['detalle-titulo']}>{materia.nombre}</h2>
        </div>

        {/* Cuerpo con info y notas */}
        <div className={styles['detalle-body']}>

          <div className={styles['detalle-info-grid']}>
            <div className={styles['detalle-info-item']}>
              <User size={20} weight="fill" style={{ color: estilo.bg }} />
              <span className={styles['detalle-info-label']}>Profesor/a</span>
              <span className={styles['detalle-info-valor']}>{materia.profesor || '—'}</span>
            </div>
            <div className={styles['detalle-info-item']}>
              <Clock size={20} weight="fill" style={{ color: estilo.bg }} />
              <span className={styles['detalle-info-label']}>Horario</span>
              <span className={styles['detalle-info-valor']}>{materia.horario || '—'}</span>
            </div>
            <div className={styles['detalle-info-item']}>
              <Door size={20} weight="fill" style={{ color: estilo.bg }} />
              <span className={styles['detalle-info-label']}>Aula</span>
              <span className={styles['detalle-info-valor']}>{materia.aula || '—'}</span>
            </div>
          </div>

          <div className={styles['detalle-notas-section']} style={{ background: estilo.light }}>
            <p className={styles['detalle-notas-titulo']} style={{ color: estilo.bg }}>Notas</p>
            <div className={styles['detalle-notas-grid']}>
              {notas.map((n, i) => {
                const tieneValor = String(n.valor ?? '').trim() !== ''
                const esCondicion = esNotaUnica && i === idxCond
                let valorColor = estilo.dark
                if (tieneValor && esCondicion)
                  valorColor = Number(n.valor) >= notaMin ? '#166534' : '#991b1b'
                return (
                  <div key={i} className={styles['detalle-nota-item']}>
                    <span className={styles['detalle-nota-label']} style={{ opacity: n.enPromedio ? 1 : 0.65 }}>
                      {n.label}
                      {!n.enPromedio && <span style={{ fontSize: '0.65rem', marginLeft: '0.25rem', fontStyle: 'italic' }}>no cuenta</span>}
                    </span>
                    <span className={styles['detalle-nota-valor']} style={{ color: valorColor }}>
                      {n.valor || '—'}
                    </span>
                  </div>
                )
              })}

              {/* Fila de resultado final */}
              {esNotaUnica ? (
                <div className={[styles['detalle-nota-item'], styles['detalle-nota-promedio']].join(' ')}>
                  <span className={styles['detalle-nota-label']}>
                    {notas[idxCond]?.label ?? 'Condición'} <span style={{ fontSize: '0.65rem', opacity: 0.7 }}>mín. {notaMin}</span>
                  </span>
                  <span className={styles['detalle-nota-valor']} style={{
                    color: aprobada === null ? estilo.dark : aprobada ? '#166534' : '#991b1b'
                  }}>
                    {aprobada === null ? '—' : aprobada ? 'Aprobada' : 'Desaprobada'}
                  </span>
                </div>
              ) : (
                <div className={[styles['detalle-nota-item'], styles['detalle-nota-promedio']].join(' ')}>
                  <span className={styles['detalle-nota-label']}>Promedio <span style={{ fontSize: '0.65rem', opacity: 0.7 }}>mín. {promedioMin}</span></span>
                  <span className={styles['detalle-nota-valor']} style={{
                    color: promedio
                      ? (Number(promedio) >= promedioMin ? '#166534' : '#991b1b')
                      : estilo.dark
                  }}>
                    {promedio ?? '—'}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Botones de acción */}
          <div className={styles['detalle-acciones']}>
            <button className={[styles['detalle-btn'], styles['detalle-btn--editar']].join(' ')} onClick={handleEditar}>
              <PencilSimple size={18} weight="fill" />
              Editar materia
            </button>
            <button className={[styles['detalle-btn'], styles['detalle-btn--eliminar']].join(' ')} onClick={handleEliminar}>
              <Trash size={18} weight="fill" />
              Eliminar
            </button>
          </div>

        </div>
      </div>

    </div>
  )
}
