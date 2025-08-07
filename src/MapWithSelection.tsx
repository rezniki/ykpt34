import React, { forwardRef } from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import { LatLngBounds } from 'leaflet';
import { DrawControl, DrawControlRef } from './DrawControl';
import 'leaflet/dist/leaflet.css';
import 'leaflet-draw/dist/leaflet.draw.css';

type Props = {
    onSelectArea: (bounds: LatLngBounds) => void;
};

export const MapWithSelection = forwardRef<DrawControlRef, Props>(({ onSelectArea }, ref) => {
    return (
        <MapContainer center={[51.505, -0.09]} zoom={13} style={{ height: "100%", width: "100%" }}>
        <TileLayer
            attribution="&copy; OpenStreetMap"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <DrawControl onSelectArea={onSelectArea} ref={ref} />
        </MapContainer>
    );
});

