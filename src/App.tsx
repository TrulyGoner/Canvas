import { Toolbar } from './components/toolbar';
import { DrawingCanvas } from './widgets/canvas';
import './App.scss';

function App() {
  return (
    <div className="app">
      <Toolbar />
      <DrawingCanvas />
    </div>
  );
}

export default App
