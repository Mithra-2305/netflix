import React from "react";
import { Link } from "react-router-dom";
import "./Browse.css";

function Browse() {
  const browseSections = [
    {
      title: "New & Trending",
      items: [
        { name: "Deadpool & Wolverine", image: "/movie/dead.jpeg" },
        { name: "Dune: Part Two", image: "/movie/part.jpg" },
        { name: "Inside Out 2", image: "/movie/inside.jpg" },
        { name: "Black Myth: Wukong", image: "/movie/mith.jpg" },
        { name: "Helldivers 2", image: "/movie/hell.jpg" },
        { name: "Marvel Rivals", image: "/movie/marvel.jpg" }
      ]
    },
    {
      title: "Recommended for You",
      items: [
        { name: "Interstellar", image: "/movie/inter.jpeg" },
        { name: "Stranger Things", image: "/movie/st.jpg" },
        { name: "The Batman", image: "/movie/batman.jpg" },
        { name: "John Wick", image: "/movie/wick.jpeg" },
        { name: "God of War", image: "/movie/god.jpg" },
        { name: "It Takes Two", image: "/movie/ittakestwo.jpeg" }
      ]
    },
    {
      title: "Fan Favorites",
      items: [
        { name: "Avatar", image: "/movie/avatar.jpeg" },
        { name: "Titanic", image: "/movie/titanic.jpg" },
        { name: "Inception", image: "/movie/inception.jpg" },
        { name: "The Dark Knight", image: "/movie/dark.jpeg" },
        { name: "PUBG", image: "/movie/pubg.jpg" },
        { name: "Valorant", image: "/movie/valorant.jpeg" }
      ]
    },
    {
      title: "Recently Added",
      items: [
        { name: "Wednesday", image: "/movie/wednesday.jpg" },
        { name: "Red Notice", image: "/movie/rednotice.jpg" },
        { name: "The Gray Man", image: "/movie/thegrayman.jpg" },
        { name: "Enola Holmes", image: "/movie/enola.webp" },
        { name: "Horizon Zero Dawn", image: "/movie/horizon.jpeg" },
        { name: "Ghost of Tsushima", image: "/movie/ghost.jpeg" }
      ]
    },
    {
      title: "Continue Watching",
      items: [
        { name: "Stranger Things", image: "/movie/stranger things.jpg" },
        { name: "Extraction", image: "/movie/extraction.jpeg" },
        { name: "Interstellar", image: "/movie/inter1.jpg" },
        { name: "The Witcher 3", image: "/movie/witcher.jpg" },
        { name: "God of War", image: "/movie/gow.jpeg" },
        { name: "A Way Out", image: "/movie/wayout.jpg" }
      ]
    },
    {
      title: "Editor’s Picks",
      items: [
        { name: "Shawshank Redemption", image: "/movie/shank.jpeg" },
        { name: "Fight Club", image: "/movie/fight.jpg" },
        { name: "Inception", image: "/movie/inception1.jpg" },
        { name: "Elden Ring", image: "/movie/elden.jpg" },
        { name: "Bloodborne", image: "/movie/blood.jpeg" },
        { name: "Zelda: Breath of the Wild", image: "/movie/zelda.jpeg" }
      ]
    }
  ];

  return (
    <div className="browse-page">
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

      <h1 className="browse-title">Browse</h1>

      {browseSections.map((section, index) => (
        <div className="browse-section" key={index}>
          <h2 className="section-title">{section.title}</h2>

          <div className="card-row">
            {section.items.map((item, i) => (
              <div className="browse-card" key={i}>
                <img className="card-img" src={item.image} alt={item.name} />
                <p>{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Browse;