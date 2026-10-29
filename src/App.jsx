// import React, { useState, useEffect, useMemo } from "react";
// import { products } from "./productData";
// import "./App.css";

// function App() {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("All Fields");
//   const [cart, setCart] = useState([]);
//   const [showProducts, setShowProducts] = useState(false);

//   const [selectedProduct, setSelectedProduct] = useState(null);

//   const [addPercent, setAddPercent] = useState(0);
//   const [currency, setCurrency] = useState("INR");
//   const [exchangeRate, setExchangeRate] = useState(1);

//   const categories = useMemo(() => {
//     const cats = new Set(products.map((p) => p.category));
//     return ["All Fields", ...Array.from(cats)];
//   }, []);

//   useEffect(() => {
//     const fetchRate = async () => {
//       if (currency === "INR") {
//         setExchangeRate(1);
//         return;
//       }
//       try {
//         const response = await fetch("https://open.er-api.com/v6/latest/INR");
//         const data = await response.json();
//         if (data && data.rates && data.rates[currency]) {
//           setExchangeRate(data.rates[currency]);
//         } else {
//           throw new Error("Invalid data");
//         }
//       } catch (error) {
//         const fallbacks = {
//           INR: 1,
//           USD: 0.01201,
//           GBP: 0.00986,
//           AUD: 0.01884,
//           EUR: 0.01139,
//         };
//         setExchangeRate(fallbacks[currency]);
//       }
//     };
//     fetchRate();
//   }, [currency]);

//   const filteredProducts = useMemo(() => {
//     if (
//       !showProducts &&
//       searchTerm === "" &&
//       selectedCategory === "All Fields"
//     ) {
//       return [];
//     }

//     return products.filter((product) => {
//       const safeSearch = searchTerm.toLowerCase().replace(/\s+/g, "");
//       const safeName = product.name.toLowerCase().replace(/\s+/g, "");
//       const matchesSearch = safeSearch === "" || safeName.includes(safeSearch);
//       const matchesCategory =
//         selectedCategory === "All Fields" ||
//         product.category === selectedCategory;
//       return matchesSearch && matchesCategory;
//     });
//   }, [searchTerm, selectedCategory, showProducts]);

//   const addToCart = (product) => {
//     setCart((prevCart) => {
//       const existing = prevCart.find((item) => item.id === product.id);
//       if (existing) {
//         return prevCart.map((item) =>
//           item.id === product.id ? { ...item, qty: item.qty + 1 } : item
//         );
//       }
//       return [...prevCart, { ...product, qty: 1 }];
//     });
//   };

//   const updateQty = (id, delta) => {
//     setCart((prevCart) =>
//       prevCart.map((item) => {
//         if (item.id === id) {
//           return { ...item, qty: Math.max(1, item.qty + delta) };
//         }
//         return item;
//       })
//     );
//   };

//   const setQtyDirectly = (id, value) => {
//     const parsed = parseInt(value, 10);
//     if (isNaN(parsed)) return;
//     setCart((prevCart) =>
//       prevCart.map((item) => {
//         if (item.id === id) return { ...item, qty: Math.max(1, parsed) };
//         return item;
//       })
//     );
//   };

//   const removeFromCart = (id) => {
//     setCart((prevCart) => prevCart.filter((item) => item.id !== id));
//   };

//   const getItemPrice = (basePrice) => {
//     const withPercent = basePrice + basePrice * (addPercent / 100);
//     return withPercent * exchangeRate;
//   };

//   const cartTotal = cart.reduce((total, item) => {
//     const itemPrice = item.price + item.price * (addPercent / 100);
//     return total + itemPrice * item.qty * exchangeRate;
//   }, 0);

//   const formatPrice = (amount) => {
//     return new Intl.NumberFormat("en-IN", {
//       style: "currency",
//       currency: currency,
//       minimumFractionDigits: 2,
//       maximumFractionDigits: 2,
//     }).format(amount);
//   };

//   return (
//     <div className="app-container">
//       <header className="top-bar">
//         <div className="search-area">
//           <div className="input-group">
//             <label>Search In (Category)</label>
//             <select
//               value={selectedCategory}
//               onChange={(e) => {
//                 setSelectedCategory(e.target.value);
//                 if (!showProducts) setShowProducts(true);
//               }}
//             >
//               {categories.map((cat) => (
//                 <option key={cat} value={cat}>
//                   {cat}
//                 </option>
//               ))}
//             </select>
//           </div>
//           <div className="input-group flex-grow">
//             <label>Search Products</label>
//             <input
//               type="text"
//               placeholder="Type product name (e.g., ANAVAR)..."
//               value={searchTerm}
//               onChange={(e) => {
//                 setSearchTerm(e.target.value);
//                 if (!showProducts) setShowProducts(true);
//               }}
//             />
//           </div>
//         </div>
//       </header>

//       <div className="main-layout">
//         {/* PRODUCTS SECTION */}
//         <div className="products-section">
//           {!showProducts &&
//           searchTerm === "" &&
//           selectedCategory === "All Fields" ? (
//             <div className="welcome-screen">
//               <h2>Welcome to Pharma Search</h2>
//               <p>
//                 Start typing in the search bar, select a category, or load the
//                 full database.
//               </p>
//               <button
//                 className="show-all-btn"
//                 onClick={() => setShowProducts(true)}
//               >
//                 Show All Products ({products.length})
//               </button>
//             </div>
//           ) : filteredProducts.length === 0 ? (
//             <div className="empty-state">
//               <h2>No products found</h2>
//             </div>
//           ) : (
//             <div className="product-grid">
//               {filteredProducts.map((product) => (
//                 <div key={product.id} className="product-card">
//                   <span className="category-badge">{product.category}</span>
//                   <h3>{product.name}</h3>
//                   <p className="composition">{product.composition}</p>

//                   <div className="card-footer">
//                     <span className="price">
//                       {formatPrice(product.price * exchangeRate)}
//                     </span>
//                     <div className="card-actions">
//                       <button
//                         className="details-btn"
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           setSelectedProduct(product);
//                         }}
//                       >
//                         View Details
//                       </button>
//                       <button
//                         className="add-btn"
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           addToCart(product);
//                         }}
//                       >
//                         + Add
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* CART SECTION */}
//         <aside className="cart-section">
//           <div className="cart-header">
//             <h2>🛒 Your Cart</h2>
//             <span className="cart-count">{cart.length} items</span>
//           </div>

//           <div className="currency-selector">
//             <label>Currency</label>
//             <select
//               value={currency}
//               onChange={(e) => setCurrency(e.target.value)}
//             >
//               <option value="INR">INR - Indian Rupee</option>
//               <option value="USD">USD - US Dollar</option>
//               <option value="GBP">GBP - British Pound</option>
//               <option value="AUD">AUD - Australian Dollar</option>
//               <option value="EUR">EUR - Euro</option>
//             </select>
//             <p className="rate-info">
//               1 INR = {exchangeRate.toFixed(6)} {currency}
//             </p>
//           </div>

//           <div className="cart-items">
//             {cart.length === 0 ? (
//               <p className="empty-cart">Your cart is empty</p>
//             ) : (
//               cart.map((item) => (
//                 <div key={item.id} className="cart-item">
//                   <div className="cart-item-info">
//                     <h4>{item.name}</h4>
//                     <p>{formatPrice(getItemPrice(item.price))} / unit</p>
//                   </div>
//                   <div className="cart-item-actions">
//                     <div className="qty-controls">
//                       <button onClick={() => updateQty(item.id, -1)}>-</button>
//                       <input
//                         type="number"
//                         value={item.qty}
//                         onChange={(e) =>
//                           setQtyDirectly(item.id, e.target.value)
//                         }
//                         className="qty-input"
//                       />
//                       <button onClick={() => updateQty(item.id, 1)}>+</button>
//                     </div>
//                     <button
//                       className="remove-btn"
//                       onClick={() => removeFromCart(item.id)}
//                     >
//                       ×
//                     </button>
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>

//           <div className="cart-footer">
//             <div className="percent-adder">
//               <label>Add Percentage (%)</label>
//               <input
//                 type="number"
//                 value={addPercent}
//                 onChange={(e) => setAddPercent(Number(e.target.value))}
//               />
//               <div className="percent-buttons">
//                 {[5, 10, 15, 20, 25, 50].map((pct) => (
//                   <button key={pct} onClick={() => setAddPercent(pct)}>
//                     {pct}%
//                   </button>
//                 ))}
//               </div>
//             </div>
//             <div className="total-box">
//               <p>Final Total</p>
//               <h2>{formatPrice(cartTotal)}</h2>
//               <span className="real-time-tag">Real-time {currency} rate</span>
//             </div>
//           </div>
//         </aside>
//       </div>

//       {/* MODAL */}
//       {selectedProduct && (
//         <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
//           <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//             <button
//               className="close-modal"
//               onClick={() => setSelectedProduct(null)}
//             >
//               ×
//             </button>
//             <h2>{selectedProduct.name}</h2>
//             <div className="modal-body">
//               <p>
//                 <strong>Category:</strong> {selectedProduct.category}
//               </p>
//               <p>
//                 <strong>Composition:</strong> {selectedProduct.composition}
//               </p>
//               <p>
//                 <strong>Base Price (INR):</strong> ₹
//                 {selectedProduct.price.toFixed(2)}
//               </p>
//               <hr />
//               <p>
//                 <strong>Live Price:</strong>{" "}
//                 {formatPrice(selectedProduct.price * exchangeRate)}
//               </p>
//             </div>
//             <button
//               className="modal-add-btn"
//               onClick={() => {
//                 addToCart(selectedProduct);
//                 setSelectedProduct(null);
//               }}
//             >
//               Add to Cart
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;
import React, { useState, useEffect, useMemo } from "react";
import { products } from "./productData";
import "./App.css";

// Helper function to normalize text for search
// Removes spaces, hyphens, underscores, slashes, dots, and converts to lowercase
const normalizeText = (text) => {
  return String(text)
    .toLowerCase()
    .replace(/[\s\-_\/\.\(\)\*]+/g, "");
};

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Fields");
  const [cart, setCart] = useState([]);
  const [showProducts, setShowProducts] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);

  const [addPercent, setAddPercent] = useState(0);
  const [currency, setCurrency] = useState("INR");
  const [exchangeRate, setExchangeRate] = useState(1);

  const categories = useMemo(() => {
    const cats = new Set(products.map((p) => p.category));
    return ["All Fields", ...Array.from(cats)];
  }, []);

  useEffect(() => {
    const fetchRate = async () => {
      if (currency === "INR") {
        setExchangeRate(1);
        return;
      }
      try {
        const response = await fetch("https://open.er-api.com/v6/latest/INR");
        const data = await response.json();
        if (data && data.rates && data.rates[currency]) {
          setExchangeRate(data.rates[currency]);
        } else {
          throw new Error("Invalid data");
        }
      } catch (error) {
        const fallbacks = {
          INR: 1,
          USD: 0.01201,
          GBP: 0.00986,
          AUD: 0.01884,
          EUR: 0.01139,
        };
        setExchangeRate(fallbacks[currency]);
      }
    };
    fetchRate();
  }, [currency]);

  const filteredProducts = useMemo(() => {
    if (
      !showProducts &&
      searchTerm === "" &&
      selectedCategory === "All Fields"
    ) {
      return [];
    }

    return products.filter((product) => {
      // Normalize search term and product name for flexible matching
      const normalizedSearch = normalizeText(searchTerm);
      const normalizedName = normalizeText(product.name);

      // Match if:
      // 1. Search is empty (show all)
      // 2. Normalized product name includes normalized search term
      // 3. Normalized product name starts with normalized search term (prefix boost)
      const matchesSearch =
        normalizedSearch === "" || normalizedName.includes(normalizedSearch);

      const matchesCategory =
        selectedCategory === "All Fields" ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory, showProducts]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id === id) {
          return { ...item, qty: Math.max(1, item.qty + delta) };
        }
        return item;
      })
    );
  };

  const setQtyDirectly = (id, value) => {
    const parsed = parseInt(value, 10);
    if (isNaN(parsed)) return;
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id === id) return { ...item, qty: Math.max(1, parsed) };
        return item;
      })
    );
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const getItemPrice = (basePrice) => {
    const withPercent = basePrice + basePrice * (addPercent / 100);
    return withPercent * exchangeRate;
  };

  const cartTotal = cart.reduce((total, item) => {
    const itemPrice = item.price + item.price * (addPercent / 100);
    return total + itemPrice * item.qty * exchangeRate;
  }, 0);

  const formatPrice = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div className="app-container">
      <header className="top-bar">
        <div className="search-area">
          <div className="input-group">
            <label>Search In (Category)</label>
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                if (!showProducts) setShowProducts(true);
              }}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div className="input-group flex-grow">
            <label>Search Products</label>
            <input
              type="text"
              placeholder="Type product name (e.g., ANAVAR)..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                if (!showProducts) setShowProducts(true);
              }}
            />
          </div>
        </div>
      </header>

      <div className="main-layout">
        {/* PRODUCTS SECTION */}
        <div className="products-section">
          {!showProducts &&
          searchTerm === "" &&
          selectedCategory === "All Fields" ? (
            <div className="welcome-screen">
              <h2>Welcome to Pharma Search</h2>
              <p>
                Start typing in the search bar, select a category, or load the
                full database.
              </p>
              <button
                className="show-all-btn"
                onClick={() => setShowProducts(true)}
              >
                Show All Products ({products.length})
              </button>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="empty-state">
              <h2>No products found</h2>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <div key={product.id} className="product-card">
                  <span className="category-badge">{product.category}</span>
                  <h3>{product.name}</h3>
                  <p className="composition">{product.composition}</p>

                  <div className="card-footer">
                    <span className="price">
                      {formatPrice(product.price * exchangeRate)}
                    </span>
                    <div className="card-actions">
                      <button
                        className="details-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProduct(product);
                        }}
                      >
                        View Details
                      </button>
                      <button
                        className="add-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(product);
                        }}
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* CART SECTION */}
        <aside className="cart-section">
          <div className="cart-header">
            <h2>🛒 Your Cart</h2>
            <span className="cart-count">{cart.length} items</span>
          </div>

          <div className="currency-selector">
            <label>Currency</label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              <option value="INR">INR - Indian Rupee</option>
              <option value="USD">USD - US Dollar</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="AUD">AUD - Australian Dollar</option>
              <option value="EUR">EUR - Euro</option>
            </select>
            <p className="rate-info">
              1 INR = {exchangeRate.toFixed(6)} {currency}
            </p>
          </div>

          <div className="cart-items">
            {cart.length === 0 ? (
              <p className="empty-cart">Your cart is empty</p>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <p>{formatPrice(getItemPrice(item.price))} / unit</p>
                  </div>
                  <div className="cart-item-actions">
                    <div className="qty-controls">
                      <button onClick={() => updateQty(item.id, -1)}>-</button>
                      <input
                        type="number"
                        value={item.qty}
                        onChange={(e) =>
                          setQtyDirectly(item.id, e.target.value)
                        }
                        className="qty-input"
                      />
                      <button onClick={() => updateQty(item.id, 1)}>+</button>
                    </div>
                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="cart-footer">
            <div className="percent-adder">
              <label>Add Percentage (%)</label>
              <input
                type="number"
                value={addPercent}
                onChange={(e) => setAddPercent(Number(e.target.value))}
              />
              <div className="percent-buttons">
                {[5, 10, 15, 20, 25, 50].map((pct) => (
                  <button key={pct} onClick={() => setAddPercent(pct)}>
                    {pct}%
                  </button>
                ))}
              </div>
            </div>
            <div className="total-box">
              <p>Final Total</p>
              <h2>{formatPrice(cartTotal)}</h2>
              <span className="real-time-tag">Real-time {currency} rate</span>
            </div>
          </div>
        </aside>
      </div>

      {/* MODAL */}
      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-modal"
              onClick={() => setSelectedProduct(null)}
            >
              ×
            </button>
            <h2>{selectedProduct.name}</h2>
            <div className="modal-body">
              <p>
                <strong>Category:</strong> {selectedProduct.category}
              </p>
              <p>
                <strong>Composition:</strong> {selectedProduct.composition}
              </p>
              <p>
                <strong>Base Price (INR):</strong> ₹
                {selectedProduct.price.toFixed(2)}
              </p>
              <hr />
              <p>
                <strong>Live Price:</strong>{" "}
                {formatPrice(selectedProduct.price * exchangeRate)}
              </p>
            </div>
            <button
              className="modal-add-btn"
              onClick={() => {
                addToCart(selectedProduct);
                setSelectedProduct(null);
              }}
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
