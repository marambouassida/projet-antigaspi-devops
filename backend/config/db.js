const mysql = require("mysql2");

// pool = même API que createConnection, mais ne se coupe pas après inactivité
const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "", 
  database: process.env.DB_NAME || "projet_dev",
  decimalNumbers: true, // DECIMAL renvoyé en nombre et non en texte
});

module.exports = db;
