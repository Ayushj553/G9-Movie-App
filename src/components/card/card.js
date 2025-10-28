import React, { useEffect, useState } from "react"
import Skeleton, { SkeletonTheme } from "react-loading-skeleton"
import "./card.css"
import { Link } from "react-router-dom"
import { FaHeart, FaRegHeart } from "react-icons/fa";

const Cards = ({ movie }) => {
    const [isLoading, setIsLoading] = useState(true)
    const [isFavorite, setIsFavorite] = useState(false)

    useEffect(() => {
        setTimeout(() => setIsLoading(false), 1500)
    }, [])

    useEffect(() => {
        const favorites = JSON.parse(localStorage.getItem("favorites")) || []
        setIsFavorite(favorites.some(fav => fav.id === movie.id))
    }, [movie])

    const toggleFavorite = (e) => {
        e.preventDefault() // prevent navigation when clicking heart
        let favorites = JSON.parse(localStorage.getItem("favorites")) || []
        if (isFavorite) {
            favorites = favorites.filter(fav => fav.id !== movie.id)
        } else {
            favorites.push(movie)
        }
        localStorage.setItem("favorites", JSON.stringify(favorites))
        setIsFavorite(!isFavorite)
    }

    return (
        <>
        {isLoading ? (
            <div className="cards">
                <SkeletonTheme color="#202020" highlightColor="#444">
                    <Skeleton height={300} duration={2} />
                </SkeletonTheme>
            </div>
        ) : (
            <Link to={`/movie/${movie.id}`} style={{ textDecoration: "none", color: "white" }}>
                <div className="cards">
                    <img className="cards__img" src={`https://image.tmdb.org/t/p/original${movie?.poster_path}`} />
                    <div className="cards__overlay">
                        <div className="card__title">{movie?.original_title}</div>
                        <div className="card__runtime">
                            {movie?.release_date}
                            <span className="card__rating">{movie?.vote_average}<i className="fas fa-star" /></span>
                        </div>
                        <div className="card__description">{movie?.overview.slice(0,118)}...</div>
                        <div 
                            style={{ position: "absolute", top: "10px", right: "10px", fontSize: "1.5rem", cursor: "pointer" }} 
                            onClick={toggleFavorite}
                        >
                            {isFavorite ? <FaHeart color="red" /> : <FaRegHeart />}
                        </div>
                    </div>
                </div>
            </Link>
        )}
        </>
    )
}

export default Cards
