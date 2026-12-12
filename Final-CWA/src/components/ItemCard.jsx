function ItemCard({ item, onAddToCart, onViewDetails }) {
  function handleAddToCart() {
    onAddToCart(item);
  }

  return (
    <div className="itemCard">
      <img src={item.thumbnail} alt={item.title} />
      <h2>{item.title}</h2>
      <p>${item.price}</p>
      <p>{item.category}</p>
      <p>Star Rating: {item.rating}</p>
      <p className="itemDescription">
        <strong>Description:</strong> {item.description}
      </p>
      <div className="cardActions">
        <button onClick={() => onViewDetails(item)} className="viewDetails">
          View Details
        </button>
        <button onClick={handleAddToCart} className="addToCart">
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ItemCard;
