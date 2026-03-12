import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface MapComponentProps {
  pickupLat?: number;
  pickupLng?: number;
  destLat?: number;
  destLng?: number;
}

const pickupIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3" fill="white"/></svg>',
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
  className: 'bg-blue-500 rounded-full'
});

const destIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3" fill="white"/></svg>',
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
  className: 'bg-red-500 rounded-full'
});

export default function MapComponent({
  pickupLat = 28.6139,
  pickupLng = 77.209,
  destLat = 28.5355,
  destLng = 77.391,
}: MapComponentProps) {
  const centerLat = (pickupLat + destLat) / 2;
  const centerLng = (pickupLng + destLng) / 2;

  return (
    <MapContainer
      center={[centerLat, centerLng]}
      zoom={12}
      style={{ height: '400px', width: '100%', borderRadius: '12px' }}
      className="mb-6"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; OpenStreetMap contributors'
      />
      <Marker position={[pickupLat, pickupLng]} icon={pickupIcon}>
        <Popup>Pickup Location</Popup>
      </Marker>
      <Marker position={[destLat, destLng]} icon={destIcon}>
        <Popup>Destination</Popup>
      </Marker>
    </MapContainer>
  );
}
