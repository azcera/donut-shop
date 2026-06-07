import { useCart } from '../context/CartContext'; // Подключаем ваш контекст

export default function Cart() {
  // Достаем корзину и готовую функцию удаления из вашего контекста
  const { cart, removeFromCart } = useCart();

  // Считаем общую стоимость с учетом скидок (если они есть у товара)
  const totalPrice = cart.reduce((sum, item) => {
    const price = item.isDiscount ? item.discountPrice : item.price;
    return sum + price * item.quantity;
  }, 0);

  return (
    <div className="page-fade" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ margin: '20px 0' }}>Ваша Корзина</h2>
      {cart.length === 0 ? (
        <p style={{ textAlign: 'center', marginTop: '40px', opacity: 0.7 }}>
          В корзине пока пусто... Самое время добавить туда пару пончиков!
        </p>
      ) : (
        <div>
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: 'var(--bg-card)',
                padding: '15px',
                borderRadius: '15px',
                marginBottom: '15px',
                border: '1px solid var(--border)',
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: '70px',
                  height: '70px',
                  objectFit: 'cover',
                  borderRadius: '10px',
                }}
              />
              <div style={{ flex: 1, marginLeft: '20px' }}>
                <h4>{item.name}</h4>
                <p>
                  {item.quantity} шт. х{' '}
                  {item.isDiscount ? item.discountPrice : item.price} ₽
                </p>
              </div>
              <button
                className="btn btn-danger"
                onClick={() => removeFromCart(item.id)}
              >
                Удалить
              </button>
            </div>
          ))}
          <div
            style={{
              textAlign: 'right',
              marginTop: '30px',
              fontSize: '22px',
              fontWeight: 'bold',
            }}
          >
            Итого к оплате:{' '}
            <span style={{ color: 'var(--accent)' }}>{totalPrice} ₽</span>
          </div>
          <button
            className="btn"
            style={{ float: 'right', marginTop: '20px', padding: '12px 30px' }}
            onClick={() => alert('Спасибо за Ваш тестовый заказ!')}
          >
            Оформить заказ
          </button>
        </div>
      )}
    </div>
  );
}
