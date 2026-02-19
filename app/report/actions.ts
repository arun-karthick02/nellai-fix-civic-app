"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

interface ReportFormData {
  title: string
  description: string
  category: string
  latitude: number
  longitude: number
  address: string
  reporter_name: string
  reporter_phone: string
  image_url?: string
}

export async function submitComplaint(formData: ReportFormData) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("complaints")
    .insert({
      title: formData.title,
      description: formData.description,
      category: formData.category,
      latitude: formData.latitude,
      longitude: formData.longitude,
      address: formData.address,
      reporter_name: formData.reporter_name,
      reporter_phone: formData.reporter_phone,
      image_url: formData.image_url ?? null,
      status: "pending",
      upvotes: 0,
      escalated: false,
    })
    .select()
    .single()

  if (error) {
    return { success: false, error: error.message }
  }

  // Update leaderboard
  const { data: existing } = await supabase
    .from("leaderboard")
    .select("*")
    .eq("reporter_name", formData.reporter_name)
    .single()

  if (existing) {
    await supabase
      .from("leaderboard")
      .update({
        total_reports: existing.total_reports + 1,
        reward_points: existing.reward_points + 10,
        updated_at: new Date().toISOString(),
      })
      .eq("id", existing.id)
  } else {
    await supabase.from("leaderboard").insert({
      reporter_name: formData.reporter_name,
      reporter_phone: formData.reporter_phone,
      total_reports: 1,
      resolved_reports: 0,
      reward_points: 10,
    })
  }

  revalidatePath("/")
  revalidatePath("/dashboard")
  revalidatePath("/map")
  revalidatePath("/leaderboard")

  return { success: true, data }
}
