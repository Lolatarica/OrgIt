import { WarningCircle, Trash } from '@phosphor-icons/react'
import modalStyles from '../Modal/Modal.module.css'
import styles from './ModalConfirm.module.css'

export default function ModalConfirm({ title, message, confirmText = 'Eliminar', onConfirm, onCancel }) {
  return (
    <div className={modalStyles['modal-overlay']} onClick={onCancel}>
      <div className={[modalStyles.modal, styles.confirmModal].join(' ')} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <div className={styles.iconWrap}>
            <WarningCircle size={24} weight="fill" />
          </div>
          <h3 className={styles.title}>{title}</h3>
        </div>

        <p className={styles.message}>{message}</p>

        <div className={styles.actions}>
          <button className={styles.cancelBtn} onClick={onCancel}>Cancelar</button>
          <button className={styles.confirmBtn} onClick={onConfirm}>
            <Trash size={16} weight="fill" />
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}
