import {useContext} from "react";
import {cartContext} from "./CartProvider.jsx";

export const useCart = () => useContext(cartContext);

