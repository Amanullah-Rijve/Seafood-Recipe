import React, { useEffect, useState } from 'react';
import { getrecipe, searchRecipe, getRecipeDetails } from '../Api';
import './App.css';
import Recipe from './Recipe';

function App() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    getrecipe().then((data) => {
      setRecipes(data.meals || []);
      setLoading(false);
    });
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim() === "") return;
    setLoading(true);
    searchRecipe(search).then((data) => {
      setRecipes(data.meals || []);
      setLoading(false);
    });
  };

  const handleViewRecipe = (id) => {
    getRecipeDetails(id).then((data) => {
      setSelectedRecipe(data.meals ? data.meals[0] : null);
    });
  };

  const closeModal = () => {
    setSelectedRecipe(null);
  };

  return (
    <div>
      {/* Search Bar */}
      <form onSubmit={handleSearch} className="search-bar">
        <input
          type="text"
          placeholder="Search recipe..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {/* Recipes List */}
      <div className="recipe-container">
        {loading ? (
          <p>Loading...</p>
        ) : recipes.length > 0 ? (
          recipes.map((e) => (
            <Recipe
              key={e.idMeal}
              idMeal={e.idMeal}
              strMealThumb={e.strMealThumb}
              strMeal={e.strMeal}
              category="Seafood"
              onViewRecipe={handleViewRecipe}
            />
          ))
        ) : (
          <p>No recipes found</p>
        )}
      </div>

      {/* Modal */}
      {selectedRecipe && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedRecipe.strMeal}</h2>
            <img src={selectedRecipe.strMealThumb} alt={selectedRecipe.strMeal} />
            <p><strong>Category:</strong> {selectedRecipe.strCategory}</p>
            <p><strong>Area:</strong> {selectedRecipe.strArea}</p>
            <p><strong>Instructions:</strong> {selectedRecipe.strInstructions}</p>
            {selectedRecipe.strYoutube && (
              <p>
                <a href={selectedRecipe.strYoutube} target="_blank" rel="noopener noreferrer">
                  Watch on YouTube
                </a>
              </p>
            )}
            <button onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
