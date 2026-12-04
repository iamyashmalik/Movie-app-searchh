
import './App.css';
import { useState } from 'react';

const App = () => {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function searchMovie(e) {
    e.preventDefault();

    if (!search.trim()) {
      setError("Please enter a movie name");
      setResult([]);
      return;
    }

    const apikey = "51f0dd5";
    const url = `https://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(search)}`;

    try {
      setLoading(true);
      setError("");
      setResult([]);

      const res = await fetch(url);

      if (!res.ok) {
        throw new Error("Something went wrong");
      }

      const data = await res.json();

      if (data.Response === "True") {
        setResult(data.Search);
      } else {
        setError(data.Error || "Movie Not Found");
      }

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1>Movie Search App</h1>

      <form onSubmit={searchMovie}>
        <input
          type="search"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && <span>{error}</span>}

      {loading && <span>Loading...</span>}

      <div className="movie-List">
        {result.map((val) => (
          <div className="movie" key={val.imdbID}>
            <img
              src={
                val.Poster !== "N/A"
                  ? val.Poster
                  : "https://placehold.co/300x450?text=No+Poster"
              }
              alt={val.Title}
            />

            <h2>{val.Title}</h2>
            <p>{val.Year}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
