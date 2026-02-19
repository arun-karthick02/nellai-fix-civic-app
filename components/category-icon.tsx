import {
  Trash2,
  CircleAlert,
  Droplets,
  Lightbulb,
  GlassWater,
  PawPrint,
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { ComplaintCategory } from "@/lib/types"

const icons: Record<ComplaintCategory, React.ElementType> = {
  Garbage: Trash2,
  Pothole: CircleAlert,
  Drainage: Droplets,
  Streetlight: Lightbulb,
  "Water Supply": GlassWater,
  "Stray Animals": PawPrint,
}

const colors: Record<ComplaintCategory, string> = {
  Garbage: "bg-chart-4/15 text-chart-4",
  Pothole: "bg-destructive/15 text-destructive",
  Drainage: "bg-accent/15 text-accent",
  Streetlight: "bg-chart-3/15 text-chart-3",
  "Water Supply": "bg-info/15 text-info",
  "Stray Animals": "bg-chart-5/15 text-chart-5",
}

export function CategoryIcon({
  category,
  size = "md",
  className,
}: {
  category: ComplaintCategory
  size?: "sm" | "md" | "lg"
  className?: string
}) {
  const Icon = icons[category] ?? CircleAlert
  const sizeMap = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
  }
  const iconSizeMap = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-6 w-6",
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-lg",
        sizeMap[size],
        colors[category],
        className
      )}
    >
      <Icon className={iconSizeMap[size]} />
    </div>
  )
}
