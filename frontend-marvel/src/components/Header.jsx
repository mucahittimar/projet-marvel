import { Link } from "react-router-dom";
import marvelLogo from "../assets/marvel-logo.png";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <Link to="/">
        <img src={marvelLogo} alt="Marvel" className="header-logo" />
      </Link>
      <nav className="header-nav">
        <Link to="/characters">Personnages</Link>
        <Link to="/comics">Comics</Link>
        <Link to="/favorites">Favoris</Link>
      </nav>
    </header>
  );
}

export default Header;
