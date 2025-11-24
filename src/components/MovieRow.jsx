import React, { useRef } from "react";
import MovieCard from "../components/MovieCard";
import ContinueWatchCard from "./ContinueWatchCard";
import "../style/MovieRow.css";
import { ChevronLeft, ChevronRight } from "lucide-react"; // bisa install lucide-react

export default function MovieRow({ title, movies, type }) {
  const rowRef = useRef(null);

  const scrollLeft = () => {
    rowRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    rowRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className="movie-row">
      <h2 className="movie-row-title">{title}</h2>

      <div className="movie-row-wrapper">
        {/* Tombol kiri */}
        <button className="slide-btn left" onClick={scrollLeft}>
          <ChevronLeft size={30} color="white" />
        </button>

        <div className="movie-row-container" ref={rowRef}>
          {movies.map((movie, index) =>
            type === "continue" ? (
              <ContinueWatchCard key={index} {...movie} />
            ) : (
              <MovieCard key={index} {...movie} />
            )
          )}
        </div>

        {/* Tombol kanan */}
        <button className="slide-btn right" onClick={scrollRight}>
          <ChevronRight size={30} color="white" />
        </button>
      </div>
    </div>
  );
}
