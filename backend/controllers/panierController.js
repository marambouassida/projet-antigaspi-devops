const Panier = require("../models/panierModel");

exports.createPanier = (req, res) => {
  Panier.create(req.body, (err, result) => {
    if (err) res.status(500).json({ error: "Erreur lors de l'ajout du panier" });
    else res.status(201).json({ message: "Panier publié", id: result.insertId });
  });
};

exports.getPaniers = (req, res) => {
  Panier.getAll((err, rows) => {
    if (err) res.status(500).json({ error: "Erreur lors de la récupération" });
    else res.json(rows);
  });
};

exports.getPanier = (req, res) => {
  Panier.getById(req.params.id, (err, rows) => {
    if (err) res.status(500).json({ error: "Erreur serveur" });
    else if (rows.length === 0) res.status(404).json({ error: "Panier introuvable" });
    else res.json(rows[0]);
  });
};

exports.updatePanier = (req, res) => {
  Panier.update(req.params.id, req.body, (err) => {
    if (err) res.status(500).json({ error: "Erreur lors de la mise à jour" });
    else res.json({ message: "Panier mis à jour" });
  });
};

exports.deletePanier = (req, res) => {
  Panier.delete(req.params.id, (err) => {
    if (err) res.status(500).json({ error: "Erreur lors de la suppression" });
    else res.json({ message: "Panier supprimé" });
  });
};
