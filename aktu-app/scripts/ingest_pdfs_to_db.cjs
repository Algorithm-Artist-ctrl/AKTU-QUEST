const fs = require('fs');
const pdf = require('pdf-parse');
const path = require('path');
const chokidar = require('chokidar');
require('dotenv').config({ path: '../.env' }); // Adjust path if needed, assuming run from root or scripts dir
const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SERVICE_KEY = process.env.VITE_SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_KEY) {
    console.error("Missing SUPABASE_URL or VITE_SUPABASE_SERVICE_ROLE_KEY in .env");
    process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_KEY);

// Root directory to watch
const WATCH_DIR = '/Users/TARUN/Documents/Vibe coading/AKTU QUEST/Subjects';

// Map Filenames to Subject Names (Fallback)
const SUBJECT_MAP = {
    '2023-24.pdf': 'Common',
    'AKTU-1st-yr.pdf': 'Common',
    'BME101 mechanical engg.pdf': 'Fund. of Mechanical Engineering',
    'BME101.pdf': 'Fund. of Mechanical Engineering',
    'Fundamentals Of Electrical Engineering-BEE101.pdf': 'Fund. of Electrical Engineering',
    'Question paper from 2018 to 2022 ( 5 years).pdf': 'Common',
    'btech-1-sem-engineering-physics-bas101-2023.pdf': 'Engineering Physics',
    'btech-1-sem-fundamentals-of-mechanical-engineering-and-mechatronics-kme101t-2021.pdf': 'Fund. of Mechanical Engineering',
    'btech-1-sem-fundamentals-of-mechanical-engineering-bme101-2023.pdf': 'Fund. of Mechanical Engineering',
    'btech-1-sem-fundamentals-of-mechanical-engineering-bme101-mar-2025.pdf': 'Fund. of Mechanical Engineering',
    'btech-2-sem-fundamentals-of-mechanical-engineering-bme201-aug-2024.pdf': 'Fund. of Mechanical Engineering'
};

function getSubjectFromPath(filePath) {
    const filename = path.basename(filePath);
    const parentDir = path.basename(path.dirname(filePath));

    // 1. Check if file is in a known Subject Folder
    // Example: .../Subjects/1st Year/Common/Fund. of Mechanical Engineering/file.pdf
    const knownSubjects = [
        'Fund. of Mechanical Engineering',
        'Engineering Physics',
        'Engineering Chemistry',
        'Basic Electrical Engineering',
        'Engineering Mathematics-I',
        'Engineering Mathematics-II',
        'Fund. of Electronics Engineering',
        'Soft Skills',
        'Environment & Ecology'
    ];

    if (knownSubjects.includes(parentDir)) {
        console.log(`[WATCHER] Detected subject from folder: ${parentDir}`);
        return parentDir;
    }

    // 2. Fallback to Filename Map
    if (SUBJECT_MAP[filename]) return SUBJECT_MAP[filename];

    // 3. Fallback to Keyword Search in Filename
    const lowerFile = filename.toLowerCase();
    if (lowerFile.includes('mechanical')) return 'Fund. of Mechanical Engineering';
    if (lowerFile.includes('electrical')) return 'Fund. of Electrical Engineering';
    if (lowerFile.includes('electronics')) return 'Fund. of Electronics Engineering';
    if (lowerFile.includes('physics')) return 'Engineering Physics';
    if (lowerFile.includes('chemistry')) return 'Engineering Chemistry';
    if (lowerFile.includes('soft skill')) return 'Soft Skills';
    if (lowerFile.includes('mathematics')) return 'Engineering Mathematics-I';

    return 'Common';
}

async function processFile(filePath) {
    const filename = path.basename(filePath);
    if (!filename.toLowerCase().endsWith('.pdf')) return;

    // Ignore dotfiles and node_modules
    if (filePath.includes('/.') || filePath.includes('node_modules')) return;

    console.log(`[WATCHER] Processing update: ${filename}`);

    try {
        const dataBuffer = fs.readFileSync(filePath);
        const data = await pdf(dataBuffer);
        const text = data.text;

        if (!text || text.length < 100) {
            console.warn(`[WATCHER] Skipping ${filename}: Not enough text.`);
            return;
        }

        const subjectName = getSubjectFromPath(filePath);

        // Remove old entry to prevent duplicates
        await supabase.from('resources').delete().eq('title', `PYQ: ${filename}`);

        const { error } = await supabase
            .from('resources')
            .insert({
                title: `PYQ: ${filename}`,
                description: `Extracted text from ${filename}`,
                type: 'pyq_text',
                subject: subjectName,
                url: 'local',
                text_content: text,
                is_premium: false
            });

        if (error) console.error(`[WATCHER] Failed to update ${filename}:`, error.message);
        else console.log(`[WATCHER] Successfully updated: ${filename} as "${subjectName}"`);

    } catch (err) {
        console.error(`[WATCHER] Error processing ${filename}:`, err);
    }
}

async function removeFile(filePath) {
    const filename = path.basename(filePath);
    console.log(`[WATCHER] File removed: ${filename}`);

    const { error } = await supabase
        .from('resources')
        .delete()
        .eq('title', `PYQ: ${filename}`);

    if (error) console.error(`[WATCHER] Failed to delete ${filename} from DB:`, error.message);
    else console.log(`[WATCHER] Deleted entry for ${filename}`);
}

console.log(`Starting Recursive PDF Watcher on: ${WATCH_DIR}`);
console.log("Waiting for file changes...");

const watcher = chokidar.watch(WATCH_DIR, {
    ignored: [/(^|[\/\\])\../, '**/node_modules/**'], // ignore dotfiles and node_modules
    persistent: true,
    depth: 99
});

watcher
    .on('add', path => processFile(path))
    .on('change', path => processFile(path))
    .on('unlink', path => removeFile(path));
