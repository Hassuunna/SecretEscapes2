import { useQuery } from '@tanstack/react-query'

const GRAPHQL_URL = 'https://sparrow-staging.escapes.tech/graphql'

const QUERY = `
query SaleSearch($DESTINATION: String!, $LIMIT: Int!, $OFFSET: Int!) {
  saleSearch(query: $DESTINATION, travelTypes: "HOTEL_ONLY") {
    resultCount
    sales(limit: $LIMIT, offset: $OFFSET) {
      id
      editorial {
        title
        destinationName
      }
      photos(limit: 3) { url }
      prices { leadRate { forDisplay } }
    }
  }
}
`

type PaginationParams = {
  limit: number
  offset: number
}

type RawResponse = {
  data?: {
    saleSearch?: {
      resultCount?: number
      sales?: Array<{
        id?: string
        editorial?: { title?: string; destinationName?: string }
        photos?: Array<{ url?: string }>
        prices?: Array<{ leadRate?: { forDisplay?: string } }>
      }>
    }
  }
  errors?: Array<{ message: string }>
}

async function fetchHotels(
  destination: string,
  pagination?: Partial<PaginationParams>,
) {
  const { limit, offset } = pagination || {
    limit: 10,
    offset: 0,
  }

  const res = await fetch(GRAPHQL_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: QUERY,
      variables: {
        DESTINATION: destination,
        LIMIT: limit,
        OFFSET: offset,
      },
    }),
    // No credentials; hitting 3rd-party staging endpoint
  })

  if (!res.ok) throw new Error(`Network error: ${res.status}`)

  const json: RawResponse = await res.json()
  if (json.errors && json.errors.length) {
    throw new Error(json.errors.map((e) => e.message).join(', '))
  }

  return json.data?.saleSearch ?? { resultCount: 0, sales: [] }
}

export const useHotels = (
  destination: string | null,
  paginationParams: {
    limit: number
    offset: number
  },
) => {
  return useQuery({
    queryKey: ['hotels', destination, paginationParams],
    queryFn: () =>
      fetchHotels(destination || '', {
        limit: paginationParams.limit,
        offset: paginationParams.offset,
      }),
    // enabled: !!destination && destination.trim().length > 0,
    staleTime: 1000 * 60 * 2, // 2 minutes
    retry: 1,
  })
}

export type HotelsResponse = Awaited<ReturnType<typeof fetchHotels>>
