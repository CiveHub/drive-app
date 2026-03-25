const API_URL = import.meta.env.VITE_GATEWAY_URL || 'http://localhost:3000';

function getHeaders() {
  const token = localStorage.getItem('civehub_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
  };
}

export async function getFiles(view = 'all', folderId = null) {
  const query = new URLSearchParams({ view });
  if (folderId) query.append('folderId', folderId);
  
  const res = await fetch(`${API_URL}/api/drive/files?${query.toString()}`, {
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch files');
  return res.json();
}

export async function createFolder(name, parentId = null) {
  const res = await fetch(`${API_URL}/api/drive/folders`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ name, parentId }),
  });
  if (!res.ok) throw new Error('Failed to create folder');
  return res.json();
}

export async function renameFile(fileId, name) {
  const res = await fetch(`${API_URL}/api/drive/files/${fileId}`, {
    method: 'PATCH',
    headers: getHeaders(),
    body: JSON.stringify({ name }),
  });
  if (!res.ok) throw new Error('Rename failed');
  return res.json();
}

export async function moveFile(fileId, folderId) {
  const res = await fetch(`${API_URL}/api/drive/files/${fileId}`, {
    method: 'PATCH',
    headers: getHeaders(),
    body: JSON.stringify({ folderId }),
  });
  if (!res.ok) throw new Error('Move failed');
  return res.json();
}

export async function toggleFileStar(fileId) {
  const res = await fetch(`${API_URL}/api/drive/files/${fileId}/star`, {
    method: 'POST',
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Toggle star failed');
  return res.json();
}

export async function toggleFolderStar(folderId) {
  const res = await fetch(`${API_URL}/api/drive/folders/${folderId}/star`, {
    method: 'POST',
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Toggle star failed');
  return res.json();
}

export function getDownloadUrl(fileId) {
  return `${API_URL}/api/drive/files/${fileId}/download`;
}

export async function downloadFile(fileId, fileName) {
  const token = localStorage.getItem('civehub_token');
  const res = await fetch(getDownloadUrl(fileId), {
    headers: {
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    },
  });
  if (!res.ok) throw new Error('Download failed');
  
  const blob = await res.blob();
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export async function uploadFile(file) {
  const token = localStorage.getItem('civehub_token');
  const formData = new FormData();
  formData.append('file', file);

  const res = await fetch(`${API_URL}/api/drive/files/upload`, {
    method: 'POST',
    headers: {
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    },
    body: formData,
  });
  if (!res.ok) throw new Error('Upload failed');
  return res.json();
}

export async function deleteFile(fileId) {
  const res = await fetch(`${API_URL}/api/drive/files/${fileId}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Delete failed');
  return res.json();
}
