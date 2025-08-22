import React, { useRef } from 'react';
import { uploadFile } from '../Api/Api';

const DataUpload = ({ onUploaded, loading, setLoading }) => {
  const inputRef = useRef(null);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    try {
      const invoice = await uploadFile(file);
      onUploaded(invoice);
    } catch (e) {
      alert(e?.response?.data?.error || e.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border-2 border-dashed rounded-2xl p-10 text-center bg-white">
      <p className="mb-3">Upload an invoice (PDF/JPG/PNG)</p>
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,image/*"
        onChange={handleFile}
        className="hidden"
      />
      <button
        onClick={() => inputRef.current?.click()}
        disabled={loading}
        className="px-4 py-2 bg-black text-white rounded-xl disabled:opacity-60"
      >
        {loading ? 'Uploading…' : 'Choose File'}
      </button>
    </div>
  );
}

export default DataUpload;
