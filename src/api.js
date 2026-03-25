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
