const Comment = require("../models/commentModel");

exports.addComment = async (req, res) => {
  try {
    const { recipeId, username, comment } = req.body;

    if (!recipeId || !username || !comment) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newComment = await Comment.create({ recipeId, username, comment });

    res.json({ message: "Comment added successfully", comment: newComment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCommentsByRecipe = async (req, res) => {
  try {
    const comments = await Comment.find({ recipeId: req.params.recipeId }).sort({ createdAt: -1 });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
