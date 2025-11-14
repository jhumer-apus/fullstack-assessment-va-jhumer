import './index.css';

import { useState } from 'react';
import PokemonList from './components/PokemonList';
import { usePokemon } from './hooks/usePokemon';
import SearchBar from './components/SearchBar';
import SelectType from './components/SelectType';
import type { T_Filter } from './types/pokemon';


function App() {

  const [filter, setFilter] = useState<T_Filter>({
    search:"",
    type: null
  })

  const { data:pokemonList = [], isLoading:loadingPokemons } = usePokemon(filter.search, filter.type);

  const handleReset = () => {
    setFilter(() => ({
      search: "",
      type:null
    }))
  }

  return (
    <div className='p-8'>
      <div id="filter-container" className='my-10 text-white text-xl'>
        <div id="filter-wrapper" className='m-auto w-fit flex flex-col gap-2'>
          <SearchBar setFilter={setFilter} />
          <SelectType setFilter={setFilter} />
        </div>
      </div>

      {loadingPokemons
        ? (
            <div className='text-3xl text-white text-center'>
              Loading Pokemons...
            </div>
          ) 
        : (
            <PokemonList 
              pokemonList={pokemonList}
            />
          )}
    </div>
  );
}

export default App;
