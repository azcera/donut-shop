import { useEffect, useState } from 'react';
import DonutCard from '../components/DonutCard';
// 1. Импортируем хук корзины из контекста
import { useCart } from '../context/CartContext';

// Убрали { addToCart } из круглых скобок пропсов
export default function Discounts() {
  const [donuts, setDonuts] = useState([]);

  // 2. Достаем функцию addToCart напрямую из контекста
  const { addToCart } = useCart();

  useEffect(() => {
    fetch('http://localhost:5000/api/donuts')
      .then((res) => res.json())
      .then((data) => setDonuts(data.filter((d) => d.isDiscount)))
      .catch((err) => console.error('Ошибка загрузки скидок:', err));
  }, []);

  return (
    <div className="page-fade">
      <h2
        style={{
          margin: '20px 0',
          borderBottom: '2px solid var(--border)',
          paddingBottom: '10px',
          color: '#FF7676',
        }}
      >
        🔥 Акции и Скидки
      </h2>
      <div className="grid">
        {donuts.map((donut) => (
          // Передаем полученную из контекста функцию в карточку пончика
          <DonutCard key={donut.id} donut={donut} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}
