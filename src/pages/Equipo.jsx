import { useState } from 'react';
import { Topbar, Avatar, Modal } from '../components/ui/index';
import { Plus, X, Check } from '../components/ui/Icons';
import { useApp, useOptica } from '../store/AppContext';

const ROLES = ['Administrador','Optómetra','Vendedor'];
const TONES = ['sky','mint','rose','amber','slate'];

export default function Equipo() {
  const { state, dispatch } = useApp();
  const optica = useOptica();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ nombre:'', rol:'Vendedor', tone:'sky', pin:'1234' });

  const equipo = state.equipo.filter(u=>u.opticaId===optica?.id);

  function handleCreate(e) {
    e.preventDefault();
    dispatch({ type:'ADD_MIEMBRO', payload:{ id:'u-'+Date.now(), opticaId:optica.id, ...form }});
    setModalOpen(false);
    setForm({ nombre:'', rol:'Vendedor', tone:'sky', pin:'1234' });
  }

  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
      <Topbar
        title="Equipo"
        sub={`${equipo.length} miembros · ${optica?.nombre}`}
        actions={<button className="ir-btn primary" onClick={()=>setModalOpen(true)}><Plus size={14}/>Agregar miembro</button>}
      />

      <div style={{ flex:1, padding:'20px 28px', overflow:'auto' }}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:14 }}>
          {equipo.map(u=>(
            <div key={u.id} className="ir-card" style={{ padding:18, display:'flex', gap:14, alignItems:'center' }}>
              <Avatar name={u.nombre} tone={u.tone} size={48}/>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontWeight:700, fontSize:15 }}>{u.nombre}</div>
                <div style={{ fontSize:13, color:'var(--ir-ink-3)' }}>{u.rol}</div>
                <span className={`ir-pill ${u.rol==='Administrador'?'primary':u.rol==='Optómetra'?'mint':''}`} style={{ marginTop:6, fontSize:11 }}>{u.rol}</span>
              </div>
            </div>
          ))}
          <div className="ir-card" style={{ padding:18, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:10, border:'1.5px dashed var(--ir-line)', boxShadow:'none', background:'transparent', cursor:'pointer', minHeight:100 }} onClick={()=>setModalOpen(true)}>
            <div style={{ width:36, height:36, borderRadius:10, background:'var(--ir-primary-soft)', color:'var(--ir-primary)', display:'flex', alignItems:'center', justifyContent:'center' }}><Plus size={18}/></div>
            <span style={{ fontWeight:700, fontSize:13 }}>Agregar miembro</span>
          </div>
        </div>
      </div>

      <Modal open={modalOpen} onClose={()=>setModalOpen(false)}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
          <h2>Nuevo miembro</h2>
          <button className="ir-ibtn" onClick={()=>setModalOpen(false)}><X size={14}/></button>
        </div>
        <form onSubmit={handleCreate} style={{ display:'flex', flexDirection:'column', gap:12 }}>
          <div><label className="ir-label">Nombre completo *</label><input className="ir-input" required value={form.nombre} onChange={e=>setForm({...form,nombre:e.target.value})} placeholder="Laura Vélez"/></div>
          <div><label className="ir-label">Rol</label>
            <select className="ir-select" value={form.rol} onChange={e=>setForm({...form,rol:e.target.value})}>
              {ROLES.map(r=><option key={r}>{r}</option>)}
            </select>
          </div>
          <div><label className="ir-label">PIN de acceso (4 dígitos)</label><input className="ir-input" type="password" maxLength={4} value={form.pin} onChange={e=>setForm({...form,pin:e.target.value})} placeholder="1234"/></div>
          <div>
            <label className="ir-label">Color de avatar</label>
            <div style={{ display:'flex', gap:8 }}>
              {TONES.map(t=><button type="button" key={t} onClick={()=>setForm({...form,tone:t})} style={{ width:32, height:32, borderRadius:8, border:`2px solid ${form.tone===t?'var(--ir-ink)':'var(--ir-line)'}`, background:{sky:'#DDEBFE',mint:'#D7F2E5',rose:'#FBE3E3',amber:'#FBE9CB',slate:'#E8ECF3'}[t], cursor:'pointer' }}/> )}
            </div>
          </div>
          <div style={{ display:'flex', gap:8, marginTop:4 }}>
            <button type="button" className="ir-btn outline" style={{ flex:1, justifyContent:'center' }} onClick={()=>setModalOpen(false)}>Cancelar</button>
            <button type="submit" className="ir-btn primary" style={{ flex:1, justifyContent:'center' }}><Check size={14}/>Agregar</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
