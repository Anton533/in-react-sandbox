import { Product } from "./Product.tsx";

export function ProductList(props) {
  if (!props.items.length) return <p>No products</p>;

  return (
    <div className="products">
      {props.items.map((product) => {
        return (
          <Product
            key={product.id}
            name={product.name}
            price={product.price}
            category={product.category}
          />
        );
      })}
    </div>
  );
}
