"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import { MapPin, ThumbsUp, Search, Filter } from "lucide-react"
import { StatusBadge } from "@/components/status-badge"
import { CategoryIcon } from "@/components/category-icon"
import { CATEGORIES, STATUS_LABELS } from "@/lib/types"
import type { Complaint, ComplaintStatus, ComplaintCategory } from "@/lib/types"

export function ComplaintsTable({
  complaints,
  initialCategory,
}: {
  complaints: Complaint[]
  initialCategory?: string
}) {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<ComplaintStatus | "all">("all")
  const [categoryFilter, setCategoryFilter] = useState<ComplaintCategory | "all">(
    (initialCategory as ComplaintCategory) ?? "all"
  )
  const [sortBy, setSortBy] = useState<"date" | "upvotes">("date")

  const filtered = useMemo(() => {
    let result = complaints

    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          (c.address ?? "").toLowerCase().includes(q) ||
          c.reporter_name.toLowerCase().includes(q)
      )
    }

    if (statusFilter !== "all") {
      result = result.filter((c) => c.status === statusFilter)
    }

    if (categoryFilter !== "all") {
      result = result.filter((c) => c.category === categoryFilter)
    }

    return result.sort((a, b) => {
      if (sortBy === "upvotes") return b.upvotes - a.upvotes
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    })
  }, [complaints, search, statusFilter, categoryFilter, sortBy])

  return (
    <div className="flex flex-col gap-4">
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search complaints..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-input bg-card py-2 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as ComplaintStatus | "all")}
            className="rounded-lg border border-input bg-card px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="all">All Status</option>
            {(Object.keys(STATUS_LABELS) as ComplaintStatus[]).map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s]}
              </option>
            ))}
          </select>
          <select
            value={categoryFilter}
            onChange={(e) =>
              setCategoryFilter(e.target.value as ComplaintCategory | "all")
            }
            className="rounded-lg border border-input bg-card px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "date" | "upvotes")}
            className="rounded-lg border border-input bg-card px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="date">Newest First</option>
            <option value="upvotes">Most Upvoted</option>
          </select>
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-muted-foreground">
        Showing {filtered.length} of {complaints.length} complaints
      </p>

      {/* Complaints list */}
      <div className="flex flex-col gap-3">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card py-12">
            <Search className="h-8 w-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">No complaints found</p>
          </div>
        ) : (
          filtered.map((complaint) => (
            <Link
              key={complaint.id}
              href={`/complaint/${complaint.id}`}
              className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-md"
            >
              <CategoryIcon category={complaint.category} size="md" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold text-foreground">
                    {complaint.title}
                  </h3>
                  <StatusBadge status={complaint.status} />
                </div>
                {complaint.description && (
                  <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
                    {complaint.description}
                  </p>
                )}
                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {complaint.address ?? "Unknown"}
                  </span>
                  <span>
                    {formatDistanceToNow(new Date(complaint.created_at), {
                      addSuffix: true,
                    })}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    by {complaint.reporter_name}
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-center gap-1">
                <ThumbsUp className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-semibold text-foreground">
                  {complaint.upvotes}
                </span>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  )
}
