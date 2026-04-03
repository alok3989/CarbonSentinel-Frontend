import React from 'react';
import { User, Key } from 'lucide-react';

const Settings = () => {
  return (
    <div className="dashboard-content" style={{ maxWidth: '800px', margin: '0 auto' }}>
       <div className="card" style={{ marginBottom: '24px' }}>
         <h3 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
            <User size={20} /> User Profile
         </h3>
         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginTop: '24px' }}>
            <div>
               <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '8px' }}>Full Name</label>
               <input type="text" defaultValue="Sarah Chen" className="search-input" style={{ width: '100%', padding: '10px 16px', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }} />
            </div>
            <div>
               <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '8px' }}>Corporate Entity</label>
               <input type="text" defaultValue="Global Corp. Ltd" disabled className="search-input" style={{ width: '100%', padding: '10px 16px', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-secondary)' }} />
            </div>
            <div>
               <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '8px' }}>Email Address</label>
               <input type="email" defaultValue="sarah.chen@globalcorp.com" className="search-input" style={{ width: '100%', padding: '10px 16px', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }} />
            </div>
         </div>
       </div>

       <div className="card">
         <h3 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
            <Key size={20} /> Developer API Keys
         </h3>
         <div style={{ marginTop: '24px' }}>
            <p className="text-muted" style={{ marginBottom: '16px', fontSize: '0.875rem' }}>Use these keys to authenticate Server-to-Server requests.</p>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '16px' }}>
               <input type="password" value="sk_live_1234567890abcdef" readOnly className="search-input" style={{ flex: 1, padding: '10px 16px', border: '1px dashed var(--border-color)', borderRadius: 'var(--radius-md)', fontFamily: 'monospace' }} />
               <button className="badge" style={{ backgroundColor: 'var(--text-primary)', color: 'var(--bg-secondary)', cursor: 'pointer', border: 'none', padding: '10px 16px' }}>Reveal</button>
            </div>
            <button className="badge" style={{ backgroundColor: 'var(--bg-sidebar)', color: 'var(--text-inverse)', cursor: 'pointer', border: 'none', padding: '8px 16px', gap: '8px' }}>
               + Generate New Key
            </button>
         </div>
       </div>

    </div>
  );
};

export default Settings;
