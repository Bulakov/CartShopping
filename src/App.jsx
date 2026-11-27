import Header from './H.jsx';
import Body from './B.jsx';
import CartProvider from './CartProvider.jsx';

export default function Gallery() {

  return (
    <CartProvider>
      <Header />
      <Body />
    </CartProvider>
  );
}
