const axios = require('axios');

async function generateSummary({ invoiceNumber, invoiceDate, customerName, totalAmount, currency = 'INR' }) {
  const COHERE_API_KEY = process.env.COHERE_API_KEY;
  if (!COHERE_API_KEY) throw new Error('COHERE_API_KEY missing');

  const dateStr = new Date(invoiceDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  const amountStr = new Intl.NumberFormat('en-IN', { style: 'currency', currency }).format(totalAmount);
  const prompt = `Write a single concise sentence summary : "Invoice <INV> dated <DD Mon YYYY> for <Customer> totals <CurrencySymbol>Amount."\nData: ${JSON.stringify({ invoiceNumber, dateStr, customerName, amountStr })}`;


  const res = await axios.post('https://api.cohere.ai/v1/generate', {
    model: 'command',
    prompt,
    max_tokens: 60,
    temperature: 0.2,
  }, {
    headers: {
      Authorization: `Bearer ${COHERE_API_KEY}`,
      'Content-Type': 'application/json',
    },
  });

  const text = res?.data?.generations?.[0]?.text?.trim();
  if (!text) throw new Error('Failed to get summary from Cohere');
  return text.replace(/^["']|["']$/g, ''); // strip quotes if any
}

// Export the function in CommonJS format
module.exports = { generateSummary };
