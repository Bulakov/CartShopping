import {createContext, useState} from 'react';
  import { ArrayList } from './data.js';
export const cartContext = createContext();


export default function CartProvider ({children}) {
    const [count, setCount] = useState(0);
    const [cart, setCart] = useState(ArrayList);

    return(
        <cartContext.Provider value={{count, setCount,cart, setCart}}>
            {children}
        </cartContext.Provider>
    );            
}
