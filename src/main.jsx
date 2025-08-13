import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { StrictMode } from 'react';
import { ExpenseProvider } from './assets/Components/ExpenseContext'; // Import your ExpenseProvider

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Wrap your App component with ExpenseProvider */}
    <ExpenseProvider>
      <App />
    </ExpenseProvider>
  </StrictMode>,
);