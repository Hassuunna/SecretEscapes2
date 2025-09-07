import { useEffect, useState } from 'react'
import HotelCard from './components/HotelCard'
import Pagination from './components/Pagination'
import SearchBar from './components/SearchBar'
import SkeletonCard from './components/SkeletonCard'
import { useFetchFavouriteHotels } from './hooks/useFetchFavouriteHotel'
import { useHotels } from './hooks/useHotels'

function App() {
  const [search, setSearch] = useState<string | null>(null)
  const [limit, setLimit] = useState<number>(10)
  const [offset, setOffset] = useState<number>(0)
  const { data, isLoading, error } = useHotels(search, { limit, offset })
  const {
    data: favouriteHotels,
    isLoading: isLoadingFavourites,
    error: errorFavourites,
  } = useFetchFavouriteHotels('user-123') // Replace 'user-123' with actual user ID

  useEffect(() => {
    if (!search) {
      setOffset(0)
    }
  }, [search])

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-semibold mb-4">Hotel search</h1>

        <SearchBar onSearch={setSearch} />

        {error && (
          <div className="text-red-600">
            Error: {String((error as Error).message)}
          </div>
        )}

        {isLoading ? (
          <div>
            <div className="mb-4 h-5 bg-gray-200 rounded w-24 animate-pulse" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <SkeletonCard key={index} />
              ))}
            </div>
          </div>
        ) : (
          data && (
            <div>
              {isLoadingFavourites && (
                <div className="mb-4">Loading favourite hotels...</div>
              )}
              {errorFavourites && (
                <div className="text-red-600">
                  Error: {String((errorFavourites as Error)?.message)}
                </div>
              )}
              <div className="mb-4 text-sm text-gray-600">
                Showing {Math.min(offset + 1, data.resultCount ?? 0)} -{' '}
                {Math.min(offset + limit, data.resultCount ?? 0)} of{' '}
                {data.resultCount ?? 0} results
              </div>
              {data.resultCount && data.resultCount > limit && (
                <div className="mb-4">
                  <Pagination
                    totalCount={data.resultCount}
                    limit={limit}
                    offset={offset}
                    onPageChange={setOffset}
                    onLimitChange={setLimit}
                  />
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(data.sales || []).map((s) => (
                  <HotelCard
                    key={s.id}
                    sale={{
                      ...s,
                      isFavourite:
                        favouriteHotels?.hotelIds?.includes(s.id!) || false,
                    }}
                  />
                ))}
              </div>
            </div>
          )
        )}
      </div>
    </div>
  )
}

export default App
