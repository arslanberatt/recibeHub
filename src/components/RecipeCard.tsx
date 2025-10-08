import { Timer, Users } from "lucide-react";

export type Meal = {
  idMeal: string;
  strMeal: string;
  strCategory: string;
  strArea: string;
  strMealThumb: string;
};

const RecipeCard = ({
  idMeal,
  strMealThumb,
  strCategory,
  strMeal,
  strArea,
}: Meal) => {
  return (
    <div className="rounded-xl bg-white shadow-xl" key={idMeal}>
      <div className="relative">
        <img src={strMealThumb} alt="Yemek resmi" className="rounded-t-xl" />
        <div className="absolute top-0 right-0 text-xs font-semibold rounded-full px-3 py-1 m-3 bg-slate-50">
          {strCategory}
        </div>
      </div>
      <div className="p-4 grid gap-3">
        <div className="text-base font-semibold">{strMeal}</div>
        <div className="flex justify-between items-center text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <Timer width={16} color="grey" />
            <span>30 min</span>
          </div>
          <div className="flex items-center gap-1">
            <Users width={16} color="grey" />
            <span>{strArea}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
