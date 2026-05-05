import { Wifi, Wind, Flame, WashingMachine, TreePine, Shield, Users, Package, Mountain, Dumbbell, Waves, Utensils, Car, Star } from 'lucide-react'

const AMENITY_MAP = {
  wifi: { label: 'WiFi', icon: Wifi },
  aire_acondicionado: { label: 'Aire acondicionado', icon: Wind },
  calefaccion: { label: 'Calefacción', icon: Flame },
  lavarropas: { label: 'Lavarropas', icon: WashingMachine },
  balcon: { label: 'Balcón', icon: Mountain },
  seguridad_24h: { label: 'Seguridad 24hs', icon: Shield },
  sum: { label: 'SUM', icon: Users },
  baulera: { label: 'Baulera', icon: Package },
  gimnasio: { label: 'Gimnasio', icon: Dumbbell },
  pileta: { label: 'Pileta', icon: Waves },
  terraza: { label: 'Terraza', icon: Mountain },
  jardin: { label: 'Jardín', icon: TreePine },
  parrilla: { label: 'Parrilla', icon: Utensils },
  cochera: { label: 'Cochera', icon: Car },
}

export default function ApartmentAmenities({ amenities }) {
  return (
    <div>
      <h3 className="text-xl font-semibold text-brand-dark mb-5">Equipación e instalaciones</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {amenities.map(key => {
          const item = AMENITY_MAP[key]
          if (!item) return null
          const Icon = item.icon
          return (
            <div
              key={key}
              className="flex items-center gap-3 p-3.5 rounded-xl border border-brand-border bg-brand-bg hover:border-brand-dark hover:bg-white transition-all group"
            >
              <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center shadow-sm group-hover:bg-brand transition-colors border border-brand-border group-hover:border-brand">
                <Icon size={16} className="text-brand-mid group-hover:text-white transition-colors" />
              </div>
              <span className="text-sm font-medium text-brand-mid">{item.label}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
