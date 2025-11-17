import { useState } from "react";

import "./App.css";
import Users from "./components/Users.tsx";
import { ProductList } from "./components/ProductList.tsx";

function App() {
  const [products] = useState([
    { id: 1, name: "Хлеб", price: 30, category: "Выпечка" },
    { id: 2, name: "Молоко", price: 60, category: "Молочные" },
    { id: 3, name: "Яблоки", price: 120, category: "Фрукты" },
  ]);
  return (
    <>
      <Users />
      <hr />
      <ProductList items={products} />
    </>
  );
}

export default App;
