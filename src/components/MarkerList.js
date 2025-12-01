import React from "react";

function MarkerList({ markers }) {
  if (markers.length === 0) return null;

  return (
    <div style={{ marginTop: "1rem" }}>
      <h3>Gefundene Marker:</h3>
      <ul>
        {markers.map((marker, index) => (
          <li key={index}>
            <strong>ID:</strong> {marker.id} <br />
            <strong>Corners:</strong>
            <ul>
              {marker.corners.map((c, i) => (
                <li key={i}>
                  ({c.x.toFixed(2)}, {c.y.toFixed(2)})
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MarkerList;
