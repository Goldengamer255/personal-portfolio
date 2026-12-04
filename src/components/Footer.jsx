import SectionHeading from './SectionHeading'

// This component is styled with Tailwind classes instead of CSS in index.css.
const linkClass = 'text-bright underline decoration-1 underline-offset-4 hover:text-accent'

export default function Footer() {
  return (
    <footer id="contact" className="mx-auto max-w-[1000px] pt-20 pb-10">
      <SectionHeading className="mb-4 text-[clamp(3.4rem,13vw,9rem)]">Let's talk.</SectionHeading>
      <p className="max-w-[30rem]">
        I'm looking for software engineering work. Email is the quickest way to reach me.
      </p>
      <a
        className="mt-[26px] inline-block text-[clamp(1.4rem,5.6vw,2.9rem)] leading-[1.1] font-bold tracking-[-0.03em] wrap-anywhere text-accent no-underline transition-colors duration-200 hover:text-bright motion-reduce:transition-none"
        href="mailto:tanush.panu@gmail.com"
      >
        tanush.panu@gmail.com
      </a>
      <ul className="mt-6 flex list-none gap-7 font-semibold">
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
      <p className="mt-[70px] text-[0.85rem] text-dim">
        Built with React and Tailwind CSS. &copy; {new Date().getFullYear()} Tanush.
      </p>
    </footer>
  )
}
