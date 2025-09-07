import { useState } from 'react'
import NextArrow from './NextArrow'
import PreviousArrow from './PreviousArrow'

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
            <PreviousArrow len={len} setIndex={setIndex} />
            <NextArrow len={len} setIndex={setIndex} />
          </>
        )}
      </div>
    </div>
  )
}
