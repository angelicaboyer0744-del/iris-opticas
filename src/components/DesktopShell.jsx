import { NavLink, useNavigate } from 'react-router-dom';
import { Logo, Avatar, Switch } from './ui/index';
import { Home, Calendar, Eye, Box, Cart, Coin, Users, Shop, Cog, Bell, ChevDown } from './ui/Icons';
import { useApp, useOptica } from '../store/AppContext';

export default function DesktopShell({ active, children }) {
  const { state, dispatch } = useApp();
  const optica = useOptica();
  const navigate = useNavigate();
  const user = state.equipo.find(u => u.id === state.session?.userId) || state.equipo[0];

  const nav = [
    { k: 'Inicio',     path: '/inicio',     icon: <Home size={16} /> },
    { k: 'Agenda',     path: '/agenda',     icon: <Calendar size={16} /> },
    { k: 'Pacientes',  path: '/pacientes',  icon: <Users size={16} /> },
    { k: 'Fórmulas',   path: '/formulas',   icon: <Eye size={16} /> },
    { k: 'Inventario', path: '/inventario', icon: <Box size={16} /> },
    { k: 'Ventas',     path: '/ventas',     icon: <Cart size={16} /> },
    { k: 'Cuadre',     path: '/cuadre',     icon: <Coin size={16} /> },
  ];

  return (
    <div style={{ width:'100vw', height:'100vh', display:'grid', gridTemplateColumns:'232px 1fr', background:'var(--ir-bg)', overflow:'hidden' }}>
      {/* Sidebar */}
      <aside style={{ borderRight:'1px solid var(--ir-line)', padding:'16px 14px', display:'flex', flexDirection:'column', gap:14, background:'var(--ir-surface)', overflow:'hidden' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'4px 4px' }}>
          <Logo />
          <button className="ir-ibtn sm"><Bell size={14} /></button>
        </div>

        {/* Store switcher */}
        <button
          className="ir-card flat"
          onClick={() => navigate('/opticas')}
          style={{ padding:'10px 12px', display:'flex', alignItems:'center', gap:10, border:'1px solid var(--ir-line)', background:'var(--ir-surface-2)', cursor:'pointer', textAlign:'left', borderRadius:12 }}
        >
          <span style={{ width:28, height:28, borderRadius:8, background:'var(--ir-primary)', color:'white', display:'inline-flex', alignItems:'center', justifyContent:'center', fontSize:11, fontWeight:800, flexShrink:0 }}>
            {optica?.logo || 'IR'}
          </span>
          <div style={{ minWidth:0, flex:1 }}>
            <div style={{ fontSize:13, fontWeight:700, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{optica?.nombre || 'Iris'}</div>
            <div style={{ fontSize:11, color:'var(--ir-ink-3)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{optica?.sede || 'Punto principal'}</div>
          </div>
          <ChevDown size={14} style={{ color:'var(--ir-ink-3)', flexShrink:0 }} />
        </button>

        <nav style={{ display:'flex', flexDirection:'column', gap:2, flex:1, overflow:'auto' }}>
          <div className="micro" style={{ padding:'4px 8px', marginTop:4 }}>Gestión</div>
          {nav.map(n => (
            <NavLink key={n.k} to={n.path}
              className={({ isActive }) => `ir-rail-item ${isActive ? 'active' : ''}`}
              style={{ textDecoration:'none' }}>
              {n.icon}<span>{n.k}</span>
            </NavLink>
          ))}
          <div className="micro" style={{ padding:'4px 8px', marginTop:14 }}>Administración</div>
          <NavLink to="/equipo"   className={({isActive})=>`ir-rail-item ${isActive?'active':''}`} style={{ textDecoration:'none' }}><Users size={16} /><span>Equipo</span></NavLink>
          <NavLink to="/opticas"  className={({isActive})=>`ir-rail-item ${isActive?'active':''}`} style={{ textDecoration:'none' }}><Shop size={16} /><span>Mis ópticas</span></NavLink>
          <NavLink to="/ajustes"  className={({isActive})=>`ir-rail-item ${isActive?'active':''}`} style={{ textDecoration:'none' }}><Cog size={16} /><span>Ajustes</span></NavLink>
        </nav>

        {/* User footer */}
        <div style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 6px', borderTop:'1px solid var(--ir-line)', flexShrink:0 }}>
          <Avatar name={user?.nombre || 'U'} tone={user?.tone || 'sky'} size={30} />
          <div style={{ minWidth:0, flex:1 }}>
            <div style={{ fontSize:12.5, fontWeight:700, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{user?.nombre || 'Usuario'}</div>
            <div style={{ fontSize:11, color:'var(--ir-ink-3)' }}>{user?.rol || 'Vendedor'}</div>
          </div>
          <Switch on={state.dark} onChange={() => dispatch({ type:'TOGGLE_DARK' })} />
        </div>
      </aside>

      {/* Main content */}
      <main style={{ display:'flex', flexDirection:'column', minWidth:0, overflow:'hidden', background:'var(--ir-bg)' }}>
        {children}
      </main>
    </div>
  );
}
