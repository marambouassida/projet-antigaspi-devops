const db = require("../config/db");

const User = {
  create: (username, passwordHash, role, callback) => {
    const sql = "INSERT INTO users (username, password, role) VALUES (?, ?, ?)";
    db.query(sql, [username, passwordHash, role], callback);
  },
  findByUsername: (username, callback) => {
    db.query("SELECT * FROM users WHERE username = ?", [username], callback);
  },
};
module.exports = User;