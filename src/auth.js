const TOKEN_KEY = 'civehub_token';

// Standardized Landing URL discovery: Environment Arg > Hardcoded Prod > Development Fallback
const envLandingUrl = (import.meta.env.VITE_LANDING_URL ?? '').replace(/\/$/, '');
const LANDING_URL = (envLandingUrl && !envLandingUrl.includes('89.117.37.3')) 
  ? envLandingUrl 
  : (window.location.hostname.includes('civehub.com') ? 'https://civehub.com' : 'http://localhost:5174');

// Securely receive token from Landing Hub
if (typeof window !== 'undefined') {
  const landingOrigin = new URL(LANDING_URL).origin;
  window.addEventListener('message', (event) => {
    // Only accept messages from verified origins
    if (event.origin !== landingOrigin && !event.origin.includes('localhost')) return;
    
    if (event.data?.type === 'civehub_token' && event.data.token) {
      console.log('[Auth] Received token from Landing Hub origin:', event.origin);
      localStorage.setItem(TOKEN_KEY, event.data.token);
      window.location.reload();
    } else if (event.data?.type === 'civehub_token_missing') {
      console.warn('[Auth] No token found in Landing Hub');
      redirectToLogin();
    }
  });
}

export function getToken() {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const token = params.get('token');
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
    window.history.replaceState({}, '', window.location.pathname + window.location.hash);
    return token;
  }
  return localStorage.getItem(TOKEN_KEY);
}

export function clearToken() {
  Object.keys(localStorage).forEach(key => {
    if (key.startsWith('civehub_')) localStorage.removeItem(key);
  });
  window.location.href = `${LANDING_URL}/login`;
}

let isSyncing = false;
export function triggerSilentSync() {
  if (getToken() || typeof document === 'undefined' || isSyncing) return;
  isSyncing = true;
  console.log('[Auth] Attempting silent sync with Landing Hub...');
  const iframe = document.createElement('iframe');
  iframe.id = 'civehub-silent-sync';
  iframe.src = `${LANDING_URL}/login?silent=1`;
  iframe.style.display = 'none';
  document.body.appendChild(iframe);
  
  setTimeout(() => {
    if (!getToken()) {
      console.warn('[Auth] Silent sync timed out, redirecting to login');
      redirectToLogin();
    }
  }, 4000);
}

export function requireAuth() {
  const token = getToken();
  if (!token) {
    triggerSilentSync();
    return null;
  }
  return token;
}

export function parseJwtPayload(token) {
  if (!token || typeof token !== 'string') return null;
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const json = atob(base64);
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function getUserFromToken() {
  if (typeof window === 'undefined') return null;
  const token = localStorage.getItem(TOKEN_KEY);
  const payload = parseJwtPayload(token);
  if (!payload || !payload.email) return null;
  return {
    email: payload.email,
    tenant_name: payload.tenant_name || null,
    roles: Array.isArray(payload.roles) ? payload.roles : payload.roles ? (typeof payload.roles === 'string' ? payload.roles.split(',') : [payload.roles]) : [],
  };
}

export function redirectToLogin() {
  const returnUrl = encodeURIComponent(window.location.href);
  window.location.href = `${LANDING_URL}/login?app=drive&redirect=${returnUrl}`;
}
