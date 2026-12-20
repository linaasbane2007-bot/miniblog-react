import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <h1>MiniBlog Explorer</h1>
      <p>Parcourez des articles, découvrez leurs auteurs et gardez vos favoris.</p>
      <p><Link to="/articles">Voir les articles</Link></p>
      <p><Link to="/auteurs">Voir les auteurs</Link></p>
    </div>
  );
}