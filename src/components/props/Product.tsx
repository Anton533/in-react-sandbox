import { useState } from "react";

export function Product(props) {
  const [inCart, setInCart] = useState(false);

  return (
    <div className="product">
      <ul className="product-list">
        <li>Name: {props.name}</li>
        <li>Price: {props.price} $</li>
        <li>Category: {props.category}</li>
      </ul>
      <button
        type="button"
        onClick={() => {
          if (!inCart) {
            alert("Товар добавлен в корзину");
            setInCart(true);
          }
          if (inCart) {
            alert("Товар удален из корзины");
            setInCart(false);
          }
        }}
        style={{
          backgroundColor: inCart ? "yellow" : "",
        }}>
        {inCart ? "товар в корзине" : "добавить в корзину"}
      </button>
    </div>
  );
}
