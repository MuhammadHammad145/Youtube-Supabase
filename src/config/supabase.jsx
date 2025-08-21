import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://kkkephbahqlnepoppofi.supabase.co'
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtra2VwaGJhaHFsbmVwb3Bwb2ZpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU2ODkwNDQsImV4cCI6MjA3MTI2NTA0NH0.qKkl-cicP335PFjKzCYypdUfTg2VV-nBPvv0dqtpuF8"
const supabase = createClient(supabaseUrl, supabaseKey)

export {supabase}


