import { useState } from 'react'

type Photo = { url?: string }

export default function ImageSlider({ photos }: { photos?: Photo[] }) {
  const images = (photos || []).filter((p) => !!p?.url) as Photo[]
  const len = images.length
  const [index, setIndex] = useState(0)

  if (len === 0) {
    return (
      <div className="w-full h-40 bg-gray-100 flex items-center justify-center text-gray-400 rounded">
        No image
      </div>
    )
  }

  const prev = () => setIndex((i) => (i - 1 + len) % len)
  const next = () => setIndex((i) => (i + 1) % len)

  return (
    <div className="relative w-full">
      <div className="w-full h-40 md:h-48 rounded-tl rounded-bl overflow-hidden bg-gray-100">
        <img
          src={images[index].url}
          alt={`photo ${index + 1}`}
          className="w-full h-full object-cover object-center"
          style={{ maxHeight: '280px' }}
        />

        {len > 1 && (
          <>
            <button
              aria-label="Previous"
              onClick={prev}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full shadow px-1 py-1"
            >
              {/* icon fontawesome */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4 mx-auto my-auto"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5L8.25 12l7.5-7.5"
                />
              </svg>
            </button>
            <button
              aria-label="Next"
              onClick={next}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white px-1 py-1 rounded-full shadow"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4 mx-auto my-auto"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                />
              </svg>
            </button>

            {/* <div className="mt-2 flex gap-2 justify-center">
              {images.map((p, i) => (
                <button
                  key={String(p.url) + i}
                  onClick={() => setIndex(i)}
                  className={`w-10 h-10 rounded overflow-hidden border ${
                    i === index ? 'ring-2 ring-blue-500' : 'ring-0'
                  }`}
                >
                  <img
                    src={p.url}
                    alt={`thumb ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div> */}
          </>
        )}
      </div>
    </div>
  )
}
