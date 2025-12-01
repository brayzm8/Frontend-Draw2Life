import React, { useState } from "react";
import ImageUploader from "./components/ImageUploader";
import MarkerCanvas from "./components/MarkerCanvas";
// import MarkerList from "./components/MarkerList";
import CameraCapture from "./components/CameraCapture";
import HomePage from "./components/HomePage";
import SettingsPage from "./components/SettingsPage";
import LoginPage from "./components/LoginPage";
import AddCar from "./components/AddCar";
import CarList from "./components/CarList";
import BackButton from "./components/BackButton";
import "./App.css";

function App() {
  const [imageUrl, setImageUrl] = useState(null); // State für Bild
  const [markers, setMarkers] = useState([]); // State für erkannte Marker
  const [showCamera, setShowCamera] = useState(false); // State für Kamera-Ansicht
  const [showScanner, setShowScanner] = useState(false); // State für Scanner-Seite
  const [showSettings, setShowSettings] = useState(false); // State für Settings-Seite
  const [showLogin, setShowLogin] = useState(false); // State für Login-Modal
  const [isAuthenticated, setIsAuthenticated] = useState(false); // State für Authentifizierung
  const [showAddCar, setShowAddCar] = useState(false); // State für AddCar-Seite
  const [showCar, setShowCar] = useState(false); // State für AddCar-Seite

  const handleCameraCapture = (capturedImageUrl) => {
    setImageUrl(capturedImageUrl);
    setShowCamera(false);
  };

  const handleCameraClose = () => {
    setShowCamera(false);
  };

  // If not on scanner page, show home page
  if (!showScanner) {
    return <HomePage onStartScanning={() => setShowScanner(true)} />;
  }

  // If AddCar page is requested, show it with header
  if (showAddCar && isAuthenticated) {
    return (
      <div className="app-container">
        <div className="header">
          <div className="header-content">
            <BackButton
              onClick={() => {
                setShowAddCar(false);
                setShowSettings(true);
              }}
            />

            <h1 className="header-title">Fahrzeug hinzufügen</h1>

            <div className="header-spacer"></div>
          </div>
        </div>

        <AddCar />
      </div>
    );
  }

  if (showCar && isAuthenticated) {
    return (
      <div className="app-container">
        <div className="header">
          <div className="header-content">
            <BackButton
              onClick={() => {
                setShowCar(false);
                setShowSettings(true);
              }}
            />

            <h1 className="header-title">Fahrzeug hinzufügen</h1>

            <div className="header-spacer"></div>
          </div>
        </div>

        <CarList />
      </div>
    );
  }

  // If settings page is requested and user is authenticated, show it with header
  if (showSettings && isAuthenticated) {
    return (
      <div className="app-container">
        <div className="header">
          <div className="header-content">
            <BackButton onClick={() => setShowSettings(false)} />

            <h1 className="header-title">Einstellungen</h1>

            <div className="header-spacer"></div>
          </div>
        </div>

        <SettingsPage
          onAddCar={() => {
            setShowSettings(false);
            setShowAddCar(true);
          }}
          onShowCars={() => {
            setShowSettings(false);
            setShowCar(true);
          }}
        />
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="header">
        <div className="header-content">
          <BackButton
            onClick={() => {
              setShowScanner(false);
              setImageUrl(null); // Clear the loaded image
              setMarkers([]); // Clear detected markers
            }}
          />

          <h1 className="header-title">Car Scanner</h1>

          <button
            className="btn btn-settings"
            onClick={() => {
              if (isAuthenticated) {
                setShowSettings(true);
              } else {
                setShowLogin(true);
              }
            }}
          >
            ⚙️
          </button>
        </div>
      </div>

      <div className="main-content">
        <div className="card">
          <h3 className="card-title">Bild auswählen</h3>

          <div className="button-container">
            <button className="btn-primary" onClick={() => setShowCamera(true)}>
              Kamera öffnen
            </button>

            <div className="button-wrapper">
              <ImageUploader setImageUrl={setImageUrl} />
            </div>
          </div>
        </div>

        {imageUrl && (
          <div className="card">
            <MarkerCanvas imageUrl={imageUrl} onMarkersDetected={setMarkers} />
          </div>
        )}
      </div>

      {/* Kamera-Ansicht (Modal) */}
      {showCamera && (
        <CameraCapture
          onCapture={handleCameraCapture}
          onClose={handleCameraClose}
        />
      )}

      {/* Login Modal */}
      {showLogin && (
        <LoginPage
          onLoginSuccess={() => {
            setIsAuthenticated(true);
            setShowLogin(false);
            setShowSettings(true);
          }}
          onClose={() => setShowLogin(false)}
        />
      )}
    </div>
  );
}

export default App;
