import React, { useEffect, useState } from "react";
import Header from "../common/Header";
import Footer from "../common/Footer";
import { useLocation } from "react-router-dom";

function AnimeSearch() {
  let q = useLocation().search.split("=")[1];
  console.log(q)
  let[query,setQuery]=useState(q)
  let[anime,setAnime]=useState([]);

  function getAnime(){
    fetch(`https://api.jikan.moe/v4/anime?q=${query}`)
    .then((res)=>{return res.json();})
    .then((data)=>{
      setAnime(data.data);
    });
  }

  useEffect(()=>{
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
                <div className="col-xxl-12">
                  <p className="sm-title mb-40">154 items</p>
                  <div className="row">
                    {
                      anime.map((anime,index)=>{
                        return(
                          <div className="col-md-4 col-sm-6 mb-40" key={index}>
                            <div className="card st-2">
                              <div className="img-block" style={{width:"100%",height:350}}>
                                <img src={anime.images.webp.large_image_url}/>
                                <a href="movie-detail.html" className="cus-btn light">
                                  Stream Now
                                  <i className="far fa-play" />
                                </a>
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
        <Footer/>
      </div>
    </div>
  );
}

export default AnimeSearch;
