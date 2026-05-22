import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Topbar, Avatar, Donut, Modal, cop } from '../components/ui/index';
import { Plus, Print, Camera, Check, X, Calendar, Brain, Glasses, Eyemark, Spark as SparkIcon } from '../components/ui/Icons';
import { useApp, useOptica } from '../store/AppContext';

export default function Formulas() {
  const { state, dispatch } = useApp();
  const optica = useOptica();
  const { pacienteId } = useParams();
  const navigate = useNavigate();

  const pacientes = state.pacientes.filter(p=>p.opticaId===optica?.id);
  const [selPaciente, setSelPaciente] = useState(pacienteId||pacientes[0]?.id||null);
  const [selFormula, setSelFormula] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [busqueda, setBusqueda] = useState('');
  const [form, setForm] = useState({ tipo:'Examen visual', dr:'', fecha: new Date().toISOString().split('T')[0],
    OD:{esfera:'',cilindro:'',eje:'',adicion:''}, OS:{esfera:'',cilindro:'',eje:'',adicion:''},
    dp:'', notas:'' });

  const paciente = pacientes.find(p=>p.id===selPaciente) || pacientes[0];
  const formulas = paciente?.formulas || [];
  const fx = formulas[selFormula] || formulas[0];

  const filtrados = busqueda
    ? pacientes.filter(p=>p.nombre.toLowerCase().includes(busqueda.toLowerCase())||p.cedula.includes(busqueda))
    : pacientes;

  function handleAddFormula(e) {
    e.preventDefault();
    const rx = { id:'rx-'+Date.now(), ...form };
    dispatch({ type:'ADD_FORMULA', payload:{ pacienteId:paciente.id, formula:rx }});
    setModalOpen(false);
    setSelFormula(0);
  }

  const edad = paciente ? Math.floor((new Date()-new Date(paciente.nacimiento))/31557600000) : 0;

  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
      <Topbar
        title="Fórmulas"
        sub={paciente ? `${paciente.nombre} · ${edad} años · ${formulas.length} fórmulas` : 'Selecciona un paciente'}
        actions={<>
          <button className="ir-btn ghost"><Print size={14}/>Imprimir</button>
          <button className="ir-btn outline"><Camera size={14}/>Capturar foto</button>
          <button className="ir-btn primary" onClick={()=>setModalOpen(true)}><Plus size={14}/>Nueva fórmula</button>
        </>}
      />

      <div style={{ flex:1, padding:'20px 28px', display:'grid', gridTemplateColumns:'1fr 360px', gap:16, overflow:'hidden' }}>
        {/* Main */}
        <div style={{ display:'flex', flexDirection:'column', gap:14, overflow:'auto' }}>
          {/* Paciente selector */}
          <div className="ir-card" style={{ padding:16, flexShrink:0 }}>
            <div className="micro" style={{ marginBottom:10 }}>Paciente</div>
            <input className="ir-input" placeholder="Buscar paciente…" value={busqueda} onChange={e=>setBusqueda(e.target.value)} style={{ marginBottom:10 }}/>
            <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
              {filtrados.map(p=>(
                <button key={p.id} onClick={()=>{setSelPaciente(p.id);setSelFormula(0);setBusqueda('');}}
                  style={{ display:'flex', alignItems:'center', gap:8, padding:'8px 12px', borderRadius:10, border:`1.5px solid ${selPaciente===p.id?'var(--ir-primary)':'var(--ir-line)'}`, background:selPaciente===p.id?'var(--ir-primary-soft)':'var(--ir-surface-2)', cursor:'pointer', fontSize:13, fontWeight:600 }}>
                  <Avatar name={p.nombre} tone="sky" size={24}/>
                  {p.nombre.split(' ').slice(0,2).join(' ')}
                </button>
              ))}
            </div>
          </div>

          {/* Fórmula activa */}
          {fx ? (
            <div className="ir-card" style={{ padding:0, overflow:'hidden', flexShrink:0 }}>
              <div style={{ padding:'18px 22px', borderBottom:'1px solid var(--ir-line)', background:'var(--ir-surface-2)', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <div>
                  <span className="ir-pill primary dot">Fórmula activa</span>
                  <h2 style={{ marginTop:10 }}>Fórmula del {fx.fecha}</h2>
                  <div style={{ fontSize:12.5, color:'var(--ir-ink-2)', marginTop:4 }}>{fx.tipo} · {fx.dr}</div>
                </div>
                <Donut size={88} thickness={10} label="OK" segments={[{value:70,color:'oklch(0.56 0.16 250)'},{value:30,color:'transparent'}]}/>
              </div>
              <div style={{ padding:22 }}>
                <table className="mono tnum" style={{ width:'100%', borderCollapse:'separate', borderSpacing:0, fontSize:13 }}>
                  <thead>
                    <tr style={{ color:'var(--ir-ink-3)', fontSize:11, textTransform:'uppercase', letterSpacing:'0.06em' }}>
                      {['Ojo','Esfera','Cilindro','Eje','Adición'].map(h=><th key={h} style={{ textAlign:h==='Ojo'?'left':'center', padding:'6px 10px', fontWeight:600 }}>{h}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {[['OD',fx.OD],['OS',fx.OS]].map(([label,ojo],i)=>(
                      <tr key={label} style={{ background:i%2?'transparent':'var(--ir-surface-2)' }}>
                        <td style={{ padding:'12px 10px', fontWeight:800, borderRadius:'8px 0 0 8px' }}>{label}</td>
                        {[ojo?.esfera,ojo?.cilindro,ojo?.eje,ojo?.adicion||'—'].map((v,j)=>(
                          <td key={j} style={{ padding:'12px 10px', textAlign:'center', fontWeight:700, fontSize:16 }}>{v||'—'}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10, marginTop:18 }}>
                  {[['DP',`${fx.dp||'—'} mm`,<Eyemark size={14}/>],['Tipo','Progresivo',<Glasses size={14}/>],['Material','Hi-Index',<Brain size={14}/>],['Vigencia','12 meses',<SparkIcon size={14}/>]].map(([l,v,ic])=>(
                    <div key={l} style={{ padding:12, borderRadius:10, border:'1px solid var(--ir-line)' }}>
                      <div style={{ display:'flex', alignItems:'center', gap:6, fontSize:11, color:'var(--ir-ink-3)', marginBottom:6 }}>{ic}<span>{l}</span></div>
                      <div style={{ fontWeight:700, fontSize:14 }}>{v}</div>
                    </div>
                  ))}
                </div>
                {fx.notas && <>
                  <div className="ir-divider" style={{ margin:'20px 0' }}/>
                  <div className="micro" style={{ marginBottom:8 }}>Notas del optómetra</div>
                  <p style={{ fontSize:13.5, color:'var(--ir-ink-2)', lineHeight:1.5 }}>{fx.notas}</p>
                </>}
              </div>
            </div>
          ) : (
            <div className="ir-card" style={{ padding:32, display:'flex', flexDirection:'column', alignItems:'center', gap:12, flexShrink:0 }}>
              <span style={{ fontSize:14, color:'var(--ir-ink-3)' }}>Sin fórmulas registradas para este paciente</span>
              <button className="ir-btn primary sm" onClick={()=>setModalOpen(true)}><Plus size={13}/>Agregar primera fórmula</button>
            </div>
          )}
        </div>

        {/* Historial */}
        <aside style={{ display:'flex', flexDirection:'column', gap:14, overflow:'auto' }}>
          <div className="ir-card" style={{ padding:14, flexShrink:0 }}>
            <div className="micro">Historial</div>
            <div style={{ display:'flex', flexDirection:'column', gap:8, marginTop:10 }}>
              {formulas.map((rx,i)=>(
                <div key={rx.id} onClick={()=>setSelFormula(i)}
                  style={{ padding:12, borderRadius:12, border:`1.5px solid ${i===selFormula?'var(--ir-primary)':'var(--ir-line)'}`, background:i===selFormula?'color-mix(in oklch,var(--ir-primary) 5%,var(--ir-surface))':'var(--ir-surface)', cursor:'pointer' }}>
                  <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom:4 }}>
                    <span style={{ fontWeight:700, fontSize:13.5 }}>{rx.fecha}</span>
                    {i===0 && <span className="ir-pill primary" style={{ fontSize:10, padding:'2px 7px' }}>activa</span>}
                  </div>
                  <div style={{ fontSize:12, color:'var(--ir-ink-2)' }}>{rx.tipo} · {rx.dr}</div>
                  <div className="mono tnum" style={{ fontSize:11, color:'var(--ir-ink-3)', marginTop:6 }}>
                    OD {rx.OD?.esfera}/{rx.OD?.cilindro} · OS {rx.OS?.esfera}/{rx.OS?.cilindro}
                  </div>
                </div>
              ))}
              {formulas.length===0 && <p style={{ fontSize:13, color:'var(--ir-ink-3)' }}>Sin fórmulas aún</p>}
            </div>
          </div>

          {paciente && (
            <div className="ir-card" style={{ padding:16, position:'relative', overflow:'hidden', flexShrink:0 }}>
              <div className="ir-halo b2" style={{ width:160, height:160, top:-80, right:-80 }}/>
              <div className="micro">Recomendado</div>
              <h3 style={{ marginTop:6, fontSize:14 }}>Control en 11 meses</h3>
              <p style={{ fontSize:12.5, color:'var(--ir-ink-2)', marginTop:6 }}>Programar examen de seguimiento.</p>
              <button className="ir-btn primary sm" style={{ marginTop:12 }} onClick={()=>navigate('/agenda')}><Calendar size={13}/> Agendar</button>
            </div>
          )}
        </aside>
      </div>

      {/* Modal nueva fórmula */}
      <Modal open={modalOpen} onClose={()=>setModalOpen(false)}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
          <h2>Nueva fórmula</h2>
          <button className="ir-ibtn" onClick={()=>setModalOpen(false)}><X size={14}/></button>
        </div>
        <form onSubmit={handleAddFormula} style={{ display:'flex', flexDirection:'column', gap:14 }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
            <div><label className="ir-label">Fecha</label><input className="ir-input" type="date" required value={form.fecha} onChange={e=>setForm({...form,fecha:e.target.value})}/></div>
            <div><label className="ir-label">Tipo</label>
              <select className="ir-select" value={form.tipo} onChange={e=>setForm({...form,tipo:e.target.value})}>
                {['Examen visual','Adaptación','Control LC','Control'].map(t=><option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div><label className="ir-label">Optómetra</label><input className="ir-input" value={form.dr} onChange={e=>setForm({...form,dr:e.target.value})} placeholder="Nombre del optómetra"/></div>
          {[['OD','Ojo derecho'],['OS','Ojo izquierdo']].map(([ojo,label])=>(
            <div key={ojo}>
              <div className="micro" style={{ marginBottom:8 }}>{label} ({ojo})</div>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:8 }}>
                {['esfera','cilindro','eje','adicion'].map(f=>(
                  <div key={f}><label className="ir-label">{f.slice(0,3).toUpperCase()}</label>
                    <input className="ir-input" value={form[ojo][f]} onChange={e=>setForm({...form,[ojo]:{...form[ojo],[f]:e.target.value}})} placeholder={f==='eje'?'180':f==='adicion'?'+1.00':'-1.00'}/>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div><label className="ir-label">Distancia Pupilar (DP)</label><input className="ir-input" value={form.dp} onChange={e=>setForm({...form,dp:e.target.value})} placeholder="63 mm"/></div>
          <div><label className="ir-label">Notas del optómetra</label><textarea className="ir-input" style={{ resize:'vertical', minHeight:80 }} value={form.notas} onChange={e=>setForm({...form,notas:e.target.value})}/></div>
          <div style={{ display:'flex', gap:8 }}>
            <button type="button" className="ir-btn outline" style={{ flex:1, justifyContent:'center' }} onClick={()=>setModalOpen(false)}>Cancelar</button>
            <button type="submit" className="ir-btn primary" style={{ flex:1, justifyContent:'center' }}><Check size={14}/>Guardar fórmula</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
