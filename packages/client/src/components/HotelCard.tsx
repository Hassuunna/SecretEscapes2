import { useUpdateFavouriteHotels as useToggleFavouriteHotels } from '@/hooks/useUpdateFavouriteHotel'
import { useUserStore } from '@/stores/useUserStore'
import ImageSlider from './ImageSlider'

type Sale = {
  id?: string
  editorial?: { title?: string; destinationName?: string }
  photos?: Array<{ url?: string }>
  prices?: Array<{ leadRate?: { forDisplay?: string } }>
  isFavourite?: boolean
}

export default function HotelCard({ sale }: { sale: Sale }) {
  const title = sale.editorial?.title || 'Untitled'
  const destination = sale.editorial?.destinationName || ''
  const price = sale.prices && sale.prices[0]?.leadRate?.forDisplay
  const { user, favourites, toggleFavourite } = useUserStore()
  const isFav = favourites.includes(sale.id!)

  const { isPending, mutate } = useToggleFavouriteHotels()

  const handleClick = () => {
    if (!user) return

    const wasFav = isFav // snapshot BEFORE toggling
    toggleFavourite(sale.id!) // optimistic toggle

    mutate(
      {
        userId: user.id,
        hotelId: sale.id!,
      },
      {
        onError: () => {
          // rollback: reset to original
          if (wasFav) {
            // it was favourite, so make sure it stays favourite
            useUserStore
              .getState()
              .setFavourites([...useUserStore.getState().favourites, sale.id!])
          } else {
            // it wasn’t favourite, so remove it
            useUserStore
              .getState()
              .setFavourites(
                useUserStore
                  .getState()
                  .favourites.filter((id) => id !== sale.id),
              )
          }
        },
      },
    )
  }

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
        {/* heart icon to favourite and unfavourite */}

        <button
          onClick={handleClick}
          disabled={isPending}
          className={`self-end p-2 rounded-full transition-colors ${
            isFav ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-400'
          } ${isPending ? 'animate-pulse' : ''}`}
          aria-label={isFav ? 'Remove from favourites' : 'Add to favourites'}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill={isFav ? 'currentColor' : 'none'}
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>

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
