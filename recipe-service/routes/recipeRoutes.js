const express = require("express");
const { addRecipe, getAllRecipes, getRecipeById } = require("../controller/recipeController");

const router = express.Router();

router.post("/recipes", addRecipe);
router.get("/recipes", getAllRecipes);
router.get("/recipes/:id", getRecipeById);

module.exports = router;
