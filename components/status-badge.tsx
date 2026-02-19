import { cn } from "@/lib/utils"
import type { ComplaintStatus } from "@/lib/types"

const statusConfig: Record<
  ComplaintStatus,
  { label: string; className: string }
> = {
  pending: {
    label: "Pending",
    className: "bg-warning/15 text-warning-foreground border-warning/30",
  },
  in_progress: {
    label: "In Progress",
    className: "bg-info/15 text-info border-info/30",
  },
  resolved: {
    label: "Resolved",
    className: "bg-success/15 text-success border-success/30",
  },
}

export function StatusBadge({
  status,
  className,
}: {
  status: ComplaintStatus
  className?: string
}) {
  const config = statusConfig[status]
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  )
}
