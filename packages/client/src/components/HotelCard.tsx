import ImageSlider from './ImageSlider'

type Sale = {
  id?: string
  editorial?: { title?: string; destinationName?: string }
  photos?: Array<{ url?: string }>
  prices?: Array<{ leadRate?: { forDisplay?: string } }>
}

export default function HotelCard({ sale }: { sale: Sale }) {
  const title = sale.editorial?.title || 'Untitled'
  const destination = sale.editorial?.destinationName || ''
  const price = sale.prices && sale.prices[0]?.leadRate?.forDisplay

  return (
    <article className="bg-white shadow rounded overflow-hidden grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="md:col-span-1 p-0">
        <ImageSlider photos={sale.photos} />
      </div>

      <div className="md:col-span-2 p-4 flex flex-col justify-between">
        <div>
          <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-1">
            {title}
          </h2>
          {destination && (
            <div className="text-sm md:text-base text-gray-500 mb-2">
              {destination}
            </div>
          )}
          <div className="text-sm text-gray-600">
            {/* description placeholder (expand if API provides one) */}
          </div>
        </div>
        {price && (
          <div className="mt-4 flex items-center justify-between">
            <div className="text-sm text-gray-500">From</div>
            <div className="text-xl md:text-2xl font-extrabold text-blue-600">
              {price ?? '—'}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
