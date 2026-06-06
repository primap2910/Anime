import React, { useEffect, useState } from "react";
import Header from "../common/Header";
import Footer from "../common/Footer";
import { Link } from "react-router-dom";

function AnimeListing() {
  let[topanime,setTopAnime]=useState([])
  let[anime,setAnime]=useState([])

  async function getTopAnime(){
    fetch("https://api.jikan.moe/v4/top/anime")
    .then((res)=>{return res.json();})
    .then((data)=>{
      setTopAnime(data.data);
    });
  }
  async function getAnime(){
    fetch("https://api.jikan.moe/v4/anime")
    .then((res)=>{return res.json();})
    .then((data)=>{
      setAnime(data.data);
    });
  }

  useEffect(()=>{
    getTopAnime();
    getAnime();
  },[])
  return (
    <div>
      <Header/>
      <div id="main-wrapper" className="main-wrapper overflow-hidden">
        <div className="page-content">
          {/* Anime Listing Area Start */}
          <section className="trending p-40">
            <div className="container-fluid">
              <div className="row">
                <div className="col-xxl-3">
                  <div className="row">
                    <div className="col-xxl-12 col-xl-8">
                      <div className="top-anime mb-12">
                        <h2 className="h-30 bold color-white mb-12">
                          Top Rated Anime
                        </h2>
                        <p className="sec sm mb-24">Based on your filter</p>
                        <div className="row">
                          {topanime.map((anime,index)=>{
                            return(
                              <div className="col-xxl-12 col-md-6">
                                <Link
                                  to={`/movie-detail/${anime.mal_id}`}
                                  className="anime-card mb-12"
                                >
                                  <img
                                    src={anime.images.webp.large_image_url}
                                    width={60}
                                    height={90}
                                  />
                                  <div className="text-block">
                                    <div className="sm-title">
                                      <h6 className="color-white">
                                        {anime.title_english}
                                      </h6>
                                      <p className="color-medium-gray sm sec">
                                        Season 3
                                      </p>
                                    </div>
                                    <ul className="tag unstyled">
                                      <li>{anime.genres[0].name}</li>
                                      <li>{anime.year || "2026"}</li> 
                                      <li>EP-{anime.episodes}</li>
                                      <li>{anime.score}</li>
                                    </ul>
                                  </div>
                                </Link>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-9">
                  <p className="sm-title mb-40">154 items</p>
                  <div className="row">
                    {
                      anime.map((anime,index)=>{
                        return(
                          <div className="col-md-4 col-sm-6 mb-40" key={index}>
                            <div className="card st-2">
                              <div className="img-block" style={{width:"100%",height:350}}>
                                <img src={anime.images.webp.large_image_url}/>
                                <Link to={`/movie-detail/${anime.mal_id}`} className="cus-btn light">
                                  Stream Now
                                  <i className="far fa-play" />
                                </Link>
                              </div>
                              <div className="content">
                                <h4 className="h-50 color-white bold">
                                  {anime.title_english || "Hello"}
                                </h4>
                                <ul className="tag unstyled">
                                  <li>{anime.genres[0]?.name || "Unknown"}</li>
                                  <li>{anime.year || "2026"}</li>
                                  <li>EP-{anime.episodes}</li>
                                  <li className="icon">
                                    <i className="fas fa-star" />
                                  </li>
                                  <li>{anime.score}</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        )
                      })
                    }
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Anime Listing Area end */}
        </div>
        {/* Main Content End */}
      </div>
      <Footer/>
    </div>
  );
}

export default AnimeListing;
