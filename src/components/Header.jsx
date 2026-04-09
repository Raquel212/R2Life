import { CheckCircle, BarChart2, Moon, Sun, LogOut } from 'lucide-react';

const Header = ({ user, view, setView, theme, toggleTheme, onLogout }) => {
  if (!user) return null;

  return (
    <nav className="navbar">
      <div className="nav-brand" onClick={() => setView('dashboard')}>
        <CheckCircle color="var(--primary)" /> R2Life
      </div>
      
      <div className="nav-actions">
        <button 
          className="btn-ghost" 
          onClick={() => setView(view === 'report' ? 'dashboard' : 'report')}
          style={{ fontWeight: '600', display: 'flex', gap: '0.5rem', alignItems: 'center' }}
        >
          <BarChart2 size={18} /> {view === 'report' ? 'Dashboard' : 'Relatórios'}
        </button>
        
        <span style={{ fontSize: '0.875rem', fontWeight: '500', marginLeft: '1rem', borderLeft: '1px solid var(--border)', paddingLeft: '1rem' }}>
          {user.name}
        </span>
        
        <button className="btn-ghost" onClick={toggleTheme} title="Alternar Tema" style={{ padding: '0.5rem', borderRadius: '50%' }}>
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        
        <button className="btn-ghost" onClick={onLogout} title="Sair" style={{ padding: '0.5rem', borderRadius: '50%' }}>
          <LogOut size={20} />
        </button>
      </div>
    </nav>
  );
};

export default Header;