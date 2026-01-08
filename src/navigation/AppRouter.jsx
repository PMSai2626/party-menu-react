import { BrowserRouter, Routes, Route } from "react-router-dom";
import MenuScreen from "../screens/MenuScreen";
import IngredientScreen from "../screens/IngredientScreen";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MenuScreen />} />
        <Route path="/ingredients/:id" element={<IngredientScreen />} />
      </Routes>
    </BrowserRouter>
  );
}
