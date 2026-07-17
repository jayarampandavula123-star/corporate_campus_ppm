import { supabase } from "../supabase";

export async function uploadPhoto(photo) {
  if (!photo) return null;

  // Remove spaces and special characters
  const safeFileName = `${Date.now()}-${photo.name.replace(/\s+/g, "-")}`;

  const { error } = await supabase.storage
    .from("maintenance_buckets")
    .upload(safeFileName, photo);

  if (error) {
    throw error;
  }

  const { data } = supabase.storage
    .from("maintenance_buckets")
    .getPublicUrl(safeFileName);

  return data.publicUrl;
}

