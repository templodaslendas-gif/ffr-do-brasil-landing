import { useEffect, useRef, useState } from 'react'

interface Options {
  triggerOnce?: boolean
  threshold?: number
  rootMargin?: string
  root?: Element | null
}

export function useIntersectionObserver<T extends Element>(
  options: Options = {}
): [React.RefObject<T | null>, boolean] {
  const { triggerOnce = true, threshold = 0.15, rootMargin = '0px', root = null } = options
  const ref = useRef<T>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (triggerOnce) observer.disconnect()
        } else if (!triggerOnce) {
          setIsVisible(false)
        }
      },
      { threshold, rootMargin, root }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [triggerOnce, threshold, rootMargin, root])

  return [ref, isVisible]
}
