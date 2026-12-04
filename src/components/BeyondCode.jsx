import { interests } from '../data/interests'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function BeyondCode() {
  return (
    <section id="beyond" aria-labelledby="beyond-h">
      <SectionHeading id="beyond-h">Beyond code</SectionHeading>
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
