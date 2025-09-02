import { useHello } from './hooks/useHello'

function App() {
  const { data, isLoading, error } = useHello()

  if (isLoading)
    return (
      <div className="flex items-center justify-center min-h-screen">
        Loading...
      </div>
    )
  if (error)
    return (
      <div className="flex items-center justify-center min-h-screen">
        An error occurred: {error.message}
      </div>
    )

  return (
    <div className="flex items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold text-gray-800">{data}</h1>
    </div>
  )
}

export default App
