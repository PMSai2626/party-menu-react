import { useParams } from "react-router-dom";
import dishes from "../data/dishes";

const MOCK_INGREDIENTS = [
  { name: "Paneer", qty: "200g" },
  { name: "Onion", qty: "100g" },
  { name: "Capsicum", qty: "80g" },
  { name: "Spices", qty: "20g" },
];

export default function IngredientScreen() {
  const { id } = useParams();
  const dish = dishes.find((d) => d.id === Number(id));

  if (!dish) return <p>Dish not found</p>;

  return (
    <div className="container">
      <h2>{dish.name}</h2>
      <p>{dish.description}</p>

      <h4>Ingredients</h4>
      <ul>
        {MOCK_INGREDIENTS.map((ing, i) => (
          <li key={i}>
            {ing.name} - {ing.qty}
          </li>
        ))}
      </ul>
    </div>
  );
}
