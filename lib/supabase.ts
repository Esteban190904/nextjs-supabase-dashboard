import { createClient } from '@supabase/supabase-js'

// Aquí le decimos a la app dónde está tu base de datos y cuál es la llave
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Exportamos esta variable "supabase" para usarla en toda la app
export const supabase = createClient(supabaseUrl, supabaseKey)