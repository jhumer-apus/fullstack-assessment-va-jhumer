class PokemonsController < ApplicationController
    def index
        pokemons = Pokemon.includes(:element, :abilities).all

        if params[:name].present?
            pokemons = pokemons.where("LOWER(pokemons.name) LIKE ?", "%#{params[:name].downcase}%")
        end

        if params[:element_id].present?
            pokemons = pokemons.where(element_id: params[:element_id])
        end

        render json: pokemons.as_json(
            include: {
                element: { only: [:id, :name, :color] },
                abilities: { only: [:id, :name, :description, :power] }
            },
            only: [:id, :name, :image_url, :hp]
        )
    end

    def show
        pokemon = Pokemon.includes(:element, :abilities).find(params[:id])

        render json: pokemon.as_json(
            include: {
                element: { only: [:id, :name, :color] },
                abilities: { only: [:id, :name, :description, :power] }
            },
            only: [:id, :name, :image_url, :hp]
        )
    end

    def create
        pokemon = Pokemon.create(pokemon_params)
        render json: pokemon
    end

    def update
        pokemon = Pokemon.find(params[:id])
        pokemon.update(pokemon_params)
        render json: pokemon
    end

    def destroy
        Pokemon.find(params[:id]).destroy
        head :no_content
    end

    private

    def pokemon_params
        params.require(:pokemon).permit(:name, :image_url, :hp, :element_id)
    end
end
