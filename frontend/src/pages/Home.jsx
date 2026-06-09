import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

const Home = () => {
  const { addToCart } = useCart();
  const [hitDonut, setHitDonut] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const { theme } = useTheme();
  const API_DONUTS = `http://${process.env.REACT_APP_API_HOST}/api/donuts`;
  const API_REVIEWS = `http://${process.env.REACT_APP_API_HOST}/api/reviews`;
  const API_FEATURES = `http://${process.env.REACT_APP_API_HOST}/api/features`;

  useEffect(() => {
    setLoading(true);

    Promise.all([
      fetch(API_DONUTS).then((res) => res.json()),
      fetch(API_REVIEWS).then((res) => res.json()),
      fetch(API_FEATURES).then((res) => res.json()),
    ])
      .then(([donutsData, reviewsData, featuresData]) => {
        if (donutsData && donutsData.length > 0) {
          const discounted = donutsData.find(
            (item) => item.isDiscount === true,
          );
          setHitDonut(discounted || donutsData[0]);
        }
        console.log(reviewsData);
        setReviews(reviewsData);
        setFeatures(featuresData);
      })
      .catch((err) => {
        console.error('Ошибка загрузки данных главной страницы:', err);
      })
      .finally(() => {
        console.log(reviews);
        setLoading(false);
      });
  }, []);

  return (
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
              key={`${theme}-${idx}`}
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
      {hitDonut ? (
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
              {hitDonut.name}
            </h2>
            <p className="hero-desc">
              {hitDonut.description ||
                'Нежное тесто, тающая глазурь и невероятный вкус в каждом кусочке. Попробуйте прямо сейчас!'}
            </p>
            <div className="price-tag">
              {hitDonut.isDiscount ? (
                <>
                  <span className="current-price">
                    {hitDonut.discountPrice} ₽
                  </span>
                  <span className="old-price">{hitDonut.price} ₽</span>
                </>
              ) : (
                <span className="current-price">{hitDonut.price} ₽</span>
              )}
            </div>

            <button className="banner-btn" onClick={() => addToCart(hitDonut)}>
              Хочу попробовать!
            </button>
          </div>

          <motion.div
            className="banner-right"
            animate={{ rotate: 360 }}
            transition={{ duration: 150, repeat: Infinity, ease: 'linear' }}
            style={{ fontSize: '130px', userSelect: 'none' }}
          >
            {hitDonut.image && hitDonut.image.startsWith('http') ? (
              <img
                src={hitDonut.image}
                alt={hitDonut.name}
                style={{
                  width: '150px',
                  height: '150px',
                  objectFit: 'contain',
                  borderRadius: '100%',
                }}
              />
            ) : (
              hitDonut.image || '🍩'
            )}
          </motion.div>
        </motion.section>
      ) : null}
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
