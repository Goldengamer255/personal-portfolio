import { interests } from '../data/interests'
import FloatingSquares from './FloatingSquares'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const squares = [
  ['top-28 right-[12%]', 'size-9', 'outline', 11],
  ['top-14 right-[28%]', 'size-3', 'solid', 7],
  ['top-60 right-[4%]', 'size-5', 'solid', 9],
]

export default function BeyondCode() {
  return (
    <section id="beyond" aria-labelledby="beyond-h" className="relative isolate">
      <FloatingSquares squares={squares} />
      <SectionHeading id="beyond-h" label="Away from the keyboard" lines={['Beyond', 'code.']} />
      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {interests.map((interest, i) => (
          // First row holds two tiles, the second row three
          <Reveal
            key={interest.title}
            delay={(i % 3) * 0.1}
            className={`tile group relative isolate overflow-hidden bg-surface p-8 ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}`}
          >
            <dt className="mb-3 text-3xl font-extrabold tracking-tight text-bright group-hover:text-main">
              {/* A green block rises to fill the tile on hover. It sits behind the text (-z-10). */}
              <span aria-hidden="true" className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100" />
              {interest.title}
            </dt>
            <dd className="text-dim group-hover:text-main">{interest.text}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  )
}
