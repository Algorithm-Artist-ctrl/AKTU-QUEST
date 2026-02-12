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

const PYQ_CONTENT = [
    {
        subject: "Fund. of Electrical Engineering", // Matches DB exactly
        unitNum: 1,
        questions: [
            { question: "Which theorem states that in any linear, bilateral network, if a source of emf E in any branch produces a current I in any other branch, then the same emf E in the second branch would produce the same current I in the first branch?", options: ["Reciprocity Theorem", "Thevenin's Theorem", "Superposition Theorem", "Millman's Theorem"], correct: 0, explanation: "Reciprocity Theorem (Asked in AKTU 2018-19)." },
            { question: "Kirchhoff's Current Law (KCL) is based on the principle of conservation of:", options: ["Energy", "Charge", "Momentum", "Mass"], correct: 1, explanation: "KCL is based on conservation of charge. (Asked in AKTU 2021-22)." },
            { question: "The internal resistance of an ideal voltage source is:", options: ["Infinite", "Zero", "Very High", "Very Low"], correct: 1, explanation: "Ideal voltage source has zero internal resistance. (Asked in AKTU 2019-20)." }
        ]
    },
    {
        subject: "Engineering Mathematics-I",
        unitNum: 1,
        questions: [
            { question: "If the eigenvalues of a matrix A are 1, 2, 3, then the eigenvalues of A inverse are:", options: ["1, 1/2, 1/3", "1, 2, 3", "-1, -2, -3", "None of these"], correct: 0, explanation: "Eigenvalues of inverse are reciprocals. (Asked in AKTU 2020-21)." },
            { question: "The rank of a null matrix is:", options: ["0", "1", "Infinite", "Undefined"], correct: 0, explanation: "Rank of null matrix is always 0. (Asked in AKTU 2018-19)." }
        ]
    }
]

async function seedPYQs() {
    console.log("Seeding specific PYQ questions...")

    for (const item of PYQ_CONTENT) {
        // Find the unit using ILIKE to be safe
        const { data: subject, error: subErr } = await supabase
            .from('subjects')
            .select('id, name')
            .ilike('name', item.subject)
            .limit(1)
            .maybeSingle()

        if (!subject) {
            console.log(`Subject not found (ILIKE): ${item.subject}`)
            if (subErr) console.error(subErr)
            continue
        }
        console.log(`Found subject: ${subject.name} (ID: ${subject.id})`)

        const { data: unit } = await supabase.from('units')
            .select('id, content')
            .eq('subject_id', subject.id)
            .eq('unit_number', item.unitNum)
            .single()

        if (!unit) {
            console.log(`Unit ${item.unitNum} not found for ${item.subject}`)
            continue
        }

        // Merge existing content with new questions
        const currentContent = unit.content || { quiz: [] }
        const newQuiz = [...(currentContent.quiz || []), ...item.questions]

        const { error } = await supabase
            .from('units')
            .update({ content: { ...currentContent, quiz: newQuiz } })
            .eq('id', unit.id)

        if (error) console.error("Error updating unit:", error)
        else console.log(`Updated ${item.subject} Unit ${item.unitNum} with ${item.questions.length} new PYQs.`)
    }
}

seedPYQs()
