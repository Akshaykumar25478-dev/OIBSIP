import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import API from "../services/api";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";

function Cart() {
  const navigate = useNavigate();

  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useContext(CartContext);

  const [showAddressModal, setShowAddressModal] = useState(false);
  const [address, setAddress] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Open address modal
  const handlePlaceOrder = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }

    setShowAddressModal(true);
  };

  // Actually place order
  const confirmOrder = async () => {
    const token = localStorage.getItem("token");

    if (!address.trim()) {
      toast.error("Please enter your delivery address");
      return;
    }

    setPlacingOrder(true);

    try {
      const pizzas = cartItems.map((item) => ({
        pizza: item._id,
        quantity: item.quantity,
      }));

      const res = await API.post(
        "/order/place",
        {
          pizzas,
          totalAmount: totalPrice,
          address: address.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(
        res.data.message || "Order placed successfully 🍕"
      );

      setShowAddressModal(false);
      setAddress("");

      setTimeout(() => {
        navigate("/my-orders");
      }, 1000);
    } catch (error) {
      console.log(error.response?.data);

      toast.error(
        error.response?.data?.message || "Order Failed"
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  return (
    <>
      <Navbar />

      <main
        style={{
          minHeight: "calc(100vh - 70px)",
          background:
            "linear-gradient(135deg, #fff8f2, #fff1e8)",
          padding: "50px 20px",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
          }}
        >
          {/* HEADER */}
          <div
            style={{
              textAlign: "center",
              marginBottom: "40px",
            }}
          >
            <div
              style={{
                fontSize: "48px",
                marginBottom: "10px",
              }}
            >
              🛒
            </div>

            <h1
              style={{
                margin: 0,
                fontSize: "38px",
                color: "#222",
              }}
            >
              Your Cart
            </h1>

            <p
              style={{
                color: "#777",
                marginTop: "8px",
              }}
            >
              Review your pizzas before placing the order
            </p>
          </div>

          {/* EMPTY CART */}
          {cartItems.length === 0 ? (
            <div
              style={{
                maxWidth: "550px",
                margin: "0 auto",
                background: "white",
                padding: "50px 30px",
                borderRadius: "20px",
                textAlign: "center",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              }}
            >
              <div
                style={{
                  fontSize: "70px",
                  marginBottom: "15px",
                }}
              >
                🍕
              </div>

              <h2>Your cart is empty</h2>

              <p style={{ color: "#777" }}>
                Looks like you haven't added any pizza yet.
              </p>

              <button
                onClick={() => navigate("/")}
                style={{
                  marginTop: "20px",
                  padding: "13px 28px",
                  border: "none",
                  borderRadius: "10px",
                  background:
                    "linear-gradient(90deg, #ff4d4d, #ff9800)",
                  color: "white",
                  fontWeight: "600",
                  fontSize: "15px",
                  cursor: "pointer",
                }}
              >
                🍕 Explore Pizzas
              </button>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "minmax(0, 1fr) 330px",
                gap: "30px",
                alignItems: "start",
              }}
            >
              {/* CART ITEMS */}
              <div>
                {cartItems.map((pizza) => (
                  <div
                    key={pizza._id}
                    style={{
                      background: "white",
                      borderRadius: "18px",
                      padding: "20px",
                      marginBottom: "18px",
                      display: "flex",
                      gap: "20px",
                      alignItems: "center",
                      boxShadow:
                        "0 8px 25px rgba(0,0,0,0.07)",
                    }}
                  >
                    {/* IMAGE */}
                    <img
                      src={
                        pizza.image ||
                        "https://placehold.co/180x140?text=Pizza"
                      }
                      alt={pizza.name}
                      style={{
                        width: "150px",
                        height: "120px",
                        objectFit: "cover",
                        borderRadius: "14px",
                        flexShrink: 0,
                      }}
                    />

                    {/* DETAILS */}
                    <div
                      style={{
                        flex: 1,
                        minWidth: 0,
                      }}
                    >
                      <h2
                        style={{
                          margin: "0 0 6px",
                          color: "#222",
                          fontSize: "21px",
                        }}
                      >
                        {pizza.name}
                      </h2>

                      <p
                        style={{
                          margin: "0 0 10px",
                          color: "#777",
                          fontSize: "14px",
                        }}
                      >
                        {pizza.description}
                      </p>

                      <strong
                        style={{
                          color: "#e4572e",
                          fontSize: "20px",
                        }}
                      >
                        ₹{pizza.price}
                      </strong>

                      {/* QUANTITY */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          marginTop: "14px",
                        }}
                      >
                        <button
                          onClick={() =>
                            decreaseQuantity(pizza._id)
                          }
                          style={quantityButton}
                        >
                          −
                        </button>

                        <strong>{pizza.quantity}</strong>

                        <button
                          onClick={() =>
                            increaseQuantity(pizza._id)
                          }
                          style={quantityButton}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* REMOVE */}
                    <button
                      onClick={() => {
                        removeFromCart(pizza._id);
                        toast.success(
                          "Pizza removed from cart"
                        );
                      }}
                      style={{
                        border: "none",
                        background: "#fff0f0",
                        color: "#e53935",
                        padding: "9px 12px",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontWeight: "600",
                        alignSelf: "flex-start",
                      }}
                    >
                      🗑️
                    </button>
                  </div>
                ))}
              </div>

              {/* ORDER SUMMARY */}
              <div
                style={{
                  background: "white",
                  borderRadius: "18px",
                  padding: "25px",
                  boxShadow:
                    "0 8px 25px rgba(0,0,0,0.08)",
                  position: "sticky",
                  top: "20px",
                }}
              >
                <h2
                  style={{
                    marginTop: 0,
                    color: "#222",
                  }}
                >
                  Order Summary
                </h2>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    margin: "20px 0",
                    color: "#666",
                  }}
                >
                  <span>Items</span>

                  <span>
                    {cartItems.reduce(
                      (sum, item) =>
                        sum + item.quantity,
                      0
                    )}
                  </span>
                </div>

                <div
                  style={{
                    borderTop: "1px solid #eee",
                    paddingTop: "18px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <strong>Total</strong>

                  <strong
                    style={{
                      fontSize: "25px",
                      color: "#e4572e",
                    }}
                  >
                    ₹{totalPrice}
                  </strong>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  style={{
                    width: "100%",
                    marginTop: "25px",
                    padding: "14px",
                    border: "none",
                    borderRadius: "10px",
                    background:
                      "linear-gradient(90deg, #ff4d4d, #ff9800)",
                    color: "white",
                    fontSize: "16px",
                    fontWeight: "700",
                    cursor: "pointer",
                  }}
                >
                  🍕 Place Order
                </button>

                <button
                  onClick={() => navigate("/")}
                  style={{
                    width: "100%",
                    marginTop: "10px",
                    padding: "12px",
                    border: "1px solid #ddd",
                    borderRadius: "10px",
                    background: "white",
                    color: "#555",
                    cursor: "pointer",
                  }}
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* ================= ADDRESS MODAL ================= */}
      {showAddressModal && (
        <div
          onClick={() => {
            if (!placingOrder) {
              setShowAddressModal(false);
            }
          }}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.55)",
            backdropFilter: "blur(5px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            padding: "20px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "500px",
              background: "white",
              borderRadius: "22px",
              padding: "32px",
              boxShadow:
                "0 25px 70px rgba(0,0,0,0.25)",
              animation: "addressModalIn 0.2s ease",
            }}
          >
            {/* MODAL HEADER */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                marginBottom: "8px",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "14px",
                  background:
                    "linear-gradient(135deg, #ff4d4d, #ff9800)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "25px",
                }}
              >
                📍
              </div>

              <div>
                <h2
                  style={{
                    margin: 0,
                    color: "#222",
                    fontSize: "24px",
                  }}
                >
                  Delivery Address
                </h2>

                <p
                  style={{
                    margin: "4px 0 0",
                    color: "#888",
                    fontSize: "13px",
                  }}
                >
                  Where should we deliver your pizza?
                </p>
              </div>
            </div>

            {/* ADDRESS INPUT */}
            <label
              style={{
                display: "block",
                marginTop: "25px",
                marginBottom: "8px",
                color: "#333",
                fontSize: "14px",
                fontWeight: "700",
              }}
            >
              Full Delivery Address
            </label>

            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House No., Street, Area, City, State, PIN Code"
              autoFocus
              rows={5}
              style={{
                width: "100%",
                boxSizing: "border-box",
                resize: "vertical",
                border: "1.5px solid #ddd",
                borderRadius: "13px",
                padding: "14px",
                fontSize: "15px",
                fontFamily: "inherit",
                outline: "none",
                color: "#333",
                background: "#fff",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#ff6b35";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#ddd";
              }}
            />

            <p
              style={{
                fontSize: "12px",
                color: "#999",
                marginTop: "8px",
              }}
            >
              Example: House No. 21, Civil Lines, Bareilly,
              Uttar Pradesh - 243001
            </p>

            {/* BUTTONS */}
            <div
              style={{
                display: "flex",
                gap: "12px",
                marginTop: "25px",
              }}
            >
              <button
                onClick={() => {
                  setShowAddressModal(false);
                  setAddress("");
                }}
                disabled={placingOrder}
                style={{
                  flex: 1,
                  padding: "13px",
                  borderRadius: "11px",
                  border: "1px solid #ddd",
                  background: "#fff",
                  color: "#555",
                  fontWeight: "600",
                  fontSize: "14px",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>

              <button
                onClick={confirmOrder}
                disabled={placingOrder}
                style={{
                  flex: 1.5,
                  padding: "13px",
                  border: "none",
                  borderRadius: "11px",
                  background:
                    "linear-gradient(90deg, #ff4d4d, #ff9800)",
                  color: "white",
                  fontWeight: "700",
                  fontSize: "14px",
                  cursor: placingOrder
                    ? "not-allowed"
                    : "pointer",
                  opacity: placingOrder ? 0.7 : 1,
                }}
              >
                {placingOrder
                  ? "Placing Order..."
                  : "🍕 Confirm Order"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL ANIMATION */}
      <style>
        {`
          @keyframes addressModalIn {
            from {
              opacity: 0;
              transform: translateY(15px) scale(0.97);
            }

            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          @media (max-width: 750px) {
            .cart-responsive {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </>
  );
}

const quantityButton = {
  width: "32px",
  height: "32px",
  border: "none",
  borderRadius: "8px",
  background: "#ffe8df",
  color: "#e4572e",
  fontSize: "20px",
  fontWeight: "700",
  cursor: "pointer",
};

export default Cart;