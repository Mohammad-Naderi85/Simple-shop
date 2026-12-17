import { createContext, useContext, useEffect, useReducer } from "react";
import toast from 'react-hot-toast';

import { sumProducts } from "../helpers/helper";

const CartContext = createContext();

const initialState = {
  selectedItems: [],
  itemsCounter: 0,
  total: 0,
  checkout: false,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_ITEM":
      if (!state.selectedItems.find((item) => item.id === action.payload.id)) {
        state.selectedItems.push({ ...action.payload, quantity: 1, });
        toast.success("Product Added Successfully");
        localStorage.setItem("products", JSON.stringify(state));
      };

      return { ...state, ...sumProducts(state.selectedItems), checkout: false, };
    case "REMOVE_ITEM":
      const newSelectedItems = state.selectedItems.filter((item) => item.id !== action.payload.id);
      const newState = { ...state, selectedItems: newSelectedItems, }
      localStorage.setItem("products", JSON.stringify(newState));
      toast.success("Product Removed From Cart");
      return { ...state, selectedItems: [...newSelectedItems], ...sumProducts(newSelectedItems) };
    case "INCREASE":
      const increaseIndex = state.selectedItems.findIndex((item) => item.id === action.payload.id);
      state.selectedItems[increaseIndex].quantity++;
      localStorage.setItem("products", JSON.stringify(state));
      return { ...state, ...sumProducts(state.selectedItems) };
    case "DECREASE":
      const decreaseIndex = state.selectedItems.findIndex((item) => item.id === action.payload.id);
      state.selectedItems[decreaseIndex].quantity--;
      localStorage.setItem("products", JSON.stringify(state));
      return { ...state, ...sumProducts(state.selectedItems) };
    case "CHECKOUT":
      toast.success("Your Order Has Been Confirmed Successfully");
      localStorage.clear();
      return { selectedItems: [], itemsCounter: 0, total: 0, checkout: true, };
    default:
      throw new Error("Invalid Action !!!");
  };
};

const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(
    reducer,
    initialState,
    (initialState) => {
      const savedProducts = JSON.parse(localStorage.getItem("products"));

      return savedProducts || initialState;
    },
  );

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(state));
  }, [state]);

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const { state, dispatch } = useContext(CartContext);
  return [state, dispatch];
};

export default CartProvider;