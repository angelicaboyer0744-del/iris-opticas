import { useState } from 'react';
import { Topbar, Dot, cop } from '../components/ui/index';
import { Print, Send, Lock, Cash, Bank, Card as CardIcon, X } from '../components/ui/Icons';
import { useApp, useOptica } from '../store/AppContext';

const DENOMS = [100000,50000,20000,10000,5000,2000,1000];

export default function Cuadre() {
  const { state, dispatch } = useApp();
  const optica = useOptica();
  const vendedor = state.equipo.find(u=>u.id===state.session?.userId) || state.equipo[0];

  const ventasHoy = state.ventas.filter(v=>v.opticaId===optica?.id && v.fecha===new Date().toISOString().split('T')[0]);
  const totalHoy = ventasHoy.reduce((s,v)=>s+v.total, 0) || 2960000;
  const efectivoVentas = ventasHoy.filter(v=>v.metodoPago==='efectivo').reduce((s,v)=>s+v.total, 0) || 1380000;
  const transVentas = ventasHoy.filter(v=>v.metodoPago==='transferencia').reduce((s,v)=>s+v.total, 0) || 1000000;
  const tarjetaVentas = ventasHoy.filter(v=>v.metodoPago==='tarjeta').reduce((s,v)=>s+v.total, 0) || 580000;

  const [cantidades, setCantidades] = useState(Object.fromEntries(DENOMS.map(d=>[d,0])));
  const [monedas, setMonedas] = useState(0);
  const [cerrado, setCerrado] = useState(false);

  const base = 200000;
  const conteoEfectivo = DENOMS.reduce((s,d)=>s+d*cantidades[d], 0) + monedas;
  const esperadoEfectivo = efectivoVentas;
  const diferencia = conteoEfectivo - esperadoEfectivo;

  const today = new Date();
  const dias = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
  const meses = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];

  function handleCerrar() {
    const cuadre = {
      id:'cuadre-'+Date.now(), opticaId:optica.id, fecha:today.toISOString().split('T')[0],
      turno:'tarde', vendedor:vendedor?.nombre,
      totalVentas:totalHoy, efectivo:efectivoVentas, transferencias:transVentas, tarjetas:tarjetaVentas,
      conteoEfectivo, diferencia, cerrado:true
    };
    dispatch({ type:'CERRAR_CUADRE', payload:cuadre });
    setCerrado(true);
  }

  const movimientos = [...ventasHoy].sort((a,b)=>a.hora>b.hora?1:-1).slice(0,8);

  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
      <Topbar
        title="Cuadre de caja"
        sub={`${dias[today.getDay()]} ${today.getDate()} de ${meses[today.getMonth()]} · turno tarde · ${vendedor?.nombre}`}
        actions={<>
          <button className="ir-btn ghost"><Print size={14}/>Imprimir</button>
          <button className="ir-btn outline"><Send size={14}/>Enviar al admin</button>
          <button className="ir-btn primary" onClick={handleCerrar} disabled={cerrado}><Lock size={14}/>{cerrado?'Caja cerrada':'Cerrar caja'}</button>
        </>}
      />

      {cerrado && (
        <div style={{ margin:'12px 28px 0', padding:'12px 16px', borderRadius:12, background:'color-mix(in oklch,var(--ir-mint) 14%,transparent)', color:'var(--ir-mint)', fontSize:14, fontWeight:600 }}>
          ✓ Caja cerrada correctamente. Diferencia: {diferencia===0?'$ 0 (cuadra perfecta)':cop(Math.abs(diferencia))+' '+(diferencia>0?'sobrante':'faltante')}
        </div>
      )}

      <div style={{ flex:1, padding:'16px 28px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, overflow:'auto' }}>
        {/* Resumen */}
        <div className="ir-card" style={{ padding:0, overflow:'hidden', position:'relative' }}>
          <div className="ir-halo b1" style={{ width:280, height:280, top:-160, right:-120 }}/>
          <div style={{ padding:22 }}>
            <div className="micro">Resumen del día</div>
            <div style={{ display:'flex', alignItems:'baseline', gap:12, marginTop:6 }}>
              <span className="mono tnum" style={{ fontSize:32, fontWeight:800, letterSpacing:'-0.02em' }}>{cop(totalHoy)}</span>
              <span className="ir-pill mint dot">+18% vs ayer</span>
            </div>
            <div style={{ fontSize:12.5, color:'var(--ir-ink-2)', marginTop:4 }}>{ventasHoy.length} ventas</div>

            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:10, marginTop:18 }}>
              {[['Efectivo',efectivoVentas,<Cash size={14}/>,'mint'],['Transferencias',transVentas,<Bank size={14}/>,'sky'],['Tarjetas',tarjetaVentas,<CardIcon size={14}/>,'amber']].map(([l,v,ic,t])=>(
                <div key={l} style={{ padding:14, borderRadius:12, border:'1px solid var(--ir-line)', background:'var(--ir-surface)' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:6, color:'var(--ir-ink-2)', fontSize:12 }}><Dot tone={t}/>{ic}<span style={{ fontSize:11 }}>{l}</span></div>
                  <div className="mono tnum" style={{ fontSize:16, fontWeight:700, marginTop:8 }}>{cop(v)}</div>
                </div>
              ))}
            </div>

            <div className="ir-divider" style={{ margin:'18px 0' }}/>
            <div className="micro" style={{ marginBottom:10 }}>Movimientos del día</div>
            {movimientos.length === 0
              ? <p style={{ fontSize:13, color:'var(--ir-ink-3)' }}>Sin ventas registradas hoy</p>
              : movimientos.map((v,i)=>(
                <div key={v.id} style={{ display:'grid', gridTemplateColumns:'50px 100px 1fr 100px 70px', gap:10, fontSize:12.5, padding:'8px 0', borderBottom:i<movimientos.length-1?'1px solid var(--ir-line-2)':'none' }}>
                  <span className="mono" style={{ color:'var(--ir-ink-3)' }}>{v.hora}</span>
                  <span className="mono" style={{ fontWeight:700 }}>{v.num}</span>
                  <span style={{ overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{v.cliente}</span>
                  <span className="mono tnum" style={{ textAlign:'right', fontWeight:700 }}>{cop(v.total)}</span>
                  <span style={{ textAlign:'right' }}>
                    <span className={`ir-pill ${v.metodoPago==='efectivo'?'mint':v.metodoPago==='transferencia'?'primary':'amber'}`} style={{ fontSize:10, padding:'2px 6px' }}>{v.metodoPago}</span>
                  </span>
                </div>
              ))
            }
          </div>
        </div>

        {/* Conteo de efectivo */}
        <div className="ir-card" style={{ padding:22 }}>
          <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom:18 }}>
            <div>
              <div className="micro">Conteo de efectivo</div>
              <h2 style={{ marginTop:4 }}>Caja física</h2>
            </div>
            <span className={`ir-pill ${diferencia===0?'mint':diferencia>0?'amber':'rose'}`}>
              {diferencia===0 ? '✓ cuadra' : diferencia>0 ? `+ ${cop(diferencia)}` : `− ${cop(-diferencia)}`}
            </span>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 72px 1fr', gap:6 }}>
            <span className="micro">Denominación</span>
            <span className="micro" style={{ textAlign:'center' }}>Cant.</span>
            <span className="micro" style={{ textAlign:'right' }}>Total</span>
            {DENOMS.map(d=>(
              <>
                <div key={`l${d}`} className="mono" style={{ padding:'8px 10px', borderRadius:8, background:'var(--ir-surface-2)', display:'flex', alignItems:'center', gap:6, fontWeight:600, fontSize:12.5 }}>
                  <Cash size={12} style={{ color:'var(--ir-ink-3)' }}/>${(d/1000).toFixed(0)}k
                </div>
                <input key={`i${d}`} type="number" min="0" className="ir-input mono" value={cantidades[d]||''} onChange={e=>setCantidades({...cantidades,[d]:Math.max(0,parseInt(e.target.value)||0)})}
                  style={{ textAlign:'center', fontWeight:700, padding:'8px 4px', borderRadius:8, fontSize:13 }}/>
                <div key={`t${d}`} className="mono tnum" style={{ padding:'8px 12px', borderRadius:8, background:'var(--ir-surface-2)', textAlign:'right', fontWeight:700, fontSize:13, display:'flex', alignItems:'center', justifyContent:'flex-end' }}>
                  {cop(d*(cantidades[d]||0))}
                </div>
              </>
            ))}
            <div className="mono" style={{ padding:'8px 10px', borderRadius:8, background:'var(--ir-surface-2)', display:'flex', alignItems:'center', gap:6, fontWeight:600, fontSize:12.5 }}>
              <Cash size={12} style={{ color:'var(--ir-ink-3)' }}/>Monedas
            </div>
            <input type="number" min="0" className="ir-input mono" value={monedas||''} onChange={e=>setMonedas(Math.max(0,parseInt(e.target.value)||0))}
              style={{ textAlign:'center', fontWeight:700, padding:'8px 4px', borderRadius:8, fontSize:13 }}/>
            <div className="mono tnum" style={{ padding:'8px 12px', borderRadius:8, background:'var(--ir-surface-2)', textAlign:'right', fontWeight:700, fontSize:13, display:'flex', alignItems:'center', justifyContent:'flex-end' }}>
              {cop(monedas)}
            </div>
          </div>

          <div className="ir-divider" style={{ margin:'16px 0' }}/>
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            {[
              ['Base inicial', cop(base)],
              ['Ventas en efectivo', cop(efectivoVentas)],
            ].map(([l,v])=>(
              <div key={l} style={{ display:'flex', justifyContent:'space-between', fontSize:13 }}>
                <span style={{ color:'var(--ir-ink-2)' }}>{l}</span>
                <span className="mono tnum" style={{ fontWeight:600 }}>{v}</span>
              </div>
            ))}
            <div className="ir-divider"/>
            <div style={{ display:'flex', justifyContent:'space-between', fontSize:13 }}>
              <span style={{ fontWeight:700 }}>Efectivo esperado</span>
              <span className="mono tnum" style={{ fontWeight:800 }}>{cop(esperadoEfectivo)}</span>
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', fontSize:13 }}>
              <span style={{ fontWeight:700 }}>Efectivo contado</span>
              <span className="mono tnum" style={{ fontWeight:800 }}>{cop(conteoEfectivo)}</span>
            </div>
            <div className="ir-divider"/>
            <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', padding:'10px 12px', borderRadius:10, background: diferencia===0?'color-mix(in oklch,var(--ir-mint) 12%,transparent)':diferencia>0?'color-mix(in oklch,var(--ir-amber) 12%,transparent)':'color-mix(in oklch,var(--ir-rose) 12%,transparent)' }}>
              <span style={{ fontWeight:700 }}>Diferencia</span>
              <span className="mono tnum" style={{ fontWeight:800, fontSize:18, color:diferencia===0?'var(--ir-mint)':diferencia>0?'var(--ir-amber)':'var(--ir-rose)' }}>
                {diferencia===0 ? cop(0) : (diferencia>0 ? `+ ${cop(diferencia)}` : `− ${cop(-diferencia)}`)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
