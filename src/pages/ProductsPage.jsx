import Card from "../components/Card";
import { useProducts } from "../context/ProductsProvider";
import { RotatingLines } from "react-loader-spinner";


const ProductsPage = () => {
  const products = useProducts();
  console.log(products)
  return (
    <div className="max-w-[1240px] mx-auto px-5">
      {!products.length && (
        <div className="flex justify-center items-center mt-10">
          <RotatingLines
            visible={true}
            height="96"
            width="96"
            color="#f54a00"
            strokeWidth="3"
            animationDuration="0.75"
            ariaLabel="rotating-lines-loading"
          />
        </div>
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