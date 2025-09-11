import React from "react";

function RecipeList({ recipes, onSelect }) {
  return (
    <ul>
      {recipes.map((recipe) => (
        <li key={recipe.id} onClick={() => onSelect(recipe)}>
          {recipe.title}
        </li>
      ))}
    </ul>
  );
}

export default RecipeList;
