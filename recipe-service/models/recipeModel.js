const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
    ingredients: { type: [String], required: true },
    steps: { type: [String], required: true },
    createdBy: { type: String, required: true }, // username or userId
  },
  { timestamps: true }
);

module.exports = mongoose.model("Recipe", recipeSchema);
