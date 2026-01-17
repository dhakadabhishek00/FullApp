// Loader.js
import React from "react";

const Loader = () => {
  return (
    <div style={styles.container}>
      <div style={styles.spinner}></div>
      <p style={styles.text}>Fetching data...</p>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
  },
  spinner: {
    border: "6px solid #f3f3f3",
    borderTop: "6px solid #3498db",
    borderRadius: "50%",
    width: "50px",
    height: "50px",
    animation: "spin 1s linear infinite",
  },
  text: {
    marginTop: "10px",
    fontSize: "16px",
    color: "#555",
  },
};

// Add CSS animation globally
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(
  "@keyframes spin { from { transform: rotate(0deg);} to { transform: rotate(360deg);} }",
  styleSheet.cssRules.length
);

export default Loader;