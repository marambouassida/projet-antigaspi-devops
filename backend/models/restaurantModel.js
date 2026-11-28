const db = require("../config/db");

const Restaurant = {
  create: (d, cb) =>
    db.query(
      "INSERT INTO restaurants (nom, type, adresse, lat, lng) VALUES (?, ?, ?, ?, ?)",
      [d.nom, d.type, d.adresse, d.lat, d.lng], cb),
  getAll: (cb) => db.query("SELECT * FROM restaurants ORDER BY id", cb),
  getById: (id, cb) => db.query("SELECT * FROM restaurants WHERE id=?", [id], cb),
  update: (id, d, cb) =>
    db.query(
      "UPDATE restaurants SET nom=?, type=?, adresse=?, lat=?, lng=? WHERE id=?",
      [d.nom, d.type, d.adresse, d.lat, d.lng, id], cb),
  delete: (id, cb) => db.query("DELETE FROM restaurants WHERE id=?", [id], cb),
};
module.exports = Restaurant;