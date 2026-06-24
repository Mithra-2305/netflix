import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Games() {
  const navigate = useNavigate();

  const heroStyle = {
    backgroundImage:
      "linear-gradient(180deg, rgba(0, 0, 0, 0.34), rgba(0, 0, 0, 0.84)), url('/movie/extraction.jpg')",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "cover",
  };

  const gameRows = [
    {
      title: "Battle Arena",
      items: [
        ["/movie/co-op.avif", "Co-op"],
        ["/movie/questmode.jpeg", "Quest Mode"],
        ["/movie/battle.jpeg", "Battle Arena"],
        ["/movie/bossfight.jpg", "Boss Fight"],
        ["/movie/lootzone.jpeg", "Loot Zone"],
        ["/movie/room.jpeg", "Room"],
      ],
    },
    {
      title: "Quest Mode",
      items: [
        ["/movie/final.jpeg", "Final"],
        ["/movie/power.jpeg", "Power"],
        ["/movie/epic.jpeg", "Epic"],
        ["/movie/rush.jpeg", "Rush"],
        ["/movie/stealth.jpg", "Stealth"],
        ["/movie/victory.webp", "Victory"],
      ],
    },
    {
      title: "Co-op Picks",
      items: [
        ["/movie/level.jpeg", "Level"],
        ["/movie/skill.webp", "Skill"],
        ["/movie/survival.jpg", "Survival"],
        ["/movie/game.jpeg", "Game"],
        ["/movie/turbo.jpeg", "Turbo"],
        ["/movie/hit.jpeg", "Hit Man"],
      ],
    },
  ];

  return (
    <div className="movies-page">
      <div className="movies-navbar">
        <div className="logo">N</div>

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
            <h1># GAMES</h1>

            <p>
              Compete, explore, and unlock missions inspired by Netflix favorites.
              <br />
              Pick a mode, jump in, and keep the streak alive.
            </p>

            <button className="btn play" onClick={() => navigate("/games")}>
              ▶ Play Games
            </button>
            <button className="btn info" onClick={() => navigate("/browse")}>
              Browse
            </button>
          </div>
        </div>
      </div>

      {gameRows.map((row) => (
        <div className="section" key={row.title}>
          <h2>{row.title}</h2>

          <div className="movies">
            {row.items.map(([src, alt]) => (
              <img src={src} alt={alt} key={alt} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Games;