import { useEffect, useState } from "react";
import "./index.css";
import { PokemonCards } from "./PokemonCards";

export const Pokemon = () => {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);  //set deafult value of error to null
  const [search, setSearch] = useState("");

  const API = "https://pokeapi.co/api/v2/pokemon?limit=90";

  const fetchPokemon = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      const detailedPokemonData = data.results.map(async (curPokemon) => {
        const res = await fetch(curPokemon.url);
        const data = await res.json();
        return data; //WILL RETURN DATA IN PROMISE FORMAT
      });

      //PROMISE.ALL TO FETCH DATA FROM THAT PROMISE IN detailedResponses
      const detailedResponses = await Promise.all(detailedPokemonData);
      setPokemon(detailedResponses);
      
      setLoading(false); //once data is succefully fetched set loading to false
    } catch (error) {
      console.log(error);
      setLoading(false); //loading screen hatao phir error dekhao
      setError(error);
    }
  };

  useEffect(() => {
    fetchPokemon();
  }, []);

  //search functionality
  const searchData = pokemon.filter((curPokemon) =>
    curPokemon.name.toLowerCase().includes(search.toLowerCase())
  );

  //TO HANDLE LOADING
  if (loading) {
    return (
      <div>
        <h1>Loading....</h1>
      </div>
    );
  }


  //TO HANDLE ERROR
  if (error) {
    return (
      <div>
        <h1>{error.message}</h1>
      </div>
    );
  }


  //MAINS CODE ASSOCIATED WITH FRONTEND
  return (
    <>
      <section className="container">
        <header>
          <h1> Lets Catch Pokémon</h1>
        </header>

        {/*HERE IS THE SEARCH FUNCTIONALITY*/}
        <div className="pokemon-search">
          <input
            type="text"
            placeholder="search Pokemon"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div>
          <ul className="cards">
            {/* {pokemon.map((curPokemon) => { */}
            {searchData.map((curPokemon) => {
              return (
                <PokemonCards key={curPokemon.id} pokemonData={curPokemon} />
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
};