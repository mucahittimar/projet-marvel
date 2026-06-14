import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import ComicCard from "../components/ComicCard";
import "./Page.css";

function CharacterComics({ favorites, toggleFavorite }) {
  const { characterId } = useParams();
  const [comics, setComics] = useState([]);
  const [characterName, setCharacterName] = useState("");

  useEffect(() => {
    const fetchComics = async () => {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/comics/${characterId}`
      );
      const data = await response.json();
      setComics(data.comics);
      setCharacterName(data.name);
    };

    fetchComics();
  }, [characterId]);

  return (
    <div className="page">
      <Link to="/characters" className="back-link">
        ← Retour aux personnages
      </Link>
      <h2>Comics de {characterName}</h2>
      <div className="cards-grid">
        {comics.map((comic) => (
          <ComicCard
            key={comic._id}
            comic={comic}
            isFavorite={favorites.some((f) => f._id === comic._id)}
            toggleFavorite={toggleFavorite}
          />
        ))}
      </div>
    </div>
  );
}

export default CharacterComics;
