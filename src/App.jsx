// App.jsx — componente raíz
// Su única responsabilidad: manejar el estado global y coordinar los componentes hijos.
// Todo lo visual está delegado en los componentes de /components/

import { useState, useEffect } from 'react'
import './App.css'

import { ESTADOS, ESTADO_LABELS, FORM_VACIO } from './constants'
import { aplicarFiltros, migrarMateria } from './utils'
import NavBar          from './components/NavBar/NavBar'
import ListaMaterias   from './components/ListaMaterias/ListaMaterias'
import SplashScreen    from './components/SplashScreen/SplashScreen'
import Onboarding      from './components/Onboarding/Onboarding'
import ModalMateria    from './components/ModalMateria/ModalMateria'
import ModalDetalle    from './components/ModalDetalle/ModalDetalle'
import ModalConfirm    from './components/ModalConfirm/ModalConfirm'
import FabGroup        from './components/FabGroup/FabGroup'
import FiltroMaterias  from './components/FiltroMaterias/FiltroMaterias'
import BarraSeleccion  from './components/BarraSeleccion/BarraSeleccion'

const FILTRO_VACIO = { busqueda: '', resultado: 'todas', orden: 'reciente' }

export default function App() {
  // ─── Estado global ───────────────────────────────────────────────
  const [materias, setMaterias] = useState(() => {
    try { return (JSON.parse(localStorage.getItem('materias_v2')) || []).map(migrarMateria) }
    catch { return [] }
  })
  const [vista,  setVista]  = useState('cursando')
  const [modal,  setModal]  = useState(null)
  const [form,   setForm]   = useState(FORM_VACIO)
  const [editId, setEditId] = useState(null)
  const [filtro, setFiltro] = useState(FILTRO_VACIO)
  const [detalle, setDetalle] = useState(null)  // materia seleccionada para ver detalle
  const [modoSeleccion, setModoSeleccion] = useState(false)
  const [seleccionadas, setSeleccionadas] = useState(new Set())
  const [confirmacion, setConfirmacion] = useState(null)
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true')
  const [splashDone, setSplashDone] = useState(false)
  const [onboardingDone, setOnboardingDone] = useState(() => localStorage.getItem('onboardingDone') === 'true')

  function toggleDarkMode() {
    setDarkMode(d => {
      localStorage.setItem('darkMode', String(!d))
      return !d
    })
  }

  // Persistir en localStorage cada vez que cambia la lista
  useEffect(() => {
    localStorage.setItem('materias_v2', JSON.stringify(materias))
  }, [materias])

  // Resetear filtros y selección cuando el usuario cambia de sección
  useEffect(() => {
    setFiltro(FILTRO_VACIO)
    setModoSeleccion(false)
    setSeleccionadas(new Set())
  }, [vista])

  // Actualiza un campo del filtro, o lo resetea todo
  function onFiltro(campo, valor) {
    if (campo === 'reset') return setFiltro(FILTRO_VACIO)
    setFiltro(f => ({ ...f, [campo]: valor }))
  }

  // ─── Handlers ────────────────────────────────────────────────────
  function abrirAgregar() {
    setForm({ ...FORM_VACIO, estado: vista })
    setEditId(null)
    setModal('agregar')
  }

  function abrirEditar(materia) {
    setForm({ ...materia })
    setEditId(materia.id)
    setModal('editar')
  }

  function cerrarModal() {
    setModal(null)
    setForm(FORM_VACIO)
    setEditId(null)
  }

  // onCampo: actualiza un campo específico del formulario
  // Ejemplo: onCampo('nombre', 'Matemática') → form.nombre = 'Matemática'
  function onCampo(campo, valor) {
    setForm(f => ({ ...f, [campo]: valor }))
  }

  function guardar(e) {
    e.preventDefault()
    if (modal === 'agregar') {
      setMaterias(prev => [{ ...form, id: Date.now().toString() }, ...prev])
    } else {
      setMaterias(prev => prev.map(m => m.id === editId ? { ...form, id: editId } : m))
      setVista(form.estado)
    }
    cerrarModal()
  }

  function eliminar(id) {
    setConfirmacion({
      tipo: 'una',
      id,
      title: 'Eliminar materia',
      message: 'Esta accion no se puede deshacer. ¿Querés continuar?',
      confirmText: 'Eliminar materia',
    })
  }
  function verDetalle(materia) { setDetalle(materia) }
  function cerrarDetalle()     { setDetalle(null) }

  function eliminarTodas() {
    setConfirmacion({
      tipo: 'todas',
      vista,
      title: 'Eliminar todas las materias',
      message: `Se eliminarán todas las materias de "${ESTADO_LABELS[vista]}". ¿Querés continuar?`,
      confirmText: 'Eliminar todas',
    })
  }

  function activarSeleccion() { setModoSeleccion(true) }

  function cancelarSeleccion() {
    setModoSeleccion(false)
    setSeleccionadas(new Set())
  }

  function toggleSeleccion(id) {
    setSeleccionadas(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function moverSeleccionadas(nuevoEstado) {
    setMaterias(prev => prev.map(m =>
      seleccionadas.has(m.id) ? { ...m, estado: nuevoEstado } : m
    ))
    cancelarSeleccion()
    setVista(nuevoEstado)
  }

  function eliminarSeleccionadas() {
    const ids = Array.from(seleccionadas)
    setConfirmacion({
      tipo: 'seleccionadas',
      ids,
      title: 'Eliminar seleccionadas',
      message: `¿Eliminar ${ids.length} materia(s) seleccionada(s)?`,
      confirmText: 'Eliminar seleccionadas',
    })
  }

  function ejecutarConfirmacion() {
    if (!confirmacion) return

    if (confirmacion.tipo === 'una') {
      setMaterias(prev => prev.filter(m => m.id !== confirmacion.id))
    }

    if (confirmacion.tipo === 'todas') {
      setMaterias(prev => prev.filter(m => m.estado !== confirmacion.vista))
    }

    if (confirmacion.tipo === 'seleccionadas') {
      const ids = new Set(confirmacion.ids)
      setMaterias(prev => prev.filter(m => !ids.has(m.id)))
      cancelarSeleccion()
    }

    setConfirmacion(null)
  }

  // ─── Render ──────────────────────────────────────────────
  // Primero filtramos por sección, luego aplicamos los filtros del usuario
  const materiasDeSección = materias.filter(m => m.estado === vista)
  const materiasFiltradas = aplicarFiltros(materiasDeSección, filtro)

  return (
    <>
    {!splashDone && <SplashScreen onFinish={() => setSplashDone(true)} />}
    {!onboardingDone && <Onboarding onFinish={() => setOnboardingDone(true)} />}
    <div className={`app${darkMode ? ' dark' : ''}`}>
      <img
        src={darkMode ? '/logo_blanco.png' : '/logo_color.png'}
        alt="Org It"
        className="corner-logo"
      />
      <NavBar vista={vista} onCambiar={setVista} />

      <FiltroMaterias filtro={filtro} onFiltro={onFiltro} />

      <ListaMaterias
        materias={materiasFiltradas}
        vista={vista}
        onAgregar={abrirAgregar}
        onVerDetalle={verDetalle}
        modoSeleccion={modoSeleccion}
        seleccionadas={seleccionadas}
        onToggleSeleccion={toggleSeleccion}
        onActivarSeleccion={activarSeleccion}
      />

      {modoSeleccion ? (
        <BarraSeleccion
          count={seleccionadas.size}
          vista={vista}
          onMover={moverSeleccionadas}
          onEliminar={eliminarSeleccionadas}
          onCancelar={cancelarSeleccion}
        />
      ) : (
        <FabGroup onAgregar={abrirAgregar} onEliminarTodas={eliminarTodas} darkMode={darkMode} onToggleDarkMode={toggleDarkMode} />
      )}

      {detalle && (
        <ModalDetalle
          materia={detalle}
          onEditar={abrirEditar}
          onEliminar={eliminar}
          onCerrar={cerrarDetalle}
        />
      )}

      {modal && (
        <ModalMateria
          modo={modal}
          form={form}
          onCampo={onCampo}
          onGuardar={guardar}
          onCerrar={cerrarModal}
        />
      )}

      {confirmacion && (
        <ModalConfirm
          title={confirmacion.title}
          message={confirmacion.message}
          confirmText={confirmacion.confirmText}
          onConfirm={ejecutarConfirmacion}
          onCancel={() => setConfirmacion(null)}
        />
      )}
    </div>
    </>
  )
}

