function ComicCard({ comic, isFavorite, toggleFavorite }) {
  return (
    <div className="card">
      <div className="card-image-wrapper">
        <img
          src={`${comic.thumbnail.path}.${comic.thumbnail.extension}`}
          alt={comic.title}
        />
        <button
          className={`favorite-btn ${isFavorite ? "active" : ""}`}
          onClick={() => toggleFavorite({ ...comic, type: "comic" })}
        >
          ♥
        </button>
      </div>
      <h3>{comic.title}</h3>
      <p className="card-description">
        {comic.description || "Aucune description disponible."}
      </p>
    </div>
  );
}

export default ComicCard;
