import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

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
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        🍩 Золотое Колечко
      </Link>

      <div className="menu">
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
          <Link to="/admin" className="admin-btn">
            Админка
          </Link>
        )}

        {user ? (
          <button onClick={handleLogout} className="btn btn-danger">
            Выйти
          </button>
        ) : (
          <Link to="/auth" className="btn">
            Войти
          </Link>
        )}

        <button
          onClick={toggleTheme}
          className='toggle-theme'
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
    </nav>
  );
}
