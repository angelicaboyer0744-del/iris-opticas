import { useNavigate } from 'react-router-dom';
import { Topbar, Switch, Logo, Avatar } from '../components/ui/index';
import { Moon, Sun, Lock, Arrow, X } from '../components/ui/Icons';
import { useApp, useOptica } from '../store/AppContext';

export default function Ajustes() {
  const { state, dispatch } = useApp();
  const optica = useOptica();
  const navigate = useNavigate();
  const user = state.equipo.find(u=>u.id===state.session?.userId) || state.equipo[0];

  function handleLogout() {
    dispatch({ type:'LOGOUT' });
    navigate('/login');
  }

  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
      <Topbar title="Ajustes" sub="Configuración de la cuenta y la aplicación"/>

      <div style={{ flex:1, overflow:'auto', padding:'20px 28px' }}>
        <div style={{ maxWidth:640, display:'flex', flexDirection:'column', gap:14 }}>
          {/* Perfil */}
          <div className="ir-card" style={{ padding:20 }}>
            <div className="micro" style={{ marginBottom:14 }}>Mi perfil</div>
            <div style={{ display:'flex', alignItems:'center', gap:16 }}>
              <Avatar name={user?.nombre||'U'} tone={user?.tone||'sky'} size={56}/>
              <div>
                <div style={{ fontWeight:700, fontSize:17 }}>{user?.nombre}</div>
                <div style={{ fontSize:13, color:'var(--ir-ink-3)', marginTop:2 }}>{user?.rol} · {optica?.nombre}</div>
                <span className="ir-pill primary" style={{ marginTop:8, fontSize:11 }}>{optica?.plan||'Pro'}</span>
              </div>
            </div>
          </div>

          {/* Apariencia */}
          <div className="ir-card" style={{ padding:20 }}>
            <div className="micro" style={{ marginBottom:14 }}>Apariencia</div>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'12px 0' }}>
              <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                {state.dark ? <Moon size={18}/> : <Sun size={18}/>}
                <div>
                  <div style={{ fontWeight:600 }}>Modo oscuro</div>
                  <div style={{ fontSize:12, color:'var(--ir-ink-3)' }}>{state.dark ? 'Activado' : 'Desactivado'}</div>
                </div>
              </div>
              <Switch on={state.dark} onChange={()=>dispatch({type:'TOGGLE_DARK'})}/>
            </div>
          </div>

          {/* Óptica */}
          <div className="ir-card" style={{ padding:20 }}>
            <div className="micro" style={{ marginBottom:14 }}>Óptica activa</div>
            <div style={{ display:'flex', flexDirection:'column', gap:10, fontSize:13 }}>
              {[['Nombre',optica?.nombre],['Sede',optica?.sede],['NIT',optica?.nit||'—'],['Dirección',optica?.direccion||'—'],['Horario',optica?.horario||'—']].map(([l,v])=>(
                <div key={l} style={{ display:'flex', justifyContent:'space-between', padding:'8px 0', borderBottom:'1px solid var(--ir-line-2)' }}>
                  <span style={{ color:'var(--ir-ink-3)' }}>{l}</span>
                  <span style={{ fontWeight:600 }}>{v}</span>
                </div>
              ))}
            </div>
            <button className="ir-btn outline sm" style={{ marginTop:14 }} onClick={()=>navigate('/opticas')}>
              Administrar ópticas <Arrow size={13}/>
            </button>
          </div>

          {/* Acciones */}
          <div className="ir-card" style={{ padding:20 }}>
            <div className="micro" style={{ marginBottom:14 }}>Cuenta</div>
            <button className="ir-btn ghost" style={{ width:'100%', justifyContent:'flex-start', marginBottom:8 }} onClick={()=>navigate('/equipo')}>
              <Lock size={16}/> Cambiar PIN de acceso
            </button>
            <button className="ir-btn danger" style={{ width:'100%', justifyContent:'flex-start' }} onClick={handleLogout}>
              <X size={16}/> Cerrar sesión
            </button>
          </div>

          <p style={{ fontSize:12, color:'var(--ir-ink-3)', textAlign:'center' }}>Iris OS · v1.0.0 · Sistema operativo para ópticas</p>
        </div>
      </div>
    </div>
  );
}
