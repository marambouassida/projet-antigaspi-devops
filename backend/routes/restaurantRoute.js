const express = require("express");
const router = express.Router();
const c = require("../controllers/restaurantController");

router.post("/restaurants", c.createRestaurant);
router.get("/restaurants", c.getRestaurants);
router.get("/restaurants/:id", c.getRestaurant);
router.put("/restaurants/:id", c.updateRestaurant);
router.delete("/restaurants/:id", c.deleteRestaurant);

module.exports = router;