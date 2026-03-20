import { create } from 'zustand';

export type Tool = 'brush' | 'eraser';

const DEFAULT_BRUSH_WIDTH = 10;
const DEFAULT_ERASER_WIDTH = 28;
const DEFAULT_BRUSH_COLOR = '#fff';

interface CanvasStore {
  tool: Tool;
  brushWidth: number;
  eraserWidth: number;
  brushColor: string;
  isDrawing: boolean;
  setTool: (tool: Tool) => void;
  setBrushWidth: (width: number) => void;
  setEraserWidth: (width: number) => void;
  setBrushColor: (color: string) => void;
  setIsDrawing: (value: boolean) => void;
}

export const useCanvasStore = create<CanvasStore>((set) => ({
  tool: 'brush',
  brushWidth: DEFAULT_BRUSH_WIDTH,
  eraserWidth: DEFAULT_ERASER_WIDTH,
  brushColor: DEFAULT_BRUSH_COLOR,
  isDrawing: false,
  setTool: (tool) => set({ tool }),
  setBrushWidth: (brushWidth) => set({ brushWidth }),
  setEraserWidth: (eraserWidth) => set({ eraserWidth }),
  setBrushColor: (brushColor) => set({ brushColor }),
  setIsDrawing: (isDrawing) => set({ isDrawing }),
}));
