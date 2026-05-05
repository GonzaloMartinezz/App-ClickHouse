import { createContext, useContext, useState, useEffect } from 'react'
import { apartments as initialData } from '../data/apartments'

const ApartmentContext = createContext()

export function ApartmentProvider({ children }) {
  const [apartments, setApartments] = useState(() => {
    const saved = localStorage.getItem('clickhouse_properties')
    return saved ? JSON.parse(saved) : initialData
  })

  useEffect(() => {
    localStorage.setItem('clickhouse_properties', JSON.stringify(apartments))
  }, [apartments])

  const addApartment = (newApt) => {
    setApartments(prev => [
      { ...newApt, id: `apt-${Date.now()}` },
      ...prev
    ])
  }

  const updateApartment = (id, updatedApt) => {
    setApartments(prev => prev.map(apt => apt.id === id ? { ...apt, ...updatedApt } : apt))
  }

  const deleteApartment = (id) => {
    if (window.confirm('¿Estás seguro de que querés eliminar esta propiedad?')) {
      setApartments(prev => prev.filter(apt => apt.id !== id))
    }
  }

  return (
    <ApartmentContext.Provider value={{ apartments, addApartment, updateApartment, deleteApartment }}>
      {children}
    </ApartmentContext.Provider>
  )
}

export const useApartments = () => {
  const context = useContext(ApartmentContext)
  if (!context) throw new Error('useApartments must be used within an ApartmentProvider')
  return context
}
