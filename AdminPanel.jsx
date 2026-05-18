function AdminPanel() {
  return (
    <div
      style={{
        padding: "40px",
      }}
    >
      <h1
        style={{
          fontSize: "40px",
          marginBottom: "20px",
        }}
      >
        Admin Panel 👑
      </h1>

      <p
        style={{
          fontSize: "18px",
          color: "gray",
        }}
      >
        Manage users, blogs, comments and analytics.
      </p>

      <div
        style={{
          marginTop: "30px",
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "20px",
          }}
        >
          <h2>Total Users</h2>
          <h1>1,250</h1>
        </div>

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "20px",
          }}
        >
          <h2>Total Blogs</h2>
          <h1>540</h1>
        </div>

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "20px",
          }}
        >
          <h2>Total Comments</h2>
          <h1>8,420</h1>
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;