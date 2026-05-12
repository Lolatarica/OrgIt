import { useEffect, useState } from 'react'
import styles from './SplashScreen.module.css'

export default function SplashScreen({ onFinish }) {
  const [progress, setProgress] = useState(0)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    // Simulate loading: increment progress over ~2.2s
    const steps = 60
    const duration = 2200
    const interval = duration / steps
    let current = 0

    const timer = setInterval(() => {
      current += 1
      // Ease-in-out: faster in the middle, slower at start/end
      const eased = Math.round((1 - Math.cos((current / steps) * Math.PI)) / 2 * 100)
      setProgress(eased)

      if (current >= steps) {
        clearInterval(timer)
        // Start fade out after a short pause
        setTimeout(() => {
          setFadeOut(true)
          setTimeout(onFinish, 400)
        }, 300)
      }
    }, interval)

    return () => clearInterval(timer)
  }, [onFinish])

  return (
    <div className={`${styles.splash} ${fadeOut ? styles.fadeOut : ''}`}>
      <div className={styles.content}>
        <img src="/logo_blanco.png" alt="Org It" className={styles.logo} />

        <div className={styles.progressWrapper}>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${progress}%` }} />
          </div>
          <p className={styles.loadingText}>Cargando plan de estudios.</p>
        </div>
      </div>

      <p className={styles.version}>Versión Beta 1.1</p>
    </div>
  )
}
