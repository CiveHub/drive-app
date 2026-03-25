import { useState, useEffect, useRef } from 'react';
import { getFiles, downloadFile, uploadFile, deleteFile } from '../api';
import UserMenu from '../components/UserMenu';
import ThemeToggle from '../components/ThemeToggle';
import './Drive.css';

const IconFolder = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>;
const IconFile = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>;
const IconUpload = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>;
const IconShare = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>;
const IconDownload = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;
const IconTrash = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>;

export default function Drive() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    loadFiles();
  }, []);

  async function loadFiles() {
    setLoading(true);
    try {
      const data = await getFiles();
      setFiles(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const handleDownload = async (file) => {
    try {
      await downloadFile(file.id, file.name);
    } catch (err) {
      alert('Failed to download file');
    }
  };

  const handleDelete = async (fileId) => {
    if (!confirm('Are you sure you want to delete this file?')) return;
    try {
      await deleteFile(fileId);
      setFiles(files.filter(f => f.id !== fileId));
    } catch (err) {
      alert('Delete failed');
    }
  };

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      await uploadFile(file);
      loadFiles(); // Refresh list
    } catch (err) {
      alert('Upload failed: ' + err.message);
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const formatSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="drive-container">
      <aside className="drive-sidebar">
        <div className="drive-logo">
          <div className="logo-box"><IconFolder /></div>
          <span>CiveHub Drive</span>
        </div>
        
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleUpload} 
          style={{ display: 'none' }} 
        />
        <button className="btn-upload" onClick={() => fileInputRef.current?.click()}>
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
            <ThemeToggle />
            <UserMenu />
          </div>
        </header>

        <div className="drive-content">
          <div className="content-intro">
            <h1>All Files</h1>
            <p>Manage and organize your organization's assets.</p>
          </div>

          {loading ? (
            <div className="drive-loading">Loading your files...</div>
          ) : error ? (
            <div className="drive-error">Error: {error}</div>
          ) : (
            <div className="file-grid">
              {files.map(file => (
                <div key={file.id} className="file-card">
                  <div className="file-icon">
                    <IconFile />
                    <span className="file-ext">{file.name.split('.').pop().toUpperCase()}</span>
                  </div>
                  <div className="file-details">
                    <h3 title={file.name}>{file.name}</h3>
                    <div className="file-meta">
                      <span>{formatSize(file.size)}</span>
                      <span className="dot" />
                      <span>{new Date(file.updatedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="file-actions">
                    <button title="Download" onClick={() => handleDownload(file)}>
                      <IconDownload />
                    </button>
                    <button title="Delete" className="btn-delete" onClick={() => handleDelete(file.id)}>
                      <IconTrash />
                    </button>
                    <button title="Share"><IconShare /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
