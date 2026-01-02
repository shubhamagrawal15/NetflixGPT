import React from 'react'
import MovieList from './MovieList'
import { useSelector } from 'react-redux'

const SecondaryContainer = () => {
  const movies = useSelector((store)=>store.movies)
  return (
    <div className=' bg-black relative'>
      <div className='-mt-20 z-20 pl-8'>
       <MovieList title={"NowPlaying"} movies = {movies.nowPlayingMovies} />
      <MovieList title={"Popular"} movies = {movies.popularMovies} />
      <MovieList title={"Top Rated"} movies = {movies.topRatedMovies} />
      <MovieList title={"Upcoming"} movies = {movies.upcomingMovies} />
      </div>
      
      {/* 
         Movie List - Poplular 
         Movie List - NowPlaying
         Movie List - Trending
         Movie List - Horror

      */}
    </div>
  )
}

export default SecondaryContainer