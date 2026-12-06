"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useRef } from "react";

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

/**
 * Plain Leaflet wrapper. The map is created in an effect and destroyed in its
 * cleanup, so it survives Next's <Activity> hide/show cycle (pages are hidden,
 * not unmounted, when navigating) — react-leaflet crashes in that case with
 * "Map container is being reused by another instance".
 */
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
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layersRef = useRef<L.LayerGroup | null>(null);
  const clickRef = useRef(onPinClick);
  const fittedRef = useRef<string | null>(null);

  useEffect(() => {
    clickRef.current = onPinClick;
  });

  // Create / destroy the map instance.
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const map = L.map(node, {
      zoomControl: false,
      dragging: interactive,
      scrollWheelZoom: interactive,
      doubleClickZoom: interactive,
      touchZoom: interactive,
      boxZoom: interactive,
      keyboard: interactive,
    }).setView([center.lat, center.lng], 13);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);
    layersRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;
    return () => {
      fittedRef.current = null;
      map.remove();
      mapRef.current = null;
      layersRef.current = null;
    };
    // Center is applied by the layers effect below; recreate only if interactivity changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [interactive]);

  // Draw markers / route and fit the view.
  const dataKey = JSON.stringify({ pins, you, route, c: [center.lat, center.lng] });
  useEffect(() => {
    const map = mapRef.current;
    const group = layersRef.current;
    if (!map || !group) return;
    group.clearLayers();

    const points: L.LatLngTuple[] = [];
    if (you) {
      L.marker([you.lat, you.lng], { icon: youIcon, keyboard: false }).addTo(group);
      points.push([you.lat, you.lng]);
    }
    for (const p of pins) {
      const marker = L.marker([p.lat, p.lng], {
        icon: pinIcon(p.color, p.active),
        title: p.label,
        zIndexOffset: p.active ? 1000 : 0,
      }).addTo(group);
      marker.on("click", () => clickRef.current?.(p.id));
      points.push([p.lat, p.lng]);
    }
    if (route && you && pins[0]) {
      L.polyline(
        [
          [you.lat, you.lng],
          [pins[0].lat, pins[0].lng],
        ],
        { color: "#05aeef", weight: 5, dashArray: "8 8" },
      ).addTo(group);
    }

    // Re-fit only when positions change (not when a pin just gets selected).
    const fitKey = JSON.stringify(points.length ? points : [center.lat, center.lng]);
    if (fittedRef.current === fitKey) return;
    fittedRef.current = fitKey;
    if (points.length > 1) map.fitBounds(L.latLngBounds(points), { padding: [28, 28] });
    else if (points.length === 1) map.setView(points[0], 14);
    else map.setView([center.lat, center.lng], 13);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataKey, interactive]);

  return <div ref={containerRef} className={className} />;
}
