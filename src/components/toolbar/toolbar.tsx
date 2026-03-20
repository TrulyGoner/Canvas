import { useCanvasStore } from '../../entities/canvas';
import type { Tool } from '../../entities/canvas';
import { Icon, IconButton } from '../../shared/ui';
import './toolbar.scss';

const tools: { id: Tool; icon: string }[] = [
  { id: 'brush', icon: 'brush' },
  { id: 'eraser', icon: 'eraser' },
];

interface ToolbarProps {
  onClear?: () => void;
}

export function Toolbar({ onClear }: ToolbarProps) {
  const tool = useCanvasStore((s) => s.tool);
  const setTool = useCanvasStore((s) => s.setTool);

  return (
    <div className="toolbar">
      {tools.map((btn) => (
        <IconButton
          key={btn.id}
          active={tool === btn.id}
          onClick={() => setTool(btn.id)}
        >
          <Icon name={btn.icon} />
        </IconButton>
      ))}
      {onClear && (
        <IconButton onClick={onClear}>
          <Icon name="trash" />
        </IconButton>
      )}
    </div>
  );
}
