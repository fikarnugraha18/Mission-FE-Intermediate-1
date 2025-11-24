import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import MovieRow from "../components/MovieRow";
import ContinueWatchSection from "../components/ContinueWatchSection";
import Footer from "../components/Footer";
import "../style/Home.css";


import img1 from "../assets/Posters/20.png";
import img2 from "../assets/Posters/21.png";
import img3 from "../assets/Posters/22.png";
import img4 from "../assets/Posters/23.png";
import img5 from "../assets/Posters/5.png";
import img6 from "../assets/Posters/6.png";
import img7 from "../assets/Posters/7.png";
import img8 from "../assets/Posters/8.png";
import img9 from "../assets/Posters/9.png";
import img10 from "../assets/Posters/10.png";
import img11 from "../assets/Posters/11.png";
import img12 from "../assets/Posters/12.png";
import img13 from "../assets/Posters/13.png";
import img14 from "../assets/Posters/14.png";
import img15 from "../assets/Posters/15.png";
import img16 from "../assets/Posters/16.png";
import img17 from "../assets/Posters/17.png";
import img18 from "../assets/Posters/18.png";

export default function Home() {
  const continueMovies = [
    { image: img1, title: "All Of Us Are Dead", rating: "4,6/5"},
    { image: img2, title: "The Batman", rating: "4,2/5"},
    { image: img3, title: "Don't Look Up", rating: "4,5/5"},
    { image: img4, title: "A Man Called Otto", rating: "4,4/5"},
  ];

  const topMovies = [
    { image: img6, badge: "TOP 10", age: "18+", genres: ["Superhero"] },
    { image: img7, age: "13+", genres: ["Anime"] },
    { image: img8, badge: "Episode Baru", age: "16+", genres: ["Mystery"] },
    { image: img9, age: "18+", genres: ["Adventure"] },
    { image: img10, badge: "TOP 10", age: "16+", genres: ["Action"] },
  ];

  const trendingMovies = [
    { image: img10, badge: "TOP 10", age: "16+", genres: ["Action"] },
    { image: img11, age: "13+", genres: ["Romance"] },
    { image: img1, badge: "BARU", age: "18+", genres: ["Fantasy"] },
    { image: img13, badge: "TOP 10", age: "18+", genres: ["Sci-Fi"] },
    { image: img14, badge: "TOP 10", age: "16+", genres: ["Horror"] },
  ];

  const newRelease = [
    { image: img12, age: "13+", genres: ["Drama"] },
    { image: img15, age: "16+", genres: ["Horror"] },
    { image: img16, age: "13+", genres: ["Comedy"] },
    { image: img17, badge: "TOP 10", age: "13+", genres: ["Romance"] },
    { image: img18, badge: "TOP 10", age: "18+", genres: ["Sci-Fi"] },
  ];

  return (
    <>
    <main className="main-container">
      <Navbar />
      <Hero />
      <ContinueWatchSection title="Melanjutkan Tonton Film" movies={continueMovies} />
      <MovieRow title="Top Rating Film dan Series Hari ini" movies={topMovies} />   
      <MovieRow title="Film Trending" movies={trendingMovies} />
      <MovieRow title="Rilis Baru" movies={newRelease} />
      <Footer />
    </main>
    </>
  );
}
