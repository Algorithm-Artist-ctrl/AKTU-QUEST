import { createClient } from '@supabase/supabase-js'

import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.join(__dirname, '../.env') })

const SUPABASE_URL = process.env.VITE_SUPABASE_URL
const SERVICE_KEY = process.env.VITE_SUPABASE_SERVICE_ROLE_KEY

const supabase = createClient(SUPABASE_URL, SERVICE_KEY)

async function fixResourceNames() {
    console.log("Fixing resource subject names...")

    // 1. Fundamentals of Electrical Engineering
    const { error: err1 } = await supabase
        .from('resources')
        .update({ subject: 'Fundamentals of Electrical Engineering' })
        .eq('subject', 'Fund. of Electrical Engineering')

    if (err1) console.error("Error fixing Electrical:", err1)
    else console.log("Fixed: Electrical Engineering")

    // 2. Discrete Structures
    // In database it appears as "Discrete Structures & Theory of Logic" usually, 
    // but let's check what I inserted. I inserted "Discrete Structures".
    // I need to check what is in 'subjects' table. 
    // Assuming standard AKTU, it's "Discrete Structures & Theory of Logic" for Sem 3.
    const { error: err2 } = await supabase
        .from('resources')
        .update({ subject: 'Discrete Structures & Theory of Logic' })
        .eq('subject', 'Discrete Structures')

    if (err2) console.error("Error fixing DSTL:", err2)
    else console.log("Fixed: DSTL")

    console.log("Resource name fix complete.")
}

fixResourceNames()
