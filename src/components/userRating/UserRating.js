import React, { useState, useEffect } from "react"
import "./UserRating.css"

const UserRating = ({ movieId }) => {
    const [rating, setRating] = useState(
        JSON.parse(localStorage.getItem(`rating-${movieId}`)) || 0
    )

    useEffect(() => {
        localStorage.setItem(`rating-${movieId}`, rating)
    }, [rating, movieId])

    return (
        <div className="userRating">
            <h3>Rate this movie:</h3>
            <div className="stars">
                {[1,2,3,4,5].map(star => (
                    <span
                        key={star}
                        className={star <= rating ? "star filled" : "star"}
                        onClick={() => setRating(star)}
                    >
                        &#9733;
                    </span>
                ))}
            </div>
            <p>Your rating: {rating} / 5</p>
        </div>
    )
}

export default UserRating
