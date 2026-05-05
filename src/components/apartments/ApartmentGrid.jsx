import ApartmentCard from './ApartmentCard'

export default function ApartmentGrid({ apartments, view = 'grid' }) {
  if (apartments.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-brand-gray text-lg">No se encontraron departamentos con estos filtros.</p>
      </div>
    )
  }

  if (view === 'list') {
    return (
      <div className="flex flex-col gap-6">
        {apartments.map((apartment) => (
          <ApartmentCard key={apartment.id} apartment={apartment} view="list" />
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {apartments.map((apartment) => (
        <ApartmentCard key={apartment.id} apartment={apartment} view="grid" />
      ))}
    </div>
  )
}
