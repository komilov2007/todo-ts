import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { TodoContex } from './context/TodoContext.tsx';

createRoot(document.getElementById('root')!).render(
  <TodoContex>
    <App />
  </TodoContex>
);
