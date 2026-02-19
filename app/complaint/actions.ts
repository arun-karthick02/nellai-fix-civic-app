"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function upvoteComplaint(complaintId: string, voterIdentifier: string) {
  const supabase = await createClient()

  // Check if already upvoted
  const { data: existing } = await supabase
    .from("upvotes")
    .select("id")
    .eq("complaint_id", complaintId)
    .eq("voter_identifier", voterIdentifier)
    .single()

  if (existing) {
    return { success: false, error: "You have already upvoted this complaint" }
  }

  // Insert upvote record
  const { error: upvoteError } = await supabase.from("upvotes").insert({
    complaint_id: complaintId,
    voter_identifier: voterIdentifier,
  })

  if (upvoteError) {
    return { success: false, error: upvoteError.message }
  }

  // Increment upvote count on complaint
  const { data: complaint } = await supabase
    .from("complaints")
    .select("upvotes")
    .eq("id", complaintId)
    .single()

  if (complaint) {
    await supabase
      .from("complaints")
      .update({ upvotes: complaint.upvotes + 1 })
      .eq("id", complaintId)
  }

  revalidatePath(`/complaint/${complaintId}`)
  revalidatePath("/dashboard")
  revalidatePath("/")

  return { success: true }
}
