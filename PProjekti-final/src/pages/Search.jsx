import React, { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import "../styles/search.css";

function Search() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    fetch("/src/api/filmat.json")
      .then((res) => res.json())
      .then((data) => setMovies(data.movies || data));
  }, []);

  useEffect(() => {
    setFiltered(
      movies.filter((movie) =>
        movie.title.toLowerCase().includes(query.toLowerCase())
      )
    );
  }, [query, movies]);

  return (
    <div className="search-page">
      <h1>Search Movies</h1>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
        placeholder="Type a movie title..."
      />

      <div className="results">
        {filtered.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Search;
