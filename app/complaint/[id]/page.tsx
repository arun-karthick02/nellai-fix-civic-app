import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import Link from "next/link"
import { formatDistanceToNow, format } from "date-fns"
import {
  ArrowLeft,
  MapPin,
  Clock,
  User,
  Phone,
  AlertTriangle,
  UserCheck,
} from "lucide-react"
import { StatusBadge } from "@/components/status-badge"
import { CategoryIcon } from "@/components/category-icon"
import { UpvoteButton } from "@/components/complaint/upvote-button"
import type { Complaint } from "@/lib/types"

export default async function ComplaintDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const { data: complaint } = await supabase
    .from("complaints")
    .select("*")
    .eq("id", id)
    .single()

  if (!complaint) {
    notFound()
  }

  const c = complaint as Complaint

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Link
        href="/dashboard"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Link>

      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6">
          <div className="flex items-start gap-4">
            <CategoryIcon category={c.category} size="lg" />
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-bold text-foreground">{c.title}</h1>
                <StatusBadge status={c.status} />
                {c.escalated && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-destructive/30 bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">
                    <AlertTriangle className="h-3 w-3" />
                    Escalated
                  </span>
                )}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {c.address ?? "Unknown location"}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {formatDistanceToNow(new Date(c.created_at), { addSuffix: true })}
                </span>
              </div>
            </div>
          </div>

          {c.description && (
            <p className="text-sm leading-relaxed text-muted-foreground">
              {c.description}
            </p>
          )}

          <div className="flex items-center gap-3">
            <UpvoteButton complaintId={c.id} currentUpvotes={c.upvotes} />
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {/* Reporter Info */}
          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="mb-4 text-sm font-semibold text-foreground">
              Reporter Information
            </h2>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="text-foreground">{c.reporter_name}</span>
              </div>
              {c.reporter_phone && (
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-foreground">{c.reporter_phone}</span>
                </div>
              )}
            </div>
          </div>

          {/* Assignment Info */}
          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="mb-4 text-sm font-semibold text-foreground">
              Assignment Details
            </h2>
            <div className="flex flex-col gap-3">
              {c.assigned_officer ? (
                <div className="flex items-center gap-2 text-sm">
                  <UserCheck className="h-4 w-4 text-muted-foreground" />
                  <span className="text-foreground">{c.assigned_officer}</span>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Not yet assigned</p>
              )}
              {c.resolved_at && (
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-foreground">
                    Resolved on {format(new Date(c.resolved_at), "PPP")}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="mb-4 text-sm font-semibold text-foreground">Timeline</h2>
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-primary/15">
                <div className="h-2 w-2 rounded-full bg-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Complaint Filed</p>
                <p className="text-xs text-muted-foreground">
                  {format(new Date(c.created_at), "PPP 'at' p")}
                </p>
              </div>
            </div>
            {c.assigned_officer && (
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-info/15">
                  <div className="h-2 w-2 rounded-full bg-info" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Assigned to {c.assigned_officer}
                  </p>
                  <p className="text-xs text-muted-foreground">Status: In Progress</p>
                </div>
              </div>
            )}
            {c.resolved_at && (
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-success/15">
                  <div className="h-2 w-2 rounded-full bg-success" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Resolved</p>
                  <p className="text-xs text-muted-foreground">
                    {format(new Date(c.resolved_at), "PPP 'at' p")}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Location Info */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="mb-3 text-sm font-semibold text-foreground">Location</h2>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4" />
              {c.address ?? "Unknown"}
            </span>
            <span className="font-mono text-xs">
              {c.latitude.toFixed(6)}, {c.longitude.toFixed(6)}
            </span>
            <a
              href={`https://www.google.com/maps?q=${c.latitude},${c.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-primary hover:underline"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
