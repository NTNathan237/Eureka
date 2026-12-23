import { cn } from "@/lib/utils"

function EmptyState({ titre, description, action, className }) {
  return (
    <div className={cn("flex flex-col items-center gap-3 rounded-xl border border-dashed border-border p-8 text-center", className)}>
      <p className="font-medium text-foreground">{titre}</p>
      {description && <p className="text-sm text-muted-foreground">{description}</p>}
      {action}
    </div>
  )
}

export { EmptyState }