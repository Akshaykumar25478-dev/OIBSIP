import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/Orders.css";
import toast from "react-hot-toast";

function MyOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }

    try {
      const res = await API.get("/order/my-orders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOrders(res.data.orders || []);
    } catch (error) {
      console.log("ORDER ERROR:", error.response?.data);

      toast.error(
        error.response?.data?.message || "Failed to load orders"
      );
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    if (status === "Pending") return "status-pending";
    if (status === "Preparing") return "status-preparing";
    if (status === "Out for Delivery") return "status-delivery";
    if (status === "Delivered") return "status-delivered";

    return "status-pending";
  };

  const statusSteps = [
    "Pending",
    "Preparing",
    "Out for Delivery",
    "Delivered",
  ];

  const getCurrentStep = (status) => {
    return statusSteps.indexOf(status);
  };

  if (loading) {
    return (
      <main className="orders-container">
        <div className="orders-loading">
          <div className="loading-spinner"></div>
          <p>Loading your orders...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="orders-container">

      {/* HEADER */}
      <div className="orders-header">
        <div className="orders-icon">📦</div>

        <h1>My Orders</h1>

        <p>
          Track and manage all your PizzaHub orders
        </p>
      </div>

      {/* EMPTY */}
      {orders.length === 0 ? (
        <div className="empty-orders-card">

          <div className="empty-orders-icon">
            🍕
          </div>

          <h2>No Orders Yet</h2>

          <p>
            You haven't placed any orders yet.
            <br />
            Order your favourite pizza now!
          </p>

          <button
            className="browse-pizza-btn"
            onClick={() => navigate("/")}
          >
            🍕 Browse Pizzas
          </button>

        </div>
      ) : (

        <div className="orders-list">

          {orders.map((order) => {

            const currentStep = getCurrentStep(order.status);

            return (
              <div
                className="order-card"
                key={order._id}
              >

                {/* ORDER HEADER */}
                <div className="order-card-header">

                  <div>
                    <span className="order-label">
                      ORDER ID
                    </span>

                    <h3>
                      #{order._id.slice(-8).toUpperCase()}
                    </h3>
                  </div>

                  <span
                    className={`order-status ${getStatusClass(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>

                </div>

                <div className="order-divider"></div>

                {/* TRACKING */}
                <div className="order-tracking">

                  <h3>Order Tracking</h3>

                  <div className="tracking-steps">

                    {statusSteps.map((step, index) => {

                      const completed =
                        index <= currentStep;

                      return (
                        <div
                          className={`tracking-step ${
                            completed ? "completed" : ""
                          }`}
                          key={step}
                        >

                          <div className="tracking-circle">
                            {completed
                              ? "✓"
                              : index + 1}
                          </div>

                          <span>
                            {step}
                          </span>

                        </div>
                      );
                    })}

                  </div>

                </div>

                <div className="order-divider"></div>

                {/* PIZZAS */}
                <div className="order-items">

                  {order.pizzas?.map((item, index) => {

                    const pizza = item.pizza;

                    return (
                      <div
                        className="order-item"
                        key={index}
                      >

                        <img
                          src={
                            pizza?.image ||
                            "https://placehold.co/120x100?text=Pizza"
                          }
                          alt={
                            pizza?.name || "Pizza"
                          }
                          className="order-pizza-image"
                        />

                        <div className="order-item-info">

                          <h3>
                            {pizza?.name || "Pizza"}
                          </h3>

                          <p>
                            Quantity:{" "}
                            {item.quantity || 1}
                          </p>

                        </div>

                        <strong>
                          ₹
                          {pizza?.price
                            ? pizza.price *
                              (item.quantity || 1)
                            : "—"}
                        </strong>

                      </div>
                    );
                  })}

                </div>

                <div className="order-divider"></div>

                {/* FOOTER */}
                <div className="order-footer">

                  <div className="order-address">

                    <span>
                      📍 Delivery Address
                    </span>

                    <p>
                      {order.address}
                    </p>

                  </div>

                  <div className="order-total">

                    <span>
                      Total Amount
                    </span>

                    <strong>
                      ₹{order.totalAmount}
                    </strong>

                  </div>

                </div>

              </div>
            );
          })}

        </div>
      )}

    </main>
  );
}

export default MyOrders;