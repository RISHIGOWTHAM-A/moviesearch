
import React, { useEffect, useState } from "react";

const API_KEY = import.meta.env.VITE_API_KEY;
const API_URL = import.meta.env.VITE_API_URL;

interface Movie {
  Title: string;
  Year: string;
  Poster: string;
  Genre?: string;
  imdbID: string;
}

// Predefined "trending" movie titles (you can add more)
const trendingTitles = [
  "Inception",
  "The Dark Knight",
  "Interstellar",
  "Avengers: Endgame",
  "The Matrix",
  "Titanic",
  "Gladiator",
  "Jurassic Park",
  "Avatar",
  "The Lion King",
];

const TrendingMovies: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  // Shuffle the trending titles so movies change on refresh
  const getRandomTitles = () => {
    const shuffled = [...trendingTitles].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 6); // show 6 random trending movies
  };

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const randomTitles = getRandomTitles();
        const moviePromises = randomTitles.map(async (title) => {
          const res = await fetch(`${API_URL}?t=${title}&apikey=${API_KEY}`);
          return res.json();
        });
        const results = await Promise.all(moviePromises);
        setMovies(results.filter((m) => m && m.Response !== "False"));
      } catch (error) {
        console.error("Error fetching trending movies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10">
      <h1 className="text-3xl font-bold mb-6 text-center text-red-500">Trending Movies</h1>

      {loading ? (
        <p className="text-gray-400">Loading movies...</p>
      ) : (
        <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {movies.map((movie) => (
            <div
              key={movie.imdbID}
              className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300"
            >
              <img
                src={movie.Poster !== "N/A" ? movie.Poster : "/placeholder.jpg"}
                alt={movie.Title}
                className="w-full h-72 object-cover"
              />
              <div className="p-3">
                <h2 className="text-lg font-semibold truncate">
                  {movie.Title}
                </h2>
                <p className="text-sm text-gray-400">{movie.Year}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TrendingMovies;

