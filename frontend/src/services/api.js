import axios from 'axios';

const CLIENTE_API = process.env.REACT_APP_CLIENTE_API || 'http://localhost:8081/api/clientes';
const PLAN_API = process.env.REACT_APP_PLAN_API || 'http://localhost:8082/api/planes';
const POLIZA_API = process.env.REACT_APP_POLIZA_API || 'http://localhost:8083/api/polizas';

// Cliente API
export const clienteApi = {
    getAll: () => axios.get(CLIENTE_API),
    getById: (id) => axios.get(`${CLIENTE_API}/${id}`),
    create: (data) => axios.post(CLIENTE_API, data),
    update: (id, data) => axios.put(`${CLIENTE_API}/${id}`, data),
    delete: (id) => axios.delete(`${CLIENTE_API}/${id}`),
};

// Plan Seguro API
export const planApi = {
    getAll: () => axios.get(PLAN_API),
    getById: (id) => axios.get(`${PLAN_API}/${id}`),
    create: (data) => axios.post(PLAN_API, data),
    update: (id, data) => axios.put(`${PLAN_API}/${id}`, data),
    delete: (id) => axios.delete(`${PLAN_API}/${id}`),
};

// Poliza API
export const polizaApi = {
    getAll: () => axios.get(POLIZA_API),
    getById: (id) => axios.get(`${POLIZA_API}/${id}`),
    create: (data) => axios.post(POLIZA_API, data),
    update: (id, data) => axios.put(`${POLIZA_API}/${id}`, data),
    delete: (id) => axios.delete(`${POLIZA_API}/${id}`),
};
