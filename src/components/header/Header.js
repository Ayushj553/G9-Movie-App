import React from "react"
import { Link, useLocation } from "react-router-dom"
import "./Header.css"

const Header = () => {
    const location = useLocation()

    const navItems = [
        { name: "Popular", path: "/movies/popular" },
        { name: "Top Rated", path: "/movies/top_rated" },
        { name: "Upcoming", path: "/movies/upcoming" },
        { name: "Favorites", path: "/favorites" }
    ]

    return (
        <div className="header">
            <div className="headerLeft">
                <Link to="/" className="logo">G9_Movies</Link>
                {navItems.map(item => (
                    <Link
                        key={item.name}
                        to={item.path}
                        className={`navLink ${location.pathname === item.path ? "active" : ""}`}
                    >
                        {item.name}
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default Header
