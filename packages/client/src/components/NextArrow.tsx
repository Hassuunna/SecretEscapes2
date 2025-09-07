export default function NextArrow({
  len,
  setIndex,
}: {
  len: number
  setIndex: (fn: (i: number) => number) => void
}) {
  const next = () => setIndex((i) => (i + 1) % len)

  return (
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
  )
}
