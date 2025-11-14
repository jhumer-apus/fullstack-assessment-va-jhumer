
import type { T_Pokemon } from "../types/pokemon"
import PokemonCard from "./PokemonCard";

interface Props {
    pokemonList: T_Pokemon[]
}
export default function PokemonList({ pokemonList }: Props) {

    
    return (
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-10">
            {pokemonList.map((pokemon,index) => 
                (
                    <PokemonCard 
                        key={index}
                        pokemon={pokemon}
                    />
                )
            )}
        </div>
    )
}