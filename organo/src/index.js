import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';


const root = ReactDOM.createRoot(document.getElementById('root'));
// Método do React para renderizar toda a tela
root.render(
  <React.StrictMode>
    {/* Comentário: Aqui é realizada a chamada a App.js */}
    <App />
  </React.StrictMode>
);


