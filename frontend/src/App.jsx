import { useEffect, useRef, useState } from 'react'
import hoja from './assets/hoja.webp'
import duenos from './assets/duenos.webp'
import terreno from './assets/terreno.webp'
import plantacion from './assets/plantacion.webp'
import tala from './assets/tala.webp'
import palmera from './assets/palmera.webp'
import tierra from './assets/tierra.webp'
import paisajismo from './assets/paisajismo.webp'

const VIDEO_ID = 'Omj5v0dGsLE'
const PHONE = '56965869763'
const PHONE_LABEL = '+56 9 6586 9763'
const EMAIL = 'contacto@humusgarden.cl'
const WHATSAPP = `https://wa.me/${PHONE}?text=${encodeURIComponent('Hola, quiero cotizar un trabajo en mi jardín.')}`

const services = [
  ['Renovación de plantas y flores de temporada', 'Sustitución de ejemplares y flores para mantener tu jardín vivo todo el año.'],
  ['Sistemas de riego automático', 'Diseño e instalación de riego automático para áreas verdes eficientes.'],
  ['Reparación de riego', 'Diagnóstico y corrección de fugas, presión y programación de controladores.'],
  ['Fumigación', 'Control de plagas en césped, árboles y arbustos con productos certificados.'],
  ['Resiembra de pasto', 'Recuperación de prados con resiembra, nivelación y cuidados iniciales.'],
  ['Instalación de pasto en palmeta', 'Colocación de palmetas para áreas verdes inmediatas y uniformes.'],
  ['Poda y tala de árboles', 'Poda formativa, sanitaria y tala segura con manejo responsable de residuos.'],
  ['Fertilización', 'Planes de nutrición para césped, arbustos y flores según la temporada.'],
  ['Seteo de arbustos', 'Formado y orden de arbustos y setos para bordes y macizos prolijos.'],
]

const photos = [
  { src: palmera, alt: 'Trabajador con arnés podando una palmera', caption: 'Poda de palmera', area: 'a' },
  { src: terreno, alt: 'Trabajador con casco ordenando ramas cortadas en un patio', caption: 'Limpieza de terreno', area: 'b' },
  { src: plantacion, alt: 'Trabajador con pala abriendo tierra en un prado', caption: 'Plantación', area: 'c' },
  { src: paisajismo, alt: 'Jardín terminado con pasto y piedras blancas y rojas', caption: 'Paisajismo', area: 'd' },
  { src: tala, alt: 'Trabajador con arnés en lo alto de un tronco', caption: 'Tala en altura', area: 'e' },
  { src: tierra, alt: 'Trabajador preparando la tierra con máquina', caption: 'Preparación de tierra', area: 'f' },
]

const planItems = [
  'Incluye movimiento de tierra (desmalezado zona de jardín) y hechuras de tazas árboles o arbustos.',
  'Mantención sistema de riego (incluye solo mano de obra. Materiales por cuenta del cliente).',
  'Podas o talas (plantas y arbustos) incluye dar forma a los arbustos y plantas.',
  'Los trabajos se dejan con todos los sectores limpios y aseados.',
  'Fertilización (solo mano de obra. Materiales por cuenta del cliente).',
]

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Work />
        <Services />
        <Prices />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap footer-row">
          <p>HumusGarden 2026. Todos los derechos reservados.</p>
          <nav aria-label="Redes">
            <a href="https://www.instagram.com/humusgardencl/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.youtube.com/@HumusGardencl" target="_blank" rel="noreferrer">YouTube</a>
            <a href={`mailto:${EMAIL}`}>Correo</a>
          </nav>
        </div>
      </footer>
    </>
  )
}

function Header() {
  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="header-mark" href="#inicio" aria-label="HumusGarden, inicio">
          <img src={hoja} alt="" width="560" height="489" />
        </a>
        <nav aria-label="Secciones">
          <a href="#trabajos">Trabajos</a>
          <a href="#servicios">Servicios</a>
          <a href="#precios">Precios</a>
        </nav>
        <a className="button button-small" href="#contacto">Cotizar</a>
      </div>
    </header>
  )
}

function Hero() {
  const dialog = useRef(null)
  const [playing, setPlaying] = useState(false)

  const open = () => {
    setPlaying(true)
    dialog.current?.showModal()
  }

  useEffect(() => {
    const node = dialog.current
    const stop = () => setPlaying(false)
    node?.addEventListener('close', stop)
    return () => node?.removeEventListener('close', stop)
  }, [])

  return (
    <section id="inicio" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 className="wordmark">
            <span className="wordmark-humus">
              Humus
              <img src={hoja} alt="" width="560" height="489" />
            </span>{' '}
            <span className="wordmark-garden">garden</span>
          </h1>
          <p className="hero-lead">Diseño, mantención y construcción de áreas verdes en Santiago.</p>
          <p className="hero-text">
            Creamos jardines vivos para condominios, empresas y hogares. Un equipo cercano, ordenado y listo para
            cuidar cada detalle.
          </p>
          <div className="actions">
            <a className="button" href="#contacto">Cotizar proyecto</a>
            <a className="button button-line" href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp {PHONE_LABEL}</a>
          </div>
        </div>

        <button type="button" className="people" onClick={open}>
          <img src={duenos} alt="El equipo de HumusGarden de pie en un jardín" width="399" height="716" fetchPriority="high" />
          <span className="people-label">
            <span className="play" aria-hidden="true" />
            <span>
              <strong>Conócenos</strong>
              Mira el video de bienvenida
            </span>
          </span>
        </button>
      </div>

      <dialog
        ref={dialog}
        className="video"
        aria-label="Video de bienvenida de HumusGarden"
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
      >
        <div className="video-frame">
          {playing && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
              title="¡Bienvenidos a HumusGarden!"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          )}
        </div>
        <div className="video-bar">
          <a href={`https://www.youtube.com/watch?v=${VIDEO_ID}`} target="_blank" rel="noreferrer">Ver en YouTube</a>
          <button type="button" onClick={() => dialog.current.close()}>Cerrar</button>
        </div>
      </dialog>
    </section>
  )
}

function Work() {
  return (
    <section id="trabajos" className="work">
      <div className="wrap">
        <div className="work-head">
          <h2>Así trabajamos</h2>
          <p>
            Somos un equipo de mantención y construcción de áreas verdes enfocado en compromiso, responsabilidad y
            calidad del trabajo. Nos encanta dar nueva vida a tu jardín y cumplir tus ideas.
          </p>
        </div>
        <div className="photos">
          {photos.map((photo) => (
            <figure key={photo.area} style={{ gridArea: photo.area }}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
        <dl className="facts">
          <div><dt>Años de experiencia</dt><dd>12+</dd></div>
          <div><dt>Proyectos activos</dt><dd>80+</dd></div>
          <div><dt>Equipo en terreno</dt><dd>100%</dd></div>
        </dl>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="servicios" className="services">
      <div className="wrap services-grid">
        <div className="services-head">
          <h2>Todo lo que tu jardín necesita</h2>
          <p>Nos adaptamos al ritmo de tu condominio o empresa con planes de mantención y proyectos a medida.</p>
          <a className="button" href="#contacto">Agendar visita</a>
        </div>
        <ul className="service-list">
          {services.map(([title, text]) => (
            <li key={title}>
              <img src={hoja} alt="" width="560" height="489" loading="lazy" />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Prices() {
  return (
    <section id="precios" className="prices">
      <div className="wrap">
        <h2>Plan de corte y mantención</h2>
        <p className="prices-note">Valores referenciales para jardines hasta 300 m².</p>
        <div className="prices-grid">
          <div className="price">
            <p className="price-value">$15.000</p>
            <p>Por corte, hasta 300 m²</p>
          </div>
          <div className="price price-main">
            <p className="price-value">$50.000</p>
            <p>Al mes, una vez por semana</p>
          </div>
          <ul className="plan">
            {planItems.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <div className="offer">
          <p><strong>Oferta: primera visita al 50%</strong> y cotizaciones de paisajismo a costo cero.</p>
          <a className="button button-light" href={WHATSAPP} target="_blank" rel="noreferrer">Aprovechar la oferta</a>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [status, setStatus] = useState('idle')

  const send = async (event) => {
    event.preventDefault()
    if (status === 'loading') return
    const form = event.currentTarget
    setStatus('loading')
    try {
      const response = await fetch(import.meta.env.VITE_CONTACT_API_URL || '/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      })
      if (!response.ok) throw new Error(`Error ${response.status}`)
      form.reset()
      setStatus('success')
    } catch (error) {
      console.error('Error enviando formulario de contacto:', error)
      setStatus('error')
    }
  }

  return (
    <section id="contacto" className="contact">
      <div className="wrap contact-grid">
        <div>
          <h2>Hablemos sobre tu jardín</h2>
          <p>
            Cuéntanos qué necesitas y coordinemos una visita técnica. Te responderemos con una propuesta clara y
            cercana.
          </p>
          <ul className="contact-list">
            <li><span>WhatsApp y teléfono</span><a href={WHATSAPP} target="_blank" rel="noreferrer">{PHONE_LABEL}</a></li>
            <li><span>Correo</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><span>Dónde trabajamos</span>Santiago y alrededores</li>
          </ul>
        </div>

        <form onSubmit={send}>
          <label>Nombre y apellido<input name="name" autoComplete="name" required /></label>
          <label>Correo<input type="email" name="email" autoComplete="email" required /></label>
          <label>Teléfono<input type="tel" name="phone" autoComplete="tel" /></label>
          <label>
            Servicio
            <select name="service" defaultValue="" required>
              <option value="" disabled>Selecciona un servicio</option>
              <option value="mantencion">Mantención</option>
              <option value="diseno">Diseño y construcción</option>
              <option value="riego">Riego</option>
              <option value="otros">Otros</option>
            </select>
          </label>
          <label className="full">Mensaje<textarea name="message" rows={5} required /></label>
          <div className="full form-end">
            <button className="button" type="submit" disabled={status === 'loading'}>
              {status === 'loading' ? 'Enviando…' : 'Enviar mensaje'}
            </button>
            <p className={`form-status ${status}`} aria-live="polite">
              {status === 'idle' && 'Respondemos en horario laboral.'}
              {status === 'success' && 'Gracias, recibimos tu mensaje. Te responderemos en 24 horas hábiles.'}
              {status === 'error' && (
                <>No se pudo enviar. Escríbenos por <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a>.</>
              )}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}

export default App
