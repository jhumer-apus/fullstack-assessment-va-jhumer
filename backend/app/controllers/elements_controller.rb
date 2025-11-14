class ElementsController < ApplicationController
    def index
        render json: Element.all
    end

    def show
        render json: Element.find(params[:id])
    end

    def create
        element = Element.create(element_params)
        render json: element
    end

    def update
        element = Element.find(params[:id])
        element.update(element_params)
        render json: element
    end

    def destroy
        Element.find(params[:id]).destroy
        head :no_content
    end

    private

    def element_params
        params.require(:element).permit(:name, :color)
    end
end
