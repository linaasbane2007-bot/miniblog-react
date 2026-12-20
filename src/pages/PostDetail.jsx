import { useParams, useNavigate, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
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