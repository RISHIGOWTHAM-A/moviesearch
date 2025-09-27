import React, { useState } from "react";
import { Play, Plus, X } from "lucide-react";

interface Movie {
  title: string;
  genres: string[];
  year: number;
  poster: string;
  trailer: string;
  description: string;
}

const movies: Movie[] = [
  {
    title: "The Edge of Tomorrow",
    genres: ["Action", "Thriller"],
    year: 2014,
    poster: "src/assets/images/14.webp",
    trailer: "src/assets/videos/seven.mp4",
    description: "A soldier relives a battle against aliens over and over again.",
  },
  {
    title: "Benched",
    genres: ["Comedy"],
    year: 2018,
    poster: "src/assets/images/15.webp",
    trailer: "src/assets/videos/six.mp4",
    description: "Two lawyers on opposite sides of a case bond over lunch breaks.",
  },
  {
    title: "Green Hell",
    genres: ["Romance", "Drama"],
    year: 2020,
    poster: "src/assets/images/16.webp",
    trailer: "src/assets/videos/eight.mp4",
    description: "A love story set in the Amazon jungle.",
  },
  {
    title: "Survival Spliton",
    genres: ["Comedy", "Drama"],
    year: 2021,
    poster: "src/assets/images/17.webp",
    trailer: "src/assets/videos/nine.mp4",
    description: "Roommates face challenges while living together.",
  },
  {
    title: "The Chebod",
    genres: ["Drama"],
    year: 2022,
    poster: "src/assets/images/20.webp",
    trailer: "src/assets/videos/ten.mp4",
    description: "A powerful drama about identity and belonging.",
  },
  {
    title: "The Chebod",
    genres: ["Drama"],
    year: 2022,
    poster: "src/assets/images/21.webp",
    trailer: "src/assets/videos/ten.mp4",
    description: "A powerful drama about identity and belonging.",
  },
  {
    title: "The Chebod",
    genres: ["Drama"],
    year: 2022,
    poster: "src/assets/images/22.webp",
    trailer: "src/assets/videos/ten.mp4",
    description: "A powerful drama about identity and belonging.",
  },
  {
    title: "The Chebod",
    genres: ["Drama"],
    year: 2022,
    poster: "src/assets/images/19.webp",
    trailer: "src/assets/videos/ten.mp4",
    description: "A powerful drama about identity and belonging.",
  },
  {
    title: "The Chebod",
    genres: ["Drama"],
    year: 2022,
    poster: "src/assets/images/one.webp",
    trailer: "src/assets/videos/ten.mp4",
    description: "A powerful drama about identity and belonging.",
  },
  {
    title: "The Chebod",
    genres: ["Drama"],
    year: 2022,
    poster: "src/assets/images/two.jpeg",
    trailer: "src/assets/videos/ten.mp4",
    description: "A powerful drama about identity and belonging.",
  },
  {
    title: "The Chebod",
    genres: ["Drama"],
    year: 2022,
    poster: "src/assets/images/four.jpeg",
    trailer: "src/assets/videos/ten.mp4",
    description: "A powerful drama about identity and belonging.",
  },
  {
    title: "The Chebod",
    genres: ["Drama"],
    year: 2022,
    poster: "src/assets/images/three.jpeg",
    trailer: "src/assets/videos/ten.mp4",
    description: "A powerful drama about identity and belonging.",
  },
  {
    title: "The Chebod",
    genres: ["Drama"],
    year: 2022,
    poster: "src/assets/images/six.webp",
    trailer: "src/assets/videos/ten.mp4",
    description: "A powerful drama about identity and belonging.",
  },
  {
    title: "The Chebod",
    genres: ["Drama"],
    year: 2022,
    poster: "src/assets/images/nine.webp",
    trailer: "src/assets/videos/ten.mp4",
    description: "A powerful drama about identity and belonging.",
  },
  {
    title: "The Chebod",
    genres: ["Drama"],
    year: 2022,
    poster: "src/assets/images/11.webp",
    trailer: "src/assets/videos/ten.mp4",
    description: "A powerful drama about identity and belonging.",
  },

];

const MovieGrid: React.FC = () => {
  const [hovered, setHovered] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div className="bg-black min-h-screen text-white px-6 py-8">
      <h2 className="text-3xl sm:text-4xl font-extrabold mb-6 text-red-600">
        Cinequest Movies
      </h2>

      {/* ✅ Responsive Grid */}
      <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {movies.map((movie, idx) => (
          <div
            key={idx}
            className={`relative rounded-lg overflow-hidden transition-all duration-300 cursor-pointer 
              ${hovered === idx ? "scale-105 shadow-2xl z-10" : "scale-100"}`}
            onMouseEnter={() => setHovered(idx)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setExpanded(expanded === idx ? null : idx)}
          >
            {/* ✅ Poster / Trailer */}
            {hovered === idx || expanded === idx ? (
              movie.trailer.includes(".mp4") ? (
                <video
                  src={movie.trailer}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-72 object-cover"
                />
              ) : (
                <iframe
                  src={
                    movie.trailer.includes("youtube.com") ||
                    movie.trailer.includes("youtu.be")
                      ? movie.trailer.includes("watch?v=")
                        ? movie.trailer.replace("watch?v=", "embed/")
                        : `https://www.youtube.com/embed/${movie.trailer}`
                      : movie.trailer
                  }
                  title={movie.title}
                  className="w-full h-72 object-cover"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                ></iframe>
              )
            ) : (
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-72 object-cover"
              />
            )}

            {/* ✅ Hover Overlay */}
            {hovered === idx && expanded !== idx && (
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-3">
                <h3 className="text-white font-semibold">{movie.title}</h3>
                <p className="text-gray-300 text-xs">{movie.year}</p>
              </div>
            )}

            {/* ✅ Expanded Card */}
            {expanded === idx && (
              <div className="absolute inset-0 bg-black/95 p-4 flex flex-col justify-between">
                <button
                  onClick={() => setExpanded(null)}
                  className="absolute top-2 right-2 bg-black/70 p-2 rounded-full text-white hover:bg-black"
                >
                  <X size={20} />
                </button>

                <div className="flex-1 flex flex-col justify-end">
                  <h3 className="text-white font-bold text-lg">
                    {movie.title}
                  </h3>
                  <p className="text-gray-300 text-sm mt-1">
                    {movie.description}
                  </p>
                  <div className="flex items-center gap-3 mt-3">
                    <button className="flex items-center gap-2 bg-white text-black px-4 py-1 rounded font-semibold hover:bg-gray-200">
                      <Play size={18} /> Play
                    </button>
                    <button className="flex items-center gap-2 bg-gray-700 text-white px-4 py-1 rounded hover:bg-gray-600">
                      <Plus size={18} /> My List
                    </button>
                  </div>
                  <p className="text-yellow-400 text-xs mt-2">
                    {movie.genres.join(", ")} • {movie.year}
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieGrid;

