import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api";

export default function NewPost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (title === "" || body === "") {
      setMessage("Tous les champs sont obligatoires.");
      return;
    }

    setMessage("Envoi en cours…");
    fetch(API_URL + "/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: title, body: body, userId: 1 }),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Erreur");
        }
        return res.json();
      })
      .then((article) => {
        setMessage("Article créé avec l'id " + article.id + " (simulation).");
        setTimeout(() => navigate("/articles"), 1500);
      })
      .catch(() => setMessage("Échec de l'envoi, réessayez."));
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Nouvel article</h1>
      <input
        placeholder="Titre"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Contenu"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <button>Publier</button>
      <p>{message}</p>
    </form>
  );
}