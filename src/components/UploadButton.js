import React from "react";

function UploadButton({ warpedImage, vehicleID, name, disabled }) {
  const handleUpload = async () => {
    try {
      console.log("=== Upload Button Pressed ===");
      console.log("Vehicle ID:", vehicleID);
      console.log("Name:", name);
      console.log(
        "Warped Image (base64 preview):",
        warpedImage?.substring(0, 100) + "..."
      );

      // Convert base64 to blob
      const response = await fetch(warpedImage);
      const blob = await response.blob();
      console.log("Blob created:", {
        size: blob.size,
        type: blob.type,
      });

      // Create the data object with the required structure
      const data = new FormData();
      data.append("file", blob, `scanned-document-${Date.now()}.png`);
      data.append("vehicleID", vehicleID);
      data.append("name", name);

      console.log("FormData contents:");
      console.log("- file: blob", blob.size, "bytes");
      console.log("- vehicleID:", vehicleID);
      console.log("- name:", name);

      // Send to backend
      const uploadResponse = await fetch("http://192.168.1.100:3000/upload", {
        method: "POST",
        body: data,
      });

      if (uploadResponse.ok) {
        const responseData = await uploadResponse.json();
        console.log("Upload successful:", responseData);
        alert("Bild erfolgreich gesendet!");
      } else {
        throw new Error("Upload failed");
      }
    } catch (error) {
      console.error("Error sending to backend:", error);
      alert("Fehler beim Senden des Bildes.");
    }
  };

  return (
    <div style={{ marginTop: "1.5rem", textAlign: "center" }}>
      <button
        onClick={handleUpload}
        disabled={disabled}
        style={{
          padding: "1rem 2.5rem",
          fontSize: "1.1rem",
          cursor: disabled ? "not-allowed" : "pointer",
          backgroundColor: disabled ? "#3c3c3e" : "#00ccff",
          color: disabled ? "#666666" : "#000000",
          border: "none",
          borderRadius: "12px",
          fontWeight: "600",
          boxShadow: disabled ? "none" : "0 4px 16px rgba(0, 204, 255, 0.4)",
          transition: "all 0.2s ease",
          minWidth: "200px",
          opacity: disabled ? 0.5 : 1,
          touchAction: "manipulation",
          WebkitTapHighlightColor: "transparent",
        }}
        onMouseOver={(e) => {
          if (!disabled) {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow =
              "0 6px 20px rgba(0, 204, 255, 0.6)";
          }
        }}
        onMouseOut={(e) => {
          if (!disabled) {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow =
              "0 4px 16px rgba(0, 204, 255, 0.4)";
          }
        }}
      >
        An Backend senden
      </button>
    </div>
  );
}

export default UploadButton;
