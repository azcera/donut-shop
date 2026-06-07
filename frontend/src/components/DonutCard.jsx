import React from 'react';

export default function DonutCard({ donut, addToCart }) {
  return (
    <div
      style={{
        backgroundColor: 'var(--bg-card)',
        borderRadius: '15px',
        padding: '15px',
        border: '1px solid var(--border)',
        textAlign: 'center',
        transition: 'var(--transition)',
        boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
      }}
      className="donut-card-hover"
    >
      <img
        src={donut.image}
        alt={donut.name}
        style={{
          width: '100%',
          height: '180px',
          objectFit: 'cover',
          borderRadius: '10px',
        }}
      />
      <h3 style={{ margin: '15px 0 10px 0', fontSize: '18px' }}>
        {donut.name}
      </h3>
      <p style={{ fontSize: '13px', minHeight: '40px', opacity: 0.8 }}>
        {donut.description}
      </p>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px',
          margin: '15px 0',
        }}
      >
        {donut.isDiscount ? (
          <>
            <span style={{ textDecoration: 'line-through', opacity: 0.5 }}>
              {donut.price} ₽
            </span>
            <span
              style={{ fontWeight: 'bold', color: '#FF7676', fontSize: '18px' }}
            >
              {donut.discountPrice} ₽
            </span>
          </>
        ) : (
          <span style={{ fontWeight: 'bold', fontSize: '18px' }}>
            {donut.price} ₽
          </span>
        )}
      </div>
      <button
        className="btn"
        style={{ width: '100%' }}
        onClick={() => addToCart(donut)}
      >
        В корзину
      </button>
    </div>
  );
}
