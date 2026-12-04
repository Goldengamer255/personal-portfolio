import { useEffect, useRef, useState } from 'react'

// Fades an element in the first time it scrolls into view.
export function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(() => !('IntersectionObserver' in window))

  useEffect(() => {
    if (visible) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' },
    )
    observer.observe(ref.current)
    // Cleanup: stop watching once visible, or if the element is removed.
    return () => observer.disconnect()
  }, [visible])

  return [ref, visible ? 'scroll-reveal active' : 'scroll-reveal']
}
