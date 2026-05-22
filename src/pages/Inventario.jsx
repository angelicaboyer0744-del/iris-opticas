import { useState } from 'react';
import { Topbar, TabStrip, ProductSlot, Dot, cop, Modal } from '../components/ui/index';
import { Plus, Upload, Barcode, Grid, List, Refresh, Tag, X } from '../components/ui/Icons';
import { useApp, useOptica } from '../store/AppContext';

const CATS = ['Monturas','Lentes de contacto','Líquidos','Estuches'];
const TONOS = ['sky','mint','amber','rose','slate'];

export default function Inventario() {
  const { state, dispatch } = useApp();
  const optica = useOptica();
  const [cat, setCat] = useState('Monturas');
  const [selected, setSelected] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({ sku:'', nombre:'', categoria:'Monturas', stock:'', minStock:'3', precio:'', costo:'', color:'', marca:'', tono:'sky' });

  const inventario = state.inventario.filter(p => p.opticaId === optica?.id);
  const lista = inventario.filter(p => p.categoria === cat);
  const counts = Object.fromEntries(CATS.map(c=>[c, inventario.filter(p=>p.categoria===c).length]));

  function openAdd() { setForm({ sku:'', nombre:'', categoria:cat, stock:'', minStock:'3', precio:'', costo:'', color:'', marca:'', tono:'sky' }); setEditMode(false); setModalOpen(true); }
  function openEdit(p) { setForm({...p, stock:String(p.stock), minStock:String(p.minStock), precio:String(p.precio), costo:String(p.costo)}); setEditMode(true); setModalOpen(true); }

  function handleSave(e) {
    e.preventDefault();
    const payload = { ...form, opticaId:optica.id, id:editMode?form.id:('P-'+Date.now()), stock:Number(form.stock), minStock:Number(form.minStock), precio:Number(form.precio), costo:Number(form.costo) };
    dispatch({ type: editMode?'UPDATE_PRODUCTO':'ADD_PRODUCTO', payload });
    setModalOpen(false);
    if (!editMode) setSelected(null);
  }

  function handleDelete(id) {
    if (confirm('¿Eliminar este producto?')) {
      dispatch({ type:'DELETE_PRODUCTO', payload:id });
      setSelected(null);
    }
  }

  const sel = selected ? inventario.find(p=>p.id===selected) : null;

  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
      <Topbar
        title="Inventario"
        sub={`${inventario.length} ítems · ${inventario.filter(p=>p.stock<=p.minStock).length} con stock crítico`}
        actions={<>
          <button className="ir-btn ghost"><Upload size={14}/>Importar CSV</button>
          <button className="ir-btn outline"><Barcode size={14}/>Etiquetas</button>
          <button className="ir-btn primary" onClick={openAdd}><Plus size={14}/>Nuevo producto</button>
        </>}
      />

      <div style={{ padding:'14px 28px 0', display:'flex', alignItems:'center', gap:8, flexShrink:0 }}>
        {CATS.map(c => (
          <button key={c} onClick={()=>setCat(c)} className={`ir-btn sm ${cat===c?'primary':'outline'}`}>
            <span>{c}</span>
            <span className="mono tnum" style={{ opacity:.55, fontSize:11, marginLeft:4 }}>{counts[c]||0}</span>
          </button>
        ))}
        <div style={{ marginLeft:'auto', display:'flex', gap:6 }}>
          <button className="ir-ibtn"><Grid size={14}/></button>
          <button className="ir-ibtn"><List size={14}/></button>
        </div>
      </div>

      <div style={{ flex:1, padding:'16px 28px', display:'grid', gridTemplateColumns:'1fr 320px', gap:16, overflow:'hidden' }}>
        {/* Grid */}
        <div className="ir-card" style={{ padding:18, overflow:'auto' }}>
          {lista.length === 0
            ? <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', height:200, gap:12, color:'var(--ir-ink-3)' }}>
                <span style={{ fontSize:14 }}>Sin productos en esta categoría</span>
                <button className="ir-btn primary sm" onClick={openAdd}><Plus size={13}/>Agregar</button>
              </div>
            : <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(160px,1fr))', gap:14 }}>
                {lista.map(p => (
                  <div key={p.id} onClick={()=>setSelected(p.id)}
                    style={{ display:'flex', flexDirection:'column', gap:8, padding:10, borderRadius:14, border:`1.5px solid ${selected===p.id?'var(--ir-primary)':'var(--ir-line)'}`, background: selected===p.id?'color-mix(in oklch,var(--ir-primary) 4%,var(--ir-surface))':'var(--ir-surface)', position:'relative', cursor:'pointer', transition:'border-color .15s' }}>
                    <div style={{ position:'relative' }}>
                      <ProductSlot tone={p.tono} size="100%" radius={10}/>
                      <div style={{ position:'absolute', top:8, right:8 }}>
                        {p.stock===0 ? <span className="ir-pill rose" style={{ fontSize:10, padding:'2px 7px' }}>Agotado</span>
                          : p.stock<=p.minStock ? <span className="ir-pill amber" style={{ fontSize:10, padding:'2px 7px' }}>Bajo·{p.stock}</span>
                          : <span className="ir-pill" style={{ fontSize:10, padding:'2px 7px', background:'rgba(255,255,255,0.8)', backdropFilter:'blur(4px)' }}>{p.stock} uds</span>}
                      </div>
                    </div>
                    <div style={{ display:'flex', flexDirection:'column', gap:4 }}>
                      <span className="mono" style={{ fontSize:10, color:'var(--ir-ink-3)' }}>{p.sku}</span>
                      <span style={{ fontWeight:700, fontSize:13, lineHeight:1.2 }}>{p.nombre}</span>
                      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
                        <span style={{ fontSize:11, color:'var(--ir-ink-2)' }}>{p.color||p.marca}</span>
                        <span className="mono tnum" style={{ fontWeight:700, fontSize:12 }}>$ {Math.round(p.precio/1000)}k</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
          }
        </div>

        {/* Detail panel */}
        <aside className="ir-card" style={{ padding:18, display:'flex', flexDirection:'column', gap:12, overflow:'auto' }}>
          {sel ? <>
            <ProductSlot tone={sel.tono} size="100%" radius={12}/>
            <div>
              <span className="mono" style={{ fontSize:10, color:'var(--ir-ink-3)' }}>{sel.sku} · {sel.marca}</span>
              <h2 style={{ marginTop:4 }}>{sel.nombre}</h2>
              <span className={`ir-pill ${sel.stock===0?'rose':sel.stock<=sel.minStock?'amber':'mint'}`} style={{ marginTop:8 }}>
                {sel.stock===0 ? 'Agotado' : sel.stock<=sel.minStock ? `Stock bajo · ${sel.stock} uds` : `${sel.stock} uds en stock`}
              </span>
            </div>
            <div className="ir-divider"/>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, fontSize:12 }}>
              {[['Color',sel.color||'—'],['Marca',sel.marca||'—'],['Stock mínimo',`${sel.minStock} uds`],['Categoría',sel.categoria]].map(([l,v])=>(
                <div key={l}><div className="micro">{l}</div><div style={{ fontWeight:700, marginTop:2 }}>{v}</div></div>
              ))}
            </div>
            <div className="ir-divider"/>
            <div>
              <div className="micro" style={{ marginBottom:6 }}>Precio</div>
              <div style={{ display:'flex', alignItems:'baseline', gap:8 }}>
                <span className="mono tnum" style={{ fontSize:22, fontWeight:700 }}>{cop(sel.precio)}</span>
                <span className="ir-pill" style={{ fontSize:11 }}>Costo {cop(sel.costo)}</span>
              </div>
            </div>
            <div style={{ display:'flex', gap:6, marginTop:4 }}>
              <button className="ir-btn outline sm" style={{ flex:1, justifyContent:'center' }} onClick={()=>handleDelete(sel.id)}>Eliminar</button>
              <button className="ir-btn primary sm" style={{ flex:1, justifyContent:'center' }} onClick={()=>openEdit(sel)}><Tag size={13}/>Editar</button>
            </div>
          </> : (
            <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', flex:1, gap:10, color:'var(--ir-ink-3)' }}>
              <span style={{ fontSize:13 }}>Selecciona un producto</span>
            </div>
          )}
        </aside>
      </div>

      {/* Modal */}
      <Modal open={modalOpen} onClose={()=>setModalOpen(false)}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
          <h2>{editMode ? 'Editar producto' : 'Nuevo producto'}</h2>
          <button className="ir-ibtn" onClick={()=>setModalOpen(false)}><X size={14}/></button>
        </div>
        <form onSubmit={handleSave} style={{ display:'flex', flexDirection:'column', gap:12 }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
            <div><label className="ir-label">SKU</label><input className="ir-input" required value={form.sku} onChange={e=>setForm({...form,sku:e.target.value})} placeholder="MN-0001"/></div>
            <div><label className="ir-label">Marca</label><input className="ir-input" value={form.marca} onChange={e=>setForm({...form,marca:e.target.value})} placeholder="Lumen"/></div>
          </div>
          <div><label className="ir-label">Nombre del producto</label><input className="ir-input" required value={form.nombre} onChange={e=>setForm({...form,nombre:e.target.value})} placeholder="Aurora · Titanio mate"/></div>
          <div><label className="ir-label">Categoría</label>
            <select className="ir-select" value={form.categoria} onChange={e=>setForm({...form,categoria:e.target.value})}>
              {CATS.map(c=><option key={c}>{c}</option>)}
            </select>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:10 }}>
            <div><label className="ir-label">Stock actual</label><input className="ir-input" type="number" min="0" required value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})}/></div>
            <div><label className="ir-label">Stock mínimo</label><input className="ir-input" type="number" min="0" value={form.minStock} onChange={e=>setForm({...form,minStock:e.target.value})}/></div>
            <div><label className="ir-label">Color / Tono</label><input className="ir-input" value={form.color} onChange={e=>setForm({...form,color:e.target.value})} placeholder="Grafito"/></div>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
            <div><label className="ir-label">Precio venta ($)</label><input className="ir-input" type="number" min="0" required value={form.precio} onChange={e=>setForm({...form,precio:e.target.value})}/></div>
            <div><label className="ir-label">Costo ($)</label><input className="ir-input" type="number" min="0" value={form.costo} onChange={e=>setForm({...form,costo:e.target.value})}/></div>
          </div>
          <div><label className="ir-label">Tono visual</label>
            <div style={{ display:'flex', gap:8 }}>
              {TONOS.map(t=><button type="button" key={t} onClick={()=>setForm({...form,tono:t})} style={{ width:32, height:32, borderRadius:8, border:`2px solid ${form.tono===t?'var(--ir-ink)':'var(--ir-line)'}`, background:{sky:'#DDEBFE',mint:'#D7F2E5',amber:'#FBE9CB',rose:'#FAE3E3',slate:'#E8ECF3'}[t], cursor:'pointer' }}/> )}
            </div>
          </div>
          <div style={{ display:'flex', gap:8, marginTop:4 }}>
            <button type="button" className="ir-btn outline" style={{ flex:1, justifyContent:'center' }} onClick={()=>setModalOpen(false)}>Cancelar</button>
            <button type="submit" className="ir-btn primary" style={{ flex:1, justifyContent:'center' }}>Guardar</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
