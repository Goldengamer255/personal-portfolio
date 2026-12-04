import { interests } from '../data/interests'
import Reveal from './Reveal'

export default function BeyondCode() {
  return (
    <section id="beyond" aria-labelledby="beyond-h">
      <Reveal as="h2" id="beyond-h">
        Beyond code
      </Reveal>
      <dl className="beyond">
        {interests.map((interest) => (
          <Reveal key={interest.title}>
            <dt>{interest.title}</dt>
            <dd>{interest.text}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  )
}
