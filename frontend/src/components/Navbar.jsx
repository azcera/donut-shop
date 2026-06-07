import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { cart } = useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  // Выносим общий стиль для ссылок меню, чтобы не дублировать код
  const menuLinkStyle = {
    color: 'var(--text-main)', // Заставляем текст ссылки менять цвет в зависимости от темы
    transition: 'var(--transition)', // Добавляем плавность, чтобы цвет не прыгал коряво
  };

  return (
    <nav
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 40px',
        backgroundColor: 'var(--bg-card)',
        borderBottom: '2px solid var(--border)',
        transition: 'var(--transition)',
      }}
    >
      <Link
        to="/"
        style={{
          fontSize: '24px',
          fontWeight: 'bold',
          color: 'var(--accent)',
          transition: 'var(--transition)', // Плавная смена цвета логотипа
        }}
      >
        🍩 Золотое Колечко
      </Link>

      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        {/* Добавили стиль menuLinkStyle для каждой стандартной ссылки */}
        <Link to="/catalog" style={menuLinkStyle}>
          Каталог
        </Link>
        <Link to="/discounts" style={menuLinkStyle}>
          Скидки
        </Link>
        <Link to="/cart" style={menuLinkStyle}>
          Корзина ({totalItems})
        </Link>

        {user?.isAdmin && (
          <Link
            to="/admin"
            style={{
              color: 'var(--accent)',
              fontWeight: 'bold',
              transition: 'var(--transition)',
            }}
          >
            Админка
          </Link>
        )}

        {user ? (
          <button
            onClick={handleLogout}
            className="btn btn-danger"
            style={{ padding: '5px 15px', transition: 'var(--transition)' }}
          >
            Выйти
          </button>
        ) : (
          <Link
            to="/auth"
            className="btn"
            style={{ padding: '5px 15px', transition: 'var(--transition)' }}
          >
            Войти
          </Link>
        )}

        <button
          onClick={toggleTheme}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '20px',
            cursor: 'pointer',
            transition: 'transform 0.2s ease', // Лёгкая пастельная анимация при клике
          }}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
    </nav>
  );
}
