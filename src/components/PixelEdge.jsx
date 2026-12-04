// A jagged row of pixel columns that joins a green band to the dark page.
const heights = [1, 2, 1, 3, 2, 1, 1, 2, 4, 2, 1, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 4, 1]

export default function PixelEdge({ flip = false }) {
  return (
    <div aria-hidden="true" className={`flex h-16 ${flip ? 'items-start' : 'items-end'}`}>
      {heights.map((height, i) => (
        <span key={i} className="flex-1 bg-accent" style={{ height: `${height * 25}%` }} />
      ))}
    </div>
  )
}
