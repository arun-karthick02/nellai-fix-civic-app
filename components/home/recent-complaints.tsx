"use client"

import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import { MapPin, ThumbsUp, ArrowRight } from "lucide-react"
import { StatusBadge } from "@/components/status-badge"
import { CategoryIcon } from "@/components/category-icon"
import type { Complaint } from "@/lib/types"

export function RecentComplaints({ complaints }: { complaints: Complaint[] }) {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">Recent Complaints</h2>
        <Link
          href="/dashboard"
          className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          View all
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      <div className="flex flex-col gap-3">
        {complaints.map((complaint) => (
          <Link
            key={complaint.id}
            href={`/complaint/${complaint.id}`}
            className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-md"
          >
            <CategoryIcon category={complaint.category} size="md" />
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-semibold text-foreground truncate">
                  {complaint.title}
                </h3>
                <StatusBadge status={complaint.status} />
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {complaint.address ?? "Unknown location"}
                </span>
                <span>
                  {formatDistanceToNow(new Date(complaint.created_at), {
                    addSuffix: true,
                  })}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <ThumbsUp className="h-3.5 w-3.5" />
              {complaint.upvotes}
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
