import React, { useState, useEffect } from 'react';
import { planApi } from '../services/api';

const TIPOS_PLAN = ['VIDA', 'AUTO', 'SALUD'];

function Planes() {
    const [planes, setPlanes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingPlan, setEditingPlan] = useState(null);
    const [formData, setFormData] = useState({
        nombre: '',
        tipo: 'VIDA',
        primaBase: '',
        coberturaMax: ''
    });
    const [alert, setAlert] = useState(null);

    useEffect(() => {
        loadPlanes();
    }, []);

    const loadPlanes = async () => {
        try {
            const response = await planApi.getAll();
            setPlanes(response.data);
        } catch (error) {
            showAlert('Error al cargar planes', 'error');
        } finally {
            setLoading(false);
        }
    };

    const showAlert = (message, type) => {
        setAlert({ message, type });
        setTimeout(() => setAlert(null), 3000);
    };

    const handleOpenModal = (plan = null) => {
        if (plan) {
            setEditingPlan(plan);
            setFormData({
                nombre: plan.nombre,
                tipo: plan.tipo,
                primaBase: plan.primaBase,
                coberturaMax: plan.coberturaMax
            });
        } else {
            setEditingPlan(null);
            setFormData({
                nombre: '',
                tipo: 'VIDA',
                primaBase: '',
                coberturaMax: ''
            });
        }
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditingPlan(null);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const dataToSend = {
            ...formData,
            primaBase: parseFloat(formData.primaBase),
            coberturaMax: parseFloat(formData.coberturaMax)
        };

        try {
            if (editingPlan) {
                await planApi.update(editingPlan.id, dataToSend);
                showAlert('Plan actualizado exitosamente', 'success');
            } else {
                await planApi.create(dataToSend);
                showAlert('Plan creado exitosamente', 'success');
            }
            handleCloseModal();
            loadPlanes();
        } catch (error) {
            showAlert(error.response?.data?.message || 'Error al guardar plan', 'error');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Está seguro de eliminar este plan?')) {
            try {
                await planApi.delete(id);
                showAlert('Plan eliminado exitosamente', 'success');
                loadPlanes();
            } catch (error) {
                showAlert('Error al eliminar plan', 'error');
            }
        }
    };

    const getTipoBadgeClass = (tipo) => {
        switch (tipo) {
            case 'VIDA': return 'badge-success';
            case 'AUTO': return 'badge-info';
            case 'SALUD': return 'badge-warning';
            default: return 'badge-info';
        }
    };

    const formatCurrency = (value) => {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0
        }).format(value);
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
                <h1 className="page-title">Gestión de Planes de Seguro</h1>
                <p className="page-subtitle">Administra los planes disponibles para los clientes</p>
            </div>

            {alert && (
                <div className={`alert alert-${alert.type}`}>
                    {alert.type === 'success' ? '✓' : '✕'} {alert.message}
                </div>
            )}

            <div className="card">
                <div className="card-header">
                    <h2 className="card-title">Lista de Planes</h2>
                    <button className="btn btn-success" onClick={() => handleOpenModal()}>
                        ➕ Nuevo Plan
                    </button>
                </div>

                {planes.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">📋</div>
                        <p>No hay planes de seguro registrados</p>
                        <button className="btn btn-success" onClick={() => handleOpenModal()}>
                            Crear primer plan
                        </button>
                    </div>
                ) : (
                    <div className="table-container">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nombre</th>
                                    <th>Tipo</th>
                                    <th>Prima Base</th>
                                    <th>Cobertura Máx.</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {planes.map((plan) => (
                                    <tr key={plan.id}>
                                        <td>{plan.id}</td>
                                        <td>{plan.nombre}</td>
                                        <td>
                                            <span className={`badge ${getTipoBadgeClass(plan.tipo)}`}>
                                                {plan.tipo}
                                            </span>
                                        </td>
                                        <td>{formatCurrency(plan.primaBase)}</td>
                                        <td>{formatCurrency(plan.coberturaMax)}</td>
                                        <td>
                                            <div className="action-buttons">
                                                <button
                                                    className="btn btn-secondary btn-sm"
                                                    onClick={() => handleOpenModal(plan)}
                                                >
                                                    ✏️ Editar
                                                </button>
                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => handleDelete(plan.id)}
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
                                {editingPlan ? 'Editar Plan' : 'Nuevo Plan de Seguro'}
                            </h3>
                            <button className="modal-close" onClick={handleCloseModal}>
                                ×
                            </button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="form-label">Nombre del Plan *</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="nombre"
                                    value={formData.nombre}
                                    onChange={handleChange}
                                    placeholder="Ej: Plan Básico Vida"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Tipo de Plan *</label>
                                <select
                                    className="form-control"
                                    name="tipo"
                                    value={formData.tipo}
                                    onChange={handleChange}
                                    required
                                >
                                    {TIPOS_PLAN.map((tipo) => (
                                        <option key={tipo} value={tipo}>
                                            {tipo}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Prima Base (COP) *</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        name="primaBase"
                                        value={formData.primaBase}
                                        onChange={handleChange}
                                        placeholder="50000"
                                        min="0"
                                        step="0.01"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Cobertura Máxima (COP) *</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        name="coberturaMax"
                                        value={formData.coberturaMax}
                                        onChange={handleChange}
                                        placeholder="100000000"
                                        min="0"
                                        step="0.01"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                                    Cancelar
                                </button>
                                <button type="submit" className="btn btn-success">
                                    {editingPlan ? 'Actualizar' : 'Crear'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Planes;
