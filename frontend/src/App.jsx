import { useState } from 'react'; // <-- Важно: добавили useState сюда
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import { CartProvider } from './context/CartContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import Admin from './pages/Admin';
import Auth from './pages/Auth';
import Cart from './pages/Cart';
import Catalog from './pages/Catalog';
import Discounts from './pages/Discounts';
import Home from './pages/Home';

function AppContent() {
  const { theme } = useTheme();

  // Создаем состояние пользователя. Безопасно проверяем localStorage
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (e) {
      console.error('Ошибка чтения пользователя из localStorage', e);
      return null;
    }
  });

  const appStyles = {
    wrapper: {
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      backgroundColor: 'var(--bg-main)',
      color: 'var(--text-main)',
      fontFamily: 'sans-serif',
      transition: 'var(--transition)',
    },
    mainContent: {
      flex: '1 0 auto',
      maxWidth: '1200px',
      width: '100%',
      margin: '0 auto',
      padding: '100px 20px 40px 20px',
      boxSizing: 'border-box',
    },
  };

  return (
    <Router>
      <div style={appStyles.wrapper}>
        {/* Передаем user и setUser, чтобы Navbar знал, вошел ли пользователь */}
        <Navbar user={user} setUser={setUser} />

        <main style={appStyles.mainContent}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/discounts" element={<Discounts />} />
            <Route path="/cart" element={<Cart />} />
            {/* Передаем setUser в компонент авторизации */}
            <Route path="/auth" element={<Auth setUser={setUser} />} />
            <Route path="/admin" element={<Admin user={user} />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;
