import { useEffect, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import ItemCard from "./components/ItemCard";
import Cart from "./components/Cart";
import ProductDetails from "./components/ProductDetails";

function App() {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  function addToCart(item) {
    setCartItems((previousCartItems) => {
      let foundItem = false;
      let newCartItems = [];

      for (let index = 0; index < previousCartItems.length; index = index + 1) {
        const currentItem = previousCartItems[index];

        if (currentItem.id === item.id) {
          foundItem = true;
          const updatedItem = {
            ...currentItem,
            quantity: currentItem.quantity + 1,
          };
          newCartItems.push(updatedItem);
        } else {
          newCartItems.push(currentItem);
        }
      }

      if (foundItem === false) {
        const newItem = {
          id: item.id,
          title: item.title,
          price: item.price,
          thumbnail: item.thumbnail,
          category: item.category,
          rating: item.rating,
          description: item.description,
          quantity: 1,
        };
        newCartItems.push(newItem);
      }

      return newCartItems;
    });
  }

  function decreaseQuantity(itemId) {
    setCartItems(function (previousCartItems) {
      let newCartItems = [];

      for (let index = 0; index < previousCartItems.length; index = index + 1) {
        const currentItem = previousCartItems[index];

        if (currentItem.id === itemId) {
          const newQuantity = currentItem.quantity - 1;

          if (newQuantity > 0) {
            const updatedItem = {
              ...currentItem,
              quantity: newQuantity,
            };
            newCartItems.push(updatedItem);
          }
        } else {
          newCartItems.push(currentItem);
        }
      }

      return newCartItems;
    });
  }

  function increaseQuantity(itemId) {
    setCartItems((previousCartItems) => {
      let newCartItems = [];

      for (let index = 0; index < previousCartItems.length; index = index + 1) {
        const currentItem = previousCartItems[index];

        if (currentItem.id === itemId) {
          const updatedItem = {
            ...currentItem,
            quantity: currentItem.quantity + 1,
          };
          newCartItems.push(updatedItem);
        } else {
          newCartItems.push(currentItem);
        }
      }

      return newCartItems;
    });
  }

  function removeFromCart(itemId) {
    setCartItems(function (previousCartItems) {
      let newCartItems = [];

      for (let index = 0; index < previousCartItems.length; index = index + 1) {
        const currentItem = previousCartItems[index];

        if (currentItem.id !== itemId) {
          newCartItems.push(currentItem);
        }
      }

      return newCartItems;
    });
  }

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch("https://dummyjson.com/products?limit=20");

        if (!response.ok) {
          throw new Error("Unable to load products");
        }

        const data = await response.json();
        setItems(data.products);
      } catch (fetchError) {
        setError(fetchError.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchProducts();
  }, []);

  let count = 0;

  for (let index = 0; index < cartItems.length; index = index + 1) {
    count = count + cartItems[index].quantity;
  }

  let filteredItems = [];

  for (let index = 0; index < items.length; index = index + 1) {
    const currentItem = items[index];
    const title = currentItem.title.toLowerCase();
    const category = currentItem.category.toLowerCase();
    const searchText = searchTerm.toLowerCase();

    if (title.includes(searchText) || category.includes(searchText)) {
      filteredItems.push(currentItem);
    }
  }

  return (
    <div className="app">
      <Header
        count={count}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <Cart
        cartItems={cartItems}
        onDecreaseQuantity={decreaseQuantity}
        onIncreaseQuantity={increaseQuantity}
        onRemoveFromCart={removeFromCart}
      />

      <main>
        {isLoading && <p className="statusMessage">Loading products...</p>}
        {error && <p className="statusMessage errorMessage">{error}</p>}
        {!isLoading &&
          !error &&
          filteredItems.length === 0 &&
          items.length > 0 && <p>No products match your search.</p>}
        {filteredItems.map((item) => (
          <ItemCard
            key={item.id}
            item={item}
            onAddToCart={addToCart}
            onViewDetails={setSelectedItem}
          />
        ))}
      </main>
      {selectedItem && (
        <ProductDetails
          item={selectedItem}
          onAddToCart={addToCart}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </div>
  );
}
export default App;
