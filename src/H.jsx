import { useCart } from './useCart.jsx';

export default function H() {
  const { count } = useCart();
  return (
    <div style={{ display: "flex", justifyContent: "space-between" }}>
      <h1> My shop</h1>
      <span>♣ {count}</span>
    </div>
  );
}