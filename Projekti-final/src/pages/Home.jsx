import { useEffect, useState } from "react";
import { fetchPopularMovies, fetchTopRated, fetchUpcoming } from "../api/tmdb";
import MovieList from "../components/MovieList";
import Loader from "../components/Loader";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [category, setCategory] = useState("popular");
  const [loading, setLoading] = useState(true);

  const loadMovies = async () => {
    setLoading(true);

    let data;

    if (category === "top") {
      data = await fetchTopRated();
    } else if (category === "upcoming") {
      data = await fetchUpcoming();
    } else {
      data = await fetchPopularMovies();
    }

    setMovies(data.results || []);
    setLoading(false);
  };

  useEffect(() => {
    loadMovies();
  }, [category]);

  return (
    <div>
      <h1>Movies</h1>

      <div className="filters">
        <button onClick={() => setCategory("popular")}>Popular</button>
        <button onClick={() => setCategory("top")}>Top Rated</button>
        <button onClick={() => setCategory("upcoming")}>Upcoming</button>
      </div>

      {loading ? <Loader /> : <MovieList movies={movies} />}
    </div>
  );
};

export default Home;
