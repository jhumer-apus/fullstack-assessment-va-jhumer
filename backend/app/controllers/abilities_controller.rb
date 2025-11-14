class AbilitiesController < ApplicationController
    def index
        render json: Ability.all
    end

    def show
        render json: Ability.find(params[:id])
    end

    def create
        ability = Ability.create(ability_params)
        render json: ability
    end

    def update
        ability = Ability.find(params[:id])
        ability.update(ability_params)
        render json: ability
    end

    def destroy
        Ability.find(params[:id]).destroy
        head :no_content
    end

    private

    def ability_params
        params.require(:ability).permit(:name, :description, :power, :pokemon_id)
    end
end
