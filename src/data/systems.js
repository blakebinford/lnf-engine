// Systems used for coloring, the systems panel, flow tracing and the explode order.
export const SYSTEMS = [
  { id: 'structure', name: 'Engine structure', color: '#b8bec6' },
  { id: 'rotating', name: 'Rotating assembly', color: '#7f8a97' },
  { id: 'valvetrain', name: 'Valvetrain and timing', color: '#5f8f4e' },
  { id: 'air', name: 'Air and boost', color: '#5aa3d6' },
  { id: 'exhaust', name: 'Exhaust', color: '#b5523b' },
  { id: 'fuel', name: 'Fuel', color: '#e0832f' },
  { id: 'ignition', name: 'Ignition', color: '#9b6fc6' },
  { id: 'cooling', name: 'Cooling', color: '#2f9e96' },
  { id: 'lubrication', name: 'Lubrication', color: '#8a6a3a' },
  { id: 'accessories', name: 'Accessories', color: '#4f63b0' },
  { id: 'electrical', name: 'Electrical', color: '#d9b526' },
  { id: 'drivetrain', name: 'Transmission and driveline', color: '#7d6a9e' },
  { id: 'context', name: 'Car body (ghost)', color: '#9aa3ad' },
];

export const SYSTEM_BY_ID = Object.fromEntries(SYSTEMS.map((s) => [s.id, s]));

// GM wire color abbreviations to display colors.
export const WIRE_COLORS = {
  BK: '#1d1f22', BN: '#7a4a24', 'D-BU': '#1f3f9e', 'L-BU': '#5fa8e8', BU: '#2f6fd6',
  'D-GN': '#1f6b34', 'L-GN': '#7fcf6a', GN: '#2f9a4a', GY: '#9aa0a6', OG: '#f08a24',
  PK: '#f2a3c0', PU: '#7b45b8', RD: '#d42a2a', TN: '#cdb58a', WH: '#f4f4f2', YE: '#f2d22a',
  NA: '#cfd4da',
};
