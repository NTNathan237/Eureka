import { useState } from 'react'
import { Monitor, X } from 'lucide-react'

export function MobileDisplayNotice() {
  const [visible, setVisible] = useState(true)
  if (!visible) return null

  return (
    <aside className="flex items-start gap-3 border-b border-main-100 bg-main-50 px-4 py-3 text-sm text-main-900 md:hidden" aria-label="Conseil d’affichage">
      <Monitor className="mt-0.5 size-5 shrink-0" aria-hidden />
      <p className="flex-1 leading-relaxed">
        Pour une meilleure expérience, active le mode « Version pour ordinateur » dans le menu de ton navigateur.
      </p>
      <button type="button" onClick={() => setVisible(false)} className="rounded-md p-1 text-main hover:bg-main-100 focus-visible:outline-2 focus-visible:outline-main" aria-label="Fermer le conseil d’affichage">
        <X size={18} aria-hidden />
      </button>
    </aside>
  )
}