/* =============================================
   AQUA NEXUS — Bangalore Water Data
   Simulates real-time data (replace with BWSSB API when available)
   ============================================= */

const ZONES = [
  { id: 1, name: 'East Zone', nameKn: 'ಪೂರ್ವ ವಲಯ', wards: 30, supply: 180, demand: 220, quality: 'Good', qualityKn: 'ಉತ್ತಮ', stress: 'High', stressKn: 'ಹೆಚ್ಚು', lat: 12.9716, lng: 77.6412, areas: 'Whitefield, Mahadevapura, KR Puram' },
  { id: 2, name: 'West Zone', nameKn: 'ಪಶ್ಚಿಮ ವಲಯ', wards: 25, supply: 165, demand: 185, quality: 'Good', qualityKn: 'ಉತ್ತಮ', stress: 'Medium', stressKn: 'ಮಧ್ಯಮ', lat: 12.9716, lng: 77.5115, areas: 'Rajajinagar, Vijayanagar, Magadi Road' },
  { id: 3, name: 'South Zone', nameKn: 'ದಕ್ಷಿಣ ವಲಯ', wards: 28, supply: 155, demand: 200, quality: 'Moderate', qualityKn: 'ಮಧ್ಯಮ', stress: 'High', stressKn: 'ಹೆಚ್ಚು', lat: 12.9008, lng: 77.5815, areas: 'JP Nagar, Banashankari, BTM Layout' },
  { id: 4, name: 'North Zone', nameKn: 'ಉತ್ತರ ವಲಯ', wards: 22, supply: 140, demand: 155, quality: 'Good', qualityKn: 'ಉತ್ತಮ', stress: 'Low', stressKn: 'ಕಡಿಮೆ', lat: 13.0630, lng: 77.5950, areas: 'Yelahanka, Hebbal, Devanahalli' },
  { id: 5, name: 'Central Zone', nameKn: 'ಕೇಂದ್ರ ವಲಯ', wards: 20, supply: 130, demand: 145, quality: 'Good', qualityKn: 'ಉತ್ತಮ', stress: 'Medium', stressKn: 'ಮಧ್ಯಮ', lat: 12.9716, lng: 77.5946, areas: 'Shivajinagar, MG Road, Cubbon Park' },
  { id: 6, name: 'South-East Zone', nameKn: 'ಆಗ್ನೇಯ ವಲಯ', wards: 25, supply: 125, demand: 170, quality: 'Poor', qualityKn: 'ಕಳಪೆ', stress: 'Critical', stressKn: 'ಗಂಭೀರ', lat: 12.9141, lng: 77.6411, areas: 'Koramangala, HSR Layout, Bellandur' },
  { id: 7, name: 'Bommanahalli Zone', nameKn: 'ಬೊಮ್ಮನಹಳ್ಳಿ ವಲಯ', wards: 16, supply: 85, demand: 120, quality: 'Moderate', qualityKn: 'ಮಧ್ಯಮ', stress: 'Critical', stressKn: 'ಗಂಭೀರ', lat: 12.8911, lng: 77.6167, areas: 'Begur, Hulimavu, Gottigere' },
  { id: 8, name: 'Dasarahalli Zone', nameKn: 'ದಾಸರಹಳ್ಳಿ ವಲಯ', wards: 16, supply: 90, demand: 95, quality: 'Good', qualityKn: 'ಉತ್ತಮ', stress: 'Low', stressKn: 'ಕಡಿಮೆ', lat: 13.0445, lng: 77.5140, areas: 'Peenya, Jalahalli, HMT Layout' },
];

const RESERVOIRS = [
  { name: 'KRS Dam', nameKn: 'KRS ಅಣೆಕಟ್ಟು', current: 52.4, full: 124.8, unit: 'ft', status: 'Low' },
  { name: 'Cauvery Stage 4', nameKn: 'ಕಾವೇರಿ ಹಂತ 4', current: 540, full: 775, unit: 'MLD', status: 'Moderate' },
  { name: 'Cauvery Stage 5', nameKn: 'ಕಾವೇರಿ ಹಂತ 5', current: 440, full: 600, unit: 'MLD', status: 'Good' },
  { name: 'TG Halli Reservoir', nameKn: 'TG ಹಳ್ಳಿ ಜಲಾಶಯ', current: 38, full: 100, unit: '%', status: 'Low' },
];

// Add small random variation to simulate live data
function liveVal(base, range = 5) {
  return base + Math.round((Math.random() - 0.5) * range);
}

function getZoneData() {
  return ZONES.map(z => ({
    ...z,
    supply: liveVal(z.supply, 8),
    demand: liveVal(z.demand, 6),
  }));
}

function getReservoirData() {
  return RESERVOIRS.map(r => ({
    ...r,
    current: +(r.current + (Math.random() - 0.5) * 0.4).toFixed(1),
  }));
}

function getTotalStats() {
  const zones = getZoneData();
  const totalSupply = zones.reduce((s, z) => s + z.supply, 0);
  const totalDemand = zones.reduce((s, z) => s + z.demand, 0);
  return {
    supply: totalSupply,
    demand: totalDemand,
    gap: totalDemand - totalSupply,
    nrw: Math.round(32 + (Math.random() - 0.5) * 2),
    lastUpdated: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
  };
}

function stressColor(stress) {
  const map = { 'Low': '#1a7a4a', 'Medium': '#b7660a', 'High': '#c0392b', 'Critical': '#7b1d1d' };
  return map[stress] || '#6b7280';
}
function stressBadgeClass(stress) {
  const map = { 'Low': 'badge-green', 'Medium': 'badge-amber', 'High': 'badge-red', 'Critical': 'badge-red' };
  return map[stress] || 'badge-blue';
}
function qualityBadgeClass(q) {
  const map = { 'Good': 'badge-green', 'Moderate': 'badge-amber', 'Poor': 'badge-red' };
  return map[q] || 'badge-blue';
}
