import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Bed, Bath, Maximize2, Layers, Car, ChevronRight, MapPin, User, Star } from 'lucide-react'
import ApartmentGallery from '../components/apartments/ApartmentGallery'
import ApartmentAmenities from '../components/apartments/ApartmentAmenities'
import WhatsAppButton from '../components/ui/WhatsAppButton'
import Badge from '../components/ui/Badge'
import { formatPriceFull, formatPrice } from '../utils/formatPrice'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { useEffect, useMemo } from 'react'
import { useApartments } from '../context/ApartmentContext'

export default function ApartmentDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { apartments } = useApartments()

  const apt = useMemo(() => apartments.find(a => a.slug === slug), [apartments, slug])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!apt) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-2xl font-bold text-brand-dark mb-2">Propiedad no encontrada</h2>
        <p className="text-brand-gray mb-6">La propiedad que buscás no existe o fue removida.</p>
        <Link to="/" className="px-6 py-3 bg-brand text-white font-semibold rounded-xl hover:bg-brand-hover transition-colors">
          Ver todas las propiedades
        </Link>
      </div>
    )
  }

  const { title, type, status, price, location, specs, amenities, images, description, owner, featured } = apt

  const specsItems = [
    { icon: Bed, label: specs.bedrooms === 1 ? 'Monoambiente' : `${specs.bedrooms} ambiente${specs.bedrooms > 1 ? 's' : ''}` },
    { icon: Bath, label: `${specs.bathrooms} baño${specs.bathrooms > 1 ? 's' : ''}` },
    { icon: Maximize2, label: `${specs.area} m² totales` },
    { icon: Layers, label: `Piso ${specs.floor}${specs.hasElevator ? ' · con ascensor' : ''}` },
    ...(specs.parkingSpots > 0 ? [{ icon: Car, label: `${specs.parkingSpots} cochera${specs.parkingSpots > 1 ? 's' : ''}` }] : []),
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-2 text-sm text-brand-gray">
          <Link to="/" className="hover:text-brand-dark hover:underline transition-colors">Inicio</Link>
          <ChevronRight size={14} />
          <span className="text-brand-dark font-medium truncate">{title}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">

        {/* Back button + Title */}
        <div className="flex items-start gap-4 mb-5">
          <button
            onClick={() => navigate(-1)}
            className="mt-1 p-2 rounded-full border border-brand-border hover:bg-brand-bg transition-colors shrink-0"
            aria-label="Volver"
          >
            <ArrowLeft size={18} className="text-brand-dark" />
          </button>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge variant={type}>{type === 'alquiler' ? 'Alquiler' : 'Venta'}</Badge>
              {status === 'reservado' && <Badge variant="reservado">Reservado</Badge>}
              {featured && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand">
                  <Star size={12} className="fill-brand" /> Destacado
                </span>
              )}
            </div>
            <h1 className="text-2xl md:text-4xl font-bold text-brand-dark leading-tight">{title}</h1>
            <div className="flex items-center gap-1.5 text-brand-gray text-sm mt-2">
              <MapPin size={14} className="text-brand" />
              <span>{location.address} · {location.neighborhood}, {location.city}</span>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div className="mb-8">
          <ApartmentGallery images={images} title={title} />
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Left column */}
          <div className="lg:col-span-2 space-y-10">

            {/* Specs */}
            <div>
              <h2 className="text-xl font-semibold text-brand-dark mb-5">Características</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {specsItems.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-3 p-4 rounded-xl bg-brand-bg border border-brand-border">
                    <Icon size={18} className="text-brand shrink-0" />
                    <span className="text-sm font-medium text-brand-mid">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-brand-border" />

            {/* Description */}
            <div>
              <h2 className="text-xl font-semibold text-brand-dark mb-4">Descripción</h2>
              <p className="text-brand-mid leading-relaxed text-base">{description}</p>
            </div>

            <div className="border-t border-brand-border" />

            {/* Ubicación / Mapa */}
            <div>
              <h2 className="text-xl font-semibold text-brand-dark mb-4">Ubicación</h2>
              <div className="flex items-center gap-2 text-brand-mid mb-4 text-sm font-medium">
                <MapPin size={16} className="text-brand" />
                {location.address}, {location.neighborhood}, {location.city}
              </div>
              <div className="w-full h-[300px] md:h-[400px] rounded-2xl overflow-hidden border border-brand-border bg-brand-bg">
                <iframe
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  src={`https://www.google.com/maps?q=${encodeURIComponent(`${location.address}, ${location.neighborhood}, ${location.city}`)}&output=embed`}
                />
              </div>
            </div>

            <div className="border-t border-brand-border" />

            {/* Amenities */}
            {amenities.length > 0 && (
              <ApartmentAmenities amenities={amenities} />
            )}
          </div>

          {/* Right column — sticky contact panel */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-white border border-brand-border rounded-2xl shadow-[0_6px_24px_rgba(0,0,0,0.10)] p-6">

              {/* Price */}
              <div className="mb-5">
                <p className="text-3xl font-bold text-brand-dark">{formatPrice(price.amount, price.currency)}</p>
                {price.period === 'mensual' && (
                  <p className="text-sm text-brand-gray mt-0.5">Precio por mes</p>
                )}
                {type === 'venta' && price.currency === 'USD' && (
                  <p className="text-sm text-brand-gray mt-0.5">Precio en dólares</p>
                )}
              </div>

              <div className="border-t border-brand-border mb-5" />

              {/* Owner */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-full bg-linear-to-br from-brand to-brand-hover flex items-center justify-center text-white font-bold text-base shadow-sm">
                  {owner.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-brand-gray mb-0.5">
                    <User size={11} />
                    Propietario
                  </div>
                  <p className="font-semibold text-brand-dark text-sm">{owner.name}</p>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <WhatsAppButton
                phone={owner.whatsapp}
                message={owner.message}
                ownerName={owner.name}
                variant="full"
              />

              <p className="text-xs text-center text-brand-light mt-3">
                Contacto directo · Sin comisiones
              </p>

              <div className="border-t border-brand-border mt-5 pt-5">
                <div className="flex items-start gap-2 text-xs text-brand-gray">
                  <MapPin size={12} className="text-brand mt-0.5 shrink-0" />
                  <span>{location.address}, {location.neighborhood}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile sticky WhatsApp bar */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-brand-border px-4 py-3 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] z-50">
          <div className="flex items-center gap-4 max-w-lg mx-auto">
            <div className="flex-1">
              <p className="font-bold text-brand-dark text-lg leading-none">{formatPrice(price.amount, price.currency)}</p>
              <p className="text-xs text-brand-gray">{price.period === 'mensual' ? 'por mes' : type === 'venta' ? 'precio total' : ''}</p>
            </div>
            <a
              href={getWhatsAppUrl(owner.whatsapp, owner.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-whatsapp text-white font-semibold px-5 py-3 rounded-xl hover:bg-whatsapp-hover transition-colors shadow-md text-sm whitespace-nowrap"
            >
              Contactar
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
