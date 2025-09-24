import { createClient } from "@/lib/supabase/server"

export interface Incident {
  id: string
  incident_number: string
  title: string
  description?: string
  severity: "low" | "medium" | "high" | "critical"
  status: "active" | "dispatched" | "in_progress" | "resolved" | "cancelled"
  location_address: string
  location_coordinates?: string
  reporter_name?: string
  reporter_phone?: string
  reporter_email?: string
  created_at: string
  updated_at: string
  resolved_at?: string
}

export interface Team {
  id: string
  team_number: string
  name: string
  status: "available" | "dispatched" | "on_scene" | "returning" | "maintenance"
  captain_name: string
  captain_phone?: string
  member_count: number
  location_address?: string
  location_coordinates?: string
  created_at: string
  updated_at: string
}

export interface Equipment {
  id: string
  team_id: string
  name: string
  type: string
  status: "operational" | "maintenance" | "out_of_service"
  last_maintenance?: string
  next_maintenance?: string
  created_at: string
  updated_at: string
}

export interface Dispatch {
  id: string
  incident_id: string
  team_id: string
  status: "dispatched" | "en_route" | "on_scene" | "completed"
  dispatched_at: string
  arrived_at?: string
  completed_at?: string
  notes?: string
  created_at: string
  updated_at: string
}

export async function getIncidents(): Promise<Incident[]> {
  const supabase = await createClient()
  const { data, error } = await supabase.from("incidents").select("*").order("created_at", { ascending: false })

  if (error) throw error
  return data || []
}

export async function getTeams(): Promise<Team[]> {
  const supabase = await createClient()
  const { data, error } = await supabase.from("teams").select("*").order("team_number")

  if (error) throw error
  return data || []
}

export async function getDispatches(): Promise<(Dispatch & { incident: Incident; team: Team })[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("dispatches")
    .select(`
      *,
      incident:incidents(*),
      team:teams(*)
    `)
    .order("dispatched_at", { ascending: false })

  if (error) throw error
  return data || []
}

export async function updateIncidentStatus(id: string, status: Incident["status"]): Promise<void> {
  const supabase = await createClient()
  const { error } = await supabase
    .from("incidents")
    .update({
      status,
      updated_at: new Date().toISOString(),
      ...(status === "resolved" ? { resolved_at: new Date().toISOString() } : {}),
    })
    .eq("id", id)

  if (error) throw error
}

export async function updateTeamStatus(id: string, status: Team["status"]): Promise<void> {
  const supabase = await createClient()
  const { error } = await supabase
    .from("teams")
    .update({
      status,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)

  if (error) throw error
}

export async function createDispatch(incident_id: string, team_id: string, notes?: string): Promise<void> {
  const supabase = await createClient()
  const { error } = await supabase.from("dispatches").insert({
    incident_id,
    team_id,
    status: "dispatched",
    dispatched_at: new Date().toISOString(),
    notes,
  })

  if (error) throw error
}
