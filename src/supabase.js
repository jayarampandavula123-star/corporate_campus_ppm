import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://uiixomzgybancdwdgtck.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpaXhvbXpneWJhbmNkd2RndGNrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQyODQyOTIsImV4cCI6MjA5OTg2MDI5Mn0.Cb32LW0OfA28PRTJwJ65FZpm8vVFnpmjFKLDP-Jaya0";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
