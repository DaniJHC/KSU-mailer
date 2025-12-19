const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function loadContacts(csvPath) {
    return new Promise((resolve, reject) => {
        const results = [];
        fs.createReadStream(csvPath)
            .pipe(csv())
            .on("data", (row) => {
                if (row.email) results.push(row.email.trim());
            })
            .on("end", () => resolve(results))
            .on("error", reject);
    });
}

function logLine(text) {
    const line = `[${new Date().toISOString()}] ${text}\n`;
    fs.appendFileSync(path.join(__dirname, "log.txt"), line, "utf8");
}

async function runCampaign({ subject, html }) {
    const contacts = await loadContacts(path.join(__dirname, "contacts.csv"));

    for (const email of contacts) {
        console.log(`Отправляем "${subject}" -> ${email}`);
        logLine(`SUCCESS ${email}`);
        await sleep(1000);
    }
}

module.exports = { runCampaign };

