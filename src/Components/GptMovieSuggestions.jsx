import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import MovieList from "./MovieList";
import { clearGptMovieResult } from "../Utils/gptSlice";

const GptMovieSuggestions = () => {
  const dispatch = useDispatch();

  const movieNames = useSelector((store) => store.gpt.movieNames);
  const movieResults = useSelector((store) => store.gpt.movieResults);

  useEffect(() => {
    // cleanup when component unmounts
    return () => {
      dispatch(clearGptMovieResult());
    };
  }, [dispatch]);

  if (!movieNames) return null;

  return (
    <div className="p-4 mt-4 w-full text-white bg-black/70">
      {movieNames.map((movieName, index) => (
        <MovieList
          key={movieName}
          title={movieName}
          movies={movieResults[index]}
        />
      ))}
    </div>
  );
};

export default GptMovieSuggestions;
