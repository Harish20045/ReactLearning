
import React from 'react'
import './index.scss'

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-top">

        <div className="footer-brand">
          <h2>MOVIE<span>HUB</span></h2>
          <p>
            Your ultimate destination for movies,
            TV shows and entertainment. Discover
            and enjoy your favourite movies.
          </p>

          <div className="social-icons">
            <a href="#"><i className="bi bi-instagram"></i></a>
            <a href="#"><i className="bi bi-facebook"></i></a>
            <a href="#"><i className="bi bi-youtube"></i></a>
            <a href="#"><i className="bi bi-twitter-x"></i></a>
          </div>
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h3>Explore</h3>
            <a href="/">Home</a>
            <a href="/movies">Movies</a>
            <a href="/tvshows">TV Shows</a>
            <a href="/trending">Trending</a>
          </div>

          <div className="footer-column">
            <h3>Categories</h3>
            <a href="/action">Action</a>
            <a href="/comedy">Comedy</a>
            <a href="/horror">Horror</a>
            <a href="/romance">Romance</a>
          </div>

          <div className="footer-column">
            <h3>Support</h3>
            <a href="/about">About Us</a>
            <a href="/contact">Contact</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/help">Help Center</a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 MovieHub. All Rights Reserved.</p>
        <p>Made with <span>♥</span> for Movie Lovers</p>
      </div>

    </footer>
  )
}

export default Footer
