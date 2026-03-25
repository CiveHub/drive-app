import { useState, useRef, useEffect } from 'react';
import { 
  LayoutGrid, 
  BarChart3, 
  Users, 
  PieChart, 
  BookOpen, 
  ShieldCheck, 
  MessageSquare, 
  Mail, 
  Briefcase,
  HardDrive,
  Settings,
  User as UserIcon,
  LogOut,
  ChevronDown
} from 'lucide-react';
import { getUserFromToken, clearToken } from '../auth';

const APPS = [
  { id: 'workspace', name: 'Hub', icon: LayoutGrid, url: 'https://civehub.com', color: '#6366f1' },
  { id: 'crm', name: 'CRM', icon: BarChart3, url: 'https://crm.civehub.com', color: '#3b82f6' },
  { id: 'hr', name: 'HR', icon: Users, url: 'https://hr.civehub.com', color: '#10b981' },
  { id: 'finance', name: 'Finance', icon: PieChart, url: 'https://finance.civehub.com', color: '#f59e0b' },
  { id: 'accounts', name: 'Accounts', icon: BookOpen, url: 'https://accounts.civehub.com', color: '#8b5cf6' },
  { id: 'control', name: 'Control', icon: ShieldCheck, url: 'https://control.civehub.com', color: '#ef4444' },
  { id: 'chat', name: 'Chat', icon: MessageSquare, url: 'https://chat.civehub.com', color: '#06b6d4' },
  { id: 'mail', name: 'Mail', icon: Mail, url: 'https://mail.civehub.com', color: '#ec4899' },
  { id: 'projects', name: 'Projects', icon: Briefcase, url: 'https://projects.civehub.com', color: '#f97316' },
  { id: 'drive', name: 'Drive', icon: HardDrive, url: 'https://drive.civehub.com', color: '#14b8a6' },
];

export default function UserMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const user = getUserFromToken();

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!user) return null;

  return (
    <div className="user-menu-container" ref={menuRef}>
      <button className="user-menu-trigger" onClick={() => setIsOpen(!isOpen)}>
        <div className="avatar-circle">
          {user.email.charAt(0).toUpperCase()}
        </div>
        <div className="user-info-brief">
          <span className="user-name-small">{user.email.split('@')[0]}</span>
          <ChevronDown size={14} className={`chevron ${isOpen ? 'open' : ''}`} />
        </div>
      </button>

      {isOpen && (
        <div className="user-menu-dropdown">
          <div className="dropdown-section user-profile-section">
            <div className="profile-header">
              <div className="avatar-large">{user.email.charAt(0).toUpperCase()}</div>
              <div className="profile-text">
                <span className="profile-email">{user.email}</span>
                <span className="profile-tenant">{user.tenant_name || 'CiveHub Org'}</span>
              </div>
            </div>
            <div className="profile-actions">
              <a href="https://accounts.civehub.com/profile" className="menu-item">
                <UserIcon size={16} /> My Profile
              </a>
              <a href="https://accounts.civehub.com/settings" className="menu-item">
                <Settings size={16} /> Settings
              </a>
            </div>
          </div>

          <div className="dropdown-section app-launcher-section">
            <label>Applications</label>
            <div className="app-grid">
              {APPS.map(app => (
                <a key={app.id} href={app.url} className="app-item">
                  <div className="app-icon-box" style={{ background: `${app.color}15`, color: app.color }}>
                    <app.icon size={20} />
                  </div>
                  <span>{app.name}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="dropdown-footer">
            <button onClick={clearToken} className="logout-btn">
              <LogOut size={16} /> Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
