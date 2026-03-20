import { useState } from "react";
import { API } from "../api/api";
import { useNavigate } from "react-router-dom";

const CreateBlog = () => {
  const [blog, setBlog] = useState({
    title: "",
    content: "",
  });

  const navigate = useNavigate();

  const create = async () => {
    await API.post("/blogs", blog);
    navigate("/");
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Create Blog</h2>

      <input
        placeholder="Title"
        className="w-full mb-2 p-2 border rounded"
        onChange={(e) =>
          setBlog({ ...blog, title: e.target.value })
        }
      />

      <textarea
        placeholder="Content"
        className="w-full mb-4 p-2 border rounded"
        onChange={(e) =>
          setBlog({ ...blog, content: e.target.value })
        }
      />

      <button
        onClick={create}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Post
      </button>
    </div>
  );
};

export default CreateBlog;