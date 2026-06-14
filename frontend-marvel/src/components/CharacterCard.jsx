import { Link } from "react-router-dom";

function CharacterCard({ character, isFavorite, toggleFavorite }) {
  return (
    <div className="card">
      <Link to={`/characters/${character._id}/comics`}>
        <div className="card-image-wrapper">
          <img
            src={`${character.thumbnail.path}.${character.thumbnail.extension}`}
            alt={character.name}
          />
          <button
            className={`favorite-btn ${isFavorite ? "active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              toggleFavorite({ ...character, type: "character" });
            }}
          >
            ♥
          </button>
        </div>
        <h3>{character.name}</h3>
        <p className="card-description">
          {character.description || "Aucune description disponible."}
        </p>
      </Link>
    </div>
  );
}

export default CharacterCard;
