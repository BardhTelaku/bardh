import React from "react";
import MovieList from "../components/MovieList";
import "../styles/home.css";

function Home() {
  return (
    <div className="home-page">

      <section className="hero">
        <div className="hero-overlay">
          <h1>Welcome to MovieApp</h1>
          <p>Browse trending movies from our collection.</p>
          <a href="/search" className="hero-btn">Search Movies</a>
        </div>
      </section>

      <section className="movie-section">
        <h2 className="section-title">Trending Movies</h2>
        <MovieList />
      </section>

    </div>
  );
}

export default Home;
