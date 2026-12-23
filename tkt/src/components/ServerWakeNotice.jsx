import { useEffect, useState } from 'react'
import { onServerWaking } from '@/lib/api'

export default function ServerWakeNotice() {
  const [visible, setVisible] = useState(false)
  useEffect(() => onServerWaking(setVisible), [])
  if (!visible) return null
  return (
    <div role="status" className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-main px-4 py-3 text-white shadow-lg">
      Le serveur se réveille, patiente quelques secondes…
    </div>
  )
}