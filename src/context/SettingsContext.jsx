import { createContext, useContext, useState, useEffect } from 'react'

const SettingsContext = createContext()

const DEFAULT_SETTINGS = {
  siteName: 'ClickHouse',
  siteTagline: 'Propiedades exclusivas en Tucumán',
  contactPhone: '5493810000000',
  contactEmail: 'contacto@clickhouse.com',
  ownerName: 'Martín Rodríguez',
  ownerBio: 'Soy propietario y administrador de 10 departamentos exclusivos en Tucumán. Mi objetivo es brindar una experiencia de alojamiento y alquiler directa, sin intermediarios, con la máxima transparencia y calidad humana.',
  ownerPhoto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
  socialLinks: {
    instagram: 'https://instagram.com/clickhouse',
    facebook: 'https://facebook.com/clickhouse'
  },
  colors: {
    brand: '#df002d',
    brandDark: '#1a1a1a'
  }
}

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('clickhouse_settings')
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS
  })

  useEffect(() => {
    localStorage.setItem('clickhouse_settings', JSON.stringify(settings))
    // Apply CSS variables dynamically
    document.documentElement.style.setProperty('--color-brand', settings.colors.brand)
    document.documentElement.style.setProperty('--color-brand-dark', settings.colors.brandDark)
  }, [settings])

  const updateSettings = (newSettings) => {
    setSettings(prev => ({ ...prev, ...newSettings }))
  }

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  )
}

export const useSettings = () => {
  const context = useContext(SettingsContext)
  if (!context) throw new Error('useSettings must be used within a SettingsProvider')
  return context
}
