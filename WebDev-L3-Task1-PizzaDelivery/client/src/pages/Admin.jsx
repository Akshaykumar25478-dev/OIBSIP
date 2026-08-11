import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import "../styles/Admin.css";
import toast from "react-hot-toast";

function Admin() {
  const [orders, setOrders] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await API.get("/order/all", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOrders(res.data.orders || []);
    } catch (error) {
      console.log(error.response?.data);
      toast.error(
        error.response?.data?.message || "Failed to load orders"
      );
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.put(
        `/order/update/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Order status updated ✅");

      fetchOrders();
    } catch (error) {
      console.log(error.response?.data);
      toast.error("Failed to update status");
    }
  };

  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const preparingOrders = orders.filter(
    (order) => order.status === "Preparing"
  ).length;

  const deliveryOrders = orders.filter(
    (order) => order.status === "Out for Delivery"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  const totalSales = orders.reduce(
    (total, order) => total + Number(order.totalAmount || 0),
    0
  );

  return (
    <>
      <Navbar />

      <main className="admin-container">

        {/* HEADER */}

        <div className="admin-header">
          <div>
            <span className="admin-badge">
              ADMIN PANEL
            </span>

            <h1>👨‍💼 Admin Dashboard</h1>

            <p>
              Manage orders and track your PizzaHub business
            </p>
          </div>
        </div>

        {/* STATS */}

        <div className="admin-stats">

          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div>
              <span>Total Orders</span>
              <strong>{totalOrders}</strong>
            </div>
          </div>

          <div className="stat-card pending-card">
            <div className="stat-icon">⏳</div>
            <div>
              <span>Pending</span>
              <strong>{pendingOrders}</strong>
            </div>
          </div>

          <div className="stat-card preparing-card">
            <div className="stat-icon">👨‍🍳</div>
            <div>
              <span>Preparing</span>
              <strong>{preparingOrders}</strong>
            </div>
          </div>

          <div className="stat-card delivery-card">
            <div className="stat-icon">🚚</div>
            <div>
              <span>Out for Delivery</span>
              <strong>{deliveryOrders}</strong>
            </div>
          </div>

          <div className="stat-card delivered-card">
            <div className="stat-icon">✅</div>
            <div>
              <span>Delivered</span>
              <strong>{deliveredOrders}</strong>
            </div>
          </div>

          <div className="stat-card sales-card">
            <div className="stat-icon">💰</div>
            <div>
              <span>Total Sales</span>
              <strong>₹{totalSales}</strong>
            </div>
          </div>

        </div>

        {/* ORDERS */}

        <div className="orders-heading">

          <div>
            <h2>Recent Orders</h2>
            <p>
              Manage customer orders and update delivery status
            </p>
          </div>

          <span className="orders-count">
            {totalOrders} Orders
          </span>

        </div>

        {orders.length === 0 ? (

          <div className="empty-admin">
            <div>📦</div>
            <h2>No Orders Found</h2>
            <p>
              New customer orders will appear here.
            </p>
          </div>

        ) : (

          <div className="admin-orders">

            {orders.map((order) => (

              <div
                className="admin-card"
                key={order._id}
              >

                {/* ORDER TOP */}

                <div className="admin-card-top">

                  <div>
                    <span className="admin-order-label">
                      ORDER ID
                    </span>

                    <h3>
                      #{order._id.slice(-8).toUpperCase()}
                    </h3>
                  </div>

                  <span
                    className={`admin-status status-${order.status
                      .toLowerCase()
                      .replaceAll(" ", "-")}`}
                  >
                    {order.status}
                  </span>

                </div>

                {/* CUSTOMER */}

                <div className="customer-info">

                  <div className="customer-avatar">
                    {order.user?.name
                      ?.charAt(0)
                      .toUpperCase() || "U"}
                  </div>

                  <div>
                    <h3>
                      {order.user?.name || "Unknown User"}
                    </h3>

                    <p>
                      {order.user?.email || "No email"}
                    </p>
                  </div>

                </div>

                {/* ORDER ITEMS */}

                <div className="admin-items">

                  {order.pizzas?.map((item, index) => {

                    const pizza = item.pizza;

                    return (
                      <div
                        className="admin-pizza"
                        key={index}
                      >

                        <img
                          src={
                            pizza?.image ||
                            "https://placehold.co/100x80?text=Pizza"
                          }
                          alt={
                            pizza?.name || "Pizza"
                          }
                        />

                        <div className="admin-pizza-info">

                          <h4>
                            {pizza?.name || "Pizza"}
                          </h4>

                          <p>
                            ₹{pizza?.price || 0} ×{" "}
                            {item.quantity}
                          </p>

                        </div>

                        <strong>
                          ₹
                          {(pizza?.price || 0) *
                            item.quantity}
                        </strong>

                      </div>
                    );
                  })}

                </div>

                {/* ADDRESS */}

                <div className="admin-address">
                  <span>📍 Delivery Address</span>
                  <p>{order.address}</p>
                </div>

                {/* BOTTOM */}

                <div className="admin-card-bottom">

                  <div className="admin-total">
                    <span>Total Amount</span>
                    <strong>
                      ₹{order.totalAmount}
                    </strong>
                  </div>

                  <div className="admin-status-control">

                    <label>
                      Update Status
                    </label>

                    <select
                      className="status-select"
                      value={order.status}
                      onChange={(e) =>
                        updateStatus(
                          order._id,
                          e.target.value
                        )
                      }
                    >
                      <option value="Pending">
                        Pending
                      </option>

                      <option value="Preparing">
                        Preparing
                      </option>

                      <option value="Out for Delivery">
                        Out for Delivery
                      </option>

                      <option value="Delivered">
                        Delivered
                      </option>
                    </select>

                  </div>

                </div>

              </div>

            ))}

          </div>
        )}

      </main>
    </>
  );
}

export default Admin;