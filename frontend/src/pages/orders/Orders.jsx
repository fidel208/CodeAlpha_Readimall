import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Orders.css";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../api/client";

function Orders() {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setLoading(false);
      return;
    }

    let active = true;
    async function load() {
      try {
        const data = await apiRequest("/api/orders");
        if (active) setOrders(data.orders || []);
      } catch {
        if (active) setOrders([]);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [user, authLoading]);

  return (
    <>
      <Header />
      <main className="orders-page container">
        <div className="orders-header">
          <h1>Order History</h1>
          <p>View your confirmed novel orders and delivery status.</p>
        </div>

        {!user && !authLoading ? (
          <div className="empty-state">
            <span className="material-symbols-outlined">lock</span>
            <h3>Sign in to view your orders</h3>
            <p>Access your Readimall account to track past and current purchases.</p>
            <Link to="/account?redirect=/orders" className="btn-primary">
              <span className="material-symbols-outlined">login</span>
              <span>Sign In</span>
            </Link>
          </div>
        ) : loading ? (
          <div className="orders-loading">Loading your orders...</div>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <span className="material-symbols-outlined">receipt_long</span>
            <h3>No orders yet</h3>
            <p>Once you place an order, it will appear here.</p>
            <Link to="/shop" className="btn-primary">
              <span className="material-symbols-outlined">storefront</span>
              <span>Start shopping</span>
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <article key={order.id} className="order-card">
                <div className="order-card-top">
                  <div>
                    <span className="order-number">{order.orderNumber}</span>
                    <span className="order-date">
                      {new Date(order.createdAt).toLocaleDateString(undefined, {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                  <div className="order-status-group">
                    <span className="order-status">{order.status}</span>
                    <strong className="order-total">
                      ${order.totalAmount.toFixed(2)}
                    </strong>
                  </div>
                </div>

                <div className="order-items-grid">
                  {order.items.map((item) => (
                    <div key={item.id} className="order-item-row">
                      <img src={item.coverImage} alt={item.title} />
                      <div>
                        <h4>{item.title}</h4>
                        <p>{item.author}</p>
                        <span>
                          Qty {item.quantity} x ${item.price.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-card-footer">
                  <span>
                    <span className="material-symbols-outlined">local_shipping</span>
                    Ship to: {order.shippingName}, {order.shippingAddress},{" "}
                    {order.shippingCity}
                  </span>
                  <span>Payment: {order.paymentMethod}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

export default Orders;
