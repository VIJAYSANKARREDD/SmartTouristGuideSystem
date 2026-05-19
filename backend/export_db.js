const mysql = require('mysql');
const fs = require('fs');
const path = require('path');

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "VIJAYREDDY",
    database: "smart_tourist_guide"
});

db.connect((err) => {
    if (err) {
        console.error("❌ Database connection failed:", err);
        process.exit(1);
    }
    console.log("🔌 Connected to local database. Starting export...");
    
    // Get all tables
    db.query("SHOW TABLES", async (err, results) => {
        if (err) {
            console.error("❌ Failed to list tables:", err);
            db.end();
            process.exit(1);
        }
        
        const tables = results.map(row => Object.values(row)[0]);
        let sqlDump = `-- Smart Tourist Guide System Database Dump\n`;
        sqlDump += `-- Generated on ${new Date().toISOString()}\n\n`;
        sqlDump += `SET FOREIGN_KEY_CHECKS = 0;\n\n`;
        
        for (const table of tables) {
            console.log(`📦 Exporting table structure and data: ${table}`);
            
            // Get CREATE TABLE statement
            const createTablePromise = new Promise((resolve) => {
                db.query(`SHOW CREATE TABLE \`${table}\``, (err, res) => {
                    if (err) resolve('');
                    else resolve(res[0]['Create Table'] + ';\n\n');
                });
            });
            
            // Get data
            const selectDataPromise = new Promise((resolve) => {
                db.query(`SELECT * FROM \`${table}\``, (err, rows) => {
                    if (err || rows.length === 0) resolve('');
                    else {
                        let insertStmt = '';
                        rows.forEach(row => {
                            const keys = Object.keys(row).map(k => `\`${k}\``).join(', ');
                            const values = Object.values(row).map(val => mysql.escape(val)).join(', ');
                            insertStmt += `INSERT INTO \`${table}\` (${keys}) VALUES (${values});\n`;
                        });
                        insertStmt += '\n';
                        resolve(insertStmt);
                    }
                });
            });
            
            const createTableSql = await createTablePromise;
            const insertSql = await selectDataPromise;
            
            sqlDump += `DROP TABLE IF EXISTS \`${table}\`;\n`;
            sqlDump += createTableSql;
            sqlDump += insertSql;
        }
        
        sqlDump += `SET FOREIGN_KEY_CHECKS = 1;\n`;
        
        // Save to backend directory
        const outputPath = path.join(__dirname, 'backup.sql');
        fs.writeFileSync(outputPath, sqlDump, 'utf8');
        console.log(`\n🎉 Success! Database exported perfectly to: ${outputPath}`);
        db.end();
    });
});
