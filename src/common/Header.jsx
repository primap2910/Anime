import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  let navigate = useNavigate();
  let[query,setQuery]=useState("")
  let handleSearch = () =>{
    navigate(`/anime-search?q=${query}`)
  }
  return (
    <div>
      <header className="large-screens">
        <div className="container-fluid">
          <nav className="navbar navbar-expand-lg p-0">
            <div className="collapse navbar-collapse" id="mynavbar">
              <Link to="/" className="navbar-brand m-0 p-0">
                <img alt src="../assets/media/logo.png" />
              </Link>
              <ul className="navbar-nav m-0">
                <li className="menu-item">
                  <Link to="/" className="active">
                    Home
                  </Link>
                </li>
                <li className="has-children">
                  <Link to="">Listing</Link>
                  <ul className="submenu">
                    <li>
                      <Link to="/anime-listing">Anime Listing</Link>
                    </li>
                    <li>
                      <Link to="/manga-listing">Manga Listing</Link>
                    </li>
                  </ul>
                </li>
              </ul>
                <div className="right-nav">
                <div className="search-block">
                  <form
                    onSubmit={handleSearch}
                    className="input-group search-bar"
                  >
                    <button className="search" type="submit">
                      <i className="far fa-search search-icon" />
                    </button>
                    <input type="text" placeholder="Search..." name="q" required onChange={(e)=>{setQuery(e.target.value)}}/>
                  </form>
                </div>
                </div>
            </div>
          </nav>
        </div>
      </header>
      <header className="small-screen">
        <div className="container-fluid">
          <div className="mobile-menu">
            <div>
              <a className="navbar-brand" href="index.html">
                <img alt src="../assets/media/logo.png" />
              </a>
            </div>
            <div className="hamburger-menu">
              <div className="bar" />
            </div>
          </div>
          <nav className="mobile-navar d-xl-none">
            <ul>
              <li>
                <a href="index.html" className="active">
                  Home
                </a>
              </li>
              <li>
                <a href="anime-listing.html">Listing</a>
              </li>
              <li className="has-children">
                Detail <span className="icon-arrow" />
                <ul className="children">
                  <li>
                    <a href="anime-detail.html">Anime Detail</a>
                  </li>
                  <li>
                    <a href="movie-detail.html">Movie Detail</a>
                  </li>
                </ul>
              </li>
              <li className="has-children">
                Pages <span className="icon-arrow" />
                <ul className="children">
                  <li>
                    <a href="blog.html">Blog</a>
                  </li>
                  <li>
                    <a href="blog-detail.html">Blog Detail</a>
                  </li>
                  <li>
                    <a href="404.html">404</a>
                  </li>
                  <li>
                    <a href="coming-soon.html">Coming Soon</a>
                  </li>
                  <li>
                    <a href="sign-up.html">Sign Up</a>
                  </li>
                  <li>
                    <a href="login.html">Login</a>
                  </li>
                </ul>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </div>
  );
}

export default Header;
