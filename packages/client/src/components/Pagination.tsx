import React from 'react'

interface PaginationProps {
  totalCount: number // total items
  limit: number // items per page
  offset: number // current offset
  onPageChange: (newOffset: number) => void
  onLimitChange: (newLimit: number) => void
}

const Pagination: React.FC<PaginationProps> = ({
  totalCount,
  limit,
  offset,
  onPageChange,
  onLimitChange,
}) => {
  const totalPages = Math.ceil(totalCount / limit)
  const currentPage = Math.floor(offset / limit) + 1

  const getPageNumbers = () => {
    if (totalPages <= 6) {
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    }

    if (currentPage <= 3) {
      return [1, 2, 3, 4, '...', totalPages]
    }

    if (currentPage >= totalPages - 2) {
      return [
        1,
        '...',
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ]
    }

    return [
      1,
      '...',
      currentPage - 1,
      currentPage,
      currentPage + 1,
      '...',
      totalPages,
    ]
  }

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      {/* Limit Switcher */}
      <div className="flex items-center gap-2">
        <label htmlFor="limit" className="text-sm text-gray-700">
          Items per page:
        </label>
        <select
          id="limit"
          value={limit}
          onChange={(e) => {
            const newLimit = Number(e.target.value)
            onLimitChange(newLimit)
            onPageChange(0) // reset to first page
          }}
          className="border rounded px-2 py-1 text-sm"
        >
          {[10, 20, 50, 100].map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>

      {/* Page Navigation */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(Math.max(0, offset - limit))}
          disabled={offset === 0}
          className="px-3 py-1 bg-blue-500 text-white rounded disabled:bg-gray-300"
        >
          Previous
        </button>

        {getPageNumbers().map((page, idx) =>
          page === '...' ? (
            <span key={`ellipsis-${idx}`} className="px-3 py-1">
              ...
            </span>
          ) : (
            <button
              key={page}
              onClick={() => onPageChange((+page - 1) * limit)}
              disabled={page === currentPage}
              className={`px-3 py-1 rounded ${
                page === currentPage
                  ? 'bg-blue-500 text-white cursor-default'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {page}
            </button>
          ),
        )}

        <button
          onClick={() =>
            onPageChange(offset + limit < totalCount ? offset + limit : offset)
          }
          disabled={offset + limit >= totalCount}
          className="px-3 py-1 bg-blue-500 text-white rounded disabled:bg-gray-300"
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default Pagination
