import { useRef, useEffect, useCallback, type RefObject } from 'react';
import { useCanvasStore } from '../../entities/canvas';
import { STORAGE_KEY } from '../../shared/constants';

function getCtx(canvas: HTMLCanvasElement | null) {
  return canvas?.getContext('2d') ?? null;
}

function restoreImage(canvas: HTMLCanvasElement, dataUrl: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const ctx = getCtx(canvas);
      if (ctx) ctx.drawImage(img, 0, 0);
      resolve();
    };
    img.onerror = () => resolve();
    img.src = dataUrl;
  });
}

function saveToStorage(canvas: HTMLCanvasElement) {
  localStorage.setItem(STORAGE_KEY, canvas.toDataURL());
}

export function useDrawing(canvasRef: RefObject<HTMLCanvasElement | null>) {
  const isDrawingRef = useRef(false);
  const tool = useCanvasStore((s) => s.tool);
  const brushWidth = useCanvasStore((s) => s.brushWidth);
  const eraserWidth = useCanvasStore((s) => s.eraserWidth);
  const brushColor = useCanvasStore((s) => s.brushColor);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let debounceTimer: ReturnType<typeof setTimeout>;
    let cancelled = false;

    const initCanvas = async () => {
      const parent = canvas.parentElement!;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;

      const data = localStorage.getItem(STORAGE_KEY);
      if (data) await restoreImage(canvas, data);
    };

    const handleResize = () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(async () => {
        if (cancelled) return;
        const data = canvas.toDataURL();
        const parent = canvas.parentElement!;
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
        await restoreImage(canvas, data);
      }, 150);
    };

    initCanvas();
    window.addEventListener('resize', handleResize);

    return () => {
      cancelled = true;
      clearTimeout(debounceTimer);
      window.removeEventListener('resize', handleResize);
    };
  }, [canvasRef]);

  const startDraw = useCallback(
    (e: React.PointerEvent) => {
      isDrawingRef.current = true;
      const ctx = getCtx(canvasRef.current);
      if (!ctx) return;

      ctx.beginPath();
      ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (tool === 'eraser') {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.lineWidth = eraserWidth;
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = brushColor;
        ctx.lineWidth = brushWidth;
      }
    },
    [canvasRef, tool, brushWidth, eraserWidth, brushColor],
  );

  const draw = useCallback(
    (e: React.PointerEvent) => {
      if (!isDrawingRef.current) return;
      const ctx = getCtx(canvasRef.current);
      if (!ctx) return;
      ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
      ctx.stroke();
    },
    [canvasRef],
  );

  const stopDraw = useCallback(() => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    if (canvasRef.current) saveToStorage(canvasRef.current);
  }, [canvasRef]);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = getCtx(canvas);
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    saveToStorage(canvas);
  }, [canvasRef]);

  return { startDraw, draw, stopDraw, clearCanvas };
}
