import { useState } from 'react';
import { Topbar, TabStrip, ProductSlot, Avatar, cop, Modal } from '../components/ui/index';
import { X, Plus, Check, Print, Send, FileIcon, Cash, Card as CardIcon, Bank, Spark as SparkIcon, Eye, Refresh, QR } from '../components/ui/Icons';
import { useApp, useOptica } from '../store/AppContext';

const LENS_OPTS = {
  'Tipo':       ['Monofocal','Bifocal','Progresivo'],
  'Material':   ['CR-39','Policarbonato','Hi-Index'],
  'Tratamiento':['Sin AR','Antirreflejo','Filtro azul','Blue+AR'],
  'Color':      ['Transparente','Fotosensible','Polarizado'],
};

export default function Ventas() {
  const { state, dispatch } = useApp();
  const optica = useOptica();
  const vendedor = state.equipo.find(u=>u.id===state.session?.userId) || state.equipo[0];

  const [cliente, setCliente] = useState(null);
  const [lineas, setLineas] = useState([]);
  const [metodoPago, setMetodoPago] = useState('efectivo');
  const [lensOpts, setLensOpts] = useState({ 'Tipo':'Monofocal','Material':'CR-39','Tratamiento':'Sin AR','Color':'Transparente' });
  const [tabCatalogo, setTabCatalogo] = useState('Montura');
  const [showFactura, setShowFactura] = useState(false);
  const [ventaGuardada, setVentaGuardada] = useState(null);

  const pacientes = state.pacientes.filter(p=>p.opticaId===optica?.id);
  const inventario = state.inventario.filter(p=>p.opticaId===optica?.id);
  const ventasHoy = state.ventas.filter(v=>v.opticaId===optica?.id);
  const numVenta = `POS-${String(ventasHoy.length + 2810).padStart(6,'0')}`;

  const catMap = { 'Montura':'Monturas','Lente':'Lentes','LC':'Lentes de contacto','Líquido':'Líquidos','Estuche':'Estuches' };
  const catalogoItems = inventario.filter(p=>{
    if (tabCatalogo==='Montura') return p.categoria==='Monturas';
    if (tabCatalogo==='LC')      return p.categoria==='Lentes de contacto';
    if (tabCatalogo==='Líquido') return p.categoria==='Líquidos';
    if (tabCatalogo==='Estuche') return p.categoria==='Estuches';
    return false;
  });

  function addLinea(prod) {
    setLineas(prev => {
      const ex = prev.find(l=>l.id===prod.id);
      if (ex) return prev.map(l=>l.id===prod.id?{...l,qty:l.qty+1}:l);
      return [...prev, { id:prod.id, sku:prod.sku, nombre:prod.nombre, precio:prod.precio, qty:1, kind:tabCatalogo, tono:prod.tono }];
    });
  }

  function setQty(id, delta) {
    setLineas(prev => prev.map(l=>l.id===id?{...l,qty:Math.max(0,l.qty+delta)}:l).filter(l=>l.qty>0));
  }

  const subtotal = lineas.reduce((s,l)=>s+l.precio*l.qty, 0);
  const iva = Math.round(subtotal*0.19);
  const total = subtotal+iva;

  function handleCobrar() {
    if (!lineas.length) return;
    const venta = {
      id:'v-'+Date.now(), opticaId:optica.id,
      fecha: new Date().toISOString().split('T')[0],
      hora: new Date().toTimeString().slice(0,5),
      num: numVenta,
      vendedor: vendedor?.nombre,
      clienteId: cliente?.id, cliente: cliente?.nombre || 'Cliente general',
      items: lineas,
      subtotal, iva, total, metodoPago, estado:'pagada'
    };
    dispatch({ type:'ADD_VENTA', payload:venta });
    setVentaGuardada(venta);
    setShowFactura(true);
    setLineas([]);
    setCliente(null);
  }

  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
      <Topbar
        title="Nueva venta"
        sub={`Vendedor: ${vendedor?.nombre} · ${numVenta}`}
        actions={<>
          <button className="ir-btn ghost" onClick={()=>setLineas([])}><X size={14}/>Cancelar</button>
          <button className="ir-btn outline"><FileIcon size={14}/>Borrador</button>
          <button className="ir-btn primary" onClick={handleCobrar} disabled={!lineas.length}>
            <Check size={14}/>Cobrar {lineas.length?cop(total):''}
          </button>
        </>}
      />

      <div style={{ flex:1, padding:'20px 28px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, overflow:'hidden' }}>
        {/* LEFT */}
        <div style={{ display:'flex', flexDirection:'column', gap:14, overflow:'auto' }}>
          {/* Cliente */}
          <div className="ir-card" style={{ padding:16, flexShrink:0 }}>
            <div className="micro" style={{ marginBottom:10 }}>Cliente</div>
            {cliente ? (
              <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                <Avatar name={cliente.nombre} tone="mint" size={42}/>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontWeight:700, fontSize:14.5 }}>{cliente.nombre}</div>
                  <div style={{ fontSize:12, color:'var(--ir-ink-3)' }}>CC {cliente.cedula}</div>
                </div>
                <button className="ir-btn ghost sm" onClick={()=>setCliente(null)}><Refresh size={13}/>Cambiar</button>
              </div>
            ) : (
              <div>
                <input className="ir-input" placeholder="Buscar cliente por nombre o cédula…"
                  onChange={e => {
                    const v = e.target.value.toLowerCase();
                    if (v.length > 2) {
                      const found = pacientes.find(p=>p.nombre.toLowerCase().includes(v)||p.cedula.includes(v));
                      if (found) setCliente(found);
                    }
                  }}
                />
                <div style={{ display:'flex', flexWrap:'wrap', gap:6, marginTop:8 }}>
                  {pacientes.slice(0,4).map(p=>(
                    <button key={p.id} className="ir-pill" style={{ cursor:'pointer' }} onClick={()=>setCliente(p)}>{p.nombre.split(' ').slice(0,2).join(' ')}</button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Catálogo */}
          <div className="ir-card" style={{ padding:16, flex:1, display:'flex', flexDirection:'column', gap:12, minHeight:0 }}>
            <div style={{ display:'flex', alignItems:'center', gap:8, flexShrink:0 }}>
              <span className="micro" style={{ flex:1 }}>Agregar al ticket</span>
              <TabStrip tabs={['Montura','Lente','LC','Líquido','Estuche']} value={tabCatalogo} onChange={setTabCatalogo}/>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10, overflow:'auto' }}>
              {tabCatalogo === 'Lente' ? (
                <div style={{ gridColumn:'1/-1' }}>
                  <p style={{ fontSize:13, color:'var(--ir-ink-2)' }}>Los lentes se configuran en la sección de abajo.</p>
                </div>
              ) : catalogoItems.map(p=>(
                <div key={p.id} onClick={()=>addLinea(p)}
                  style={{ border:`1.5px solid ${lineas.find(l=>l.id===p.id)?'var(--ir-primary)':'var(--ir-line)'}`, borderRadius:12, padding:8, display:'flex', flexDirection:'column', gap:8, cursor:'pointer', background:lineas.find(l=>l.id===p.id)?'color-mix(in oklch,var(--ir-primary) 4%,var(--ir-surface))':'var(--ir-surface)' }}>
                  <ProductSlot tone={p.tono} size="100%" radius={8}/>
                  <div>
                    <span className="mono" style={{ fontSize:10, color:'var(--ir-ink-3)' }}>{p.sku}</span>
                    <div style={{ fontSize:12.5, fontWeight:700, lineHeight:1.2, marginTop:2 }}>{p.nombre}</div>
                    <div className="mono tnum" style={{ fontSize:12, color:'var(--ir-primary)', fontWeight:700, marginTop:2 }}>$ {Math.round(p.precio/1000)}k</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Config lente */}
          <div className="ir-card" style={{ padding:16, flexShrink:0 }}>
            <div className="micro" style={{ marginBottom:12 }}>Configuración del lente</div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:10 }}>
              {Object.entries(LENS_OPTS).map(([label, opts])=>(
                <div key={label}>
                  <div className="micro" style={{ marginBottom:6 }}>{label}</div>
                  <div style={{ display:'flex', flexWrap:'wrap', gap:4 }}>
                    {opts.map(o=>(
                      <button key={o} onClick={()=>setLensOpts(s=>({...s,[label]:o}))}
                        className={`ir-btn xs ${lensOpts[label]===o?'primary':'outline'}`}>{o}</button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <button className="ir-btn outline sm" style={{ marginTop:12 }} onClick={()=>{
              const lente = { id:'LENTE-'+Date.now(), sku:'LN-'+lensOpts['Tipo'].slice(0,4).toUpperCase(), nombre:`Lente ${lensOpts['Tipo']} ${lensOpts['Tratamiento']}`, precio:350000, qty:1, kind:'Lente', tono:'mint' };
              setLineas(prev=>[...prev,lente]);
            }}><Plus size={13}/> Agregar lente configurado</button>
          </div>
        </div>

        {/* RIGHT: Ticket */}
        <div className="ir-card" style={{ padding:0, display:'flex', flexDirection:'column', overflow:'hidden' }}>
          <div style={{ padding:'16px 18px 12px', display:'flex', alignItems:'center', justifyContent:'space-between', borderBottom:'1px solid var(--ir-line)', flexShrink:0 }}>
            <div>
              <div className="micro">Ticket de venta</div>
              <div style={{ fontWeight:700, fontSize:15, marginTop:2 }}>{lineas.length} ítems · {numVenta}</div>
            </div>
            <span className="ir-pill primary dot">Factura electrónica · DIAN</span>
          </div>

          <div style={{ flex:1, overflow:'auto' }}>
            {lineas.length === 0
              ? <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:'100%', color:'var(--ir-ink-3)', fontSize:14 }}>Agrega productos al ticket</div>
              : lineas.map((l,i)=>(
                <div key={l.id} style={{ display:'grid', gridTemplateColumns:'54px 1fr auto', gap:12, padding:'12px 18px', borderBottom:'1px solid var(--ir-line-2)', alignItems:'center' }}>
                  <ProductSlot tone={l.tono||'sky'} size={54} radius={10}/>
                  <div style={{ minWidth:0 }}>
                    <div style={{ fontWeight:700, fontSize:13.5 }}>{l.nombre}</div>
                    <div className="mono" style={{ fontSize:10.5, color:'var(--ir-ink-3)', marginTop:4 }}>{l.sku}</div>
                  </div>
                  <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:6 }}>
                    <span className="mono tnum" style={{ fontWeight:700, fontSize:13.5 }}>{cop(l.qty*l.precio)}</span>
                    <div style={{ display:'flex', alignItems:'center', gap:4 }}>
                      <button className="ir-ibtn sm" onClick={()=>setQty(l.id,-1)}><X size={11}/></button>
                      <span className="mono tnum" style={{ fontSize:12, padding:'0 6px', fontWeight:700 }}>{l.qty}</span>
                      <button className="ir-ibtn sm" onClick={()=>setQty(l.id,1)}><Plus size={11}/></button>
                    </div>
                  </div>
                </div>
              ))
            }
          </div>

          <div style={{ padding:'14px 18px', borderTop:'1px solid var(--ir-line)', background:'var(--ir-surface-2)', flexShrink:0 }}>
            <div style={{ display:'flex', justifyContent:'space-between', fontSize:13, color:'var(--ir-ink-2)', marginBottom:6 }}>
              <span>Subtotal</span><span className="mono tnum">{cop(subtotal)}</span>
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', fontSize:13, color:'var(--ir-ink-2)', marginBottom:6 }}>
              <span>IVA 19%</span><span className="mono tnum">{cop(iva)}</span>
            </div>
            <div className="ir-divider" style={{ margin:'8px 0' }}/>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline' }}>
              <span style={{ fontSize:13, color:'var(--ir-ink-2)' }}>Total a pagar</span>
              <span className="mono tnum" style={{ fontSize:26, fontWeight:800, letterSpacing:'-0.02em' }}>{cop(total)}</span>
            </div>

            <div className="micro" style={{ marginTop:14, marginBottom:8 }}>Forma de pago</div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:8 }}>
              {[['Efectivo',<Cash size={15}/>],['Tarjeta',<CardIcon size={15}/>],['Transferencia',<Bank size={15}/>],['Mixto',<SparkIcon size={15}/>]].map(([n,ic])=>(
                <button key={n} onClick={()=>setMetodoPago(n.toLowerCase())}
                  className={`ir-btn sm ${metodoPago===n.toLowerCase()?'primary':'outline'}`}
                  style={{ justifyContent:'center', flexDirection:'column', gap:5, padding:'8px 4px', height:54 }}>
                  {ic}<span style={{ fontSize:11 }}>{n}</span>
                </button>
              ))}
            </div>
            <div style={{ display:'flex', gap:8, marginTop:12 }}>
              <button className="ir-btn outline sm" style={{ flex:1, justifyContent:'center' }}><Print size={13}/>Imprimir</button>
              <button className="ir-btn outline sm" style={{ flex:1, justifyContent:'center' }}><Send size={13}/>Email</button>
            </div>
          </div>
        </div>
      </div>

      {/* Factura modal */}
      <Modal open={showFactura} onClose={()=>setShowFactura(false)}>
        {ventaGuardada && (
          <>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
              <div>
                <span className="ir-pill mint dot" style={{ marginBottom:8 }}>Venta registrada</span>
                <h2>{ventaGuardada.num}</h2>
              </div>
              <button className="ir-ibtn" onClick={()=>setShowFactura(false)}><X size={14}/></button>
            </div>
            <div style={{ padding:18, borderRadius:14, border:'1px solid var(--ir-line)', background:'var(--ir-surface-2)' }}>
              <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:14 }}>
                <span style={{ width:36, height:36, borderRadius:10, background:'var(--ir-primary)', color:'white', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800, fontSize:13 }}>{optica?.logo}</span>
                <div>
                  <div style={{ fontWeight:800 }}>{optica?.nombre}</div>
                  <div style={{ fontSize:11, color:'var(--ir-ink-3)' }}>NIT {optica?.nit}</div>
                </div>
              </div>
              <div className="ir-divider" style={{ marginBottom:12 }}/>
              <div className="micro" style={{ marginBottom:10 }}>FACTURA ELECTRÓNICA · DIAN</div>
              {ventaGuardada.items.map((it,i)=>(
                <div key={i} style={{ display:'grid', gridTemplateColumns:'1fr auto', gap:4, fontSize:12.5, marginBottom:4 }}>
                  <span style={{ color:'var(--ir-ink-2)' }}>{it.qty>1?`${it.qty}× `:''}{it.nombre}</span>
                  <span className="mono tnum">{cop(it.qty*it.precio)}</span>
                </div>
              ))}
              <div className="ir-divider" style={{ margin:'10px 0' }}/>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:13, color:'var(--ir-ink-2)', marginBottom:4 }}>
                <span>Subtotal</span><span className="mono tnum">{cop(ventaGuardada.subtotal)}</span>
              </div>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:13, color:'var(--ir-ink-2)', marginBottom:8 }}>
                <span>IVA 19%</span><span className="mono tnum">{cop(ventaGuardada.iva)}</span>
              </div>
              <div style={{ display:'flex', justifyContent:'space-between' }}>
                <span style={{ fontWeight:700 }}>Total</span>
                <span className="mono tnum" style={{ fontWeight:800, fontSize:18 }}>{cop(ventaGuardada.total)}</span>
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:10, marginTop:14, fontSize:11, color:'var(--ir-ink-3)' }}>
                <QR size={36} style={{ background:'var(--ir-surface)', padding:4, borderRadius:4, color:'var(--ir-ink-2)' }}/>
                <span>CUFE {ventaGuardada.id.slice(-8)}… · DIAN aprobada<br/>Generada por Iris OS</span>
              </div>
            </div>
            <div style={{ display:'flex', gap:8, marginTop:16 }}>
              <button className="ir-btn outline" style={{ flex:1, justifyContent:'center' }} onClick={()=>window.print()}><Print size={14}/>Imprimir</button>
              <button className="ir-btn primary" style={{ flex:1, justifyContent:'center' }} onClick={()=>setShowFactura(false)}><Check size={14}/>Listo</button>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
