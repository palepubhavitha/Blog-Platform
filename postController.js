const Post = require("../models/Post");

/* CREATE POST */

exports.createPost = async (req, res) => {
  try {
    const newPost = new Post({
      ...req.body,
      user: req.user.id,
    });

    await newPost.save();

    res.status(201).json(newPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* GET ALL POSTS */

exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate("user", "username");

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* GET SINGLE POST */

exports.getSinglePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate(
      "user",
      "username"
    );

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};