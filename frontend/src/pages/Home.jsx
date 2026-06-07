import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext'; // Импортируем корзину, чтобы кнопка работала
import { useTheme } from '../context/ThemeContext'; // Укажите ваш правильный путь к контексту

const Home = () => {
  const { addToCart } = useCart();
  const [hitDonut, setHitDonut] = useState(null);
  const [loading, setLoading] = useState(true);
  const { theme } = useTheme(); // Получаем текущую тему ('light' или 'dark')
  // Загружаем пончики из локальной БД при заходе на сайт
  useEffect(() => {
    fetch('http://localhost:5000/api/donuts') // Изменили products на donuts
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) {
          // Ищем пончик, у которого флаг скидки равен true
          const discounted = data.find((item) => item.isDiscount === true);
          // Если нашли — берем его, если нет — первый попавшийся
          setHitDonut(discounted || data[0]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Ошибка загрузки данных из БД:', err);
        setLoading(false);
      });
  }, []);

  // Статические данные для карточек преимуществ и отзывов
  const features = [
    {
      icon: '✨',
      title: 'Всегда свежие',
      desc: 'Выпекаем пончики каждые 3 часа вручную кондитерами.',
    },
    {
      icon: '🍓',
      title: 'Натуральные вкусы',
      desc: 'Используем настоящие лесные ягоды и бельгийский шоколад.',
    },
    {
      icon: '🚀',
      title: 'Быстрая доставка',
      desc: 'Привезем еще горячими в течение 45 минут в любую точку.',
    },
  ];

  const reviews = [
    {
      name: 'Анна К.',
      role: 'Постоянный гость',
      text: 'Пончики от "Золотого Колечка" — это что-то невероятное! Будто нежнейшее облако тает во рту.',
      avatar: '👩‍🦰',
    },
    {
      name: 'Михаил Т.',
      role: 'Любитель сладкого',
      text: 'Заказывал сет на день рождения в офис. Коллеги в полном восторге. Доставили точно в срок.',
      avatar: '👨‍💻',
    },
    {
      name: 'Елена В.',
      role: 'Мама двоих детей',
      text: 'Очень радует чистый натуральный состав. Детям беру шоколадные и банановые регулярно.',
      avatar: '👩‍🍼',
    },
  ];

  // Данные по умолчанию (заглушка на случай, если база данных пуста)
  const defaultDonut = {
    id: 'default-caramel',
    name: 'Пончик «Золотая Карамель»',
    description:
      'Наш флагманский шедевр этого сезона. Воздушное дрожжевое тесто, начинка из тягучей соленой карамели, муссовое покрытие и россыпь золотой крошки.',
    price: 149,
    oldPrice: 210,
    image: '🥯', // Используем эмодзи, если у вас нет картинок файлами
  };

  // Выбираем, какой товар отобразить (из БД или заглушку)
  const currentHit = hitDonut || defaultDonut;

  return (
    /* 1. Добавляем key={theme}, чтобы весь контейнер обновлял цвета CSS */
    <div className="home-container" key={theme}>
      <section className="hero-section">
        <motion.div
          className="hero-left"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="hero-badge">✨ Обновленная кондитерская</div>
          <h1 className="hero-title">
            Сладкие моменты с <br />
            <span className="hero-gradient">Золотым Колечком</span>
          </h1>
          <p className="hero-desc">
            Добро пожаловать в мир безупречной выпечки! Наши пончики — это
            сочетание секретного воздушного теста, яркой пастельной глазури и
            любви кондитера в каждом кружочке.
          </p>
          <div className="btn-group">
            <Link to="/catalog">
              <button className="btn-primary">В каталог 🍩</button>
            </Link>
            <Link to="/discounts">
              <button className="btn-secondary">Смотреть акции %</button>
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}
        >
          <div className="glow-bg" />
          <motion.div
            className="big-donut"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            🍩
          </motion.div>
        </motion.div>
      </section>

      <section>
        <div className="section-header">
          <h2 className="section-title">Почему именно мы</h2>
          <p className="section-sub">
            Создаем не просто десерты, а маленькие поводы для радости каждый
            день.
          </p>
        </div>
        <div className="features-grid">
          {features.map((item, idx) => (
            <motion.div
              key={`${theme}-${idx}`} /* 2. Обновляем key для карточек преимуществ */
              className="feature-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="feature-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Добавляем key={theme} для промо-баннера, у которого меняется фон */}
      <motion.section
        key={`banner-${theme}`}
        className="promo-banner"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="banner-left">
          <div className="promo-badge">
            {hitDonut ? '🔥 Хит из нашей печи' : '🔥 Хит сегодняшнего дня'}
          </div>
          <h2
            className="section-title"
            style={{ textAlign: 'left', margin: 0 }}
          >
            {currentHit.name}
          </h2>
          <p className="hero-desc">
            {currentHit.description ||
              'Нежное тесто, тающая глазурь и невероятный вкус в каждом кусочке. Попробуйте прямо сейчас!'}
          </p>
          <div className="price-tag">
            {currentHit.isDiscount ? (
              <>
                <span className="current-price">
                  {currentHit.discountPrice} ₽
                </span>
                <span className="old-price">{currentHit.price} ₽</span>
              </>
            ) : (
              <span className="current-price">{currentHit.price} ₽</span>
            )}
          </div>

          <button className="banner-btn" onClick={() => addToCart(currentHit)}>
            Хочу попробовать!
          </button>
        </div>

        <motion.div
          className="banner-right"
          animate={{ rotate: 360 }}
          transition={{ duration: 150, repeat: Infinity, ease: 'linear' }}
          style={{ fontSize: '130px', userSelect: 'none' }}
        >
          {currentHit.image && currentHit.image.startsWith('http') ? (
            <img
              src={currentHit.image}
              alt={currentHit.name}
              style={{ width: '150px', height: '150px', objectFit: 'contain', borderRadius: '100%' }}
            />
          ) : (
            currentHit.image || '🍩'
          )}
        </motion.div>
      </motion.section>

      <section>
        <div className="section-header">
          <h2 className="section-title">Отзывы наших сладкоежек</h2>
          <p className="section-sub">
            Делимся теплыми словами от тех, кто уже попробовал продукцию
            «Золотого Колечка».
          </p>
        </div>
        <div className="reviews-grid">
          {reviews.map((rev, idx) => (
            /* 4. Обновляем key для карточек отзывов */
            <div key={`${theme}-${idx}`} className="review-card">
              <p className="review-text">"{rev.text}"</p>
              <div className="review-user">
                <div className="avatar">{rev.avatar}</div>
                <div className="user-info">
                  <h4>{rev.name}</h4>
                  <span>{rev.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
