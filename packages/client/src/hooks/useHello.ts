import { useQuery } from '@tanstack/react-query'

const fetchHello = async () => {
  const response = await fetch('http://localhost:3000/hello') // Assuming backend runs on port 3000
  if (!response.ok) {
    throw new Error('Network response was not ok')
  }
  return response.text()
}

export const useHello = () => {
  return useQuery({
    queryKey: ['hello'],
    queryFn: fetchHello,
  })
}
