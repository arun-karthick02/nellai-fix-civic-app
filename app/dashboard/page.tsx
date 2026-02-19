import { createClient } from "@/lib/supabase/server"
import { DashboardCharts } from "@/components/dashboard/dashboard-charts"
import { ComplaintsTable } from "@/components/dashboard/complaints-table"
import { StatCards } from "@/components/home/stat-cards"
import { LayoutDashboard } from "lucide-react"
import type { Complaint } from "@/lib/types"

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const params = await searchParams
  const supabase = await createClient()

  const [
    { data: complaints },
    { count: totalCount },
    { count: pendingCount },
    { count: inProgressCount },
    { count: resolvedCount },
  ] = await Promise.all([
    supabase
      .from("complaints")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase.from("complaints").select("*", { count: "exact", head: true }),
    supabase
      .from("complaints")
      .select("*", { count: "exact", head: true })
      .eq("status", "pending"),
    supabase
      .from("complaints")
      .select("*", { count: "exact", head: true })
      .eq("status", "in_progress"),
    supabase
      .from("complaints")
      .select("*", { count: "exact", head: true })
      .eq("status", "resolved"),
  ])

  const typedComplaints = (complaints ?? []) as Complaint[]

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <LayoutDashboard className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Overview of all civic complaints in Tirunelveli
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-8">
        <StatCards
          stats={{
            total: totalCount ?? 0,
            pending: pendingCount ?? 0,
            inProgress: inProgressCount ?? 0,
            resolved: resolvedCount ?? 0,
          }}
        />
        <DashboardCharts complaints={typedComplaints} />
        <div>
          <h2 className="mb-4 text-xl font-semibold text-foreground">
            All Complaints
          </h2>
          <ComplaintsTable
            complaints={typedComplaints}
            initialCategory={params.category}
          />
        </div>
      </div>
    </div>
  )
}
