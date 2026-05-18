import { useState } from "react";

function CreatePost() {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    image: "",
    content: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const posts =
      JSON.parse(localStorage.getItem("blogs")) || [];

    posts.push({
      ...formData,
      id: Date.now(),
    });

    localStorage.setItem(
      "blogs",
      JSON.stringify(posts)
    );

    setSuccess(true);

    setFormData({
      title: "",
      category: "",
      image: "",
      content: "",
    });
  };

  return (
    <div className="create-post-page">
      <div className="create-post-container">
        <h1>Create New Blog</h1>

        <p>
          Write and publish your professional article.
        </p>

        {success && (
          <div className="success-message">
            Blog Created Successfully ✅
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Blog Title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>

            <option>Technology</option>

            <option>Travel</option>

            <option>Food</option>

            <option>Education</option>
          </select>

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
          />

          {formData.image && (
            <img
              src={formData.image}
              alt="preview"
              className="preview-image"
            />
          )}

          <textarea
            rows="8"
            name="content"
            placeholder="Write your blog content..."
            value={formData.content}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Publish Blog
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreatePost;