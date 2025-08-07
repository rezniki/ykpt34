import React from 'react';
import Modal from 'react-modal';
import { LatLngBounds } from 'leaflet';

type Props = {
    isOpen: boolean;
    bounds: LatLngBounds | null;
    onClose: () => void;
};

Modal.setAppElement('#root');

export const AreaModal: React.FC<Props> = ({ isOpen, bounds, onClose }) => {
    if (!bounds) return null;

    const corners = [
        bounds.getNorthWest(),
        bounds.getNorthEast(),
        bounds.getSouthEast(),
        bounds.getSouthWest(),
    ];

    return (
        <Modal
        isOpen={isOpen}
        onRequestClose={onClose}
        style={{
            content: {
            top: '50%',
            left: '50%',
            right: 'auto',
            bottom: 'auto',
            marginRight: '-50%',
            transform: 'translate(-50%, -50%)',
            borderRadius: '8px',
            padding: '20px',
            width: '300px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
            },
            overlay: {
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            zIndex: 1000,
            },
        }}
        >
        <h2 style={{ marginTop: 0 }}>Координаты области</h2>
        <ul style={{ paddingLeft: '20px' }}>
            {corners.map((corner, idx) => (
            <li key={idx}>
                {corner.lat.toFixed(5)}, {corner.lng.toFixed(5)}
            </li>
            ))}
        </ul>
        <button
            onClick={onClose}
            style={{
            marginTop: '20px',
            padding: '8px 12px',
            borderRadius: '4px',
            border: 'none',
            backgroundColor: '#1976d2',
            color: 'white',
            cursor: 'pointer',
            }}
        >
            Закрыть
        </button>
        </Modal>
    );
};
