import { useState } from "react";

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [cartItems, setCartItems] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [total, setTotal] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      name: "Casual Shirt",
      price: "₹999",
      category: "Men",
      image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400",
    },
    {
      name: "Black T-Shirt",
      price: "₹699",
      category: "Men",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
    },
    {
      name: "Denim Jacket",
      price: "₹1499",
      category: "Women",
      image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400",
    },
  ];

  // ➕ ADD TO CART
  const addToCart = (product) => {
    setCartCount(cartCount + 1);
    setCartItems([...cartItems, product]);
    setTotal(total + Number(product.price.replace("₹", "")));
  };

  // ❌ REMOVE FROM CART
  const removeFromCart = (index) => {
    const item = cartItems[index];

    setCartItems(cartItems.filter((_, i) => i !== index));
    setCartCount(cartCount - 1);
    setTotal(total - Number(item.price.replace("₹", "")));
  };

  // 🔍 FILTER
  const filteredProducts = products
    .filter((item) => category === "All" || item.category === category)
    .filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );

  // 🎯 BUTTON STYLE
  const btnStyle = (btnCategory) => ({
    padding: "10px 18px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    backgroundColor: category === btnCategory ? "black" : "#ddd",
    color: category === btnCategory ? "white" : "black",
    margin: "0 8px",
  });

  return (
    <div>

      {/* NAVBAR */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "20px",
          backgroundColor: "black",
          color: "white",
        }}
      >
        <h2>Fashion Store 🛍️ | Cart: {cartCount}</h2>

        <button
          onClick={() => setCartOpen(true)}
          style={{
            background: "white",
            color: "black",
            padding: "6px 12px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
          }}
        >
          🛒 Cart
        </button>
      </nav>

      {/* HEADER */}
      <div
        style={{
          textAlign: "center",
          marginTop: "30px",
          padding: "40px",
          backgroundColor: "#f5f5f5",
        }}
      >
        <h1>Fashion Store 🛍️</h1>

        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
            marginTop: "10px",
          }}
        />

        {/* CATEGORY BUTTONS */}
        <div style={{ marginTop: "20px" }}>
          <button onClick={() => setCategory("All")} style={btnStyle("All")}>
            All
          </button>
          <button onClick={() => setCategory("Men")} style={btnStyle("Men")}>
            Men
          </button>
          <button onClick={() => setCategory("Women")} style={btnStyle("Women")}>
            Women
          </button>
        </div>
      </div>

      {/* PRODUCTS */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          flexWrap: "wrap",
          marginTop: "30px",
        }}
      >
        {filteredProducts.map((product, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              width: "200px",
              textAlign: "center",
              borderRadius: "10px",
            }}
          >
            <img
              src={product.image}
              width="150"
              style={{ cursor: "pointer" }}
              onClick={() => setSelectedProduct(product)}
            />

            <h3>{product.name}</h3>
            <p>{product.price}</p>

            <button
              onClick={() => addToCart(product)}
              style={{
                backgroundColor: "black",
                color: "white",
                padding: "8px",
                border: "none",
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* 🛒 CART SIDEBAR */}
      {cartOpen && (
        <div
          style={{
            position: "fixed",
            right: 0,
            top: 0,
            width: "300px",
            height: "100vh",
            backgroundColor: "white",
            boxShadow: "-2px 0 10px rgba(0,0,0,0.3)",
            padding: "20px",
            overflowY: "auto",
          }}
        >
          <button onClick={() => setCartOpen(false)}>❌ Close</button>

          <h3>🛒 Cart</h3>
          <h4>Total: ₹{total}</h4>

          {cartItems.map((item, index) => (
            <div key={index} style={{ marginBottom: "10px" }}>
              {item.name} - {item.price}

              <button
                onClick={() => removeFromCart(index)}
                style={{
                  marginLeft: "10px",
                  background: "red",
                  color: "white",
                  border: "none",
                  padding: "3px 6px",
                  cursor: "pointer",
                }}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      {/* 🔍 PRODUCT DETAILS POPUP */}
      {selectedProduct && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "center",
            }}
          >
            <h2>{selectedProduct.name}</h2>

            <img src={selectedProduct.image} width="200" />

            <h3>{selectedProduct.price}</h3>

            <button
              onClick={() => addToCart(selectedProduct)}
              style={{
                backgroundColor: "black",
                color: "white",
                padding: "8px 15px",
                border: "none",
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>

            <br /><br />

            <button
              onClick={() => setSelectedProduct(null)}
              style={{
                background: "red",
                color: "white",
                padding: "6px 12px",
                border: "none",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;