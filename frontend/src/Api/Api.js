import axios from 'axios';

const API_BASE = 'https://backend-invoice-1.onrender.com/api';

export async function uploadFile(file) {
  const form = new FormData();
  form.append('file', file);
  const res = await axios.post(`${API_BASE}/upload`, form, { headers: { 'Content-Type': 'multipart/form-data' } });
  return res.data.invoice;
}

export async function getInvoice(id) {
  const res = await axios.get(`${API_BASE}/invoices/${id}`);
  return res.data.invoice;
}

export async function updateInvoice(id, payload) {
  const res = await axios.put(`${API_BASE}/invoices/${id}`, payload);
  return res.data.invoice;
}

export async function createSummary(id) {
  const res = await axios.post(`${API_BASE}/invoices/${id}/summary`);
  return res.data;
}
