import { useNavigate } from "react-router-dom";
<motion.div
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  style={{
    padding: "90px 40px",
    borderRadius: "30px",
    marginBottom: "50px",
    background:
      "linear-gradient(135deg,#0f172a,#581c87,#0f172a)",
    position: "relative",
    overflow: "hidden",
  }}
>
  <div
    style={{
      position: "absolute",
      width: "300px",
      height: "300px",
      borderRadius: "50%",
      background: "#9333ea",
      filter: "blur(120px)",
      top: "-100px",
      right: "-100px",
      opacity: 0.5,
    }}
  />

  <h1
    style={{
      fontSize: "60px",
      fontWeight: "bold",
      color: "white",
      marginBottom: "20px",
      position: "relative",
      zIndex: 2,
    }}
  >
    Modern Blogging Platform
  </h1>

  <p
    style={{
      color: "#d1d5db",
      fontSize: "20px",
      maxWidth: "700px",
      lineHeight: 1.7,
      position: "relative",
      zIndex: 2,
    }}
  >
    Publish stories, connect with readers,
    explore trending topics and create beautiful
    content with a professional experience.
  </p>
</motion.div>
function Home() {
  const navigate = useNavigate();

  const blogs = [
    {
      id: 1,
      title: "Future of Artificial Intelligence",
      category: "Technology",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
      desc: "Discover how AI is transforming the future.",
    },
    {
      id: 2,
      title: "Top Travel Destinations",
      category: "Travel",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
      desc: "Explore beautiful places around the world.",
    },
    {
      id: 3,
      title: "Healthy Food Habits",
      category: "Food",
      image:
        "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800",
      desc: "Simple habits for a healthier lifestyle.",
    },
  ];

  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>Modern Blogging Platform</h1>

        <p>
          Create blogs, explore trending topics, share ideas, and
          connect with readers worldwide.
        </p>

        <div className="hero-buttons">
          <button onClick={() => navigate("/create")}>
            Create Blog
          </button>

          <button
            className="secondary-btn"
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </button>
        </div>
      </div>

      <input
        className="search-bar"
        placeholder="Search blogs..."
      />

      <div className="category-section">
        <button>Technology</button>
        <button>Travel</button>
        <button>Food</button>
        <button>AI</button>
        <button>Education</button>
      </div>

      <div className="posts-grid">
        {blogs.map((blog) => (
          <div className="post-card" key={blog.id}>
            <img src={blog.image} alt={blog.title} />

            <div className="post-content">
              <span>{blog.category}</span>

              <h3>{blog.title}</h3>

              <p>{blog.desc}</p>

              <div className="post-actions">
                <button
                  onClick={() => navigate(`/post/${blog.id}`)}
                >
                  Read More
                </button>

                <button className="delete-btn">
                  Like ❤️
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;