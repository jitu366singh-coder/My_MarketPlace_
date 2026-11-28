import React, { useState } from "react";

function OrdersTop({
  orders = [],
  activeFilter = "All",
  onFilterChange,
  onSearch
}) {
  const [searchTerm, setSearchTerm] = useState("");

  const filters = [
    "All",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled"
  ];

  const totalOrders = orders.length;

  const processingOrders = orders.filter(
    (order) => order.status === "Processing"
  ).length;

  const shippedOrders = orders.filter(
    (order) => order.status === "Shipped"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch?.(value);
  };

  const styles = {
    container: {
      width: "100%",
      padding: "25px",
      background: "#ffffff",
      borderRadius: "14px",
      boxSizing: "border-box",
      marginBottom: "25px",
      boxShadow: "0 4px 15px rgba(23,59,80,0.06)"
    },

    heading: {
      color: "#173b50",
      fontSize: "28px",
      fontWeight: "800",
      margin: "0 0 8px"
    },

    subtitle: {
      color: "#718096",
      fontSize: "14px",
      margin: "0 0 25px"
    },

    summary: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
      gap: "15px",
      marginBottom: "25px"
    },

    summaryCard: {
      padding: "17px",
      border: "1px solid #e2e8f0",
      borderRadius: "10px",
      background: "#f8fbfd"
    },

    number: {
      display: "block",
      fontSize: "25px",
      fontWeight: "800",
      color: "#1473c9",
      marginBottom: "5px"
    },

    label: {
      fontSize: "13px",
      color: "#64748b"
    },

    searchContainer: {
      display: "flex",
      gap: "10px",
      marginBottom: "22px"
    },

    searchInput: {
      flex: "1",
      minWidth: "0",
      padding: "13px 15px",
      border: "1px solid #d6e0e8",
      borderRadius: "8px",
      outline: "none",
      fontSize: "14px",
      color: "#173b50"
    },

    filters: {
      display: "flex",
      flexWrap: "wrap",
      gap: "10px"
    },

    filterButton: {
      padding: "10px 17px",
      borderRadius: "22px",
      fontSize: "13px",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.2s ease"
    }
  };

  return (
    <section style={styles.container}>

      {/* Heading */}
      <h1 style={styles.heading}>My Orders</h1>

      <p style={styles.subtitle}>
        Track, manage and view all your purchases in one place.
      </p>

      {/* Order Summary */}
      <div style={styles.summary}>

        <div style={styles.summaryCard}>
          <span style={styles.number}>{totalOrders}</span>
          <span style={styles.label}>Total Orders</span>
        </div>

        <div style={styles.summaryCard}>
          <span style={styles.number}>{processingOrders}</span>
          <span style={styles.label}>Processing</span>
        </div>

        <div style={styles.summaryCard}>
          <span style={styles.number}>{shippedOrders}</span>
          <span style={styles.label}>Shipped</span>
        </div>

        <div style={styles.summaryCard}>
          <span style={styles.number}>{deliveredOrders}</span>
          <span style={styles.label}>Delivered</span>
        </div>

      </div>

      {/* Search Orders */}
      <div style={styles.searchContainer}>
        <input
          type="search"
          placeholder="Search by product name or order ID..."
          value={searchTerm}
          onChange={handleSearch}
          style={styles.searchInput}
        />
      </div>

      {/* Order Filters */}
      <div style={styles.filters}>
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => onFilterChange?.(filter)}
            style={{
              ...styles.filterButton,
              background:
                activeFilter === filter ? "#1473c9" : "#f1f5f9",
              color:
                activeFilter === filter ? "#ffffff" : "#173b50",
              border:
                activeFilter === filter
                  ? "1px solid #1473c9"
                  : "1px solid #e2e8f0"
            }}
          >
            {filter}
          </button>
        ))}
      </div>

    </section>
  );
}

export default OrdersTop;