const mongoose = require('mongoose');

const InvoiceSchema = new mongoose.Schema({
  fileName: { type: String },
  filePath: { type: String },
  mimeType: { type: String },

  rawText: { type: String },

  invoiceNumber: { type: String, required: true },
  invoiceDate: { type: Date, required: true },
  customerName: { type: String, required: true },
  currency: { type: String, default: 'INR' },
  totalAmount: { type: Number, required: true },

  summary: { type: String },
}, { timestamps: true });

const Invoice = mongoose.model('Invoice', InvoiceSchema);

module.exports = Invoice;
