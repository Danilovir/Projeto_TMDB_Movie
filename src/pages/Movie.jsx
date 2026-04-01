import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

import MovieCard from "../components/MovieCard";
import './Movie.css';

import { 
  BsGraphUp,
  BsWallet2,
  BsHourglassSplit,
  BsFillFileEarmarkTextFill
} from 'react-icons/bs';


const moviesURL = import.meta.env.VITE_API;
const apiKey = import.meta.env.VITE_API_KEY;

const Movie = () => {
const { id } = useParams();
const [ movie, setMovie ] = useState(null);

const getMovie = async (url) => {
  const res = await fetch(url);
  const data = await res.json();

  setMovie(data);
};

useEffect(() => {
  const movieUrl = `${moviesURL}${id}?${apiKey}`;
  getMovie(movieUrl);
}, []);

  return (
    <div className="movie-page"> 
      {movie && (
    <> 
      <MovieCard movie={movie} showLink={false}/>
      <p>{movie.tagline}</p>
      {/*Orçamento */}
      <div className="info">
        <h3>
          <BsWallet2 /> Orçamento:
        </h3>
        <p>{movie.budget}</p>
      </div>

       {/*Receita */}
       <div className="info">
        <h3>
          <BsGraphUp /> Receita:
        </h3>
        <p>{movie.revenue}</p>
      </div>

       {/*Duração */}
       <div className="info">
        <h3>
          <BsHourglassSplit /> Duração:
        </h3>
        <p>{movie.runtime}</p> minutos
      </div>

       {/*Descrição */}
       <div className="info descrição">
        <h3>
          <BsFillFileEarmarkTextFill /> Descrição:
        </h3>
        <p>{movie.overview}</p>
      </div>
    </>
  )}
  </div>
 );
}
export default Movie; 