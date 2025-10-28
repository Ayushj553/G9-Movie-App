import React, { useEffect, useState, useRef } from "react";
import "./movie.css";
import { useParams } from "react-router-dom";
import UserRating from "../../components/userRating/UserRating"; // ⭐ import your rating component

const Movie = () => {
  const [movie, setMovie] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const { id } = useParams();
  const scrollRef = useRef(null);

  const API_KEY = "4e44d9029b1270a757cddc766a1bcb63";

  // Fetch movie details
  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`
    )
      .then((res) => res.json())
      .then((data) => setMovie(data));
  }, [id]);

  // Fetch genre-based recommendations
  useEffect(() => {
    if (movie && movie.genres && movie.genres.length > 0) {
      const genreId = movie.genres[0].id;
      fetch(
        `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&language=en-US&page=1`
      )
        .then((res) => res.json())
        .then((data) => setRecommendations(data.results));
    }
  }, [movie]);

  // Scroll buttons
  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -500, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 500, behavior: "smooth" });
  };

  if (!movie) return <div>Loading...</div>;

  return (
    <div className="movie">
      {/* Movie main section */}
      <div className="movie__container">
        <div className="movie__posterContainer">
          <img
            className="movie__poster"
            src={`https://image.tmdb.org/t/p/original${movie.poster_path}`}
            alt={movie.title}
          />
        </div>

        <div className="movie__details">
          <h1 className="movie__name">{movie.title}</h1>
          <p className="movie__overview">{movie.overview}</p>

          <div className="movie__info">
            <p>
              ⭐ <strong>Rating:</strong> {movie.vote_average}
            </p>
            <p>
              🎬 <strong>Genres:</strong>{" "}
              {movie.genres.map((g) => g.name).join(", ")}
            </p>
            <p>
              🗓 <strong>Release Date:</strong> {movie.release_date}
            </p>
          </div>

          {/* ⭐ User Rating Section */}
          <div className="userRating__section">
            
            <UserRating movieId={movie.id} />
          </div>
        </div>
      </div>

      {/* Recommendations Section */}
      <div className="recommendations__section">
        <h2 className="recommendations__title">Recommended Movies</h2>
        <div className="recommendations__wrapper">
          <button className="scroll__btn left" onClick={scrollLeft}>
            &#10094;
          </button>

          <div className="recommendations__list" ref={scrollRef}>
            {recommendations.map((rec) => (
              <div
                key={rec.id}
                className={`recommendation__card ${
                  selectedMovie && selectedMovie.id === rec.id
                    ? "active__movie"
                    : ""
                }`}
                onClick={() => setSelectedMovie(rec)}
              >
                <img
                  src={`https://image.tmdb.org/t/p/w300${rec.poster_path}`}
                  alt={rec.title}
                />
                <p className="recommendation__title">{rec.title}</p>
              </div>
            ))}
          </div>

          <button className="scroll__btn right" onClick={scrollRight}>
            &#10095;
          </button>
        </div>
      </div>

      {/* Show selected movie details */}
      {selectedMovie && (
        <div className="selectedMovie__details">
          <img
            className="selectedMovie__poster"
            src={`https://image.tmdb.org/t/p/original${selectedMovie.poster_path}`}
            alt={selectedMovie.title}
          />
          <div className="selectedMovie__info">
            <h2>{selectedMovie.title}</h2>
            <p>{selectedMovie.overview}</p>
            <p>
              ⭐ <strong>Rating:</strong> {selectedMovie.vote_average}
            </p>
            <p>
              🗓 <strong>Release:</strong> {selectedMovie.release_date}
            </p>

            {/* ⭐ User can also rate recommended movie */}
            <div className="userRating__section">
              <h4>Your Rating</h4>
              <UserRating movieId={selectedMovie.id} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Movie;
