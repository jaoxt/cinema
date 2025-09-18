import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaFilm,
  FaHome,
  FaNewspaper,
  FaStar,
  FaCalendarAlt,
  FaBars,
} from "react-icons/fa";
import styles from "./Navbar.module.css";

function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setMenuAberto(!menuAberto);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <FaFilm /> CineWorld
        </Link>
        <button className={styles.menuBtn} onClick={toggleMenu}>
          <FaBars />
        </button>
        <nav className={`${styles.nav} ${menuAberto ? styles.ativo : ""}`}>
          <ul className={styles.menu}>
            <li className={location.pathname === "/" ? styles.active : ""}>
              <Link to="/" onClick={() => setMenuAberto(false)}>
                <FaHome /> Home
              </Link>
            </li>
            <li
              className={location.pathname === "/noticias" ? styles.active : ""}
            >
              <Link to="/noticias" onClick={() => setMenuAberto(false)}>
                <FaNewspaper /> Notícias
              </Link>
            </li>
            <li
              className={location.pathname === "/melhores" ? styles.active : ""}
            >
              <Link to="/melhores" onClick={() => setMenuAberto(false)}>
                <FaStar /> Melhores do Ano
              </Link>
            </li>
            <li
              className={location.pathname === "/estreias" ? styles.active : ""}
            >
              <Link to="/estreias" onClick={() => setMenuAberto(false)}>
                <FaCalendarAlt /> Estreias
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
