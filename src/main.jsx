import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, Routes, Route } from 'react-router-dom';
import App from './App.jsx';
import Home from './pages/Home.jsx';

const container = document.getElementById('root');
if (container) {
  const root = ReactDOM.createRoot(container);
  root.render(
    <React.StrictMode>
      <HashRouter>
        <Routes>
          {/* App es el Layout que contiene el Outlet */}
          <Route path="/" element={<App />}>
            {/* Home se renderiza en el Outlet por defecto */}
            <Route index element={<Home />} />
          </Route>
        </Routes>
      </HashRouter>
    </React.StrictMode>
  );
}