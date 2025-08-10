import React from 'react';

function Recipe({ idMeal, strMealThumb, strMeal, category, onViewRecipe }) {
  return (
    <div className="recipe-card">
    <div className="card-img-container">
        {strMealThumb && <img src={strMealThumb} alt={strMeal} />}
        <span className="badge">{category}</span>
    </div>

    <div className="card-content">
        <h2>{strMeal}</h2>
        <button className="view-btn" onClick={() => onViewRecipe(idMeal)}>
        See Recipe
        </button>
    </div>
    </div>
  );
}

export default Recipe;
