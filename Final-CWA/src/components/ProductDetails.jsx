function ProductDetails({ item, onClose, onAddToCart }) {
  if (!item) return null;

  function handleAddToCart() {
    onAddToCart(item);
    onClose();
  }

  return (
    <div className="detailsBackdrop" onClick={onClose}>
      <div
        className="productDetails"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="detailsClose" onClick={onClose}>
          ×
        </button>
        <img src={item.thumbnail} alt={item.title} />
        <div className="detailsContent">
          <p className="detailsCategory">{item.category}</p>
          <h2>{item.title}</h2>
          <p>{item.description}</p>
          <p>
            <strong>Price:</strong> ${item.price}
          </p>
          <p>
            <strong>Rating:</strong> {item.rating} / 5
          </p>
          <button onClick={handleAddToCart} className="addToCart">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
