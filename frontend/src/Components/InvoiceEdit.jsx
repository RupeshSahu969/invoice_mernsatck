import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { updateInvoice, createSummary } from '../Api/Api';

const InvoiceEdit = ({ invoice, onChange }) => {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      invoiceNumber: invoice.invoiceNumber || '',
      invoiceDate: invoice.invoiceDate ? invoice.invoiceDate.substring(0,10) : '',
      customerName: invoice.customerName || '',
      currency: invoice.currency || 'INR',
      totalAmount: invoice.totalAmount || 0,
    }
  });
  const [saving, setSaving] = useState(false);
  const [summarizing, setSummarizing] = useState(false);
  const [summary, setSummary] = useState(invoice.summary || '');
  const [message, setMessage] = useState('');  
  const [messageType, setMessageType] = useState('');  

  const onSubmit = async (data) => {
    setSaving(true);
    setMessage('');  
    try {
      const updated = await updateInvoice(invoice._id, {
        ...data,
        totalAmount: Number(data.totalAmount),
      });
      onChange(updated);
      setMessage('Invoice saved successfully!');
      setMessageType('success'); 
    } catch (e) {
      setMessage(e?.response?.data?.error || e.message);
      setMessageType('error'); 
    } finally {
      setSaving(false);
    }
  };

  const onSummary = async () => {
    setSummarizing(true);
    setMessage('');  
    try {
      const res = await createSummary(invoice._id);
      setSummary(res.summary);
      onChange(res.invoice);
      setMessage('Summary generated successfully!');
      setMessageType('success'); 
    } catch (e) {
      setMessage(e?.response?.data?.error || e.message);
      setMessageType('error'); 
    } finally {
      setSummarizing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white p-6 rounded-2xl shadow">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1">
          <span className="text-sm">Invoice Number</span>
          <input className="border rounded-lg p-2" {...register('invoiceNumber', { required: true })} />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-sm">Date</span>
          <input type="date" className="border rounded-lg p-2" {...register('invoiceDate', { required: true })} />
        </label>
        <label className="flex flex-col gap-1 md:col-span-2">
          <span className="text-sm">Customer Name</span>
          <input className="border rounded-lg p-2" {...register('customerName', { required: true })} />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-sm">Currency</span>
          <input className="border rounded-lg p-2" {...register('currency')} />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-sm">Total Amount</span>
          <input className="border rounded-lg p-2" type="number" step="0.01" {...register('totalAmount', { required: true })} />
        </label>
      </div>

      <div className="flex gap-2">
        <button type="submit" disabled={saving} className="px-4 py-2 bg-black text-white rounded-xl disabled:opacity-60">
          {saving ? 'Saving…' : 'Save'}
        </button>
        <button type="button" onClick={onSummary} disabled={summarizing} className="px-4 py-2 bg-indigo-600 text-white rounded-xl disabled:opacity-60">
          {summarizing ? 'Summarizing…' : 'Confirm & Get AI Summary'}
        </button>
      </div>

      
      {message && (
        <div className={`mt-4 p-4 rounded-xl ${messageType === 'success' ? 'bg-green-100' : 'bg-red-100'}`}>
          <div className={`text-sm ${messageType === 'success' ? 'text-green-700' : 'text-red-700'}`}>
            {message}
          </div>
        </div>
      )}

      
      {summary && (
        <div className="mt-4 p-4 bg-gray-100 rounded-xl">
          <div className="text-sm text-gray-600 mb-1">AI Summary</div>
          <div className="font-medium">{summary}</div>
        </div>
      )}
    </form>
  );
}

export default InvoiceEdit;
