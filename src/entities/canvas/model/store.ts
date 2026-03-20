import { create } from 'zustand';

export type Tool = 'brush' | 'eraser';

interface CanvasStore {
  tool: Tool;
  isDrawing: boolean;
  setTool: (tool: Tool) => void;
  setIsDrawing: (value: boolean) => void;
}

export const useCanvasStore = create<CanvasStore>((set) => ({
  tool: 'brush',
  isDrawing: false,
  setTool: (tool) => set({ tool }),
  setIsDrawing: (isDrawing) => set({ isDrawing }),
}));
