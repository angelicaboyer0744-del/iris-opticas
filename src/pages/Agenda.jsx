import { useState } from 'react';
import { Topbar, Avatar, Modal, cop } from '../components/ui/index';
import { Plus, Chev, Send, Arrow, X } from '../components/ui/Icons';
import { useApp, useOptica } from '../store/AppContext';

const HOURS = Array.from({length:20}, (_,i)=>{ const h=9+Math.floor(i/2), m=i%2===0?'00':'30'; return `${String(h).padStart(2,'0')}:${m}`; });
const DAYS = ['Lun 18','Mar 19','Mié 20','Jue 21','Vie 22','Sáb 23'];

const BOOKING_DATA = {
  'Lun 18': {'09:00':['Examen','Andrea C.','book'],'11:00':['Examen','Ricardo P.','book'],'14:00':['Almuerzo','','busy'],'15:30':['LC','María L.','exam']},
  'Mar 19': {'09:30':['Examen','Camila H.','book'],'10:30':['LC','Sebastián L.','exam'],'12:00':['Adaptación','Marta H.','book'],'14:00':['Almuerzo','','busy'],'15:30':['Examen','Julián T.','book'],'17:30':['Entrega','David P.','exam']},
  'Mié 20': {'09:00':['Examen','Lucía M.','book'],'10:30':['Examen','Felipe G.','book'],'14:00':['Almuerzo','','busy'],'16:00':['Control','Carolina V.','exam']},
  'Jue 21': {'11:00':['Examen','Manuel A.','book'],'14:00':['Almuerzo','','busy'],'15:00':['LC','Sara D.','exam'],'17:00':['Examen','Andrés F.','book']},
  'Vie 22': {'09:30':['Examen','Tatiana R.','book'],'12:30':['Adaptación','Pablo S.','book'],'14:00':['Almuerzo','','busy'],'16:30':['Examen','Lorena C.','book']},
  'Sáb 23': {'09:00':['Examen','Daniel V.','book'],'10:00':['Examen','Esteban J.','book'],'11:30':['Control','Paula M.','exam']},
};

export default function Agenda() {
  const { state, dispatch } = useApp();
  const optica = useOptica();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ fecha:'', hora:'09:00', paciente:'', tipo:'Examen visual', optometra:'' });

  const citas = state.citas.filter(c => c.opticaId === optica?.id);

  function handleAddCita(e) {
    e.preventDefault();
    const id = 'c-' + Date.now();
    dispatch({ type:'ADD_CITA', payload: { id, opticaId:optica.id, ...form, estado:'confirmada', pacienteId:null } });
    setModalOpen(false);
    setForm({ fecha:'', hora:'09:00', paciente:'', tipo:'Examen visual', optometra:'' });
  }

  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
      <Topbar
        title="Agenda"
        sub="Semana del 18 al 23 de mayo · 9:00 – 19:00"
        actions={<>
          <button className="ir-ibtn"><Chev size={14} style={{ transform:'rotate(180deg)' }}/></button>
          <button className="ir-btn ghost">Hoy</button>
          <button className="ir-ibtn"><Chev size={14}/></button>
          <button className="ir-btn primary" onClick={()=>setModalOpen(true)}><Plus size={14}/>Agendar cita</button>
        </>}
      />

      <div style={{ flex:1, padding:'12px 28px', display:'grid', gridTemplateColumns:'1fr 280px', gap:16, overflow:'hidden' }}>
        {/* Calendar */}
        <div className="ir-card" style={{ padding:0, overflow:'hidden', display:'flex', flexDirection:'column' }}>
          {/* Day headers */}
          <div style={{ display:'grid', gridTemplateColumns:`64px repeat(${DAYS.length},1fr)`, borderBottom:'1px solid var(--ir-line)', flexShrink:0 }}>
            <div/>
            {DAYS.map((d,i) => (
              <div key={d} style={{ padding:'12px', textAlign:'center', borderLeft:'1px solid var(--ir-line)' }}>
                <div className="micro">{d.split(' ')[0]}</div>
                <div style={{ fontSize:20, fontWeight:700, marginTop:2, color:i===1?'var(--ir-primary)':'var(--ir-ink)' }}>{d.split(' ')[1]}</div>
              </div>
            ))}
          </div>
          {/* Body */}
          <div style={{ overflow:'auto', flex:1 }}>
            <div style={{ display:'grid', gridTemplateColumns:`64px repeat(${DAYS.length},1fr)` }}>
              <div style={{ borderRight:'1px solid var(--ir-line)' }}>
                {HOURS.map(s => (
                  <div key={s} className="mono" style={{ height:32, fontSize:10.5, color:'var(--ir-ink-3)', padding:'4px 8px', borderBottom:'1px solid var(--ir-line-2)', textAlign:'right' }}>
                    {s.endsWith(':00') ? s : ''}
                  </div>
                ))}
              </div>
              {DAYS.map(d => (
                <div key={d} style={{ position:'relative', borderLeft:'1px solid var(--ir-line)' }}>
                  {HOURS.map(s => <div key={s} style={{ height:32, borderBottom:'1px solid var(--ir-line-2)' }}/>)}
                  {Object.entries(BOOKING_DATA[d]||{}).map(([s,[type,name,tone]]) => {
                    const idx = HOURS.indexOf(s);
                    if (idx<0) return null;
                    return (
                      <div key={s} className={`ir-slot ${tone}`} style={{ position:'absolute', top:idx*32+1, left:4, right:4, height:62, padding:'6px 8px', display:'flex', flexDirection:'column', justifyContent:'space-between', cursor:'pointer' }}>
                        <span style={{ fontWeight:700, fontSize:11 }}>{name||type}</span>
                        {name && <span style={{ opacity:.85, fontWeight:500, fontSize:10.5 }}>{type}</span>}
                      </div>
                    );
                  })}
                  {citas.filter(c=>c.fecha==='2026-05-'+d.split(' ')[1]).map(c => {
                    const idx = HOURS.indexOf(c.hora);
                    if (idx<0) return null;
                    const tone = c.tipo==='Examen visual'?'book':c.tipo==='Bloqueado'?'busy':'exam';
                    return (
                      <div key={c.id} className={`ir-slot ${tone}`} style={{ position:'absolute', top:idx*32+1, left:4, right:4, height:62, padding:'6px 8px', cursor:'pointer' }}>
                        <span style={{ fontWeight:700, fontSize:11 }}>{c.paciente}</span>
                      </div>
                    );
                  })}
                  {d==='Mar 19' && (
                    <div style={{ position:'absolute', top:HOURS.indexOf('15:30')*32, left:0, right:0, height:2, background:'var(--ir-primary)', zIndex:5 }}>
                      <div style={{ position:'absolute', left:-4, top:-4, width:10, height:10, borderRadius:999, background:'var(--ir-primary)' }}/>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Side panel */}
        <aside style={{ display:'flex', flexDirection:'column', gap:14, overflow:'auto' }}>
          <div className="ir-card" style={{ padding:16, position:'relative', overflow:'hidden', flexShrink:0 }}>
            <div className="ir-halo b1" style={{ width:220, height:220, top:-120, right:-120 }}/>
            <div className="micro">Próxima cita · 16:00</div>
            <h2 style={{ marginTop:6 }}>Carolina Velázquez</h2>
            <div style={{ fontSize:13, color:'var(--ir-ink-2)', marginTop:2 }}>Adaptación · Dra. Laura Vélez</div>
            <div className="ir-divider" style={{ margin:'14px 0' }}/>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, fontSize:12 }}>
              {[['Edad','34 años'],['Última visita','nov 2024'],['OD','−1.50/−0.50×180'],['OS','−1.75/−0.25×175']].map(([l,v])=>(
                <div key={l}><div className="micro">{l}</div><div style={{ fontWeight:700, marginTop:2 }} className={l==='OD'||l==='OS'?'mono tnum':''}>{v}</div></div>
              ))}
            </div>
            <div style={{ display:'flex', gap:6, marginTop:14 }}>
              <button className="ir-btn outline sm" style={{ flex:1, justifyContent:'center' }}><Send size={13}/> Recordatorio</button>
              <button className="ir-btn primary sm" style={{ flex:1, justifyContent:'center' }}>Ficha <Arrow size={13}/></button>
            </div>
          </div>

          <div className="ir-card" style={{ padding:16, flexShrink:0 }}>
            <div className="micro" style={{ marginBottom:10 }}>Tipos de cita</div>
            {[['Examen visual','book',24],['Control LC','exam',11],['Adaptación','book',6],['Bloqueado','busy',4]].map(([n,t,c])=>(
              <label key={n} style={{ display:'flex', alignItems:'center', gap:10, fontSize:13, cursor:'pointer', padding:'5px 0' }}>
                <span className={`ir-slot ${t}`} style={{ width:22, height:22, padding:0, borderRadius:6, flexShrink:0 }}/>
                <span style={{ flex:1 }}>{n}</span>
                <span className="mono tnum" style={{ fontSize:12, color:'var(--ir-ink-3)' }}>{c}</span>
              </label>
            ))}
            <div className="ir-divider" style={{ margin:'12px 0' }}/>
            <div className="micro" style={{ marginBottom:8 }}>Optómetras</div>
            <div style={{ display:'flex', gap:8 }}>
              {[['Daniel M','mint'],['Laura V','rose'],['Iván R','amber']].map(([n,t])=>(
                <Avatar key={n} name={n} tone={t} size={32}/>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Add Cita Modal */}
      <Modal open={modalOpen} onClose={()=>setModalOpen(false)}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
          <h2>Nueva cita</h2>
          <button className="ir-ibtn" onClick={()=>setModalOpen(false)}><X size={14}/></button>
        </div>
        <form onSubmit={handleAddCita} style={{ display:'flex', flexDirection:'column', gap:14 }}>
          <div><label className="ir-label">Fecha</label><input className="ir-input" type="date" required value={form.fecha} onChange={e=>setForm({...form,fecha:e.target.value})}/></div>
          <div><label className="ir-label">Hora (9:00 – 19:00)</label>
            <select className="ir-select" value={form.hora} onChange={e=>setForm({...form,hora:e.target.value})}>
              {HOURS.map(h=><option key={h}>{h}</option>)}
            </select>
          </div>
          <div><label className="ir-label">Paciente</label><input className="ir-input" required value={form.paciente} onChange={e=>setForm({...form,paciente:e.target.value})} placeholder="Nombre del paciente"/></div>
          <div><label className="ir-label">Tipo de cita</label>
            <select className="ir-select" value={form.tipo} onChange={e=>setForm({...form,tipo:e.target.value})}>
              {['Examen visual','Control LC','Adaptación','Entrega','Bloqueado'].map(t=><option key={t}>{t}</option>)}
            </select>
          </div>
          <div><label className="ir-label">Optómetra</label><input className="ir-input" value={form.optometra} onChange={e=>setForm({...form,optometra:e.target.value})} placeholder="Nombre del optómetra"/></div>
          <div style={{ display:'flex', gap:8, marginTop:4 }}>
            <button type="button" className="ir-btn outline" style={{ flex:1, justifyContent:'center' }} onClick={()=>setModalOpen(false)}>Cancelar</button>
            <button type="submit" className="ir-btn primary" style={{ flex:1, justifyContent:'center' }}>Guardar cita</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
