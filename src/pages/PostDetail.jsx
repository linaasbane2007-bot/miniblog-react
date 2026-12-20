import { useParams, useNavigate, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { useFavorites } from "../context/FavoritesContext";
export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { data: post, loading, error } = useFetch(API_URL + "/posts/" + id);
  const {
    data: comments,
    loading: loadingComments,
    error: errorComments,
  } = useFetch(API_URL + "/posts/" + id + "/comments");

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div>
      <button onClick={() => navigate(-1)}>Retour</button>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <button onClick={() => toggleFavorite(post)}>
  {isFavorite(post.id) ? "★ Retirer des favoris" : "☆ Ajouter aux favoris"}
</button>
      <p><Link to={"/auteurs/" + post.userId}>Voir l'auteur</Link></p>

      <h2>Commentaires ({comments.length})</h2>
      {loadingComments && <Loader />}
      {errorComments && <ErrorMessage message={errorComments} />}
      {comments.map((comment) => (
        <div key={comment.id} className="carte">
          <strong>{comment.email}</strong>
          <p>{comment.body}</p>
        </div>
      ))}
    </div>
  );
}