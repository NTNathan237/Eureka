import { useEffect, useState } from 'react'

export function useTypewriter(text, enabled, speed = 38) {
  const [displayed, setDisplayed] = useState('')

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (preference.matches) {
      setDisplayed(text)
      return
    }
    if (!enabled) {
      setDisplayed('')
      return
    }
    setDisplayed('')
    let i = 0
    const id = setInterval(() => {
      i += 1
      setDisplayed(text.slice(0, i))
      if (i >= text.length) clearInterval(id)
    }, speed)
    const terminer = () => {
      if (preference.matches) {
        clearInterval(id)
        setDisplayed(text)
      }
    }
    preference.addEventListener('change', terminer)
    return () => {
      clearInterval(id)
      preference.removeEventListener('change', terminer)
    }
  }, [text, enabled, speed])

  return displayed
}