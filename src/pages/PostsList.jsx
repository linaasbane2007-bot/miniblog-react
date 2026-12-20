import { useState } from "react";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import PostCard from "../components/PostCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function PostsList() {
  const [search, setSearch] = useState("");
  // demander les articles les 100 articles de l'API
  const { data: posts, loading, error } = useFetch(API_URL + "/posts");

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  const filtered = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Articles</h1>
      <input
        placeholder="Rechercher un article…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <p>{filtered.length} article(s) trouvé(s)</p>
      {filtered.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}