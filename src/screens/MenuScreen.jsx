import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import DishCard from "../components/DishCard";
import FooterSummary from "../components/FooterSummary";

export default function MenuScreen() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState("Mains");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);

  // Fetch DummyJSON data
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const toggleDish = (dish) => {
    setSelected((prev) =>
      prev.some((d) => d.id === dish.id)
        ? prev.filter((d) => d.id !== dish.id)
        : [...prev, dish]
    );
  };

  // Simple category mapping for tabs
  const tabCategoryMap = {
    Starters: ["groceries"],
    Mains: ["smartphones", "laptops"],
    Desserts: ["fragrances"],
    Drinks: ["skincare"],
  };

  const filteredProducts = products.filter(
    (item) =>
      tabCategoryMap[activeTab]?.includes(item.category) &&
      item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        search={search}
        setSearch={setSearch}
      />

      <div className="container">
        <div className="content">
          {loading ? (
            <p style={{ color: "#999" }}>Loading dishes...</p>
          ) : (
            <div className="dish-list">
              {filteredProducts.map((item) => (
                <DishCard
                  key={item.id}
                  dish={{
                    id: item.id,
                    name: item.title,
                    description: item.description,
                    image: item.thumbnail,
                    category: { name: item.category },
                    price: item.price,
                  }}
                  selected={selected}
                  onToggle={toggleDish}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <FooterSummary selected={selected} />
    </>
  );
}
