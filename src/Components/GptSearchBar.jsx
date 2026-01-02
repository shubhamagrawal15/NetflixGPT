import React from "react";
import language from "../Utils/languageConstants";
import { useDispatch, useSelector } from "react-redux";
import { useRef } from "react";
import openAi from "../Utils/openAi";
import { API_OPTIONS } from "../Utils/constants";
import { addGptMovieResult } from "../Utils/gptSlice";

const GptSearchBar = () => {
  const langKey = useSelector((store) => store.config.lang);
  const searchText = useRef(null);
  const dispatch = useDispatch();
 
  // search movie in tmdb 
  const searchMovieTMDB = async(movie)=>{
    const data = await fetch('https://api.themoviedb.org/3/search/movie?query='+movie+'&include_adult=false&page=1', API_OPTIONS)
    const json = await data.json();
    return json.results

  }

  const handleSearchBarBtn = async () => {
    console.log(searchText.current.value);
    // make an api call to  GPT API and get Movie Results

    const gptQuery = `
You are a movie recommendation engine.
Suggest 5 movies that are currently available on Netflix
based on the following user query: "${searchText.current.value}".

Rules:
- Respond with ONLY movie names
- Return EXACTLY 5 movies
- Separate names using commas
- Do NOT include numbering, descriptions, or extra text

Example format:
Gadar, Sholay, Don, Golmaal, Koi Mil Gaya
`;

    const gptResults = await openAi.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: gptQuery }],
    });
    if(!gptResults.choices){
      // todo : Write eror handling
    }
    // console.log(gptResults.choices[0]?.message?.content);

    const gptMovies = gptResults.choices[0]?.message?.content.split(",")//[Bhoot, Raaz, Stree, Pari, Ghost Stories]
    console.log(gptMovies);

    // For each movie search tmdb api-- to check whether the searched movie  is present in the tmdb website or not  function searchmovieTMDB  (helper function)

    const promiseArray = gptMovies.map((movie)=>searchMovieTMDB(movie))
    // [Promise,Promise,Promise,Promise,Promise]

    const tmdbResults = await Promise.all(promiseArray);
    console.log(tmdbResults);
    dispatch(addGptMovieResult({movieNames:gptMovies,movieResults:tmdbResults}))

    
    
    
  };


  return (
    <div className="pt-[10%] flex justify-center">
      <form
        onSubmit={(e) => e.preventDefault()}
        className=" w-1/2 bg-black grid grid-cols-12  "
      >
        <input
          ref={searchText}
          type="text"
          placeholder={language[langKey].gptSearchPlaceholder}
          className="p-4 m-4 text-white col-span-9 "
        />
        <button
          onClick={handleSearchBarBtn}
          className="py-2  m-4 px-4 bg-red-700 text-white rounded-lg   col-span-3"
        >
          {language[langKey].search}
        </button>
      </form>
    </div>
  );
};

export default GptSearchBar;
