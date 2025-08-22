const Invoice = require('../models/Invoice'); 
const { extractData, dataMap} = require('../services/ocr.service'); 

async function uploadData(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    const { filename: fileName, path: filePath, mimetype: mimeType } = req.file;

    const rawText = await extractData(filePath, fileName);

    const fields = dataMap(rawText);
    const doc = await Invoice.create({
      fileName, filePath, mimeType,
      rawText,
      ...fields,
    });
    res.json({ invoice: doc });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Upload failed' });
  }
}

module.exports = {
  uploadData,
};
