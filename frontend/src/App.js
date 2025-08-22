import React, { useState } from 'react'
import InvoiceEdit from './Components/InvoiceEdit';
import DataUpload from './Components/DataUpload';


const App = () => {
    const [invoice, setInvoice] = useState(null);
    const [loading, setLoading] = useState(false);
  return (
    <div>
       <div className="max-w-3xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-6">Invoice OCR + AI Summary</h1>
            {!invoice ? (
              <DataUpload onUploaded={setInvoice} loading={loading} setLoading={setLoading} />
            ) : (
              <InvoiceEdit invoice={invoice} onChange={setInvoice} />
            )}
          </div>
    </div>
  )
}

export default App
