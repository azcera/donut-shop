import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-col">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '24px' }}>🍩</span>
              <h3 className="footer-brand">Золотое Колечко</h3>
            </div>
            <p style={{ fontSize: '14px', lineHeight: '1.6', margin: 0 }}>
              Волшебные пастельные пончики ручной работы. Дарим сладость,
              нежность и уют в каждый дом.
            </p>
          </div>

          <div className="footer-col">
            <h4>Навигация</h4>
            <ul className="footer-list">
              <li>
                <Link to="/" className="footer-link">
                  Главная страница
                </Link>
              </li>
              <li>
                <Link to="/catalog" className="footer-link">
                  Каталог пончиков
                </Link>
              </li>
              <li>
                <Link to="/discounts" className="footer-link">
                  Скидки и акции
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Контакты</h4>
            <ul className="footer-list">
              <li style={{ fontSize: '14px' }}>📍 ул. Пончиковая, д. 42</li>
              <li style={{ fontSize: '14px' }}>📞 +7 (999) 123-45-67</li>
              <li style={{ fontSize: '14px' }}>✉️ info@zolotoe-kolechko.ru</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Мы открыты</h4>
            <div className="hours-box">
              <p style={{ margin: '0 0 6px 0' }}>
                ⏰ Будни: <b>08:00 — 21:00</b>
              </p>
              <p style={{ margin: 0 }}>
                🎉 Выходные: <b>09:00 — 22:00</b>
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Золотое Колечко. Все права защищены.
          </p>
          <p>Сделано с любовью 💛 для вашего проекта</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
