const Database = require("better-sqlite3");
const path = require("path");

const dbPath = path.join(__dirname, "internships.db");
const db = new Database(dbPath);

db.pragma("journal_mode = WAL");

db.exec(`
    CREATE TABLE IF NOT EXISTS internships (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        company TEXT NOT NULL,
        domain TEXT NOT NULL,
        location TEXT NOT NULL,
        mode TEXT NOT NULL,
        duration TEXT NOT NULL,
        stipend TEXT NOT NULL,
        skills TEXT NOT NULL,
        description TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`);

module.exports = db;