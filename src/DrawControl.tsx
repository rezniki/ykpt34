import { useEffect, useImperativeHandle, forwardRef } from 'react';
import { useMap } from 'react-leaflet';
import L, { LatLngBounds, FeatureGroup, Rectangle } from 'leaflet';
import 'leaflet-draw';

export type DrawControlRef = {
    selectVisibleArea: () => void;
};

type Props = {
    onSelectArea: (bounds: LatLngBounds) => void;
};

export const DrawControl = forwardRef<DrawControlRef, Props>(({ onSelectArea }, ref) => {
    const map = useMap();
    const drawnItems = new L.FeatureGroup();

    useImperativeHandle(ref, () => ({
        selectVisibleArea() {
        drawnItems.clearLayers();
        const bounds = map.getBounds();
        const rectangle = new L.Rectangle(bounds);
        drawnItems.addLayer(rectangle);
        onSelectArea(bounds);
        },
    }));

    useEffect(() => {
        map.addLayer(drawnItems);

        const drawControl = new L.Control.Draw({
        draw: {
            polygon: false,
            polyline: false,
            circle: false,
            marker: false,
            circlemarker: false,
            rectangle: false,
        },
        edit: {
            featureGroup: drawnItems,
            remove: false,
            edit: false,
        },
        });

        map.addControl(drawControl);

        map.on(L.Draw.Event.CREATED, (e: any) => {
        drawnItems.clearLayers();
        const layer = e.layer as Rectangle;
        drawnItems.addLayer(layer);
        const bounds = layer.getBounds();
        onSelectArea(bounds);
        });

        return () => {
        map.removeControl(drawControl);
        map.removeLayer(drawnItems);
        };
    }, [map, onSelectArea]);

    return null;
});
