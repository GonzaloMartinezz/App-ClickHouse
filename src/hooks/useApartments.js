import { useState, useMemo } from 'react'
import { useApartments as useApartmentContext } from '../context/ApartmentContext'

export default function useApartments() {
  const { apartments: rawData } = useApartmentContext()
  const [filter, setFilter] = useState('todos')
  const [sortBy, setSortBy] = useState('default')
  const [bedrooms, setBedrooms] = useState('todos')

  const filtered = useMemo(() => {
    let result = [...rawData]

    if (filter !== 'todos') {
      result = result.filter(a => a.type === filter)
    }
    if (bedrooms !== 'todos') {
      if (bedrooms === '3+') {
        result = result.filter(a => a.specs.bedrooms >= 3)
      } else {
        result = result.filter(a => a.specs.bedrooms === Number(bedrooms))
      }
    }

    if (sortBy === 'precio_asc') {
      result.sort((a, b) => a.price.amount - b.price.amount)
    } else if (sortBy === 'precio_desc') {
      result.sort((a, b) => b.price.amount - a.price.amount)
    } else {
      result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }

    return result
  }, [rawData, filter, sortBy, bedrooms])

  return { apartments: filtered, filter, setFilter, sortBy, setSortBy, bedrooms, setBedrooms }
}
