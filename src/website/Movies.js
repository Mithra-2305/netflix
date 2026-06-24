import React from "react";
import { Link } from "react-router-dom";

function Movies() {
  const bannerStyle = {
    backgroundImage:
      "linear-gradient(180deg, rgba(0, 0, 0, 0.32), rgba(0, 0, 0, 0.78)), url('/movie/stranger%20things.jpg')",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "cover",
  };

  if (localStorage.getItem("paid") !== "true") {
    return (
      <div className="movies-page">
        <div className="section">
          <h1>Please complete payment first.</h1>
        </div>
      </div>
    );
  }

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

      <div className="banner" style={bannerStyle}>
        <div className="banner-content">
          <div className="banner-copy">
            <h1># NETFLIX</h1>
            <p>
              Unlimited movies, TV shows and more.
              <br />
              Watch anywhere. Cancel anytime.
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2>Only On Netflix</h2>
        <div className="movies">
          <img src="/movie/mother.jpeg" alt="Mother" />
          <img src="/movie/armyofdead.jpeg" alt="Army of the Dead" />
          <img src="/movie/spaceman.jpeg" alt="Space Man" />
          <img src="/movie/atlas.jpeg" alt="Atlas" />
          <img src="/movie/midnightsky.jpeg" alt="Midnight Sky" />
          <img src="/movie/oldguard.jpg" alt="Old Guard" />
        </div>
      </div>

      <div className="section">
        <h2>Trending Now</h2>
        <div className="movies">
          <img src="/movie/carryon.jpg" alt="Carry On" />
          <img src="/movie/backinaction.jpeg" alt="Back in Action" />
          <img src="/movie/damsel.jpeg" alt="Damsel" />
          <img src="/movie/leavetheworldbehind.jpg" alt="Leave the World Behind" />
          <img src="/movie/thegrayman.jpg" alt="The Gray Man" />
          <img src="/movie/birdbox.jpg" alt="Bird Box" />
        </div>
      </div>

      <div className="section">
        <h2>Popular Movies</h2>
        <div className="movies">
          <img src="/movie/rednotice.jpg" alt="Red Notice" />
          <img src="/movie/extraction.jpeg" alt="Extraction" />
          <img src="/movie/rimoftheworld.jpeg" alt="Rim of the World" />
          <img src="/movie/adamproject.jpeg" alt="Adam Project" />
          <img src="/movie/enola.jpeg" alt="Enola" />
          <img src="/movie/glassonion.jpeg" alt="Glass Onion" />
        </div>
      </div>
    </div>
  );
}

export default Movies;