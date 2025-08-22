const Invoice = require('../models/Invoice');
const { generateSummary } = require('../services/summary.service');

function validatesData(data) {
  const errors = [];
  if (!data.invoiceNumber) errors.push('Invoice number is required.');
  if (!data.invoiceDate || isNaN(new Date(data.invoiceDate))) errors.push('Invalid invoice date.');
  if (!data.customerName) errors.push('Customer name is required.');
  if (data.currency && typeof data.currency !== 'string') errors.push('Invalid currency.');
  if (isNaN(Number(data.totalAmount))) errors.push('Invalid total amount.');
  return errors;
}


async function editInvoice(req, res) {
  const errors = validatesData(req.body);
  if (errors.length) return res.status(400).json({ error: errors.join(', ') });

  try {
    const updatedInvoice = await Invoice.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedInvoice) return res.status(404).json({ error: 'Invoice not found' });

    res.json({ invoice: updatedInvoice });
  } catch (err) {
    res.status(400).json({ error: 'Error updating invoice' });
  }
}

async function getdataInvoice(req, res) {
  try {
    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) return res.status(404).json({ error: 'Invoice not found' });

    res.json({ invoice });
  } catch (err) {
    res.status(400).json({ error: 'Invalid invoice ID' });
  }
}

async function createdataSummary(req, res) {
  try {
    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) return res.status(404).json({ error: 'Invoice not found' });

    const summary = await generateSummary(invoice);
    invoice.summary = summary;
    await invoice.save();

    res.json({ summary, invoice });
  } catch (err) {
    res.status(500).json({ error: 'Error generating summary' });
  }
}

module.exports = { editInvoice, getdataInvoice, createdataSummary };
