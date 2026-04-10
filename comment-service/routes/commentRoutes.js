const express = require("express");
const { addComment, getCommentsByRecipe } = require("../controller/commentController");

const router = express.Router();

router.post("/comments", addComment);
router.get("/comments/:recipeId", getCommentsByRecipe);

module.exports = router;
