import { useEffect, useState } from "react";
import { API } from "../api/api";
import type { Blog } from "../types";

const Blogs = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get<Blog[]>("/blogs")
      .then((res) => {
        setBlogs(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="p-6 grid gap-4">
      {blogs.length === 0 ? (
        <p>No blogs found.</p>
      ) : (
        blogs.map((b) => (
          <div key={b.id} className="p-4 bg-white shadow rounded text-black">
            <h2 className="font-bold text-lg">{b.title}</h2>
            <p>{b.content}</p>
            <p className="text-sm text-gray-500">By: {b.authorName}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default Blogs;