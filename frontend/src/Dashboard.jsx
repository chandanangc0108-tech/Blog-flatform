import { useEffect, useState } from "react";
import API from "./api";
import "./Dashboard.css";

function Dashboard({ onLogout }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);

      const response = await API.get("/posts");

      setPosts(response.data.posts || []);
    } catch (error) {
      console.error("Error loading posts:", error);
      setMessage("Unable to load blogs");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    onLogout();
  };

  return (
    <div className="dashboard">

      {/* HEADER */}
      <header className="dashboard-header">

        <div>
          <h1>BlogApp</h1>
          <p>Welcome to your dashboard 👋</p>
        </div>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>

      </header>


      {/* WELCOME SECTION */}
      <section className="welcome-section">

        <h2>
          Welcome, {user?.username || "User"}! 🎉
        </h2>

        <p>
          Explore the latest blogs from our community.
        </p>

      </section>


      {/* ACTION BUTTONS */}
      <section className="dashboard-actions">

        <button className="create-button">
          + Create New Blog
        </button>

        <button
          className="refresh-button"
          onClick={fetchPosts}
        >
          🔄 Refresh
        </button>

      </section>


      {/* BLOG SECTION */}
      <section className="blogs-section">

        <h2>Latest Blogs 📝</h2>

        {loading && (
          <p className="status-message">
            Loading blogs...
          </p>
        )}

        {message && !loading && (
          <p className="error-message">
            {message}
          </p>
        )}

        {!loading && !message && posts.length === 0 && (
          <div className="empty-box">
            <h3>No blogs yet 📭</h3>
            <p>
              Be the first person to create a blog!
            </p>
          </div>
        )}


        <div className="blog-grid">

          {posts.map((post) => (

            <article
              className="blog-card"
              key={post._id}
            >

              <span className="category">
                {post.category || "General"}
              </span>

              <h3>{post.title}</h3>

              <p className="blog-content">
                {post.content}
              </p>

              <div className="blog-footer">

                <span>
                  👤{" "}
                  {post.author?.username || "Unknown"}
                </span>

                <span>
                  {post.createdAt
                    ? new Date(post.createdAt).toLocaleDateString()
                    : ""}
                </span>

              </div>

            </article>

          ))}

        </div>

      </section>

    </div>
  );
}

export default Dashboard;