import { useState } from "react";
import API from "../services/api";

export default function AddRecipe() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [steps, setSteps] = useState("");
  const [createdBy, setCreatedBy] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const recipeData = {
      title,
      description,
      createdBy,
      ingredients: ingredients.split(",").map((i) => i.trim()),
      steps: steps.split(".").map((s) => s.trim()).filter(Boolean),
    };

    try {
      await API.post("/recipes", recipeData);
      alert("Recipe added successfully!");
    } catch (err) {
      alert("Failed to add recipe");
    }
  };

  return (
    <div className="container">
      <h1>Add Recipe</h1>

      <form className="form" onSubmit={handleSubmit}>
        <input placeholder="Recipe Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input placeholder="Short Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <input placeholder="Created By (username)" value={createdBy} onChange={(e) => setCreatedBy(e.target.value)} />

        <textarea
          placeholder="Ingredients (comma separated)"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
        />

        <textarea
          placeholder="Steps (separate with full stop . )"
          value={steps}
          onChange={(e) => setSteps(e.target.value)}
        />

        <button className="btn" type="submit">Add Recipe</button>
      </form>
    </div>
  );
}
