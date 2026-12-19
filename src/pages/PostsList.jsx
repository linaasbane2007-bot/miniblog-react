import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";

export default function PostsList() {
  const { data: posts, loading, error } = useFetch(API_URL + "/posts");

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