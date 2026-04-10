const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");
const commentRoutes = require("./routes/commentRoutes");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Comment Service running" });
});

app.use("/", commentRoutes);

const PORT = process.env.PORT || 5003;
app.listen(PORT, () => console.log(`Comment Service running on port ${PORT}`));
