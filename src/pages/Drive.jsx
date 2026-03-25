import { useState } from 'react';
import './Drive.css';

const IconFolder = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>;
const IconFile = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>;
const IconUpload = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>;
const IconShare = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>;

export default function Drive() {
  const [files] = useState([
    { id: 1, name: 'Brand_Guidelines.pdf', size: '4.2 MB', type: 'PDF', date: '2026-03-20' },
    { id: 2, name: 'Project_Alpha_Specs.docx', size: '1.1 MB', type: 'DOCX', date: '2026-03-21' },
    { id: 3, name: 'Q1_Financials.xlsx', size: '840 KB', type: 'XLSX', date: '2026-03-24' },
    { id: 4, name: 'Landing_Mockup_v2.png', size: '12.5 MB', type: 'IMAGE', date: '2026-03-25' },
  ]);

  return (
    <div className="drive-container">
      <aside className="drive-sidebar">
        <div className="drive-logo">
          <div className="logo-box"><IconFolder /></div>
          <span>CiveHub Drive</span>
        </div>
        
        <button className="btn-upload">
          <IconUpload /> Upload File
        </button>

        <nav className="drive-nav">
          <div className="nav-group">
            <label>My Files</label>
            <button className="nav-item active">All Files</button>
            <button className="nav-item">Recent</button>
            <button className="nav-item">Starred</button>
          </div>
          <div className="nav-group">
            <label>Shared</label>
            <button className="nav-item">Shared with me</button>
            <button className="nav-item">Team Drive</button>
          </div>
        </nav>

        <div className="storage-info">
          <div className="storage-text">
            <span>Storage</span>
            <span>75% used</span>
          </div>
          <div className="storage-bar">
            <div className="storage-fill" style={{ width: '75%' }} />
          </div>
          <p>3.7 GB of 5 GB used</p>
        </div>
      </aside>

      <main className="drive-main">
        <header className="drive-header">
          <div className="search-wrap">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="text" placeholder="Search files, folders..." />
          </div>
          <div className="header-actions">
            <div className="user-avatar">DR</div>
          </div>
        </header>

        <div className="drive-content">
          <div className="content-intro">
            <h1>All Files</h1>
            <p>Manage and organize your organization's assets.</p>
          </div>

          <div className="file-grid">
            {files.map(file => (
              <div key={file.id} className="file-card">
                <div className="file-icon">
                  <IconFile />
                  <span className="file-ext">{file.type}</span>
                </div>
                <div className="file-details">
                  <h3 title={file.name}>{file.name}</h3>
                  <div className="file-meta">
                    <span>{file.size}</span>
                    <span className="dot" />
                    <span>{file.date}</span>
                  </div>
                </div>
                <div className="file-actions">
                  <button title="Share"><IconShare /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
