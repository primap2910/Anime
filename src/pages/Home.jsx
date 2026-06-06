import React, { useEffect, useState } from "react";
import Header from "../common/Header";
import Footer from "../common/Footer";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import "../../src/App.css";
import { Link } from "react-router-dom";
function Home() {
  let [genresanime, setGenresAnime] = useState([]);
  // let [genresmanga, setGenresManga] = useState([]);
  let [topanime, setTopAnime] = useState([]);
  let [topmanga, setTopManga] = useState([]);
  useEffect(() => {
    fetch("https://api.jikan.moe/v4/genres/anime")
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setGenresAnime(data.data.slice(0, 8));
      });
  }, []);
  // useEffect(() => {
  //   fetch("https://api.jikan.moe/v4/genres/manga")
  //     .then((res) => {
  //       return res.json();
  //     })
  //     .then((data) => {
  //       setGenresManga(data.data.slice(8, 16));
  //       console.log("Genres Manga.."+data);
  //     });
  // }, []);
  useEffect(() => {
    fetch("https://api.jikan.moe/v4/top/anime")
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setTopAnime(data.data);
        // console.log(data.data);
      });
  }, []);
  useEffect(() => {
    fetch("https://api.jikan.moe/v4/top/manga")
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setTopManga(data.data);
        // console.log(data.data);
      });
  }, []);
  return (
    <div id="main-wrapper" className="main-wrapper overflow-hidden">
      <Header />
      {/* Hero Banner start */}
      <div className="hero-banner-1 p-40">
        <div className="container-fluid">
          <div className="row">
            <div className="col-xxl-8 mb-30 mb-xxl-0">
              <div className="anime-card">
                <div className="content">
                  <img
                    src="assets/media/logo/logo-1.png"
                    className="logo"
                    
                  />
                  <h2 className="h-40 bold color-white mb-16">
                    Demon Slayer: <br /> Kimetsu no Yaiba
                  </h2>
                  <ul className="tag unstyled mb-16">
                    <li>18+</li>
                    <li>HD</li>
                    <li>2029</li>
                    <li>Anime</li>
                    <li>1hr 45m</li>
                  </ul>
                  <p className="color-white mb-32">
                    <b className="color-medium-gray">Starting:</b> Natsuki
                    Hanae, Akari Kito, Hiro Shimono
                  </p>
                  <div className="btn-block">
                    <a
                      href="#"
                      data-bs-toggle="modal"
                      data-bs-target="#videoModal"
                      className="cus-btn primary"
                    >
                      <i className="far fa-play" />
                      Play
                    </a>
                    <a href="anime-detail.html" className="cus-btn sec">
                      <i className="fal fa-info-circle" />
                      More info
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xxl-4">
              <div className="row">
                <div className="col-xxl-12 col-xl-6 col-12">
                  <div className="anime-sm-card mb-30">
                    <img
                      src="assets/media/anime-card/img-1.png"
                      className="br-12"
                      
                    />
                    <div className="content">
                      <h4 className="h-30 color-white mb-8">
                        My Hero Academia
                      </h4>
                      <ul className="tag unstyled mb-16">
                        <li>2019</li>
                        <li className="sec">18+</li>
                        <li>4 Seasons</li>
                        <li>Anime</li>
                      </ul>
                      <p className=" sm color-medium-gray">
                        Sentenced to death, ninja Gabimaru the Hollow finds
                        himself apathetic.{" "}
                      </p>
                      <a
                        href="#"
                        data-bs-toggle="modal"
                        data-bs-target="#videoModal"
                        className="cus-btn primary space"
                      >
                        <i className="far fa-play" />
                        Play
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-12 col-xl-6 col-12">
                  <div className="anime-sm-card">
                    <img
                      src="assets/media/anime-card/img-2.png"
                      className="br-12"
                      
                    />
                    <div className="content">
                      <h4 className="h-30 color-white mb-8">Hell’s Paradise</h4>
                      <ul className="tag unstyled mb-16">
                        <li>2019</li>
                        <li className="sec">18+</li>
                        <li>4 Seasons</li>
                        <li>Anime</li>
                      </ul>
                      <p className=" sm color-medium-gray">
                        Sentenced to death, ninja Gabimaru the Hollow finds
                        himself apathetic.{" "}
                      </p>
                      <a
                        href="#"
                        data-bs-toggle="modal"
                        data-bs-target="#videoModal"
                        className="cus-btn primary space"
                      >
                        <i className="far fa-play" />
                        Play
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>{" "}
      {/* Main Content Start */}
      <div className="page-content">
        {/* Categories Area Start */}
        <div className="container-fluid">
          <div className="heading mb-32">
            <h2 className="h-40 bold">Genres Animes</h2>
            <a href="anime-listing.html" className="light-btn primary">
              View All <i className="far fa-chevron-right" />
            </a>
          </div>
        </div>
        <section className="categories p-40">
          <div className="container-fluid">
            <div className="row">
              {genresanime.map((anime, index) => {
                return (
                  <div className="col-xxl-3 col-sm-6 mb-30">
                    <Link to={`movie-detail/${anime.mal_id}`} className="categorie-item">
                      <img
                        src={`assets/media/categories/Img-${index + 1}.png`}
                      />
                      <div className="content">
                        <h2 className="h-36 mb-1 color-white">{anime.name}</h2>
                        <span className="h-20 color-medium-gray">
                          {anime.count}+ Animes
                        </span>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
        <div className="container-fluid">
          <div className="heading mb-32">
            <h2 className="h-40 bold">Genres Manga</h2>
            <a href="anime-listing.html" className="light-btn primary">
              View All <i className="far fa-chevron-right" />
            </a>
          </div>
        </div>
        {/* <section className="categories p-40">
          <div className="container-fluid">
            <div className="row">
              {genresmanga.map((manga, index) => {
                return (
                  <div className="col-xxl-3 col-sm-6 mb-30">
                    <Link to={`movie-detail-manga/${manga.mal_id}`} className="categorie-item">
                      <img
                        src={`assets/media/categories/Img-${index + 1}.png`}
                      />
                      <div className="content">
                        <h2 className="h-36 mb-1 color-white">{manga.name}</h2>
                        <span className="h-20 color-medium-gray">
                          {manga.count}+ Manga
                        </span>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section> */}

        {/* Categories Area End */}
        {/* Recently Area Start */}
        <section className="trending p-40" id="topanime">
          <div className="container-fluid">
            <h2 className="h-40 mb-40 bold">Top Released Anime</h2>

            <Swiper
              modules={[Navigation , Pagination]}
              spaceBetween={20}
              slidesPerView={4}
              navigation
              pagination={{ clickable: true }}
              breakpoints={{
                320: { slidesPerView: 1 },
                576: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
              }}
            >
              {topanime.map((anime, index) => (
                <SwiperSlide key={index}>
                  <div className="card st-2">
                    <div className="img-block">
                      <img
                        src={anime.images.webp.large_image_url}
                      />
                      <Link to={`movie-detail/${anime.mal_id}`} className="cus-btn light">
                        Stream Now
                      </Link>
                    </div>

                    <div className="content">
                      <h4 className="title">{anime.title_english}</h4>

                      <ul className="tag unstyled">
                        <li>{anime.genres[0].name}</li>
                        <li>{anime.year || "2026"}</li> 
                        <li>EP-{anime.episodes}</li>
                        <li>{anime.score}</li>
                      </ul>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>
        <section className="trending p-40" id="topanime">
          <div className="container-fluid">
            <h2 className="h-40 mb-40 bold">Top Released Manga</h2>

            <Swiper
              modules={[Navigation , Pagination]}
              spaceBetween={20}
              slidesPerView={4}
              navigation
              pagination={{ clickable: true }}
              breakpoints={{
                320: { slidesPerView: 1 },
                576: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
              }}
            >
              {topmanga.map((manga, index) => (
                <SwiperSlide key={index}>
                  <div className="card st-2">
                    <div className="img-block">
                      <img
                        src={manga.images.webp.large_image_url}
                      />
                      <Link to={`movie-detail-manga/${manga.mal_id}`} className="cus-btn light">
                        Stream Now
                      </Link>
                    </div>

                    <div className="content">
                      <h4 className="title">{manga.title_english}</h4>

                      <ul className="tag unstyled">
                        <li>{manga.genres?.[0]?.name}</li>
                        <li>{manga.year || "2026"}</li> 
                        <li>EP-{manga.episodes}</li>
                        <li>{manga.score}</li>
                      </ul>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>
        {/* Recently Area Start */}
      </div>
      {/* Main Content End */}
      <Footer />
    </div>
  );
}

export default Home;
