import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>RecipeShare</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/add">Add Recipe</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </div>
    </nav>
  );
}
