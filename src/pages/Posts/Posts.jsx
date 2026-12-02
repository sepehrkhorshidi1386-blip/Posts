import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

const Posts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigation = useNavigate()

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch("http://localhost:3000/posts");
        if (!res.ok) throw new Error("خطا در دریافت پست‌ها");
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading)
    return (
      <p className="text-center text-lg mt-10 text-gray-500">
        در حال بارگذاری...
      </p>
    );

  if (error)
    return <p className="text-center text-lg mt-10 text-red-600">{error}</p>;

  return (
    <div className="flex flex-col justify-center items-center max-w-3xl mx-auto p-6">
      <h1 className="text-center text-3xl font-bold mb-6">Posts</h1>
      <div className="w-100 flex flex-col gap-4 ">
        {posts.map((post) => (
          <>
            <div
              key={post.id}
              className="flex flex-col items-center justify-center border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                {post.title}
              </h2>
              <p className="text-gray-600 leading-7">{post.description}</p>
              <button className="bg-blue-500 px-5 py-2 rounded mt-5 cursor-pointer">Read-more</button>
            </div>
          </>
        ))}
      </div>
    </div>
  );
};

export default Posts;
