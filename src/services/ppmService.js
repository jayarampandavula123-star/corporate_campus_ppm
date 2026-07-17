import { supabase } from "../supabase";

export async function saveMaintenanceRecord(record) {
  const { error } = await supabase
    .from("maintenance_records")
    .insert([record]);

  if (error) {
    throw error;
  }
}
