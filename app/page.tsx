import { createClient } from "@/lib/supabase/server"
import { HeroSection } from "@/components/home/hero-section"
import { StatCards } from "@/components/home/stat-cards"
import { RecentComplaints } from "@/components/home/recent-complaints"
import { CategoryGrid } from "@/components/home/category-grid"
import type { Complaint } from "@/lib/types"

export default async function HomePage() {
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
      .order("created_at", { ascending: false })
      .limit(5),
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

  const categoryCounts: Record<string, number> = {}
  typedComplaints.forEach((c) => {
    categoryCounts[c.category] = (categoryCounts[c.category] ?? 0) + 1
  })

  // Get full category counts from all complaints
  const { data: allComplaints } = await supabase.from("complaints").select("category")
  if (allComplaints) {
    // Reset counts to use all complaints, not just recent 5
    Object.keys(categoryCounts).forEach((k) => (categoryCounts[k] = 0))
    allComplaints.forEach((c: { category: string }) => {
      categoryCounts[c.category] = (categoryCounts[c.category] ?? 0) + 1
    })
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="flex flex-col gap-8">
        <HeroSection />
        <StatCards
          stats={{
            total: totalCount ?? 0,
            pending: pendingCount ?? 0,
            inProgress: inProgressCount ?? 0,
            resolved: resolvedCount ?? 0,
          }}
        />
        <div className="grid gap-8 lg:grid-cols-1">
          <CategoryGrid categoryCounts={categoryCounts} />
          <RecentComplaints complaints={typedComplaints} />
        </div>
      </div>
    </div>
  )
}
