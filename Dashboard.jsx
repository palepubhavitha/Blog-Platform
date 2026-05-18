function Dashboard() {
  const stats = [
    {
      title: "Total Blogs",
      value: "25",
    },
    {
      title: "Likes",
      value: "1.2K",
    },
    {
      title: "Comments",
      value: "530",
    },
    {
      title: "Views",
      value: "15K",
    },
  ];

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-sidebar">
        <h1>BlogSphere</h1>

        <div className="sidebar-links">
          <button>Dashboard</button>

          <button>My Blogs</button>

          <button>Analytics</button>

          <button>Bookmarks</button>

          <button>Settings</button>
        </div>
      </div>

      <div className="dashboard-main">
        <div className="dashboard-topbar">
          <h1>Welcome Back 👋</h1>

          <div className="topbar-actions">
            <input placeholder="Search dashboard..." />

            <button>Create Blog</button>
          </div>
        </div>

        <div className="dashboard-hero">
          <div>
            <h1>Grow Your Audience</h1>

            <p>
              Manage blogs, track analytics, and build
              your online presence.
            </p>

            <button>Explore Analytics</button>
          </div>

          <img
            src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=900"
            alt="dashboard"
          />
        </div>

        <div className="stats-grid">
          {stats.map((item, index) => (
            <div className="stat-card" key={index}>
              <h2>{item.value}</h2>

              <p>{item.title}</p>
            </div>
          ))}
        </div>

        <div className="trending-section">
          <h2>Trending Topics 🔥</h2>

          <div className="trending-tags">
            <span>Artificial Intelligence</span>

            <span>React JS</span>

            <span>Web Development</span>

            <span>Travel Vlogs</span>

            <span>Healthy Lifestyle</span>
          </div>
        </div>

        <div className="analytics-grid">
          <div className="analytics-card">
            <h3>Most Popular Blog</h3>

            <p>AI Revolution</p>
          </div>

          <div className="analytics-card">
            <h3>Followers</h3>

            <p>4.2K</p>
          </div>

          <div className="analytics-card">
            <h3>Engagement</h3>

            <p>89%</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;