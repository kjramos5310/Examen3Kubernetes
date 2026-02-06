import React, { useState, useEffect } from 'react';
import { clienteApi, planApi, polizaApi } from '../services/api';

function Dashboard() {
    const [stats, setStats] = useState({
        clientes: 0,
        planes: 0,
        polizas: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        try {
            const [clientesRes, planesRes, polizasRes] = await Promise.all([
                clienteApi.getAll().catch(() => ({ data: [] })),
                planApi.getAll().catch(() => ({ data: [] })),
                polizaApi.getAll().catch(() => ({ data: [] }))
            ]);

            setStats({
                clientes: clientesRes.data.length,
                planes: planesRes.data.length,
                polizas: polizasRes.data.length
            });
        } catch (error) {
            console.error('Error loading stats:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div>
            <div className="welcome-section">
                <h1>¡Bienvenido al Sistema de Pólizas!</h1>
                <p>Gestiona clientes, planes de seguro y pólizas desde un solo lugar.</p>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon clientes">👤</div>
                    <div className="stat-content">
                        <h3>{stats.clientes}</h3>
                        <p>Clientes Registrados</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon planes">📋</div>
                    <div className="stat-content">
                        <h3>{stats.planes}</h3>
                        <p>Planes de Seguro</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon polizas">🛡️</div>
                    <div className="stat-content">
                        <h3>{stats.polizas}</h3>
                        <p>Pólizas Emitidas</p>
                    </div>
                </div>
            </div>

            <div className="card">
                <div className="card-header">
                    <h2 className="card-title">Acciones Rápidas</h2>
                </div>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <a href="/clientes" className="btn btn-primary">
                        ➕ Nuevo Cliente
                    </a>
                    <a href="/planes" className="btn btn-success">
                        ➕ Nuevo Plan
                    </a>
                    <a href="/polizas" className="btn btn-secondary">
                        ➕ Nueva Póliza
                    </a>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
