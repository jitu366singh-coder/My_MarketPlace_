import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import OrderedProduct from "./OrderedProduct";

function Orders() {
  const navigate = useNavigate();

  // Sample order data
  const [orders, setOrders] = useState([
    {
      id: 101,
      orderId: "MMP10245",
      name: "Wireless Bluetooth Headphones",
      image: "https://placehold.co/200x200?text=Headphones",
      price: 1499,
      quantity: 1,
      status: "Delivered",
      orderDate: "12 November 2026",
      expectedDelivery: "14 November 2026",
      paymentMethod: "UPI"
    },
    {
      id: 102,
      orderId: "MMP10246",
      name: "Smart Watch",
      image: "https://placehold.co/200x200?text=Smart+Watch",
      price: 2499,
      quantity: 1,
      status: "Shipped",
      orderDate: "13 November 2026",
      expectedDelivery: "17 November 2026",
      paymentMethod: "Cash on Delivery"
    },
    {
      id: 103,
      orderId: "MMP10247",
      name: "Casual Sneakers",
      image: "https://placehold.co/200x200?text=Sneakers",
      price: 1899,
      quantity: 2,
      status: "Processing",
      orderDate: "14 November 2026",
      expectedDelivery: "19 November 2026",
      paymentMethod: "UPI"
    }
  ]);

  const [activeFilter, setActiveFilter] = useState("All");

  const filters = [
    "All",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled"
  ];

  // Filter orders
  const filteredOrders =
    activeFilter === "All"
      ? orders
      : orders.filter((order) => order.status === activeFilter);

  // Cancel order
  const handleCancelOrder = (selectedOrder) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmed) return;

    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === selectedOrder.id
          ? { ...order, status: "Cancelled" }
          : order
      )
    );
  };

  // Track order
  const handleTrackOrder = (order) => {
    alert(`Tracking Order: ${order.orderId}`);
  };

  // View order details
  const handleViewDetails = (order) => {
    alert(
      `Order: ${order.orderId}\nProduct: ${order.name}\nStatus: ${order.status}`
    );
  };

  // Buy again
  const handleBuyAgain = (order) => {
    alert(`${order.name} added to your shopping list!`);
  };

  const styles = {
    page: {
      minHeight: "100vh",
      padding: "35px 5%",
      background: "#f4f8fb",
      boxSizing: "border-box",
      fontFamily: "Arial, sans-serif"
    },
    heading: {
      color: "#173b50",
      fontSize: "30px",
      margin: "0 0 8px"
    },
    subtitle: {
      color: "#718096",
      fontSize: "14px",
      marginBottom: "25px"
    },
    summary: {
      display: "flex",
      flexWrap: "wrap",
      gap: "15px",
      marginBottom: "30px"
    },
    summaryCard: {
      flex: "1 1 140px",
      padding: "18px",
      background: "#ffffff",
      borderRadius: "10px",
      border: "1px solid #e2e8f0"
    },
    summaryNumber: {
      display: "block",
      color: "#1473c9",
      fontSize: "25px",
      fontWeight: "800",
      marginBottom: "5px"
    },
    summaryLabel: {
      color: "#64748b",
      fontSize: "13px"
    },
    filterContainer: {
      display: "flex",
      gap: "10px",
      flexWrap: "wrap",
      marginBottom: "25px"
    },
    filterButton: {
      padding: "10px 17px",
      borderRadius: "20px",
      fontSize: "13px",
      fontWeight: "600",
      cursor: "pointer",
      transition: "0.2s ease"
    },
    empty: {
      padding: "50px 20px",
      textAlign: "center",
      background: "#ffffff",
      borderRadius: "12px",
      color: "#64748b"
    },
    shopButton: {
      marginTop: "15px",
      padding: "12px 22px",
      background: "#1473c9",
      color: "#ffffff",
      border: "none",
      borderRadius: "7px",
      cursor: "pointer",
      fontWeight: "700"
    }
  };

  return (
    <div style={styles.page}>

      {/* Page Heading */}
      <h1 style={styles.heading}>My Orders</h1>

      <p style={styles.subtitle}>
        Track, manage and view all your purchases in one place.
      </p>

      {/* Order Summary */}
      <div style={styles.summary}>

        <div style={styles.summaryCard}>
          <span style={styles.summaryNumber}>
            {orders.length}
          </span>
          <span style={styles.summaryLabel}>Total Orders</span>
        </div>

        <div style={styles.summaryCard}>
          <span style={styles.summaryNumber}>
            {orders.filter(o => o.status === "Processing").length}
          </span>
          <span style={styles.summaryLabel}>Processing</span>
        </div>

        <div style={styles.summaryCard}>
          <span style={styles.summaryNumber}>
            {orders.filter(o => o.status === "Shipped").length}
          </span>
          <span style={styles.summaryLabel}>Shipped</span>
        </div>

        <div style={styles.summaryCard}>
          <span style={styles.summaryNumber}>
            {orders.filter(o => o.status === "Delivered").length}
          </span>
          <span style={styles.summaryLabel}>Delivered</span>
        </div>

      </div>

      {/* Order Filters */}
      <div style={styles.filterContainer}>
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            style={{
              ...styles.filterButton,
              background:
                activeFilter === filter ? "#1473c9" : "#ffffff",
              color:
                activeFilter === filter ? "#ffffff" : "#173b50",
              border:
                activeFilter === filter
                  ? "1px solid #1473c9"
                  : "1px solid #dce6ee"
            }}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Orders List */}
      <div>
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order) => (
            <OrderedProduct
              key={order.id}
              order={order}
              onTrackOrder={handleTrackOrder}
              onCancelOrder={handleCancelOrder}
              onViewDetails={handleViewDetails}
              onBuyAgain={handleBuyAgain}
            />
          ))
        ) : (
          <div style={styles.empty}>
            <h2>No Orders Found</h2>

            <p>
              You don't have any {activeFilter.toLowerCase()} orders.
            </p>

            <button
              style={styles.shopButton}
              onClick={() => navigate("/")}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>

    </div>
  );
}

export default Orders;