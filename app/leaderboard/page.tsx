import { createClient } from "@/lib/supabase/server"
import { Trophy, Medal, Star, Award } from "lucide-react"
import type { LeaderboardEntry } from "@/lib/types"

function getRankStyle(index: number) {
  if (index === 0)
    return { icon: Trophy, bg: "bg-chart-3/15", text: "text-chart-3", label: "1st" }
  if (index === 1)
    return { icon: Medal, bg: "bg-muted", text: "text-muted-foreground", label: "2nd" }
  if (index === 2)
    return { icon: Award, bg: "bg-chart-4/15", text: "text-chart-4", label: "3rd" }
  return { icon: Star, bg: "bg-secondary", text: "text-muted-foreground", label: `${index + 1}th` }
}

export default async function LeaderboardPage() {
  const supabase = await createClient()
  const { data: leaderboard } = await supabase
    .from("leaderboard")
    .select("*")
    .order("reward_points", { ascending: false })

  const entries = (leaderboard ?? []) as LeaderboardEntry[]

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-3/15">
          <Trophy className="h-5 w-5 text-chart-3" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Leaderboard</h1>
          <p className="text-sm text-muted-foreground">
            Top contributors making Tirunelveli better
          </p>
        </div>
      </div>

      {/* How points work */}
      <div className="mb-6 rounded-xl border border-border bg-card p-5">
        <h2 className="mb-2 text-sm font-semibold text-foreground">
          How Reward Points Work
        </h2>
        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded bg-primary/10 text-[10px] font-bold text-primary">
              +10
            </span>
            Per complaint filed
          </span>
          <span className="flex items-center gap-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded bg-success/10 text-[10px] font-bold text-success">
              +20
            </span>
            Per resolved complaint
          </span>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="flex flex-col gap-3">
        {entries.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card py-12">
            <Trophy className="h-8 w-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              No contributors yet. Be the first!
            </p>
          </div>
        ) : (
          entries.map((entry, index) => {
            const rank = getRankStyle(index)
            const RankIcon = rank.icon
            return (
              <div
                key={entry.id}
                className={`flex items-center gap-4 rounded-xl border border-border bg-card p-4 ${
                  index < 3 ? "ring-1 ring-border" : ""
                }`}
              >
                {/* Rank */}
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${rank.bg}`}
                >
                  <RankIcon className={`h-5 w-5 ${rank.text}`} />
                </div>

                {/* Info */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-foreground">
                      {entry.reporter_name}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      #{index + 1}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span>{entry.total_reports} reports</span>
                    <span>{entry.resolved_reports} resolved</span>
                  </div>
                </div>

                {/* Points */}
                <div className="flex flex-col items-end">
                  <span className="text-lg font-bold text-primary">
                    {entry.reward_points}
                  </span>
                  <span className="text-[10px] font-medium text-muted-foreground">
                    points
                  </span>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
