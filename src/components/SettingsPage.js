import React from "react";
import "./SettingsPage.css";

function SettingsPage({ onAddCar, onShowCars }) {
  return (
    <div className="settings-container">
      <div className="settings-menu-grid">
        {/* Add Car Menu Option */}
        <div className="settings-menu-item" onClick={onAddCar}>
          <div className="settings-menu-icon">➕</div>
          <h3 className="settings-menu-title">Neues Fahrzeug hinzufügen</h3>
          <p className="settings-menu-description">
            Neue QR-Code Vorlage und hinzufügen zur 3D-Welt
          </p>
        </div>

        {/* Show Cars Menu Option */}
        <div className="settings-menu-item" onClick={onShowCars}>
          <div className="settings-menu-icon">📋</div>
          <h3 className="settings-menu-title">Bestehende Fahrzeuge anzeigen</h3>
          <p className="settings-menu-description">
            Sehen Sie alle gespeicherten Fahrzeuge an
          </p>
        </div>
      </div>
    </div>
  );
}

export default SettingsPage;
