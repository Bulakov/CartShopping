import {useCart} from './useCart.jsx';

export default function Cart() {
    const {count, setCount, cart, setCart} = useCart();

    

    return (
    <>
    {count ==0?(
            <ViewEmpty/>):
        (
             <ViewFull
                count = {count}
                cart = {cart}
                setCount = {setCount}
                setCart = {setCart}
            />
        )    
        }
    </>

)
}

function ViewEmpty() {
    return (
        <div>
            <h3>Cart is empty</h3>
        </div>
    )
}

function ViewFull({count, cart, setCount, setCart}) {
    let sum = 0;
    const handleClear = () => {
      setCount(0);
      setCart(cart.map(item => ({ ...item, count: 0 })));

    };
    return (
        <ul>
            {cart.map( (item, index) => (
                
                item.count > 0 

                && 
                    <li key={index}> {item.name} x {item.count} --- {item.price*item.count}€ </li>   
                
        ))}
           <div>
          <p> Total: {cart.reduce((sum,item) => {return sum+item.price*item.count},0)}€ </p>
        <p>
          <button onClick={() => handleClear()}> Clear </button>
        </p>
        </div>  
        </ul>
    )
}
