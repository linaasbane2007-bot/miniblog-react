import { useParams, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function UserProfile() {
  const { id } = useParams();
  const { data: user, loading, error } = useFetch(API_URL +  "/users/"  + id);
  const {
    data: posts,
    loading: loadingPosts,
    error: errorPosts,
  } = useFetch(API_URL + "/users/" + id + "/posts");

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div>
      <h1>{user.name}</h1>
      <p>Email : {user.email}</p>
      <p>Ville : {user.address.city}</p>

      <h2>Ses articles ({posts.length})</h2>
      {loadingPosts && <Loader />}
      {errorPosts && <ErrorMessage message={errorPosts} />}
      {posts.map((post) => (
        <p key={post.id}>
          <Link to={"/articles/" + post.id}>{post.title}</Link>
        </p>
      ))}
    </div>
  );
}