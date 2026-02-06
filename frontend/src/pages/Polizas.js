import React, { useState, useEffect } from 'react';
import { polizaApi, clienteApi, planApi } from '../services/api';

function Polizas() {
    const [polizas, setPolizas] = useState([]);
    const [clientes, setClientes] = useState([]);
    const [planes, setPlanes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingPoliza, setEditingPoliza] = useState(null);
    const [formData, setFormData] = useState({
        numeroPoliza: '',
        fechaInicio: '',
        fechaFin: '',
        primaMensual: '',
        estado: 'ACTIVA',
        clienteId: '',
        planSeguroId: ''
    });
    const [alert, setAlert] = useState(null);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [polizasRes, clientesRes, planesRes] = await Promise.all([
                polizaApi.getAll(),
                clienteApi.getAll(),
                planApi.getAll()
            ]);
            setPolizas(polizasRes.data);
            setClientes(clientesRes.data);
            setPlanes(planesRes.data);
        } catch (error) {
            showAlert('Error al cargar datos', 'error');
        } finally {
            setLoading(false);
        }
    };

    const showAlert = (message, type) => {
        setAlert({ message, type });
        setTimeout(() => setAlert(null), 3000);
    };

    const generatePolizaNumber = () => {
        const year = new Date().getFullYear();
        const random = Math.floor(Math.random() * 100000).toString().padStart(5, '0');
        return `POL-${year}-${random}`;
    };

    const handleOpenModal = (poliza = null) => {
        if (poliza) {
            setEditingPoliza(poliza);
            setFormData({
                numeroPoliza: poliza.numeroPoliza,
                fechaInicio: poliza.fechaInicio,
                fechaFin: poliza.fechaFin,
                primaMensual: poliza.primaMensual,
                estado: poliza.estado,
                clienteId: poliza.clienteId,
                planSeguroId: poliza.planSeguroId
            });
        } else {
            setEditingPoliza(null);
            const today = new Date().toISOString().split('T')[0];
            const nextYear = new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0];
            setFormData({
                numeroPoliza: generatePolizaNumber(),
                fechaInicio: today,
                fechaFin: nextYear,
                primaMensual: '',
                estado: 'ACTIVA',
                clienteId: clientes.length > 0 ? clientes[0].id : '',
                planSeguroId: planes.length > 0 ? planes[0].id : ''
            });
        }
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditingPoliza(null);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });

        // Auto-calculate prima mensual when plan changes
        if (name === 'planSeguroId' && value) {
            const selectedPlan = planes.find(p => p.id === parseInt(value));
            if (selectedPlan) {
                setFormData(prev => ({
                    ...prev,
                    planSeguroId: value,
                    primaMensual: selectedPlan.primaBase
                }));
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const dataToSend = {
            ...formData,
            primaMensual: parseFloat(formData.primaMensual),
            clienteId: parseInt(formData.clienteId),
            planSeguroId: parseInt(formData.planSeguroId)
        };

        try {
            if (editingPoliza) {
                await polizaApi.update(editingPoliza.id, dataToSend);
                showAlert('Póliza actualizada exitosamente', 'success');
            } else {
                await polizaApi.create(dataToSend);
                showAlert('Póliza emitida exitosamente', 'success');
            }
            handleCloseModal();
            loadData();
        } catch (error) {
            showAlert(error.response?.data || 'Error al guardar póliza', 'error');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Está seguro de eliminar esta póliza?')) {
            try {
                await polizaApi.delete(id);
                showAlert('Póliza eliminada exitosamente', 'success');
                loadData();
            } catch (error) {
                showAlert('Error al eliminar póliza', 'error');
            }
        }
    };

    const formatCurrency = (value) => {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0
        }).format(value);
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('es-CO');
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
                <h1 className="page-title">Gestión de Pólizas</h1>
                <p className="page-subtitle">Emite y administra las pólizas de seguro</p>
            </div>

            {alert && (
                <div className={`alert alert-${alert.type}`}>
                    {alert.type === 'success' ? '✓' : '✕'} {alert.message}
                </div>
            )}

            {(clientes.length === 0 || planes.length === 0) && (
                <div className="alert alert-error">
                    ⚠️ Para emitir pólizas necesitas al menos un cliente y un plan de seguro registrados.
                </div>
            )}

            <div className="card">
                <div className="card-header">
                    <h2 className="card-title">Lista de Pólizas</h2>
                    <button
                        className="btn btn-primary"
                        onClick={() => handleOpenModal()}
                        disabled={clientes.length === 0 || planes.length === 0}
                    >
                        ➕ Nueva Póliza
                    </button>
                </div>

                {polizas.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">🛡️</div>
                        <p>No hay pólizas emitidas</p>
                        {clientes.length > 0 && planes.length > 0 && (
                            <button className="btn btn-primary" onClick={() => handleOpenModal()}>
                                Emitir primera póliza
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="table-container">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>N° Póliza</th>
                                    <th>Cliente</th>
                                    <th>Plan</th>
                                    <th>Prima Mensual</th>
                                    <th>Vigencia</th>
                                    <th>Estado</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {polizas.map((poliza) => (
                                    <tr key={poliza.id}>
                                        <td><strong>{poliza.numeroPoliza}</strong></td>
                                        <td>
                                            <div>
                                                <div>{poliza.clienteNombres || `Cliente #${poliza.clienteId}`}</div>
                                                <small style={{ color: 'var(--text-muted)' }}>
                                                    {poliza.clienteIdentificacion}
                                                </small>
                                            </div>
                                        </td>
                                        <td>
                                            <div>
                                                <div>{poliza.planNombre || `Plan #${poliza.planSeguroId}`}</div>
                                                <small style={{ color: 'var(--text-muted)' }}>
                                                    {poliza.planTipo}
                                                </small>
                                            </div>
                                        </td>
                                        <td>{formatCurrency(poliza.primaMensual)}</td>
                                        <td>
                                            <div>
                                                <div>{formatDate(poliza.fechaInicio)}</div>
                                                <small style={{ color: 'var(--text-muted)' }}>
                                                    al {formatDate(poliza.fechaFin)}
                                                </small>
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`badge ${poliza.estado === 'ACTIVA' ? 'badge-success' : 'badge-danger'}`}>
                                                {poliza.estado}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="action-buttons">
                                                <button
                                                    className="btn btn-secondary btn-sm"
                                                    onClick={() => handleOpenModal(poliza)}
                                                >
                                                    ✏️ Editar
                                                </button>
                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => handleDelete(poliza.id)}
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
                                {editingPoliza ? 'Editar Póliza' : 'Emitir Nueva Póliza'}
                            </h3>
                            <button className="modal-close" onClick={handleCloseModal}>
                                ×
                            </button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="form-label">Número de Póliza *</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="numeroPoliza"
                                    value={formData.numeroPoliza}
                                    onChange={handleChange}
                                    required
                                    readOnly={!editingPoliza}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Cliente *</label>
                                <select
                                    className="form-control"
                                    name="clienteId"
                                    value={formData.clienteId}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Seleccione un cliente</option>
                                    {clientes.map((cliente) => (
                                        <option key={cliente.id} value={cliente.id}>
                                            {cliente.nombres} - {cliente.identificacion}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Plan de Seguro *</label>
                                <select
                                    className="form-control"
                                    name="planSeguroId"
                                    value={formData.planSeguroId}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Seleccione un plan</option>
                                    {planes.map((plan) => (
                                        <option key={plan.id} value={plan.id}>
                                            {plan.nombre} ({plan.tipo}) - {formatCurrency(plan.primaBase)}/mes
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Fecha Inicio *</label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        name="fechaInicio"
                                        value={formData.fechaInicio}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Fecha Fin *</label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        name="fechaFin"
                                        value={formData.fechaFin}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Prima Mensual (COP) *</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        name="primaMensual"
                                        value={formData.primaMensual}
                                        onChange={handleChange}
                                        placeholder="50000"
                                        min="0"
                                        step="0.01"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Estado *</label>
                                    <select
                                        className="form-control"
                                        name="estado"
                                        value={formData.estado}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="ACTIVA">ACTIVA</option>
                                        <option value="CANCELADA">CANCELADA</option>
                                    </select>
                                </div>
                            </div>

                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                                    Cancelar
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    {editingPoliza ? 'Actualizar' : 'Emitir Póliza'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Polizas;
