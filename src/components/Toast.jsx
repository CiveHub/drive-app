import { useState, useCallback } from 'react';

let toastId = 0;

/**
 * useToast — lightweight in-app toast notification hook.
 * Usage:
 *   const { toasts, addToast, removeToast } = useToast();
 *   addToast('Something went wrong', 'error');
 *   addToast('File uploaded!', 'success');
 *
 * Render <ToastContainer toasts={toasts} removeToast={removeToast} /> in your layout.
 */
export function useToast() {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info', duration = 4000) => {
    const id = ++toastId;
    setToasts(prev => [...prev, { id, message, type }]);
    if (duration > 0) {
      setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), duration);
    }
    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return { toasts, addToast, removeToast };
}

const typeStyles = {
  success: { bg: 'rgba(16, 185, 129, 0.15)', border: 'rgba(16, 185, 129, 0.3)', color: '#10b981', icon: '✓' },
  error:   { bg: 'rgba(239, 68, 68, 0.15)',   border: 'rgba(239, 68, 68, 0.3)',   color: '#ef4444', icon: '✕' },
  warning: { bg: 'rgba(245, 158, 11, 0.15)',  border: 'rgba(245, 158, 11, 0.3)',  color: '#f59e0b', icon: '⚠' },
  info:    { bg: 'rgba(46, 49, 255, 0.15)',    border: 'rgba(46, 49, 255, 0.3)',   color: '#2e31ff', icon: 'ℹ' },
};

export function ToastContainer({ toasts, removeToast }) {
  if (!toasts.length) return null;

  return (
    <div style={{
      position: 'fixed', top: '1.5rem', right: '1.5rem', zIndex: 9999,
      display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: '400px',
    }}>
      {toasts.map(t => {
        const s = typeStyles[t.type] || typeStyles.info;
        return (
          <div key={t.id} style={{
            background: s.bg, border: `1px solid ${s.border}`,
            borderRadius: '12px', padding: '0.85rem 1.25rem',
            display: 'flex', alignItems: 'center', gap: '0.75rem',
            backdropFilter: 'blur(12px)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            animation: 'toastSlideIn 0.3s ease-out',
            cursor: 'pointer', color: 'var(--text, #fff)',
          }} onClick={() => removeToast(t.id)}>
            <span style={{
              width: '28px', height: '28px', borderRadius: '8px',
              background: s.color, color: '#fff', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              fontWeight: 'bold', fontSize: '0.85rem', flexShrink: 0,
            }}>{s.icon}</span>
            <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{t.message}</span>
          </div>
        );
      })}
      <style>{`
        @keyframes toastSlideIn {
          from { opacity: 0; transform: translateX(40px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
