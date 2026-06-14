import { useState, useEffect } from "react";
import ComicCard from "../components/ComicCard";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import "./Page.css";

const LIMIT = 100;

function Comics({ favorites, toggleFavorite }) {
  const [comics, setComics] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchComics = async () => {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/comics?page=${page}&title=${search}`
      );
      const data = await response.json();
      setComics(data.results);
      setTotalPages(Math.ceil(data.count / LIMIT));
    };

    fetchComics();
  }, [search, page]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  };

  return (
    <div className="page">
      <h2>Comics</h2>
      <SearchBar
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        onSubmit={handleSubmit}
        placeholder="Rechercher un comic..."
      />
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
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
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}

export default Comics;
