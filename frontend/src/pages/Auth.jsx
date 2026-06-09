import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Auth({ setUser }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const API_LOGIN = `http://${process.env.REACT_APP_API_HOST}/api/login`;
    const res = await fetch(API_LOGIN, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();

    if (data.success) {
      localStorage.setItem('user', JSON.stringify(data));
      setUser(data);
      if (data.isAdmin) navigate('/admin');
      else navigate('/catalog');
    } else {
      setError(data.message);
    }
  };

  return (
    <div className="page-fade auth-container">
      <h2>Авторизация</h2>
      {error && <p>{error}</p>}
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Имя пользователя"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="btn">
          Войти
        </button>
      </form>
    </div>
  );
}
