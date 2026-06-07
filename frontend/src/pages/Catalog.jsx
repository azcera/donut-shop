import { useEffect, useState } from 'react';
import DonutCard from '../components/DonutCard';
// 1. Импортируем хук корзины из вашего контекста
import { useCart } from '../context/CartContext';

// Убрали { addToCart } из аргументов функции, так как берем её ниже
export default function Catalog() {
  const [donuts, setDonuts] = useState([]);

  // 2. Достаем функцию addToCart напрямую из контекста
  const { addToCart } = useCart();

  useEffect(() => {
    fetch('http://localhost:5000/api/donuts')
      .then((res) => res.json())
      .then((data) => setDonuts(data))
      .catch((err) => console.error('Ошибка загрузки пончиков:', err));
  }, []);

  return (
    <div className="page-fade">
      <h2
        style={{
          margin: '20px 0',
          borderBottom: '2px solid var(--border)',
          paddingBottom: '10px',
        }}
      >
        Наш сладкий каталог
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
