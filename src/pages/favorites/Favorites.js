import React, { useState, useEffect } from "react"
import Cards from "../../components/card/card"
import "./Favorites.css"

const Favorites = () => {
    const [favorites, setFavorites] = useState([])

    useEffect(() => {
        const favs = JSON.parse(localStorage.getItem("favorites")) || []
        setFavorites(favs)
    }, [])

    return (
        <div className="movie__list">
            <h2 className="list__title">My Favorites</h2>
            <div className="list__cards">
                {favorites.length > 0 ? (
                    favorites.map(movie => <Cards key={movie.id} movie={movie} />)
                ) : (
                    <p style={{ color: "white", fontSize: "1.5rem" }}>No favorites added yet!</p>
                )}
            </div>
        </div>
    )
}

export default Favorites
