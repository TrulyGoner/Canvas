import { useCanvasStore } from '../../entities/canvas';
import type { Tool } from '../../entities/canvas';
import { Icon, IconButton } from '../../shared/ui';
import './toolbar.scss';

const buttons: { id: Tool; icon: string }[] = [
  { id: 'brush', icon: 'brush' },
  { id: 'eraser', icon: 'eraser' },
];

export function Toolbar() {
  const tool = useCanvasStore((s) => s.tool);
  const setTool = useCanvasStore((s) => s.setTool);

  return (
    <div className="toolbar">
      {buttons.map((btn) => (
        <IconButton
          key={btn.id}
          active={tool === btn.id}
          onClick={() => setTool(btn.id)}
        >
          <Icon name={btn.icon} />
        </IconButton>
      ))}
    </div>
  );
}
