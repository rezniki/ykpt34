import React, { useRef, useState } from 'react';
import { LatLngBounds } from 'leaflet';
import { MapWithSelection } from './MapWithSelection';
import { AreaModal } from './AreaModal';
import { DrawControlRef } from './DrawControl';
import './App.css'; 

function App() {
  const [selectedBounds, setSelectedBounds] = useState<LatLngBounds | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const drawRef = useRef<DrawControlRef>(null);

  const handleSelectArea = (bounds: LatLngBounds) => {
    setSelectedBounds(bounds);
    setIsModalOpen(true);
  };

  const handleSelectVisible = () => {
    drawRef.current?.selectVisibleArea();
  };

  return (
    <div className="app-container">
      <div className="toolbar">
        <button onClick={handleSelectVisible}>Выделить видимую область</button>
      </div>

      <MapWithSelection onSelectArea={handleSelectArea} ref={drawRef} />

      <AreaModal
        isOpen={isModalOpen}
        bounds={selectedBounds}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}

export default App;
