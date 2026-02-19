"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import type { Map as LeafletMap } from "leaflet"
import { StatusBadge } from "@/components/status-badge"
import { MapPin, ThumbsUp, ExternalLink } from "lucide-react"
import type { Complaint, ComplaintStatus } from "@/lib/types"
import { STATUS_LABELS } from "@/lib/types"

const STATUS_COLORS: Record<ComplaintStatus, string> = {
  pending: "#d97706",
  in_progress: "#2563eb",
  resolved: "#059669",
}

export function ComplaintMap({ complaints }: { complaints: Complaint[] }) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstance = useRef<LeafletMap | null>(null)
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null)
  const [filter, setFilter] = useState<ComplaintStatus | "all">("all")

  const filtered =
    filter === "all" ? complaints : complaints.filter((c) => c.status === filter)

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return

    let cancelled = false

    async function initMap() {
      const L = (await import("leaflet")).default
      await import("leaflet/dist/leaflet.css")

      if (cancelled || !mapRef.current) return

      const map = L.map(mapRef.current).setView([8.7284, 77.7264], 13)
      mapInstance.current = map

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
      }).addTo(map)
    }

    initMap()

    return () => {
      cancelled = true
      if (mapInstance.current) {
        mapInstance.current.remove()
        mapInstance.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (!mapInstance.current) return

    async function updateMarkers() {
      const L = (await import("leaflet")).default
      const map = mapInstance.current
      if (!map) return

      // Remove existing markers
      map.eachLayer((layer) => {
        if ((layer as { _icon?: HTMLElement })._icon) {
          map.removeLayer(layer)
        }
      })

      filtered.forEach((complaint) => {
        const color = STATUS_COLORS[complaint.status]
        const icon = L.divIcon({
          className: "custom-marker",
          html: `<div style="background:${color};width:28px;height:28px;border-radius:50%;border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          </div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
        })

        L.marker([complaint.latitude, complaint.longitude], { icon })
          .addTo(map)
          .on("click", () => {
            setSelectedComplaint(complaint)
          })
      })
    }

    updateMarkers()
  }, [filtered])

  return (
    <div className="flex flex-col gap-4">
      {/* Filter bar */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-muted-foreground">Filter:</span>
        <button
          onClick={() => setFilter("all")}
          className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
            filter === "all"
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          }`}
        >
          All ({complaints.length})
        </button>
        {(Object.keys(STATUS_LABELS) as ComplaintStatus[]).map((status) => {
          const count = complaints.filter((c) => c.status === status).length
          return (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                filter === status
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {STATUS_LABELS[status]} ({count})
            </button>
          )
        })}
      </div>

      {/* Map */}
      <div className="relative overflow-hidden rounded-xl border border-border">
        <div ref={mapRef} className="h-[500px] w-full md:h-[600px]" />

        {/* Selected complaint card */}
        {selectedComplaint && (
          <div className="absolute bottom-4 left-4 right-4 z-[1000] rounded-xl border border-border bg-card p-4 shadow-lg md:left-auto md:max-w-sm">
            <button
              onClick={() => setSelectedComplaint(null)}
              className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-xs text-muted-foreground hover:bg-secondary/80"
              aria-label="Close"
            >
              x
            </button>
            <div className="flex items-start gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold text-foreground">
                    {selectedComplaint.title}
                  </h3>
                  <StatusBadge status={selectedComplaint.status} />
                </div>
                <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  {selectedComplaint.address ?? "Unknown"}
                </div>
                <div className="mt-2 flex items-center gap-3">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <ThumbsUp className="h-3 w-3" />
                    {selectedComplaint.upvotes} upvotes
                  </span>
                  <Link
                    href={`/complaint/${selectedComplaint.id}`}
                    className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                  >
                    View details
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
        <span className="font-medium">Legend:</span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full" style={{ backgroundColor: STATUS_COLORS.pending }} />
          Pending
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full" style={{ backgroundColor: STATUS_COLORS.in_progress }} />
          In Progress
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full" style={{ backgroundColor: STATUS_COLORS.resolved }} />
          Resolved
        </span>
      </div>
    </div>
  )
}
