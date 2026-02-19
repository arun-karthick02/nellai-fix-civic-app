"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import {
  MapPin,
  Loader2,
  Camera,
  Send,
  Navigation,
} from "lucide-react"
import { CATEGORIES } from "@/lib/types"
import { CategoryIcon } from "@/components/category-icon"
import { submitComplaint } from "@/app/report/actions"
import type { ComplaintCategory } from "@/lib/types"

export function ReportForm() {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [gettingLocation, setGettingLocation] = useState(false)
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "" as string,
    latitude: 0,
    longitude: 0,
    address: "",
    reporter_name: "",
    reporter_phone: "",
  })

  function updateField(field: string, value: string | number) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function getLocation() {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser")
      return
    }
    setGettingLocation(true)
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude
        const lng = position.coords.longitude
        updateField("latitude", lat)
        updateField("longitude", lng)

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
          )
          const data = await res.json()
          if (data.display_name) {
            updateField("address", data.display_name)
          }
        } catch {
          updateField("address", `${lat.toFixed(6)}, ${lng.toFixed(6)}`)
        }
        setGettingLocation(false)
        toast.success("Location detected successfully")
      },
      () => {
        setGettingLocation(false)
        toast.error("Unable to get your location. Please enable GPS.")
      }
    )
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (!form.title || !form.category || !form.reporter_name) {
      toast.error("Please fill in all required fields")
      return
    }

    if (!form.latitude || !form.longitude) {
      toast.error("Please detect your location or enter coordinates")
      return
    }

    startTransition(async () => {
      const result = await submitComplaint({
        ...form,
        latitude: Number(form.latitude),
        longitude: Number(form.longitude),
      })

      if (result.success) {
        toast.success("Complaint submitted successfully!")
        router.push("/dashboard")
      } else {
        toast.error(result.error ?? "Failed to submit complaint")
      }
    })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {/* Category Selection */}
      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">
          Category <span className="text-destructive">*</span>
        </label>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => updateField("category", cat)}
              className={`flex items-center gap-2 rounded-lg border p-3 text-left text-sm font-medium transition-all ${
                form.category === cat
                  ? "border-primary bg-primary/5 text-foreground ring-1 ring-primary"
                  : "border-border bg-card text-muted-foreground hover:border-primary/40"
              }`}
            >
              <CategoryIcon category={cat as ComplaintCategory} size="sm" />
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Title */}
      <div>
        <label htmlFor="title" className="mb-2 block text-sm font-medium text-foreground">
          Title <span className="text-destructive">*</span>
        </label>
        <input
          id="title"
          type="text"
          placeholder="Brief description of the issue"
          value={form.title}
          onChange={(e) => updateField("title", e.target.value)}
          className="w-full rounded-lg border border-input bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="mb-2 block text-sm font-medium text-foreground">
          Description
        </label>
        <textarea
          id="description"
          rows={4}
          placeholder="Provide more details about the issue..."
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
          className="w-full rounded-lg border border-input bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      {/* Location */}
      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">
          Location <span className="text-destructive">*</span>
        </label>
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={getLocation}
            disabled={gettingLocation}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-primary/30 bg-primary/5 px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/10 disabled:opacity-50"
          >
            {gettingLocation ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Navigation className="h-4 w-4" />
            )}
            {gettingLocation ? "Detecting location..." : "Detect My Location (GPS)"}
          </button>
          {form.latitude !== 0 && (
            <div className="flex items-center gap-2 rounded-lg bg-success/10 px-3 py-2 text-xs text-success">
              <MapPin className="h-3.5 w-3.5" />
              <span className="truncate">
                {form.address || `${form.latitude.toFixed(6)}, ${form.longitude.toFixed(6)}`}
              </span>
            </div>
          )}
          <input
            type="text"
            placeholder="Or enter address manually"
            value={form.address}
            onChange={(e) => updateField("address", e.target.value)}
            className="w-full rounded-lg border border-input bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              step="any"
              placeholder="Latitude"
              value={form.latitude || ""}
              onChange={(e) => updateField("latitude", parseFloat(e.target.value) || 0)}
              className="w-full rounded-lg border border-input bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <input
              type="number"
              step="any"
              placeholder="Longitude"
              value={form.longitude || ""}
              onChange={(e) => updateField("longitude", parseFloat(e.target.value) || 0)}
              className="w-full rounded-lg border border-input bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
      </div>

      {/* Photo placeholder */}
      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">
          Photo (optional)
        </label>
        <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-input bg-card px-4 py-8 text-center">
          <div className="flex flex-col items-center gap-2">
            <Camera className="h-8 w-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              Photo upload coming soon
            </p>
          </div>
        </div>
      </div>

      {/* Reporter Info */}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="reporter_name" className="mb-2 block text-sm font-medium text-foreground">
            Your Name <span className="text-destructive">*</span>
          </label>
          <input
            id="reporter_name"
            type="text"
            placeholder="Enter your name"
            value={form.reporter_name}
            onChange={(e) => updateField("reporter_name", e.target.value)}
            className="w-full rounded-lg border border-input bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label htmlFor="reporter_phone" className="mb-2 block text-sm font-medium text-foreground">
            Phone Number
          </label>
          <input
            id="reporter_phone"
            type="tel"
            placeholder="Enter your phone number"
            value={form.reporter_phone}
            onChange={(e) => updateField("reporter_phone", e.target.value)}
            className="w-full rounded-lg border border-input bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isPending}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 disabled:opacity-50"
      >
        {isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Send className="h-4 w-4" />
        )}
        {isPending ? "Submitting..." : "Submit Complaint"}
      </button>
    </form>
  )
}
