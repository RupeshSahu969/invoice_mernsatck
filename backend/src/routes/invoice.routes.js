const express = require('express');
const { editInvoice, getdataInvoice, createdataSummary } = require('../controllers/invoice.controller'); // Changed to require

const router = express.Router();
router.get('/invoices/:id', getdataInvoice);
router.put('/invoices/:id', editInvoice);
router.post('/invoices/:id/summary', createdataSummary);


module.exports = router;
