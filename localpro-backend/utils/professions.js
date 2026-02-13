const professions = [
  { id: 'electrician', name: 'Electrician', icon: '⚡' },
  { id: 'plumber', name: 'Plumber', icon: '🔧' },
  { id: 'carpenter', name: 'Carpenter', icon: '🪚' },
  // ... other professions
];

const getProfessionById = id => professions.find(p => p.id === id) || null;
module.exports = { professions, getProfessionById };