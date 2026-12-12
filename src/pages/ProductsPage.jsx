import Card from "../components/Card";
import Loading from "../components/Loading";
import { useProducts } from "../context/ProductsProvider";


const ProductsPage = () => {
  const products = useProducts();
  console.log(products)
  return (
    <div className="max-w-[1240px] mx-auto px-5">
      {!products.length && (
          <Loading
            size="96"
            color="#f54a00"
            strokeWidth="3"
          />
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
        {products.map((product) => (
          <Card key={product.id} data={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;