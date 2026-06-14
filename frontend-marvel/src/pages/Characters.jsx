import { useState, useEffect } from "react";
import CharacterCard from "../components/CharacterCard";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import "./Page.css";

const LIMIT = 100;

function Characters({ favorites, toggleFavorite }) {
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchCharacters = async () => {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/characters?page=${page}&name=${search}`
      );
      const data = await response.json();
      setCharacters(data.results);
      setTotalPages(Math.ceil(data.count / LIMIT));
    };

    fetchCharacters();
  }, [search, page]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  };

  return (
    <div className="page">
      <h2>Personnages</h2>
      <SearchBar
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        onSubmit={handleSubmit}
        placeholder="Rechercher un personnage..."
      />
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      <div className="cards-grid">
        {characters.map((character) => (
          <CharacterCard
            key={character._id}
            character={character}
            isFavorite={favorites.some((f) => f._id === character._id)}
            toggleFavorite={toggleFavorite}
          />
        ))}
      </div>
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}

export default Characters;
