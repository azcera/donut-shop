import { useEffect, useState } from 'react';
import DonutCard from '../components/DonutCard';
import { useCart } from '../context/CartContext';

export default function Discounts() {
  const [donuts, setDonuts] = useState([]);

  const { addToCart } = useCart();
  const API_DONUTS = `http://${process.env.REACT_APP_API_HOST}/api/donuts`;

  useEffect(() => {
    fetch(API_DONUTS)
      .then((res) => res.json())
      .then((data) => setDonuts(data.filter((d) => d.isDiscount)))
      .catch((err) => console.error('Ошибка загрузки скидок:', err));
  }, []);

  return (
    <div className="page-fade discounts">
      <h2>🔥 Акции и Скидки</h2>
      <div className="grid">
        {donuts.map((donut) => (
          <DonutCard key={donut.id} donut={donut} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}
