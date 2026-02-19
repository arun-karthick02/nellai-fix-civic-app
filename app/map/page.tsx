import { createClient } from "@/lib/supabase/server"
import { ComplaintMap } from "@/components/map/complaint-map"
import { Map } from "lucide-react"
import type { Complaint } from "@/lib/types"

export default async function MapPage() {
  const supabase = await createClient()
  const { data: complaints } = await supabase
    .from("complaints")
    .select("*")
    .order("created_at", { ascending: false })

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <Map className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Complaint Map</h1>
          <p className="text-sm text-muted-foreground">
            View all reported issues across Tirunelveli
          </p>
        </div>
      </div>
      <ComplaintMap complaints={(complaints ?? []) as Complaint[]} />
    </div>
  )
}
