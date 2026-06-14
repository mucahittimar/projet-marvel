import CharacterCard from "../components/CharacterCard";
import ComicCard from "../components/ComicCard";
import "./Page.css";

function Favorites({ favorites, toggleFavorite }) {
  if (favorites.length === 0) {
    return (
      <div className="page">
        <h2>Favoris</h2>
        <p className="empty-message">Aucun favori pour l'instant.</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Favoris ({favorites.length})</h2>
      <div className="cards-grid">
        {favorites.map((item) =>
          item.type === "character" ? (
            <CharacterCard
              key={item._id}
              character={item}
              isFavorite={true}
              toggleFavorite={toggleFavorite}
            />
          ) : (
            <ComicCard
              key={item._id}
              comic={item}
              isFavorite={true}
              toggleFavorite={toggleFavorite}
            />
          )
        )}
      </div>
    </div>
  );
}

export default Favorites;
