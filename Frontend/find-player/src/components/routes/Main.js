import React from "react";
import "../../styles/Main.css";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { Link } from "react-router-dom";

function Main() {
  return (
    <div className="hero">
      <div className="hero-left">
        <h1>Feeling alone?</h1>
        <h2>Wants to play game?</h2>
        <p>Find teammate and spot to play game</p>
        <Link to="/admin/create-event">
          <button className="hero-btn">Create Event</button>
        </Link>
        <Link to="/user">
          <button className="hero-btn">View Events</button>
        </Link>
      </div>

      <div className="hero-right">
        <MapContainer
          center={[18.5204, 73.8567]} // Pune location
          zoom={13}
          scrollWheelZoom={true}
          className="map"
        >
          <TileLayer
            attribution="© OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        </MapContainer>
      </div>
    </div>
  );
}

export default Main;
