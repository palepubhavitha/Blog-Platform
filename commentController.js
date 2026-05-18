const Comment = require("../models/Comment");

const addComment = async (req, res) => {
  try {
    const comment = await Comment.create({
      text: req.body.text,
      post: req.params.postId,
      user: req.user._id,
    });

    const populatedComment = await Comment.findById(comment._id)
      .populate("user", "username");

    res.status(201).json(populatedComment);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({
      post: req.params.postId,
    }).populate("user", "username");

    res.json(comments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addComment,
  getComments,
};