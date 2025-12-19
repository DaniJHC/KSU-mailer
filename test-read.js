// test-read.js
const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

function loadContacts(csvPath) {
    return new Promise((resolve, reject) => {
        const results = [];

        fs.createReadStream(csvPath)
            .pipe(csv())
            .on("data", (row) => {
                if (row.email) {
                    results.push({
                        email: row.email.trim(),
                        name: (row.name || "").trim(),
                    });
                }
            })
            .on("end", () => {
                resolve(results);
            })
            .on("error", (err) => {
                reject(err);
            });
    });
}

async function main() {
    const csvPath = path.join(__dirname, "contacts.csv");

    console.log("Читаем contacts.csv...");

    try {
        const contacts = await loadContacts(csvPath);
        console.log("Найдено контактов:", contacts.length);
        console.log(contacts);
    } catch (err) {
        console.error("Ошибка при чтении CSV:", err.message);
    }
}

main();
