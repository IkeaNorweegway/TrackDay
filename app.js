'use strict';

// ── Utilities ────────────────────────────────────────────────
function uid() { return Math.random().toString(36).slice(2, 9); }
function el(id) { return document.getElementById(id); }
function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function ordinal(n) {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

// ── Default state ─────────────────────────────────────────────
const DEFAULT_STATE = {
  athletes: [
    // 5FI
    { id: 'a001', name: 'Jonathan Barraza',    team: '5FI', grade: '5', gender: 'M' },
    { id: 'a002', name: 'Shayne Barter',       team: '5FI', grade: '5', gender: 'M' },
    { id: 'a003', name: 'Reggie Bauder',       team: '5FI', grade: '5', gender: 'M' },
    { id: 'a004', name: 'Reid Brush',          team: '5FI', grade: '5', gender: 'M' },
    { id: 'a005', name: 'Callum Burton',       team: '5FI', grade: '5', gender: 'M' },
    { id: 'a006', name: 'William East',        team: '5FI', grade: '5', gender: 'M' },
    { id: 'a007', name: 'Jaxon Greening',      team: '5FI', grade: '5', gender: 'M' },
    { id: 'a008', name: 'Emmett Hughson',      team: '5FI', grade: '5', gender: 'M' },
    { id: 'a009', name: 'Griffyn McAleer',     team: '5FI', grade: '5', gender: 'M' },
    { id: 'a010', name: 'Lucas Montigny',      team: '5FI', grade: '5', gender: 'M' },
    { id: 'a011', name: 'Tavian Noskey',       team: '5FI', grade: '5', gender: 'M' },
    { id: 'a012', name: 'Piper Hickey',        team: '5FI', grade: '5', gender: 'F' },
    { id: 'a013', name: 'Rylee Monti',         team: '5FI', grade: '5', gender: 'F' },
    { id: 'a014', name: 'Sydney Nielsen',      team: '5FI', grade: '5', gender: 'F' },
    { id: 'a015', name: 'Brooklyn Ricard',     team: '5FI', grade: '5', gender: 'F' },
    { id: 'a016', name: 'Elizabeth Rushworth', team: '5FI', grade: '5', gender: 'F' },
    { id: 'a017', name: 'Shylla Steward',      team: '5FI', grade: '5', gender: 'F' },
    { id: 'a018', name: 'Scarlett Van Camp',   team: '5FI', grade: '5', gender: 'F' },
    { id: 'a019', name: 'Symphony Waddell',    team: '5FI', grade: '5', gender: 'F' },
    // 5M
    { id: 'a020', name: 'Hunter Bigelow',      team: '5M', grade: '5', gender: 'M' },
    { id: 'a021', name: 'Phoenix Chalifoux',   team: '5M', grade: '5', gender: 'M' },
    { id: 'a022', name: 'Riley Clemence',      team: '5M', grade: '5', gender: 'M' },
    { id: 'a023', name: 'Ashton Duperron',     team: '5M', grade: '5', gender: 'M' },
    { id: 'a024', name: 'Hussain Fateel',      team: '5M', grade: '5', gender: 'M' },
    { id: 'a025', name: 'Tanner Featherley',   team: '5M', grade: '5', gender: 'M' },
    { id: 'a026', name: 'Sayen Gehlen-Black',  team: '5M', grade: '5', gender: 'M' },
    { id: 'a027', name: 'Caleb Gretzan',       team: '5M', grade: '5', gender: 'M' },
    { id: 'a028', name: 'Buzz Heggie',         team: '5M', grade: '5', gender: 'M' },
    { id: 'a029', name: 'Nick Hulstein',       team: '5M', grade: '5', gender: 'M' },
    { id: 'a030', name: 'Logan Kennedy',       team: '5M', grade: '5', gender: 'M' },
    { id: 'a031', name: 'Robbie MacKinnon',    team: '5M', grade: '5', gender: 'M' },
    { id: 'a032', name: 'Tanner MacLean',      team: '5M', grade: '5', gender: 'M' },
    { id: 'a033', name: 'Nicholas Mimura',     team: '5M', grade: '5', gender: 'M' },
    { id: 'a034', name: 'Mason Morrow',        team: '5M', grade: '5', gender: 'M' },
    { id: 'a035', name: 'Karter Pliska',       team: '5M', grade: '5', gender: 'M' },
    { id: 'a036', name: 'Blake Williams',      team: '5M', grade: '5', gender: 'M' },
    { id: 'a037', name: 'Tiana Barber',        team: '5M', grade: '5', gender: 'F' },
    { id: 'a038', name: 'Aria Beauchemin',     team: '5M', grade: '5', gender: 'F' },
    { id: 'a039', name: 'Ciara Coughlin',      team: '5M', grade: '5', gender: 'F' },
    { id: 'a040', name: 'Aurora Doucet',       team: '5M', grade: '5', gender: 'F' },
    { id: 'a041', name: 'Sophie McDonald',     team: '5M', grade: '5', gender: 'F' },
    { id: 'a042', name: 'Scarlett McMonagle',  team: '5M', grade: '5', gender: 'F' },
    { id: 'a043', name: 'Elizabeth Phillips',  team: '5M', grade: '5', gender: 'F' },
    { id: 'a044', name: 'Elleanor Poelzer',    team: '5M', grade: '5', gender: 'F' },
    { id: 'a045', name: 'Abigail Szakszon',    team: '5M', grade: '5', gender: 'F' },
    // 5U
    { id: 'a046', name: 'Jake Babey',          team: '5U', grade: '5', gender: 'M' },
    { id: 'a047', name: 'Xander Beauchesne',   team: '5U', grade: '5', gender: 'M' },
    { id: 'a048', name: 'Grayson Burke',       team: '5U', grade: '5', gender: 'M' },
    { id: 'a049', name: 'Gordon Collier',      team: '5U', grade: '5', gender: 'M' },
    { id: 'a050', name: 'Rhett Craig',         team: '5U', grade: '5', gender: 'M' },
    { id: 'a051', name: 'Rylan Crossan',       team: '5U', grade: '5', gender: 'M' },
    { id: 'a052', name: 'Chance Dalton',       team: '5U', grade: '5', gender: 'M' },
    { id: 'a053', name: 'Lincoln Harper',      team: '5U', grade: '5', gender: 'M' },
    { id: 'a054', name: 'Linkin Harris',       team: '5U', grade: '5', gender: 'M' },
    { id: 'a055', name: 'Dax Hayne',           team: '5U', grade: '5', gender: 'M' },
    { id: 'a056', name: 'Dane Hunsperger',     team: '5U', grade: '5', gender: 'M' },
    { id: 'a057', name: 'Andrew Luo',          team: '5U', grade: '5', gender: 'M' },
    { id: 'a058', name: 'Cash Lyons',          team: '5U', grade: '5', gender: 'M' },
    { id: 'a059', name: 'Ethan McNeil',        team: '5U', grade: '5', gender: 'M' },
    { id: 'a060', name: 'Caleb Nadeau',        team: '5U', grade: '5', gender: 'M' },
    { id: 'a061', name: 'Kovu Ritchie',        team: '5U', grade: '5', gender: 'M' },
    { id: 'a062', name: 'Alexander Van Dusen', team: '5U', grade: '5', gender: 'M' },
    { id: 'a063', name: 'Chloe Castor',        team: '5U', grade: '5', gender: 'F' },
    { id: 'a064', name: 'Presley Danchuk',     team: '5U', grade: '5', gender: 'F' },
    { id: 'a065', name: 'Alexa de Champlain',  team: '5U', grade: '5', gender: 'F' },
    { id: 'a066', name: 'Lexie Mimura',        team: '5U', grade: '5', gender: 'F' },
    { id: 'a067', name: 'Sofia Osuna',         team: '5U', grade: '5', gender: 'F' },
    // 6FI (class added to schedule — athletes TBD)
    // 6R
    { id: 'a068', name: 'Matthew Bazylewski',  team: '6R', grade: '6', gender: 'M' },
    { id: 'a069', name: 'Sean Brunio',         team: '6R', grade: '6', gender: 'M' },
    { id: 'a070', name: 'Peyton Dalrymple',    team: '6R', grade: '6', gender: 'M' },
    { id: 'a071', name: 'Evan Duquette',       team: '6R', grade: '6', gender: 'M' },
    { id: 'a072', name: 'Madan Fateel',        team: '6R', grade: '6', gender: 'M' },
    { id: 'a073', name: 'Jayce Foster',        team: '6R', grade: '6', gender: 'M' },
    { id: 'a074', name: 'Quinn Foy',           team: '6R', grade: '6', gender: 'M' },
    { id: 'a075', name: 'Koen Lewis',          team: '6R', grade: '6', gender: 'M' },
    { id: 'a076', name: 'Beckham Long',        team: '6R', grade: '6', gender: 'M' },
    { id: 'a077', name: 'Fischer Miller',      team: '6R', grade: '6', gender: 'M' },
    { id: 'a078', name: 'Jedaiah Nkulu',       team: '6R', grade: '6', gender: 'M' },
    { id: 'a079', name: 'Travis Parks',        team: '6R', grade: '6', gender: 'M' },
    { id: 'a080', name: 'Sean Regan',          team: '6R', grade: '6', gender: 'M' },
    { id: 'a081', name: 'Braison Steinwand',   team: '6R', grade: '6', gender: 'M' },
    { id: 'a082', name: 'Ryan Volpe',          team: '6R', grade: '6', gender: 'M' },
    { id: 'a083', name: 'Sophia Chambers',     team: '6R', grade: '6', gender: 'F' },
    { id: 'a084', name: 'Georgia Dewes',       team: '6R', grade: '6', gender: 'F' },
    { id: 'a085', name: 'Zaphira Ewing',       team: '6R', grade: '6', gender: 'F' },
    { id: 'a086', name: 'Dasha Horiachka',     team: '6R', grade: '6', gender: 'F' },
    { id: 'a087', name: 'Tobia Johnson',       team: '6R', grade: '6', gender: 'F' },
    { id: 'a088', name: 'Zoey Mac Rae',        team: '6R', grade: '6', gender: 'F' },
    { id: 'a089', name: 'Aspyn Matson',        team: '6R', grade: '6', gender: 'F' },
    { id: 'a090', name: 'Robyn Pollard',       team: '6R', grade: '6', gender: 'F' },
    { id: 'a091', name: 'Makinley Semple',     team: '6R', grade: '6', gender: 'F' },
    { id: 'a092', name: 'Lexa Winchester',     team: '6R', grade: '6', gender: 'F' },
    { id: 'a093', name: 'Aurorah Young-Garreck', team: '6R', grade: '6', gender: 'F' },
    // 6S
    { id: 'a094', name: 'Korbin Bolingbroke',  team: '6S', grade: '6', gender: 'M' },
    { id: 'a095', name: 'Karter Fraser',       team: '6S', grade: '6', gender: 'M' },
    { id: 'a096', name: 'Owen Hashey',         team: '6S', grade: '6', gender: 'M' },
    { id: 'a097', name: 'Patrick Ichim',       team: '6S', grade: '6', gender: 'M' },
    { id: 'a098', name: 'Lucas Keller',        team: '6S', grade: '6', gender: 'M' },
    { id: 'a099', name: 'Ryker LaForge',       team: '6S', grade: '6', gender: 'M' },
    { id: 'a100', name: 'Jaxson Mason',        team: '6S', grade: '6', gender: 'M' },
    { id: 'a101', name: 'Caleb McManus',       team: '6S', grade: '6', gender: 'M' },
    { id: 'a102', name: 'Nash Nadeau',         team: '6S', grade: '6', gender: 'M' },
    { id: 'a103', name: 'Carter Piehl',        team: '6S', grade: '6', gender: 'M' },
    { id: 'a104', name: 'Dallas Rapati',       team: '6S', grade: '6', gender: 'M' },
    { id: 'a105', name: 'Zane Sauchuk',        team: '6S', grade: '6', gender: 'M' },
    { id: 'a106', name: 'Liam Shahaj',         team: '6S', grade: '6', gender: 'M' },
    { id: 'a107', name: 'William Tuff',        team: '6S', grade: '6', gender: 'M' },
    { id: 'a108', name: 'Charlotte Cranston',  team: '6S', grade: '6', gender: 'F' },
    { id: 'a109', name: 'Chloe Esson',         team: '6S', grade: '6', gender: 'F' },
    { id: 'a110', name: 'Jade Henning',        team: '6S', grade: '6', gender: 'F' },
    { id: 'a111', name: 'Avery Holloway',      team: '6S', grade: '6', gender: 'F' },
    { id: 'a112', name: 'Kenna Lewis',         team: '6S', grade: '6', gender: 'F' },
    { id: 'a113', name: 'Alyssia Sanchez',     team: '6S', grade: '6', gender: 'F' },
    { id: 'a114', name: 'Riley St Onge',       team: '6S', grade: '6', gender: 'F' },
    { id: 'a115', name: 'Lilly Thoben',        team: '6S', grade: '6', gender: 'F' },
    { id: 'a116', name: 'Nikki Wegrich',       team: '6S', grade: '6', gender: 'F' },
    { id: 'a117', name: 'Mila Wick',           team: '6S', grade: '6', gender: 'F' },
    { id: 'a118', name: 'Amelia Wolinski',     team: '6S', grade: '6', gender: 'F' },
    // 6W
    { id: 'a119', name: 'Noah Allard',         team: '6W', grade: '6', gender: 'M' },
    { id: 'a120', name: 'Victor Caldera',      team: '6W', grade: '6', gender: 'M' },
    { id: 'a121', name: 'Liam Cardinal',       team: '6W', grade: '6', gender: 'M' },
    { id: 'a122', name: 'David Cramer',        team: '6W', grade: '6', gender: 'M' },
    { id: 'a123', name: 'Loken Gover',         team: '6W', grade: '6', gender: 'M' },
    { id: 'a124', name: 'Len Henning',         team: '6W', grade: '6', gender: 'M' },
    { id: 'a125', name: 'Mason Hogan',         team: '6W', grade: '6', gender: 'M' },
    { id: 'a126', name: 'Lincoln Knobben',     team: '6W', grade: '6', gender: 'M' },
    { id: 'a127', name: 'Kai Lorinczy',        team: '6W', grade: '6', gender: 'M' },
    { id: 'a128', name: 'Grayson Lukiw',       team: '6W', grade: '6', gender: 'M' },
    { id: 'a129', name: 'Seth Naval',          team: '6W', grade: '6', gender: 'M' },
    { id: 'a130', name: 'Brody Savage',        team: '6W', grade: '6', gender: 'M' },
    { id: 'a131', name: 'Jack Schwartz',       team: '6W', grade: '6', gender: 'M' },
    { id: 'a132', name: 'Bentley Switzer',     team: '6W', grade: '6', gender: 'M' },
    { id: 'a133', name: 'Lynden Turcotte',     team: '6W', grade: '6', gender: 'M' },
    { id: 'a134', name: 'Emma Bishop',         team: '6W', grade: '6', gender: 'F' },
    { id: 'a135', name: 'Izabella Bohnet',     team: '6W', grade: '6', gender: 'F' },
    { id: 'a136', name: 'Kamaria Davis',       team: '6W', grade: '6', gender: 'F' },
    { id: 'a137', name: 'Hailey Esson',        team: '6W', grade: '6', gender: 'F' },
    { id: 'a138', name: 'Ava Gates',           team: '6W', grade: '6', gender: 'F' },
    { id: 'a139', name: 'Willow Hayward',      team: '6W', grade: '6', gender: 'F' },
    { id: 'a140', name: 'Kendall Khober',      team: '6W', grade: '6', gender: 'F' },
    { id: 'a141', name: 'Natellie Mallet',     team: '6W', grade: '6', gender: 'F' },
    { id: 'a142', name: 'Rilynn McDonald',     team: '6W', grade: '6', gender: 'F' },
    { id: 'a143', name: 'Payton Phommathep',   team: '6W', grade: '6', gender: 'F' },
    { id: 'a144', name: 'Amelia Rodgers',      team: '6W', grade: '6', gender: 'F' },
    { id: 'a145', name: 'Janika Whalen',       team: '6W', grade: '6', gender: 'F' },
    { id: 'a146', name: 'Elena White',         team: '6W', grade: '6', gender: 'F' },
  ],
  events: [
    { id: 'ev-1500', name: '1500m',        type: 'track', unit: 'time' },
    { id: 'ev-lj',   name: 'Long Jump',    type: 'field', unit: 'distance' },
    { id: 'ev-sj',   name: 'Standing Jump',type: 'field', unit: 'distance' },
    { id: 'ev-100',  name: '100m',         type: 'track', unit: 'time' },
    { id: 'ev-thr',  name: 'Throw',        type: 'field', unit: 'distance' },
    { id: 'ev-800',  name: '800m',         type: 'track', unit: 'time' },
    { id: 'ev-kck',  name: 'Kick',         type: 'field', unit: 'distance' },
    { id: 'ev-200',  name: '200m',         type: 'track', unit: 'time' },
    { id: 'ev-hj',   name: 'High Jump',    type: 'field', unit: 'distance' },
    { id: 'ev-400',  name: '400m',         type: 'track', unit: 'time' },
  ],
  heats: [],        // { id, eventId, number }
  heatAthletes: [], // { heatId, athleteId }
  results: [],      // { heatId, athleteId, place, value }
  scoring: [6, 4, 3, 2, 1, 0],
};

// ── Station schedule ──────────────────────────────────────────
// Maps event ID → ordered list of { time, classes[], note? }
const STATION_SCHEDULE = {
  'ev-1500': [
    { time: '9:30–9:50',  classes: ['6FI','6R','6S','6W'] },
    { time: '9:50–10:10', classes: ['5FI','5M','5U'] },
  ],
  'ev-lj': [
    { time: '10:10–10:30', classes: ['6FI'] },
    { time: '11:00–11:20', classes: ['6W'] },
    { time: '12:00–12:20', classes: ['5U'] },
    { time: '12:20–12:40', classes: ['5M'] },
    { time: '12:40–1:00',  classes: ['6S'] },
    { time: '1:00–1:20',   classes: ['6R'] },
    { time: '1:40–2:00',   classes: ['5FI'] },
  ],
  'ev-sj': [
    { time: '10:10–10:30', classes: ['5FI'] },
    { time: '10:30–10:50', classes: ['6FI'] },
    { time: '11:20–11:40', classes: ['6W'] },
    { time: '12:20–12:40', classes: ['5U'] },
    { time: '12:40–1:00',  classes: ['5M'] },
    { time: '1:00–1:20',   classes: ['6S'] },
    { time: '1:20–1:40',   classes: ['6R'] },
  ],
  'ev-100': [
    { time: '10:30–10:50', classes: ['5FI'] },
    { time: '11:00–11:20', classes: ['6FI'] },
    { time: '12:20–12:40', classes: ['6W'] },
    { time: '12:40–1:00',  classes: ['5U'] },
    { time: '1:00–1:20',   classes: ['5M'] },
    { time: '1:20–1:40',   classes: ['6S'] },
    { time: '1:40–2:00',   classes: ['6R'] },
  ],
  'ev-thr': [
    { time: '10:10–10:30', classes: ['6R'] },
    { time: '11:20–11:40', classes: ['6FI'] },
    { time: '11:40–12:00', classes: ['5FI'] },
    { time: '12:40–1:00',  classes: ['6W'] },
    { time: '1:00–1:20',   classes: ['5U'] },
    { time: '1:20–1:40',   classes: ['5M'] },
    { time: '1:40–2:00',   classes: ['6S'] },
  ],
  'ev-800': [
    { time: '10:10–10:30', classes: ['6S'] },
    { time: '10:30–10:50', classes: ['6R'] },
    { time: '12:00–12:20', classes: ['5FI'] },
    { time: '12:20–12:40', classes: ['6FI'] },
    { time: '1:00–1:20',   classes: ['6W'] },
    { time: '1:20–1:40',   classes: ['5U'] },
    { time: '1:40–2:00',   classes: ['5M'] },
  ],
  'ev-kck': [
    { time: '10:10–10:30', classes: ['5M'] },
    { time: '10:30–10:50', classes: ['6S'] },
    { time: '11:00–11:20', classes: ['6R'] },
    { time: '12:20–12:40', classes: ['5FI'] },
    { time: '12:40–1:00',  classes: ['6FI'] },
    { time: '1:20–1:40',   classes: ['6W'] },
    { time: '1:40–2:00',   classes: ['5U'] },
  ],
  'ev-200': [
    { time: '10:10–10:30', classes: ['5U'] },
    { time: '10:30–10:50', classes: ['5M'],  note: '⚠ starts 10:40 — track stagger' },
    { time: '11:00–11:20', classes: ['6S'] },
    { time: '11:20–11:40', classes: ['6R'] },
    { time: '12:40–1:00',  classes: ['5FI'], note: '⚠ starts 12:50 — track stagger' },
    { time: '1:00–1:20',   classes: ['6FI'] },
    { time: '1:40–2:00',   classes: ['6W'],  note: '⚠ starts 1:50 — track stagger' },
  ],
  'ev-hj': [
    { time: '10:10–10:30', classes: ['6W'] },
    { time: '10:30–10:50', classes: ['5U'] },
    { time: '11:20–11:40', classes: ['6S'] },
    { time: '11:40–12:00', classes: ['5M'] },
    { time: '12:20–12:40', classes: ['6R'] },
    { time: '1:00–1:20',   classes: ['5FI'] },
    { time: '1:20–1:40',   classes: ['6FI'] },
  ],
  'ev-400': [
    { time: '10:30–10:50', classes: ['6W'],  note: '⚠ goes first — track stagger' },
    { time: '11:40–12:00', classes: ['5U'] },
    { time: '12:00–12:20', classes: ['5M'] },
    { time: '12:20–12:40', classes: ['6S'] },
    { time: '12:40–1:00',  classes: ['6R'],  note: '⚠ goes first — track stagger' },
    { time: '1:20–1:40',   classes: ['5FI'] },
    { time: '1:40–2:00',   classes: ['6FI'], note: '⚠ goes first — track stagger' },
  ],
};

// ── State ─────────────────────────────────────────────────────
let state;
let activeTab = 'athletes';
let resultsState = { eventId: null, heatId: null };

function generateInitialHeats() {
  const heats = [];
  const heatAthletes = [];
  const classOrder = ['6FI','6R','6S','6W','5FI','5M','5U'];
  state.events.forEach(ev => {
    let num = 1;
    classOrder.forEach(cls => {
      ['M','F'].forEach(gender => {
        const members = state.athletes.filter(a => a.team === cls && a.gender === gender);
        if (members.length === 0) return;
        const hid = `h-${ev.id}-${cls}-${gender}`;
        const label = `${cls} — ${gender === 'M' ? 'Male' : 'Female'}`;
        heats.push({ id: hid, eventId: ev.id, number: num++, label });
        members.forEach(a => heatAthletes.push({ heatId: hid, athleteId: a.id }));
      });
    });
  });
  return { heats, heatAthletes };
}

function loadState() {
  try {
    const raw = localStorage.getItem('tfday');
    state = raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(DEFAULT_STATE));
    if (!state.heatAthletes) state.heatAthletes = [];
    if (!state.scoring) state.scoring = DEFAULT_STATE.scoring;
  } catch {
    state = JSON.parse(JSON.stringify(DEFAULT_STATE));
  }
  if (state.heats.length === 0 && state.athletes.length > 0) {
    const { heats, heatAthletes } = generateInitialHeats();
    state.heats = heats;
    state.heatAthletes = heatAthletes;
    saveState();
  }
}

function saveState() {
  localStorage.setItem('tfday', JSON.stringify(state));
}

// ── Lookup helpers ────────────────────────────────────────────
function getAthlete(id) { return state.athletes.find(a => a.id === id); }
function getEvent(id) { return state.events.find(e => e.id === id); }
function getHeat(id) { return state.heats.find(h => h.id === id); }
function getHeatsForEvent(eventId) { return state.heats.filter(h => h.eventId === eventId); }
function getAthletesInHeat(heatId) {
  return state.heatAthletes
    .filter(ha => ha.heatId === heatId)
    .map(ha => getAthlete(ha.athleteId))
    .filter(Boolean);
}
function getResultsForHeat(heatId) { return state.results.filter(r => r.heatId === heatId); }
function getPointsForPlace(place) { return state.scoring[place - 1] ?? 0; }

// ── Navigation ────────────────────────────────────────────────
function setupNav() {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
}

function switchTab(tab) {
  activeTab = tab;
  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === tab);
  });
  document.querySelectorAll('.tab').forEach(t => {
    t.classList.toggle('active', t.id === `tab-${tab}`);
  });
  render();
}

function render() {
  switch (activeTab) {
    case 'athletes':  renderAthletes(); break;
    case 'schedule':  renderSchedule(); break;
    case 'stations':  renderStations(); break;
    case 'results':   renderResults(); break;
    case 'standings': renderStandings(); break;
  }
}

// ══════════════════════════════════════════════════════════════
// Athletes Tab
// ══════════════════════════════════════════════════════════════
function renderAthletes() {
  const tab = el('tab-athletes');
  const athletes = state.athletes;

  const gradeOptions = ['', ...Array.from({ length: 13 }, (_, i) => i)]
    .map(g => `<option value="${g}">${g === '' ? '-- Grade --' : g === 0 ? 'K' : g}</option>`)
    .join('');

  tab.innerHTML = `
    <div class="tab-header">
      <h2>Athletes <span style="font-weight:400;color:var(--muted);font-size:1rem">(${athletes.length})</span></h2>
      <button class="btn btn-primary" id="btn-add-athlete">+ Add Athlete</button>
    </div>

    <div id="athlete-form-container" class="form-card hidden">
      <h3 style="margin-bottom:14px">New Athlete</h3>
      <div class="form-grid">
        <div class="form-group">
          <label>Name *</label>
          <input type="text" id="ath-name" placeholder="Full name" autocomplete="off" />
        </div>
        <div class="form-group">
          <label>Team / Class</label>
          <input type="text" id="ath-team" placeholder="e.g. Team Red" autocomplete="off" />
        </div>
        <div class="form-group">
          <label>Grade</label>
          <select id="ath-grade">${gradeOptions}</select>
        </div>
        <div class="form-group">
          <label>Gender</label>
          <select id="ath-gender">
            <option value="M">Male</option>
            <option value="F">Female</option>
            <option value="X">Other / Mixed</option>
          </select>
        </div>
      </div>
      <div class="form-actions">
        <button class="btn btn-primary" id="btn-save-athlete">Save Athlete</button>
        <button class="btn btn-ghost" id="btn-cancel-athlete">Cancel</button>
      </div>
    </div>

    <div class="card">
      ${athletes.length === 0
        ? '<p class="empty-state">No athletes yet. Click "+ Add Athlete" to get started.</p>'
        : `<table class="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Team / Class</th>
                <th>Grade</th>
                <th>Gender</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${athletes.map((a, i) => `
                <tr>
                  <td class="muted">${i + 1}</td>
                  <td><strong>${esc(a.name)}</strong></td>
                  <td>${esc(a.team)}</td>
                  <td>${a.grade === '0' || a.grade === 0 ? 'K' : esc(String(a.grade || '—'))}</td>
                  <td>${a.gender === 'M' ? 'Male' : a.gender === 'F' ? 'Female' : 'Other'}</td>
                  <td class="actions">
                    <button class="btn btn-sm btn-danger" data-delete-athlete="${a.id}">✕</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>`
      }
    </div>
  `;

  el('btn-add-athlete').addEventListener('click', () => {
    const fc = el('athlete-form-container');
    fc.classList.toggle('hidden');
    if (!fc.classList.contains('hidden')) el('ath-name').focus();
  });

  el('btn-cancel-athlete').addEventListener('click', () => {
    el('athlete-form-container').classList.add('hidden');
  });

  el('btn-save-athlete').addEventListener('click', saveAthlete);

  el('ath-name').addEventListener('keydown', e => { if (e.key === 'Enter') saveAthlete(); });

  tab.querySelectorAll('[data-delete-athlete]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.deleteAthlete;
      const a = getAthlete(id);
      if (!confirm(`Remove ${a?.name ?? 'this athlete'}?`)) return;
      state.athletes = state.athletes.filter(a => a.id !== id);
      state.heatAthletes = state.heatAthletes.filter(ha => ha.athleteId !== id);
      state.results = state.results.filter(r => r.athleteId !== id);
      saveState();
      renderAthletes();
    });
  });
}

function saveAthlete() {
  const name = el('ath-name').value.trim();
  if (!name) { el('ath-name').focus(); return; }
  const team = el('ath-team').value.trim();
  const grade = el('ath-grade').value;
  const gender = el('ath-gender').value;
  state.athletes.push({ id: uid(), name, team, grade, gender });
  saveState();
  renderAthletes();
}

// ══════════════════════════════════════════════════════════════
// Schedule Tab
// ══════════════════════════════════════════════════════════════
function renderSchedule() {
  const tab = el('tab-schedule');

  tab.innerHTML = `
    <div class="tab-header">
      <h2>Schedule &amp; Heats</h2>
      <button class="btn btn-primary" id="btn-add-event">+ Add Event</button>
    </div>

    <div id="event-form-container" class="form-card hidden">
      <h3 style="margin-bottom:14px">New Event</h3>
      <div class="form-grid">
        <div class="form-group">
          <label>Event Name *</label>
          <input type="text" id="ev-name" placeholder="e.g. 100m Dash" autocomplete="off" />
        </div>
        <div class="form-group">
          <label>Type</label>
          <select id="ev-type">
            <option value="track">Track</option>
            <option value="field">Field</option>
          </select>
        </div>
        <div class="form-group">
          <label>Record Unit</label>
          <select id="ev-unit">
            <option value="time">Time (e.g. 13.5s)</option>
            <option value="distance">Distance (e.g. 5.2m)</option>
            <option value="none">Place only</option>
          </select>
        </div>
      </div>
      <div class="form-actions">
        <button class="btn btn-primary" id="btn-save-event">Save Event</button>
        <button class="btn btn-ghost" id="btn-cancel-event">Cancel</button>
      </div>
    </div>

    <div id="events-list">
      ${state.events.length === 0
        ? '<div class="card"><p class="empty-state">No events yet. Click "+ Add Event" to add one.</p></div>'
        : state.events.map(ev => renderEventCard(ev)).join('')
      }
    </div>
  `;

  // Event form
  el('btn-add-event').addEventListener('click', () => {
    const fc = el('event-form-container');
    fc.classList.toggle('hidden');
    if (!fc.classList.contains('hidden')) el('ev-name').focus();
  });
  el('btn-cancel-event').addEventListener('click', () => {
    el('event-form-container').classList.add('hidden');
  });
  el('btn-save-event').addEventListener('click', () => {
    const name = el('ev-name').value.trim();
    if (!name) { el('ev-name').focus(); return; }
    state.events.push({ id: uid(), name, type: el('ev-type').value, unit: el('ev-unit').value });
    saveState();
    renderSchedule();
  });

  // Delete event
  tab.querySelectorAll('[data-delete-event]').forEach(btn => {
    btn.addEventListener('click', () => {
      const evId = btn.dataset.deleteEvent;
      const ev = getEvent(evId);
      if (!confirm(`Delete event "${ev?.name}"? This removes all its heats and results.`)) return;
      const heatIds = new Set(getHeatsForEvent(evId).map(h => h.id));
      state.events = state.events.filter(e => e.id !== evId);
      state.heats = state.heats.filter(h => h.eventId !== evId);
      state.heatAthletes = state.heatAthletes.filter(ha => !heatIds.has(ha.heatId));
      state.results = state.results.filter(r => !heatIds.has(r.heatId));
      saveState();
      renderSchedule();
    });
  });

  // Add heat
  tab.querySelectorAll('[data-add-heat]').forEach(btn => {
    btn.addEventListener('click', () => {
      const eventId = btn.dataset.addHeat;
      const number = getHeatsForEvent(eventId).length + 1;
      state.heats.push({ id: uid(), eventId, number });
      saveState();
      renderSchedule();
    });
  });

  // Delete heat
  tab.querySelectorAll('[data-delete-heat]').forEach(btn => {
    btn.addEventListener('click', () => {
      const heatId = btn.dataset.deleteHeat;
      if (!confirm('Delete this heat and its results?')) return;
      state.heats = state.heats.filter(h => h.id !== heatId);
      state.heatAthletes = state.heatAthletes.filter(ha => ha.heatId !== heatId);
      state.results = state.results.filter(r => r.heatId !== heatId);
      saveState();
      renderSchedule();
    });
  });

  // Add athlete to heat
  tab.querySelectorAll('[data-add-to-heat]').forEach(btn => {
    btn.addEventListener('click', () => {
      const heatId = btn.dataset.addToHeat;
      const select = tab.querySelector(`select[data-heat-select="${heatId}"]`);
      const athleteId = select?.value;
      if (!athleteId) return;
      if (state.heatAthletes.some(ha => ha.heatId === heatId && ha.athleteId === athleteId)) return;
      state.heatAthletes.push({ heatId, athleteId });
      saveState();
      renderSchedule();
    });
  });

  // Remove athlete from heat
  tab.querySelectorAll('[data-remove-from-heat]').forEach(btn => {
    btn.addEventListener('click', () => {
      const [heatId, athleteId] = btn.dataset.removeFromHeat.split('|');
      state.heatAthletes = state.heatAthletes.filter(
        ha => !(ha.heatId === heatId && ha.athleteId === athleteId)
      );
      state.results = state.results.filter(
        r => !(r.heatId === heatId && r.athleteId === athleteId)
      );
      saveState();
      renderSchedule();
    });
  });
}

function renderEventCard(ev) {
  const heats = getHeatsForEvent(ev.id);

  // Athletes not yet in any heat for this event
  const assignedIds = new Set(
    state.heatAthletes
      .filter(ha => heats.some(h => h.id === ha.heatId))
      .map(ha => ha.athleteId)
  );
  const available = state.athletes.filter(a => !assignedIds.has(a.id));

  const typeLabel = ev.type === 'track' ? '🏃 Track' : '🏅 Field';
  const unitLabel = ev.unit === 'time' ? 'Time' : ev.unit === 'distance' ? 'Distance' : null;

  return `
    <div class="card event-card">
      <div class="event-card-header">
        <div>
          <span class="badge badge-type">${typeLabel}</span>
          ${unitLabel ? `<span class="badge" style="background:#f0fff4;color:#276749">${unitLabel}</span>` : ''}
          <h3 style="margin-top:6px">${esc(ev.name)}</h3>
        </div>
        <div class="event-actions">
          <button class="btn btn-sm btn-secondary" data-add-heat="${ev.id}">+ Add Heat</button>
          <button class="btn btn-sm btn-danger" data-delete-event="${ev.id}">Delete</button>
        </div>
      </div>
      ${heats.length === 0
        ? '<p class="empty-state" style="padding:12px 0">No heats yet. Click "+ Add Heat" to create one.</p>'
        : heats.map(h => renderHeatBlock(h, available)).join('')
      }
    </div>
  `;
}

function renderHeatBlock(heat, available) {
  const athletes = getAthletesInHeat(heat.id);
  const hasResults = getResultsForHeat(heat.id).length > 0;

  return `
    <div class="heat-block">
      <div class="heat-header">
        <strong>${heat.label || 'Heat ' + heat.number}</strong>
        <span class="muted" style="font-size:0.8rem">${athletes.length} athlete${athletes.length !== 1 ? 's' : ''}</span>
        ${hasResults ? '<span class="badge badge-success">✓ Results In</span>' : ''}
        <button class="btn btn-sm btn-link" data-delete-heat="${heat.id}" style="margin-left:auto">Delete Heat</button>
      </div>

      <div class="athlete-chips">
        ${athletes.length === 0
          ? '<span style="font-size:0.82rem;color:var(--muted);font-style:italic">No athletes yet</span>'
          : athletes.map(a => `
            <span class="athlete-chip">
              ${esc(a.name)}
              ${a.team ? `<span class="chip-team">(${esc(a.team)})</span>` : ''}
              <button class="chip-remove" data-remove-from-heat="${heat.id}|${a.id}" title="Remove">✕</button>
            </span>
          `).join('')
        }
      </div>

      <div class="heat-add-athlete">
        <select data-heat-select="${heat.id}">
          <option value="">-- Add athlete --</option>
          ${available.map(a => `
            <option value="${a.id}">${esc(a.name)}${a.team ? ` (${esc(a.team)})` : ''}</option>
          `).join('')}
        </select>
        <button class="btn btn-sm btn-secondary" data-add-to-heat="${heat.id}">Add</button>
      </div>
    </div>
  `;
}

// ══════════════════════════════════════════════════════════════
// Stations Tab
// ══════════════════════════════════════════════════════════════
function renderStations() {
  const tab = el('tab-stations');

  tab.innerHTML = `
    <div class="tab-header">
      <h2>Station Sheets</h2>
      <button class="btn btn-secondary btn-sm" onclick="window.print()">Print</button>
    </div>
    ${state.events.map(ev => {
      const slots = STATION_SCHEDULE[ev.id] || [];
      const typeLabel = ev.type === 'track' ? '🏃 Track' : '🏅 Field';
      return `
        <div class="card event-card station-card">
          <div class="event-card-header">
            <div>
              <span class="badge badge-type">${typeLabel}</span>
              <h3 style="margin-top:6px">${esc(ev.name)}</h3>
            </div>
          </div>
          ${slots.length === 0
            ? '<p class="empty-state">No schedule defined.</p>'
            : slots.map(slot => slot.classes.map(cls => {
                const athletes = state.athletes.filter(a => a.team === cls);
                const males   = athletes.filter(a => a.gender === 'M');
                const females = athletes.filter(a => a.gender === 'F');
                return `
                  <div class="heat-block station-slot">
                    <div class="heat-header">
                      <strong style="font-size:1rem">${cls}</strong>
                      <span class="muted">${slot.time}</span>
                      ${slot.note ? `<span class="station-note">${slot.note}</span>` : ''}
                      <span class="muted" style="margin-left:auto;font-size:0.8rem">${athletes.length} athletes</span>
                    </div>
                    <div class="roster-grid">
                      <div>
                        <div class="roster-col-header">Male (${males.length})</div>
                        ${males.length === 0
                          ? '<div class="roster-name muted">—</div>'
                          : males.map(a => `<div class="roster-name">${esc(a.name)}</div>`).join('')}
                      </div>
                      <div>
                        <div class="roster-col-header">Female (${females.length})</div>
                        ${females.length === 0
                          ? '<div class="roster-name muted">—</div>'
                          : females.map(a => `<div class="roster-name">${esc(a.name)}</div>`).join('')}
                      </div>
                    </div>
                  </div>
                `;
              }).join('')).join('')
          }
        </div>
      `;
    }).join('')}
  `;
}

// ── Leaderboard helper ────────────────────────────────────────
function buildEventLeaderboard(eventId) {
  const ev = getEvent(eventId);
  const allResults = getHeatsForEvent(eventId).flatMap(h =>
    getResultsForHeat(h.id)
      .filter(r => r.place != null)
      .map(r => {
        const a = getAthlete(r.athleteId);
        return a ? { name: a.name, team: a.team, grade: String(a.grade), gender: a.gender, place: r.place, value: r.value } : null;
      })
      .filter(Boolean)
  );

  const sortFn = ev?.unit === 'time'
    ? (a, b) => (parseFloat(a.value) || Infinity) - (parseFloat(b.value) || Infinity) || a.place - b.place
    : ev?.unit === 'distance'
    ? (a, b) => (parseFloat(b.value) || 0) - (parseFloat(a.value) || 0) || a.place - b.place
    : (a, b) => a.place - b.place;

  const groups = {};
  [['5','M'],['5','F'],['6','M'],['6','F']].forEach(([grade, gender]) => {
    groups[grade + gender] = allResults
      .filter(r => r.grade === grade && r.gender === gender)
      .sort(sortFn)
      .slice(0, 5);
  });
  return groups;
}

// ══════════════════════════════════════════════════════════════
// Results Tab
// ══════════════════════════════════════════════════════════════
function renderResults() {
  const tab = el('tab-results');

  const eventsWithHeats = state.events.filter(ev => getHeatsForEvent(ev.id).length > 0);

  // Auto-select
  if (!resultsState.eventId && eventsWithHeats.length > 0) {
    resultsState.eventId = eventsWithHeats[0].id;
  }
  if (resultsState.eventId) {
    const heats = getHeatsForEvent(resultsState.eventId);
    if (!heats.some(h => h.id === resultsState.heatId)) {
      resultsState.heatId = heats[0]?.id ?? null;
    }
  }

  const selectedEvent = getEvent(resultsState.eventId);
  const selectedHeat = getHeat(resultsState.heatId);
  const athletes = selectedHeat ? getAthletesInHeat(selectedHeat.id) : [];
  const existingResults = selectedHeat ? getResultsForHeat(selectedHeat.id) : [];

  tab.innerHTML = `
    <div class="tab-header">
      <h2>Results Entry</h2>
    </div>

    <div class="card selectors">
      <div class="form-grid">
        <div class="form-group">
          <label>Event</label>
          <select id="res-event">
            <option value="">-- Select Event --</option>
            ${eventsWithHeats.map(ev => `
              <option value="${ev.id}" ${ev.id === resultsState.eventId ? 'selected' : ''}>
                ${esc(ev.name)}
              </option>
            `).join('')}
          </select>
        </div>
        <div class="form-group">
          <label>Heat</label>
          <select id="res-heat" ${!resultsState.eventId ? 'disabled' : ''}>
            <option value="">-- Select Heat --</option>
            ${resultsState.eventId ? getHeatsForEvent(resultsState.eventId).map(h => {
              const count = getAthletesInHeat(h.id).length;
              const done = getResultsForHeat(h.id).length > 0;
              return `<option value="${h.id}" ${h.id === resultsState.heatId ? 'selected' : ''}>
                ${h.label || 'Heat ' + h.number} — ${count} athletes${done ? ' ✓' : ''}
              </option>`;
            }).join('') : ''}
          </select>
        </div>
      </div>
    </div>

    ${eventsWithHeats.length === 0
      ? '<div class="card"><p class="empty-state">Go to the Schedule tab first to add athletes to heats.</p></div>'
      : !selectedHeat
        ? '<div class="card"><p class="empty-state">Select an event and heat above.</p></div>'
        : athletes.length === 0
          ? '<div class="card"><p class="empty-state">No athletes in this heat. Add them in the Schedule tab.</p></div>'
          : renderResultsForm(selectedHeat, athletes, existingResults, selectedEvent)
    }
  `;

  el('res-event')?.addEventListener('change', e => {
    resultsState.eventId = e.target.value || null;
    resultsState.heatId = null;
    renderResults();
  });

  el('res-heat')?.addEventListener('change', e => {
    resultsState.heatId = e.target.value || null;
    renderResults();
  });

  el('btn-save-results')?.addEventListener('click', () => {
    if (!resultsState.heatId) return;
    const heatId = resultsState.heatId;
    const heatAthletes = getAthletesInHeat(heatId);

    const entries = heatAthletes.map(a => {
      const placeEl = tab.querySelector(`input[data-place="${a.id}"]`);
      const valueEl = tab.querySelector(`input[data-value="${a.id}"]`);
      const place = parseInt(placeEl?.value) || null;
      const value = valueEl?.value.trim() || '';
      return { heatId, athleteId: a.id, place, value };
    });

    // Validate unique places
    const places = entries.map(r => r.place).filter(Boolean);
    if (new Set(places).size !== places.length) {
      alert('Duplicate places found. Each athlete must have a unique place number.');
      return;
    }

    state.results = state.results.filter(r => r.heatId !== heatId);
    state.results.push(...entries.filter(r => r.place !== null));
    saveState();
    renderResults();
  });

  el('btn-clear-results')?.addEventListener('click', () => {
    if (!resultsState.heatId) return;
    if (!confirm('Clear all results for this heat?')) return;
    state.results = state.results.filter(r => r.heatId !== resultsState.heatId);
    saveState();
    renderResults();
  });
}

function renderResultsForm(heat, athletes, existingResults, event) {
  const resultMap = Object.fromEntries(existingResults.map(r => [r.athleteId, r]));
  const unitLabel = event?.unit === 'time' ? 'Time' : event?.unit === 'distance' ? 'Distance' : null;
  const hasResults = existingResults.length > 0;

  // Sort athletes: those with results first by place, then unscored
  const sorted = [...athletes].sort((a, b) => {
    const pa = resultMap[a.id]?.place ?? Infinity;
    const pb = resultMap[b.id]?.place ?? Infinity;
    return pa - pb;
  });

  return `
    <div class="card">
      <div class="results-header">
        <h3>${heat.label || 'Heat ' + heat.number} &mdash; ${athletes.length} athlete${athletes.length !== 1 ? 's' : ''}</h3>
        ${hasResults ? '<span class="badge badge-success">✓ Saved</span>' : ''}
      </div>
      <p style="font-size:0.82rem;color:var(--muted);margin-bottom:14px">
        Enter finish places (1 = 1st). Leave blank for DNS/DNF.
      </p>
      <table class="data-table">
        <thead>
          <tr>
            <th>Athlete</th>
            <th>Team</th>
            <th>Place</th>
            ${unitLabel ? `<th>${unitLabel}</th>` : ''}
            <th>Points</th>
          </tr>
        </thead>
        <tbody>
          ${sorted.map(a => {
            const r = resultMap[a.id];
            const place = r?.place ?? '';
            const value = r?.value ?? '';
            const pts = r?.place ? getPointsForPlace(r.place) : '—';
            return `
              <tr>
                <td><strong>${esc(a.name)}</strong></td>
                <td>${esc(a.team)}</td>
                <td>
                  <input type="number" min="1" max="${athletes.length}"
                    data-place="${a.id}" value="${place}"
                    class="place-input" placeholder="—" />
                </td>
                ${unitLabel ? `
                  <td>
                    <input type="text" data-value="${a.id}" value="${esc(value)}"
                      class="value-input" placeholder="—" />
                  </td>` : ''}
                <td class="points-cell" id="pts-${a.id}">${pts}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
      <div class="form-actions" style="margin-top:16px">
        <button class="btn btn-primary" id="btn-save-results">Save Results</button>
        ${hasResults ? '<button class="btn btn-ghost" id="btn-clear-results">Clear</button>' : ''}
      </div>
    </div>
  `;
}

// ══════════════════════════════════════════════════════════════
// Standings Tab
// ══════════════════════════════════════════════════════════════
function renderStandings() {
  const tab = el('tab-standings');

  // Team totals
  const teamScores = {};
  state.results.forEach(r => {
    if (!r.place) return;
    const athlete = getAthlete(r.athleteId);
    if (!athlete) return;
    const team = athlete.team || '(No Team)';
    teamScores[team] = (teamScores[team] ?? 0) + getPointsForPlace(r.place);
  });
  const sorted = Object.entries(teamScores).sort((a, b) => b[1] - a[1]);

  // Per-event breakdown
  const eventBreakdown = state.events.map(ev => {
    const heats = getHeatsForEvent(ev.id);
    const rows = heats.flatMap(h =>
      getResultsForHeat(h.id)
        .filter(r => r.place)
        .map(r => {
          const a = getAthlete(r.athleteId);
          return {
            place: r.place,
            value: r.value,
            athleteName: a?.name ?? '?',
            team: a?.team ?? '—',
            points: getPointsForPlace(r.place),
            heatNum: h.number,
          };
        })
    ).sort((a, b) => a.place - b.place || a.heatNum - b.heatNum);
    return { event: ev, rows };
  }).filter(eb => eb.rows.length > 0);

  const hasAnyValue = rows => rows.some(r => r.value);

  tab.innerHTML = `
    <div class="tab-header">
      <h2>Standings</h2>
    </div>

    <div class="card">
      <h3>Team Scores</h3>
      ${sorted.length === 0
        ? '<p class="empty-state">No results recorded yet.</p>'
        : `<table class="data-table">
            <thead>
              <tr><th>Rank</th><th>Team / Class</th><th>Points</th></tr>
            </thead>
            <tbody>
              ${sorted.map(([team, pts], i) => `
                <tr class="${i === 0 ? 'row-gold' : i === 1 ? 'row-silver' : i === 2 ? 'row-bronze' : ''}">
                  <td><strong>${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}</strong></td>
                  <td><strong>${esc(team)}</strong></td>
                  <td><strong style="font-size:1.1rem">${pts}</strong></td>
                </tr>
              `).join('')}
            </tbody>
          </table>`
      }
    </div>

    <div class="card">
      <h3>Scoring System</h3>
      <div class="scoring-row">
        ${state.scoring.map((pts, i) => `
          <span class="score-badge">${ordinal(i + 1)}: <strong>${pts} pts</strong></span>
        `).join('')}
      </div>
      <details style="margin-top:14px">
        <summary style="cursor:pointer;font-size:0.85rem;color:var(--muted)">Edit scoring</summary>
        <div class="scoring-edit" style="margin-top:12px">
          ${state.scoring.map((pts, i) => `
            <div style="display:flex;align-items:center;gap:8px">
              <label style="font-size:0.85rem;width:80px">${ordinal(i + 1)} place</label>
              <input type="number" min="0" class="score-input" data-idx="${i}" value="${pts}" style="width:70px" />
            </div>
          `).join('')}
          <button class="btn btn-sm btn-primary" id="btn-save-scoring" style="margin-top:4px;width:fit-content">
            Apply Scoring
          </button>
        </div>
      </details>
    </div>

    <div class="tab-header" style="margin-top:8px">
      <h2>Event Leaders</h2>
      <span style="font-size:0.8rem;color:var(--muted)">auto-refreshes every 20s</span>
    </div>

    ${state.events.map(ev => {
      const groups = buildEventLeaderboard(ev.id);
      const hasAny = Object.values(groups).some(g => g.length > 0);
      if (!hasAny) return '';
      const medalIcon = i => i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i+1}.`;
      const medalClass = i => i === 0 ? 'lb-gold' : i === 1 ? 'lb-silver' : i === 2 ? 'lb-bronze' : '';
      return `
        <div class="card">
          <h3>${esc(ev.name)}</h3>
          <div class="leaderboard-grid">
            ${[['5','M','Grade 5 — Boys'],['5','F','Grade 5 — Girls'],['6','M','Grade 6 — Boys'],['6','F','Grade 6 — Girls']].map(([grade, gender, label]) => {
              const rows = groups[grade + gender] || [];
              return `
                <div class="lb-group">
                  <div class="lb-group-header">${label}</div>
                  ${rows.length === 0
                    ? '<div class="lb-empty">No results yet</div>'
                    : rows.map((r, i) => `
                        <div class="lb-row ${medalClass(i)}">
                          <span class="lb-rank">${medalIcon(i)}</span>
                          <span class="lb-name">${esc(r.name)}</span>
                          <span class="lb-team">${esc(r.team)}</span>
                          ${r.value ? `<span class="lb-value">${esc(r.value)}</span>` : ''}
                        </div>
                      `).join('')
                  }
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }).join('')}

    <div class="card" style="text-align:right">
      <button class="btn btn-ghost btn-sm" id="btn-reset-all" style="color:var(--danger)">
        Reset All Data
      </button>
    </div>
  `;

  el('btn-save-scoring')?.addEventListener('click', () => {
    const inputs = tab.querySelectorAll('.score-input');
    state.scoring = Array.from(inputs).map(inp => parseInt(inp.value) || 0);
    saveState();
    renderStandings();
  });

  el('btn-reset-all')?.addEventListener('click', () => {
    if (!confirm('This will delete ALL athletes, heats, and results. Are you sure?')) return;
    state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    saveState();
    resultsState = { eventId: null, heatId: null };
    switchTab('athletes');
  });
}

// ── Init ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  setupNav();
  render();
  setInterval(() => {
    if (activeTab === 'standings') renderStandings();
  }, 20000);
});
