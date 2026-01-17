import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import './App.css';

function App() {
  return (
    <div className="AppLayout">
      <Header />
      <section className="AppLayout-main">
        <Outlet />
      </section>
      <Footer />
    </div>
  );
}

export default App;