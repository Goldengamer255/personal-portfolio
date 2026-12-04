import { certifications } from '../data/certifications'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Certifications() {
  return (
    <section id="certifications" aria-labelledby="certs-h">
      <SectionHeading id="certs-h">Certifications</SectionHeading>
      <ul className="certs">
        {certifications.map((cert) => (
          <Reveal as="li" key={cert.name} className="cert" data-status={cert.status}>
            <p className="cert-issuer">{cert.issuer}</p>
            <h3>{cert.name}</h3>
            <p className="cert-status">{cert.statusText}</p>
            <p className="cert-note">{cert.note}</p>
            <a href={cert.link.href} target="_blank" rel="noopener" className="project-link">
              {cert.link.label}
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
