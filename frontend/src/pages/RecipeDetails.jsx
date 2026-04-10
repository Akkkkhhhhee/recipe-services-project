import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

export default function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [comments, setComments] = useState([]);
  const [username, setUsername] = useState("");
  const [comment, setComment] = useState("");

  useEffect(() => {
    API.get(`/recipes/${id}`).then((res) => setRecipe(res.data));
    API.get(`/comments/${id}`).then((res) => setComments(res.data));
  }, [id]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    try {
      await API.post("/comments", { recipeId: id, username, comment });
      alert("Comment added!");
      const res = await API.get(`/comments/${id}`);
      setComments(res.data);
      setComment("");
    } catch (err) {
      alert("Failed to add comment");
    }
  };

  if (!recipe) return <h2 className="container">Loading...</h2>;

  return (
    <div className="container">
      <h1>{recipe.title}</h1>
      <p className="muted">By: {recipe.createdBy}</p>
      <p>{recipe.description}</p>

      <h2>Ingredients</h2>
      <ul>
        {recipe.ingredients.map((i, index) => (
          <li key={index}>{i}</li>
        ))}
      </ul>

      <h2>Steps</h2>
      <ol>
        {recipe.steps.map((s, index) => (
          <li key={index}>{s}</li>
        ))}
      </ol>

      <h2>Comments</h2>
      {comments.map((c) => (
        <div key={c._id} className="comment-box">
          <b>{c.username}</b>
          <p>{c.comment}</p>
        </div>
      ))}

      <h3>Add Comment</h3>
      <form className="form" onSubmit={handleAddComment}>
        <input placeholder="Your Name" value={username} onChange={(e) => setUsername(e.target.value)} />
        <textarea placeholder="Comment" value={comment} onChange={(e) => setComment(e.target.value)} />
        <button className="btn" type="submit">Post Comment</button>
      </form>
    </div>
  );
}
