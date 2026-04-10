import { Link } from "react-router-dom";

export default function RecipeCard({ recipe }) {
  return (
    <div className="card">
      <h3>{recipe.title}</h3>
      <p className="muted">By: {recipe.createdBy}</p>
      <p>{recipe.description}</p>
      <Link to={`/recipe/${recipe._id}`} className="btn">
        View Recipe
      </Link>
    </div>
  );
}
