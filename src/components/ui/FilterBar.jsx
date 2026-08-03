import { useState, useEffect } from 'react'
import { Search, ChevronDown, SlidersHorizontal, BedDouble, Check, Sparkles, DollarSign, X, MapPin } from 'lucide-react'

const categories = [
  'Todos los tipos',
  'Departamentos',
  'Casas',
  'PH',
  'Duplex',
  'Lofts',
  'Oficinas',
  'Consultorios',
  'Locales',
  'Galpones',
  'Depósitos',
  'Terrenos',
  'Lotes',
  'Campos',
  'Quintas',
  'Chacras',
  'Barrios Cerrados',
  'Emprendimientos',
  'Edificios en Block',
  'Fondos de Comercio',
  'Cocheras',
  'Hoteles'
]

const ambientOptions = [
  { value: 'todos', label: 'Todos' },
  { value: '0', label: 'Monoambiente' },
  { value: '1', label: '1 Dormitorio' },
  { value: '2', label: '2 Dormitorios' },
  { value: '3', label: '3 Dormitorios' },
  { value: '4+', label: '4+ Dormitorios' }
]

const amenityOptions = [
  { id: 'cochera', label: 'Cochera' },
  { id: 'pileta', label: 'Pileta' },
  { id: 'parrilla', label: 'Parrilla' },
  { id: 'quincho', label: 'Quincho' },
  { id: 'seguridad', label: 'Seguridad' },
  { id: 'balcon', label: 'Balcón' },
  { id: 'patio', label: 'Patio' },
  { id: 'gimnasio', label: 'Gimnasio' },
  { id: 'sum', label: 'SUM' }
]

export default function FilterBar({ onFilterChange }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [mode, setMode] = useState('venta')
  const [category, setCategory] = useState('Todos los tipos')
  const [ambients, setAmbients] = useState('todos')
  const [sortBy, setSortBy] = useState('recientes')
  const [query, setQuery] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [currency, setCurrency] = useState('USD')
  const [selectedAmenities, setSelectedAmenities] = useState([])
  const [showAdvanced, setShowAdvanced] = useState(false)

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  const toggleAmenity = (id) => {
    setSelectedAmenities(prev => 
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    )
  }

  const handleSearch = () => {
    onFilterChange({
      mode,
      category,
      ambients,
      sortBy,
      query,
      minPrice,
      maxPrice,
      currency,
      amenities: selectedAmenities
    })
    setShowAdvanced(false)
    setIsMobileMenuOpen(false)
  }

  const activeFiltersCount = selectedAmenities.length + (minPrice ? 1 : 0) + (maxPrice ? 1 : 0) + (ambients !== 'todos' ? 1 : 0)

  return (
    <div className="w-full relative z-50">
      
      {/* DESKTOP VIEW: The Urban Floating Pill */}
      <div className="hidden md:block bg-white rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.08)] p-3 w-full max-w-5xl mx-auto border border-brand-border/30 relative">
        
        {/* Tabs inside */}
        <div className="flex items-center gap-8 mb-2 px-8 pt-3">
          <button 
            onClick={() => setMode('venta')} 
            className={`text-[15px] font-bold pb-2 transition-all relative ${mode === 'venta' ? 'text-brand-dark' : 'text-brand-gray hover:text-brand-dark'}`}
          >
            Comprar
            {mode === 'venta' && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-1 bg-brand-dark rounded-full" />}
          </button>
          <button 
            onClick={() => setMode('alquiler')} 
            className={`text-[15px] font-bold pb-2 transition-all relative ${mode === 'alquiler' ? 'text-brand-dark' : 'text-brand-gray hover:text-brand-dark'}`}
          >
            Alquilar
            {mode === 'alquiler' && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-1 bg-brand-dark rounded-full" />}
          </button>
        </div>
        
        {/* Inputs Row */}
        <div className="flex items-center pb-2">
          {/* Location */}
          <div className="flex-1 px-8 border-r border-brand-border/60">
            <label className="block text-[11px] font-bold text-brand-gray uppercase tracking-[0.1em] mb-1.5">Ubicación</label>
            <input 
              type="text" 
              className="w-full text-base font-semibold text-brand-dark outline-none placeholder:text-brand-light placeholder:font-normal bg-transparent" 
              placeholder="Barrio o ciudad..." 
              value={query} 
              onChange={e => setQuery(e.target.value)} 
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
            />
          </div>

          {/* Type */}
          <div className="flex-1 px-8 border-r border-brand-border/60 relative group">
            <label className="block text-[11px] font-bold text-brand-gray uppercase tracking-[0.1em] mb-1.5">Tipo de Propiedad</label>
            <select 
              className="w-full text-base font-semibold text-brand-dark outline-none appearance-none cursor-pointer bg-transparent group-hover:text-brand transition-colors" 
              value={category} 
              onChange={e => setCategory(e.target.value)}
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <ChevronDown size={16} className="absolute right-8 top-1/2 text-brand-gray group-hover:text-brand transition-colors pointer-events-none" />
          </div>

          {/* Advanced/Price */}
          <div className="flex-1 px-8 relative">
            <label className="block text-[11px] font-bold text-brand-gray uppercase tracking-[0.1em] mb-1.5">Más Filtros</label>
            <button 
              onClick={() => setShowAdvanced(!showAdvanced)} 
              className="flex items-center justify-between w-full text-base font-semibold outline-none group"
            >
              <span className={activeFiltersCount > 0 ? "text-brand" : "text-brand-dark group-hover:text-brand transition-colors"}>
                Precio, Ambientes... {activeFiltersCount > 0 && `(${activeFiltersCount})`}
              </span>
              <ChevronDown size={16} className={`transition-transform duration-300 ${showAdvanced ? 'rotate-180 text-brand' : 'text-brand-gray group-hover:text-brand'}`} />
            </button>
          </div>

          {/* Search Btn */}
          <div className="pl-4 pr-1">
            <button 
              onClick={handleSearch} 
              className="h-14 px-8 bg-brand-dark text-white rounded-full flex items-center gap-2 font-bold hover:bg-black transition-all shadow-lg hover:shadow-xl active:scale-95 shrink-0"
            >
              <Search size={18} /> Buscar
            </button>
          </div>
        </div>

        {/* Advanced Filters Dropdown */}
        {showAdvanced && (
          <div className="absolute top-[calc(100%+16px)] left-1/2 -translate-x-1/2 w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-brand-border/40 p-8 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="grid grid-cols-2 gap-10">
              
              {/* Left col */}
              <div className="space-y-8">
                <div>
                  <div className="flex items-center gap-2 text-brand-dark font-black text-xs uppercase tracking-widest mb-4"><DollarSign size={16} /> Rango de Precio</div>
                  <div className="flex gap-3">
                    <select value={currency} onChange={e => setCurrency(e.target.value)} className="h-12 px-4 rounded-xl border border-brand-border bg-brand-bg/50 text-sm font-bold outline-none cursor-pointer">
                      <option value="USD">USD</option><option value="ARS">ARS</option>
                    </select>
                    <input type="number" placeholder="Mínimo" className="w-full h-12 px-4 rounded-xl border border-brand-border text-sm font-semibold outline-none focus:border-brand-dark transition-colors" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
                    <input type="number" placeholder="Máximo" className="w-full h-12 px-4 rounded-xl border border-brand-border text-sm font-semibold outline-none focus:border-brand-dark transition-colors" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-brand-dark font-black text-xs uppercase tracking-widest mb-4"><BedDouble size={16} /> Ambientes</div>
                  <div className="grid grid-cols-3 gap-2">
                    {ambientOptions.map(opt => (
                      <button 
                        key={opt.value}
                        onClick={() => setAmbients(opt.value)}
                        className={`py-2 rounded-lg border font-bold text-xs uppercase transition-all ${ambients === opt.value ? 'bg-brand-dark text-white border-brand-dark' : 'bg-white text-brand-dark border-brand-border hover:border-brand-dark/30'}`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right col */}
              <div>
                <div className="flex items-center gap-2 text-brand-dark font-black text-xs uppercase tracking-widest mb-4"><Sparkles size={16} /> Características</div>
                <div className="grid grid-cols-2 gap-2">
                  {amenityOptions.map(amenity => (
                    <button 
                      key={amenity.id} 
                      onClick={() => toggleAmenity(amenity.id)} 
                      className={`flex items-center justify-between p-3 rounded-xl border text-[13px] font-semibold transition-all ${selectedAmenities.includes(amenity.id) ? 'bg-brand-dark text-white border-brand-dark' : 'bg-white text-brand-dark border-brand-border hover:border-brand-dark/30'}`}
                    >
                      {amenity.label} 
                      {selectedAmenities.includes(amenity.id) && <Check size={14} />}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-10 pt-6 border-t border-brand-border/50">
              <button 
                onClick={() => { setSelectedAmenities([]); setMinPrice(''); setMaxPrice(''); setAmbients('todos'); handleSearch(); }} 
                className="px-8 py-3.5 bg-brand-bg text-brand-dark rounded-xl text-xs font-black uppercase tracking-widest hover:bg-brand-border/50 transition-colors"
              >
                Limpiar Filtros
              </button>
              <button 
                onClick={handleSearch} 
                className="flex-1 py-3.5 bg-brand-dark text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-black transition-colors"
              >
                Aplicar y Buscar
              </button>
            </div>
          </div>
        )}
      </div>

      {/* MOBILE VIEW: Compact Search Bar */}
      <div className="md:hidden flex items-center gap-3 px-4 py-2">
        <div 
          onClick={() => setIsMobileMenuOpen(true)}
          className="flex-1 flex items-center gap-3 bg-white border border-brand-border/60 shadow-[0_8px_20px_rgba(0,0,0,0.06)] rounded-full px-5 py-4 cursor-pointer hover:shadow-[0_8px_25px_rgba(0,0,0,0.1)] transition-all"
        >
          <Search size={18} className="text-brand-dark" />
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase text-brand-dark tracking-widest">{mode} • {category}</span>
            <span className="text-sm font-medium text-brand-gray truncate">
              {query || "¿A dónde quieres mudarte?"}
            </span>
          </div>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(true)}
          className="w-14 h-14 bg-brand-dark border-none rounded-full flex items-center justify-center text-white shadow-lg relative shrink-0 active:scale-95 transition-transform"
        >
          <SlidersHorizontal size={22} />
          {activeFiltersCount > 0 && (
            <span className="absolute top-0 right-0 w-5 h-5 bg-brand text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-brand-dark">
              {activeFiltersCount}
            </span>
          )}
        </button>
      </div>

      {/* MOBILE FULL-SCREEN MODAL */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-white z-[100] flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300">
          <div className="flex items-center justify-between p-6 border-b border-brand-border">
            <h2 className="text-xl font-black text-brand-dark uppercase tracking-tight">Filtros</h2>
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-brand-bg rounded-full text-brand-dark"><X size={24} /></button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-10 pb-32">
            
            <section>
              <div className="text-[10px] font-black text-brand-gray uppercase tracking-widest mb-4">Operación</div>
              <div className="grid grid-cols-2 gap-3">
                {['venta', 'alquiler'].map(m => (
                  <button 
                    key={m}
                    onClick={() => setMode(m)}
                    className={`py-4 rounded-2xl border-2 font-bold uppercase text-xs transition-all ${mode === m ? 'border-brand-dark bg-brand-dark text-white' : 'border-brand-border text-brand-gray'}`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </section>

            <section>
              <div className="text-[10px] font-black text-brand-gray uppercase tracking-widest mb-4">Tipo de Propiedad</div>
              <div className="relative">
                <select 
                  value={category} 
                  onChange={e => setCategory(e.target.value)}
                  className="w-full p-4 rounded-2xl border-2 border-brand-border bg-white font-bold text-sm outline-none appearance-none"
                >
                  {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-gray" />
              </div>
            </section>

            <section>
              <div className="text-[10px] font-black text-brand-gray uppercase tracking-widest mb-4">Ubicación</div>
              <div className="relative">
                  <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark" />
                  <input 
                  type="text" 
                  placeholder="Barrio, calle, etc..."
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-brand-border bg-white font-bold text-sm outline-none focus:border-brand-dark"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  />
              </div>
            </section>

            <section>
              <div className="text-[10px] font-black text-brand-gray uppercase tracking-widest mb-4">Ambientes</div>
              <div className="grid grid-cols-3 gap-2">
                {ambientOptions.map(opt => (
                  <button 
                    key={opt.value}
                    onClick={() => setAmbients(opt.value)}
                    className={`py-3 rounded-xl border font-bold text-[10px] uppercase transition-all ${ambients === opt.value ? 'bg-brand-dark text-white border-brand-dark' : 'bg-white text-brand-dark border-brand-border'}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </section>

            <section>
              <div className="text-[10px] font-black text-brand-gray uppercase tracking-widest mb-4">Rango de Precio ({currency})</div>
              <div className="flex gap-4">
                  <input type="number" placeholder="Min" className="flex-1 p-4 rounded-2xl border-2 border-brand-border font-bold text-sm" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
                  <input type="number" placeholder="Max" className="flex-1 p-4 rounded-2xl border-2 border-brand-border font-bold text-sm" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                  {['USD', 'ARS'].map(c => (
                    <button key={c} onClick={() => setCurrency(c)} className={`py-3 rounded-xl border text-[11px] font-bold ${currency === c ? 'bg-brand-dark text-white border-brand-dark' : 'bg-white text-brand-gray border-brand-border'}`}>{c}</button>
                  ))}
              </div>
            </section>

            <section>
              <div className="text-[10px] font-black text-brand-gray uppercase tracking-widest mb-4">Características</div>
              <div className="grid grid-cols-2 gap-2">
                  {amenityOptions.map(amenity => (
                    <button key={amenity.id} onClick={() => toggleAmenity(amenity.id)} className={`p-3 rounded-xl border font-bold text-[11px] flex justify-between items-center ${selectedAmenities.includes(amenity.id) ? 'bg-brand-dark text-white border-brand-dark' : 'bg-white text-brand-dark border-brand-border'}`}>{amenity.label} {selectedAmenities.includes(amenity.id) && <Check size={14} />}</button>
                  ))}
              </div>
            </section>

          </div>

          <div className="p-6 bg-white border-t border-brand-border shadow-[0_-10px_20px_rgba(0,0,0,0.05)]">
              <button 
              onClick={handleSearch}
              className="w-full py-5 bg-brand-dark text-white font-black rounded-full shadow-xl shadow-brand-dark/20 uppercase tracking-[0.2em] text-sm active:scale-95 transition-all"
              >
                Ver Resultados
              </button>
          </div>
        </div>
      )}

    </div>
  )
}
