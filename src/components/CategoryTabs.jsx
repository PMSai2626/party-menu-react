export default function CategoryTabs({ tabs, active, onChange, selected }) {
  const countByMeal = (meal) =>
    selected.filter((d) => d.mealType === meal).length;

  return (
    <div className="tabs">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={active === tab ? "active" : ""}
          onClick={() => onChange(tab)}
        >
          {tab} ({countByMeal(tab)})
        </button>
      ))}
    </div>
  );
}
