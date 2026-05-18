const express = require("express");

const router = express.Router();

const {
  createPost,
  getPosts,
  getSinglePost,
} = require("../controllers/postController");

const { protect } = require("../middleware/authMiddleware");

/* ROUTES */

router.post("/", protect, createPost);

router.get("/", getPosts);

router.get("/:id", getSinglePost);

module.exports = router;