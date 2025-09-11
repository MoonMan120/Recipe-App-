import React, { useState } from "react";
import recipesData from "./data/recipes";
import RecipeList from "./components/recipeList";
import RecipeDetail from "./components/recipeDetail";
import AddRecipeForm from "./components/AddRecipe";
import "./App.css";

function App() {
  const [recipes, setRecipes] = useState(recipesData);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");

  const handleAdd = (recipe) => setRecipes([...recipes, recipe]);
  const filtered = recipes.filter((r) =>
    r.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="MP">
      <h1>The Recipe</h1>
      <input
        placeholder="Search recipes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <RecipeList recipes={filtered} onSelect={setSelected} />
      <RecipeDetail recipe={selected} />
      <AddRecipeForm onAdd={handleAdd} />
    </div>
  );
}

export default App;
