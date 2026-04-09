import { useState } from 'react';
import { BookOpen, Heart, Calendar, DollarSign, Brain, CheckCircle, Plus, Printer } from 'lucide-react';
import { CATEGORIES } from './utils/constants';
import Header from './components/Header';
import InteractiveWidget from './components/InteractiveWidget';
import DonutChart from './components/DonutChart';
import './styles/global.css';

export default function App() {
  const [theme, setTheme] = useState('light');
  const [view, setView] = useState('login'); 
  const [user, setUser] = useState(null);
  const [selectedModules, setSelectedModules] = useState([]);
  const [widgetData, setWidgetData] = useState({});

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const getCategoryIconAndColor = (moduleId) => {
    for (const cat of CATEGORIES) {
      if (cat.modules.some(m => m.id === moduleId)) {
        let Icon = BookOpen;
        if (cat.id === 'saude') Icon = Heart;
        if (cat.id === 'rotina') Icon = Calendar;
        if (cat.id === 'financas') Icon = DollarSign;
        if (cat.id === 'desenvolvimento') Icon = Brain;
        
        const moduleName = cat.modules.find(m => m.id === moduleId).name;
        return { Icon, color: cat.color, name: moduleName };
      }
    }
    return { Icon: CheckCircle, color: '#6366f1', name: 'Módulo Customizado' };
  };

  const handleAddItem = (moduleId, text) => {
    const newItem = { id: Date.now(), text, completed: false };
    setWidgetData(prev => ({
      ...prev,
      [moduleId]: [...(prev[moduleId] || []), newItem]
    }));
  };

  const handleToggleItem = (moduleId, itemId) => {
    setWidgetData(prev => ({
      ...prev,
      [moduleId]: prev[moduleId].map(item => 
        item.id === itemId ? { ...item, completed: !item.completed } : item
      )
    }));
  };

  const handleDeleteItem = (moduleId, itemId) => {
    setWidgetData(prev => ({
      ...prev,
      [moduleId]: prev[moduleId].filter(item => item.id !== itemId)
    }));
  };

  // --- TELAS (Tudo centralizado aqui por simplicidade) ---

  const LoginView = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
      e.preventDefault();
      setUser({ name: 'Raquel', email });
      const mockModules = ['study_plan', 'habit_tracker', 'daily_plan'];
      setSelectedModules(mockModules);
      setWidgetData({
        'study_plan': [{ id: 1, text: 'Aprender React Hooks', completed: true }, { id: 2, text: 'Entender Context API', completed: true }, { id: 3, text: 'Criar projeto final', completed: false }],
        'habit_tracker': [{ id: 4, text: 'Beber 2L de água', completed: true }, { id: 5, text: 'Dormir 8 horas', completed: false }],
        'daily_plan': [{ id: 6, text: 'Reunião', completed: true }]
      });
      setView('dashboard');
    };

    return (
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <h2>Bem-vindo de volta</h2>
            <p>Acesse seu R2Life</p>
          </div>
          <form onSubmit={handleLogin}>
            <div className="form-group"><label>E-mail</label><input type="email" required placeholder="seu@email.com" value={email} onChange={e => setEmail(e.target.value)} /></div>
            <div className="form-group"><label>Senha</label><input type="password" required placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} /></div>
            <button type="submit" className="btn" style={{ width: '100%', marginTop: '1rem' }}>Entrar</button>
          </form>
          <div className="auth-footer">Não tem uma conta? <span className="auth-link" onClick={() => setView('register')}>Cadastre-se</span></div>
        </div>
      </div>
    );
  };

  const RegisterView = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', confirm: '' });
    const [error, setError] = useState('');

    const handleRegister = (e) => {
      e.preventDefault();
      if (formData.password !== formData.confirm) { setError('As senhas não coincidem!'); return; }
      setUser({ name: formData.name, email: formData.email });
      setView('onboarding');
    };

    return (
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header"><h2>Criar Conta</h2><p>Comece a organizar sua vida</p></div>
          <form onSubmit={handleRegister}>
            <div className="form-group"><label>Nome</label><input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} /></div>
            <div className="form-group"><label>E-mail</label><input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} /></div>
            <div className="form-group"><label>Senha</label><input type="password" required value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} /></div>
            <div className="form-group"><label>Confirme a Senha</label><input type="password" required value={formData.confirm} onChange={e => setFormData({...formData, confirm: e.target.value})} />{error && <span className="error-msg">{error}</span>}</div>
            <button type="submit" className="btn" style={{ width: '100%', marginTop: '1rem' }}>Cadastrar</button>
          </form>
          <div className="auth-footer">Já possui conta? <span className="auth-link" onClick={() => setView('login')}>Faça login</span></div>
        </div>
      </div>
    );
  };

  const OnboardingView = () => {
    const handleToggleModule = (moduleId) => {
      setSelectedModules(prev => prev.includes(moduleId) ? prev.filter(id => id !== moduleId) : [...prev, moduleId]);
    };

    const finishOnboarding = () => {
      if (selectedModules.length === 0) { alert("Por favor, selecione pelo menos uma área."); return; }
      setView('dashboard');
    };

    return (
      <div className="main-content">
        <div className="onboarding-header"><h1>Olá, {user?.name}! O que você quer organizar hoje?</h1><p>Escolha as áreas e funcionalidades.</p></div>
        <div className="category-grid">
          {CATEGORIES.map(category => (
            <div key={category.id} className="category-card">
              <h3 className="category-title" style={{ color: category.color }}>{category.title}</h3>
              <div className="module-list">
                {category.modules.map(mod => (
                  <label key={mod.id} className="module-item">
                    <input type="checkbox" className="module-checkbox" checked={selectedModules.includes(mod.id)} onChange={() => handleToggleModule(mod.id)}/>
                    <span>{mod.name}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '2rem' }}><button className="btn" onClick={finishOnboarding} disabled={selectedModules.length === 0} style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}>Gerar Meu Dashboard <CheckCircle size={20} /></button></div>
      </div>
    );
  };

  const DashboardView = () => {
    return (
      <div className="main-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div><h1>Seu Dashboard Pessoal</h1><p>Módulos escolhidos.</p></div>
          <button className="btn btn-outline" onClick={() => setView('onboarding')}><Plus size={18} /> Editar Módulos</button>
        </div>
        {selectedModules.length === 0 ? (
          <div className="empty-state"><h2>Vazio</h2><button className="btn" onClick={() => setView('onboarding')}>Configurar</button></div>
        ) : (
          <div className="dashboard-grid">
            {selectedModules.map(moduleId => {
              const { Icon, color, name } = getCategoryIconAndColor(moduleId);
              return <InteractiveWidget key={moduleId} moduleId={moduleId} title={name} icon={Icon} color={color} items={widgetData[moduleId] || []} onAddItem={handleAddItem} onToggleItem={handleToggleItem} onDeleteItem={handleDeleteItem} />;
            })}
          </div>
        )}
      </div>
    );
  };

  const ReportView = () => {
    const allItems = Object.values(widgetData).flat();
    const totalItems = allItems.length;
    const completedItems = allItems.filter(item => item.completed);
    const completedCount = completedItems.length;
    const progressPercent = totalItems === 0 ? 0 : Math.round((completedCount / totalItems) * 100);

    const moduleStats = selectedModules.map(moduleId => {
      const items = widgetData[moduleId] || [];
      const total = items.length;
      const completed = items.filter(i => i.completed).length;
      const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
      const meta = getCategoryIconAndColor(moduleId);
      return { id: moduleId, ...meta, total, completed, percent };
    });

    return (
      <div className="main-content">
        <div className="report-header">
          <div><h1>Relatório de Progresso</h1></div>
          <button className="btn btn-outline" onClick={() => window.print()}><Printer size={18} /> Exportar PDF</button>
        </div>
        <div className="stat-grid">
          <div className="stat-box"><div className="stat-number">{totalItems}</div><div className="stat-label">Tarefas</div></div>
          <div className="stat-box"><div className="stat-number">{completedCount}</div><div className="stat-label">Concluídos</div></div>
          <div className="stat-box"><div className="stat-number" style={{ color: progressPercent >= 50 ? '#10b981' : 'var(--primary)' }}>{progressPercent}%</div><div className="stat-label">Taxa</div></div>
        </div>
        <div className="progress-section">
          <h2>Desempenho Analítico</h2>
          <div className="charts-grid">
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Progresso Geral</h3>
              <div className="donut-chart-container"><DonutChart percentage={progressPercent} color={progressPercent >= 50 ? '#10b981' : 'var(--primary)'} /></div>
            </div>
            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: '1.5rem' }}>Progresso por Área</h3>
              <div className="module-bars">
                {moduleStats.map(mod => (
                  <div key={mod.id} className="module-bar-row">
                    <div className="module-bar-header"><span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><mod.Icon size={14} color={mod.color} /> {mod.name}</span><span>{mod.completed} / {mod.total} ({mod.percent}%)</span></div>
                    <div className="module-bar-track"><div className="module-bar-fill" style={{ width: `${mod.percent}%`, backgroundColor: mod.color }}></div></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="progress-section">
          <h2>🏆 Histórico</h2>
          {completedItems.length === 0 ? (
            <div className="empty-state" style={{ padding: '2rem' }}><p>Nenhum item concluído ainda.</p></div>
          ) : (
            <ul className="learned-list">
              {completedItems.map(item => <li key={item.id} className="learned-item"><CheckCircle size={20} /><span>{item.text}</span></li>)}
            </ul>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className={`app-container ${theme === 'dark' ? 'dark-theme' : ''}`}>
      <Header user={user} view={view} setView={setView} theme={theme} toggleTheme={toggleTheme} onLogout={() => { setUser(null); setView('login'); }} />
      {view === 'login' && <LoginView />}
      {view === 'register' && <RegisterView />}
      {view === 'onboarding' && <OnboardingView />}
      {view === 'dashboard' && <DashboardView />}
      {view === 'report' && <ReportView />}
    </div>
  );
}