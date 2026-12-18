import { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [favorites, setFavorites] = useState([]); // مصفوفة ids
  const [myRecipes, setMyRecipes] = useState([]);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const addRecipe = (recipe) => {
    setMyRecipes((prev) => [...prev, { ...recipe, id: Date.now().toString() }]);
  };

  const updateRecipe = (recipe) => {
    setMyRecipes((prev) => prev.map((r) => (r.id === recipe.id ? recipe : r)));
  };

  const deleteRecipe = (id) => {
    setMyRecipes((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <AppContext.Provider
      value={{ favorites, toggleFavorite, myRecipes, addRecipe, updateRecipe, deleteRecipe }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);