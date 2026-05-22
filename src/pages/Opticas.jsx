import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Topbar, Stat, Spark, Avatar, Modal, cop } from '../components/ui/index';
import { Plus, Users, Chev, X, Check, Arrow } from '../components/ui/Icons';
import { useApp } from '../store/AppContext';

export default function Opticas() {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ nombre:'', sede:'', nit:'', direccion:'', horario:'Lun a Sáb · 9:00 — 19:00', color:'oklch(0.56 0.16 250)', logo:'' });

  const COLORS = ['oklch(0.56 0.16 250)','oklch(0.7 0.12 200)','oklch(0.7 0.11 170)','oklch(0.78 0.13 75)','oklch(0.68 0.16 25)','oklch(0.3 0.06 250)'];

  function handleCreate(e) {
    e.preventDefault();
    const id = form.nombre.toLowerCase().replace(/\s+/g,'-') + '-' + Date.now();
    const logo = form.nombre.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
    dispatch({ type:'ADD_OPTICA', payload:{ ...form, id, logo: form.logo || logo, plan:'Básico' }});
    setModalOpen(false);
    setStep(1);
    setForm({ nombre:'', sede:'', nit:'', direccion:'', horario:'Lun a Sáb · 9:00 — 19:00', color:'oklch(0.56 0.16 250)', logo:'' });
  }

  function switchOptica(opticaId) {
    dispatch({ type:'LOGIN', payload:{ ...state.session, opticaId }});
    navigate('/inicio');
  }

  const equipo = state.equipo;
  const totalSales = state.ventas.reduce((s,v)=>s+v.total,0);
  const totalSKU = state.inventario.length;
  const formatSales = (n) => {
    if (n >= 1000000) return '$ ' + (n / 1000000).toFixed(1) + 'M';
    if (n >= 1000) return '$ ' + (n / 1000).toFixed(0) + 'K';
    return '$ ' + Number(n).toLocaleString('es-CO');
  };

  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
      <Topbar
        title="Mis ópticas"
        sub={`${state.opticas.length} punto${state.opticas.length!==1?'s':''} activo${state.opticas.length!==1?'s':''}`}
        actions={<>
          <button className="ir-btn outline"><Users size={14}/>Invitar usuario</button>
          <button className="ir-btn primary" onClick={()=>setModalOpen(true)}><Plus size={14}/>Crear nueva óptica</button>
        </>}
      />

      <div style={{ flex:1, overflow:'auto', padding:'20px 28px' }}>
        {/* Global stats */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14, marginBottom:20 }}>
          <Stat label="Ingresos · mes" value={formatSales(totalSales)} delta="▲ 22%" spark={<Spark data={[3,5,4,6,7,9,11,10,12,14]}/>}/>
          <Stat label="Tickets · mes"  value="328"     delta="84% recurrentes"/>
          <Stat label="Pacientes nuevos" value={String(state.pacientes.length)} delta="esta semana"/>
          <Stat label="Stock total"    value={String(totalSKU)} delta="activos" deltaTone="primary"/>
        </div>

        {/* Stores */}
        <div className="micro" style={{ marginBottom:10 }}>Tus puntos de venta</div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:14 }}>
          {state.opticas.map((op,i)=>{
            const isActive = state.session?.opticaId === op.id;
            const teamCount = equipo.filter(u=>u.opticaId===op.id).length;
            const skuCount = state.inventario.filter(p=>p.opticaId===op.id).length;
            const salesMonth = state.ventas.filter(v=>v.opticaId===op.id).reduce((s,v)=>s+v.total,0);
            return (
              <div key={op.id} className="ir-card" style={{ padding:20, display:'flex', gap:16, alignItems:'center', cursor:'pointer', position:'relative', overflow:'hidden', border:isActive?'1.5px solid var(--ir-primary)':undefined }}
                onClick={()=>switchOptica(op.id)}>
                <div style={{ width:64, height:64, borderRadius:16, flexShrink:0, background:op.color||'var(--ir-primary)', color:'white', display:'inline-flex', alignItems:'center', justifyContent:'center', fontSize:22, fontWeight:800, letterSpacing:'-0.04em' }}>
                  {op.logo}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:'flex', alignItems:'baseline', gap:8 }}>
                    <span style={{ fontWeight:800, fontSize:16 }}>{op.nombre}</span>
                    {isActive ? <span className="ir-pill primary dot">activa</span> : <span className="ir-pill mint dot">activa</span>}
                  </div>
                  <div style={{ fontSize:12.5, color:'var(--ir-ink-2)' }}>{op.sede}</div>
                  <div style={{ display:'flex', gap:16, marginTop:10, fontSize:12 }}>
                    <span><span className="mono tnum" style={{ fontWeight:800, fontSize:14 }}>{teamCount}</span> <span style={{ color:'var(--ir-ink-3)' }}>equipo</span></span>
                    <span><span className="mono tnum" style={{ fontWeight:800, fontSize:14 }}>{skuCount}</span> <span style={{ color:'var(--ir-ink-3)' }}>SKU</span></span>
                    {salesMonth>0 && <span><span className="mono tnum" style={{ fontWeight:800, fontSize:14 }}>{cop(salesMonth)}</span> <span style={{ color:'var(--ir-ink-3)' }}>ventas</span></span>}
                  </div>
                </div>
                <Chev size={16} style={{ color:'var(--ir-ink-3)' }}/>
              </div>
            );
          })}

          {/* Add new */}
          <div className="ir-card" style={{ padding:24, display:'flex', flexDirection:'column', gap:10, alignItems:'center', justifyContent:'center', border:'1.5px dashed var(--ir-line)', background:'transparent', boxShadow:'none', cursor:'pointer', minHeight:120 }} onClick={()=>setModalOpen(true)}>
            <div style={{ width:44, height:44, borderRadius:12, background:'var(--ir-primary-soft)', color:'var(--ir-primary)', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Plus size={22}/>
            </div>
            <div style={{ fontWeight:700 }}>Agregar nueva óptica</div>
            <div style={{ fontSize:12.5, color:'var(--ir-ink-3)', textAlign:'center' }}>Crea un punto de venta vacío y configúralo desde cero.</div>
          </div>
        </div>

        {/* Equipo */}
        <div style={{ marginTop:20 }}>
          <div className="ir-card" style={{ padding:18 }}>
            <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom:14 }}>
              <div className="micro">Equipo · {state.opticas.find(o=>o.id===state.session?.opticaId)?.nombre}</div>
              <button className="ir-btn ghost sm" onClick={()=>navigate('/equipo')}><Users size={13}/>Ver equipo</button>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:12 }}>
              {equipo.filter(u=>u.opticaId===state.session?.opticaId).map(u=>(
                <div key={u.id} style={{ display:'flex', gap:10, padding:10, borderRadius:12, background:'var(--ir-surface-2)' }}>
                  <Avatar name={u.nombre} tone={u.tone} size={38}/>
                  <div style={{ minWidth:0 }}>
                    <div style={{ fontWeight:700, fontSize:13 }}>{u.nombre}</div>
                    <div style={{ fontSize:11.5, color:'var(--ir-ink-3)' }}>{u.rol}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Onboarding Modal */}
      <Modal open={modalOpen} onClose={()=>{setModalOpen(false);setStep(1);}}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:8 }}>
          <div>
            <span className="ir-pill primary" style={{ marginBottom:10 }}>Paso {step} de 2</span>
            <h2 style={{ marginTop:10 }}>{step===1?'Identidad de tu óptica':'Revisar y crear'}</h2>
          </div>
          <button className="ir-ibtn" onClick={()=>{setModalOpen(false);setStep(1);}}><X size={14}/></button>
        </div>

        {step===1 && (
          <div style={{ display:'flex', flexDirection:'column', gap:12, marginTop:16 }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
              <div style={{ gridColumn:'1/-1' }}><label className="ir-label">Nombre de la óptica *</label><input className="ir-input" required value={form.nombre} onChange={e=>setForm({...form,nombre:e.target.value})} placeholder="Óptica Lumen"/></div>
              <div><label className="ir-label">NIT</label><input className="ir-input" value={form.nit} onChange={e=>setForm({...form,nit:e.target.value})} placeholder="901.000.000-1"/></div>
              <div><label className="ir-label">Sede / Ciudad</label><input className="ir-input" value={form.sede} onChange={e=>setForm({...form,sede:e.target.value})} placeholder="Centro · Medellín"/></div>
              <div style={{ gridColumn:'1/-1' }}><label className="ir-label">Dirección</label><input className="ir-input" value={form.direccion} onChange={e=>setForm({...form,direccion:e.target.value})} placeholder="Cra. 49 # 52-21"/></div>
              <div style={{ gridColumn:'1/-1' }}><label className="ir-label">Horario de atención</label><input className="ir-input" value={form.horario} onChange={e=>setForm({...form,horario:e.target.value})}/></div>
            </div>
            <div>
              <label className="ir-label">Color de marca</label>
              <div style={{ display:'flex', gap:8 }}>
                {COLORS.map((c,i)=>(
                  <button key={i} type="button" onClick={()=>setForm({...form,color:c})} style={{ width:34, height:34, borderRadius:10, background:c, border:`2px solid ${form.color===c?'var(--ir-ink)':'var(--ir-line)'}`, boxShadow:form.color===c?'0 0 0 3px var(--ir-surface)':'none', cursor:'pointer' }}/>
                ))}
              </div>
            </div>
            <button className="ir-btn primary" style={{ marginTop:8, justifyContent:'center' }} disabled={!form.nombre} onClick={()=>setStep(2)}>
              Continuar <Arrow size={14}/>
            </button>
          </div>
        )}

        {step===2 && (
          <form onSubmit={handleCreate} style={{ marginTop:16 }}>
            <div className="ir-card" style={{ padding:18, marginBottom:16 }}>
              <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:14 }}>
                <div style={{ width:40, height:40, borderRadius:10, background:form.color, color:'white', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800, fontSize:16 }}>
                  {form.nombre.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight:800, fontSize:16 }}>{form.nombre}</div>
                  <div style={{ fontSize:11, color:'var(--ir-ink-3)' }}>{form.sede} {form.nit&&`· NIT ${form.nit}`}</div>
                </div>
              </div>
              <div className="ir-divider" style={{ marginBottom:12 }}/>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, fontSize:13 }}>
                {form.direccion && <><span style={{ color:'var(--ir-ink-3)' }}>Dirección</span><span style={{ fontWeight:600 }}>{form.direccion}</span></>}
                <span style={{ color:'var(--ir-ink-3)' }}>Horario</span><span style={{ fontWeight:600 }}>{form.horario}</span>
              </div>
            </div>
            <div style={{ display:'flex', gap:8 }}>
              <button type="button" className="ir-btn outline" style={{ flex:1, justifyContent:'center' }} onClick={()=>setStep(1)}>← Atrás</button>
              <button type="submit" className="ir-btn primary" style={{ flex:1, justifyContent:'center' }}><Check size={14}/>Crear óptica</button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
