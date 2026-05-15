import React from 'react';
import { UploadCloud, Cpu } from 'lucide-react';
import { generateMockScanResponse } from '../utils/mockData';

const ScannerView = ({ setExtractedResult, setActiveView }) => {
  const [isHovering, setIsHovering] = React.useState(false);
  const [file, setFile] = React.useState(null);
  const [isScanning, setIsScanning] = React.useState(false);
  const fileInputRef = React.useRef(null);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsHovering(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleProcessScan = async () => {
    if (!file) return;
    setIsScanning(true);

    const formData = new FormData();
    formData.append('document', file);

    try {
      // Use VITE_API_URL environment variable, defaulting to localhost if not found
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
      const res = await fetch(`${API_URL}/api/kyb/process`, {
        method: 'POST',
        body: formData
      });

      const response = await res.json();
      
      setIsScanning(false);
      setExtractedResult(response.validationResult);
      setActiveView('result');
    } catch (err) {
      console.error("Backend connection failed:", err);
      setIsScanning(false);
      alert("Failed to connect to the Enterprise Backend Engine.");
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', paddingTop: '4rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: '700', color: 'var(--accent-primary)', marginBottom: '8px' }}>Case Management: Upload</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Ingest unstructured corporate documents for verification.</p>
      </div>

      <div 
        onClick={() => !file && !isScanning && fileInputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setIsHovering(true); }}
        onDragLeave={() => setIsHovering(false)}
        onDrop={handleDrop}
        style={{
          border: `2px dashed ${isHovering ? 'var(--accent-secondary)' : 'var(--border-color)'}`,
          backgroundColor: isHovering ? 'var(--bg-elevated)' : 'var(--bg-panel)',
          borderRadius: '12px',
          padding: '5rem 2rem',
          textAlign: 'center',
          transition: 'all 0.2s',
          cursor: !file ? 'pointer' : 'default'
        }}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          style={{ display: 'none' }} 
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              setFile(e.target.files[0]);
            }
          }} 
        />
        {!file ? (
          <div>
            <UploadCloud size={48} color="var(--text-muted)" style={{ marginBottom: '16px' }} />
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>Drag & Drop Documents</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Supports PDF, JPG, PNG up to 20MB</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ padding: '16px', background: 'var(--bg-base)', borderRadius: '8px', border: '1px solid var(--border-color)', marginBottom: '20px' }}>
                <span style={{ fontWeight: '600' }}>{file.name}</span>
            </div>
            
            {!isScanning ? (
              <button 
                onClick={handleProcessScan}
                style={{
                  padding: '12px 24px', backgroundColor: 'var(--accent-primary)', color: 'white',
                  border: 'none', borderRadius: '6px', fontWeight: '500', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: '8px'
                }}
              >
                <Cpu size={18} /> Run Verification Pipeline
              </button>
            ) : (
              <span style={{ color: 'var(--accent-secondary)', fontWeight: '500' }}>System scanning and validating...</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ScannerView;
