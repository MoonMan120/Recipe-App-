import React from "react";

function RecipeDetail({ recipe }) {
  if (!recipe) return <div>Select a recipe to see details.</div>;
  return (
    <div>
      <h2>{recipe.title}</h2>
      <h4>Ingredients:</h4>
      <ul>
        {recipe.ingredients.map((ing, idx) => (
          <li key={idx}>{ing}</li>
        ))}
      </ul>
      <h4>Instructions:</h4>
      <p>{recipe.instructions}</p>
    </div>
  );
}

export default RecipeDetail;
