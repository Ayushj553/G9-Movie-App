import React, { useEffect, useState, useRef } from "react";
import "./Recommendations.css";
import { Link } from "react-router-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Recommendations = ({ movieId }) => {
  const [recommendations, setRecommendations] = useState([]);
  const scrollRef = useRef(null);

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${movieId}/recommendations?api_key=4e44d9029b1270a757cddc766a1bcb63&language=en-US`
    )
      .then((res) => res.json())
      .then((data) => setRecommendations(data.results || []));
  }, [movieId]);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.offsetWidth * 0.8; // scroll 80% of container
      if (direction === "left") {
        scrollRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  if (!recommendations.length) return null;

  return (
    <div className="recommendations">
      <h2 className="recommendations__heading">Recommended Movies</h2>
      <div className="recommendations__container">
        <button className="scrollButton left" onClick={() => scroll("left")}>
          <FaChevronLeft />
        </button>
        <div className="recommendations__list" ref={scrollRef}>
          {recommendations.map((movie) => (
            <Link
              key={movie.id}
              to={`/movie/${movie.id}`}
              style={{ textDecoration: "none" }}
            >
              <div className="recommendation__card">
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                />
                <div className="recommendation__title">{movie.title}</div>
              </div>
            </Link>
          ))}
        </div>
        <button className="scrollButton right" onClick={() => scroll("right")}>
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
};

export default Recommendations;
