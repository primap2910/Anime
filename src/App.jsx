import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import AnimeListing from './pages/AnimeListing'
import MovieDetail from './pages/MovieDetail'
import MangaListing from './pages/MangaListing'
import MovieDetailManga from './pages/MovieDetailManga'
import AnimeSearch from './pages/AnimeSearch'
function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/anime-listing' element={<AnimeListing/>}/>
          <Route path='/manga-listing' element={<MangaListing/>}/>
          <Route path='/movie-detail/:id' element={<MovieDetail/>}/>
          <Route path='/movie-detail-manga/:id' element={<MovieDetailManga/>}/>
          <Route path='/anime-search' element={<AnimeSearch/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
