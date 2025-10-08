import { ChefHat } from "lucide-react";
import { useEffect, useState } from "react";
import RecipeCard, { type Meal } from "./components/RecipeCard";
const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

const App = () => {
  const [meals, setMeals] = useState<Meal[]>([]);

  const getMeals = () => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setMeals(data.meals);
      });
  };

  useEffect(() => {
    getMeals();
  }, []);

  return (
    <div className="bg-[#fffbee]">
      <div className="sticky shadow top-0 z-10 p-6 bg-white">
        <div className="flex gap-3 max-w-6xl mx-auto">
          <div className="bg-gradient-to-r from-orange-400 to-orange-600 p-3 rounded-xl shadow-lg">
            <ChefHat size={28} color="white" />
          </div>
          <div className="grid">
            <h1 className="text-2xl font-semibold">RecipeHub</h1>
            <p className="text-sm">
              Discover delicious recipes from around the world
            </p>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {meals.map((meal) => (
            <RecipeCard
              idMeal={meal.idMeal}
              strMeal={meal.strMeal}
              strCategory={meal.strCategory}
              strArea={meal.strArea}
              strMealThumb={meal.strMealThumb}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
