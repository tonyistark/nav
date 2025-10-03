import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Leads from './pages/Leads';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/leads" replace />} />
            <Route path="/leads" element={<Leads />} />
            <Route path="/applications" element={<div className="placeholder">Applications - Coming Soon</div>} />
            <Route path="/chat" element={<div className="placeholder">Chat - Coming Soon</div>} />
            <Route path="/accounting" element={<div className="placeholder">Accounting - Coming Soon</div>} />
            <Route path="/reporting" element={<div className="placeholder">Reporting - Coming Soon</div>} />
            <Route path="/marketing" element={<div className="placeholder">Marketing - Coming Soon</div>} />
            <Route path="/muse" element={<div className="placeholder">Muse - Coming Soon</div>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
