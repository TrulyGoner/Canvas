import { useRef } from 'react';
import { Toolbar } from './components/toolbar';
import { DrawingCanvas, useDrawing } from './widgets/canvas';
import './App.scss';

function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { startDraw, draw, stopDraw, clearCanvas } = useDrawing(canvasRef);

  return (
    <div className="app">
      <Toolbar onClear={clearCanvas} />
      <DrawingCanvas
        canvasRef={canvasRef}
        onPointerDown={startDraw}
        onPointerMove={draw}
        onPointerUp={stopDraw}
        onPointerLeave={stopDraw}
      />
    </div>
  );
}

export default App
