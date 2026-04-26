'use client'
import { useEffect, useRef } from 'react'

export default function useReveal(options = { threshold: 0.15 }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view')
          obs.unobserve(e.target)
        }
      })
    }, options)
    el.querySelectorAll('.reveal').forEach((n) => obs.observe(n))
    if (el.classList.contains('reveal')) obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}
