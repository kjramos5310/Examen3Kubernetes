import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Clientes from './pages/Clientes';
import Planes from './pages/Planes';
import Polizas from './pages/Polizas';

function App() {
    return (
        <Router>
            <div className="app">
                <header className="header">
                    <div className="header-content">
                        <NavLink to="/" className="logo">
                            <div className="logo-icon">🛡️</div>
                            <span className="logo-text">SegurosPro</span>
                        </NavLink>
                        <nav className="nav">
                            <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end>
                                Dashboard
                            </NavLink>
                            <NavLink to="/clientes" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                                Clientes
                            </NavLink>
                            <NavLink to="/planes" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                                Planes
                            </NavLink>
                            <NavLink to="/polizas" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                                Pólizas
                            </NavLink>
                        </nav>
                    </div>
                </header>

                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/clientes" element={<Clientes />} />
                        <Route path="/planes" element={<Planes />} />
                        <Route path="/polizas" element={<Polizas />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
