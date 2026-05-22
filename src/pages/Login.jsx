import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Logo, Switch } from '../components/ui/index';
import { Eye, X, Arrow } from '../components/ui/Icons';
import { useApp } from '../store/AppContext';

export default function Login() {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState('select'); // 'select' | 'pin'
  const [selectedOptica, setSelectedOptica] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const opticas = state.opticas;
  const equipo = state.equipo.filter(u => u.opticaId === selectedOptica?.id);

  function handleSelectOptica(op) {
    setSelectedOptica(op);
    setStep('user');
  }

  function handleSelectUser(user) {
    setSelectedUser(user);
    setPin('');
    setError('');
    setStep('pin');
  }

  function handlePin(digit) {
    if (pin.length >= 4) return;
    const next = pin + digit;
    setPin(next);
    if (next.length === 4) {
      setTimeout(() => {
        if (next === selectedUser.pin) {
          dispatch({ type:'LOGIN', payload:{ userId: selectedUser.id, opticaId: selectedOptica.id } });
          navigate('/inicio');
        } else {
          setError('PIN incorrecto');
          setPin('');
        }
      }, 200);
    }
  }

  return (
    <div style={{ width:'100vw', height:'100vh', background:'var(--ir-bg)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', position:'relative', overflow:'hidden' }}>
      <div className="ir-halo b1" style={{ width:600, height:600, top:-200, right:-100 }} />
      <div className="ir-halo b2" style={{ width:400, height:400, bottom:-200, left:-100 }} />

      {/* Theme toggle */}
      <div style={{ position:'absolute', top:24, right:24, display:'flex', alignItems:'center', gap:8 }}>
        <span style={{ fontSize:12, color:'var(--ir-ink-3)' }}>{state.dark ? 'Oscuro' : 'Claro'}</span>
        <Switch on={state.dark} onChange={() => dispatch({ type:'TOGGLE_DARK' })} />
      </div>

      <div className="ir-anim" style={{ position:'relative', width:'100%', maxWidth:460, padding:'0 24px' }}>
        <div style={{ textAlign:'center', marginBottom:32 }}>
          <Logo size={22} />
          <p style={{ marginTop:10, color:'var(--ir-ink-3)', fontSize:14 }}>Sistema operativo para ópticas</p>
        </div>

        {/* Step: select optica */}
        {step === 'select' && (
          <div className="ir-card" style={{ padding:24 }}>
            <div className="micro" style={{ marginBottom:12 }}>Selecciona tu óptica</div>
            <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
              {opticas.map(op => (
                <button key={op.id} onClick={() => handleSelectOptica(op)}
                  style={{ display:'flex', alignItems:'center', gap:14, padding:'14px 16px', borderRadius:14, border:'1px solid var(--ir-line)', background:'var(--ir-surface-2)', cursor:'pointer', textAlign:'left', transition:'all .15s' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor='var(--ir-primary)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor='var(--ir-line)'}
                >
                  <span style={{ width:40, height:40, borderRadius:12, background:'var(--ir-primary)', color:'white', display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, fontWeight:800, flexShrink:0 }}>
                    {op.logo}
                  </span>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontWeight:700, fontSize:15 }}>{op.nombre}</div>
                    <div style={{ fontSize:12, color:'var(--ir-ink-3)' }}>{op.sede}</div>
                  </div>
                  <Arrow size={16} style={{ color:'var(--ir-ink-3)' }} />
                </button>
              ))}
              <button onClick={() => navigate('/opticas')}
                style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8, padding:'12px', borderRadius:12, border:'1.5px dashed var(--ir-line)', background:'transparent', cursor:'pointer', color:'var(--ir-ink-3)', fontSize:13, fontWeight:600 }}>
                + Agregar óptica nueva
              </button>
            </div>
          </div>
        )}

        {/* Step: select user */}
        {step === 'user' && (
          <div className="ir-card" style={{ padding:24 }}>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:16 }}>
              <button className="ir-ibtn sm" onClick={() => setStep('select')}><X size={12} /></button>
              <div>
                <div className="micro">¿Quién eres?</div>
                <div style={{ fontSize:13, fontWeight:700 }}>{selectedOptica?.nombre} · {selectedOptica?.sede}</div>
              </div>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
              {equipo.map(u => (
                <button key={u.id} onClick={() => handleSelectUser(u)}
                  style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:10, padding:16, borderRadius:14, border:'1px solid var(--ir-line)', background:'var(--ir-surface-2)', cursor:'pointer', transition:'all .15s' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor='var(--ir-primary)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor='var(--ir-line)'}
                >
                  <span style={{ width:48, height:48, borderRadius:16, background: u.tone==='sky'?'#DDEBFE': u.tone==='mint'?'#D7F2E5': u.tone==='rose'?'#FBE3E3': u.tone==='amber'?'#FBE9CB':'#E6ECF3',
                    color: u.tone==='sky'?'#1E4FAF': u.tone==='mint'?'#0C7A52': u.tone==='rose'?'#A4364C': u.tone==='amber'?'#8B5A12':'#1F2F4D',
                    display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, fontWeight:800 }}>
                    {u.nombre.split(' ').map(w=>w[0]).join('').slice(0,2)}
                  </span>
                  <div style={{ textAlign:'center' }}>
                    <div style={{ fontWeight:700, fontSize:13.5 }}>{u.nombre.split(' ')[0]}</div>
                    <div style={{ fontSize:11, color:'var(--ir-ink-3)' }}>{u.rol}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step: PIN */}
        {step === 'pin' && (
          <div className="ir-card" style={{ padding:24 }}>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:20 }}>
              <button className="ir-ibtn sm" onClick={() => setStep('user')}><X size={12} /></button>
              <div style={{ fontSize:14 }}>PIN de <strong>{selectedUser?.nombre}</strong></div>
            </div>
            <div style={{ display:'flex', justifyContent:'center', gap:12, marginBottom:24 }}>
              {[0,1,2,3].map(i => (
                <div key={i} style={{ width:14, height:14, borderRadius:999, background:i<pin.length?'var(--ir-primary)':'var(--ir-line)', transition:'background .15s' }} />
              ))}
            </div>
            {error && <div style={{ textAlign:'center', color:'var(--ir-rose)', fontSize:13, marginBottom:12 }}>{error}</div>}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10 }}>
              {['1','2','3','4','5','6','7','8','9','','0','⌫'].map((d,i) => (
                <button key={i} onClick={() => d==='⌫' ? setPin(p=>p.slice(0,-1)) : d ? handlePin(d) : null}
                  disabled={!d}
                  style={{ height:56, borderRadius:14, border:'1px solid var(--ir-line)', background: d?'var(--ir-surface-2)':'transparent', fontSize:20, fontWeight:700, cursor:d?'pointer':'default', color:d==='⌫'?'var(--ir-rose)':'var(--ir-ink)', transition:'all .1s', opacity:d?1:0 }}>
                  {d}
                </button>
              ))}
            </div>
            <p style={{ textAlign:'center', fontSize:12, color:'var(--ir-ink-3)', marginTop:16 }}>PIN por defecto: 1234</p>
          </div>
        )}
      </div>
    </div>
  );
}
