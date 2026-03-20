import { useRef, useEffect } from 'react';
import { useCanvasStore } from '../../entities/canvas';
import { BRUSH_WIDTH, ERASER_WIDTH, BRUSH_COLOR, STORAGE_KEY } from '../../shared/constants';
import './drawingCanvas.scss';

function getCtx(canvas: HTMLCanvasElement | null) {
  return canvas?.getContext('2d') ?? null;
}

function restoreImage(canvas: HTMLCanvasElement, dataUrl: string) {
  const img = new Image();
  img.onload = () => {
    const ctx = getCtx(canvas);
    if (ctx) ctx.drawImage(img, 0, 0);
  };
  img.src = dataUrl;
}

function saveToStorage(canvas: HTMLCanvasElement) {
  localStorage.setItem(STORAGE_KEY, canvas.toDataURL());
}

function loadFromStorage(canvas: HTMLCanvasElement) {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) restoreImage(canvas, data);
}

export function DrawingCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const parent = canvas.parentElement!;
      const data = canvas.toDataURL();
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
      restoreImage(canvas, data);
    };

    resize();
    loadFromStorage(canvas);
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  const startDraw = (e: React.PointerEvent) => {
    useCanvasStore.getState().setIsDrawing(true);
    const ctx = getCtx(canvasRef.current);
    if (!ctx) return;

    const { tool } = useCanvasStore.getState();
    ctx.beginPath();
    ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = ERASER_WIDTH;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = BRUSH_COLOR;
      ctx.lineWidth = BRUSH_WIDTH;
    }
  };

  const draw = (e: React.PointerEvent) => {
    if (!useCanvasStore.getState().isDrawing) return;
    const ctx = getCtx(canvasRef.current);
    if (!ctx) return;
    ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    ctx.stroke();
  };

  const stopDraw = () => {
    useCanvasStore.getState().setIsDrawing(false);
    if (canvasRef.current) saveToStorage(canvasRef.current);
  };

  return (
    <div className="drawing-canvas">
      <canvas
        ref={canvasRef}
        onPointerDown={startDraw}
        onPointerMove={draw}
        onPointerUp={stopDraw}
        onPointerLeave={stopDraw}
      />
    </div>
  );
}
