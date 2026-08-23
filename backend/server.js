const express = require("express");
const cors = require("cors");
require("dotenv").config();

const journeyRoutes = require("./routes/journeyRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "JourneyGuardian backend is running 🚀",
  });
});

app.use("/api", journeyRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `JourneyGuardian server running on port ${PORT} 🚀`
  );
});