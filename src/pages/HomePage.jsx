import { useState, useMemo } from 'react'
import FilterBar from '../components/ui/FilterBar'
import ApartmentGrid from '../components/apartments/ApartmentGrid'
import useApartments from '../hooks/useApartments'
import { LayoutGrid, List, Map as MapIcon, Sparkles } from 'lucide-react'
import heroImg from '../assets/hero.png'

export default function HomePage() {
  const { apartments } = useApartments()
  const [view, setView] = useState('grid') // 'grid' | 'list' | 'map'
  
  // Filters state
  const [filters, setFilters] = useState({
    mode: 'venta',
    category: 'Todos los tipos',
    ambients: 'todos',
    sortBy: 'recientes',
    query: '',
    minPrice: '',
    maxPrice: '',
    currency: 'USD',
    amenities: []
  })

  const filteredApartments = useMemo(() => {
    let result = apartments.filter(apt => {
      // Mode match (venta/alquiler)
      const modeMatch = apt.type === filters.mode
      
      // Category match
      const aptCategory = apt.category || 'Departamentos'
      const categoryMatch = filters.category === 'Todos los tipos' || aptCategory === filters.category

      // Ambients match
      let ambientsMatch = true
      if (filters.ambients !== 'todos') {
        const required = parseInt(filters.ambients)
        if (required === 0) {
           ambientsMatch = apt.specs.bedrooms === 1 
        } else if (required === 4) {
           ambientsMatch = apt.specs.bedrooms >= 4
        } else {
           ambientsMatch = apt.specs.bedrooms === required
        }
      }

      // Price match
      let priceMatch = true
      const aptPrice = apt.price.amount
      const aptCurrency = apt.price.currency 

      const currencyMatch = !filters.currency || aptCurrency === filters.currency || (filters.currency === 'USD' && aptCurrency === '$')
      
      if (currencyMatch) {
        if (filters.minPrice && aptPrice < parseInt(filters.minPrice)) priceMatch = false
        if (filters.maxPrice && aptPrice > parseInt(filters.maxPrice)) priceMatch = false
      } else {
        if (filters.minPrice || filters.maxPrice) priceMatch = false
      }

      // Amenities match
      let amenitiesMatch = true
      if (filters.amenities.length > 0) {
        if (apt.amenities) {
           amenitiesMatch = filters.amenities.every(amen => apt.amenities.includes(amen))
        }
      }

      // Query match (address, neighborhood, title)
      const queryLower = filters.query.toLowerCase()
      const queryMatch = !filters.query || 
        apt.title.toLowerCase().includes(queryLower) ||
        apt.location.address.toLowerCase().includes(queryLower) ||
        apt.location.neighborhood.toLowerCase().includes(queryLower)
      
      return modeMatch && categoryMatch && ambientsMatch && priceMatch && amenitiesMatch && queryMatch
    })

    // Sorting
    result = [...result].sort((a, b) => {
      if (filters.sortBy === 'menor_precio') return a.price.amount - b.price.amount
      if (filters.sortBy === 'mayor_precio') return b.price.amount - a.price.amount
      return 0
    })

    return result
  }, [apartments, filters])

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="px-4 pt-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto relative z-10">
        <div 
          className="w-full bg-brand-dark rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden relative flex flex-col justify-center min-h-[500px] md:min-h-[600px] pt-12 pb-32 px-6 md:px-16 shadow-2xl"
          style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.6)), url(${heroImg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          <div className="max-w-3xl relative z-10">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
              Descubrí tu <br className="hidden md:block"/> Propiedad Perfecta Hoy
            </h1>
            <p className="text-lg md:text-xl text-white/90 font-medium max-w-xl animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
              Propiedades inmobiliarias exclusivas en venta y alquiler con más de 12+ años de experiencia.
            </p>
          </div>
        </div>

        {/* Floating FilterBar */}
        <div className="absolute left-0 right-0 -bottom-8 md:-bottom-12 px-4 sm:px-6 lg:px-8">
          <FilterBar onFilterChange={setFilters} />
        </div>
      </section>

      {/* Spacing for floating filter */}
      <div className="h-16 md:h-24" />

      {/* 2. STATS SECTION */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Light bg */}
          <div className="bg-brand-bg rounded-3xl p-8 relative overflow-hidden flex flex-col justify-center min-h-[160px] border border-brand-border/40 hover:shadow-xl transition-all duration-300 group">
            <h3 className="text-4xl md:text-5xl font-black text-brand-dark mb-2 group-hover:scale-105 transition-transform origin-left">10 M+</h3>
            <p className="text-brand-gray font-bold text-sm">Clientes Felices</p>
            
            <div className="absolute right-6 top-1/2 -translate-y-1/2 flex -space-x-3">
              <img src="https://i.pravatar.cc/100?img=33" className="w-12 h-12 rounded-full border-2 border-white shadow-sm" alt="avatar" />
              <img src="https://i.pravatar.cc/100?img=47" className="w-12 h-12 rounded-full border-2 border-white shadow-sm" alt="avatar" />
              <img src="https://i.pravatar.cc/100?img=12" className="w-12 h-12 rounded-full border-2 border-white shadow-sm" alt="avatar" />
            </div>
          </div>
          
          {/* Card 2: Image bg */}
          <div 
            className="bg-brand-mid rounded-3xl p-8 relative overflow-hidden flex flex-col justify-end min-h-[160px] shadow-lg group"
            style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }}
          >
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            <h3 className="text-3xl font-black text-white mb-1 relative z-10 group-hover:translate-x-1 transition-transform">12 k+</h3>
            <p className="text-white/90 font-bold text-sm relative z-10">Propiedades Elegantes</p>
            <div className="absolute right-6 bottom-8 w-12 h-6 bg-white/20 backdrop-blur-md rounded-full shadow-sm" />
          </div>

          {/* Card 3: Dark bg */}
          <div className="bg-brand-dark rounded-3xl p-8 relative overflow-hidden flex flex-col justify-center min-h-[160px] shadow-lg">
            <h3 className="text-4xl md:text-5xl font-black text-white mb-2 relative z-10">8+</h3>
            <p className="text-white/70 font-bold text-sm relative z-10">Años de servicio</p>
            <div className="absolute -right-4 -bottom-4 text-7xl font-black text-white/5 tracking-tighter select-none">
              URBAN
            </div>
          </div>
        </div>
      </section>

      {/* 3. CTA: Dream it, Build it */}
      <section className="py-24 overflow-hidden bg-white relative">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Left image */}
          <div className="w-full md:w-[28%] h-72 md:h-[450px] rounded-r-[3rem] overflow-hidden hidden md:block">
            <img src="https://images.unsplash.com/photo-1600607687931-ceeb8c541575?w=800&q=80" alt="House 1" className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" />
          </div>

          {/* Center Text */}
          <div className="w-full md:w-[44%] px-6 flex flex-col items-center text-center">
            <Sparkles className="text-brand-dark mb-8" size={32} />
            <h2 className="text-4xl md:text-5xl lg:text-[54px] text-brand-dark mb-8 leading-tight tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
              Si puedes <span className="italic text-brand font-medium">soñarlo</span>, nosotros podemos <span className="italic font-medium">construirlo</span>.
            </h2>
            <p className="text-brand-mid leading-relaxed mb-10 max-w-lg text-[15px]">
              Adoptamos una perspectiva excepcionalmente personalizada para cada proyecto y así ofrecer espacios deslumbrantes con una función óptima. Reconocidos por nuestra comprensión arquitectónica y diseño experto.
            </p>
            <button className="px-10 py-4 bg-brand-dark text-white rounded-full font-bold hover:bg-brand-hover transition-colors shadow-[0_10px_30px_rgba(0,0,0,0.15)] active:scale-95">
              Ponte en contacto
            </button>
          </div>

          {/* Right image */}
          <div className="w-full md:w-[28%] h-72 md:h-[450px] rounded-l-[3rem] overflow-hidden hidden md:block">
            <img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80" alt="House 2" className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" />
          </div>
        </div>
      </section>

      {/* 4. BENEFITS: Bento Box */}
      <section className="py-24 bg-brand-bg/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-brand-dark mb-4 tracking-tight">Todo lo que necesitas para encontrar tu hogar ideal</h2>
            <p className="text-brand-gray font-medium text-sm md:text-base">Desde la gestión de inmuebles hasta comunicación directa en tiempo real, nuestras herramientas están diseñadas para conectarte.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:h-[550px]">
            {/* Top Left - Wide */}
            <div 
              className="md:col-span-2 rounded-[2.5rem] p-10 relative overflow-hidden flex items-end min-h-[250px] group cursor-pointer"
              style={{ backgroundImage: 'linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.1)), url(https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
              <div className="relative z-10 transform group-hover:-translate-y-2 transition-transform duration-300">
                <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">Atención Personalizada</h3>
                <p className="text-white/80 text-sm max-w-sm">Comunícate instantáneamente con nuestro equipo para resolver tus dudas de manera efectiva.</p>
              </div>
            </div>

            {/* Top Right - Square */}
            <div className="bg-brand-light/60 rounded-[2.5rem] p-10 flex flex-col justify-end min-h-[250px] hover:shadow-xl transition-shadow cursor-pointer group">
              <div className="transform group-hover:-translate-y-2 transition-transform duration-300">
                <h3 className="text-2xl font-bold text-brand-dark mb-2 tracking-tight">Gestión Rápida</h3>
                <p className="text-brand-dark/80 text-sm">Crea, asigna y realiza un seguimiento de todo el proceso legal con facilidad.</p>
              </div>
            </div>

            {/* Bottom Left - Square */}
            <div className="bg-brand rounded-[2.5rem] p-10 flex flex-col justify-end min-h-[250px] hover:shadow-xl transition-shadow cursor-pointer group">
              <div className="transform group-hover:-translate-y-2 transition-transform duration-300">
                <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">Visitas Coordinadas</h3>
                <p className="text-white/90 text-sm">Sincroniza agendas y visita las propiedades en los mejores horarios.</p>
              </div>
            </div>

            {/* Bottom Right - Wide */}
            <div className="md:col-span-2 bg-brand-hover rounded-[2.5rem] p-10 relative overflow-hidden flex flex-col justify-end min-h-[250px] hover:shadow-xl transition-shadow cursor-pointer group">
              <div className="relative z-10 max-w-xs transform group-hover:-translate-y-2 transition-transform duration-300">
                <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">Acompañamiento Continuo</h3>
                <p className="text-white/80 text-sm">Visualiza el progreso de tus trámites e inversiones con un panel claro y amigable.</p>
              </div>
              <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80" alt="Agent" className="absolute right-0 bottom-0 h-[130%] object-cover object-right group-hover:scale-105 transition-transform duration-500" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. APARTMENTS GRID (Existing What We Do) */}
      <section className="py-24 bg-white min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-brand-dark mb-4 tracking-tight">Qué hacemos</h2>
            <div className="w-20 h-1 bg-brand mx-auto rounded-full" />
          </div>

          {/* Toolbar / Info */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 bg-brand-bg/50 p-3 rounded-[2rem] border border-brand-border/50">
             <div className="flex flex-col px-5 py-2">
                <h3 className="text-[17px] font-bold text-brand-dark">
                  {filters.category} en {filters.mode === 'venta' ? 'Venta' : 'Alquiler'}
                </h3>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs font-bold text-brand">{filteredApartments.length} inmuebles encontrados</span>
                </div>
             </div>

             <div className="flex items-center bg-white p-1.5 rounded-[1.5rem] border border-brand-border/40 shadow-sm">
               <button onClick={() => setView('map')} className={`flex items-center gap-2 px-6 py-3 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all ${view === 'map' ? 'bg-brand-dark text-white shadow-md' : 'text-brand-gray hover:text-brand-dark'}`}>
                 <MapIcon size={16} /> Mapa
               </button>
               <button onClick={() => setView('list')} className={`flex items-center gap-2 px-6 py-3 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all ${view === 'list' ? 'bg-brand-dark text-white shadow-md' : 'text-brand-gray hover:text-brand-dark'}`}>
                 <List size={16} /> Lista
               </button>
               <button onClick={() => setView('grid')} className={`flex items-center gap-2 px-6 py-3 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all ${view === 'grid' ? 'bg-brand-dark text-white shadow-md' : 'text-brand-gray hover:text-brand-dark'}`}>
                 <LayoutGrid size={16} /> Grilla
               </button>
             </div>
          </div>

          {/* Grid Content */}
          {view === 'map' ? (
            <div className="w-full h-[600px] bg-brand-bg rounded-[2.5rem] border border-brand-border/50 overflow-hidden relative shadow-inner">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113948.88904791336!2d-65.29749576855469!3d-26.832448376510375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94225d3ad7f30f1d%3A0xf8606cd6590f3544!2sSan%20Miguel%20de%20Tucum%C3%A1n%2C%20Tucum%C3%A1n!5e0!3m2!1ses-419!2sar!4v1715100000000!5m2!1ses-419!2sar" 
                className="w-full h-full border-0"
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
               />
            </div>
          ) : (
            <ApartmentGrid apartments={filteredApartments} view={view} />
          )}
        </div>
      </section>
    </div>
  )
}
