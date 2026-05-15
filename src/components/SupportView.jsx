import React from 'react';
import { Mail, MessageSquare, FileText, PhoneCall } from 'lucide-react';

const SupportView = () => {
  return (
    <div style={{ padding: '2rem 3rem', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: '700', color: 'var(--accent-primary)', marginBottom: '8px' }}>Compliance Support</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Need help with risk analysis rules or API integration? We are here to assist.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
        <div style={{ padding: '24px', backgroundColor: 'var(--bg-panel)', borderRadius: '12px', border: '1px solid var(--border-color)', textAlign: 'center', cursor: 'pointer' }}>
          <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--bg-base)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto' }}>
            <MessageSquare size={24} color="var(--accent-primary)" />
          </div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '8px' }}>Live Chat</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Connect with a compliance expert instantly.</p>
        </div>

        <div style={{ padding: '24px', backgroundColor: 'var(--bg-panel)', borderRadius: '12px', border: '1px solid var(--border-color)', textAlign: 'center', cursor: 'pointer' }}>
          <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--bg-base)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto' }}>
            <FileText size={24} color="var(--accent-primary)" />
          </div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '8px' }}>Documentation</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Browse API docs and risk modeling logic.</p>
        </div>
      </div>

      <div style={{ backgroundColor: 'var(--bg-panel)', padding: '30px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '20px' }}>Submit a Ticket</h3>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} onSubmit={(e) => e.preventDefault()}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Issue Type</label>
            <select style={{ padding: '10px 14px', borderRadius: '6px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-base)', outline: 'none' }}>
              <option>API Integration</option>
              <option>Risk False Positive</option>
              <option>Billing</option>
              <option>Other</option>
            </select>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Subject</label>
            <input type="text" placeholder="Brief summary of the issue..." style={{ padding: '10px 14px', borderRadius: '6px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-base)', outline: 'none' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Description</label>
            <textarea rows="4" placeholder="Detailed explanation..." style={{ padding: '10px 14px', borderRadius: '6px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-base)', outline: 'none', resize: 'vertical' }}></textarea>
          </div>

          <button style={{ marginTop: '10px', padding: '12px 20px', backgroundColor: 'var(--accent-primary)', color: 'white', border: 'none', borderRadius: '6px', fontWeight: '500', cursor: 'pointer' }}>
            Submit Ticket
          </button>
        </form>
      </div>
    </div>
  );
};

export default SupportView;
