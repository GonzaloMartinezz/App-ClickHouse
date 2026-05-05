import { useEffect } from 'react'
import { Star, Shield, Award, MapPin, CheckCircle, MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { useSettings } from '../context/SettingsContext'

const reviews = [
  {
    id: 1,
    author: 'Lucía G.',
    date: 'Hace 2 semanas',
    rating: 5,
    text: 'Excelente atención de Martín. Alquilé un monoambiente y todo fue tal cual lo acordado. Sin comisiones extra, todo muy transparente y el departamento impecable.'
  },
  {
    id: 2,
    author: 'Tomás V.',
    date: 'Hace 1 mes',
    rating: 5,
    text: 'Compré un depto de 2 ambientes. Martín me facilitó toda la documentación rapidísimo y estuvo siempre dispuesto a responder mis dudas. Muy recomendado.'
  },
  {
    id: 3,
    author: 'Mariana P.',
    date: 'Hace 3 meses',
    rating: 4,
    text: 'El proceso de alquiler fue súper rápido. Me encantó que el trato sea directo. Hubo un pequeño problema con el termotanque y lo solucionó en el mismo día.'
  },
  {
    id: 4,
    author: 'Diego F.',
    date: 'Hace 4 meses',
    rating: 5,
    text: 'Un lujo tratar directo con el dueño cuando las cosas se hacen bien. Propiedades muy bien cuidadas, limpias y listas para entrar.'
  }
]

export default function OwnerPage() {
  const { settings } = useSettings()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const message = `Hola ${settings.ownerName.split(' ')[0]}! Vi tu perfil en ${settings.siteName} y me gustaría hacerte una consulta.`

  return (
    <div className="min-h-screen bg-brand-bg pb-20">
      
      {/* Hero Header */}
      <section className="bg-linear-to-br from-brand-dark to-brand-mid pt-20 pb-28 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-10 w-64 h-64 bg-brand rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <div className="w-32 h-32 mx-auto overflow-hidden rounded-full flex items-center justify-center bg-linear-to-br from-brand to-brand-hover mb-6 shadow-2xl border-4 border-white/10">
            {settings.ownerPhoto ? (
              <img src={settings.ownerPhoto} alt={settings.ownerName} className="w-full h-full object-cover" />
            ) : (
              <span className="text-5xl text-white font-bold">{settings.ownerName.charAt(0)}</span>
            )}
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2 tracking-tight">
            {settings.ownerName}
          </h1>
          <p className="text-xl text-white/80 font-medium mb-6">Propietario Directo & Administrador</p>
          
          <div className="flex flex-wrap justify-center gap-4 text-sm font-medium text-white/90">
            <span className="flex items-center gap-1.5 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md">
              <Shield size={16} className="text-whatsapp" /> Verificado
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md">
              <Award size={16} className="text-brand" /> +10 años en el rubro
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md">
              <MapPin size={16} /> Tucumán
            </span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 -mt-16 relative z-20">
        
        {/* Stats Card */}
        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-6 md:p-10 mb-10 border border-brand-border/50 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold text-brand-dark mb-3">Sobre mí</h2>
            <p className="text-brand-gray leading-relaxed text-[15px]">
              {settings.ownerBio}
            </p>
          </div>
          <div className="hidden md:block w-px h-32 bg-brand-border" />
          <div className="flex gap-8 text-center shrink-0">
            <div>
              <div className="text-4xl font-extrabold text-brand-dark mb-1">10</div>
              <div className="text-sm font-medium text-brand-gray">Propiedades</div>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-brand-dark flex items-center justify-center gap-1 mb-1">
                4.9 <Star size={24} className="fill-brand text-brand" />
              </div>
              <div className="text-sm font-medium text-brand-gray">124 reseñas</div>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="bg-[#E9FBF0] rounded-3xl p-8 mb-16 flex flex-col md:flex-row items-center justify-between gap-6 border border-whatsapp/20">
          <div>
            <h3 className="text-xl font-bold text-whatsapp-hover mb-2">¿Estás buscando un nuevo hogar?</h3>
            <p className="text-whatsapp-hover/80 font-medium">Contáctame directo por WhatsApp, sin compromisos ni comisiones.</p>
          </div>
          <a
            href={getWhatsAppUrl(settings.contactPhone, message)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-whatsapp text-white text-lg font-semibold px-8 py-4 rounded-xl hover:bg-whatsapp-hover transition-colors shadow-lg hover:shadow-xl shadow-whatsapp/30 whitespace-nowrap"
          >
            <MessageCircle size={22} />
            Contactar ahora
          </a>
        </div>

        {/* Reviews Section */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-dark">Lo que dicen mis clientes</h2>
            <span className="bg-brand-dark text-white text-xs font-bold px-3 py-1 rounded-full">
              4.9/5
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map(review => (
              <div key={review.id} className="bg-white rounded-2xl p-6 border border-brand-border hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-bg text-brand-dark font-bold flex items-center justify-center border border-brand-border">
                      {review.author.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-brand-dark text-sm flex items-center gap-1">
                        {review.author} <CheckCircle size={12} className="text-whatsapp" />
                      </div>
                      <div className="text-xs text-brand-gray">{review.date}</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < review.rating ? "fill-brand text-brand" : "text-brand-border fill-brand-border"}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-brand-mid text-sm leading-relaxed">
                  "{review.text}"
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
