import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/config";
import toast from "react-hot-toast";

const ProductsContext = createContext();

const ProductsProvider = ({ children }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setProducts(await api.get("/products"));
      } catch (err) {
        toast.error(err.message);
      };
    };
    fetchProducts();
  }, []);

  return (
    <ProductsContext.Provider value={ products }>{children}</ProductsContext.Provider>
  );
};

export const useProducts = () => useContext(ProductsContext);

export const useDetailsProduct = (id) => {
  const products = useContext(ProductsContext);
  const result = products.find((product) => product.id === id);
  return result;
};

export default ProductsProvider;