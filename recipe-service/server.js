const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");
const recipeRoutes = require("./routes/recipeRoutes");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Recipe Service running" });
});

app.use("/", recipeRoutes);

const PORT = process.env.PORT || 5002;
app.listen(PORT, () => console.log(`Recipe Service running on port ${PORT}`));
