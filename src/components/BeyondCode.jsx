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
          <Reveal key={interest.title} delay={(i % 3) * 0.1} className={`flex ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}`}>
            <div className="tile group relative w-full overflow-hidden bg-surface p-8">
              {/* A green block rises to fill the tile on hover */}
              <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100" />
              <dt className="relative mb-3 text-3xl font-extrabold tracking-tight text-bright group-hover:text-main">{interest.title}</dt>
              <dd className="relative text-dim group-hover:text-main">{interest.text}</dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </section>
  )
}
