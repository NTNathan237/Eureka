import { cn } from "@/lib/utils"

export const classesStatut = {
  fait: "bg-success/10 text-success",
  fini: "bg-success/10 text-success",
  echec: "bg-failure/10 text-failure",
  abandon: "bg-failure/10 text-failure",
  en_attente: "bg-pending/10 text-pending",
  en_cours: "bg-main-100 text-main-800",
}

function Badge({ statut = "en_attente", className, ...props }) {
  return (
    <span
      className={cn("inline-flex items-center rounded-full px-3 py-1 text-xs font-medium", classesStatut[statut], className)}
      {...props}
    />
  )
}

export { Badge }