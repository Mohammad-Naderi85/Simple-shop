import { useProducts } from "../context/ProductsProvider";

const ProductsPage = () => {
  const products = useProducts();
  console.log(products)
  return <div>ProductsPage</div>;
};

export default ProductsPage;