import { useCart } from './useCart.jsx';
import Cart from './Cart.jsx';

export default function B(){
const {count, setCount, cart, setCart} = useCart();
    
    const handleClickPlus = (index) => {
      setCount(count + 1);
      setCart(cart.map((item, itemIndex) =>
        itemIndex === index ? {...item, count: item.count + 1} : item
      ));
    };
    return(
      <>
        <ul>
          {cart.map((item, index) => (
          <li key={index}> {item.name} - {item.price}€ 
            <button onClick={() => handleClickPlus(index)}>Add</button>
          </li>))}
        </ul>
        <br></br>
        <Cart />
     </>
    );
}