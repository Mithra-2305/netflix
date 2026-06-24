import React from "react";
import { Link } from "react-router-dom";
import havor from "./havor";

function Home() {
  const heroStyle = {
    backgroundImage:
      "linear-gradient(180deg, rgba(0, 0, 0, 0.34), rgba(0, 0, 0, 0.84)), url('/movie/film.webp')",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "cover",
  };

  return (
    <div className="movies-page">
      <div className="movies-navbar">
        <div className="movies-nav-brand">
          <div className="logo">N</div>
        </div>

        <div className="movies-nav-right">
          <div className="movies-nav-links">
            <Link to="/home">Home</Link>
            <Link to="/movies">Movies</Link>
            <Link to="/games">Games</Link>
            <Link to="/browse">Browse</Link>
          </div>
        </div>
      </div>

      <div className="banner" style={heroStyle}>
        <div className="banner-content">
          <div className="banner-copy">
            <h1># HOME</h1>
            <p>
              Unlimited movies, TV shows and more.
              <br />
              Watch anywhere. Cancel anytime.
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="plans-header center">
          <h2>Movie Types</h2>
          <p>Hover on any card to see what is available on this page.</p>
        </div>

        <div className="genre-grid">
          {havor.map((genre) => (
            <div className="genre-card" tabIndex="0" key={genre.name}>
              <img className="genre-card-image" src={genre.image} alt={genre.name} />
              <div className="genre-card-label">{genre.name}</div>

              <div className="genre-popup">
                <h3>{genre.name}</h3>
                <p>{genre.summary}</p>
                <small>{genre.examples}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;