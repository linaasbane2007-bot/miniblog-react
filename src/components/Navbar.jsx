import { NavLink } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
export default function Navbar() {
  const { favorites } = useFavorites();

  return (
    <nav>
      <NavLink to="/">Accueil</NavLink>
      <NavLink to="/articles">Articles</NavLink>
      <NavLink to="/auteurs">Auteurs</NavLink>
      <NavLink to="/nouveau">Nouvel article</NavLink>
      <NavLink to="/favoris">Favoris ({favorites.length})</NavLink>
    </nav>
  );
}