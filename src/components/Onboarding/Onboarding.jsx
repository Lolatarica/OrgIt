import { useState } from 'react'
import styles from './Onboarding.module.css'

const SLIDES = [
  {
    title: 'Tu carrera, organizada',
    image: '/tutorial_1.png',
    description:
      'Olvidate de no saber con cuanto aprobas o cuantas materias te quedan.\nLlevá el registro de toda tu cursada en el bolsillo.',
  },
  {
    title: 'Visualiza el estado\nde tus materias.',
    image: '/tutorial_2.png',
    description:
      'Filtra rápidamente tus materias para ver que estás cursando ahora,\nqué ya aprobaste y qué te falta rendir.',
  },
  {
    title: 'Maneja tus notas.',
    image: '/tutorial_3.png',
    description:
      'Cargá tus calificaciones y poneles nombre. Podés elegir entre\nel modo de aprobación por promedio o nota única.',
  },
]

function SlideContent({ slide }) {
  return (
    <>
      <h1 className={styles.title} style={{ whiteSpace: 'pre-line' }}>{slide.title}</h1>
      <div className={styles.imageArea}>
        {slide.image && (
          <img src={slide.image} alt="" className={styles.image} draggable={false} />
        )}
      </div>
      <p className={styles.description} style={{ whiteSpace: 'pre-line' }}>{slide.description}</p>
    </>
  )
}

export default function Onboarding({ onFinish }) {
  const [current, setCurrent]       = useState(0)
  const [pendingIdx, setPendingIdx] = useState(null)
  const [transitioning, setTransitioning] = useState(false)
  const [fadingOut, setFadingOut]   = useState(false)

  const isLast = current === SLIDES.length - 1

  function next() {
    if (transitioning || fadingOut) return
    if (isLast) {
      localStorage.setItem('onboardingDone', 'true')
      setFadingOut(true)
      setTimeout(onFinish, 380)
      return
    }
    const idx = current + 1
    setPendingIdx(idx)
    setTransitioning(true)
    setTimeout(() => {
      setCurrent(idx)
      setPendingIdx(null)
      setTransitioning(false)
    }, 340)
  }

  return (
    <div className={`${styles.overlay} ${fadingOut ? styles.overlayOut : ''}`}>
      <div className={styles.track}>
        {/* Slide actual — sale hacia la izquierda */}
        <div key={`cur-${current}`} className={`${styles.slide} ${transitioning ? styles.slideExit : ''}`}>
          <SlideContent slide={SLIDES[current]} />
        </div>
        {/* Slide entrante — entra desde la derecha */}
        {transitioning && pendingIdx !== null && (
          <div key={`next-${pendingIdx}`} className={`${styles.slide} ${styles.slideEnter}`}>
            <SlideContent slide={SLIDES[pendingIdx]} />
          </div>
        )}
      </div>

      <div className={styles.footer}>
        <div className={styles.footerSpacer} />
        <div className={styles.dots}>
          {SLIDES.map((_, i) => (
            <span
              key={i}
              className={`${styles.dot} ${i === (transitioning ? pendingIdx : current) ? styles.dotActive : ''}`}
            />
          ))}
        </div>
        <div className={styles.footerRight}>
          <button className={styles.nextBtn} onClick={next}>
            {isLast ? 'Comenzar' : 'Siguiente'}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
