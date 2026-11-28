const Panier = require("../models/panierModel");
const Reservation = require("../models/reservationModel");

exports.createReservation = (req, res) => {
  const { user_id, panier_id } = req.body;
  const qte = Number(req.body.quantite) || 1;

  Panier.getById(panier_id, (err, rows) => {
    if (err) return res.status(500).json({ error: "Erreur serveur" });
    if (rows.length === 0) return res.status(404).json({ error: "Panier introuvable" });
    const p = rows[0];

    // 1) on retire le stock (échoue si plus assez de paniers)
    Panier.reserveStock(panier_id, qte, (err, result) => {
      if (err) return res.status(500).json({ error: "Erreur serveur" });
      if (result.affectedRows === 0)
        return res.status(409).json({ error: "Stock insuffisant, quelqu'un a été plus rapide !" });

      // 2) on enregistre la réservation avec l'économie calculée
      Reservation.create(
        {
          user_id,
          panier_id,
          titre: p.titre,
          quantite: qte,
          total: p.prix_reduit * qte,
          poids_kg: p.poids_kg * qte,
          economie: (p.prix_original - p.prix_reduit) * qte,
        },
        (err) => {
          if (err) return res.status(500).json({ error: "Erreur lors de la réservation" });
          res.status(201).json({ message: "Réservation confirmée" });
        }
      );
    });
  });
};

exports.getUserReservations = (req, res) => {
  Reservation.getByUser(req.params.id, (err, rows) => {
    if (err) res.status(500).json({ error: "Erreur serveur" });
    else res.json(rows);
  });
};

exports.getGlobalStats = (req, res) => {
  Reservation.statsGlobal((err, rows) => {
    if (err) res.status(500).json({ error: "Erreur serveur" });
    else res.json(rows[0]);
  });
};

exports.getUserStats = (req, res) => {
  Reservation.statsUser(req.params.id, (err, rows) => {
    if (err) res.status(500).json({ error: "Erreur serveur" });
    else res.json(rows[0]);
  });
};