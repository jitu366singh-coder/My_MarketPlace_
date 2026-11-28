import React from "react";

function OrderedProduct({
  order,
  onTrackOrder,
  onCancelOrder,
  onBuyAgain,
  onViewDetails
}) {
  if (!order) return null;

  const {
    id,
    orderId,
    name,
    title,
    image,
    price,
    quantity = 1,
    status = "Processing",
    orderDate,
    expectedDelivery,
    paymentMethod
  } = order;

  const productName = name || title || "Product";

  const statusColors = {
    Delivered: {
      color: "#188b68",
      background: "#e8f8f0"
    },
    Processing: {
      color: "#1473c9",
      background: "#eaf4ff"
    },
    Shipped: {
      color: "#b7791f",
      background: "#fff8e6"
    },
    Cancelled: {
      color: "#dc3545",
      background: "#fff0f0"
    }
  };

  const currentStatus = statusColors[status] || statusColors.Processing;

  const styles = {
    card: {
      width: "100%",
      display: "flex",
      gap: "20px",
      padding: "20px",
      background: "#ffffff",
      border: "1px solid #e2e8f0",
      borderRadius: "12px",
      boxSizing: "border-box",
      boxShadow: "0 3px 12px rgba(23,59,80,0.06)",
      marginBottom: "16px",
      flexWrap: "wrap"
    },
    image: {
      width: "130px",
      height: "130px",
      objectFit: "contain",
      background: "#f8fafc",
      borderRadius: "9px",
      padding: "8px",
      boxSizing: "border-box"
    },
    details: {
      flex: "1",
      minWidth: "180px"
    },
    name: {
      margin: "0 0 10px",
      color: "#173b50",
      fontSize: "18px",
      fontWeight: "700"
    },
    text: {
      margin: "6px 0",
      color: "#64748b",
      fontSize: "13px"
    },
    price: {
      color: "#173b50",
      fontSize: "17px",
      fontWeight: "800",
      marginTop: "10px"
    },
    status: {
      display: "inline-block",
      padding: "6px 12px",
      borderRadius: "20px",
      color: currentStatus.color,
      background: currentStatus.background,
      fontSize: "12px",
      fontWeight: "700"
    },
    actions: {
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      gap: "9px",
      minWidth: "140px"
    },
    button: {
      padding: "10px 14px",
      border: "none",
      borderRadius: "7px",
      background: "#1473c9",
      color: "#ffffff",
      fontSize: "12px",
      fontWeight: "700",
      cursor: "pointer"
    },
    secondaryButton: {
      padding: "10px 14px",
      border: "1px solid #188b68",
      borderRadius: "7px",
      background: "#ffffff",
      color: "#188b68",
      fontSize: "12px",
      fontWeight: "700",
      cursor: "pointer"
    }
  };

  return (
    <div style={styles.card}>

      {/* Product Image */}
      <img
        src={image || "https://placehold.co/200x200?text=Product"}
        alt={productName}
        style={styles.image}
      />

      {/* Product Information */}
      <div style={styles.details}>

        <h3 style={styles.name}>{productName}</h3>

        <span style={styles.status}>{status}</span>

        <p style={styles.text}>
          Order ID: {orderId || id || "N/A"}
        </p>

        <p style={styles.text}>
          Quantity: {quantity}
        </p>

        {orderDate && (
          <p style={styles.text}>
            Ordered on: {orderDate}
          </p>
        )}

        {expectedDelivery && (
          <p style={styles.text}>
            Expected delivery: {expectedDelivery}
          </p>
        )}

        {paymentMethod && (
          <p style={styles.text}>
            Payment: {paymentMethod}
          </p>
        )}

        <p style={styles.price}>
          ₹{(Number(price || 0) * Number(quantity)).toLocaleString("en-IN")}
        </p>

      </div>

      {/* Order Actions */}
      <div style={styles.actions}>

        <button
          style={styles.button}
          onClick={() => onTrackOrder?.(order)}
        >
          Track Order
        </button>

        <button
          style={styles.secondaryButton}
          onClick={() => onViewDetails?.(order)}
        >
          View Details
        </button>

        {status === "Processing" && (
          <button
            style={{
              ...styles.secondaryButton,
              color: "#dc3545",
              borderColor: "#dc3545"
            }}
            onClick={() => onCancelOrder?.(order)}
          >
            Cancel Order
          </button>
        )}

        {status === "Delivered" && (
          <button
            style={styles.secondaryButton}
            onClick={() => onBuyAgain?.(order)}
          >
            Buy Again
          </button>
        )}

      </div>

    </div>
  );
}

export default OrderedProduct;