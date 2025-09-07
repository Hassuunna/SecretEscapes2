export default function SkeletonCard() {
  return (
    <article className="bg-white shadow rounded overflow-hidden grid grid-cols-1 md:grid-cols-3 gap-4 animate-pulse">
      <div className="md:col-span-1 aspect-[4/3] bg-gray-200" />
      <div className="md:col-span-2 p-6 flex flex-col gap-4">
        <div className="space-y-3">
          <div className="h-6 bg-gray-200 rounded w-3/4" />
          <div className="h-4 bg-gray-200 rounded w-1/4" />
        </div>
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded w-1/2" />
          <div className="h-4 bg-gray-200 rounded w-1/3" />
        </div>
      </div>
    </article>
  )
}
