import React from "react";

function ImageUploader({ setImageUrl }) {
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageUrl(URL.createObjectURL(file)); // State in App.js ändern
  };

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <input
        type="file"
        accept="image/*"
        onChange={handleFile}
        id="file-upload"
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          opacity: 0,
          cursor: "pointer",
          zIndex: 2,
        }}
      />
      <label
        htmlFor="file-upload"
        style={{
          display: "block",
          padding: "0.875rem 1.5rem",
          fontSize: "clamp(0.9rem, 2.5vw, 1rem)",
          cursor: "pointer",
          backgroundColor: "#2c2c2e",
          color: "#ffffff",
          border: "2px solid #3c3c3e",
          borderRadius: "12px",
          fontWeight: "600",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.3)",
          transition: "all 0.2s ease",
          textAlign: "center",
          userSelect: "none",
          WebkitTapHighlightColor: "transparent",
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.backgroundColor = "#3c3c3e";
          e.currentTarget.style.borderColor = "#00ccff";
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 204, 255, 0.3)";
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.backgroundColor = "#2c2c2e";
          e.currentTarget.style.borderColor = "#3c3c3e";
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.3)";
        }}
      >
        Datei hochladen
      </label>
    </div>
  );
}

export default ImageUploader;
