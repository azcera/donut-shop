import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Auth({ setUser }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/login', {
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
    <div
      className="page-fade"
      style={{
        maxWidth: '400px',
        margin: '80px auto',
        padding: '30px',
        backgroundColor: 'var(--bg-card)',
        borderRadius: '20px',
        border: '1px solid var(--border)',
      }}
    >
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Авторизация</h2>
      {error && (
        <p style={{ color: 'red', textAlign: 'center', marginBottom: '10px' }}>
          {error}
        </p>
      )}
      <form
        onSubmit={handleLogin}
        style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}
      >
        <input
          type="text"
          placeholder="Имя пользователя"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            padding: '10px',
            borderRadius: '10px',
            border: '1px solid var(--border)',
          }}
          required
        />
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            padding: '10px',
            borderRadius: '10px',
            border: '1px solid var(--border)',
          }}
          required
        />
        <button type="submit" className="btn">
          Войти
        </button>
      </form>
    </div>
  );
}
