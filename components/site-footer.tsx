import { MapPin } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-8 md:flex-row md:justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
            <MapPin className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-sm font-semibold text-foreground">NellaiFix</span>
        </div>
        <p className="text-center text-xs text-muted-foreground">
          A civic complaint platform for Tirunelveli. Making our city better, one report at a time.
        </p>
        <p className="text-xs text-muted-foreground">
          Built for Tirunelveli Corporation
        </p>
      </div>
    </footer>
  )
}
