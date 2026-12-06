"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect } from "react";
import { MapContainer, Marker, Polyline, TileLayer, useMap } from "react-leaflet";

export interface MapPin {
  id: string;
  lat: number;
  lng: number;
  color: string;
  label?: string;
  active?: boolean;
}

function pinIcon(color: string, active?: boolean) {
  const size = active ? 34 : 26;
  return L.divIcon({
    className: "",
    iconSize: [size, size * 1.3],
    iconAnchor: [size / 2, size * 1.3],
    html: `<svg viewBox="0 0 24 31" width="${size}" height="${size * 1.3}" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 30C5 20 1 15 1 10.5a11 11 0 0 1 22 0C23 15 19 20 12 30Z" fill="${color}" stroke="#2b1a0e" stroke-width="1.5"/>
      <circle cx="12" cy="11" r="4" fill="#fff"/></svg>`,
  });
}

const youIcon = L.divIcon({
  className: "",
  iconSize: [18, 18],
  iconAnchor: [9, 9],
  html: `<span style="display:block;width:18px;height:18px;border-radius:999px;background:#05aeef;border:3px solid #fff;box-shadow:0 0 0 2px #2b1a0e"></span>`,
});

function FitTo({ points }: { points: Array<[number, number]> }) {
  const map = useMap();
  const key = JSON.stringify(points);
  useEffect(() => {
    if (points.length === 1) map.setView(points[0], 14);
    else if (points.length > 1) map.fitBounds(L.latLngBounds(points), { padding: [28, 28] });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, map]);
  return null;
}

export default function LeafletMap({
  center,
  pins = [],
  you,
  route,
  interactive = true,
  onPinClick,
  className,
}: {
  center: { lat: number; lng: number };
  pins?: MapPin[];
  you?: { lat: number; lng: number } | null;
  route?: boolean;
  interactive?: boolean;
  onPinClick?: (id: string) => void;
  className?: string;
}) {
  const points: Array<[number, number]> = [
    ...(you ? [[you.lat, you.lng] as [number, number]] : []),
    ...pins.map((p) => [p.lat, p.lng] as [number, number]),
  ];
  if (points.length === 0) points.push([center.lat, center.lng]);

  return (
    <MapContainer
      center={[center.lat, center.lng]}
      zoom={13}
      className={className}
      zoomControl={false}
      attributionControl
      dragging={interactive}
      scrollWheelZoom={interactive}
      doubleClickZoom={interactive}
      touchZoom={interactive}
      keyboard={interactive}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FitTo points={points} />
      {you && <Marker position={[you.lat, you.lng]} icon={youIcon} />}
      {pins.map((p) => (
        <Marker
          key={p.id}
          position={[p.lat, p.lng]}
          icon={pinIcon(p.color, p.active)}
          title={p.label}
          zIndexOffset={p.active ? 1000 : 0}
          eventHandlers={onPinClick ? { click: () => onPinClick(p.id) } : undefined}
        />
      ))}
      {route && you && pins[0] && (
        <Polyline
          positions={[
            [you.lat, you.lng],
            [pins[0].lat, pins[0].lng],
          ]}
          pathOptions={{ color: "#05aeef", weight: 5, dashArray: "8 8" }}
        />
      )}
    </MapContainer>
  );
}
