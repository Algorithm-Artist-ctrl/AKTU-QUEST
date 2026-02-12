const fs = require('fs');
const pdf = require('pdf-parse');
const path = require('path');

console.log("PDF Require Type:", typeof pdf);
console.log("PDF Require Value:", pdf);

const PDF_PATH = '/Users/TARUN/Documents/Vibe coading/AKTU QUEST/btech-1-sem-fundamentals-of-mechanical-engineering-bme101-2023.pdf';

async function extractText() {
    try {
        if (!fs.existsSync(PDF_PATH)) {
            console.error("File not found:", PDF_PATH);
            return;
        }

        const dataBuffer = fs.readFileSync(PDF_PATH);
        const data = await pdf(dataBuffer);

        console.log("--- START PDF TEXT ---");
        console.log(data.text.substring(0, 1000)); // Log first 1000 chars
        console.log("--- END PDF TEXT ---");

    } catch (error) {
        console.error("Error reading PDF:", error);
    }
}

extractText();
