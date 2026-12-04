import FloatingSquares from './FloatingSquares'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const linkClass =
  'block border-2 border-bright px-7 py-3 font-bold text-bright no-underline transition-colors hover:border-accent hover:bg-accent hover:text-main'

const squares = [
  ['top-28 right-[10%]', 'size-12', 'outline', 12],
  ['top-56 right-[24%]', 'size-5', 'solid', 8],
  ['top-12 right-[32%]', 'size-3', 'solid', 10],
  ['bottom-32 right-[6%]', 'size-7', 'outline', 9],
]

export default function Footer() {
  return (
    <footer id="contact" className="relative isolate mx-auto max-w-[1160px] pt-24 pb-10">
      <FloatingSquares squares={squares} />
      <SectionHeading label="Contact" lines={["Let's", 'talk.']} />
      <Reveal>
        <p className="mb-8 text-[clamp(1.2rem,2.1vw,1.75rem)] xl:text-[1.84rem]">
          I'm looking for software engineering work. Email is the quickest way to reach me.
        </p>
        <a
          className="inline-block max-w-full bg-accent px-6 py-4 text-[clamp(1.1rem,4.4vw,2.6rem)] leading-tight font-extrabold tracking-tight wrap-anywhere text-main no-underline transition-colors hover:bg-bright"
          href="mailto:tanush.panu@gmail.com"
        >
          tanush.panu@gmail.com
        </a>
        <ul className="mt-6 flex list-none flex-wrap gap-4">
          <li>
            <a className={linkClass} href="https://github.com/Goldengamer255" target="_blank" rel="noopener">
              GitHub
            </a>
          </li>
          <li>
            <a className={linkClass} href="https://www.linkedin.com/in/tanush-panuganti-09126b2b0" target="_blank" rel="noopener">
              LinkedIn
            </a>
          </li>
        </ul>
      </Reveal>
      <p className="mt-24 border-t border-white/10 pt-6 text-[0.85rem] text-dim">
        Built with React and Tailwind CSS. &copy; {new Date().getFullYear()} Tanush.
      </p>
    </footer>
  )
}
