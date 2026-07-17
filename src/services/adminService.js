import { supabase } from "../supabase";

export async function getAllMaintenanceRecords() {
  const { data, error } = await supabase
    .from("maintenance_records")
    .select("*")
    .order("inspection_time", { ascending: false });

  if (error) throw error;

  return data;
}

export async function updateMaintenanceStatus(id, status) {
  const { error } = await supabase
    .from("maintenance_records")
    .update({ status })
    .eq("id", id);

  if (error) throw error;
}
