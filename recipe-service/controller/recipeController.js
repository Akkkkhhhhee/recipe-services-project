const Recipe = require("../models/recipeModel");

exports.addRecipe = async (req, res) => {
  try {
    const { title, description, ingredients, steps, createdBy } = req.body;

    if (!title || !ingredients || !steps || !createdBy) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const recipe = await Recipe.create({
      title,
      description,
      ingredients,
      steps,
      createdBy,
    });

    res.json({ message: "Recipe added successfully", recipe });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find().sort({ createdAt: -1 });
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });

    res.json(recipe);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
