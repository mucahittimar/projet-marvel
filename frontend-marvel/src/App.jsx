import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Characters from "./pages/Characters";
import Comics from "./pages/Comics";
import Favorites from "./pages/Favorites";
import CharacterComics from "./pages/CharacterComics";

function App() {
  const [favorites, setFavorites] = useState(() => {
    const stored = localStorage.getItem("marvel-favorites");
    return stored ? JSON.parse(stored) : [];
  });

  const toggleFavorite = (item) => {
    setFavorites((prev) => {
      const isAlreadyFav = prev.some((f) => f._id === item._id);
      const updated = isAlreadyFav
        ? prev.filter((f) => f._id !== item._id)
        : [...prev, item];
      localStorage.setItem("marvel-favorites", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route
            path="/characters"
            element={
              <Characters favorites={favorites} toggleFavorite={toggleFavorite} />
            }
          />
          <Route
            path="/comics"
            element={
              <Comics favorites={favorites} toggleFavorite={toggleFavorite} />
            }
          />
          <Route
            path="/favorites"
            element={
              <Favorites favorites={favorites} toggleFavorite={toggleFavorite} />
            }
          />
          <Route
            path="/characters/:characterId/comics"
            element={
              <CharacterComics favorites={favorites} toggleFavorite={toggleFavorite} />
            }
          />
        </Routes>
      </main>
    </>
  );
}

export default App;
