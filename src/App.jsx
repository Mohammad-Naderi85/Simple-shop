import { Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from 'react-hot-toast';


import ProductsPage from "./pages/ProductsPage";
import DetailsProductPage from "./pages/DetailsProductPage";
import CartPage from "./pages/CartPage";
import NotFoundPage from "./pages/NotFoundPage";
import ProductsProvider from "./context/ProductsProvider";
import CartProvider from "./context/CartProvider";
import Layout from "./layout/Layout";

const App = () => {
  return (
    <CartProvider>
      <ProductsProvider>
        <Layout>
          <Routes>
            <Route index element={<Navigate to="/products" />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:id" element={<DetailsProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/*" element={<NotFoundPage />} />
          </Routes>
          <Toaster />
        </Layout>
      </ProductsProvider>
    </CartProvider>
  );
};

export default App;