import { ReportForm } from "@/components/report/report-form"
import { FileText } from "lucide-react"

export default function ReportPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="mb-8">
        <div className="mb-3 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Report an Issue</h1>
            <p className="text-sm text-muted-foreground">
              Help improve Tirunelveli by reporting civic problems
            </p>
          </div>
        </div>
      </div>
      <div className="rounded-xl border border-border bg-card p-6">
        <ReportForm />
      </div>
    </div>
  )
}
