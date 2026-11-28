const db = require("../config/db");

const SELECT_JOIN = `
  SELECT p.*, r.nom AS restaurant_nom, r.type AS restaurant_type, r.lat, r.lng
  FROM paniers p JOIN restaurants r ON r.id = p.restaurant_id`;

const Panier = {
  create: (d, cb) =>
    db.query(
      `INSERT INTO paniers (restaurant_id, titre, description, prix_original,
        prix_reduit, quantite, poids_kg, heure_limite) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [d.restaurant_id, d.titre, d.description, d.prix_original,
       d.prix_reduit, d.quantite, d.poids_kg, d.heure_limite], cb),
  getAll: (cb) => db.query(SELECT_JOIN + " ORDER BY p.id DESC", cb),
  getById: (id, cb) => db.query(SELECT_JOIN + " WHERE p.id=?", [id], cb),
  update: (id, d, cb) =>
    db.query(
      `UPDATE paniers SET restaurant_id=?, titre=?, description=?, prix_original=?,
        prix_reduit=?, quantite=?, poids_kg=?, heure_limite=? WHERE id=?`,
      [d.restaurant_id, d.titre, d.description, d.prix_original,
       d.prix_reduit, d.quantite, d.poids_kg, d.heure_limite, id], cb),
  delete: (id, cb) => db.query("DELETE FROM paniers WHERE id=?", [id], cb),

  // Décrémente le stock seulement s'il en reste assez (évite la sur-réservation)
  reserveStock: (id, qte, cb) =>
    db.query(
      "UPDATE paniers SET quantite = quantite - ? WHERE id=? AND quantite >= ?",
      [qte, id, qte], cb),
};
module.exports = Panier;