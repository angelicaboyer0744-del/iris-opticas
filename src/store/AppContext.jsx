import { createContext, useContext, useReducer, useEffect } from 'react';

// ── Initial data ───────────────────────────────────────────────────
const SEED_OPTICAS = [
  { id: 'lumen-centro', nombre: 'Óptica Lumen', sede: 'Centro · Medellín', nit: '901.488.227-3', direccion: 'Cra. 49 # 52-21, local 104', horario: 'Lun a Sáb · 9:00 — 19:00', color: 'oklch(0.56 0.16 250)', logo: 'LU', plan: 'Pro' },
  { id: 'lumen-norte',  nombre: 'Óptica Lumen', sede: 'Norte · Bello',     nit: '901.488.227-3', direccion: 'Calle 32 # 48-12', horario: 'Lun a Sáb · 9:00 — 19:00', color: 'oklch(0.7 0.12 200)', logo: 'LN', plan: 'Pro' },
];

const SEED_INVENTARIO = [
  { id:'MN-2401', opticaId:'lumen-centro', sku:'MN-2401', nombre:'Aurora · Titanio mate',   categoria:'Monturas',           stock:14, minStock:3, precio:480000, costo:240000, tono:'sky',   color:'Grafito',       marca:'Lumen' },
  { id:'MN-2402', opticaId:'lumen-centro', sku:'MN-2402', nombre:'Halo · Acetato camel',    categoria:'Monturas',           stock:3,  minStock:4, precio:320000, costo:168000, tono:'amber', color:'Camel',         marca:'Lumen' },
  { id:'MN-2403', opticaId:'lumen-centro', sku:'MN-2403', nombre:'Cobalto · Metal redondo', categoria:'Monturas',           stock:9,  minStock:3, precio:260000, costo:130000, tono:'slate', color:'Plata',         marca:'Soren' },
  { id:'MN-2404', opticaId:'lumen-centro', sku:'MN-2404', nombre:'Iris · Acetato cristal',  categoria:'Monturas',           stock:0,  minStock:2, precio:295000, costo:148000, tono:'rose',  color:'Cristal',       marca:'Iris'  },
  { id:'MN-2405', opticaId:'lumen-centro', sku:'MN-2405', nombre:'Borde · Half rim azul',   categoria:'Monturas',           stock:11, minStock:3, precio:430000, costo:215000, tono:'sky',   color:'Azul noche',    marca:'Lumen' },
  { id:'MN-2406', opticaId:'lumen-centro', sku:'MN-2406', nombre:'Norma · Pasta cuadrada',  categoria:'Monturas',           stock:7,  minStock:3, precio:215000, costo:108000, tono:'mint',  color:'Verde botella', marca:'Soren' },
  { id:'LC-1001', opticaId:'lumen-centro', sku:'LC-1001', nombre:'Acuvue Oasys 1-Day',      categoria:'Lentes de contacto', stock:24, minStock:5, precio:85000,  costo:42000,  tono:'sky',   color:'—',             marca:'J&J'   },
  { id:'LC-1002', opticaId:'lumen-centro', sku:'LC-1002', nombre:'Dailies Total 1',         categoria:'Lentes de contacto', stock:18, minStock:5, precio:92000,  costo:46000,  tono:'mint',  color:'—',             marca:'Alcon' },
  { id:'LQ-0001', opticaId:'lumen-centro', sku:'LQ-0001', nombre:'Renu MultiPlus 360 ml',   categoria:'Líquidos',           stock:3,  minStock:6, precio:36000,  costo:18000,  tono:'amber', color:'—',             marca:'Bausch' },
  { id:'LQ-0002', opticaId:'lumen-centro', sku:'LQ-0002', nombre:'Opti-Free 300 ml',        categoria:'Líquidos',           stock:8,  minStock:4, precio:28000,  costo:14000,  tono:'mint',  color:'—',             marca:'Alcon' },
  { id:'ES-0001', opticaId:'lumen-centro', sku:'ES-0001', nombre:'Estuche rígido negro',    categoria:'Estuches',           stock:22, minStock:5, precio:24000,  costo:12000,  tono:'slate', color:'Negro',         marca:'Iris'  },
  { id:'ES-0002', opticaId:'lumen-centro', sku:'ES-0002', nombre:'Estuche semicírculo azul',categoria:'Estuches',           stock:15, minStock:5, precio:18000,  costo:9000,   tono:'sky',   color:'Azul',          marca:'Iris'  },
];

const SEED_PACIENTES = [
  { id:'pac-001', opticaId:'lumen-centro', nombre:'Andrea Castaño Pérez',  cedula:'1.025.748.219', email:'andrea.castano@correo.com', telefono:'314 555 0101', nacimiento:'1998-03-12',
    formulas:[
      { id:'rx-001', fecha:'2026-05-19', tipo:'Examen visual',  dr:'Daniel Marín',  OD:{esfera:'-1.50',cilindro:'-0.50',eje:'180',adicion:'+1.00'}, OS:{esfera:'-1.75',cilindro:'-0.25',eje:'175',adicion:'+1.00'}, dp:'63', notas:'Fatiga visual. Lente progresivo con filtro azul.' },
      { id:'rx-002', fecha:'2024-11-11', tipo:'Adaptación',     dr:'Laura Vélez',   OD:{esfera:'-1.25',cilindro:'-0.50',eje:'180',adicion:''}, OS:{esfera:'-1.50',cilindro:'-0.25',eje:'175',adicion:''}, dp:'63', notas:'' },
      { id:'rx-003', fecha:'2023-04-02', tipo:'Examen visual',  dr:'Daniel Marín',  OD:{esfera:'-1.00',cilindro:'-0.25',eje:'178',adicion:''}, OS:{esfera:'-1.25',cilindro:'-0.25',eje:'170',adicion:''}, dp:'62', notas:'' },
    ]
  },
  { id:'pac-002', opticaId:'lumen-centro', nombre:'Sebastián López Ríos',  cedula:'1.010.205.337', email:'slopez@gmail.com',           telefono:'300 555 0202', nacimiento:'1990-07-25', formulas:[] },
  { id:'pac-003', opticaId:'lumen-centro', nombre:'Julián Trujillo Cano',  cedula:'1.003.488.112', email:'jtrujillo@email.com',         telefono:'321 555 0303', nacimiento:'1985-01-14', formulas:[] },
  { id:'pac-004', opticaId:'lumen-centro', nombre:'Carolina Velázquez',    cedula:'1.022.331.445', email:'cvelazquez@correo.com',       telefono:'315 555 0404', nacimiento:'1992-09-30', formulas:[] },
];

const SEED_CITAS = [
  { id:'c-001', opticaId:'lumen-centro', fecha:'2026-05-19', hora:'09:00', pacienteId:'pac-001', paciente:'Andrea Castaño',   tipo:'Examen visual', estado:'confirmada', optometra:'Dr. Daniel Marín' },
  { id:'c-002', opticaId:'lumen-centro', fecha:'2026-05-19', hora:'10:30', pacienteId:'pac-002', paciente:'Sebastián López',  tipo:'Control LC',    estado:'confirmada', optometra:'Dra. Laura Vélez' },
  { id:'c-003', opticaId:'lumen-centro', fecha:'2026-05-19', hora:'12:00', pacienteId:'pac-003', paciente:'Marta Henao',      tipo:'Adaptación',    estado:'pendiente',  optometra:'Dr. Daniel Marín' },
  { id:'c-004', opticaId:'lumen-centro', fecha:'2026-05-19', hora:'14:00', pacienteId:null,      paciente:'Bloque almuerzo',  tipo:'Bloqueado',     estado:'bloqueado',  optometra:'' },
  { id:'c-005', opticaId:'lumen-centro', fecha:'2026-05-19', hora:'15:30', pacienteId:'pac-003', paciente:'Julián Trujillo',  tipo:'Examen visual', estado:'confirmada', optometra:'Dr. Daniel Marín' },
  { id:'c-006', opticaId:'lumen-centro', fecha:'2026-05-19', hora:'17:30', pacienteId:'pac-004', paciente:'Carolina Velázquez',tipo:'Adaptación',   estado:'confirmada', optometra:'Dra. Laura Vélez' },
];

const SEED_VENTAS = [
  { id:'v-001', opticaId:'lumen-centro', fecha:'2026-05-19', hora:'09:42', num:'POS-002810', vendedor:'Camila Ruiz', clienteId:'pac-001', cliente:'Andrea Castaño',
    items:[{ sku:'MN-2401',nombre:'Aurora · Titanio mate',qty:1,precio:480000,kind:'Montura' },{ sku:'LN-PROG-AR',nombre:'Lente progresivo AR',qty:1,precio:380000,kind:'Lente' }],
    subtotal:860000, iva:163400, total:1023400, metodoPago:'efectivo', estado:'pagada' },
  { id:'v-002', opticaId:'lumen-centro', fecha:'2026-05-19', hora:'11:18', num:'POS-002811', vendedor:'Camila Ruiz', clienteId:'pac-002', cliente:'Sebastián López',
    items:[{ sku:'LQ-0001',nombre:'Renu MultiPlus 360 ml',qty:2,precio:36000,kind:'Líquido' },{ sku:'LC-1001',nombre:'Acuvue Oasys 1-Day',qty:1,precio:85000,kind:'LC' }],
    subtotal:157000, iva:29830, total:186830, metodoPago:'transferencia', estado:'pagada' },
];

const SEED_EQUIPO = [
  { id:'u-001', opticaId:'lumen-centro', nombre:'Camila Ruiz',    rol:'Administradora', tone:'sky',   pin:'1234' },
  { id:'u-002', opticaId:'lumen-centro', nombre:'Laura Vélez',    rol:'Optómetra',      tone:'rose',  pin:'2345' },
  { id:'u-003', opticaId:'lumen-centro', nombre:'Daniel Marín',   rol:'Optómetra',      tone:'mint',  pin:'3456' },
  { id:'u-004', opticaId:'lumen-centro', nombre:'Sebastián Ríos', rol:'Vendedor',       tone:'amber', pin:'4567' },
];

// ── Default state ──────────────────────────────────────────────────
const defaultState = {
  dark: false,
  session: null,
  opticas: SEED_OPTICAS,
  inventario: SEED_INVENTARIO,
  pacientes: SEED_PACIENTES,
  citas: SEED_CITAS,
  ventas: SEED_VENTAS,
  equipo: SEED_EQUIPO,
  cuadres: [],
};

function load() {
  try {
    const saved = localStorage.getItem('iris-state');
    if (saved) return { ...defaultState, ...JSON.parse(saved) };
  } catch {}
  return defaultState;
}

function save(state) {
  try { localStorage.setItem('iris-state', JSON.stringify(state)); } catch {}
}

// ── Reducer ────────────────────────────────────────────────────────
function reducer(state, action) {
  let next;
  switch (action.type) {
    case 'TOGGLE_DARK':
      next = { ...state, dark: !state.dark }; break;
    case 'LOGIN':
      next = { ...state, session: action.payload }; break;
    case 'LOGOUT':
      next = { ...state, session: null }; break;
    case 'ADD_OPTICA':
      next = { ...state, opticas: [...state.opticas, action.payload] }; break;
    case 'UPDATE_OPTICA':
      next = { ...state, opticas: state.opticas.map(o => o.id===action.payload.id ? action.payload : o) }; break;
    case 'ADD_CITA':
      next = { ...state, citas: [...state.citas, action.payload] }; break;
    case 'UPDATE_CITA':
      next = { ...state, citas: state.citas.map(c => c.id===action.payload.id ? action.payload : c) }; break;
    case 'DELETE_CITA':
      next = { ...state, citas: state.citas.filter(c => c.id!==action.payload) }; break;
    case 'ADD_PRODUCTO':
      next = { ...state, inventario: [...state.inventario, action.payload] }; break;
    case 'UPDATE_PRODUCTO':
      next = { ...state, inventario: state.inventario.map(p => p.id===action.payload.id ? action.payload : p) }; break;
    case 'DELETE_PRODUCTO':
      next = { ...state, inventario: state.inventario.filter(p => p.id!==action.payload) }; break;
    case 'ADD_VENTA':
      next = { ...state, ventas: [...state.ventas, action.payload] }; break;
    case 'ADD_PACIENTE':
      next = { ...state, pacientes: [...state.pacientes, action.payload] }; break;
    case 'UPDATE_PACIENTE':
      next = { ...state, pacientes: state.pacientes.map(p => p.id===action.payload.id ? action.payload : p) }; break;
    case 'ADD_FORMULA': {
      const { pacienteId, formula } = action.payload;
      next = { ...state, pacientes: state.pacientes.map(p => p.id===pacienteId ? { ...p, formulas:[formula,...p.formulas] } : p) }; break;
    }
    case 'ADD_MIEMBRO':
      next = { ...state, equipo: [...state.equipo, action.payload] }; break;
    case 'CERRAR_CUADRE':
      next = { ...state, cuadres: [...state.cuadres, action.payload] }; break;
    default:
      return state;
  }
  save(next);
  return next;
}

// ── Context ────────────────────────────────────────────────────────
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load);
  useEffect(() => { document.documentElement.dataset.theme = state.dark ? 'dark' : 'light'; }, [state.dark]);
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}

export function useOptica() {
  const { state } = useApp();
  return state.opticas.find(o => o.id === state.session?.opticaId) || state.opticas[0];
}
