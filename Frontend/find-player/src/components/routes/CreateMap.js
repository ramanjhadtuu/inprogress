import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from "react-leaflet";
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

function CreateEvent() {
  const [events, setEvents] = useState([]);
  const [selectedPosition, setSelectedPosition] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);
  const [userLocation, setUserLocation] = useState([18.5204, 73.8567]);

  // Fetch events
  useEffect(() => {
    fetch("http://localhost:8080/api/events")
      .then((res) => res.json())
      .then((data) => setEvents(data));
  }, []);

  // Auto location
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation([position.coords.latitude, position.coords.longitude]);
      },
      () => {},
    );
  }, []);

  function MapClickHandler() {
    useMapEvents({
      click(e) {
        setSelectedPosition(e.latlng);
      },
    });
    return null;
  }

  // CREATE EVENT
  const saveEvent = () => {
    const sport = document.getElementById("sport").value;
    const players = document.getElementById("players").value;
    const time = document.getElementById("time").value;

    const eventData = {
      sport,
      playersRequired: players,
      time,
      latitude: selectedPosition.lat,
      longitude: selectedPosition.lng,
    };

    fetch("http://localhost:8080/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(eventData),
    })
      .then((res) => res.json())
      .then((data) => {
        setEvents([...events, data]);
        setSelectedPosition(null);
      });
  };

  // UPDATE EVENT
  const updateEvent = (eventId) => {
    const sport = document.getElementById(`edit-sport-${eventId}`).value;
    const players = document.getElementById(`edit-players-${eventId}`).value;
    const time = document.getElementById(`edit-time-${eventId}`).value;

    const updatedData = {
      sport,
      playersRequired: players,
      time,
      latitude: editingEvent.latitude,
      longitude: editingEvent.longitude,
    };

    fetch(`http://localhost:8080/api/events/${eventId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    })
      .then((res) => res.json())
      .then((updatedEvent) => {
        const updatedList = events.map((ev) =>
          ev.id === eventId ? updatedEvent : ev,
        );
        setEvents(updatedList);
        setEditingEvent(null);
      });
  };

  return (
    <div style={{ height: "90vh" }}>
      <MapContainer
        center={userLocation}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution="© OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapClickHandler />

        {events.map((event) => (
          <Marker key={event.id} position={[event.latitude, event.longitude]}>
            <Popup>
              {editingEvent?.id === event.id ? (
                <div>
                  <select
                    id={`edit-sport-${event.id}`}
                    defaultValue={event.sport}
                  >
                    <option>Badminton</option>
                    <option>Cricket</option>
                    <option>Football</option>
                  </select>
                  <br />
                  <br />

                  <select
                    id={`edit-players-${event.id}`}
                    defaultValue={event.playersRequired}
                  >
                    <option value="2">2</option>
                    <option value="4">4</option>
                    <option value="10">10</option>
                  </select>
                  <br />
                  <br />

                  <input
                    type="datetime-local"
                    id={`edit-time-${event.id}`}
                    defaultValue={event.time}
                  />
                  <br />
                  <br />

                  <button onClick={() => updateEvent(event.id)}>Update</button>
                </div>
              ) : (
                <div>
                  <b>{event.sport}</b>
                  <br />
                  Players: {event.playersRequired}
                  <br />
                  Time: {event.time}
                  <br />
                  <br />
                  <button onClick={() => setEditingEvent(event)}>Edit</button>
                </div>
              )}
            </Popup>
          </Marker>
        ))}

        {selectedPosition && (
          <Popup
            position={selectedPosition}
            onClose={() => setSelectedPosition(null)}
          >
            <div>
              <select id="sport">
                <option>Badminton</option>
                <option>Cricket</option>
                <option>Football</option>
              </select>
              <br />
              <br />

              <select id="players">
                <option value="2">2</option>
                <option value="4">4</option>
                <option value="10">10</option>
              </select>
              <br />
              <br />

              <input type="datetime-local" id="time" />
              <br />
              <br />

              <button onClick={saveEvent}>Save</button>
            </div>
          </Popup>
        )}
      </MapContainer>
    </div>
  );
}

export default CreateEvent;
