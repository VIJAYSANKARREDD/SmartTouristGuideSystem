const mysql = require('mysql');
const fs = require('fs');
const path = require('path');

const connectionString = process.argv[2];

if (!connectionString) {
    console.error("❌ Error: Please provide your Clever Cloud Connection URI as an argument.");
    console.error("👉 Example: node import_db.js \"mysql://user:pass@host:3306/dbname\"");
    process.exit(1);
}

console.log("🔌 Connecting to your cloud database...");
const db = mysql.createConnection(connectionString);

db.connect((err) => {
    if (err) {
        console.error("❌ Cloud connection failed:", err);
        process.exit(1);
    }
    console.log("✅ Connected to cloud database successfully!");

    const backupPath = path.join(__dirname, '../backup.sql');
    if (!fs.existsSync(backupPath)) {
        console.error(`❌ Error: Could not find backup.sql at: ${backupPath}`);
        db.end();
        process.exit(1);
    }

    console.log("📄 Reading backup.sql...");
    const sqlContent = fs.readFileSync(backupPath, 'utf8');

    console.log("⚙️ Parsing SQL statements...");
    // Split statements safely
    const statements = sqlContent
        .replace(/--.*$/gm, '') // Remove single-line comments
        .split(/;\s*$/m)        // Split by semicolon at the end of a line
        .map(s => s.trim())
        .filter(s => s.length > 0);

    console.log(`🚀 Found ${statements.length} SQL statements to execute.`);

    let index = 0;
    const runNext = () => {
        if (index >= statements.length) {
            console.log("\n🎉 Database imported successfully into your cloud database!");
            db.end();
            process.exit(0);
        }

        const stmt = statements[index];
        db.query(stmt, (err) => {
            if (err) {
                // Silently skip drop table warnings/errors
                if (!stmt.toLowerCase().startsWith('drop')) {
                    console.error(`⚠️ Warning during statement execution (${index + 1}/${statements.length}):`, err.message);
                }
            }
            index++;
            if (index % 50 === 0 || index === statements.length) {
                console.log(`📈 Executed ${index}/${statements.length} statements...`);
            }
            runNext();
        });
    };

    runNext();
});
