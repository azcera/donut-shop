import { useEffect, useState } from 'react';
import DonutCard from '../components/DonutCard';
import { useCart } from '../context/CartContext';

export default function Catalog() {
  const [donuts, setDonuts] = useState([]);

  const { addToCart } = useCart();
  const API_DONUTS = `http://${process.env.REACT_APP_API_HOST}/api/donuts`;

  useEffect(() => {
    fetch(API_DONUTS)
      .then((res) => res.json())
      .then((data) => setDonuts(data))
      .catch((err) => console.error('Ошибка загрузки пончиков:', err));
  }, []);

  return (
    <div className="page-fade catalog">
      <h2>Наш сладкий каталог</h2>
      <div className="grid">
        {donuts.map((donut) => (
          <DonutCard key={donut.id} donut={donut} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}
