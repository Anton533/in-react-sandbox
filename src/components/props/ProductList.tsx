import { Product } from "./Product.tsx";

type ProductItem = {
  id: number;
  name: string;
  price: number;
  category: string;
};

type ProductListProps = {
  items: ProductItem[];
};

export function ProductList({ items }: ProductListProps) {
  if (!items.length) return <p>No products</p>;

  return (
    <div className="products">
      {items.map((product) => (
        <Product
          key={product.id}
          name={product.name}
          price={product.price}
          category={product.category}
        />
      ))}
    </div>
  );
}
