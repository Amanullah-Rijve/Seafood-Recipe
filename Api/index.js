export const getrecipe = async () => {
    const url = "https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood";
    const response = await fetch(url);
    return await response.json();
};

export const searchRecipe = async (query) => {
    const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;
    const response = await fetch(url);
    return await response.json();
};

export const getRecipeDetails = async (id) => {
    const url = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`;
    const response = await fetch(url);
    return await response.json();
};
