import { useState, useEffect } from 'react'
import { X, Upload, Plus, Trash2, Home, MapPin, DollarSign, List, Info } from 'lucide-react'
import { useApartments } from '../../context/ApartmentContext'

const INITIAL_FORM = {
  title: '',
  type: 'alquiler',
  status: 'disponible',
  featured: false,
  price: { amount: '', currency: 'ARS', period: 'mensual' },
  location: { neighborhood: '', city: 'San Miguel de Tucumán', address: '' },
  specs: { bedrooms: 1, bathrooms: 1, area: '', floor: '', hasElevator: true, parkingSpots: 0 },
  amenities: [],
  images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=900&q=85'],
  description: '',
  owner: { name: 'Martín Rodríguez', whatsapp: '5493816789012', message: '' }
}

const AMENITIES_OPTIONS = [
  { value: 'wifi', label: 'WiFi' },
  { value: 'aire_acondicionado', label: 'Aire Acondicionado' },
  { value: 'calefaccion', label: 'Calefacción' },
  { value: 'lavarropas', label: 'Lavarropas' },
  { value: 'balcon', label: 'Balcón' },
  { value: 'seguridad_24h', label: 'Seguridad 24h' },
  { value: 'sum', label: 'SUM' },
  { value: 'baulera', label: 'Baulera' },
  { value: 'gimnasio', label: 'Gimnasio' },
  { value: 'pileta', label: 'Pileta' },
  { value: 'terraza', label: 'Terraza' },
  { value: 'jardin', label: 'Jardín' },
  { value: 'parrilla', label: 'Parrilla' },
  { value: 'cochera', label: 'Cochera' },
]

export default function AdminPropertyModal({ isOpen, onClose, editingProperty }) {
  const { addApartment, updateApartment } = useApartments()
  const [formData, setFormData] = useState(INITIAL_FORM)

  useEffect(() => {
    if (editingProperty) {
      setFormData(editingProperty)
    } else {
      setFormData(INITIAL_FORM)
    }
  }, [editingProperty, isOpen])

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simple slug generation
    const slug = formData.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '')
    const finalData = { ...formData, slug }

    if (editingProperty) {
      updateApartment(editingProperty.id, finalData)
    } else {
      addApartment(finalData)
    }
    onClose()
  }

  const toggleAmenity = (val) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(val)
        ? prev.amenities.filter(a => a !== val)
        : [...prev.amenities, val]
    }))
  }

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-brand-dark/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-8 py-6 border-b border-brand-border flex items-center justify-between bg-brand-bg/20">
          <div>
            <h2 className="text-2xl font-bold text-brand-dark">
              {editingProperty ? 'Editar Propiedad' : 'Nueva Propiedad'}
            </h2>
            <p className="text-sm text-brand-gray">Completá los detalles de la publicación.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-brand-border rounded-full transition-colors">
            <X size={24} className="text-brand-dark" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 space-y-10">

          {/* Básicos */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 text-brand font-bold text-sm uppercase tracking-widest">
              <Info size={16} /> Información General
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-brand-gray uppercase mb-2">Título de la publicación</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-all"
                  placeholder="Ej: Departamento 2 ambientes en Barrio Norte"
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-gray uppercase mb-2">Tipo de operación</label>
                <select
                  className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand focus:border-brand outline-none"
                  value={formData.type}
                  onChange={e => setFormData({ ...formData, type: e.target.value })}
                >
                  <option value="alquiler">Alquiler</option>
                  <option value="venta">Venta</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-gray uppercase mb-2">Estado</label>
                <select
                  className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand focus:border-brand outline-none"
                  value={formData.status}
                  onChange={e => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="disponible">Disponible</option>
                  <option value="reservado">Reservado</option>
                  <option value="vendido">Vendido</option>
                </select>
              </div>
            </div>
          </section>

          {/* Precio */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 text-brand font-bold text-sm uppercase tracking-widest">
              <DollarSign size={16} /> Precio y Moneda
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-bold text-brand-gray uppercase mb-2">Monto</label>
                <input
                  type="number"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand focus:border-brand outline-none"
                  placeholder="0"
                  value={formData.price.amount}
                  onChange={e => setFormData({ ...formData, price: { ...formData.price, amount: e.target.value } })}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-gray uppercase mb-2">Moneda</label>
                <select
                  className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand focus:border-brand outline-none"
                  value={formData.price.currency}
                  onChange={e => setFormData({ ...formData, price: { ...formData.price, currency: e.target.value } })}
                >
                  <option value="ARS">Pesos (ARS)</option>
                  <option value="USD">Dólares (USD)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-gray uppercase mb-2">Periodo</label>
                <select
                  className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand focus:border-brand outline-none"
                  value={formData.price.period || ''}
                  onChange={e => setFormData({ ...formData, price: { ...formData.price, period: e.target.value || null } })}
                >
                  <option value="mensual">Mensual</option>
                  <option value="">Ninguno (Venta)</option>
                </select>
              </div>
            </div>
          </section>

          {/* Ubicación */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 text-brand font-bold text-sm uppercase tracking-widest">
              <MapPin size={16} /> Ubicación
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-brand-gray uppercase mb-2">Barrio / Zona</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand focus:border-brand outline-none"
                  placeholder="Ej: Barrio Norte"
                  value={formData.location.neighborhood}
                  onChange={e => setFormData({ ...formData, location: { ...formData.location, neighborhood: e.target.value } })}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-gray uppercase mb-2">Dirección</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand focus:border-brand outline-none"
                  placeholder="Ej: Santa Fe 600"
                  value={formData.location.address}
                  onChange={e => setFormData({ ...formData, location: { ...formData.location, address: e.target.value } })}
                />
              </div>
            </div>
          </section>

          {/* Características */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 text-brand font-bold text-sm uppercase tracking-widest">
              <List size={16} /> Especificaciones
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <label className="block text-xs font-bold text-brand-gray uppercase mb-2">Ambientes</label>
                <input
                  type="number"
                  className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand focus:border-brand outline-none"
                  value={formData.specs.bedrooms}
                  onChange={e => setFormData({ ...formData, specs: { ...formData.specs, bedrooms: e.target.value } })}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-gray uppercase mb-2">Baños</label>
                <input
                  type="number"
                  className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand focus:border-brand outline-none"
                  value={formData.specs.bathrooms}
                  onChange={e => setFormData({ ...formData, specs: { ...formData.specs, bathrooms: e.target.value } })}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-gray uppercase mb-2">Superficie (m²)</label>
                <input
                  type="number"
                  className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand focus:border-brand outline-none"
                  value={formData.specs.area}
                  onChange={e => setFormData({ ...formData, specs: { ...formData.specs, area: e.target.value } })}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-gray uppercase mb-2">Cocheras</label>
                <input
                  type="number"
                  className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand focus:border-brand outline-none"
                  value={formData.specs.parkingSpots}
                  onChange={e => setFormData({ ...formData, specs: { ...formData.specs, parkingSpots: e.target.value } })}
                />
              </div>
            </div>
          </section>

          {/* Amenities */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 text-brand font-bold text-sm uppercase tracking-widest">
              <Plus size={16} /> Amenities e Instalaciones
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {AMENITIES_OPTIONS.map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => toggleAmenity(opt.value)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-all text-left ${formData.amenities.includes(opt.value)
                      ? 'bg-brand text-white border-brand shadow-md shadow-brand/20'
                      : 'bg-white text-brand-gray border-brand-border hover:border-brand-mid'
                    }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </section>

          {/* Imágenes */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-brand font-bold text-sm uppercase tracking-widest">
                <Upload size={16} /> Imágenes de la Propiedad
              </div>
              <label className="cursor-pointer bg-brand/10 text-brand px-4 py-2 rounded-xl text-xs font-bold hover:bg-brand hover:text-white transition-all flex items-center gap-2">
                <Plus size={14} /> Subir desde PC
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const files = Array.from(e.target.files)
                    files.forEach(file => {
                      const reader = new FileReader()
                      reader.onloadend = () => {
                        setFormData(prev => ({
                          ...prev,
                          images: [...prev.images, reader.result]
                        }))
                      }
                      reader.readAsDataURL(file)
                    })
                  }}
                />
              </label>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {formData.images.map((img, idx) => (
                <div key={idx} className="relative group aspect-square rounded-2xl overflow-hidden border border-brand-border bg-brand-bg">
                  {img ? (
                    <>
                      <img src={img} alt="" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== idx) }))}
                          className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                          title="Eliminar"
                        >
                          <Trash2 size={16} />
                        </button>
                        <a
                          href={img}
                          download={`propiedad-${idx}.jpg`}
                          className="p-2 bg-white text-brand-dark rounded-full hover:bg-brand-bg transition-colors"
                          title="Descargar"
                        >
                          <Upload size={16} className="rotate-180" />
                        </a>
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-brand-light">
                      <Upload size={24} />
                    </div>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => setFormData({ ...formData, images: [...formData.images, ''] })}
                className="aspect-square border-2 border-dashed border-brand-border rounded-2xl flex flex-col items-center justify-center gap-2 text-brand-gray hover:border-brand hover:text-brand transition-all bg-brand-bg/20"
              >
                <Plus size={24} />
                <span className="text-[10px] font-bold uppercase">URL</span>
              </button>
            </div>

            <div className="space-y-3">
              <label className="block text-[10px] font-bold text-brand-gray uppercase tracking-widest">O pegar URLs directamente:</label>
              {formData.images.map((img, idx) => (
                img.startsWith('http') && (
                  <div key={`url-${idx}`} className="flex gap-2">
                    <input
                      type="text"
                      className="flex-1 px-4 py-2 text-xs rounded-xl border border-brand-border focus:ring-2 focus:ring-brand outline-none"
                      placeholder="https://..."
                      value={img}
                      onChange={e => {
                        const newImgs = [...formData.images]
                        newImgs[idx] = e.target.value
                        setFormData({ ...formData, images: newImgs })
                      }}
                    />
                  </div>
                )
              ))}
            </div>
          </section>

          {/* Descripción */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 text-brand font-bold text-sm uppercase tracking-widest">
              <Info size={16} /> Descripción detallada
            </div>
            <textarea
              rows={5}
              className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand outline-none"
              placeholder="Describí la propiedad, sus ventajas, estado, etc..."
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
            />
          </section>

        </form>

        {/* Footer */}
        <div className="px-8 py-6 border-t border-brand-border bg-brand-bg/10 flex items-center justify-end gap-4">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-3 text-brand-gray font-bold hover:text-brand-dark transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            className="bg-brand text-white font-bold px-10 py-3 rounded-xl hover:bg-brand-hover transition-all shadow-lg shadow-brand/20 active:scale-95"
          >
            {editingProperty ? 'Guardar Cambios' : 'Crear Publicación'}
          </button>
        </div>
      </div>
    </div>
  )
}
