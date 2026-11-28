const express = require("express");
const router = express.Router();
const c = require("../controllers/panierController");

router.post("/paniers", c.createPanier);
router.get("/paniers", c.getPaniers);
router.get("/paniers/:id", c.getPanier);
router.put("/paniers/:id", c.updatePanier);
router.delete("/paniers/:id", c.deletePanier);

module.exports = router;