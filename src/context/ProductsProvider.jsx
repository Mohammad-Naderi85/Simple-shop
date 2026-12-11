import { createContext, useEffect, useState } from "react";
import api from "../services/config";

export const ProductsContext = createContext();

const ProductsProvider = ({ children }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setProducts(await api.get("/products"))
      } catch (err) {
        console.log(err.message);
      };
    };
    fetchProducts();
  }, []);

  return (
    <ProductsContext.Provider value={{ products }}>{children}</ProductsContext.Provider>
  );
};

export default ProductsProvider;