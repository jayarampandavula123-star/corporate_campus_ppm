import { supabase } from "../supabase";

export async function getDevice(deviceCode) {
  const { data, error } = await supabase
    .from("devices")
    .select("*")
    .eq("device_code", deviceCode)
    .single();

  if (error) {
    throw error;
  }

  return data;
}
