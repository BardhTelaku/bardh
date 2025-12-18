import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { searchMovies } from "../api/tmdb";
import MovieList from "../components/MovieList";

const Search = () => {
  const [movies, setMovies] = useState([]);
  const query = new URLSearchParams(useLocation().search).get("q");

  useEffect(() => {
    searchMovies(query).then(data => setMovies(data.results));
  }, [query]);

  return (
    <div>
      <h1>Results for: "{query}"</h1>
      <MovieList movies={movies} />
    </div>
  );
};

export default Search;
