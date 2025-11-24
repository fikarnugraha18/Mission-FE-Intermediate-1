import React from "react";
import "../style/MovieCard.css";
import playIcon from "../assets/play.png";

export default function MovieCard({ image, title, badge, age, episodes, genres }) {
  return (
    <div className="movie-card">
      <img src={image} alt={title} className="movie-poster" />

      {badge && <div className="badge">{badge}</div>}

      {/* Hover Overlay */}
      <div className="hover-info">
        <button className="play-btn">
          <img src={playIcon} alt="Play" />
        </button>

        <div className="movie-meta">
          {age && <span className="age">{age}</span>}
          {episodes && <span className="episodes">{episodes}</span>}
        </div>

        {genres && (
          <div className="movie-genres">
            {genres.map((genre, index) => (
              <span key={index} className="genre">{genre}</span>
            ))}
          </div>
        )}

      </div>

      <div className="movie-title">{title}</div>
    </div>
  );
}
