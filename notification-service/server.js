const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const { sendNotification } = require("./services/emailService");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Notification Service running" });
});

app.post("/notify", (req, res) => {
  const { message } = req.body;
  sendNotification(message || "New notification");
  res.json({ message: "Notification sent successfully" });
});

const PORT = process.env.PORT || 5004;
app.listen(PORT, () => console.log(`Notification Service running on port ${PORT}`));
