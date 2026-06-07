import React, { useState, useEffect } from 'react';

export default function Admin({ user }) {
  const [donuts, setDonuts] = useState([]);
  const [form, setForm] = useState({
    id: null,
    name: '',
    price: '',
    discountPrice: '',
    image: '',
    description: '',
    isDiscount: false,
  });

  useEffect(() => {
    loadDonuts();
  }, []);

  const loadDonuts = () => {
    fetch('http://localhost:5000/api/donuts')
      .then((res) => res.json())
      .then((data) => setDonuts(data));
  };

  if (!user || !user.isAdmin) {
    return (
      <h2
        className="page-fade"
        style={{ textAlign: 'center', marginTop: '50px', color: 'red' }}
      >
        Доступ запрещен. Вы должны быть администратором.
      </h2>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = form.id
      ? `http://localhost:5000/api/donuts/${form.id}`
      : 'http://localhost:5000/api/donuts';
    const method = form.id ? 'PUT' : 'POST';

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        price: Number(form.price),
        discountPrice: form.isDiscount
          ? Number(form.discountPrice)
          : Number(form.price),
      }),
    });

    setForm({
      id: null,
      name: '',
      price: '',
      discountPrice: '',
      image: '',
      description: '',
      isDiscount: false,
    });
    loadDonuts();
  };

  const handleEdit = (donut) => setForm(donut);

  const handleDelete = async (id) => {
    if (window.confirm('Удалить этот пончик?')) {
      await fetch(`http://localhost:5000/api/donuts/${id}`, {
        method: 'DELETE',
      });
      loadDonuts();
    }
  };

  return (
    <div className="page-fade" style={{ paddingBottom: '60px' }}>
      <h2 style={{ margin: '20px 0' }}>Панель администратора</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: 'var(--bg-card)',
          padding: '20px',
          borderRadius: '15px',
          border: '1px solid var(--border)',
          display: 'grid',
          gap: '15px',
          marginBottom: '40px',
        }}
      >
        <h3>{form.id ? 'Редактировать товар' : 'Добавить новый пончик'}</h3>
        <input
          type="text"
          placeholder="Название пончика"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          style={{
            padding: '10px',
            borderRadius: '8px',
            border: '1px solid var(--border)',
          }}
          required
        />
        <input
          type="number"
          placeholder="Обычная цена (руб)"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          style={{
            padding: '10px',
            borderRadius: '8px',
            border: '1px solid var(--border)',
          }}
          required
        />
        <input
          type="text"
          placeholder="Ссылка на изображение URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          style={{
            padding: '10px',
            borderRadius: '8px',
            border: '1px solid var(--border)',
          }}
          required
        />
        <textarea
          placeholder="Описание вкуса"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          style={{
            padding: '10px',
            borderRadius: '8px',
            border: '1px solid var(--border)',
          }}
          required
        />

        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            cursor: 'pointer',
          }}
        >
          <input
            type="checkbox"
            checked={form.isDiscount}
            onChange={(e) => setForm({ ...form, isDiscount: e.target.checked })}
          />
          Сделать скидку для товара
        </label>

        {form.isDiscount && (
          <input
            type="number"
            placeholder="Цена со скидкой (руб)"
            value={form.discountPrice}
            onChange={(e) =>
              setForm({ ...form, discountPrice: e.target.value })
            }
            style={{
              padding: '10px',
              borderRadius: '8px',
              border: '1px solid var(--border)',
            }}
            required
          />
        )}

        <button type="submit" className="btn">
          {form.id ? 'Сохранить изменения' : 'Создать товар'}
        </button>
      </form>

      <h3>Список пончиков в базе данных:</h3>
      <div style={{ marginTop: '20px' }}>
        {donuts.map((d) => (
          <div
            key={d.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px',
              backgroundColor: 'var(--bg-card)',
              marginBottom: '10px',
              borderRadius: '10px',
              border: '1px solid var(--border)',
            }}
          >
            <span>
              {d.name} — <b>{d.isDiscount ? d.discountPrice : d.price} ₽</b>{' '}
              {d.isDiscount && '(Акция)'}
            </span>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                className="btn"
                style={{ padding: '5px 15px' }}
                onClick={() => handleEdit(d)}
              >
                Редактировать
              </button>
              <button
                className="btn btn-danger"
                style={{ padding: '5px 15px' }}
                onClick={() => handleDelete(d.id)}
              >
                Удалить
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
