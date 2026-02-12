import { createClient } from '@supabase/supabase-js'

import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.join(__dirname, '../.env') })

const SUPABASE_URL = process.env.VITE_SUPABASE_URL
const SERVICE_KEY = process.env.VITE_SUPABASE_SERVICE_ROLE_KEY

if (!SUPABASE_URL || !SERVICE_KEY) {
    console.error("Missing env vars")
    process.exit(1)
}

const supabase = createClient(SUPABASE_URL, SERVICE_KEY, {
    auth: {
        autoRefreshToken: false,
        persistSession: false
    }
})

const BRANCHES = ['CSE', 'ECE', 'ME', 'EE', 'CE', 'IT', 'AI', 'DS']

const SEM_1_SUBJECTS = [
    {
        code: 'BAS-103', name: 'Engineering Mathematics-I', icon: 'calculate', type: 'Core',
        units: [
            { unit_number: 1, name: 'Matrices', description: 'Inverse, Rank, System of Linear Equations, Cayley-Hamilton, Eigen Values/Vectors', total_questions: 10 },
            { unit_number: 2, name: 'Differential Calculus-I', description: 'Successive Differentiation, Leibnitz Theorem, Partial Derivatives, Euler Theorem', total_questions: 10 },
            { unit_number: 3, name: 'Differential Calculus-II', description: 'Taylor/Maclaurin Series, Jacobians, Maxima/Minima, Lagrange Multipliers', total_questions: 10 },
            { unit_number: 4, name: 'Multiple Integration', description: 'Double/Triple Integrals, Change of Order, Beta & Gamma Functions', total_questions: 10 },
            { unit_number: 5, name: 'Vector Calculus', description: 'Gradient, Divergence, Curl, Line/Surface/Volume Integrals, Gauss/Green/Stokes', total_questions: 10 }
        ]
    },
    {
        code: 'BAS-101', name: 'Engineering Physics', icon: 'science', type: 'Core',
        units: [
            { unit_number: 1, name: 'Quantum Mechanics', description: 'Planck’s Theory, Compton Effect, Schrodinger Wave Equation, Particle in Box', total_questions: 10 },
            { unit_number: 2, name: 'Electromagnetic Field Theory', description: 'Maxwell Equations, Poynting Vector, EM Waves in Vacuum/Dielectric', total_questions: 10 },
            { unit_number: 3, name: 'Wave Optics', description: 'Interference, Newton’s Rings, Diffraction, Grating, Rayleigh Criterion', total_questions: 10 },
            { unit_number: 4, name: 'Fiber Optics & Laser', description: 'Optical Fibers, Acceptance Angle, Ruby/He-Ne Laser, Applications', total_questions: 10 },
            { unit_number: 5, name: 'Superconductors & Nano-Materials', description: 'Meissner Effect, Type I/II, High Tc Superconductors, Nanomaterials', total_questions: 10 }
        ]
    },
    {
        code: 'BEE-101', name: 'Fund. of Electrical Engineering', icon: 'electric_bolt', type: 'Core',
        units: [
            { unit_number: 1, name: 'DC Circuits', description: 'Circuit Elements, KCL/KVL, Thevenin/Norton/Superposition Theorems', total_questions: 10 },
            { unit_number: 2, name: 'Steady-State AC Circuits', description: 'RLC Series/Parallel, Resonance, Power Factor, 3-Phase Systems', total_questions: 10 },
            { unit_number: 3, name: 'Transformers', description: 'Principle, EMF Equation, Equivalent Circuit, Losses, Efficiency', total_questions: 10 },
            { unit_number: 4, name: 'Electrical Machines', description: 'DC Machines, Induction Motors (3-Phase/1-Phase), Synchronous Machines', total_questions: 10 },
            { unit_number: 5, name: 'Electrical Installations', description: 'Switchgear, Fuse, MCB, Earthing, Battery, Wiring', total_questions: 10 }
        ]
    },
    {
        code: 'BCS-101', name: 'Programming for Problem Solving', icon: 'terminal', type: 'Core',
        units: [
            { unit_number: 1, name: 'Basics of Programming', description: 'Algorithms, Flowcharts, C Basics, Data Types, Operators (Arithmetic/Logical)', total_questions: 10 },
            { unit_number: 2, name: 'Conditionals & Loops', description: 'If-Else, Switch, While, Do-While, For Loops, Break/Continue', total_questions: 10 },
            { unit_number: 3, name: 'Arrays & Functions', description: '1D/2D Arrays, Searching/Sorting, Functions, Recursion, Parameter Passing', total_questions: 10 },
            { unit_number: 4, name: 'Pointers & Strings', description: 'Pointer Basics, Dynamic Memory, String Functions (strlen, strcpy, etc.)', total_questions: 10 },
            { unit_number: 5, name: 'Structures & File Handling', description: 'Structure, Union, Enum, File Operations (Open, Read, Write)', total_questions: 10 }
        ]
    },
    {
        code: 'BAI-101', name: 'Introduction to Engineering & AI', icon: 'smart_toy', type: 'Core',
        units: [
            { unit_number: 1, name: 'Engineering Overview', description: 'Branches, Industries, Role of Engineers, Ethics', total_questions: 10 },
            { unit_number: 2, name: 'Introduction to AI', description: 'Definitions, History, Types (Weak/Strong), Applications', total_questions: 10 },
            { unit_number: 3, name: 'Machine Learning Basics', description: 'Supervised, Unsupervised, Reinforcement Learning Concepts', total_questions: 10 },
            { unit_number: 4, name: 'Data & Neural Nets', description: 'Data Types, Big Data, Basic Neural Network Structure', total_questions: 10 },
            { unit_number: 5, name: 'AI in Engineering', description: 'Smart Cities, Manufacturing, Healthcare, Future Trends', total_questions: 10 }
        ]
    }
]

const SEM_2_SUBJECTS = [
    {
        code: 'BAS-203', name: 'Engineering Mathematics-II', icon: 'functions', type: 'Core',
        units: [
            { unit_number: 1, name: 'Ordinary Differential Equations', description: 'Linear ODEs with Constant Coefficients, Cauchy-Euler, Variation of Parameters', total_questions: 10 },
            { unit_number: 2, name: 'Multivariable Calculus', description: 'Application to Area, Volume, Centre of Gravity, Moment of Inertia', total_questions: 10 },
            { unit_number: 3, name: 'Sequence & Series', description: 'Convergence Tests (Ratio, Root, Comparison), Fourier Series', total_questions: 10 },
            { unit_number: 4, name: 'Complex Variable - Differentiation', description: 'Analytic Functions, C-R Equations, Harmonic Functions', total_questions: 10 },
            { unit_number: 5, name: 'Complex Variable - Integration', description: 'Cauchy Integral Theorem/Formula, Taylor/Laurent Series, Residues', total_questions: 10 }
        ]
    },
    {
        code: 'BAS-202', name: 'Engineering Chemistry', icon: 'science', type: 'Core',
        units: [
            { unit_number: 1, name: 'Atomic & Molecular Structure', description: 'MO Theory (homonuclear/heteronuclear), Band Theory, Liquid Crystals, Nanomaterials, Green Chemistry', total_questions: 10 },
            { unit_number: 2, name: 'Spectroscopy & Stereochemistry', description: 'UV-Visible, IR, NMR (H-1), Optical Isomerism, Geometrical Isomerism', total_questions: 10 },
            { unit_number: 3, name: 'Electrochemistry & Corrosion', description: 'Nernst Eq, Batteries (Lead-Acid), Corrosion (Types, Control), Cement', total_questions: 10 },
            { unit_number: 4, name: 'Water Technology', description: 'Hardness, Zeolite/Ion-Exchange, Breakpoint Chlorination, Fuel Characteristics', total_questions: 10 },
            { unit_number: 5, name: 'Polymers & Organometallics', description: 'Polymerization types, Conducting Polymers, Organometallic Compounds (Grignard)', total_questions: 10 }
        ]
    },
    {
        code: 'BEC-201', name: 'Fund. of Electronics Engineering', icon: 'memory', type: 'Core',
        units: [
            { unit_number: 1, name: 'Semiconductor Diodes', description: 'PN Junction, V-I Characteristics, Zener Diode, Rectifiers, Clippers/Clampers', total_questions: 10 },
            { unit_number: 2, name: 'BJT & Application', description: 'BJT Configurations (CB, CE, CC), Biasing, CE Amplifier', total_questions: 10 },
            { unit_number: 3, name: 'FET & MOSFET', description: 'JFET Construction/Working, MOSFET (Depletion/Enhancement)', total_questions: 10 },
            { unit_number: 4, name: 'Op-Amps', description: 'Ideal Op-Amp, Inverting/Non-inverting, Integrator, Differentiator', total_questions: 10 },
            { unit_number: 5, name: 'Digital Electronics', description: 'Number Systems, Logic Gates, Boolean Algebra, K-Map, IoT Basics', total_questions: 10 }
        ]
    },
    {
        code: 'BME-201', name: 'Fund. of Mechanical Engineering', icon: 'settings', type: 'Core',
        units: [
            { unit_number: 1, name: 'Force Systems', description: 'Coplanar/Non-Coplanar Forces, Moment, Friction, Beam Reactions', total_questions: 10 },
            { unit_number: 2, name: 'Mechanics of Solids', description: 'Stress-Strain, Hooke’s Law, Elastic Constants, SFD & BMD', total_questions: 10 },
            { unit_number: 3, name: 'Thermodynamics', description: 'Laws of Thermodynamics, Heat Engines, Rankine Cycle, IC Engines (Otto/Diesel)', total_questions: 10 },
            { unit_number: 4, name: 'Fluid Mechanics', description: 'Fluid Properties, Pascal Law, Bernoulli Eq., Turbines/Pumps', total_questions: 10 },
            { unit_number: 5, name: 'Mechatronics & Measurements', description: 'Sensors, Actuators, Vernier Caliper, Errors in Measurement', total_questions: 10 }
        ]
    },
    {
        code: 'BAS-204', name: 'Environment & Ecology', icon: 'forest', type: 'Core',
        units: [
            { unit_number: 1, name: 'Ecosystems & Resources', description: 'Ecosystem Structure, Food Chains, Mineral/Food/Energy Resources', total_questions: 10 },
            { unit_number: 2, name: 'Biodiversity', description: 'Genetic/Species Diversity, Threats, Conservation', total_questions: 10 },
            { unit_number: 3, name: 'Pollution', description: 'Air, Water, Soil, Noise, Thermal, Nuclear Pollution', total_questions: 10 },
            { unit_number: 4, name: 'Social Issues', description: 'Sustainable Development, Water Conservation, Climate Change, Laws', total_questions: 10 },
            { unit_number: 5, name: 'Human Population', description: 'Population Growth, Health, Human Rights, Value Education', total_questions: 10 }
        ]
    },
    {
        code: 'BAS-205', name: 'Soft Skills', icon: 'record_voice_over', type: 'Core',
        units: [
            { unit_number: 1, name: 'Communication Basics', description: 'Process, Barriers, Flow of Communication', total_questions: 10 },
            { unit_number: 2, name: 'Listening & Speaking', description: 'Active Listening, Pronunciation, Public Speaking', total_questions: 10 },
            { unit_number: 3, name: 'Reading & Writing', description: 'Comprehension, Précis Writing, Report Writing', total_questions: 10 },
            { unit_number: 4, name: 'Presentation Skills', description: 'Body Language, Visual Aids, Interview Skills', total_questions: 10 },
            { unit_number: 5, name: 'Group Dynamics', description: 'Leadership, Teamwork, Group Discussions', total_questions: 10 }
        ]
    }
]


async function main() {
    console.log('Starting Syllabus Update...')
    console.log('Target URL:', SUPABASE_URL)

    // 1. Fetch existing Sem 1 & 2 subjects to get their IDs
    console.log('Fetching old data to delete...')
    const { data: oldSubjects, error: fetchError } = await supabase
        .from('subjects')
        .select('id')
        .in('semester', [1, 2])

    if (fetchError) {
        console.error('Error fetching old subjects:', fetchError)
        return
    }

    if (oldSubjects && oldSubjects.length > 0) {
        const ids = oldSubjects.map(s => s.id)

        // 2. Delete units belonging to these subjects
        console.log(`Deleting units for ${ids.length} subjects...`)
        const { error: deleteUnitsError } = await supabase
            .from('units')
            .delete()
            .in('subject_id', ids)

        if (deleteUnitsError) {
            console.error('Error deleting old units:', deleteUnitsError)
            return
        }

        // 3. Delete the subjects themselves
        console.log('Deleting subjects...')
        const { error: deleteSubError } = await supabase
            .from('subjects')
            .delete()
            .in('id', ids)

        if (deleteSubError) {
            console.error('Error deleting old subjects:', deleteSubError)
            return
        }
    } else {
        console.log('No existing Sem 1/2 subjects found to delete.')
    }

    // 4. Insert new data
    console.log('Inserting new valid syllabus...')

    for (const p of BRANCHES) {
        process.stdout.write(`Processing ${p}: `)

        // Insert Sem 1
        for (const sub of SEM_1_SUBJECTS) {
            await insertSubject(p, 1, sub)
        }

        // Insert Sem 2
        for (const sub of SEM_2_SUBJECTS) {
            await insertSubject(p, 2, sub)
        }
        console.log('Done.')
    }

    console.log('✅ Syllabus Correction Complete!')
}

async function insertSubject(branch, sem, subject) {
    const { data, error } = await supabase
        .from('subjects')
        .insert({
            code: subject.code,
            name: subject.name,
            branch: branch,
            year: 1,
            semester: sem,
            icon: subject.icon,
            type: subject.type
        })
        .select()

    if (error) {
        console.error(`Error inserting ${subject.name} for ${branch}:`, error)
        return
    }

    const subjectId = data[0].id

    // Insert units
    const unitsPayload = subject.units.map(u => ({
        subject_id: subjectId,
        unit_number: u.unit_number,
        name: u.name,
        description: u.description,
        total_questions: u.total_questions,
        content: null // Start empty
    }))

    const { error: unitError } = await supabase
        .from('units')
        .insert(unitsPayload)

    if (unitError) {
        console.error(`Error inserting units for ${subject.name}:`, unitError)
    }
}

main().catch(err => console.error('Fatal Error:', err))
