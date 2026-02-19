"use client"

import { useState, useTransition } from "react"
import { ThumbsUp, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { upvoteComplaint } from "@/app/complaint/actions"

export function UpvoteButton({
  complaintId,
  currentUpvotes,
}: {
  complaintId: string
  currentUpvotes: number
}) {
  const [isPending, startTransition] = useTransition()
  const [upvotes, setUpvotes] = useState(currentUpvotes)
  const [hasVoted, setHasVoted] = useState(false)

  function handleUpvote() {
    if (hasVoted) {
      toast.info("You have already upvoted this complaint")
      return
    }

    const voterIdentifier = `anon_${Date.now()}_${Math.random().toString(36).slice(2)}`

    startTransition(async () => {
      const result = await upvoteComplaint(complaintId, voterIdentifier)
      if (result.success) {
        setUpvotes((prev) => prev + 1)
        setHasVoted(true)
        toast.success("Upvoted! Thank you for supporting this issue.")
      } else {
        toast.error(result.error ?? "Failed to upvote")
      }
    })
  }

  return (
    <button
      onClick={handleUpvote}
      disabled={isPending || hasVoted}
      className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all ${
        hasVoted
          ? "border-primary/30 bg-primary/10 text-primary"
          : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-primary/5"
      } disabled:opacity-60`}
    >
      {isPending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <ThumbsUp className={`h-4 w-4 ${hasVoted ? "fill-primary" : ""}`} />
      )}
      <span className="font-semibold">{upvotes}</span>
      <span className="hidden sm:inline">{hasVoted ? "Upvoted" : "Upvote"}</span>
    </button>
  )
}
