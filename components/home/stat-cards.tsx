import { FileText, Clock, CheckCircle, TrendingUp } from "lucide-react"

interface StatsData {
  total: number
  pending: number
  resolved: number
  inProgress: number
}

export function StatCards({ stats }: { stats: StatsData }) {
  const cards = [
    {
      label: "Total Reports",
      value: stats.total,
      icon: FileText,
      color: "bg-primary/10 text-primary",
    },
    {
      label: "Pending",
      value: stats.pending,
      icon: Clock,
      color: "bg-warning/15 text-warning-foreground",
    },
    {
      label: "In Progress",
      value: stats.inProgress,
      icon: TrendingUp,
      color: "bg-info/15 text-info",
    },
    {
      label: "Resolved",
      value: stats.resolved,
      icon: CheckCircle,
      color: "bg-success/15 text-success",
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <div
            key={card.label}
            className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">
                {card.label}
              </span>
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-lg ${card.color}`}
              >
                <Icon className="h-4 w-4" />
              </div>
            </div>
            <span className="text-3xl font-bold text-foreground">{card.value}</span>
          </div>
        )
      })}
    </div>
  )
}
