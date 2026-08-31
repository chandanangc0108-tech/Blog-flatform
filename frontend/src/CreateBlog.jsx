import { useState } from "react";
import { createBlog } from "./api";

function CreateBlog({ onBack }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");

  const handleCreateBlog = async () => {
    setMessage("");

    if (!title || !content) {
      setMessage("Please enter title and content");
      return;
    }

    try {
      const data = await createBlog({
        title,
        content,
      });

      console.log("Blog created:", data);

      setMessage("Blog published successfully! 🎉");

      setTitle("");
      setContent("");
    } catch (error) {
      console.error("Create blog error:", error);

      setMessage(
        error.response?.data?.message ||
        "Failed to create blog"
      );
    }
  };

  return (
    <div className="card">

      <h2>📝 Create New Blog</h2>

      <p>Share your thoughts with the world</p>

      <input
        type="text"
        placeholder="Blog Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Write your blog content..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows="10"
      />

      <button
        className="primary"
        onClick={handleCreateBlog}
      >
        Publish Blog
      </button>

      {message && (
        <p className="message">
          {message}
        </p>
      )}

      <button
        onClick={onBack}
        style={{ marginTop: "15px" }}
      >
        ← Back to Dashboard
      </button>

    </div>
  );
}

export default CreateBlog;