import { certifications } from '../data/certifications'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Certifications() {
  return (
    <section id="certifications" aria-labelledby="certs-h">
      <SectionHeading id="certs-h" label="Still learning" lines={['Certifications.']} />
      <ul className="grid list-none gap-4 md:grid-cols-2">
        {certifications.map((cert, i) => (
          // The two blocks rise one after the other
          <Reveal as="li" key={cert.name} delay={i * 0.15} className="flex">
            {/* A dashed edge means "in progress"; it becomes solid when the certification is earned. */}
            <div
              className={`tile relative flex w-full flex-col items-start border-2 border-accent/60 bg-surface p-8 ${
                cert.status === 'earned' ? 'border-solid' : 'border-dashed'
              }`}
            >
              <span aria-hidden="true" className="absolute top-0 right-0 size-12 bg-accent" />
              <span aria-hidden="true" className="absolute top-12 right-12 size-6 bg-accent/40" />
              <p className="mb-3 pr-20 text-sm text-dim">{cert.issuer}</p>
              <h3 className="mb-4 max-w-[18ch] text-3xl leading-tight font-extrabold tracking-tight text-bright">{cert.name}</h3>
              <p className="mb-4 bg-accent px-3 py-1 text-sm font-bold text-main">{cert.statusText}</p>
              <p className="mb-6 max-w-[44ch] text-dim">{cert.note}</p>
              <a href={cert.link.href} target="_blank" rel="noopener" className="project-link">
                {cert.link.label}
              </a>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
