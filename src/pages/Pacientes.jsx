import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Topbar, Avatar, Modal } from '../components/ui/index';
import { Plus, Eye, X, Search, Check, Arrow } from '../components/ui/Icons';
import { useApp, useOptica } from '../store/AppContext';

export default function Pacientes() {
  const { state, dispatch } = useApp();
  const optica = useOptica();
  const navigate = useNavigate();
  const [busqueda, setBusqueda] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ nombre:'', cedula:'', email:'', telefono:'', nacimiento:'' });

  const pacientes = state.pacientes.filter(p=>p.opticaId===optica?.id);
  const filtrados = busqueda
    ? pacientes.filter(p=>p.nombre.toLowerCase().includes(busqueda.toLowerCase())||p.cedula.includes(busqueda))
    : pacientes;

  const tones = ['sky','mint','rose','amber','slate'];

  function handleCreate(e) {
    e.preventDefault();
    const id = 'pac-' + Date.now();
    dispatch({ type:'ADD_PACIENTE', payload:{ id, opticaId:optica.id, ...form, formulas:[] }});
    setModalOpen(false);
    setForm({ nombre:'', cedula:'', email:'', telefono:'', nacimiento:'' });
  }

  function getEdad(nacimiento) {
    if (!nacimiento) return '—';
    return Math.floor((new Date()-new Date(nacimiento))/31557600000) + ' años';
  }

  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
      <Topbar
        title="Pacientes"
        sub={`${pacientes.length} pacientes registrados en ${optica?.nombre}`}
        actions={<>
          <button className="ir-btn primary" onClick={()=>setModalOpen(true)}><Plus size={14}/>Nuevo paciente</button>
        </>}
      />

      <div style={{ padding:'16px 28px', flex:1, overflow:'hidden', display:'flex', flexDirection:'column', gap:14 }}>
        <div style={{ position:'relative', flexShrink:0 }}>
          <Search size={15} style={{ position:'absolute', top:11, left:12, color:'var(--ir-ink-3)' }}/>
          <input className="ir-input" placeholder="Buscar por nombre o cédula…" style={{ paddingLeft:36 }} value={busqueda} onChange={e=>setBusqueda(e.target.value)}/>
        </div>

        <div className="ir-card" style={{ padding:0, overflow:'auto', flex:1 }}>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr style={{ borderBottom:'1px solid var(--ir-line)', background:'var(--ir-surface-2)' }}>
                {['Paciente','Cédula','Contacto','Edad','Fórmulas','Acciones'].map(h=>(
                  <th key={h} style={{ padding:'12px 16px', textAlign:'left', fontSize:11, fontWeight:600, color:'var(--ir-ink-3)', letterSpacing:'0.06em', textTransform:'uppercase' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtrados.map((p,i)=>(
                <tr key={p.id} style={{ borderBottom:'1px solid var(--ir-line-2)', transition:'background .1s' }}
                  onMouseEnter={e=>e.currentTarget.style.background='var(--ir-surface-2)'}
                  onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                  <td style={{ padding:'12px 16px' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <Avatar name={p.nombre} tone={tones[i%tones.length]} size={36}/>
                      <span style={{ fontWeight:700 }}>{p.nombre}</span>
                    </div>
                  </td>
                  <td style={{ padding:'12px 16px', fontSize:13, color:'var(--ir-ink-2)', fontFamily:'var(--ir-mono)' }}>{p.cedula||'—'}</td>
                  <td style={{ padding:'12px 16px', fontSize:13, color:'var(--ir-ink-2)' }}>{p.email||p.telefono||'—'}</td>
                  <td style={{ padding:'12px 16px', fontSize:13 }}>{getEdad(p.nacimiento)}</td>
                  <td style={{ padding:'12px 16px' }}>
                    <span className={`ir-pill ${p.formulas.length>0?'primary':''}`}>{p.formulas.length} fórmulas</span>
                  </td>
                  <td style={{ padding:'12px 16px' }}>
                    <div style={{ display:'flex', gap:6 }}>
                      <button className="ir-btn xs outline" onClick={()=>navigate(`/formulas/${p.id}`)}><Eye size={12}/>Fórmulas</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtrados.length===0 && (
                <tr><td colSpan={6} style={{ padding:40, textAlign:'center', color:'var(--ir-ink-3)', fontSize:14 }}>Sin resultados</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={modalOpen} onClose={()=>setModalOpen(false)}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
          <h2>Nuevo paciente</h2>
          <button className="ir-ibtn" onClick={()=>setModalOpen(false)}><X size={14}/></button>
        </div>
        <form onSubmit={handleCreate} style={{ display:'flex', flexDirection:'column', gap:12 }}>
          <div><label className="ir-label">Nombre completo *</label><input className="ir-input" required value={form.nombre} onChange={e=>setForm({...form,nombre:e.target.value})} placeholder="Andrea Castaño Pérez"/></div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
            <div><label className="ir-label">Cédula</label><input className="ir-input" value={form.cedula} onChange={e=>setForm({...form,cedula:e.target.value})} placeholder="1.025.748.219"/></div>
            <div><label className="ir-label">Fecha nacimiento</label><input className="ir-input" type="date" value={form.nacimiento} onChange={e=>setForm({...form,nacimiento:e.target.value})}/></div>
            <div><label className="ir-label">Email</label><input className="ir-input" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="correo@email.com"/></div>
            <div><label className="ir-label">Teléfono</label><input className="ir-input" value={form.telefono} onChange={e=>setForm({...form,telefono:e.target.value})} placeholder="314 555 0101"/></div>
          </div>
          <div style={{ display:'flex', gap:8, marginTop:4 }}>
            <button type="button" className="ir-btn outline" style={{ flex:1, justifyContent:'center' }} onClick={()=>setModalOpen(false)}>Cancelar</button>
            <button type="submit" className="ir-btn primary" style={{ flex:1, justifyContent:'center' }}><Check size={14}/>Crear paciente</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
