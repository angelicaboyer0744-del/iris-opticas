const Icon = ({ d, size = 18, stroke = 1.75, fill = 'none', style, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor"
       strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
       style={{ display: 'block', flexShrink: 0, ...style }} className={className}>
    {typeof d === 'string' ? <path d={d} /> : d}
  </svg>
);

export const Home     = (p) => <Icon {...p} d="M3 11l9-7 9 7M5 10v10h4v-6h6v6h4V10" />;
export const Calendar = (p) => <Icon {...p} d={<><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></>} />;
export const Glasses  = (p) => <Icon {...p} d={<><circle cx="6" cy="14" r="3.5"/><circle cx="18" cy="14" r="3.5"/><path d="M9.5 14h5M2 9l2-3h2M22 9l-2-3h-2"/></>} />;
export const Box      = (p) => <Icon {...p} d={<><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/></>} />;
export const Cart     = (p) => <Icon {...p} d={<><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 4h2l2.5 12h11L21 7H6"/></>} />;
export const Eye      = (p) => <Icon {...p} d={<><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></>} />;
export const Coin     = (p) => <Icon {...p} d={<><circle cx="12" cy="12" r="9"/><path d="M15 9.5a3 3 0 0 0-3-1.5c-1.7 0-3 1-3 2.2 0 2.8 6 1.5 6 4.6 0 1.2-1.3 2.2-3 2.2-1.4 0-2.6-.7-3-1.5M12 6v1.8M12 16.2V18"/></>} />;
export const Users    = (p) => <Icon {...p} d={<><path d="M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9.5" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></>} />;
export const Cog      = (p) => <Icon {...p} d={<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></>} />;
export const Plus     = (p) => <Icon {...p} d="M12 5v14M5 12h14" />;
export const Search   = (p) => <Icon {...p} d={<><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></>} />;
export const Bell     = (p) => <Icon {...p} d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0" />;
export const Moon     = (p) => <Icon {...p} d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />;
export const Sun      = (p) => <Icon {...p} d={<><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/></>} />;
export const Chev     = (p) => <Icon {...p} d="M9 6l6 6-6 6" />;
export const ChevDown = (p) => <Icon {...p} d="M6 9l6 6 6-6" />;
export const Check    = (p) => <Icon {...p} d="M5 12l5 5L20 7" />;
export const X        = (p) => <Icon {...p} d="M6 6l12 12M18 6 6 18" />;
export const Camera   = (p) => <Icon {...p} d={<><path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13" r="4"/></>} />;
export const ImageIcon = (p) => <Icon {...p} d={<><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/></>} />;
export const FileIcon = (p) => <Icon {...p} d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M9 14h6M9 17h4" />;
export const Print    = (p) => <Icon {...p} d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M6 14h12v8H6z" />;
export const Bag      = (p) => <Icon {...p} d="M3 9h18l-1 11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM8 9V6a4 4 0 0 1 8 0v3" />;
export const Drop     = (p) => <Icon {...p} d="M12 3s7 7.5 7 12a7 7 0 0 1-14 0c0-4.5 7-12 7-12z" />;
export const Barcode  = (p) => <Icon {...p} d="M3 5v14M6 5v14M9 5v14M12 5v8M12 17v2M15 5v14M18 5v9M18 17v2M21 5v14" />;
export const Bank     = (p) => <Icon {...p} d="M3 10 12 3l9 7M5 10v9M19 10v9M9 10v9M15 10v9M3 21h18" />;
export const Cash     = (p) => <Icon {...p} d={<><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M5 9v6M19 9v6"/></>} />;
export const Card     = (p) => <Icon {...p} d={<><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></>} />;
export const Arrow    = (p) => <Icon {...p} d="M5 12h14M13 5l7 7-7 7" />;
export const ArrowUp  = (p) => <Icon {...p} d="M12 19V5M5 12l7-7 7 7" />;
export const Menu     = (p) => <Icon {...p} d="M4 7h16M4 12h16M4 17h16" />;
export const Grid     = (p) => <Icon {...p} d={<><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>} />;
export const List     = (p) => <Icon {...p} d="M3 6h.01M3 12h.01M3 18h.01M8 6h13M8 12h13M8 18h13" />;
export const Dots     = (p) => <Icon {...p} d={<><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></>} />;
export const Spark    = (p) => <Icon {...p} d="M12 3v3M12 18v3M3 12h3M18 12h3M5.5 5.5l2 2M16.5 16.5l2 2M5.5 18.5l2-2M16.5 7.5l2-2" />;
export const Tag      = (p) => <Icon {...p} d={<><path d="M3 13.5V3h10.5L22 11.5 11.5 22z"/><circle cx="7.5" cy="7.5" r="1.5"/></>} />;
export const QR       = (p) => <Icon {...p} d={<><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3M21 14v3M17 17h4M14 21h3M21 17v4"/></>} />;
export const Clock    = (p) => <Icon {...p} d={<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></>} />;
export const Pin      = (p) => <Icon {...p} d={<><path d="M20 10c0 6-8 13-8 13s-8-7-8-13a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></>} />;
export const Send     = (p) => <Icon {...p} d="M22 2 11 13M22 2l-7 20-4-9-9-4z" />;
export const Dollar   = (p) => <Icon {...p} d="M12 2v20M17 7.5C17 5.6 14.8 4 12 4s-5 1.6-5 4 2.2 3.5 5 3.5 5 1.5 5 3.5-2.2 3.5-5 3.5-5-1.6-5-3.5" />;
export const Refresh  = (p) => <Icon {...p} d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5" />;
export const Lock     = (p) => <Icon {...p} d={<><rect x="4" y="11" width="16" height="11" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></>} />;
export const Upload   = (p) => <Icon {...p} d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />;
export const Shop     = (p) => <Icon {...p} d={<><path d="M3 9 4.5 4h15L21 9M3 9v11h18V9M3 9c0 2 1.5 3 3 3s3-1 3-3M9 9c0 2 1.5 3 3 3s3-1 3-3M15 9c0 2 1.5 3 3 3s3-1 3-3"/></>} />;
export const Brain    = (p) => <Icon {...p} d={<><path d="M9 4a3 3 0 0 0-3 3v0a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3v0a3 3 0 0 0 3 3 3 3 0 0 0 3-3V7a3 3 0 0 0-3-3z"/><path d="M15 4a3 3 0 0 1 3 3v0a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3v0a3 3 0 0 1-3 3 3 3 0 0 1-3-3"/></>} />;
export const Eyemark  = (p) => <Icon {...p} d={<><path d="M2 12s3.5-7 10-7 10 7 10 7"/><path d="M22 12s-3.5 7-10 7S2 12 2 12"/><circle cx="12" cy="12" r="3"/></>} />;
