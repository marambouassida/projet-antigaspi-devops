const Restaurant = require("../models/restaurantModel");

exports.createRestaurant = (req, res) => {
  Restaurant.create(req.body, (err, result) => {
    if (err) res.status(500).json({ error: "Erreur lors de l'ajout du restaurant" });
    else res.status(201).json({ message: "Restaurant ajouté", id: result.insertId });
  });
};

exports.getRestaurants = (req, res) => {
  Restaurant.getAll((err, rows) => {
    if (err) res.status(500).json({ error: "Erreur lors de la récupération" });
    else res.json(rows);
  });
};

exports.getRestaurant = (req, res) => {
  Restaurant.getById(req.params.id, (err, rows) => {
    if (err) res.status(500).json({ error: "Erreur serveur" });
    else if (rows.length === 0) res.status(404).json({ error: "Restaurant introuvable" });
    else res.json(rows[0]);
  });
};

exports.updateRestaurant = (req, res) => {
  Restaurant.update(req.params.id, req.body, (err) => {
    if (err) res.status(500).json({ error: "Erreur lors de la mise à jour" });
    else res.json({ message: "Restaurant mis à jour" });
  });
};

exports.deleteRestaurant = (req, res) => {
  Restaurant.delete(req.params.id, (err) => {
    if (err) res.status(500).json({ error: "Erreur lors de la suppression" });
    else res.json({ message: "Restaurant supprimé" });
  });
};