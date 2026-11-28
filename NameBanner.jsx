import React from "react";
import { useNavigate } from "react-router-dom";

function NameBanner({
  title = "Welcome to My Marketplace",
  subtitle = "A smarter way to shop",
  buttonText = "Explore Products",
  buttonLink = "/products",
  backgroundImage = "",
  onButtonClick
}) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onButtonClick) {
      onButtonClick();
    } else {
      navigate(buttonLink);
    }
  };

  const styles = {
    banner: {
      width: "100%",
      minHeight: "320px",
      borderRadius: "14px",
      overflow: "hidden",
      margin: "20px 0",
      background: backgroundImage
        ? `linear-gradient(90deg, rgba(23,59,80,0.88), rgba(20,115,201,0.35)), url(${backgroundImage}) center/cover`
        : "linear-gradient(120deg, #1473c9, #188b68)",
      display: "flex",
      alignItems: "center",
      boxSizing: "border-box"
    },

    content: {
      maxWidth: "600px",
      padding: "45px 6%",
      color: "#ffffff"
    },

    tag: {
      display: "inline-block",
      padding: "7px 12px",
      marginBottom: "16px",
      borderRadius: "20px",
      background: "rgba(255,255,255,0.18)",
      color: "#d4f8e8",
      fontSize: "11px",
      fontWeight: "700",
      letterSpacing: "1.2px"
    },

    heading: {
      margin: "0 0 15px",
      fontSize: "clamp(28px, 4vw, 45px)",
      fontWeight: "800",
      lineHeight: "1.2"
    },

    description: {
      maxWidth: "480px",
      margin: "0 0 25px",
      color: "#eaf4ff",
      fontSize: "16px",
      lineHeight: "1.7"
    },

    button: {
      padding: "13px 24px",
      border: "none",
      borderRadius: "7px",
      background: "#ffffff",
      color: "#1473c9",
      fontSize: "14px",
      fontWeight: "700",
      cursor: "pointer",
      transition: "all 0.3s ease"
    }
  };

  return (
    <section style={styles.banner}>
      <div style={styles.content}>

        <span style={styles.tag}>
          YOUR SMART SHOPPING DESTINATION
        </span>

        <h1 style={styles.heading}>
          {title}
        </h1>

        <p style={styles.description}>
          {subtitle}
        </p>

        <button
          type="button"
          style={styles.button}
          onClick={handleClick}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#188b68";
            e.currentTarget.style.color = "#ffffff";
            e.currentTarget.style.transform = "translateY(-3px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#ffffff";
            e.currentTarget.style.color = "#1473c9";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          {buttonText} →
        </button>

      </div>
    </section>
  );
}

export default NameBanner;