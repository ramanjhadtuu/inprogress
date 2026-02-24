import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useState, useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function UserMap() {
  const [events, setEvents] = useState([]); // ✅ Missing state added
  const [registeringEvent, setRegisteringEvent] = useState(null);
  const [name, setName] = useState("");
  const [userId, setUserId] = useState("");

  // ✅ Correct user endpoint
  useEffect(() => {
    fetch("http://localhost:8080/api/events")
      .then((res) => res.json())
      .then((data) => setEvents(data));
  }, []);

  const handleRegister = (eventId) => {
    if (!name || !userId) {
      alert("Please enter all fields");
      return;
    }

    fetch(
      `http://localhost:8080/api/user/events/${eventId}/register?name=${name}&userId=${userId}`,
      {
        method: "PUT",
      },
    )
      .then((res) => res.json())
      .then((updatedEvent) => {
        const updatedList = events.map((ev) =>
          ev.id === eventId ? updatedEvent : ev,
        );

        setEvents(updatedList);
        setRegisteringEvent(null);
        setName("ishan");
        setUserId("1234");
      })
      .catch((err) => {
        console.error(err);
        alert("Registration failed");
      });
  };

  return (
    <div style={{ height: "90vh" }}>
      <MapContainer
        center={[18.5204, 73.8567]}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution="© OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {events.map((event) => (
          <Marker key={event.id} position={[event.latitude, event.longitude]}>
            <Popup>
              <b>{event.sport}</b>
              <br />
              Players Left: {event.playersRequired}
              <br />
              Time: {new Date(event.time).toLocaleString()}
              <br />
              <br />
              {registeringEvent === event.id ? (
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <br />
                  <br />

                  <input
                    type="text"
                    placeholder="Your ID"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                  />
                  <br />
                  <br />

                  <button onClick={() => handleRegister(event.id)}>
                    Submit
                  </button>
                </div>
              ) : (
                <button
                  disabled={event.playersRequired === 0}
                  onClick={() => setRegisteringEvent(event.id)}
                >
                  {event.playersRequired === 0 ? "Full" : "Register"}
                </button>
              )}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default UserMap;
