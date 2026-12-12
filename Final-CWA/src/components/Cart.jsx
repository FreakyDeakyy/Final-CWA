function Cart(props) {
  const cartItems = props.cartItems;
  const onDecreaseQuantity = props.onDecreaseQuantity;
  const onIncreaseQuantity = props.onIncreaseQuantity;
  const onRemoveFromCart = props.onRemoveFromCart;

  let subtotal = 0;

  for (let index = 0; index < cartItems.length; index = index + 1) {
    const currentItem = cartItems[index];
    subtotal = subtotal + currentItem.price * currentItem.quantity;
  }

  if (cartItems.length === 0) {
    return (
      <div className="cartPanel">
        <h2>Shopping Cart</h2>
        <p>Your cart is empty.</p>
        <p className="cartSubtotal">Subtotal: $0.00</p>
      </div>
    );
  }

  return (
    <div className="cartPanel">
      <h2>Shopping Cart</h2>
      <div className="cartItems">
        {cartItems.map((item) => {
          return (
            <div className="cartItem" key={item.id}>
              <img src={item.thumbnail} alt={item.title} />
              <div>
                <h3>{item.title}</h3>
                <p>Quantity: {item.quantity}</p>
                <p>${item.price}</p>
                <button
                  className="decreaseQuantity"
                  aria-label={`Decrease quantity of ${item.title}`}
                  onClick={() => {
                    onDecreaseQuantity(item.id);
                  }}
                >
                  -
                </button>
                <button
                  className="increaseQuantity"
                  aria-label={`Increase quantity of ${item.title}`}
                  onClick={() => {
                    onIncreaseQuantity(item.id);
                  }}
                >
                  +
                </button>
                <button
                  className="removeFromCart"
                  aria-label={`Remove ${item.title} from cart`}
                  onClick={() => {
                    onRemoveFromCart(item.id);
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <p className="cartSubtotal">Subtotal: ${subtotal.toFixed(2)}</p>
    </div>
  );
}

export default Cart;
