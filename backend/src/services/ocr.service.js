const axios = require('axios');
const formData = require('form-data');
const fs = require('fs');

// Extract text from image using OCR (OCR.Space API)
async function extractData(filePath, fileName) {
  const apiKey = process.env.OCRSPACE_API_KEY;  // Make sure to set your OCRSpace API key
  if (!apiKey) throw new Error('OCRSPACE_API_KEY is missing.');

  const form = new formData();
  form.append('file', fs.createReadStream(filePath), { filename: fileName });

  try {
    const response = await axios.post('https://api.ocr.space/parse/image', form, {
      headers: { apikey: apiKey, ...form.getHeaders() },
    });

    const parsedResults = response.data.ParsedResults;
    if (!parsedResults || parsedResults.length === 0) {
      throw new Error('No text detected in the image.');
    }

    return parsedResults[0].ParsedText;  // Returning raw text extracted
  } catch (error) {
    throw new Error('OCR Error: ' + error.message);
  }
}

// Map extracted text to invoice fields (Invoice number, Date, Customer, and Amount)
function dataMap(rawText) {
  const cleanedText = rawText
    .replace(/\r/g, '')
    .replace(/\t/g, ' ')
    .replace(/\s{2,}/g, ' ')  // Clean extra spaces
    .trim();

  // Extract invoice number
  const invMatch = cleanedText.match(/invoice\s*(?:no\.?|number|#)\s*[:\-]?\s*([A-Za-z0-9\-\/]+)/i);
  const invoiceNumber = invMatch ? invMatch[1] : 'UNKNOWN';

  // Extract date (simplified)
  const dateMatch = cleanedText.match(/(\d{1,2}[\/\-\. ]\d{1,2}[\/\-\. ]\d{2,4})/);
  const invoiceDate = dateMatch ? new Date(dateMatch[0]) : new Date();

  // Extract customer name (simplified)
  const customerMatch = cleanedText.match(/customer\s*[:\-]?\s*(.+)/i);
  const customerName = customerMatch ? customerMatch[1].split(/\n|invoice|date|total/i)[0].trim() : 'Unknown Customer';

  // Extract total amount (simplified)
  const totalMatch = cleanedText.match(/total\s*(?:amount)?\s*[:\-]?\s*₹?\s*([\d,]+(?:\.\d{1,2})?)/i);
  const totalAmount = totalMatch ? parseFloat(totalMatch[1].replace(/,/g, '')) : 0;

  return {
    invoiceNumber,
    invoiceDate,
    customerName,
    totalAmount,
  };
}

module.exports = { extractData, dataMap };
