import { useState, useMemo } from 'react'
import FilterBar from '../components/ui/FilterBar'
import ApartmentGrid from '../components/apartments/ApartmentGrid'
import useApartments from '../hooks/useApartments'
import HomeLoginSection from '../components/auth/HomeLoginSection'
import { LayoutGrid, List, Map as MapIcon } from 'lucide-react'

export default function HomePage() {
  const { apartments } = useApartments()
  const [view, setView] = useState('grid') // 'grid' | 'list' | 'map'
  
  // Filters state
  const [filters, setFilters] = useState({
    mode: 'venta',
    category: 'Departamentos',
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
      const aptCurrency = apt.price.currency // e.g. "USD" or "$"

      // Simplify currency check: if filter is USD and apt is USD (or vice versa)
      // For now, we only filter if currencies match or if one is missing
      const currencyMatch = !filters.currency || aptCurrency === filters.currency || (filters.currency === 'USD' && aptCurrency === '$')
      
      if (currencyMatch) {
        if (filters.minPrice && aptPrice < parseInt(filters.minPrice)) priceMatch = false
        if (filters.maxPrice && aptPrice > parseInt(filters.maxPrice)) priceMatch = false
      } else {
        // If searching in different currency, we hide it for safety or implement conversion (not now)
        if (filters.minPrice || filters.maxPrice) priceMatch = false
      }

      // Amenities match
      let amenitiesMatch = true
      if (filters.amenities.length > 0) {
        // Our mock data doesn't have an amenities array yet, so we assume it fails if filters are active
        // unless it's a generic match. For now, we'll let it pass if no amenities defined in data.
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
    <>
      {/* Search/Filter Bar */}
      <FilterBar onFilterChange={setFilters} />

      {/* Toolbar / Info */}
      <section className="bg-white py-4 border-b border-brand-border sticky top-16 md:top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Results Info */}
            <div className="flex flex-col">
               <h1 className="text-xl font-bold text-brand-dark">
                 {filters.category} en {filters.mode === 'venta' ? 'Venta' : 'Alquiler'} en Tucumán
               </h1>
               <div className="flex items-center gap-2 mt-1">
                 <span className="text-sm font-bold text-brand">{filteredApartments.length} inmuebles</span>
                 <span className="text-brand-border text-xs">|</span>
                 <span className="text-[10px] font-bold text-brand-gray uppercase tracking-widest">
                   Orden: {filters.sortBy.replace('_', ' ')}
                 </span>
               </div>
            </div>

            {/* View Toggles */}
            <div className="flex items-center bg-brand-bg/50 p-1 rounded-xl border border-brand-border">
              <button 
                onClick={() => setView('map')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${
                  view === 'map' ? 'bg-white text-brand shadow-sm' : 'text-brand-gray hover:text-brand-dark'
                }`}
              >
                <MapIcon size={14} /> Mapa
              </button>
              <button 
                onClick={() => setView('list')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${
                  view === 'list' ? 'bg-white text-brand shadow-sm' : 'text-brand-gray hover:text-brand-dark'
                }`}
              >
                <List size={14} /> Lista
              </button>
              <button 
                onClick={() => setView('grid')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${
                  view === 'grid' ? 'bg-white text-brand shadow-sm' : 'text-brand-gray hover:text-brand-dark'
                }`}
              >
                <LayoutGrid size={14} /> Grilla
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 bg-brand-bg/20 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {view === 'map' ? (
            <div className="w-full h-[600px] bg-white rounded-3xl border border-brand-border overflow-hidden relative shadow-inner">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113948.88904791336!2d-65.29749576855469!3d-26.832448376510375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94225d3ad7f30f1d%3A0xf8606cd6590f3544!2sSan%20Miguel%20de%20Tucum%C3%A1n%2C%20Tucum%C3%A1n!5e0!3m2!1ses-419!2sar!4v1715100000000!5m2!1ses-419!2sar" 
                className="w-full h-full border-0"
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
               />
               <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-brand-border shadow-xl max-w-xs">
                  <h3 className="font-bold text-brand-dark mb-1">Vista de Mapa</h3>
                  <p className="text-xs text-brand-gray leading-relaxed mb-3">
                    Explorá las {filteredApartments.length} propiedades disponibles en el mapa.
                  </p>
                  <button 
                    onClick={() => setView('grid')}
                    className="w-full py-2 bg-brand text-white rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-brand-hover transition-all"
                  >
                    Volver a Grilla
                  </button>
               </div>
            </div>
          ) : (
            <ApartmentGrid apartments={filteredApartments} view={view} />
          )}
        </div>
      </section>

      <HomeLoginSection />
    </>
  )
}
