export type ComplaintStatus = "pending" | "in_progress" | "resolved"

export type ComplaintCategory =
  | "Garbage"
  | "Pothole"
  | "Drainage"
  | "Streetlight"
  | "Water Supply"
  | "Stray Animals"

export interface Complaint {
  id: string
  title: string
  description: string | null
  category: ComplaintCategory
  status: ComplaintStatus
  latitude: number
  longitude: number
  address: string | null
  reporter_name: string
  reporter_phone: string | null
  image_url: string | null
  upvotes: number
  assigned_officer: string | null
  expected_resolution: string | null
  resolved_at: string | null
  escalated: boolean
  created_at: string
  updated_at: string
}

export interface LeaderboardEntry {
  id: string
  reporter_name: string
  reporter_phone: string | null
  total_reports: number
  resolved_reports: number
  reward_points: number
  created_at: string
  updated_at: string
}

export const CATEGORIES: ComplaintCategory[] = [
  "Garbage",
  "Pothole",
  "Drainage",
  "Streetlight",
  "Water Supply",
  "Stray Animals",
]

export const STATUS_LABELS: Record<ComplaintStatus, string> = {
  pending: "Pending",
  in_progress: "In Progress",
  resolved: "Resolved",
}

export const CATEGORY_ICONS: Record<ComplaintCategory, string> = {
  Garbage: "Trash2",
  Pothole: "CircleAlert",
  Drainage: "Droplets",
  Streetlight: "Lightbulb",
  "Water Supply": "GlassWater",
  "Stray Animals": "PawPrint",
}
