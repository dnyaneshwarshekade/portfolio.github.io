import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Import your custom marker icon
const customIcon = L.icon({
  iconUrl: "/images/icon.png", // Ensure this file exists in `public/images/`
  iconSize: [32, 32], // Adjust size as needed
  iconAnchor: [16, 32], // Positioning of the icon
  popupAnchor: [0, -32], // Adjust where the popup appears
});

const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
);

const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);

const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
);

const Popup = dynamic(
  () => import("react-leaflet").then((mod) => mod.Popup),
  { ssr: false }
);

const MapComponent = ({ latitude, longitude, city, region, country }) => {
  if (!latitude || !longitude) return null;

  return (
    <MapContainer
      center={[latitude, longitude]}
      zoom={10}
      className="h-64 w-full rounded-lg"
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={[latitude, longitude]} icon={customIcon}>
        <Popup>{`${city}, ${region}, ${country}`}</Popup>
      </Marker>
    </MapContainer>
  );
};

export default MapComponent;