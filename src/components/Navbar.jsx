import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <NavLink to="/">Accueil</NavLink>
      <NavLink to="/articles">Articles</NavLink>
      <NavLink to="/auteurs">Auteurs</NavLink>
      <NavLink to="/nouveau">Nouvel article</NavLink>
      <NavLink to="/favoris">Favoris</NavLink>
    </nav>
  );
}