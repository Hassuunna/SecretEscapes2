export default function PreviousArrow({
  len,
  setIndex,
}: {
  len: number
  setIndex: (fn: (i: number) => number) => void
}) {
  const prev = () => setIndex((i) => (i - 1 + len) % len)

  return (
    <button
      aria-label="Previous"
      onClick={prev}
      className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full shadow px-1 py-1"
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
          d="M15.75 19.5L8.25 12l7.5-7.5"
        />
      </svg>
    </button>
  )
}
