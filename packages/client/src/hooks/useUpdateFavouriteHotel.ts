import { useMutation, useQueryClient } from '@tanstack/react-query'

const toggleFavouriteHotel = async (
  userId: string,
  hotelId: string,
  // isFavouriteState: boolean,
) => {
  const response = await fetch('http://localhost:3000/favourites/toggle', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, hotelId }),
  })

  if (!response.ok) {
    throw new Error('Network response was not ok')
  }
  return response.json()
}

export const useUpdateFavouriteHotels = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ userId, hotelId }: { userId: string; hotelId: string }) =>
      toggleFavouriteHotel(userId, hotelId),
    onSuccess: () => {
      // invalidate favourites query if you have one
      queryClient.invalidateQueries({ queryKey: ['favourites'] })
    },
  })
}
