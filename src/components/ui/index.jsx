export * from './Icons';

// ── Logo ──────────────────────────────────────────────────────────
export function Logo({ size = 17 }) {
  return (
    <div className="ir-logo" style={{ fontSize: size }}>
      <span className="glyph" style={{ width: size * 1.6, height: size * 1.6, borderRadius: size * 0.47 }}>
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="3.5" fill="currentColor" />
          <circle cx="9.5" cy="9.5" r="1.2" fill="var(--ir-surface)" stroke="none" />
        </svg>
      </span>
      <span>iris</span>
    </div>
  );
}

// ── Avatar ────────────────────────────────────────────────────────
export function Avatar({ name = 'AB', tone = 'sky', size = 28 }) {
  const palette = {
    sky:   ['#DDEBFE','#1E4FAF'],
    mint:  ['#D7F2E5','#0C7A52'],
    rose:  ['#FBE3E3','#A4364C'],
    amber: ['#FBE9CB','#8B5A12'],
    slate: ['#E6ECF3','#1F2F4D'],
  }[tone] || ['#DDEBFE','#1E4FAF'];
  return (
    <span style={{
      width: size, height: size, borderRadius: 999,
      background: palette[0], color: palette[1],
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      fontWeight: 700, fontSize: size * 0.38, letterSpacing: '0.02em', flexShrink: 0,
    }}>
      {name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase()}
    </span>
  );
}

// ── Switch ────────────────────────────────────────────────────────
export function Switch({ on, onChange }) {
  return (
    <div className={`ir-switch ${on ? 'on' : ''}`} onClick={() => onChange && onChange(!on)}>
      <div className="knob" />
    </div>
  );
}

// ── TabStrip ──────────────────────────────────────────────────────
export function TabStrip({ tabs, value, onChange }) {
  return (
    <div style={{ display:'inline-flex', gap:4, background:'var(--ir-surface-2)', padding:4, borderRadius:10 }}>
      {tabs.map(t => (
        <button key={t} onClick={() => onChange && onChange(t)}
          className={`ir-btn xs ${value===t ? 'primary' : 'ghost'}`}
          style={value===t ? {} : { background:'transparent' }}>
          {t}
        </button>
      ))}
    </div>
  );
}

// ── Dot status ────────────────────────────────────────────────────
export function Dot({ tone = 'mint' }) {
  const colors = { mint:'var(--ir-mint)', amber:'var(--ir-amber)', rose:'var(--ir-rose)', sky:'var(--ir-primary)', slate:'var(--ir-ink-3)' };
  return <span style={{ width:6, height:6, borderRadius:999, background:colors[tone]||colors.sky, display:'inline-block', flexShrink:0 }} />;
}

// ── Spark (line chart) ────────────────────────────────────────────
export function Spark({ data = [3,5,4,7,6,9,8,11,10,12], width = 120, height = 36, color = 'var(--ir-primary)' }) {
  const max = Math.max(...data), min = Math.min(...data);
  const dx = width / (data.length - 1);
  const pts = data.map((v,i) => [i*dx, height - ((v-min)/(max-min||1))*(height-4) - 2]);
  const d = pts.map((p,i) => (i===0?`M${p[0]},${p[1]}`:`L${p[0]},${p[1]}`)).join(' ');
  const area = d + ` L${width},${height} L0,${height} Z`;
  return (
    <svg width={width} height={height} style={{ display:'block', overflow:'visible' }}>
      <defs>
        <linearGradient id={`sg-${color.replace(/[^a-z]/gi,'')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.18" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#sg-${color.replace(/[^a-z]/gi,'')})`} />
      <path d={d} stroke={color} strokeWidth="1.75" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]} r="2.5" fill={color} />
    </svg>
  );
}

// ── Bars (mini bar chart) ─────────────────────────────────────────
export function Bars({ data=[], height=72, color='var(--ir-primary)', muted='var(--ir-line)', highlight=-1 }) {
  const max = Math.max(...data, 1);
  return (
    <div style={{ display:'grid', gridTemplateColumns:`repeat(${data.length},1fr)`, gap:6, height, alignItems:'end' }}>
      {data.map((v,i) => (
        <div key={i} style={{ height:`${(v/max)*100}%`, minHeight:2, borderRadius:'4px 4px 2px 2px', background:i===highlight?color:muted, transition:'background .2s' }} />
      ))}
    </div>
  );
}

// ── Donut chart ───────────────────────────────────────────────────
export function Donut({ segments=[], size=120, thickness=14, label }) {
  const total = segments.reduce((s,x)=>s+x.value,0);
  const r = (size-thickness)/2;
  const c = 2*Math.PI*r;
  let off = 0;
  return (
    <svg width={size} height={size} style={{ display:'block', transform:'rotate(-90deg)', flexShrink:0 }}>
      <circle cx={size/2} cy={size/2} r={r} stroke="var(--ir-line)" strokeWidth={thickness} fill="none" />
      {segments.map((s,i)=>{
        const len=(s.value/total)*c;
        const el=<circle key={i} cx={size/2} cy={size/2} r={r} stroke={s.color} strokeWidth={thickness} fill="none" strokeDasharray={`${len} ${c-len}`} strokeDashoffset={-off} strokeLinecap="butt"/>;
        off+=len; return el;
      })}
      {label && <text x={size/2} y={size/2} textAnchor="middle" dominantBaseline="middle" transform={`rotate(90 ${size/2} ${size/2})`} fontSize={size*0.18} fontWeight="700" fontFamily="var(--ir-mono)" fill="var(--ir-ink)">{label}</text>}
    </svg>
  );
}

// ── Stat card ─────────────────────────────────────────────────────
export function Stat({ label, value, delta, deltaTone='mint', spark, icon }) {
  return (
    <div className="ir-card" style={{ padding:16, display:'flex', flexDirection:'column', gap:6, minWidth:0 }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <span className="micro">{label}</span>
        {icon}
      </div>
      <div style={{ display:'flex', alignItems:'baseline', gap:8 }}>
        <span className="mono tnum" style={{ fontSize:24, fontWeight:700, letterSpacing:'-0.02em' }}>{value}</span>
        {delta && <span className={`ir-pill ${deltaTone}`} style={{ padding:'2px 7px', fontSize:11 }}>{delta}</span>}
      </div>
      {spark && <div style={{ marginTop:4 }}>{spark}</div>}
    </div>
  );
}

// ── ProductSlot (placeholder image) ──────────────────────────────
export function ProductSlot({ tone='sky', label, size=80, radius=12 }) {
  const tones = {
    sky:   ['#E5EFFE','#B9CFEE'],
    mint:  ['#DEF1E6','#A7CDB6'],
    amber: ['#FBE9CC','#D5B16E'],
    rose:  ['#FAE3E3','#D69DA0'],
    slate: ['#E8ECF3','#B0BACB'],
  }[tone] || ['#E5EFFE','#B9CFEE'];
  return (
    <div style={{
      width: typeof size === 'number' ? size : '100%',
      height: typeof size === 'number' ? size : undefined,
      aspectRatio: typeof size !== 'number' ? '4/3' : undefined,
      borderRadius: radius, background: tones[0], position:'relative', overflow:'hidden',
      backgroundImage:`repeating-linear-gradient(45deg,${tones[1]}55 0 6px,transparent 6px 14px)`,
      display:'flex', alignItems:'center', justifyContent:'center', color:tones[1], flexShrink:0,
    }}>
      {label
        ? <span className="mono" style={{ fontSize:10, fontWeight:700, color:tones[1] }}>{label}</span>
        : <svg width="32%" height="32%" viewBox="0 0 24 24" fill="none" stroke={tones[1]} strokeWidth="2.2" strokeLinecap="round">
            <circle cx="6" cy="14" r="3"/><circle cx="18" cy="14" r="3"/><path d="M9 14h6M2 9l2-3h2M22 9l-2-3h-2"/>
          </svg>
      }
    </div>
  );
}

// ── Topbar ────────────────────────────────────────────────────────
export function Topbar({ title, sub, actions, onSearch }) {
  return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'20px 28px 14px', borderBottom:'1px solid var(--ir-line)', gap:16, flexShrink:0 }}>
      <div style={{ minWidth:0 }}>
        {sub && <div className="micro" style={{ marginBottom:4 }}>{sub}</div>}
        <h1>{title}</h1>
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>
        {actions}
      </div>
    </div>
  );
}

// ── Modal wrapper ─────────────────────────────────────────────────
export function Modal({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div className="ir-overlay" onClick={e => e.target===e.currentTarget && onClose?.()}>
      <div className="ir-modal ir-anim">
        {children}
      </div>
    </div>
  );
}

// ── Format COP ────────────────────────────────────────────────────
export function cop(n) {
  return '$ ' + Number(n).toLocaleString('es-CO');
}
