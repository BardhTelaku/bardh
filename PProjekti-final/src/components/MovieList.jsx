import React, { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import "../styles/movielist.css";

function MovieList() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("/src/api/filmat.json")
      .then(res => res.json())
      .then(data => setMovies(data.movies));
  }, []);

  return (
    <div className="movie-list">
      {movies.map(movie => (<MovieCard key={movie.id} movie={movie} />)
    
    )}
    </div>
  );
}

export default MovieList;
