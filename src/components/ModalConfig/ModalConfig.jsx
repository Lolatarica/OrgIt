// ModalConfig.jsx — modal de configuración global de la app
// Permite renombrar notas, elegir su rol y cambiar umbrales de aprobación

import { useState } from 'react'
import { XCircle, GearSix } from '@phosphor-icons/react'
import { CONFIG_DEFAULT } from '../../constants'
import modalStyles from '../Modal/Modal.module.css'
import styles from './ModalConfig.module.css'

const TIPO_OPCIONES = [
  { value: 'promedio',  label: 'Promedio',   desc: 'Cuenta en el promedio' },
  { value: 'condicion', label: 'Condición',  desc: 'Debe pasar sola (no suma al promedio)' },
  { value: 'info',      label: 'Informativa', desc: 'Solo se muestra, no afecta aprobación' },
]

function clonarConfig(c) {
  return { ...c, notaLabels: [...c.notaLabels], notaTipo: [...c.notaTipo] }
}

export default function ModalConfig({ config, onGuardar, onCerrar }) {
  const [draft, setDraft] = useState(() => clonarConfig(config))

  const hayCondicion = draft.notaTipo.some(t => t === 'condicion')

  function setLabel(i, val) {
    setDraft(d => {
      const notaLabels = [...d.notaLabels]
      notaLabels[i] = val
      return { ...d, notaLabels }
    })
  }

  function setTipo(i, val) {
    setDraft(d => {
      const notaTipo = [...d.notaTipo]
      notaTipo[i] = val
      return { ...d, notaTipo }
    })
  }

  function handleGuardar(e) {
    e.preventDefault()
    onGuardar(draft)
    onCerrar()
  }

  function handleReset() {
    setDraft(clonarConfig(CONFIG_DEFAULT))
  }

  return (
    <div className={modalStyles['modal-overlay']} onClick={onCerrar}>
      <div className={modalStyles.modal} onClick={e => e.stopPropagation()}>

        {/* Cabecera */}
        <div className={styles.header}>
          <div className={styles['header-title']}>
            <GearSix size={20} weight="fill" />
            <h2>Configuración</h2>
          </div>
          <button className={modalStyles['modal-close']} onClick={onCerrar}>
            <XCircle size={20} weight="fill" />
          </button>
        </div>

        <form onSubmit={handleGuardar} className={styles.form}>

          {/* ── Sección: Notas ── */}
          <section className={styles.section}>
            <p className={styles['section-title']}>Notas</p>
            <p className={styles['section-desc']}>
              Renombrá cada nota y elegí cómo cuenta para aprobar.
            </p>

            <div className={styles['notas-lista']}>
              {[0, 1, 2].map(i => (
                <div key={i} className={styles['nota-row']}>
                  <input
                    className={styles['nota-input']}
                    type="text"
                    value={draft.notaLabels[i]}
                    onChange={e => setLabel(i, e.target.value)}
                    maxLength={20}
                    placeholder={`Nota ${i + 1}`}
                    aria-label={`Nombre de nota ${i + 1}`}
                  />
                  <div className={styles['tipo-group']}>
                    {TIPO_OPCIONES.map(op => (
                      <label
                        key={op.value}
                        className={[
                          styles['tipo-btn'],
                          draft.notaTipo[i] === op.value ? styles['tipo-btn--active'] : ''
                        ].filter(Boolean).join(' ')}
                        title={op.desc}
                      >
                        <input
                          type="radio"
                          name={`tipo-${i}`}
                          value={op.value}
                          checked={draft.notaTipo[i] === op.value}
                          onChange={() => setTipo(i, op.value)}
                        />
                        {op.label}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── Sección: Aprobación ── */}
          <section className={styles.section}>
            <p className={styles['section-title']}>Aprobación</p>

            <div className={styles['aprobacion-grid']}>
              <div className={styles['aprobacion-item']}>
                <label className={styles['aprobacion-label']}>
                  Promedio mínimo para aprobar
                </label>
                <div className={styles['input-row']}>
                  <input
                    type="number"
                    className={styles['num-input']}
                    min="1" max="10" step="0.5"
                    value={draft.promedioMin}
                    onChange={e => setDraft(d => ({ ...d, promedioMin: Number(e.target.value) }))}
                  />
                  <span className={styles['input-suffix']}>/10</span>
                </div>
              </div>

              {hayCondicion && (
                <div className={styles['aprobacion-item']}>
                  <label className={styles['aprobacion-label']}>
                    Mínimo para nota condición
                  </label>
                  <div className={styles['input-row']}>
                    <input
                      type="number"
                      className={styles['num-input']}
                      min="1" max="10" step="0.5"
                      value={draft.condicionMin}
                      onChange={e => setDraft(d => ({ ...d, condicionMin: Number(e.target.value) }))}
                    />
                    <span className={styles['input-suffix']}>/10</span>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* ── Acciones ── */}
          <div className={styles.acciones}>
            <button type="button" className={styles['btn-reset']} onClick={handleReset}>
              Restablecer
            </button>
            <button type="submit" className={styles['btn-guardar']}>
              Guardar
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}
