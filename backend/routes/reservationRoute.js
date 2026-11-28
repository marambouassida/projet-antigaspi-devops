const express = require("express");
const router = express.Router();
const c = require("../controllers/reservationController");

router.post("/reservations", c.createReservation);
router.get("/reservations/user/:id", c.getUserReservations);
router.get("/stats", c.getGlobalStats);
router.get("/stats/user/:id", c.getUserStats);

module.exports = router;