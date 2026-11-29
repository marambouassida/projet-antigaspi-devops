const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Give the backend root a useful response when opened in a browser.
app.get("/", (req, res) => {
  res.json({
    message: "Anti-Gaspi API is running",
    health: "/api/health",
  });
});

// Route de santé (utile pour les tests smoke du projet DevOps)
app.get("/api/health", (req, res) => res.status(500).json({ status: "ko" }));
app.use("/api", require("./routes/authRoute"));
app.use("/api", require("./routes/restaurantRoute"));
app.use("/api", require("./routes/panierRoute"));
app.use("/api", require("./routes/reservationRoute"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serveur backend démarré sur http://localhost:${PORT}`);
});
