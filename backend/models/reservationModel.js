const db = require("../config/db");

const STATS = `SELECT COALESCE(SUM(poids_kg),0) AS kg,
                      COALESCE(SUM(economie),0) AS economie,
                      COUNT(*) AS nb FROM reservations`;

const Reservation = {
  create: (d, cb) =>
    db.query(
      `INSERT INTO reservations (user_id, panier_id, titre, quantite, total, poids_kg, economie)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [d.user_id, d.panier_id, d.titre, d.quantite, d.total, d.poids_kg, d.economie], cb),
  getByUser: (userId, cb) =>
    db.query("SELECT * FROM reservations WHERE user_id=? ORDER BY id DESC", [userId], cb),
  statsGlobal: (cb) => db.query(STATS, cb),
  statsUser: (userId, cb) => db.query(STATS + " WHERE user_id=?", [userId], cb),
};
module.exports = Reservation;