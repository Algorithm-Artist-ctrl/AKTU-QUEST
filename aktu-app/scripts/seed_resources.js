import { createClient } from '@supabase/supabase-js'

import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.join(__dirname, '../.env') })

const SUPABASE_URL = process.env.VITE_SUPABASE_URL
const SERVICE_KEY = process.env.VITE_SUPABASE_SERVICE_ROLE_KEY

const supabase = createClient(SUPABASE_URL, SERVICE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false }
})

const RESOURCES = [
    // Mathematics I
    {
        title: "Mathematics-I (Dec '24 PYQ)",
        description: "AKTU B.Tech 1st Year Previous Year Question Paper 2024-25",
        type: "paper",
        subject: "Engineering Mathematics-I",
        url: "https://gyanaangan.in/resources/mathematics-i-dec24-pyq-1st-year",
        year: 1,
        price_gold: 0
    },
    {
        title: "Mathematics-I (Dec '23 PYQ)",
        description: "AKTU B.Tech 1st Year Previous Year Question Paper 2023-24",
        type: "paper",
        subject: "Engineering Mathematics-I",
        url: "https://gyanaangan.in/resources/mathematics-1-dec23-pyq-1st-year",
        year: 1
    },
    {
        title: "Mathematics-I (Dec '22 PYQ)",
        description: "AKTU B.Tech 1st Year Previous Year Question Paper 2022-23",
        type: "paper",
        subject: "Engineering Mathematics-I",
        url: "https://gyanaangan.in/resources/mathematics-1-dec22-pyq-1st-year",
        year: 1
    },
    {
        title: "Mathematics-I (Dec '19 PYQ)",
        description: "AKTU B.Tech 1st Year Previous Year Question Paper 2019-20",
        type: "paper",
        subject: "Engineering Mathematics-I",
        url: "https://gyanaangan.in/resources/mathematics-1-dec19-pyq-1st-year",
        year: 1
    },

    // Mathematics II
    {
        title: "Mathematics-II (May '24 PYQ)",
        description: "AKTU B.Tech 1st Year Sem 2 Previous Year Question Paper 2023-24",
        type: "paper",
        subject: "Engineering Mathematics-II",
        url: "https://gyanaangan.in/resources/mathematics-2-may24-pyq-1st-year",
        year: 1
    },
    {
        title: "Mathematics-II (May '23 PYQ)",
        description: "AKTU B.Tech 1st Year Sem 2 Previous Year Question Paper 2022-23",
        type: "paper",
        subject: "Engineering Mathematics-II",
        url: "https://gyanaangan.in/resources/mathematics-2-may23-pyq-1st-year",
        year: 1
    },

    // Electrical
    {
        title: "Electrical Engineering (May '23 PYQ)",
        description: "AKTU B.Tech 1st Year Previous Year Question Paper 2022-23",
        type: "paper",
        subject: "Fund. of Electrical Engineering",
        url: "https://gyanaangan.in/resources/electrical-may23-pyq-1st-year",
        year: 1
    },

    // PPS / Computer
    {
        title: "PPS / PSUC (2022 PYQ)",
        description: "Programming for Problem Solving PYQ 2022-23",
        type: "paper",
        subject: "Programming for Problem Solving",
        url: "https://gyanaangan.in/resources/psuc-pyq-2022-mca-1st-year", // Shared with MCA often
        year: 1
    },
    {
        title: "DSTL (Dec '23 PYQ)",
        description: "Discrete Structures PYQ 2023-24 (Relevant for CS/IT)",
        type: "paper",
        subject: "Discrete Structures", // Might need to check if this subject exists in 1st year or 2nd
        url: "https://gyanaangan.in/resources/dstl-dec23-pyq-3rd-sem",
        year: 2
    }
]

async function seedResources() {
    console.log(`Seeding ${RESOURCES.length} resources...`)

    for (const res of RESOURCES) {
        // Check if exists
        const { data: existing } = await supabase
            .from('resources')
            .select('id')
            .eq('url', res.url)
            .single()

        if (existing) {
            console.log(`Skipping existing: ${res.title}`)
            continue
        }

        const { error } = await supabase
            .from('resources')
            .insert({
                title: res.title,
                description: res.description,
                type: res.type,
                subject: res.subject,
                year: res.year,
                url: res.url,
                price_gold: 0,
                is_premium: false
            })

        if (error) console.error(`Failed to insert ${res.title}:`, error)
        else console.log(`Inserted: ${res.title}`)
    }
    console.log('Resource seeding complete.')
}

seedResources()
