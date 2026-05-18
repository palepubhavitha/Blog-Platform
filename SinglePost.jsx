import { useParams } from "react-router-dom";

function SinglePost() {
  const { id } = useParams();

  const blogs =
    JSON.parse(localStorage.getItem("blogs")) || [];

  const blog = blogs.find(
    (item) => item.id === Number(id)
  );

  if (!blog) {
    return (
      <h1 style={{ padding: "40px" }}>
        Blog Not Found
      </h1>
    );
  }

  return (
    <div className="single-post">
      <img
        src={blog.image}
        alt={blog.title}
      />

      <h1>{blog.title}</h1>

      <p>
        <strong>Category:</strong>{" "}
        {blog.category}
      </p>

      <br />

      <p>{blog.content}</p>
    </div>
  );
}

export default SinglePost;