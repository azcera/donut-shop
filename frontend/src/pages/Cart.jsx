import { useCart } from '../context/CartContext'; // Подключаем ваш контекст

export default function Cart() {
  const { cart, removeFromCart } = useCart();

  const totalPrice = cart.reduce((sum, item) => {
    const price = item.isDiscount ? item.discountPrice : item.price;
    return sum + price * item.quantity;
  }, 0);

  return (
    <div className="page-fade cart">
      <h2>Ваша Корзина</h2>
      {cart.length === 0 ? (
        <p className="cart-is-empty">
          В корзине пока пусто... Самое время добавить туда пару пончиков!
        </p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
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
          <div className="cart-total">
            Итого к оплате: <span>{totalPrice} ₽</span>
          </div>
          <button
            className="btn"
            onClick={() => alert('Спасибо за Ваш тестовый заказ!')}
          >
            Оформить заказ
          </button>
        </div>
      )}
    </div>
  );
}
