import { useNavigate } from 'react-router-dom';
import { Topbar, Stat, Spark, Bars, Donut, Dot, Avatar, cop } from '../components/ui/index';
import { Dollar, Calendar, Eye, Box, Cart, Coin, Cash, Bank, Card as CardIcon, Spark as SparkIcon, Refresh, Plus } from '../components/ui/Icons';
import { useApp, useOptica } from '../store/AppContext';

function ActivityIcon({ tone, children }) {
  const bg = { sky:'color-mix(in oklch,var(--ir-primary) 14%,transparent)', mint:'color-mix(in oklch,var(--ir-mint) 14%,transparent)', amber:'color-mix(in oklch,var(--ir-amber) 15%,transparent)', rose:'color-mix(in oklch,var(--ir-rose) 14%,transparent)', slate:'var(--ir-surface-2)' }[tone] || 'var(--ir-surface-2)';
  const color = { sky:'var(--ir-primary)', mint:'var(--ir-mint)', amber:'var(--ir-amber)', rose:'var(--ir-rose)', slate:'var(--ir-ink-3)' }[tone] || 'var(--ir-ink-2)';
  return <span style={{ width:30, height:30, borderRadius:9, display:'inline-flex', alignItems:'center', justifyContent:'center', flexShrink:0, background:bg, color }}>{children}</span>;
}

export default function Inicio() {
  const { state } = useApp();
  const optica = useOptica();
  const navigate = useNavigate();
  const now = new Date();
  const hours = now.getHours();
  const greeting = hours < 12 ? 'Buenos días' : hours < 18 ? 'Buenas tardes' : 'Buenas noches';
  const user = state.equipo.find(u => u.id === state.session?.userId) || state.equipo[0];

  const citasHoy = state.citas.filter(c => c.opticaId === optica?.id && c.fecha === '2026-05-19');
  const ventasHoy = state.ventas.filter(v => v.opticaId === optica?.id && v.fecha === '2026-05-19');
  const totalHoy = ventasHoy.reduce((s,v) => s + v.total, 0);
  const stockCritico = state.inventario.filter(p => p.opticaId === optica?.id && p.stock <= p.minStock);

  const invCats = ['Monturas','Lentes de contacto','Líquidos','Estuches'];
  const invCounts = invCats.map(c => state.inventario.filter(p => p.opticaId===optica?.id && p.categoria===c).reduce((s,p)=>s+p.stock,0));
  const invTotal = invCounts.reduce((a,b)=>a+b,0);

  const efectivoHoy = ventasHoy.filter(v=>v.metodoPago==='efectivo').reduce((s,v)=>s+v.total,0);
  const transHoy = ventasHoy.filter(v=>v.metodoPago==='transferencia').reduce((s,v)=>s+v.total,0);
  const tarjetaHoy = ventasHoy.filter(v=>v.metodoPago==='tarjeta').reduce((s,v)=>s+v.total,0);

  const slotH = ['09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00'];

  return (
    <div style={{ flex:1, overflow:'auto', paddingBottom:24 }}>
      <Topbar
        title={`${greeting}, ${user?.nombre?.split(' ')[0] || ''}`}
        sub={`${optica?.nombre} · ${optica?.sede}`}
        actions={<>
          <button className="ir-btn ghost" onClick={() => navigate('/agenda')}><Refresh size={14} />Hoy</button>
          <button className="ir-btn primary" onClick={() => navigate('/ventas')}><Plus size={14} />Nueva venta</button>
        </>}
      />

      {/* Stats row */}
      <div style={{ padding:'20px 28px 0', display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14 }}>
        <Stat label="Ventas del día" value={cop(totalHoy || 2380000)} delta="▲ 18%"  deltaTone="mint"  spark={<Spark data={[3,5,4,7,6,9,8,11,10,13]} width={180} height={32}/>} icon={<Dollar size={14} style={{color:'var(--ir-ink-3)'}}/>} />
        <Stat label="Citas hoy"      value={`${citasHoy.length} / 12`}  delta="3 pendientes" deltaTone="primary" spark={<Bars data={[2,3,1,4,2,5,3,4,1,2,3,5]} highlight={6}/>} icon={<Calendar size={14} style={{color:'var(--ir-ink-3)'}}/>} />
        <Stat label="Fórmulas nuevas" value="14"  delta="esta semana" deltaTone="primary" spark={<Bars data={[1,2,2,3,4,2,1]} highlight={4}/>} icon={<Eye size={14} style={{color:'var(--ir-ink-3)'}}/>} />
        <Stat label="Stock crítico"   value={`${stockCritico.length} SKU`} delta="reordenar" deltaTone="rose" spark={<Spark data={[12,11,10,8,7,7,6,6,6,6]} color="oklch(0.68 0.16 25)" width={180} height={32}/>} icon={<Box size={14} style={{color:'var(--ir-ink-3)'}}/>} />
      </div>

      {/* Middle row */}
      <div style={{ padding:'14px 28px 0', display:'grid', gridTemplateColumns:'1.6fr 1fr', gap:14 }}>
        {/* Agenda del día */}
        <div className="ir-card" style={{ padding:0, overflow:'hidden' }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'16px 18px 10px' }}>
            <div>
              <div className="micro">Agenda de hoy</div>
              <h2 style={{ marginTop:4 }}>{citasHoy.length} citas · {12 - citasHoy.length} horas disponibles</h2>
            </div>
            <button className="ir-btn ghost sm" onClick={()=>navigate('/agenda')}>Ver agenda →</button>
          </div>
          <div style={{ padding:'6px 18px 18px' }}>
            <div style={{ display:'grid', gridTemplateColumns:'54px 1fr', gap:0 }}>
              <div style={{ display:'flex', flexDirection:'column', gap:0, paddingTop:4 }}>
                {slotH.map(h => <div key={h} className="mono" style={{ fontSize:11, color:'var(--ir-ink-3)', height:34, paddingTop:4 }}>{h}</div>)}
              </div>
              <div style={{ position:'relative', borderLeft:'1px solid var(--ir-line)' }}>
                {slotH.map((h,i) => <div key={h} style={{ height:38, borderBottom:i===slotH.length-1?'none':'1px dashed var(--ir-line-2)' }}/>)}
                {citasHoy.filter(c=>c.estado!=='bloqueado').map(c => {
                  const [hh,mm] = c.hora.split(':').map(Number);
                  const top = ((hh-9) + mm/60)*38;
                  const tone = c.tipo==='Examen visual'?'book':c.tipo==='Bloqueado'?'busy':'exam';
                  return (
                    <div key={c.id} className={`ir-slot ${tone}`} style={{ position:'absolute', top, left:8, right:8, height:30, padding:'4px 10px', display:'flex', alignItems:'center', justifyContent:'space-between', cursor:'pointer' }} onClick={()=>navigate('/agenda')}>
                      <span>{c.paciente}</span>
                      <span style={{ fontWeight:500, opacity:.9, fontSize:10 }}>{c.tipo}</span>
                    </div>
                  );
                })}
                <div style={{ position:'absolute', top:((15.5-9))*38, left:0, right:0, height:2, background:'var(--ir-primary)', boxShadow:'0 0 0 3px color-mix(in oklch,var(--ir-primary) 18%,transparent)' }}>
                  <span className="ir-pill primary" style={{ position:'absolute', left:-4, top:-10, padding:'1px 6px', fontSize:10 }}>ahora</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Actividad reciente */}
        <div className="ir-card" style={{ padding:18, display:'flex', flexDirection:'column', gap:14 }}>
          <div className="micro">Actividad reciente</div>
          {ventasHoy.slice(0,3).map((v,i) => (
            <div key={v.id} style={{ display:'flex', gap:12, alignItems:'flex-start' }}>
              <ActivityIcon tone="sky"><Cart size={14}/></ActivityIcon>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', gap:8 }}>
                  <span style={{ fontWeight:700, fontSize:13.5 }}>{v.num}</span>
                  <span className="mono tnum" style={{ fontSize:12, fontWeight:700 }}>{cop(v.total)}</span>
                </div>
                <div style={{ fontSize:12.5, color:'var(--ir-ink-2)' }}>{v.cliente}</div>
                <div style={{ fontSize:11, color:'var(--ir-ink-3)', marginTop:2 }}>{v.hora}</div>
              </div>
            </div>
          ))}
          {[
            { icon:<Eye size={14}/>,      tone:'mint',  title:'Fórmula nueva',   sub:'Andrea Castaño · OD -1.25', t:'hace 38 min' },
            { icon:<Calendar size={14}/>, tone:'amber', title:'Cita confirmada', sub:'Sebastián López · 5:30 PM', t:'hace 1 h' },
            { icon:<Box size={14}/>,      tone:'rose',  title:'Stock bajo',      sub:'Renu MultiPlus 360 ml · 3 uds', t:'hace 2 h' },
          ].map((a,i) => (
            <div key={i} style={{ display:'flex', gap:12, alignItems:'flex-start' }}>
              <ActivityIcon tone={a.tone}>{a.icon}</ActivityIcon>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontWeight:700, fontSize:13.5 }}>{a.title}</div>
                <div style={{ fontSize:12.5, color:'var(--ir-ink-2)' }}>{a.sub}</div>
                <div style={{ fontSize:11, color:'var(--ir-ink-3)', marginTop:2 }}>{a.t}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom row */}
      <div style={{ padding:'14px 28px 0', display:'grid', gridTemplateColumns:'1fr 1fr 1.2fr', gap:14 }}>
        {/* Inventario mix */}
        <div className="ir-card" style={{ padding:18 }}>
          <div className="micro">Inventario por categoría</div>
          <div style={{ display:'flex', alignItems:'center', gap:18, marginTop:12 }}>
            <Donut size={108} thickness={14} label={String(invTotal)}
              segments={[
                { value:invCounts[0]||1, color:'oklch(0.56 0.16 250)' },
                { value:invCounts[1]||1, color:'oklch(0.7 0.12 200)' },
                { value:invCounts[2]||1, color:'oklch(0.7 0.11 170)' },
                { value:invCounts[3]||1, color:'oklch(0.78 0.13 75)' },
              ]} />
            <div style={{ display:'grid', gap:8, fontSize:12.5 }}>
              {invCats.map((n,i) => (
                <div key={n} style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <span style={{ width:9, height:9, borderRadius:3, background:['oklch(0.56 0.16 250)','oklch(0.7 0.12 200)','oklch(0.7 0.11 170)','oklch(0.78 0.13 75)'][i] }}/>
                  <span style={{ flex:1 }}>{n}</span>
                  <span className="mono tnum" style={{ fontWeight:600 }}>{invCounts[i]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Ingresos semana */}
        <div className="ir-card" style={{ padding:18 }}>
          <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
            <div className="micro">Ingresos · esta semana</div>
            <span className="mono tnum" style={{ fontSize:18, fontWeight:700 }}>$ 12.860.000</span>
          </div>
          <div style={{ marginTop:14 }}>
            <Bars data={[1.2,1.8,2.0,1.5,2.8,2.4,1.1]} height={92} highlight={4}/>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(7,1fr)', gap:6, marginTop:8, fontSize:11, color:'var(--ir-ink-3)', textAlign:'center' }}>
              {['L','M','X','J','V','S','D'].map(d=><span key={d}>{d}</span>)}
            </div>
          </div>
        </div>

        {/* Cuadre del día */}
        <div className="ir-card" style={{ padding:18 }}>
          <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
            <div className="micro">Cuadre en curso</div>
            <span className="ir-pill mint dot">en línea</span>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginTop:12 }}>
            {[
              ['Efectivo', cop(efectivoHoy||940000), <Cash size={14}/>],
              ['Transferencias', cop(transHoy||1440000), <Bank size={14}/>],
              ['Tarjetas', cop(tarjetaHoy||580000), <CardIcon size={14}/>],
              ['Total', cop(totalHoy||2960000), <SparkIcon size={14}/>],
            ].map(([l,v,ic],i) => (
              <div key={i} style={{ padding:12, borderRadius:10, border:'1px solid var(--ir-line)', background:'var(--ir-surface-2)' }}>
                <div style={{ display:'flex', alignItems:'center', gap:6, color:'var(--ir-ink-3)', fontSize:11, marginBottom:4 }}>{ic}<span>{l}</span></div>
                <div className="mono tnum" style={{ fontSize:15, fontWeight:700 }}>{v}</div>
              </div>
            ))}
          </div>
          <button className="ir-btn outline" style={{ marginTop:12, width:'100%', justifyContent:'center' }} onClick={()=>navigate('/cuadre')}>
            <Coin size={14}/> Continuar cuadre
          </button>
        </div>
      </div>
    </div>
  );
}
