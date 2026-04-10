const express = require("express");
const axios = require("axios");

const router = express.Router();

const USER_SERVICE = process.env.USER_SERVICE_URL || "http://localhost:5001";
const RECIPE_SERVICE = process.env.RECIPE_SERVICE_URL || "http://localhost:5002";
const COMMENT_SERVICE = process.env.COMMENT_SERVICE_URL || "http://localhost:5003";
const NOTIFY_SERVICE = process.env.NOTIFICATION_SERVICE_URL || "http://localhost:5004";

/* ---------------- USER SERVICE ---------------- */
router.post("/users/register", async (req, res) => {
  try {
    const response = await axios.post(`${USER_SERVICE}/register`, req.body);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.response?.data || err.message });
  }
});

router.post("/users/login", async (req, res) => {
  try {
    const response = await axios.post(`${USER_SERVICE}/login`, req.body);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.response?.data || err.message });
  }
});

/* ---------------- RECIPE SERVICE ---------------- */
router.get("/recipes", async (req, res) => {
  try {
    const response = await axios.get(`${RECIPE_SERVICE}/recipes`);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.response?.data || err.message });
  }
});

router.get("/recipes/:id", async (req, res) => {
  try {
    const response = await axios.get(`${RECIPE_SERVICE}/recipes/${req.params.id}`);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.response?.data || err.message });
  }
});

router.post("/recipes", async (req, res) => {
  try {
    const response = await axios.post(`${RECIPE_SERVICE}/recipes`, req.body);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.response?.data || err.message });
  }
});

/* ---------------- COMMENT SERVICE ---------------- */
router.get("/comments/:recipeId", async (req, res) => {
  try {
    const response = await axios.get(`${COMMENT_SERVICE}/comments/${req.params.recipeId}`);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.response?.data || err.message });
  }
});

router.post("/comments", async (req, res) => {
  try {
    const response = await axios.post(`${COMMENT_SERVICE}/comments`, req.body);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.response?.data || err.message });
  }
});

/* ---------------- NOTIFICATION SERVICE ---------------- */
router.post("/notify", async (req, res) => {
  try {
    const response = await axios.post(`${NOTIFY_SERVICE}/notify`, req.body);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.response?.data || err.message });
  }
});

module.exports = router;
