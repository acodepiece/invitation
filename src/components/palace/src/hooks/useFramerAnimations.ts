import { useEffect } from 'react'

export function useFramerAnimations() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-framer-appear-id]')
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target as HTMLElement
          // Spring: bounce:0.2 matches cubic-bezier(0.34, 1.56, 0.64, 1)
          el.style.transition = 'transform 1.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
          // Final state is always transform:none — removes all SSR offset transforms
          el.style.transform = 'none'
          observer.unobserve(el)
        })
      },
      { threshold: 0.1 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}
