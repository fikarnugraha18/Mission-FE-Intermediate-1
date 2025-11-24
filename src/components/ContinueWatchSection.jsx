import React from "react";
import ContinueWatchCard from "./ContinueWatchCard";
import "../style/ContinueWatchSection.css";

export default function ContinueWatchSection({ title, movies }) {
  return (
    <div className="continue-watch-section">
      <h2 className="section-title">{title}</h2>
      <div className="continue-watch-container">
        {movies.map((movie, index) => (
          <ContinueWatchCard key={index} {...movie} />
        ))}
      </div>
    </div>
  );
}
