// ModalMateria.jsx — modal con el formulario para agregar o editar una materia
// Recibe: `modo` ('agregar'|'editar'), `form`, `onCampo`, `onGuardar`, `onCerrar`

import { XCircle, Plus, Trash } from '@phosphor-icons/react'
import { ESTADOS, ESTADO_LABELS } from '../../constants'
import modalStyles from '../Modal/Modal.module.css'
import styles from './ModalMateria.module.css'

export default function ModalMateria({ modo, form, onCampo, onGuardar, onCerrar }) {

  function addNota() {
    const notas = [...form.notas, { label: `Nota ${form.notas.length + 1}`, valor: '', enPromedio: true }]
    onCampo('notas', notas)
  }

  function removeNota(i) {
    const notas = form.notas.filter((_, idx) => idx !== i)
    onCampo('notas', notas)
    if (form.notaAprobacion >= notas.length) {
      onCampo('notaAprobacion', Math.max(0, notas.length - 1))
    }
  }

  function updateNota(i, campo, val) {
    onCampo('notas', form.notas.map((n, idx) => idx === i ? { ...n, [campo]: val } : n))
  }

  return (
    <div className={modalStyles['modal-overlay']} onClick={onCerrar}>
      <div className={modalStyles.modal} onClick={e => e.stopPropagation()}>

        <div className={[styles['modal-header'], styles[`modal-header--${modo === 'agregar' ? 'primary' : 'warning'}`]].join(' ')}>
          <h2>{modo === 'agregar' ? 'Agregar materia' : 'Modificar materia'}</h2>
          <button className={modalStyles['modal-close']} onClick={onCerrar}>
            <XCircle size={20} weight="fill" />
          </button>
        </div>

        <form onSubmit={onGuardar} className={styles.form}>
          {/* Fila 1: Materia y Profesor */}
          <div className={styles['form-row']}>
            <div className={styles['form-group']}>
              <label>Materia</label>
              <input type="text" placeholder="Ej: Matemática" required
                value={form.nombre} onChange={e => onCampo('nombre', e.target.value)} />
            </div>
            <div className={styles['form-group']}>
              <label>Profesor/a</label>
              <input type="text" placeholder="Ej: García" required
                value={form.profesor} onChange={e => onCampo('profesor', e.target.value)} />
            </div>
          </div>

          {/* Fila 2: Horario y Aula */}
          <div className={styles['form-row']}>
            <div className={styles['form-group']}>
              <label>Horario</label>
              <input type="time" required
                value={form.horario} onChange={e => onCampo('horario', e.target.value)} />
            </div>
            <div className={styles['form-group']}>
              <label>Aula</label>
              <input type="text" placeholder="Ej: 3B" required
                value={form.aula} onChange={e => onCampo('aula', e.target.value)} />
            </div>
          </div>

          {/* ── Notas dinámicas ── */}
          <div className={styles['notas-section']}>
            <div className={styles['notas-header']}>
              <span className={styles['notas-titulo']}>Notas</span>
              <button type="button" className={styles['btn-add-nota']} onClick={addNota}>
                <Plus size={13} weight="bold" /> Agregar nota
              </button>
            </div>

            {form.notas.map((nota, i) => (
              <div key={i} className={styles['nota-row']}>
                <input
                  className={styles['nota-label-input']}
                  type="text"
                  value={nota.label}
                  onChange={e => updateNota(i, 'label', e.target.value)}
                  placeholder={`Nota ${i + 1}`}
                  maxLength={20}
                />
                <input
                  className={styles['nota-valor-input']}
                  type="number"
                  value={nota.valor}
                  onChange={e => updateNota(i, 'valor', e.target.value)}
                  placeholder="—"
                  min="0" max="10" step="0.1"
                />
                <label className={styles['toggle-promedio']}>
                  <input
                    type="checkbox"
                    checked={nota.enPromedio}
                    onChange={e => updateNota(i, 'enPromedio', e.target.checked)}
                  />
                  <span>Suma al promedio</span>
                </label>
                {form.notas.length > 1 && (
                  <button type="button" className={styles['btn-remove-nota']} onClick={() => removeNota(i)}>
                    <Trash size={14} weight="fill" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* ── Condición de aprobación ── */}
          <div className={styles['aprobacion-section']}>
            <span className={styles['notas-titulo']}>Condición de aprobación</span>

            <label className={styles['modo-option']}>
              <input
                type="radio" name="modoAprobacion" value="promedio"
                checked={form.modoAprobacion === 'promedio'}
                onChange={() => onCampo('modoAprobacion', 'promedio')}
              />
              Por promedio
              {form.modoAprobacion === 'promedio' && (
                <span className={styles['modo-min']}>
                  — mínimo
                  <input
                    type="number" min="1" max="10" step="0.5"
                    value={form.promedioMin}
                    onChange={e => onCampo('promedioMin', Number(e.target.value))}
                  />
                  /10
                </span>
              )}
            </label>

            <label className={styles['modo-option']}>
              <input
                type="radio" name="modoAprobacion" value="nota"
                checked={form.modoAprobacion === 'nota'}
                onChange={() => onCampo('modoAprobacion', 'nota')}
              />
              Por nota única
              {form.modoAprobacion === 'nota' && (
                <span className={styles['modo-min']}>
                  —
                  <select
                    className={styles['modo-select']}
                    value={form.notaAprobacion}
                    onChange={e => onCampo('notaAprobacion', Number(e.target.value))}
                  >
                    {form.notas.map((n, i) => (
                      <option key={i} value={i}>{n.label}</option>
                    ))}
                  </select>
                  mínimo
                  <input
                    type="number" min="1" max="10" step="0.5"
                    value={form.notaMin}
                    onChange={e => onCampo('notaMin', Number(e.target.value))}
                  />
                  /10
                </span>
              )}
            </label>
          </div>

          {/* Selector de estado */}
          <div className={styles['form-group']}>
            <label>Estado</label>
            <div className={styles['radio-group']}>
              {ESTADOS.map(e => (
                <label
                  key={e}
                  className={[
                    styles['radio-label'],
                    styles[`radio-label--${e}`],
                    form.estado === e ? styles['radio-label--checked'] : ''
                  ].filter(Boolean).join(' ')}
                >
                  <input type="radio" name="estado" value={e}
                    checked={form.estado === e} onChange={() => onCampo('estado', e)} />
                  {ESTADO_LABELS[e]}
                </label>
              ))}
            </div>
          </div>

          <button type="submit" className={[styles['btn-guardar'], modo === 'editar' ? styles['btn-guardar--editar'] : ''].filter(Boolean).join(' ')}>
            {modo === 'agregar' ? 'Guardar materia' : 'Guardar cambios'}
          </button>
        </form>

      </div>
    </div>
  )
}

