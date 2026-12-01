import { useEffect, useState } from 'react'
import {
  BriefcaseBusiness,
  Building2,
  CircleAlert,
  LineChart,
  Mail,
  Send,
  Sparkles,
  TrendingDown,
  TrendingUp
} from 'lucide-react'
import { supabase, publicSupabase } from '../lib/supabaseClient.js'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import EmptyState, { TableEmpty } from '../components/EmptyState.jsx'
import { Input, Textarea } from '../components/Field.jsx'
import ResponsiveTable from '../components/ResponsiveTable.jsx'
import { CardSkeleton, TableSkeleton } from '../components/Skeleton.jsx'
import { useToast } from '../components/Toast.jsx'
import { formatMoney } from '../lib/format.js'
import { slugify } from '../lib/slug.js'
import { DESTACADOS, serviciosPorGrupo } from '../data/servicios.js'
import { contacto, cta, hero, pillares } from '../data/landingCopy.js'
import Header from '../components/Header.jsx'
import { about } from '../data/landingAbout.js'
import { HERO_IMAGENES } from '../data/heroImagenes.js'
import HeroCarrusel from '../components/HeroCarrusel.jsx'
import { PROYECTOS } from '../data/proyectos.js'
import Proyectos from '../components/Proyectos.jsx'
import TestimoniosCarrusel from '../components/TestimoniosCarrusel.jsx'
import { claseVariacion, tendenciaVariacion } from '../lib/mercado.js'
import { datosContactoValidos } from '../lib/contacto.js'

const IMG_INMUEBLE = {
  Vivienda: '/images/inmueble-1.webp',
  Comercial: '/images/inmueble-2.webp',
  Terreno: '/images/inmueble-3.webp'
}

export default function PublicHome({ navigate, session, role }) {
  const toast = useToast()
  const [institucion, setInstitucion] = useState(null)
  const [inmuebles, setInmuebles] = useState([])
  const [cotizaciones, setCotizaciones] = useState([])
  const [form, setForm] = useState({ nombre: '', email: '', motivo: '', mensaje: '' })
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [cargando, setCargando] = useState(true)

  const abrirDetalle = (slug) => navigate(`/servicios/${slug}`)

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const gruposServicios = serviciosPorGrupo()

  const abrirInmueble = (inmueble) => {
    const slug = slugify(inmueble.titulo)
    sessionStorage.setItem(`inmueble:${slug}`, JSON.stringify(inmueble))
    navigate(`/inmuebles/${slug}`)
  }

  const propsInmueble = (inmueble) => ({
    role: 'button',
    tabIndex: 0,
    'aria-label': `Ver detalle de ${inmueble.titulo}`,
    onClick: () => abrirInmueble(inmueble),
    onKeyDown: (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        abrirInmueble(inmueble)
      }
    }
  })

  const propsTarjeta = (slug, etiqueta) => ({
    role: 'button',
    tabIndex: 0,
    'aria-label': `Ver detalle de ${etiqueta}`,
    onClick: () => abrirDetalle(slug),
    onKeyDown: (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        abrirDetalle(slug)
      }
    }
  })

  useEffect(() => {
    Promise.all([
      publicSupabase
        .from('institucion')
        .select('razon_social, sede')
        .limit(1)
        .maybeSingle()
        .then(({ data }) => setInstitucion(data)),
      publicSupabase
        .from('v_ofertas_publicas')
        .select('titulo, ubicacion, tipo, precio')
        .limit(6)
        .then(({ data }) => setInmuebles(data || [])),
      publicSupabase
        .from('v_cotizaciones_publicas')
        .select('instrumento, valor, variacion, fecha')
        .limit(6)
        .then(({ data }) => setCotizaciones(data || []))
    ]).finally(() => setCargando(false))
  }, [])

  const enviar = async (e) => {
    e.preventDefault()
    setError('')
    if (!datosContactoValidos(form)) {
      setError('Complete nombre, correo válido y mensaje.')
      return
    }
    setSending(true)
    const { error: dbError } = await supabase.from('contactos').insert({
      nombre: form.nombre.trim(),
      email: form.email.trim(),
      motivo: form.motivo || 'general',
      mensaje: form.mensaje.trim()
    })
    if (dbError) {
      setSending(false)
      setError('No se pudo registrar su solicitud.')
      return
    }
    await supabase.functions.invoke('notify-contact', { body: form }).catch(() => {})
    setSending(false)
    setForm({ nombre: '', email: '', motivo: '', mensaje: '' })
    toast(contacto.confirmacion)
  }

  return (
    <>
      <section
        id="inicio"
        className="relative isolate z-50 flex min-h-[24.2rem] w-full items-center overflow-hidden bg-ink sm:min-h-[28.6rem]"
      >
        <Header session={session} role={role} path="/" navigate={navigate} transparente />
        <HeroCarrusel imagenes={HERO_IMAGENES} />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-10 pt-24 sm:px-8 sm:pt-28">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-[#BFDBFE]">
              <Sparkles aria-hidden="true" className="h-4 w-4" />
              {hero.eyebrow}
            </p>
            <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              {institucion?.razon_social || hero.titulo}
            </h1>
            <p className="mt-3 text-white/90">{hero.descripcion}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button variant="light" icon={Mail} onClick={() => scrollTo('contacto')}>
                {cta.primario.etiqueta}
              </Button>
              <Button variant="outlineLight" icon={BriefcaseBusiness} onClick={() => scrollTo('servicios')}>
                {cta.secundario.etiqueta}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-5 py-10 space-y-8">
        <section id="about" aria-labelledby="titulo-about" data-reveal className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-[4fr_8fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-accent-text">{about.eyebrow}</p>
              <h2 id="titulo-about" className="mt-2 text-2xl font-bold text-ink">
                {about.titulo}
              </h2>
              <p className="mt-3 text-sm text-muted">{about.descripcion}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {about.bloques.map(({ titulo, texto }) => (
                <article
                  key={titulo}
                  className="group rounded-card border border-slate-200 bg-white p-4 transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus-within:outline-none focus-within:ring-2 focus-within:ring-blue-500"
                >
                  <h3 className="font-semibold text-brand transition-colors duration-200 group-hover:text-blue-600">
                    {titulo}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{texto}</p>
                </article>
              ))}
            </div>
          </div>

          <div id="propuesta" aria-labelledby="titulo-propuesta" data-reveal>
            <h2 id="titulo-propuesta" className="mb-3 text-xl font-bold">
              Por qué TEC DATA
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {pillares.map(({ titulo, descripcion }, index) => {
                const Icono = [BriefcaseBusiness, Building2, TrendingUp][index]
                return (
                  <article
                    key={titulo}
                    className="group rounded-card border border-slate-200 bg-brand-soft p-4 transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus-within:outline-none focus-within:ring-2 focus-within:ring-blue-500"
                  >
                    <Icono aria-hidden="true" className="h-6 w-6 text-brand" />
                    <h3 className="mt-2 font-semibold text-ink transition-colors duration-200 group-hover:text-blue-600">
                      {titulo}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{descripcion}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section aria-label="Áreas de atención" className="grid gap-4 justify-items-center sm:grid-cols-2">
          {DESTACADOS.map((item) => (
            <article
              key={item.slug}
              {...propsTarjeta(item.slug, item.title)}
              className="group card-uniform cursor-pointer overflow-hidden rounded-card border border-slate-200 bg-white shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus-within:outline-none focus-within:ring-2 focus-within:ring-blue-500"
            >
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  width="800"
                  height="500"
                  loading="lazy"
                  className="card-image transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-ink transition-colors duration-200 group-hover:text-blue-600">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{item.text}</p>
              </div>
            </article>
          ))}
        </section>

        <section id="servicios" data-reveal>
          <h2 className="mb-1 text-xl font-bold">Productos y servicios</h2>
          <p className="mb-4 text-sm text-muted">Diez soluciones organizadas por área de atención.</p>
          <div className="space-y-6">
            {gruposServicios.map((grupo) => (
              <div key={grupo.id}>
                <h3 className="mb-2 text-base font-semibold text-brand">{grupo.titulo}</h3>
                <div className="grid gap-3 justify-items-center sm:grid-cols-2">
                  {grupo.servicios.map(({ slug, label, desc, image }) => (
                    <Card key={slug} uniform banner={image} {...propsTarjeta(slug, label)} className="cursor-pointer">
                      <div className="mt-auto">
                        <h4 className="text-lg font-semibold leading-snug transition-colors duration-200 group-hover:text-blue-600">
                          {label}
                        </h4>
                        <p className="mt-2 text-sm text-muted">{desc}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="proyectos" data-reveal>
          <h2 className="mb-1 text-xl font-bold">Proyectos</h2>
          <p className="mb-4 text-sm text-muted">Tres casos públicos agregados. Sin identidad de terceros.</p>
          <Proyectos proyectos={PROYECTOS} />
        </section>

        <section id="inmuebles" aria-busy={cargando} data-reveal>
          <h2 className="mb-1 text-xl font-bold">Portal inmobiliario</h2>
          <p className="mb-4 text-sm text-muted">Ofertas públicas agregadas. Sin datos de propietarios.</p>
          <div className="grid gap-3 justify-items-center sm:grid-cols-2">
            {cargando && [0, 1, 2].map((i) => <CardSkeleton key={i} rows={4} />)}
            {!cargando && inmuebles.length === 0 && (
              <div className="group sm:col-span-3 rounded-card border border-slate-200 bg-white transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus-within:outline-none focus-within:ring-2 focus-within:ring-blue-500">
                <EmptyState
                  image="/images/estado-vacio.webp"
                  title="Sin ofertas publicadas"
                  description="Las propiedades disponibles se mostrarán aquí."
                />
              </div>
            )}
            {!cargando &&
              inmuebles.map((inm) => (
                <Card
                  key={inm.titulo}
                  uniform
                  banner={IMG_INMUEBLE[inm.tipo] || '/images/inmueble-1.webp'}
                  bannerAlt={`${inm.tipo} en ${inm.ubicacion || 'Nuevo Chimbote'}`}
                  {...propsInmueble(inm)}
                  className="cursor-pointer"
                >
                  <Badge tone="brand" icon={Building2}>
                    {inm.tipo}
                  </Badge>
                  <h3 className="mt-2 font-semibold transition-colors duration-200 group-hover:text-blue-600">
                    {inm.titulo}
                  </h3>
                  <p className="text-sm text-muted">{inm.ubicacion}</p>
                  <p className="mt-1 font-bold text-brand">{formatMoney(inm.precio)}</p>
                </Card>
              ))}
          </div>
        </section>

        <section id="mercado" aria-busy={cargando} data-reveal>
          <h2 className="mb-3 text-xl font-bold">Información de mercado</h2>
          <Card title="Cotizaciones de referencia" subtitle="Actualización diaria · solo lectura" icon={LineChart}>
            {cargando ? (
              <TableSkeleton rows={4} />
            ) : (
              <ResponsiveTable labels={['Instrumento', 'Valor', 'Variación', 'Fecha']} className="w-full">
                <thead>
                  <tr>
                    <th>Instrumento</th>
                    <th>Valor</th>
                    <th>Variación</th>
                    <th>Fecha</th>
                  </tr>
                </thead>
                <tbody>
                  {cotizaciones.length === 0 && (
                    <TableEmpty
                      colSpan={4}
                      title="Sin cotizaciones"
                      description="No hay datos publicados para hoy."
                      image="/images/estado-vacio.webp"
                    />
                  )}
                  {cotizaciones.map((c, i) => (
                    <tr key={i}>
                      <td>{c.instrumento}</td>
                      <td>{Number(c.valor).toFixed(2)}</td>
                      <td className={claseVariacion(c.variacion)}>
                        {tendenciaVariacion(c.variacion) === 'positiva' ? (
                          <TrendingUp aria-hidden="true" className="mr-1 inline h-3.5 w-3.5" />
                        ) : (
                          <TrendingDown aria-hidden="true" className="mr-1 inline h-3.5 w-3.5" />
                        )}
                        {Number(c.variacion).toFixed(2)} %
                      </td>
                      <td>{c.fecha}</td>
                    </tr>
                  ))}
                </tbody>
              </ResponsiveTable>
            )}
          </Card>
        </section>

        <section id="testimonios" data-reveal>
          <h2 className="mb-1 text-xl font-bold">Lo que dicen nuestros clientes</h2>
          <p className="mb-4 text-sm text-muted">Solo publicamos experiencias con autorización expresa.</p>
          <TestimoniosCarrusel />
        </section>

        <Card id="contacto" title={contacto.titulo} subtitle={contacto.descripcion} icon={Mail} data-reveal>
          <p className="mt-3 text-sm text-muted">{institucion?.sede || contacto.sede}</p>
          <form onSubmit={enviar} noValidate className="mt-4 grid gap-3 sm:grid-cols-2">
            <Input
              label="Nombre"
              placeholder="Nombre completo"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              required
            />
            <Input
              label="Correo electrónico"
              type="email"
              placeholder="nombre@empresa.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <Input
              label="Motivo"
              placeholder="Motivo de la solicitud"
              className="sm:col-span-2"
              value={form.motivo}
              onChange={(e) => setForm({ ...form, motivo: e.target.value })}
            />
            <Textarea
              label="Mensaje"
              placeholder="Cuéntenos en qué podemos ayudarle"
              className="sm:col-span-2"
              value={form.mensaje}
              onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
              required
            />
            <div className="sm:col-span-2">
              <Button type="submit" icon={Send} loading={sending}>
                Enviar solicitud
              </Button>
              {error && (
                <p className="mt-2 flex items-center gap-2 text-sm text-danger" role="alert">
                  <CircleAlert aria-hidden="true" className="h-4 w-4" />
                  {error}
                </p>
              )}
            </div>
          </form>
        </Card>
      </main>
    </>
  )
}
