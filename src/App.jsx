import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="content-area">
        {/* Aquí es donde se renderizará Home o cualquier otra página */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default App;