import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../api";

export default function PostsList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(API_URL + "/posts")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Ressource introuvable");
        }
        return res.json();
      })
      .then((json) => setPosts(json))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Chargement…</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Articles</h1>
      {posts.map((post) => (
        <p key={post.id}>
          <Link to={"/articles/" + post.id}>{post.title}</Link>
        </p>
      ))}
    </div>
  );
}