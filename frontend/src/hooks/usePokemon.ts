import { useQuery } from "@tanstack/react-query";
import type { T_Pokemon } from "../types/pokemon";
import api from "../utils/api";


export const usePokemon = (name:string, element_id:number | null) => {
    return useQuery<T_Pokemon[], Error>({
        queryKey: ["pokemons", { name, element_id }],
        staleTime: 1000 * 60 * 5, 
        retry: 1,  
        queryFn: async () => {
            const { data } = await api.get("/pokemons", {
                params: {
                    name,
                    element_id
                }
            });
            return data ?? [];
        },
    });
}
