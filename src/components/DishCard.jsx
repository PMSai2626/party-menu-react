import { useState } from "react";

export default function DishCard({ dish, selected, onToggle }) {
  const [expanded, setExpanded] = useState(false);
  const isAdded = selected.some((d) => d.id === dish.id);

  return (
    <div className={`dish-card ${isAdded ? "selected" : ""}`}>
      {dish.image && (
        <img
          className="dish-image"
          src={dish.image}
          alt={dish.name}
        />
      )}

      <div className="dish-header">
        <h3>{dish.name}</h3>
        <span className="price">${dish.price}</span>
      </div>

      <div className="meta">{dish.category?.name}</div>

      <p className="description">
        {expanded
          ? dish.description
          : dish.description.slice(0, 90) + "..."}
      </p>

      <div className="actions">
        <button className="read-more" onClick={() => setExpanded(!expanded)}>
          {expanded ? "Read Less" : "Read More"}
        </button>

        {isAdded ? (
          <button className="remove-btn" onClick={() => onToggle(dish)}>
            Remove
          </button>
        ) : (
          <button className="add-btn" onClick={() => onToggle(dish)}>
            Add +
          </button>
        )}
      </div>
    </div>
  );
}
