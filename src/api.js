const API_URL = import.meta.env.VITE_GATEWAY_URL || 'http://localhost:3000';

function getHeaders() {
  const token = localStorage.getItem('civehub_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
  };
}

export async function getFiles() {
  const res = await fetch(`${API_URL}/api/drive/files`, {
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch files');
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
