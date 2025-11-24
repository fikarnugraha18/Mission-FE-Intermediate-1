import React from "react";
import "../style/ContinueWatchCard.css";

export default function ContinueWatchCard({ image, title, rating }) {
  return (
    <div className="continue-card">
      <img src={image} alt={title} className="continue-poster" />

      <div className="continue-info">
        <span className="movie-title">{title}</span>
        <span className="movie-rating">⭐ {rating}</span>
      </div>
    </div>
  );
}
