"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const MapComponent = () => {
  return (
    <MapContainer
      center={[19.076, 72.8777]} // Mumbai
      zoom={12}
      scrollWheelZoom={true}
      className="w-full h-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[19.076, 72.8777]}>
        <Popup>Mumbai, Maharashtra 🚩</Popup>
      </Marker>
    </MapContainer>
  );
};

export default MapComponent;
