import { useQuery } from '@tanstack/react-query'

type FavouriteHotels = {
  hotelIds: string[]
}

const fetchFavouriteHotels = async (userId: string) => {
  const response = await fetch(
    'http://localhost:3000/favourites?userId=' + userId,
  ) // Assuming backend runs on port 3000
  if (!response.ok) {
    throw new Error('Network response was not ok')
  }
  return response.json() as Promise<FavouriteHotels>
}

export const useFetchFavouriteHotels = (userId: string) => {
  return useQuery({
    queryKey: [userId, 'favouriteHotels'],
    queryFn: () => fetchFavouriteHotels(userId),
  })
}
