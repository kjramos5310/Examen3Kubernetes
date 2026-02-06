import React, { useState, useEffect } from 'react';
import { clienteApi } from '../services/api';

function Clientes() {
    const [clientes, setClientes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingCliente, setEditingCliente] = useState(null);
    const [formData, setFormData] = useState({
        nombres: '',
        identificacion: '',
        email: '',
        telefono: ''
    });
    const [alert, setAlert] = useState(null);

    useEffect(() => {
        loadClientes();
    }, []);

    const loadClientes = async () => {
        try {
            const response = await clienteApi.getAll();
            setClientes(response.data);
        } catch (error) {
            showAlert('Error al cargar clientes', 'error');
        } finally {
            setLoading(false);
        }
    };

    const showAlert = (message, type) => {
        setAlert({ message, type });
        setTimeout(() => setAlert(null), 3000);
    };

    const handleOpenModal = (cliente = null) => {
        if (cliente) {
            setEditingCliente(cliente);
            setFormData({
                nombres: cliente.nombres,
                identificacion: cliente.identificacion,
                email: cliente.email,
                telefono: cliente.telefono || ''
            });
        } else {
            setEditingCliente(null);
            setFormData({
                nombres: '',
                identificacion: '',
                email: '',
                telefono: ''
            });
        }
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditingCliente(null);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingCliente) {
                await clienteApi.update(editingCliente.id, formData);
                showAlert('Cliente actualizado exitosamente', 'success');
            } else {
                await clienteApi.create(formData);
                showAlert('Cliente creado exitosamente', 'success');
            }
            handleCloseModal();
            loadClientes();
        } catch (error) {
            showAlert(error.response?.data?.message || 'Error al guardar cliente', 'error');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Está seguro de eliminar este cliente?')) {
            try {
                await clienteApi.delete(id);
                showAlert('Cliente eliminado exitosamente', 'success');
                loadClientes();
            } catch (error) {
                showAlert('Error al eliminar cliente', 'error');
            }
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
            <div className="page-header">
                <h1 className="page-title">Gestión de Clientes</h1>
                <p className="page-subtitle">Administra los clientes del sistema de seguros</p>
            </div>

            {alert && (
                <div className={`alert alert-${alert.type}`}>
                    {alert.type === 'success' ? '✓' : '✕'} {alert.message}
                </div>
            )}

            <div className="card">
                <div className="card-header">
                    <h2 className="card-title">Lista de Clientes</h2>
                    <button className="btn btn-primary" onClick={() => handleOpenModal()}>
                        ➕ Nuevo Cliente
                    </button>
                </div>

                {clientes.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">👤</div>
                        <p>No hay clientes registrados</p>
                        <button className="btn btn-primary" onClick={() => handleOpenModal()}>
                            Crear primer cliente
                        </button>
                    </div>
                ) : (
                    <div className="table-container">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nombres</th>
                                    <th>Identificación</th>
                                    <th>Email</th>
                                    <th>Teléfono</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {clientes.map((cliente) => (
                                    <tr key={cliente.id}>
                                        <td>{cliente.id}</td>
                                        <td>{cliente.nombres}</td>
                                        <td>{cliente.identificacion}</td>
                                        <td>{cliente.email}</td>
                                        <td>{cliente.telefono || '-'}</td>
                                        <td>
                                            <div className="action-buttons">
                                                <button
                                                    className="btn btn-secondary btn-sm"
                                                    onClick={() => handleOpenModal(cliente)}
                                                >
                                                    ✏️ Editar
                                                </button>
                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => handleDelete(cliente.id)}
                                                >
                                                    🗑️ Eliminar
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {showModal && (
                <div className="modal-overlay" onClick={handleCloseModal}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3 className="modal-title">
                                {editingCliente ? 'Editar Cliente' : 'Nuevo Cliente'}
                            </h3>
                            <button className="modal-close" onClick={handleCloseModal}>
                                ×
                            </button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="form-label">Nombres *</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="nombres"
                                    value={formData.nombres}
                                    onChange={handleChange}
                                    placeholder="Ingrese nombres completos"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Identificación *</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="identificacion"
                                    value={formData.identificacion}
                                    onChange={handleChange}
                                    placeholder="Ingrese número de identificación"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Email *</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="correo@ejemplo.com"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Teléfono</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="telefono"
                                    value={formData.telefono}
                                    onChange={handleChange}
                                    placeholder="Ingrese número de teléfono"
                                />
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                                    Cancelar
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    {editingCliente ? 'Actualizar' : 'Crear'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Clientes;
