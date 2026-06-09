export default function DonutCard({ donut, addToCart }) {
  return (
    <div className="donut-card donut-card-hover">
      <img src={donut.image} alt={donut.name} />
      <h3>{donut.name}</h3>
      <p>{donut.description}</p>

      <div className="donut-card-price">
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
