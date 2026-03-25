import { useState, useEffect, useRef } from 'react';
import { getFiles, downloadFile, uploadFile, deleteFile } from '../api';
import UserMenu from '../components/UserMenu';
import ThemeToggle from '../components/ThemeToggle';
import { useToast, ToastContainer } from '../components/Toast';
import './Drive.css';

const IconFolder = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>;
const IconFile = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>;
const IconUpload = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>;
const IconShare = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>;
const IconDownload = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;
const IconTrash = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>;
const IconMenu = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>;
const IconX = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;

/* Nav icons */
const IconFiles = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>;
const IconClock = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const IconStar = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
const IconUsers = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const IconHardDrive = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="12" x2="2" y2="12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" y1="16" x2="6.01" y2="16"/><line x1="10" y1="16" x2="10.01" y2="16"/></svg>;
const IconDots = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>;
const IconChevron = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>;

export default function Drive() {
  const [files, setFiles] = useState([]);
  const [folders, setFolders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [confirmModal, setConfirmModal] = useState({ open: false, fileId: null });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState('all');
  const [currentFolderId, setCurrentFolderId] = useState(null);
  const [breadcrumbs, setBreadcrumbs] = useState([]);
  const [contextMenu, setContextMenu] = useState(null);
  const [previewFile, setPreviewFile] = useState(null);
  const [uploadQueue, setUploadQueue] = useState([]);
  const fileInputRef = useRef(null);
  const { toasts, addToast, removeToast } = useToast();

  useEffect(() => {
    loadFiles(activeView, currentFolderId);
  }, [activeView, currentFolderId]);

  async function loadFiles(view, folderId) {
    setLoading(true);
    try {
      const data = await getFiles(view, folderId);
      setFiles(data.files || []);
      setFolders(data.folders || []);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const navigateToFolder = (folder) => {
    if (folder) {
      setCurrentFolderId(folder.id);
      setBreadcrumbs([...breadcrumbs, folder]);
    } else {
      setCurrentFolderId(null);
      setBreadcrumbs([]);
    }
    setActiveView('all');
  };

  const navigateBack = (index) => {
    if (index === -1) {
      navigateToFolder(null);
    } else {
      const newBreadcrumbs = breadcrumbs.slice(0, index + 1);
      const target = newBreadcrumbs[newBreadcrumbs.length - 1];
      setCurrentFolderId(target.id);
      setBreadcrumbs(newBreadcrumbs);
    }
  };

  const handleDownload = async (file) => {
    try {
      await downloadFile(file.id, file.name);
      addToast(`Downloading ${file.name}`, 'success');
    } catch (err) {
      addToast('Failed to download file', 'error');
    }
  };

  const handleDelete = async (fileId) => {
    try {
      await deleteFile(fileId);
      setFiles(files.filter(f => f.id !== fileId));
      addToast('File deleted', 'success');
    } catch (err) {
      addToast('Delete failed', 'error');
    }
    setConfirmModal({ open: false, fileId: null });
  };

  const handleUpload = async (e) => {
    const filesArray = Array.from(e.target.files);
    if (filesArray.length === 0) return;

    for (const file of filesArray) {
      const queueId = Math.random().toString(36).substring(7);
      setUploadQueue(prev => [...prev, { id: queueId, name: file.name, progress: 0 }]);
      
      try {
        // Simple progress simulation for UX
        const interval = setInterval(() => {
          setUploadQueue(prev => prev.map(item => 
            item.id === queueId ? { ...item, progress: Math.min(item.progress + 10, 90) } : item
          ));
        }, 200);

        await uploadFile(file, currentFolderId);
        
        clearInterval(interval);
        setUploadQueue(prev => prev.filter(item => item.id !== queueId));
        addToast(`${file.name} uploaded successfully!`, 'success');
        loadFiles(activeView, currentFolderId);
      } catch (err) {
        addToast(`Upload failed for ${file.name}: ` + err.message, 'error');
        setUploadQueue(prev => prev.filter(item => item.id !== queueId));
      }
    }
    
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleCreateFolder = async () => {
    const name = prompt('Enter folder name:');
    if (!name) return;
    try {
      await createFolder(name, currentFolderId);
      addToast('Folder created', 'success');
      loadFiles(activeView, currentFolderId);
    } catch (err) {
      addToast('Failed to create folder', 'error');
    }
  };

  const handleToggleStar = async (item, type) => {
    try {
      if (type === 'file') {
        await toggleFileStar(item.id);
      } else {
        await toggleFolderStar(item.id);
      }
      loadFiles(activeView, currentFolderId);
    } catch (err) {
      addToast('Failed to toggle star', 'error');
    }
  };

  const onContextMenu = (e, item, type) => {
    e.preventDefault();
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      item,
      type
    });
  };

  const closeContextMenu = () => setContextMenu(null);

  const formatSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const VIEW_TITLES = {
    all: 'All Files',
    recent: 'Recent Files',
    starred: 'Starred',
    shared: 'Shared with Me',
    team: 'Team Drive',
  };

  const VIEW_DESCS = {
    all: "Manage and organize your organization's assets.",
    recent: 'Files you opened recently.',
    starred: 'Your important bookmarked files.',
    shared: 'Files others have shared with you.',
    team: 'Collaborative team storage.',
  };

  return (
    <div className="drive-container">
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

      <aside className={`drive-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-top-row">
          <div className="drive-logo">
            <div className="logo-box"><IconFolder /></div>
            <span>CiveHub Drive</span>
          </div>
          <button className="sidebar-close-btn" onClick={() => setSidebarOpen(false)}><IconX /></button>
        </div>
        
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleUpload} 
          style={{ display: 'none' }} 
          multiple
        />
        <div className="sidebar-actions">
          <button className="btn-upload" onClick={() => fileInputRef.current?.click()}>
            <IconUpload /> Upload
          </button>
          <button className="btn-new-folder" onClick={handleCreateFolder}>
            <IconFolder /> New Folder
          </button>
        </div>

        <nav className="drive-nav">
          <div className="nav-group">
            <label>My Files</label>
            <button className={`nav-item ${activeView === 'all' ? 'active' : ''}`} onClick={() => { setActiveView('all'); setSidebarOpen(false); }}>
              <IconFiles /> All Files
            </button>
            <button className={`nav-item ${activeView === 'recent' ? 'active' : ''}`} onClick={() => { setActiveView('recent'); setSidebarOpen(false); }}>
              <IconClock /> Recent
            </button>
            <button className={`nav-item ${activeView === 'starred' ? 'active' : ''}`} onClick={() => { setActiveView('starred'); setSidebarOpen(false); }}>
              <IconStar /> Starred
            </button>
          </div>
          <div className="nav-group">
            <label>Shared</label>
            <button className={`nav-item ${activeView === 'shared' ? 'active' : ''}`} onClick={() => { setActiveView('shared'); setSidebarOpen(false); }}>
              <IconUsers /> Shared with me
            </button>
            <button className={`nav-item ${activeView === 'team' ? 'active' : ''}`} onClick={() => { setActiveView('team'); setSidebarOpen(false); }}>
              <IconHardDrive /> Team Drive
            </button>
          </div>
        </nav>

        <div className="storage-info">
          <div className="storage-text">
            <span>Storage</span>
            <span>Free Tier</span>
          </div>
          <div className="storage-bar">
            <div className="storage-fill" style={{ width: '0%' }} />
          </div>
          <p>0 MB of 500 MB used</p>
          <p style={{ fontSize: '0.7rem', color: 'var(--muted)', marginTop: '0.25rem' }}>
            Starter: 5 GB · Enterprise: 15 GB
          </p>
        </div>
      </aside>

      <main className="drive-main">
        <header className="drive-header">
          <div className="header-left">
            <button className="hamburger-btn" onClick={() => setSidebarOpen(true)}>
              <IconMenu />
            </button>
            <div className="search-wrap">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" placeholder="Search files, folders..." />
            </div>
          </div>
          <div className="header-actions">
            <ThemeToggle />
            <UserMenu />
          </div>
        </header>

        <div className="drive-content" onClick={closeContextMenu}>
          <div className="content-intro">
            <div className="title-row">
              <h1>{VIEW_TITLES[activeView]}</h1>
              <div className="breadcrumb-nav">
                <button onClick={() => navigateBack(-1)}>Drive</button>
                {breadcrumbs.map((b, i) => (
                  <span key={b.id}>
                    <IconChevron />
                    <button onClick={() => navigateBack(i)}>{b.name}</button>
                  </span>
                ))}
              </div>
            </div>
            <p>{VIEW_DESCS[activeView]}</p>
          </div>

          {loading ? (
            <div className="drive-loading">Loading your files...</div>
          ) : error ? (
            <div className="drive-error">
              <div className="error-icon">⚠️</div>
              <p>Error: {error}</p>
              <button className="retry-btn" onClick={loadFiles}>Try Again</button>
            </div>
          ) : files.length === 0 ? (
            <div className="drive-empty">
              <div className="empty-icon"><IconFolder /></div>
              <h3>No files yet</h3>
              <p>Upload your first file to get started</p>
              <button className="btn-upload-inline" onClick={() => fileInputRef.current?.click()}>
                <IconUpload /> Upload File
              </button>
            </div>
          ) : (
            <div className="file-grid">
              {folders.map(folder => (
                <div 
                  key={folder.id} 
                  className={`file-card folder-card ${folder.isStarred ? 'starred' : ''}`}
                  onContextMenu={(e) => onContextMenu(e, folder, 'folder')}
                  onDoubleClick={() => navigateToFolder(folder)}
                >
                  <div className="file-icon">
                    <IconFolder />
                  </div>
                  <div className="file-details">
                    <h3 title={folder.name}>{folder.name}</h3>
                    <div className="file-meta">
                      <span>Folder</span>
                    </div>
                  </div>
                  <button className="card-menu-btn" onClick={(e) => onContextMenu(e, folder, 'folder')}>
                    <IconDots />
                  </button>
                </div>
              ))}
              {files.map(file => (
                <div 
                  key={file.id} 
                  className={`file-card ${file.isStarred ? 'starred' : ''}`}
                  onContextMenu={(e) => onContextMenu(e, file, 'file')}
                  onClick={() => ['image', 'pdf', 'text', 'video'].some(t => file.mimeType.includes(t)) && setPreviewFile(file)}
                >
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
                  <button className="card-menu-btn" onClick={(e) => onContextMenu(e, file, 'file')}>
                    <IconDots />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {/* Context Menu */}
      {contextMenu && (
        <div 
          className="context-menu"
          style={{ top: contextMenu.y, left: contextMenu.x }}
          onClick={e => e.stopPropagation()}
        >
          <button onClick={() => { handleDownload(contextMenu.item); closeContextMenu(); }}>
            <IconDownload /> Download
          </button>
          <button onClick={() => { handleToggleStar(contextMenu.item, contextMenu.type); closeContextMenu(); }}>
            <IconStar /> {contextMenu.item.isStarred ? 'Unstar' : 'Star'}
          </button>
          <button onClick={() => { 
            const newName = prompt('Enter new name:', contextMenu.item.name);
            if (newName) renameFile(contextMenu.item.id, newName).then(() => loadFiles(activeView, currentFolderId));
            closeContextMenu();
          }}>
            <IconFiles /> Rename
          </button>
          <div className="menu-divider" />
          <button className="menu-danger" onClick={() => { setConfirmModal({ open: true, fileId: contextMenu.item.id }); closeContextMenu(); }}>
            <IconTrash /> Delete
          </button>
        </div>
      )}

      {/* Preview Modal */}
      {previewFile && (
        <div className="preview-overlay" onClick={() => setPreviewFile(null)}>
          <div className="preview-modal" onClick={e => e.stopPropagation()}>
            <div className="preview-header">
              <h3>{previewFile.name}</h3>
              <button onClick={() => setPreviewFile(null)}><IconX /></button>
            </div>
            <div className="preview-body">
              {previewFile.mimeType.includes('image') && <img src={getDownloadUrl(previewFile.id)} alt={previewFile.name} />}
              {previewFile.mimeType.includes('pdf') && <iframe src={getDownloadUrl(previewFile.id)} title="PDF Preview" />}
              {previewFile.mimeType.includes('video') && <video controls src={getDownloadUrl(previewFile.id)} />}
              {previewFile.mimeType.includes('text') && <iframe src={getDownloadUrl(previewFile.id)} title="Text Preview" />}
            </div>
          </div>
        </div>
      )}

      {/* Upload Queue */}
      {uploadQueue.length > 0 && (
        <div className="upload-queue">
          <div className="queue-header">
            <span>Uploading {uploadQueue.length} files</span>
          </div>
          <div className="queue-items">
            {uploadQueue.map(item => (
              <div key={item.id} className="queue-item">
                <div className="queue-info">
                  <span className="queue-name">{item.name}</span>
                  <span className="queue-progress-percent">{item.progress}%</span>
                </div>
                <div className="queue-progress-bar">
                  <div className="queue-progress-fill" style={{ width: `${item.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
