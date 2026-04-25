const sql = require('mssql');

const config = {
    user: 'lms_user',
    password: 'Anuaman6$191817',
    server: 'localhost',
    database: 'LMS',
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

// 🔥 الحل الصح
let pool;

const getPool = async () => {
    try {
        if (!pool) {
            pool = await sql.connect(config);
            console.log("Connected to SQL Server");
        }
        return pool;
    } catch (err) {
        console.log("DB Error:", err);
        throw err; // 🔴 مهم عشان يظهر error صح
    }
};

module.exports = { sql, getPool };