// ============================================================
// ELEMENTAL FORGE - Factory Automation Game
// Master the four elements through alchemy and automation
// ============================================================

// ============================================================
// CONSTANTS & CONFIGURATION
// ============================================================
const TILE_SIZE = 48;
const WORLD_WIDTH = 200;
const WORLD_HEIGHT = 200;
const ITEM_SIZE = 12;
const CONVEYOR_SPEED = 1.2; // tiles per second
const EXTRACTOR_RATE = 2.0; // seconds per item
const MACHINE_PROCESS_TIME = 3.0; // seconds per craft

// Element colors
const COLORS = {
  terra:     '#8B6914',
  aqua:      '#2288CC',
  ignis:     '#DD4411',
  aether:    '#44CCDD',
  steam:     '#BBBBCC',
  mud:       '#665522',
  dust:      '#CCBB88',
  lightning: '#FFDD44',
  magma:     '#FF6622',
  frost:     '#99DDFF',
  crystal:   '#BB66FF',
  metal:     '#AABBCC',
  glass:     '#DDEEFF',
  storm:     '#6644CC',
  obsidian:  '#332244',
  ice:       '#AAEEFF',
  plasma:    '#FF44FF',
  alloy:     '#889900',
  lens:      '#EEEEFF',
  vortex:    '#8844FF',
  ember:     '#FF8844',
  mist:      '#99AACC',
  clay:      '#AA7744',
  spark:     '#FFFF66',
  gale:      '#66DDAA',
  quartz:    '#FFAACC',
  steel:     '#778899',
  prism:     '#FF66AA',
  conduit:   '#44FF88',
  catalyst:  '#FFAA00',
  essence:   '#FF44AA',
  void_shard:'#220044',
  philosophers_stone: '#FFD700',
  eternium:  '#00FFCC',
  singularity: '#FFFFFF',
  rainbow: '#FF69B4',
  philosophers_dust: '#FFE4B5',
  dark_matter: '#110033',
  cosmic_dust: '#CCAAFF',
  omega_crystal: '#FF00FF',
  genesis_spark: '#FFFFFF',
  bg:        '#1a1a2e',
  grid:      '#222244',
  gridLine:  '#2a2a4a',
  highlight: 'rgba(100,100,255,0.3)',
  error:     'rgba(255,50,50,0.3)',
};

// Resource node colors (for world tiles)
const RESOURCE_COLORS = {
  terra:  { base: '#3a3020', deposit: '#8B6914', glow: '#a07820' },
  aqua:   { base: '#1a2a3a', deposit: '#2288CC', glow: '#33aaee' },
  ignis:  { base: '#3a1a10', deposit: '#DD4411', glow: '#ff6622' },
  aether: { base: '#1a3035', deposit: '#44CCDD', glow: '#66eeff' },
};

// Direction vectors
const DIR = {
  up:    { x: 0, y: -1 },
  down:  { x: 0, y: 1 },
  left:  { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};
const DIR_LIST = ['up', 'right', 'down', 'left'];
const DIR_ANGLES = { up: 0, right: Math.PI/2, down: Math.PI, left: -Math.PI/2 };

// ============================================================
// ITEMS / RESOURCES
// ============================================================
const ITEMS = {
  // Tier 0 - Base elements
  terra:     { name: 'Terra',     tier: 0, color: COLORS.terra,     desc: 'Raw earth element' },
  aqua:      { name: 'Aqua',      tier: 0, color: COLORS.aqua,      desc: 'Raw water element' },
  ignis:     { name: 'Ignis',     tier: 0, color: COLORS.ignis,     desc: 'Raw fire element' },
  aether:    { name: 'Aether',    tier: 0, color: COLORS.aether,    desc: 'Raw air element' },
  // Tier 1 - Basic compounds
  steam:     { name: 'Steam',     tier: 1, color: COLORS.steam,     desc: 'Aqua + Ignis' },
  mud:       { name: 'Mud',       tier: 1, color: COLORS.mud,       desc: 'Terra + Aqua' },
  dust:      { name: 'Dust',      tier: 1, color: COLORS.dust,      desc: 'Terra + Aether' },
  lightning: { name: 'Lightning', tier: 1, color: COLORS.lightning,  desc: 'Ignis + Aether' },
  magma:     { name: 'Magma',     tier: 1, color: COLORS.magma,     desc: 'Terra + Ignis' },
  frost:     { name: 'Frost',     tier: 1, color: COLORS.frost,     desc: 'Aqua + Aether' },
  // Tier 2 - Advanced compounds
  crystal:   { name: 'Crystal',   tier: 2, color: COLORS.crystal,   desc: 'Mud + Ignis' },
  metal:     { name: 'Metal',     tier: 2, color: COLORS.metal,     desc: 'Magma + Aether' },
  glass:     { name: 'Glass',     tier: 2, color: COLORS.glass,     desc: 'Dust + Ignis' },
  storm:     { name: 'Storm',     tier: 2, color: COLORS.storm,     desc: 'Lightning + Aqua' },
  obsidian:  { name: 'Obsidian',  tier: 2, color: COLORS.obsidian,  desc: 'Magma + Aqua' },
  ice:       { name: 'Ice',       tier: 2, color: COLORS.ice,       desc: 'Frost + Frost' },
  plasma:    { name: 'Plasma',    tier: 2, color: COLORS.plasma,    desc: 'Lightning + Ignis' },
  alloy:     { name: 'Alloy',     tier: 2, color: COLORS.alloy,     desc: 'Metal + Ignis' },
  lens:      { name: 'Lens',      tier: 2, color: COLORS.lens,      desc: 'Glass + Aqua' },
  vortex:    { name: 'Vortex',    tier: 2, color: COLORS.vortex,    desc: 'Storm + Aether' },
  ember:     { name: 'Ember',     tier: 2, color: COLORS.ember,     desc: 'Ignis + Dust' },
  mist:      { name: 'Mist',      tier: 2, color: COLORS.mist,      desc: 'Steam + Aether' },
  clay:      { name: 'Clay',      tier: 2, color: COLORS.clay,      desc: 'Mud + Terra' },
  spark:     { name: 'Spark',     tier: 2, color: COLORS.spark,     desc: 'Lightning + Aether' },
  gale:      { name: 'Gale',      tier: 2, color: COLORS.gale,      desc: 'Frost + Aether' },
  // Tier 3 - Complex materials
  quartz:    { name: 'Quartz',    tier: 3, color: COLORS.quartz,    desc: 'Crystal + Glass' },
  steel:     { name: 'Steel',     tier: 3, color: COLORS.steel,     desc: 'Alloy + Crystal' },
  prism:     { name: 'Prism',     tier: 3, color: COLORS.prism,     desc: 'Lens + Crystal' },
  conduit:   { name: 'Conduit',   tier: 3, color: COLORS.conduit,   desc: 'Metal + Lightning' },
  catalyst:  { name: 'Catalyst',  tier: 3, color: COLORS.catalyst,  desc: 'Plasma + Crystal' },
  essence:   { name: 'Essence',   tier: 3, color: COLORS.essence,   desc: 'Storm + Ember' },
  // Tier 4 - Legendary
  void_shard:{ name: 'Void Shard',tier: 4, color: COLORS.void_shard, desc: 'Obsidian + Vortex' },
  philosophers_stone: { name: "Philosopher's Stone", tier: 4, color: COLORS.philosophers_stone, desc: 'Catalyst + Essence' },
  eternium:  { name: 'Eternium',  tier: 4, color: COLORS.eternium,  desc: 'Steel + Prism' },
  // Tier 5 - Mythic
  singularity: { name: 'Singularity', tier: 5, color: COLORS.singularity, desc: 'The ultimate creation' },
  // Secret items (discoverable through experimentation)
  rainbow:       { name: 'Rainbow',       tier: 3, color: '#FF69B4', desc: 'All four elements combined' },
  philosophers_dust: { name: "Philosopher's Dust", tier: 4, color: '#FFE4B5', desc: 'The residue of transmutation' },
  // Tier 6 - Ascension (post-game)
  dark_matter:    { name: 'Dark Matter',    tier: 6, color: '#110033', desc: 'Void Shard + Singularity' },
  cosmic_dust:    { name: 'Cosmic Dust',    tier: 6, color: '#CCAAFF', desc: "Philosopher's Stone + Singularity" },
  omega_crystal:  { name: 'Omega Crystal',  tier: 6, color: '#FF00FF', desc: 'Eternium + Singularity' },
  genesis_spark:  { name: 'Genesis Spark',  tier: 7, color: '#FFFFFF', desc: 'The spark of creation itself' },
};

// ============================================================
// RECIPES
// ============================================================
const RECIPES = [
  // Tier 1
  { id: 'steam',     inputs: ['aqua', 'ignis'],        output: 'steam',     machine: 'furnace', tier: 1 },
  { id: 'mud',       inputs: ['terra', 'aqua'],         output: 'mud',       machine: 'furnace', tier: 1 },
  { id: 'dust',      inputs: ['terra', 'aether'],       output: 'dust',      machine: 'furnace', tier: 1 },
  { id: 'lightning', inputs: ['ignis', 'aether'],       output: 'lightning', machine: 'furnace', tier: 1 },
  { id: 'magma',     inputs: ['terra', 'ignis'],        output: 'magma',     machine: 'furnace', tier: 1 },
  { id: 'frost',     inputs: ['aqua', 'aether'],        output: 'frost',     machine: 'furnace', tier: 1 },
  // Tier 2
  { id: 'crystal',   inputs: ['mud', 'ignis'],          output: 'crystal',   machine: 'refinery', tier: 2, research: 'advanced_compounds' },
  { id: 'metal',     inputs: ['magma', 'aether'],       output: 'metal',     machine: 'refinery', tier: 2, research: 'advanced_compounds' },
  { id: 'glass',     inputs: ['dust', 'ignis'],         output: 'glass',     machine: 'refinery', tier: 2, research: 'advanced_compounds' },
  { id: 'storm',     inputs: ['lightning', 'aqua'],     output: 'storm',     machine: 'refinery', tier: 2, research: 'advanced_compounds' },
  { id: 'obsidian',  inputs: ['magma', 'aqua'],         output: 'obsidian',  machine: 'refinery', tier: 2, research: 'advanced_compounds' },
  { id: 'ice',       inputs: ['frost', 'frost'],        output: 'ice',       machine: 'refinery', tier: 2, research: 'cryogenics' },
  { id: 'plasma',    inputs: ['lightning', 'ignis'],     output: 'plasma',    machine: 'refinery', tier: 2, research: 'plasma_dynamics' },
  { id: 'alloy',     inputs: ['metal', 'ignis'],        output: 'alloy',     machine: 'refinery', tier: 2, research: 'metallurgy' },
  { id: 'lens',      inputs: ['glass', 'aqua'],         output: 'lens',      machine: 'refinery', tier: 2, research: 'optics' },
  { id: 'vortex',    inputs: ['storm', 'aether'],       output: 'vortex',    machine: 'refinery', tier: 2, research: 'aerodynamics' },
  { id: 'ember',     inputs: ['ignis', 'dust'],         output: 'ember',     machine: 'refinery', tier: 2, research: 'pyrotechnics' },
  { id: 'mist',      inputs: ['steam', 'aether'],       output: 'mist',      machine: 'refinery', tier: 2, research: 'vapor_science' },
  { id: 'clay',      inputs: ['mud', 'terra'],          output: 'clay',      machine: 'refinery', tier: 2, research: 'geology' },
  { id: 'spark',     inputs: ['lightning', 'aether'],   output: 'spark',     machine: 'refinery', tier: 2, research: 'electrodynamics' },
  { id: 'gale',      inputs: ['frost', 'aether'],       output: 'gale',      machine: 'refinery', tier: 2, research: 'aerodynamics' },
  // Tier 3
  { id: 'quartz',    inputs: ['crystal', 'glass'],      output: 'quartz',    machine: 'synthesizer', tier: 3, research: 'crystallography' },
  { id: 'steel',     inputs: ['alloy', 'crystal'],      output: 'steel',     machine: 'synthesizer', tier: 3, research: 'advanced_metallurgy' },
  { id: 'prism',     inputs: ['lens', 'crystal'],       output: 'prism',     machine: 'synthesizer', tier: 3, research: 'advanced_optics' },
  { id: 'conduit',   inputs: ['metal', 'lightning'],    output: 'conduit',   machine: 'synthesizer', tier: 3, research: 'conductance' },
  { id: 'catalyst',  inputs: ['plasma', 'crystal'],     output: 'catalyst',  machine: 'synthesizer', tier: 3, research: 'catalysis' },
  { id: 'essence',   inputs: ['storm', 'ember'],        output: 'essence',   machine: 'synthesizer', tier: 3, research: 'elemental_mastery' },
  // Tier 4
  { id: 'void_shard', inputs: ['obsidian', 'vortex'],   output: 'void_shard', machine: 'synthesizer', tier: 4, research: 'void_studies' },
  { id: 'philosophers_stone', inputs: ['catalyst', 'essence'], output: 'philosophers_stone', machine: 'synthesizer', tier: 4, research: 'transmutation' },
  { id: 'eternium',  inputs: ['steel', 'prism'],        output: 'eternium',  machine: 'synthesizer', tier: 4, research: 'eternal_materials' },
  // Tier 5
  { id: 'singularity', inputs: ['void_shard', 'philosophers_stone', 'eternium'], output: 'singularity', machine: 'synthesizer', tier: 5, research: 'singularity_theory' },
  // Secret recipes (no research required - discoverable by experimentation!)
  { id: 'rainbow', inputs: ['steam', 'magma', 'frost', 'lightning'], output: 'rainbow', machine: 'synthesizer', tier: 3, research: 'synthesis' },
  { id: 'philosophers_dust', inputs: ['rainbow', 'crystal'], output: 'philosophers_dust', machine: 'synthesizer', tier: 4, research: 'synthesis' },
  // Tier 6 - Post-Ascension
  { id: 'dark_matter', inputs: ['void_shard', 'singularity'], output: 'dark_matter', machine: 'synthesizer', tier: 6, research: 'dark_science' },
  { id: 'cosmic_dust', inputs: ['philosophers_stone', 'singularity'], output: 'cosmic_dust', machine: 'synthesizer', tier: 6, research: 'cosmic_alchemy' },
  { id: 'omega_crystal', inputs: ['eternium', 'singularity'], output: 'omega_crystal', machine: 'synthesizer', tier: 6, research: 'omega_synthesis' },
  // Tier 7 - Ultimate
  { id: 'genesis_spark', inputs: ['dark_matter', 'cosmic_dust', 'omega_crystal'], output: 'genesis_spark', machine: 'synthesizer', tier: 7, research: 'genesis' },
];

// ============================================================
// BUILDINGS
// ============================================================
const BUILDINGS = {
  extractor: {
    name: 'Extractor',
    desc: 'Extracts raw elements from resource deposits',
    size: 1,
    cost: {},
    color: '#556677',
    icon: 'E',
    category: 'production',
    key: '1',
    outputSlots: 1,
    inputSlots: 0,
  },
  conveyor: {
    name: 'Conveyor Belt',
    desc: 'Transports items in a direction',
    size: 1,
    cost: {},
    color: '#444455',
    icon: '>',
    category: 'logistics',
    key: '2',
    outputSlots: 1,
    inputSlots: 1,
  },
  splitter: {
    name: 'Splitter',
    desc: 'Splits items between two outputs alternately',
    size: 1,
    cost: { metal: 2 },
    color: '#445566',
    icon: 'Y',
    category: 'logistics',
    key: '3',
    research: 'logistics',
  },
  merger: {
    name: 'Merger',
    desc: 'Merges items from two inputs',
    size: 1,
    cost: { metal: 2 },
    color: '#445566',
    icon: 'M',
    category: 'logistics',
    key: '4',
    research: 'logistics',
  },
  underground_belt: {
    name: 'Underground Belt',
    desc: 'Tunnels items underground (max 5 tiles)',
    size: 1,
    cost: { metal: 5 },
    color: '#335555',
    icon: 'U',
    category: 'logistics',
    key: '5',
    research: 'underground_transport',
  },
  furnace: {
    name: 'Furnace',
    desc: 'Combines two elements into tier 1 compounds',
    size: 2,
    cost: {},
    color: '#774422',
    icon: 'F',
    category: 'production',
    key: '6',
    inputSlots: 2,
    outputSlots: 1,
  },
  refinery: {
    name: 'Refinery',
    desc: 'Creates tier 2 advanced compounds',
    size: 2,
    cost: { crystal: 5, metal: 5 },
    color: '#446644',
    icon: 'R',
    category: 'production',
    key: '7',
    research: 'advanced_compounds',
    inputSlots: 2,
    outputSlots: 1,
  },
  synthesizer: {
    name: 'Synthesizer',
    desc: 'Creates tier 3+ complex materials',
    size: 3,
    cost: { steel: 10, conduit: 5 },
    color: '#664466',
    icon: 'S',
    category: 'production',
    key: '8',
    research: 'synthesis',
    inputSlots: 3,
    outputSlots: 1,
  },
  storage: {
    name: 'Storage',
    desc: 'Stores up to 100 items',
    size: 1,
    cost: { metal: 3 },
    color: '#555555',
    icon: 'B',
    category: 'logistics',
    key: '9',
    research: 'storage_tech',
    capacity: 100,
  },
  research_lab: {
    name: 'Research Lab',
    desc: 'Consumes items to generate research points',
    size: 2,
    cost: { crystal: 10, metal: 10 },
    color: '#336688',
    icon: 'L',
    category: 'production',
    key: '0',
    research: 'research_automation',
    inputSlots: 2,
    outputSlots: 0,
  },
  trash: {
    name: 'Void Bin',
    desc: 'Destroys items fed into it',
    size: 1,
    cost: {},
    color: '#333333',
    icon: 'X',
    category: 'logistics',
    key: 'x',
  },
  infinite_well: {
    name: 'Infinite Well',
    desc: 'Generates an element infinitely (place on resource deposit)',
    size: 1,
    cost: { eternium: 5, catalyst: 5 },
    color: '#226688',
    icon: 'W',
    category: 'production',
    key: 'w',
    research: 'infinite_extraction',
    outputSlots: 1,
    inputSlots: 0,
  },
  inserter: {
    name: 'Inserter',
    desc: 'Grabs items from behind and places them in front',
    size: 1,
    cost: { metal: 3 },
    color: '#668844',
    icon: 'I',
    category: 'logistics',
    key: 'i',
    research: 'logistics',
  },
  filter_splitter: {
    name: 'Filter Splitter',
    desc: 'Sends matching items forward, others to the side',
    size: 1,
    cost: { conduit: 3, crystal: 3 },
    color: '#556688',
    icon: 'V',
    category: 'logistics',
    key: 'v',
    research: 'smart_logistics',
  },
};

// ============================================================
// RESEARCH TREE
// ============================================================
const RESEARCH_TREE = {
  // Tier 1 research
  logistics: {
    name: 'Logistics',
    desc: 'Unlocks splitters and mergers',
    cost: { steam: 20, mud: 20 },
    tier: 1,
    requires: [],
  },
  storage_tech: {
    name: 'Storage Technology',
    desc: 'Unlocks storage containers',
    cost: { dust: 20, mud: 10 },
    tier: 1,
    requires: [],
  },
  advanced_compounds: {
    name: 'Advanced Compounds',
    desc: 'Unlocks refineries and tier 2 recipes',
    cost: { steam: 30, magma: 30, frost: 30 },
    tier: 1,
    requires: [],
  },
  faster_extractors: {
    name: 'Faster Extraction',
    desc: 'Extractors work 50% faster',
    cost: { dust: 40, lightning: 20 },
    tier: 1,
    requires: [],
    effect: 'extractor_speed',
  },
  faster_belts: {
    name: 'Faster Belts',
    desc: 'Conveyor belts move 50% faster',
    cost: { lightning: 30, steam: 30 },
    tier: 1,
    requires: [],
    effect: 'belt_speed',
  },
  // Tier 2 research
  underground_transport: {
    name: 'Underground Transport',
    desc: 'Unlocks underground belts',
    cost: { crystal: 20, metal: 20 },
    tier: 2,
    requires: ['logistics', 'advanced_compounds'],
  },
  cryogenics: {
    name: 'Cryogenics',
    desc: 'Unlocks ice production',
    cost: { frost: 40, crystal: 10 },
    tier: 2,
    requires: ['advanced_compounds'],
  },
  plasma_dynamics: {
    name: 'Plasma Dynamics',
    desc: 'Unlocks plasma production',
    cost: { lightning: 40, crystal: 10 },
    tier: 2,
    requires: ['advanced_compounds'],
  },
  metallurgy: {
    name: 'Metallurgy',
    desc: 'Unlocks alloy production',
    cost: { metal: 40, magma: 20 },
    tier: 2,
    requires: ['advanced_compounds'],
  },
  optics: {
    name: 'Optics',
    desc: 'Unlocks lens production',
    cost: { glass: 30, crystal: 20 },
    tier: 2,
    requires: ['advanced_compounds'],
  },
  aerodynamics: {
    name: 'Aerodynamics',
    desc: 'Unlocks vortex and gale production',
    cost: { storm: 30, frost: 20 },
    tier: 2,
    requires: ['advanced_compounds'],
  },
  pyrotechnics: {
    name: 'Pyrotechnics',
    desc: 'Unlocks ember production',
    cost: { magma: 30, dust: 30 },
    tier: 2,
    requires: ['advanced_compounds'],
  },
  vapor_science: {
    name: 'Vapor Science',
    desc: 'Unlocks mist production',
    cost: { steam: 50, frost: 20 },
    tier: 2,
    requires: ['advanced_compounds'],
  },
  geology: {
    name: 'Geology',
    desc: 'Unlocks clay production',
    cost: { mud: 50, crystal: 10 },
    tier: 2,
    requires: ['advanced_compounds'],
  },
  electrodynamics: {
    name: 'Electrodynamics',
    desc: 'Unlocks spark production',
    cost: { lightning: 50, metal: 20 },
    tier: 2,
    requires: ['advanced_compounds'],
  },
  research_automation: {
    name: 'Research Automation',
    desc: 'Unlocks research labs that auto-generate research points',
    cost: { crystal: 30, metal: 30 },
    tier: 2,
    requires: ['advanced_compounds'],
  },
  faster_machines: {
    name: 'Faster Processing',
    desc: 'All machines process 40% faster',
    cost: { alloy: 20, lightning: 30 },
    tier: 2,
    requires: ['advanced_compounds', 'faster_extractors'],
    effect: 'machine_speed',
  },
  // Tier 3 research
  synthesis: {
    name: 'Synthesis',
    desc: 'Unlocks synthesizers for tier 3+ materials',
    cost: { crystal: 50, metal: 50, plasma: 20 },
    tier: 3,
    requires: ['metallurgy', 'plasma_dynamics'],
  },
  crystallography: {
    name: 'Crystallography',
    desc: 'Unlocks quartz synthesis',
    cost: { crystal: 60, glass: 30 },
    tier: 3,
    requires: ['synthesis', 'optics'],
  },
  advanced_metallurgy: {
    name: 'Advanced Metallurgy',
    desc: 'Unlocks steel synthesis',
    cost: { alloy: 40, crystal: 30 },
    tier: 3,
    requires: ['synthesis', 'metallurgy'],
  },
  advanced_optics: {
    name: 'Advanced Optics',
    desc: 'Unlocks prism synthesis',
    cost: { lens: 30, crystal: 30 },
    tier: 3,
    requires: ['synthesis', 'optics'],
  },
  conductance: {
    name: 'Conductance',
    desc: 'Unlocks conduit synthesis',
    cost: { metal: 50, lightning: 40 },
    tier: 3,
    requires: ['synthesis', 'electrodynamics'],
  },
  catalysis: {
    name: 'Catalysis',
    desc: 'Unlocks catalyst synthesis',
    cost: { plasma: 40, crystal: 40 },
    tier: 3,
    requires: ['synthesis', 'plasma_dynamics'],
  },
  elemental_mastery: {
    name: 'Elemental Mastery',
    desc: 'Unlocks essence synthesis',
    cost: { storm: 40, ember: 40 },
    tier: 3,
    requires: ['synthesis', 'pyrotechnics', 'aerodynamics'],
  },
  belt_stacking: {
    name: 'Belt Stacking',
    desc: 'Conveyors carry 2 items at once',
    cost: { steel: 20, conduit: 10 },
    tier: 3,
    requires: ['synthesis', 'faster_belts'],
    effect: 'belt_stacking',
  },
  // Tier 4 research
  void_studies: {
    name: 'Void Studies',
    desc: 'Unlocks void shard synthesis',
    cost: { obsidian: 50, vortex: 50 },
    tier: 4,
    requires: ['crystallography', 'elemental_mastery'],
  },
  transmutation: {
    name: 'Transmutation',
    desc: "Unlocks philosopher's stone synthesis",
    cost: { catalyst: 30, essence: 30 },
    tier: 4,
    requires: ['catalysis', 'elemental_mastery'],
  },
  eternal_materials: {
    name: 'Eternal Materials',
    desc: 'Unlocks eternium synthesis',
    cost: { steel: 50, prism: 30 },
    tier: 4,
    requires: ['advanced_metallurgy', 'advanced_optics'],
  },
  // Tier 5 research
  singularity_theory: {
    name: 'Singularity Theory',
    desc: 'Unlocks the creation of Singularity - the ultimate material',
    cost: { void_shard: 20, philosophers_stone: 20, eternium: 20 },
    tier: 5,
    requires: ['void_studies', 'transmutation', 'eternal_materials'],
  },
  dark_science: {
    name: 'Dark Science',
    desc: 'Unlocks Dark Matter synthesis (requires Ascension 1+)',
    cost: { void_shard: 30, singularity: 5 },
    tier: 6,
    requires: ['singularity_theory'],
  },
  cosmic_alchemy: {
    name: 'Cosmic Alchemy',
    desc: 'Unlocks Cosmic Dust synthesis (requires Ascension 1+)',
    cost: { philosophers_stone: 30, singularity: 5 },
    tier: 6,
    requires: ['singularity_theory'],
  },
  omega_synthesis: {
    name: 'Omega Synthesis',
    desc: 'Unlocks Omega Crystal synthesis (requires Ascension 2+)',
    cost: { eternium: 30, singularity: 5 },
    tier: 6,
    requires: ['singularity_theory'],
  },
  genesis: {
    name: 'Genesis',
    desc: 'Unlocks Genesis Spark - the spark of creation (requires Ascension 3+)',
    cost: { dark_matter: 10, cosmic_dust: 10, omega_crystal: 10 },
    tier: 7,
    requires: ['dark_science', 'cosmic_alchemy', 'omega_synthesis'],
  },
  infinite_extraction: {
    name: 'Infinite Extraction',
    desc: 'Unlocks Infinite Wells - generate elements without depleting deposits',
    cost: { eternium: 10, catalyst: 10, void_shard: 5 },
    tier: 5,
    requires: ['eternal_materials', 'catalysis'],
  },
  smart_logistics: {
    name: 'Smart Logistics',
    desc: 'Unlocks Filter Splitters for precise item routing',
    cost: { conduit: 20, prism: 10 },
    tier: 3,
    requires: ['conductance', 'logistics'],
  },
};

// ============================================================
// ACHIEVEMENTS
// ============================================================
const ACHIEVEMENT_DEFS = [
  { id: 'first_extract', name: 'First Steps', desc: 'Extract your first element', check: g => g.stats.itemsExtracted >= 1 },
  { id: 'first_craft', name: 'Alchemist Apprentice', desc: 'Craft your first compound', check: g => g.stats.itemsCrafted >= 1 },
  { id: 'belt_master', name: 'Belt Master', desc: 'Place 100 conveyor belts', check: g => g.stats.beltsPlaced >= 100 },
  { id: 'researcher', name: 'Scholar', desc: 'Complete 5 research projects', check: g => g.stats.researchCompleted >= 5 },
  { id: 'tier2', name: 'Advanced Alchemist', desc: 'Produce a tier 2 compound', check: g => g.stats.highestTier >= 2 },
  { id: 'tier3', name: 'Master Alchemist', desc: 'Produce a tier 3 compound', check: g => g.stats.highestTier >= 3 },
  { id: 'tier4', name: 'Legendary Forger', desc: 'Produce a tier 4 compound', check: g => g.stats.highestTier >= 4 },
  { id: 'singularity', name: 'The Singularity', desc: 'Create a Singularity', check: g => (g.inventory.singularity || 0) > 0 },
  { id: 'factory_100', name: 'Industrialist', desc: 'Place 100 buildings', check: g => g.stats.buildingsPlaced >= 100 },
  { id: 'factory_500', name: 'Mega Factory', desc: 'Place 500 buildings', check: g => g.stats.buildingsPlaced >= 500 },
  { id: 'items_1000', name: 'Mass Production', desc: 'Produce 1000 items total', check: g => g.stats.itemsExtracted + g.stats.itemsCrafted >= 1000 },
  { id: 'items_10000', name: 'Industrial Revolution', desc: 'Produce 10000 items total', check: g => g.stats.itemsExtracted + g.stats.itemsCrafted >= 10000 },
  { id: 'speed_demon', name: 'Speed Demon', desc: 'Research all speed upgrades', check: g => g.completedResearch.has('faster_extractors') && g.completedResearch.has('faster_belts') && g.completedResearch.has('faster_machines') },
  { id: 'all_research', name: 'Omniscient', desc: 'Complete all research', check: g => g.completedResearch.size >= Object.keys(RESEARCH_TREE).length },
  { id: 'hoarder', name: 'Hoarder', desc: 'Have 500 items in inventory', check: g => Object.values(g.inventory).reduce((a,b) => a+b, 0) >= 500 },
  { id: 'secret_rainbow', name: 'Prismatic', desc: 'Discover the Rainbow (secret recipe)', check: g => g.everProduced?.has('rainbow') },
  { id: 'secret_dust', name: 'Philosopher', desc: "Discover Philosopher's Dust", check: g => g.everProduced?.has('philosophers_dust') },
  { id: 'combo_master', name: 'Combo Master', desc: 'Reach a 50x crafting combo', check: g => (g.comboBestStreak || 0) >= 50 },
  { id: 'daily_done', name: 'Daily Player', desc: 'Complete a Daily Challenge', check: g => g.challengeRecords && Object.keys(g.challengeRecords).some(k => k.startsWith('daily_')) },
];

// ============================================================
// SEEDED RANDOM
// ============================================================
class SeededRandom {
  constructor(seed) {
    this.seed = seed;
  }
  next() {
    this.seed = (this.seed * 16807 + 0) % 2147483647;
    return (this.seed - 1) / 2147483646;
  }
  int(min, max) {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }
}

// ============================================================
// WORLD GENERATION
// ============================================================
class World {
  constructor(width, height, seed) {
    this.width = width;
    this.height = height;
    this.seed = seed || Math.floor(Math.random() * 999999);
    this.tiles = new Array(width * height).fill(null);
    this.buildings = new Map(); // key: "x,y" -> building entity
    this.generate();
  }

  generate() {
    const rng = new SeededRandom(this.seed);

    // Place resource patches
    const resourceTypes = ['terra', 'aqua', 'ignis', 'aether'];
    const numPatches = 80;

    for (let i = 0; i < numPatches; i++) {
      const type = resourceTypes[i % 4];
      const cx = rng.int(10, this.width - 10);
      const cy = rng.int(10, this.height - 10);
      const size = rng.int(3, 7);
      const richness = rng.int(500, 5000);

      for (let dx = -size; dx <= size; dx++) {
        for (let dy = -size; dy <= size; dy++) {
          const dist = Math.sqrt(dx*dx + dy*dy);
          if (dist <= size && rng.next() > dist / (size + 1)) {
            const x = cx + dx;
            const y = cy + dy;
            if (x >= 0 && x < this.width && y >= 0 && y < this.height) {
              this.tiles[y * this.width + x] = {
                resource: type,
                amount: Math.floor(richness * (1 - dist / (size + 1))),
              };
            }
          }
        }
      }
    }

    // Ensure starting area has all 4 elements nearby
    const startPatches = [
      { type: 'terra',  cx: 98, cy: 95 },
      { type: 'aqua',   cx: 102, cy: 95 },
      { type: 'ignis',  cx: 98, cy: 105 },
      { type: 'aether', cx: 102, cy: 105 },
    ];

    for (const patch of startPatches) {
      for (let dx = -3; dx <= 3; dx++) {
        for (let dy = -3; dy <= 3; dy++) {
          const dist = Math.sqrt(dx*dx + dy*dy);
          if (dist <= 3) {
            const x = patch.cx + dx;
            const y = patch.cy + dy;
            this.tiles[y * this.width + x] = {
              resource: patch.type,
              amount: Math.floor(3000 * (1 - dist / 4)),
            };
          }
        }
      }
    }
  }

  getTile(x, y) {
    if (x < 0 || x >= this.width || y < 0 || y >= this.height) return null;
    return this.tiles[y * this.width + x];
  }

  getBuilding(x, y) {
    return this.buildings.get(`${x},${y}`) || null;
  }

  setBuilding(x, y, building) {
    this.buildings.set(`${x},${y}`, building);
    // For multi-tile buildings, set references
    if (building && building.size > 1) {
      for (let dx = 0; dx < building.size; dx++) {
        for (let dy = 0; dy < building.size; dy++) {
          if (dx === 0 && dy === 0) continue;
          this.buildings.set(`${x+dx},${y+dy}`, { ref: `${x},${y}`, type: building.type });
        }
      }
    }
  }

  removeBuilding(x, y) {
    const b = this.buildings.get(`${x},${y}`);
    if (!b) return null;

    // If this is a reference cell, find the main building
    if (b.ref) {
      return this.removeBuilding(...b.ref.split(',').map(Number));
    }

    // Remove main building and all its cells
    const size = b.size || 1;
    for (let dx = 0; dx < size; dx++) {
      for (let dy = 0; dy < size; dy++) {
        this.buildings.delete(`${b.x+dx},${b.y+dy}`);
      }
    }
    return b;
  }

  canPlace(x, y, size) {
    for (let dx = 0; dx < size; dx++) {
      for (let dy = 0; dy < size; dy++) {
        if (this.getBuilding(x + dx, y + dy)) return false;
      }
    }
    return true;
  }
}

// ============================================================
// CAMERA
// ============================================================
class Camera {
  constructor(canvas) {
    this.canvas = canvas;
    this.x = WORLD_WIDTH / 2 * TILE_SIZE;
    this.y = WORLD_HEIGHT / 2 * TILE_SIZE;
    this.zoom = 1.0;
    this.targetZoom = 1.0;
    this.minZoom = 0.15;
    this.maxZoom = 3.0;
  }

  update() {
    this.zoom += (this.targetZoom - this.zoom) * 0.15;
  }

  screenToWorld(sx, sy) {
    return {
      x: (sx - this.canvas.width / 2) / this.zoom + this.x,
      y: (sy - this.canvas.height / 2) / this.zoom + this.y,
    };
  }

  worldToScreen(wx, wy) {
    return {
      x: (wx - this.x) * this.zoom + this.canvas.width / 2,
      y: (wy - this.y) * this.zoom + this.canvas.height / 2,
    };
  }

  tileAt(sx, sy) {
    const w = this.screenToWorld(sx, sy);
    return {
      x: Math.floor(w.x / TILE_SIZE),
      y: Math.floor(w.y / TILE_SIZE),
    };
  }

  getVisibleBounds() {
    const tl = this.screenToWorld(0, 0);
    const br = this.screenToWorld(this.canvas.width, this.canvas.height);
    return {
      left: Math.floor(tl.x / TILE_SIZE) - 1,
      top: Math.floor(tl.y / TILE_SIZE) - 1,
      right: Math.ceil(br.x / TILE_SIZE) + 1,
      bottom: Math.ceil(br.y / TILE_SIZE) + 1,
    };
  }

  applyTransform(ctx) {
    ctx.setTransform(
      this.zoom, 0, 0, this.zoom,
      this.canvas.width / 2 - this.x * this.zoom,
      this.canvas.height / 2 - this.y * this.zoom
    );
  }
}

// ============================================================
// PARTICLE SYSTEM
// ============================================================
class Particle {
  constructor(x, y, color, life, vx, vy, size) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.life = life;
    this.maxLife = life;
    this.vx = vx || 0;
    this.vy = vy || 0;
    this.size = size || 3;
  }
}

class ParticleSystem {
  constructor() {
    this.particles = [];
  }

  emit(x, y, color, count = 5) {
    // Cap total particles for performance
    if (this.particles.length > 500) {
      this.particles.splice(0, this.particles.length - 300);
    }
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 40 + 10;
      this.particles.push(new Particle(
        x, y, color,
        0.5 + Math.random() * 0.5,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed,
        2 + Math.random() * 3
      ));
    }
  }

  update(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.95;
      p.vy *= 0.95;
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  draw(ctx) {
    for (const p of this.particles) {
      const alpha = p.life / p.maxLife;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x - p.size/2, p.y - p.size/2, p.size, p.size);
    }
    ctx.globalAlpha = 1;
  }
}

// ============================================================
// FLOATING TEXT SYSTEM
// ============================================================
class FloatingTextSystem {
  constructor() {
    this.texts = [];
  }

  add(x, y, text, color = '#fff', size = 12) {
    this.texts.push({
      x, y, text, color, size,
      life: 1.2,
      maxLife: 1.2,
      vy: -30,
    });
    // Cap to prevent memory issues
    if (this.texts.length > 50) this.texts.shift();
  }

  update(dt) {
    for (let i = this.texts.length - 1; i >= 0; i--) {
      const t = this.texts[i];
      t.y += t.vy * dt;
      t.vy *= 0.97;
      t.life -= dt;
      if (t.life <= 0) this.texts.splice(i, 1);
    }
  }

  draw(ctx) {
    for (const t of this.texts) {
      const alpha = Math.min(1, t.life / (t.maxLife * 0.3));
      ctx.globalAlpha = alpha;
      ctx.font = `bold ${t.size}px "Segoe UI", sans-serif`;
      ctx.fillStyle = t.color;
      ctx.textAlign = 'center';
      ctx.fillText(t.text, t.x, t.y);
    }
    ctx.globalAlpha = 1;
    ctx.textAlign = 'left';
  }
}

// ============================================================
// WORLD EVENTS SYSTEM
// ============================================================
const WORLD_EVENTS = [
  {
    id: 'production_surge',
    name: 'Production Surge',
    desc: 'All machines work 50% faster!',
    duration: 60,
    color: '#4f4',
    effect: { machineSpeed: 0.67 },
  },
  {
    id: 'extraction_boom',
    name: 'Extraction Boom',
    desc: 'Extractors produce 2x faster!',
    duration: 60,
    color: '#fa0',
    effect: { extractorSpeed: 0.5 },
  },
  {
    id: 'belt_rush',
    name: 'Belt Rush',
    desc: 'Conveyors move 3x faster!',
    duration: 45,
    color: '#4af',
    effect: { beltSpeed: 3 },
  },
  {
    id: 'golden_age',
    name: 'Golden Age',
    desc: 'All production doubled! Research costs halved!',
    duration: 90,
    color: '#fd0',
    effect: { machineSpeed: 0.5, extractorSpeed: 0.5 },
  },
  {
    id: 'element_storm',
    name: 'Elemental Storm',
    desc: 'Free resources rain from the sky!',
    duration: 30,
    color: '#f4f',
    effect: { freeResources: true },
  },
];

// ============================================================
// NOTIFICATION SYSTEM
// ============================================================
class NotificationSystem {
  constructor() {
    this.notifications = [];
  }

  add(text, color = '#aac') {
    this.notifications.push({ text, color, time: 4.0 });
    if (this.notifications.length > 6) this.notifications.shift();
    // Keep history
    if (!this.history) this.history = [];
    this.history.push({ text, color, timestamp: Date.now() });
    if (this.history.length > 50) this.history.shift();
  }

  update(dt) {
    for (let i = this.notifications.length - 1; i >= 0; i--) {
      this.notifications[i].time -= dt;
      if (this.notifications[i].time <= 0) {
        this.notifications.splice(i, 1);
      }
    }
  }

  draw(ctx, canvasW, canvasH) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    let y = canvasH - 145;
    for (let i = this.notifications.length - 1; i >= 0; i--) {
      const n = this.notifications[i];
      const alpha = Math.min(1, n.time);
      ctx.globalAlpha = alpha;
      ctx.font = '13px "Segoe UI", sans-serif';
      ctx.fillStyle = n.color;
      ctx.textAlign = 'center';
      ctx.fillText(n.text, canvasW / 2, y);
      y -= 22;
    }
    ctx.globalAlpha = 1;
    ctx.textAlign = 'left';
  }
}

// ============================================================
// AUDIO SYSTEM
// ============================================================
class AudioSystem {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.volume = 0.3;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch(e) {}
  }

  startAmbient() {
    if (!this.ctx || this.ambientPlaying) return;
    this.ambientPlaying = true;

    const playChord = () => {
      if (!this.enabled || !this.ambientPlaying) return;

      const chords = [
        [261.6, 329.6, 392.0],  // C major
        [293.7, 370.0, 440.0],  // D minor
        [329.6, 415.3, 493.9],  // E minor
        [349.2, 440.0, 523.3],  // F major
        [392.0, 493.9, 587.3],  // G major
        [220.0, 277.2, 329.6],  // A minor
      ];
      const chord = chords[Math.floor(Math.random() * chords.length)];

      for (const freq of chord) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        osc.type = 'sine';
        osc.frequency.value = freq / 2; // One octave lower for ambience
        filter.type = 'lowpass';
        filter.frequency.value = 800;

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);

        const now = this.ctx.currentTime;
        const vol = this.volume * 0.04;
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(vol, now + 1.5);
        gain.gain.setValueAtTime(vol, now + 3);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 5);

        osc.start(now);
        osc.stop(now + 5.5);
      }

      // Schedule next chord
      this.ambientTimer = setTimeout(playChord, 4000 + Math.random() * 3000);
    };

    playChord();
  }

  stopAmbient() {
    this.ambientPlaying = false;
    if (this.ambientTimer) clearTimeout(this.ambientTimer);
  }

  play(type) {
    if (!this.ctx || !this.enabled) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);

      switch(type) {
        case 'place':
          osc.frequency.value = 440;
          osc.type = 'sine';
          gain.gain.setValueAtTime(this.volume * 0.2, this.ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.1);
          osc.start(this.ctx.currentTime);
          osc.stop(this.ctx.currentTime + 0.1);
          break;
        case 'remove':
          osc.frequency.value = 330;
          osc.type = 'sine';
          gain.gain.setValueAtTime(this.volume * 0.15, this.ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);
          osc.start(this.ctx.currentTime);
          osc.stop(this.ctx.currentTime + 0.15);
          break;
        case 'craft':
        case 'craft_t1': case 'craft_t2': case 'craft_t3': case 'craft_t4': case 'craft_t5':
          // Higher tier = higher pitch + richer sound
          const tierNum = type === 'craft' ? 1 : parseInt(type.slice(-1));
          const baseFreq = 440 + tierNum * 110;
          osc.frequency.value = baseFreq;
          osc.type = tierNum >= 3 ? 'sine' : 'triangle';
          const craftVol = this.volume * (0.12 + tierNum * 0.03);
          gain.gain.setValueAtTime(craftVol, this.ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15 + tierNum * 0.05);
          osc.start(this.ctx.currentTime);
          osc.stop(this.ctx.currentTime + 0.2 + tierNum * 0.05);
          // Add harmonic for high-tier items
          if (tierNum >= 3) {
            const osc2 = this.ctx.createOscillator();
            const gain2 = this.ctx.createGain();
            osc2.connect(gain2); gain2.connect(this.ctx.destination);
            osc2.frequency.value = baseFreq * 1.5;
            osc2.type = 'sine';
            gain2.gain.setValueAtTime(craftVol * 0.5, this.ctx.currentTime + 0.05);
            gain2.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.25);
            osc2.start(this.ctx.currentTime + 0.05);
            osc2.stop(this.ctx.currentTime + 0.3);
          }
          break;
        case 'research':
          osc.frequency.value = 523;
          osc.type = 'sine';
          gain.gain.setValueAtTime(this.volume * 0.2, this.ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.4);
          osc.start(this.ctx.currentTime);
          osc.stop(this.ctx.currentTime + 0.4);
          // Second note
          const osc2 = this.ctx.createOscillator();
          const gain2 = this.ctx.createGain();
          osc2.connect(gain2);
          gain2.connect(this.ctx.destination);
          osc2.frequency.value = 784;
          osc2.type = 'sine';
          gain2.gain.setValueAtTime(0, this.ctx.currentTime + 0.1);
          gain2.gain.linearRampToValueAtTime(this.volume * 0.2, this.ctx.currentTime + 0.15);
          gain2.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.5);
          osc2.start(this.ctx.currentTime + 0.1);
          osc2.stop(this.ctx.currentTime + 0.5);
          break;
        case 'achievement':
          for (let i = 0; i < 3; i++) {
            const o = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            o.connect(g);
            g.connect(this.ctx.destination);
            o.frequency.value = [523, 659, 784][i];
            o.type = 'sine';
            const t = this.ctx.currentTime + i * 0.12;
            g.gain.setValueAtTime(this.volume * 0.2, t);
            g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
            o.start(t);
            o.stop(t + 0.3);
          }
          break;
        case 'milestone':
          // Rising arpeggio
          for (let i = 0; i < 4; i++) {
            const o = this.ctx.createOscillator();
            const g2 = this.ctx.createGain();
            o.connect(g2); g2.connect(this.ctx.destination);
            o.frequency.value = [440, 554, 659, 880][i];
            o.type = 'sine';
            const t2 = this.ctx.currentTime + i * 0.1;
            g2.gain.setValueAtTime(this.volume * 0.15, t2);
            g2.gain.exponentialRampToValueAtTime(0.001, t2 + 0.25);
            o.start(t2); o.stop(t2 + 0.25);
          }
          break;
        case 'contract':
          // Cheerful double-ping
          for (let i = 0; i < 2; i++) {
            const o = this.ctx.createOscillator();
            const g2 = this.ctx.createGain();
            o.connect(g2); g2.connect(this.ctx.destination);
            o.frequency.value = i === 0 ? 698 : 880;
            o.type = 'triangle';
            const t2 = this.ctx.currentTime + i * 0.15;
            g2.gain.setValueAtTime(this.volume * 0.18, t2);
            g2.gain.exponentialRampToValueAtTime(0.001, t2 + 0.2);
            o.start(t2); o.stop(t2 + 0.2);
          }
          break;
        case 'error':
          osc.frequency.value = 200;
          osc.type = 'sawtooth';
          gain.gain.setValueAtTime(this.volume * 0.1, this.ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);
          osc.start(this.ctx.currentTime);
          osc.stop(this.ctx.currentTime + 0.15);
          break;
      }
    } catch(e) {}
  }
}

// ============================================================
// MAIN GAME CLASS
// ============================================================
class Game {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.minimapCanvas = document.getElementById('minimap');
    this.minimapCtx = this.minimapCanvas.getContext('2d');

    // Resize canvas
    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());

    // Core systems
    this.world = new World(WORLD_WIDTH, WORLD_HEIGHT);
    this.camera = new Camera(this.canvas);
    this.particles = new ParticleSystem();
    this.floatingTexts = new FloatingTextSystem();
    this.notifications = new NotificationSystem();

    // Recipe cache (rebuilt when research changes)
    this._recipeCache = {};
    this._recipeCacheResearchCount = -1;

    // Auto-research
    this.autoResearchEnabled = false;

    // World events
    this.activeEvent = null;
    this.eventTimer = 0;
    this.nextEventTime = 180 + Math.random() * 120; // first event in 3-5 minutes
    this.audio = new AudioSystem();

    // Game state
    this.inventory = {};
    this.completedResearch = new Set();
    this.researchProgress = {}; // id -> { current items contributed }
    this.activeResearch = null;
    this.buildings = []; // list of all building entities
    this.floatingItems = []; // items on conveyors
    this.achievementsEarned = new Set();
    this.gameSpeed = 1;
    this.paused = false;
    this.totalTime = 0;

    // Stats
    this.stats = {
      itemsExtracted: 0,
      itemsCrafted: 0,
      beltsPlaced: 0,
      buildingsPlaced: 0,
      researchCompleted: 0,
      highestTier: 0,
    };

    // Input state
    this.selectedBuilding = null;
    this.buildDirection = 'right';
    this.isDragging = false;
    this.dragStart = null;
    this.mouseX = 0;
    this.mouseY = 0;
    this.mouseWorldX = 0;
    this.mouseWorldY = 0;
    this.mouseTileX = 0;
    this.mouseTileY = 0;
    this.keys = {};
    this.showResearchPanel = false;
    this.selectedEntity = null;
    this.dragPlacing = false;
    this.lastPlacedTile = null;

    // UI state
    this.sidePanel = { visible: false, entity: null };

    // Setup input
    this.setupInput();

    // Build UI
    this.buildUI();

    // Load save or start fresh
    this.loadGame();

    // First-time starter bonus
    if (this.stats.buildingsPlaced === 0 && Object.keys(this.inventory).length === 0) {
      // Give new players a small head start
      this.inventory = { terra: 5, aqua: 5, ignis: 5, aether: 5 };
      this.updateResourceDisplay();
    }

    // Start game loop
    this.lastTime = performance.now();
    this.frame = 0;
    this.fpsCounter = 0;
    this.fpsTime = 0;
    this.fps = 60;
    requestAnimationFrame((t) => this.gameLoop(t));

    // Fallback: use setTimeout when tab is in background (rAF is paused)
    this._bgInterval = setInterval(() => {
      if (document.hidden && !this.paused) {
        this.gameLoop(performance.now());
      }
    }, 100); // 10fps in background

    // Title screen for new games
    this.showTitleScreen = !localStorage.getItem('elemental_forge_save');
    if (this.showTitleScreen) {
      this.camera.zoom = 0.3;
      this.camera.targetZoom = 0.5;
      this.camera.x = 100 * TILE_SIZE;
      this.camera.y = 100 * TILE_SIZE;
      this.titleAnimTime = 0;
      // Hide UI during title
      const hideUI = () => {
        const els = ['top-bar','build-panel','minimap','speed-controls'];
        els.forEach(id => {
          const el = document.getElementById(id);
          if (el) { el.style.transition = 'opacity 0.5s'; el.style.opacity = '0'; el.style.pointerEvents = 'none'; }
        });
      };
      hideUI();
      setTimeout(hideUI, 200); // ensure after DOM render
    }

    // Auto-save every 30 seconds
    setInterval(() => { this.saveGame(); this._saveIndicator = 1.5; }, 30000);

    // Minimap update every 2 seconds
    this.minimapDirty = true;
    setInterval(() => { this.minimapDirty = true; }, 2000);
  }

  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.minimapCanvas.width = 180;
    this.minimapCanvas.height = 180;
    this.minimapDirty = true;
  }

  // ============================================================
  // INPUT HANDLING
  // ============================================================
  setupInput() {
    this.canvas.addEventListener('mousedown', (e) => this.onMouseDown(e));
    this.canvas.addEventListener('mousemove', (e) => this.onMouseMove(e));
    this.canvas.addEventListener('mouseup', (e) => this.onMouseUp(e));
    this.canvas.addEventListener('wheel', (e) => this.onWheel(e));
    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('keydown', (e) => this.onKeyDown(e));
    document.addEventListener('keyup', (e) => this.onKeyUp(e));

    // Clickable minimap (left=jump, right=toggle mode)
    this.minimapCanvas.addEventListener('mousedown', (e) => {
      if (e.button === 2) {
        // Right-click: toggle minimap mode
        this.minimapMode = this.minimapMode === 'heatmap' ? 'normal' : 'heatmap';
        this.minimapDirty = true;
        e.preventDefault();
        return;
      }
      const rect = this.minimapCanvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const scaleX = WORLD_WIDTH / 180;
      const scaleY = WORLD_HEIGHT / 180;
      this.camera.x = mx * scaleX * TILE_SIZE;
      this.camera.y = my * scaleY * TILE_SIZE;
    });
    this.minimapCanvas.addEventListener('contextmenu', (e) => e.preventDefault());
    this.minimapCanvas.style.cursor = 'pointer';
    this.minimapMode = 'normal';

    // Undo history
    this.undoStack = [];
    this.maxUndoSize = 50;
  }

  onMouseDown(e) {
    // Endgame card dismiss
    if (this._endgameCard && this._endgameCard.time > 7) {
      this._endgameCard._clicked = true;
      return;
    }

    // Title screen click
    if (this.showTitleScreen) {
      const rect = this.canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      // Check New Game button
      if (this._titleNewBtn) {
        const nb = this._titleNewBtn;
        if (mx >= nb.x && mx <= nb.x + nb.w && my >= nb.y && my <= nb.y + nb.h) {
          localStorage.removeItem('elemental_forge_save');
          location.reload();
          return;
        }
      }

      this.showTitleScreen = false;
      this.camera.targetZoom = 1.0;
      // Show UI panels with fade-in
      const els = ['top-bar','build-panel','minimap','speed-controls'];
      els.forEach(id => {
        const el = document.getElementById(id);
        if (el) { el.style.opacity = '1'; el.style.pointerEvents = 'auto'; }
      });
      this.notifications.add('Welcome to Elemental Forge!', '#aac');
      // Start ambient music
      if (this.audio.ctx && this.audio.ctx.state === 'suspended') {
        this.audio.ctx.resume();
      }
      if (this.audio && !this.audio.ambientPlaying) {
        this.audio.startAmbient();
      }
      return;
    }

    // Start ambient music on first interaction (AudioContext policy)
    if (this.audio.ctx && this.audio.ctx.state === 'suspended') {
      this.audio.ctx.resume();
    }
    if (this.audio && !this.audio.ambientPlaying) {
      this.audio.startAmbient();
    }

    const rect = this.canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;

    if (e.button === 1 || (e.button === 0 && e.altKey)) {
      // Middle click or alt+click: start panning
      this.isDragging = true;
      this.dragStart = { x: sx, y: sy, camX: this.camera.x, camY: this.camera.y };
      return;
    }

    if (e.button === 2) {
      // Right click: remove building or deselect
      if (this.selectedBuilding) {
        this.selectedBuilding = null;
        this.updateBuildPanel();
        return;
      }
      const tile = this.camera.tileAt(sx, sy);
      this.removeBuildingAt(tile.x, tile.y);
      this.rightDragDeleting = true;
      this.lastDeletedTile = `${tile.x},${tile.y}`;
      return;
    }

    if (e.button === 0) {
      if (this.selectedBuilding) {
        // Place building
        const tile = this.camera.tileAt(sx, sy);
        this.placeBuilding(tile.x, tile.y);
        this.dragPlacing = true;
        this.lastPlacedTile = `${tile.x},${tile.y}`;
        this.lastPlacedTileCoord = { x: tile.x, y: tile.y };
      } else {
        // Ctrl+click: copy building type & settings
        const tile = this.camera.tileAt(sx, sy);
        if (e.ctrlKey) {
          let b = this.world.getBuilding(tile.x, tile.y);
          if (b && b.ref) b = this.world.getBuilding(...b.ref.split(',').map(Number));
          if (b) {
            this.selectedBuilding = b.type;
            this.buildDirection = b.direction;
            this._copiedSettings = {
              lockedRecipe: b.lockedRecipe,
              filterItem: b.filterItem,
            };
            this.updateBuildPanel();
            this.notifications.add(`Copied: ${BUILDINGS[b.type]?.name} (Ctrl+click to paste settings)`, '#4af');
          }
          return;
        }

        // Select/inspect building
        const b = this.world.getBuilding(tile.x, tile.y);
        if (b && !b.ref) {
          this.selectEntity(b);
        } else if (b && b.ref) {
          const main = this.world.getBuilding(...b.ref.split(',').map(Number));
          if (main) this.selectEntity(main);
        } else {
          this.selectEntity(null);
          // Start camera pan
          this.isDragging = true;
          this.dragStart = { x: sx, y: sy, camX: this.camera.x, camY: this.camera.y };
        }
      }
    }
  }

  onMouseMove(e) {
    const rect = this.canvas.getBoundingClientRect();
    this.mouseX = e.clientX - rect.left;
    this.mouseY = e.clientY - rect.top;
    const world = this.camera.screenToWorld(this.mouseX, this.mouseY);
    this.mouseWorldX = world.x;
    this.mouseWorldY = world.y;
    const tile = this.camera.tileAt(this.mouseX, this.mouseY);
    this.mouseTileX = tile.x;
    this.mouseTileY = tile.y;

    // Dynamic cursor
    if (this.selectedBuilding) {
      this.canvas.style.cursor = 'crosshair';
    } else if (this.world.getBuilding(tile.x, tile.y)) {
      this.canvas.style.cursor = 'pointer';
    } else {
      this.canvas.style.cursor = 'default';
    }

    if (this.isDragging && this.dragStart) {
      const dx = (this.mouseX - this.dragStart.x) / this.camera.zoom;
      const dy = (this.mouseY - this.dragStart.y) / this.camera.zoom;
      this.camera.x = this.dragStart.camX - dx;
      this.camera.y = this.dragStart.camY - dy;
    }

    // Drag placing conveyors with auto-direction
    if (this.dragPlacing && this.selectedBuilding === 'conveyor') {
      const key = `${tile.x},${tile.y}`;
      if (key !== this.lastPlacedTile) {
        // Auto-detect direction from previous tile
        if (this.lastPlacedTileCoord) {
          const dx = tile.x - this.lastPlacedTileCoord.x;
          const dy = tile.y - this.lastPlacedTileCoord.y;
          if (Math.abs(dx) + Math.abs(dy) === 1) {
            // Adjacent tile - set direction automatically
            if (dx === 1) this.buildDirection = 'right';
            else if (dx === -1) this.buildDirection = 'left';
            else if (dy === 1) this.buildDirection = 'down';
            else if (dy === -1) this.buildDirection = 'up';
          }
        }
        this.placeBuilding(tile.x, tile.y);
        this.lastPlacedTile = key;
        this.lastPlacedTileCoord = { x: tile.x, y: tile.y };
      }
    }

    // Right-drag deleting
    if (this.rightDragDeleting) {
      const key = `${tile.x},${tile.y}`;
      if (key !== this.lastDeletedTile) {
        this.removeBuildingAt(tile.x, tile.y);
        this.lastDeletedTile = key;
      }
    }
  }

  onMouseUp(e) {
    this.isDragging = false;
    this.dragStart = null;
    this.dragPlacing = false;
    this.lastPlacedTile = null;
    this.rightDragDeleting = false;
    this.lastDeletedTile = null;
  }

  onWheel(e) {
    e.preventDefault();

    // Panel scrolling
    if (this.showEncyclopedia) {
      this.encyclopediaScroll = Math.max(0, (this.encyclopediaScroll || 0) + (e.deltaY > 0 ? 1 : -1));
      return;
    }
    if (this.showResearchPanel || this.showGoalsPanel || this.showStatsPanel) {
      // Let these panels handle scroll internally (they have CSS overflow)
      return;
    }

    const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1;
    this.camera.targetZoom = Math.max(
      this.camera.minZoom,
      Math.min(this.camera.maxZoom, this.camera.targetZoom * zoomFactor)
    );
  }

  onKeyDown(e) {
    this.keys[e.key.toLowerCase()] = true;

    // Hotkeys
    switch(e.key.toLowerCase()) {
      case 'escape':
        this.selectedBuilding = null;
        this.showResearchPanel = false;
        this.selectEntity(null);
        this.updateBuildPanel();
        this.updateResearchPanel();
        break;
      case 'r':
        if (!e.ctrlKey) {
          this.rotateBuildDirection();
        }
        break;
      case 't':
        this.showResearchPanel = !this.showResearchPanel;
        this.updateResearchPanel();
        break;
      case '1': this.selectBuildingType('extractor'); break;
      case '2': this.selectBuildingType('conveyor'); break;
      case '3': this.selectBuildingType('splitter'); break;
      case '4': this.selectBuildingType('merger'); break;
      case '5': this.selectBuildingType('underground_belt'); break;
      case '6': this.selectBuildingType('furnace'); break;
      case '7': this.selectBuildingType('refinery'); break;
      case '8': this.selectBuildingType('synthesizer'); break;
      case '9': this.selectBuildingType('storage'); break;
      case '0': this.selectBuildingType('research_lab'); break;
      case 'x': this.selectBuildingType('trash'); break;
      case ' ':
        e.preventDefault();
        this.paused = !this.paused;
        break;
    }
  }

  onKeyUp(e) {
    this.keys[e.key.toLowerCase()] = false;
  }

  rotateBuildDirection() {
    const idx = DIR_LIST.indexOf(this.buildDirection);
    this.buildDirection = DIR_LIST[(idx + 1) % 4];
    this.updateBuildPanel();
    // Quick rotate sound
    if (this.audio?.ctx) {
      try {
        const osc = this.audio.ctx.createOscillator();
        const gain = this.audio.ctx.createGain();
        osc.connect(gain); gain.connect(this.audio.ctx.destination);
        osc.frequency.value = 800;
        osc.type = 'sine';
        gain.gain.setValueAtTime(this.audio.volume * 0.08, this.audio.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.audio.ctx.currentTime + 0.06);
        osc.start(this.audio.ctx.currentTime);
        osc.stop(this.audio.ctx.currentTime + 0.06);
      } catch(e) {}
    }
  }

  selectBuildingType(type) {
    const def = BUILDINGS[type];
    if (def.research && !this.completedResearch.has(def.research)) {
      this.audio.play('error');
      this.notifications.add(`Research "${RESEARCH_TREE[def.research]?.name}" required!`, '#f66');
      return;
    }
    if (this.selectedBuilding === type) {
      this.selectedBuilding = null;
    } else {
      this.selectedBuilding = type;
    }
    this.updateBuildPanel();
  }

  // ============================================================
  // BUILDING PLACEMENT
  // ============================================================
  placeBuilding(tx, ty) {
    if (!this.selectedBuilding) return;
    const def = BUILDINGS[this.selectedBuilding];
    const size = def.size || 1;

    // Check bounds
    if (tx < 0 || ty < 0 || tx + size > WORLD_WIDTH || ty + size > WORLD_HEIGHT) return;

    // Check if can place
    if (!this.world.canPlace(tx, ty, size)) return;

    // Check cost (skip in sandbox mode)
    const isSandbox = this.activeChallenge?.modifier?.sandbox;
    const missing = [];
    if (!isSandbox) for (const [item, amount] of Object.entries(def.cost || {})) {
      if ((this.inventory[item] || 0) < amount) {
        missing.push(`${ITEMS[item]?.name || item}: need ${amount}, have ${this.inventory[item] || 0}`);
      }
    }
    if (missing.length > 0) {
      this.audio.play('error');
      if (!this.dragPlacing) { // Don't spam during drag
        this.notifications.add(`Need: ${missing.join(', ')}`, '#f66');
      }
      return;
    }

    // Special check: extractor/infinite_well must be on resource
    if (this.selectedBuilding === 'extractor' || this.selectedBuilding === 'infinite_well') {
      const tile = this.world.getTile(tx, ty);
      if (!tile || !tile.resource) {
        this.audio.play('error');
        return;
      }
    }

    // Pay cost
    for (const [item, amount] of Object.entries(def.cost || {})) {
      this.inventory[item] -= amount;
    }

    // Create building
    const building = {
      type: this.selectedBuilding,
      x: tx,
      y: ty,
      size: size,
      direction: this.buildDirection,
      // Machine state
      inputBuffer: [],
      outputBuffer: null,
      processTimer: 0,
      processing: false,
      currentRecipe: null,
      // Extractor state
      extractTimer: 0,
      // Storage state
      stored: {},
      storedCount: 0,
      // Splitter state
      splitToggle: false,
      // Underground belt state
      paired: false,
      pairX: null,
      pairY: null,
      isEntrance: true,
      // Research lab state
      researchOutput: 0,
    };

    // For underground belts, find or create pair
    if (this.selectedBuilding === 'underground_belt') {
      building.isEntrance = true;
      // Look for unpaired entrance in same direction within 5 tiles
      const dir = DIR[this.buildDirection];
      for (let d = 1; d <= 5; d++) {
        const px = tx + dir.x * d;
        const py = ty + dir.y * d;
        const existing = this.world.getBuilding(px, py);
        if (existing && existing.type === 'underground_belt' && existing.isEntrance && !existing.paired
            && existing.direction === this.buildDirection) {
          // Convert existing to entrance, new to exit
          existing.paired = true;
          existing.pairX = tx;
          existing.pairY = ty;
          building.isEntrance = false;
          building.paired = true;
          building.pairX = px;
          building.pairY = py;
          break;
        }
      }
    }

    // Apply copied settings
    if (this._copiedSettings) {
      if (this._copiedSettings.lockedRecipe) building.lockedRecipe = this._copiedSettings.lockedRecipe;
      if (this._copiedSettings.filterItem) building.filterItem = this._copiedSettings.filterItem;
    }

    this.world.setBuilding(tx, ty, building);
    this.buildings.push(building);

    // Stats
    this.stats.buildingsPlaced++;
    if (this.selectedBuilding === 'conveyor') this.stats.beltsPlaced++;

    // Track for undo
    if (this.undoStack) {
      this.undoStack.push({ action: 'place', type: this.selectedBuilding, x: tx, y: ty, direction: this.buildDirection });
      if (this.undoStack.length > this.maxUndoSize) this.undoStack.shift();
    }

    // Effects
    this.audio.play('place');
    // Placement counter
    this._placementCount = (this._placementCount || 0) + 1;
    this._placementType = this.selectedBuilding;

    // Camera micro-shake for large buildings
    if (size >= 2) {
      this._cameraShake = { intensity: size * 1.5, duration: 0.15 };
    }
    this.particles.emit(
      tx * TILE_SIZE + TILE_SIZE/2,
      ty * TILE_SIZE + TILE_SIZE/2,
      def.color, 3 + size
    );
    this.minimapDirty = true;

    this.updateResourceDisplay();
  }

  removeBuildingAt(tx, ty) {
    const removed = this.world.removeBuilding(tx, ty);
    if (!removed) return;

    // Remove from buildings list
    const idx = this.buildings.indexOf(removed);
    if (idx >= 0) this.buildings.splice(idx, 1);

    // Return items in buffer to inventory
    let recovered = 0;
    if (removed.inputBuffer) {
      for (const item of removed.inputBuffer) {
        this.inventory[item] = (this.inventory[item] || 0) + 1;
        recovered++;
      }
    }
    if (removed.outputBuffer) {
      this.inventory[removed.outputBuffer] = (this.inventory[removed.outputBuffer] || 0) + 1;
      recovered++;
    }
    if (removed.stored) {
      for (const [item, count] of Object.entries(removed.stored)) {
        this.inventory[item] = (this.inventory[item] || 0) + count;
        recovered += count;
      }
    }

    // Return build cost
    const def = BUILDINGS[removed.type];
    if (def) {
      for (const [item, amount] of Object.entries(def.cost || {})) {
        this.inventory[item] = (this.inventory[item] || 0) + amount;
      }
    }

    // Unpair underground belt
    if (removed.type === 'underground_belt' && removed.paired) {
      const pair = this.world.getBuilding(removed.pairX, removed.pairY);
      if (pair && pair.type === 'underground_belt') {
        pair.paired = false;
        pair.pairX = null;
        pair.pairY = null;
        pair.isEntrance = true;
      }
    }

    // Track for undo
    if (this.undoStack && removed) {
      this.undoStack.push({ action: 'remove', building: removed, x: removed.x, y: removed.y });
      if (this.undoStack.length > this.maxUndoSize) this.undoStack.shift();
    }

    // Show recovery info
    if (recovered > 0 && this.floatingTexts) {
      this.floatingTexts.add(tx * TILE_SIZE + TILE_SIZE/2, ty * TILE_SIZE, `+${recovered} recovered`, '#8a8', 10);
    }

    this.audio.play('remove');
    this.particles.emit(
      tx * TILE_SIZE + TILE_SIZE/2,
      ty * TILE_SIZE + TILE_SIZE/2,
      '#ff4444', 5
    );
    this.minimapDirty = true;

    if (this.sidePanel.entity === removed) {
      this.selectEntity(null);
    }

    this.updateResourceDisplay();
  }

  // ============================================================
  // GAME LOGIC UPDATE
  // ============================================================
  update(dt) {
    if (this.paused) return;

    dt *= this.gameSpeed;
    this.totalTime += dt;

    // Camera keyboard movement
    const camSpeed = 400 / this.camera.zoom;
    if (this.keys['w'] || this.keys['arrowup'])    this.camera.y -= camSpeed * dt;
    if (this.keys['s'] || this.keys['arrowdown'])   this.camera.y += camSpeed * dt;
    if (this.keys['a'] || this.keys['arrowleft'])   this.camera.x -= camSpeed * dt;
    if (this.keys['d'] || this.keys['arrowright'])  this.camera.x += camSpeed * dt;

    this.camera.update();

    // Speed multipliers from research
    const extractorMul = this.completedResearch.has('faster_extractors') ? 0.667 : 1;
    const beltMul = this.completedResearch.has('faster_belts') ? 1.5 : 1;
    const machineMul = this.completedResearch.has('faster_machines') ? 0.6 : 1;

    // Update all buildings
    for (const b of this.buildings) {
      switch(b.type) {
        case 'extractor':
          this.updateExtractor(b, dt, extractorMul);
          break;
        case 'conveyor':
          this.updateConveyor(b, dt, beltMul);
          break;
        case 'splitter':
          this.updateSplitter(b, dt, beltMul);
          break;
        case 'merger':
          this.updateMerger(b, dt, beltMul);
          break;
        case 'underground_belt':
          this.updateUndergroundBelt(b, dt, beltMul);
          break;
        case 'furnace':
        case 'refinery':
        case 'synthesizer':
          this.updateMachine(b, dt, machineMul);
          break;
        case 'storage':
          this.updateStorage(b, dt);
          break;
        case 'research_lab':
          this.updateResearchLab(b, dt, machineMul);
          break;
        case 'trash':
          this.updateTrash(b, dt);
          break;
        case 'infinite_well':
          this.updateInfiniteWell(b, dt, extractorMul);
          break;
        case 'filter_splitter':
          this.updateFilterSplitter(b, dt, beltMul);
          break;
        case 'inserter':
          this.updateInserter(b, dt);
          break;
      }
    }

    // Update floating items
    this.updateFloatingItems(dt, beltMul);

    // Update particles
    this.particles.update(dt);
    this.notifications.update(dt);

    // Check achievements
    if (this.frame % 60 === 0) {
      this.checkAchievements();
    }
  }

  updateExtractor(b, dt, speedMul) {
    // Push output to next building
    if (b.outputBuffer) {
      const dir = DIR[b.direction];
      const nx = b.x + dir.x;
      const ny = b.y + dir.y;
      const next = this.world.getBuilding(nx, ny);
      if (next) {
        const target = next.ref ? this.world.getBuilding(...next.ref.split(',').map(Number)) : next;
        if (this.tryInsertItem(target, b.outputBuffer, nx, ny)) {
          b.outputBuffer = null;
        }
      }
      return;
    }

    const tile = this.world.getTile(b.x, b.y);
    if (!tile || !tile.resource || tile.amount <= 0) return;

    b.extractTimer += dt;
    const rate = EXTRACTOR_RATE * speedMul;
    if (b.extractTimer >= rate) {
      b.extractTimer -= rate;
      b.outputBuffer = tile.resource;
      tile.amount--;
      this.stats.itemsExtracted++;

      this.particles.emit(
        b.x * TILE_SIZE + TILE_SIZE/2,
        b.y * TILE_SIZE + TILE_SIZE/2,
        ITEMS[tile.resource].color, 2
      );
    }
  }

  updateConveyor(b, dt, speedMul) {
    // Conveyors push their output to the next tile
    if (!b.outputBuffer) return;

    const dir = DIR[b.direction];
    const nx = b.x + dir.x;
    const ny = b.y + dir.y;
    const next = this.world.getBuilding(nx, ny);

    if (next) {
      const target = next.ref ? this.world.getBuilding(...next.ref.split(',').map(Number)) : next;
      if (this.tryInsertItem(target, b.outputBuffer, nx, ny)) {
        b.outputBuffer = null;
      }
    } else {
      // No next building: drop into player inventory
      this.inventory[b.outputBuffer] = (this.inventory[b.outputBuffer] || 0) + 1;
      b.outputBuffer = null;
    }
  }

  updateSplitter(b, dt, speedMul) {
    if (!b.outputBuffer) return;

    const dir = DIR[b.direction];
    // Two output directions: forward and perpendicular
    const perpDirs = b.direction === 'up' || b.direction === 'down'
      ? [DIR.left, DIR.right] : [DIR.up, DIR.down];

    const outputs = [
      { x: b.x + dir.x, y: b.y + dir.y },
      { x: b.x + perpDirs[b.splitToggle ? 1 : 0].x, y: b.y + perpDirs[b.splitToggle ? 1 : 0].y },
    ];

    for (const out of outputs) {
      const next = this.world.getBuilding(out.x, out.y);
      if (next) {
        const target = next.ref ? this.world.getBuilding(...next.ref.split(',').map(Number)) : next;
        if (this.tryInsertItem(target, b.outputBuffer, out.x, out.y)) {
          b.outputBuffer = null;
          b.splitToggle = !b.splitToggle;
          return;
        }
      }
    }
  }

  updateMerger(b, dt, speedMul) {
    if (b.outputBuffer) {
      // Try to push output forward
      const dir = DIR[b.direction];
      const nx = b.x + dir.x;
      const ny = b.y + dir.y;
      const next = this.world.getBuilding(nx, ny);
      if (next) {
        const target = next.ref ? this.world.getBuilding(...next.ref.split(',').map(Number)) : next;
        if (this.tryInsertItem(target, b.outputBuffer, nx, ny)) {
          b.outputBuffer = null;
        }
      }
    }
  }

  updateUndergroundBelt(b, dt, speedMul) {
    if (!b.isEntrance || !b.paired || !b.outputBuffer) return;

    // Transport item to exit
    const exit = this.world.getBuilding(b.pairX, b.pairY);
    if (exit && !exit.outputBuffer) {
      exit.outputBuffer = b.outputBuffer;
      b.outputBuffer = null;
    }

    // Exit pushes forward
    if (exit && exit.outputBuffer) {
      const dir = DIR[exit.direction];
      const nx = exit.x + dir.x;
      const ny = exit.y + dir.y;
      const next = this.world.getBuilding(nx, ny);
      if (next) {
        const target = next.ref ? this.world.getBuilding(...next.ref.split(',').map(Number)) : next;
        if (this.tryInsertItem(target, exit.outputBuffer, nx, ny)) {
          exit.outputBuffer = null;
        }
      }
    }
  }

  updateMachine(b, dt, speedMul) {
    // If processing, tick timer
    if (b.processing) {
      b.processTimer += dt;
      const upgMul = this.getBuildingSpeedMultiplier ? this.getBuildingSpeedMultiplier(b) : 1;
      const processTime = MACHINE_PROCESS_TIME * speedMul * upgMul * (b.type === 'synthesizer' ? 1.5 : 1);
      if (b.processTimer >= processTime) {
        b.processTimer = 0;
        b.processing = false;
        b.outputBuffer = b.currentRecipe.output;
        b.inputBuffer = [];
        b.currentRecipe = null;
        this.stats.itemsCrafted++;

        const tier = ITEMS[b.outputBuffer]?.tier || 0;
        if (tier > this.stats.highestTier) this.stats.highestTier = tier;

        this.audio.play('craft');
        this.particles.emit(
          b.x * TILE_SIZE + b.size * TILE_SIZE / 2,
          b.y * TILE_SIZE + b.size * TILE_SIZE / 2,
          ITEMS[b.outputBuffer].color, 6
        );
      }
      return;
    }

    // If has output, try to push
    if (b.outputBuffer) {
      const dir = DIR[b.direction];
      // Output comes from the front of the machine
      const outX = b.x + (b.direction === 'right' ? b.size : b.direction === 'left' ? -1 : 0);
      const outY = b.y + (b.direction === 'down' ? b.size : b.direction === 'up' ? -1 : 0);
      const next = this.world.getBuilding(outX, outY);
      if (next) {
        const target = next.ref ? this.world.getBuilding(...next.ref.split(',').map(Number)) : next;
        if (this.tryInsertItem(target, b.outputBuffer, outX, outY)) {
          b.outputBuffer = null;
        }
      } else {
        // Output to inventory
        this.inventory[b.outputBuffer] = (this.inventory[b.outputBuffer] || 0) + 1;
        b.outputBuffer = null;
        this.updateResourceDisplay();
      }
      return;
    }

    // Try to find a recipe that matches input buffer
    if (b.inputBuffer.length > 0) {
      const sortedInputs = [...b.inputBuffer].sort();
      const validRecipes = RECIPES.filter(r => {
        if (r.machine !== b.type) return false;
        if (r.research && !this.completedResearch.has(r.research)) return false;
        // Respect locked recipe
        if (b.lockedRecipe && r.output !== b.lockedRecipe) return false;
        const sortedRecipe = [...r.inputs].sort();
        if (sortedRecipe.length !== sortedInputs.length) return false;
        return sortedRecipe.every((v, i) => v === sortedInputs[i]);
      });

      if (validRecipes.length > 0) {
        b.currentRecipe = validRecipes[0];
        b.processing = true;
        b.processTimer = 0;
      }
    }
  }

  updateStorage(b, dt) {
    // Accept items into storage
    // Output items from storage to adjacent conveyor
    if (b.storedCount > 0 && !b.outputBuffer) {
      const dir = DIR[b.direction];
      const nx = b.x + dir.x;
      const ny = b.y + dir.y;
      const next = this.world.getBuilding(nx, ny);
      if (next && (next.type === 'conveyor' || next.type === 'splitter' || next.type === 'underground_belt')) {
        // Output first item
        for (const [item, count] of Object.entries(b.stored)) {
          if (count > 0) {
            b.outputBuffer = item;
            b.stored[item]--;
            b.storedCount--;
            if (b.stored[item] <= 0) delete b.stored[item];
            break;
          }
        }
      }
    }

    if (b.outputBuffer) {
      const dir = DIR[b.direction];
      const nx = b.x + dir.x;
      const ny = b.y + dir.y;
      const next = this.world.getBuilding(nx, ny);
      if (next) {
        const target = next.ref ? this.world.getBuilding(...next.ref.split(',').map(Number)) : next;
        if (this.tryInsertItem(target, b.outputBuffer, nx, ny)) {
          b.outputBuffer = null;
        }
      }
    }
  }

  updateResearchLab(b, dt, speedMul) {
    // Research labs consume items and generate research points
    if (b.processing) {
      b.processTimer += dt;
      if (b.processTimer >= MACHINE_PROCESS_TIME * speedMul) {
        b.processTimer = 0;
        b.processing = false;
        b.inputBuffer = [];
        // Generate research points based on item tier
        const points = b.researchOutput;
        if (this.activeResearch) {
          this.applyResearchPoints(points);
        }
        b.researchOutput = 0;
      }
      return;
    }

    // If has 2 items, start processing
    if (b.inputBuffer.length >= 2) {
      b.processing = true;
      b.processTimer = 0;
      // Higher tier items = more research points
      b.researchOutput = b.inputBuffer.reduce((sum, item) => {
        return sum + (ITEMS[item]?.tier || 0) + 1;
      }, 0);
    }
  }

  updateTrash(b, dt) {
    if (b.outputBuffer) {
      b.outputBuffer = null;
    }
  }

  updateInfiniteWell(b, dt, speedMul) {
    // Push output first
    if (b.outputBuffer) {
      const dir = DIR[b.direction];
      const nx = b.x + dir.x;
      const ny = b.y + dir.y;
      const next = this.world.getBuilding(nx, ny);
      if (next) {
        const target = next.ref ? this.world.getBuilding(...next.ref.split(',').map(Number)) : next;
        if (this.tryInsertItem(target, b.outputBuffer, nx, ny)) {
          b.outputBuffer = null;
        }
      }
      return;
    }

    // Generate resource WITHOUT depleting the tile
    const tile = this.world.getTile(b.x, b.y);
    if (!tile || !tile.resource) return;

    b.extractTimer += dt;
    const upgMul = this.getBuildingSpeedMultiplier ? this.getBuildingSpeedMultiplier(b) : 1;
    const rate = EXTRACTOR_RATE * speedMul * upgMul * 0.8; // slightly slower than extractor
    if (b.extractTimer >= rate) {
      b.extractTimer -= rate;
      b.outputBuffer = tile.resource;
      this.stats.itemsExtracted++;

      if (this.productionTracker) {
        this.productionTracker.record(tile.resource, 'extract');
        this.everProduced = this.everProduced || new Set();
        this.everProduced.add(tile.resource);
        this.productionCounts = this.productionCounts || {};
        this.productionCounts[tile.resource] = (this.productionCounts[tile.resource] || 0) + 1;
        if (this.recordProductionForContracts) this.recordProductionForContracts(tile.resource);
      }

      this.particles.emit(
        b.x * TILE_SIZE + TILE_SIZE/2,
        b.y * TILE_SIZE + TILE_SIZE/2,
        ITEMS[tile.resource].color, 3
      );
    }
  }

  updateInserter(b, dt) {
    // Inserter: grabs from source (behind) and places in target (front)
    const dir = DIR[b.direction];
    const srcX = b.x - dir.x;
    const srcY = b.y - dir.y;
    const dstX = b.x + dir.x;
    const dstY = b.y + dir.y;

    if (b.heldItem) {
      // Try to insert held item into destination
      const dst = this.world.getBuilding(dstX, dstY);
      if (dst) {
        const target = dst.ref ? this.world.getBuilding(...dst.ref.split(',').map(Number)) : dst;
        if (this.tryInsertItem(target, b.heldItem, dstX, dstY)) {
          b.heldItem = null;
          b.swingPhase = 0;
        }
      }
      return;
    }

    // Try to grab from source
    b.grabTimer = (b.grabTimer || 0) + dt;
    const upgMul = this.getBuildingSpeedMultiplier ? this.getBuildingSpeedMultiplier(b) : 1;
    if (b.grabTimer < 0.8 * upgMul) return;
    b.grabTimer = 0;

    const src = this.world.getBuilding(srcX, srcY);
    if (!src) return;
    const source = src.ref ? this.world.getBuilding(...src.ref.split(',').map(Number)) : src;
    if (!source) return;

    // Grab from different source types
    if (source.outputBuffer) {
      b.heldItem = source.outputBuffer;
      source.outputBuffer = null;
      b.swingPhase = 1;
    } else if (source.type === 'storage' && source.storedCount > 0) {
      // Grab from storage
      for (const [item, count] of Object.entries(source.stored || {})) {
        if (count > 0) {
          b.heldItem = item;
          source.stored[item]--;
          source.storedCount--;
          if (source.stored[item] <= 0) delete source.stored[item];
          b.swingPhase = 1;
          break;
        }
      }
    }
  }

  updateFilterSplitter(b, dt, speedMul) {
    if (!b.outputBuffer) return;

    const dir = DIR[b.direction];
    const item = b.outputBuffer;

    // Filter: if item matches the filter, send forward. Otherwise send perpendicular.
    const matchesFilter = b.filterItem ? (item === b.filterItem) : true;

    if (matchesFilter) {
      // Forward
      const nx = b.x + dir.x;
      const ny = b.y + dir.y;
      const next = this.world.getBuilding(nx, ny);
      if (next) {
        const target = next.ref ? this.world.getBuilding(...next.ref.split(',').map(Number)) : next;
        if (this.tryInsertItem(target, b.outputBuffer, nx, ny)) {
          b.outputBuffer = null;
          return;
        }
      }
    }

    // Side output (perpendicular)
    const perpDirs = dir.x !== 0 ? [DIR.up, DIR.down] : [DIR.left, DIR.right];
    for (const pd of perpDirs) {
      const nx = b.x + pd.x;
      const ny = b.y + pd.y;
      const next = this.world.getBuilding(nx, ny);
      if (next) {
        const target = next.ref ? this.world.getBuilding(...next.ref.split(',').map(Number)) : next;
        if (this.tryInsertItem(target, b.outputBuffer, nx, ny)) {
          b.outputBuffer = null;
          return;
        }
      }
    }
  }

  tryInsertItem(target, item, atX, atY) {
    if (!target) return false;

    switch(target.type) {
      case 'conveyor':
      case 'splitter':
      case 'merger':
        if (!target.outputBuffer) {
          target.outputBuffer = item;
          return true;
        }
        return false;

      case 'underground_belt':
        if (target.isEntrance && !target.outputBuffer) {
          target.outputBuffer = item;
          return true;
        }
        if (!target.isEntrance && !target.outputBuffer) {
          target.outputBuffer = item;
          return true;
        }
        return false;

      case 'furnace':
      case 'refinery':
      case 'synthesizer':
        if (target.processing || target.outputBuffer) return false;
        const maxInputs = BUILDINGS[target.type].inputSlots || 2;
        if (target.inputBuffer.length >= maxInputs) return false;
        // Check if this item could be part of any valid recipe
        const testBuffer = [...target.inputBuffer, item];
        const allRecipes = this.getRecipesForMachine ? this.getRecipesForMachine(target.type) : RECIPES.filter(r => r.machine === target.type);
        const possibleRecipes = allRecipes.filter(r => {
          if (target.lockedRecipe && r.output !== target.lockedRecipe) return false;
          // Check if testBuffer items are a subset of recipe inputs
          const needed = [...r.inputs];
          for (const inp of testBuffer) {
            const idx = needed.indexOf(inp);
            if (idx === -1) return false;
            needed.splice(idx, 1);
          }
          return true;
        });
        if (possibleRecipes.length > 0) {
          target.inputBuffer.push(item);
          return true;
        }
        return false;
        return false;

      case 'storage': {
        const capMul = this.getBuildingCapacityMultiplier ? this.getBuildingCapacityMultiplier(target) : 1;
        const maxCap = (BUILDINGS.storage.capacity || 100) * capMul;
        if (target.storedCount < maxCap) {
          target.stored[item] = (target.stored[item] || 0) + 1;
          target.storedCount++;
          return true;
        }
        return false;
      }

      case 'research_lab':
        if (target.processing) return false;
        if (target.inputBuffer.length < 2) {
          target.inputBuffer.push(item);
          return true;
        }
        return false;

      case 'trash':
        return true;

      case 'filter_splitter':
        if (!target.outputBuffer) {
          target.outputBuffer = item;
          return true;
        }
        return false;

      case 'inserter':
        return false; // inserters don't accept items from conveyors

      default:
        return false;
    }
  }

  updateFloatingItems(dt, speedMul) {
    // Floating items are not used in this simplified model
    // Items move directly between building buffers
  }

  // ============================================================
  // RESEARCH SYSTEM
  // ============================================================
  canResearch(id) {
    const research = RESEARCH_TREE[id];
    if (!research) return false;
    if (this.completedResearch.has(id)) return false;
    if (research.requires.some(r => !this.completedResearch.has(r))) return false;
    // Ascension requirements for high-tier research
    const ascLevel = this.ascensionLevel || 0;
    if (research.tier >= 6 && ascLevel < 1) return false;
    if (research.tier >= 7 && ascLevel < 3) return false;
    return true;
  }

  startResearch(id) {
    if (!this.canResearch(id)) return;
    this.activeResearch = id;
    if (!this.researchProgress[id]) {
      this.researchProgress[id] = {};
    }
    this.updateResearchPanel();
  }

  contributeToResearch(itemId, amount = 1) {
    if (!this.activeResearch) return false;
    const research = RESEARCH_TREE[this.activeResearch];
    if (!research) return false;
    const progress = this.researchProgress[this.activeResearch];
    const needed = research.cost[itemId];
    if (!needed) return false;
    const current = progress[itemId] || 0;
    if (current >= needed) return false;

    progress[itemId] = Math.min(needed, current + amount);

    // Check if complete
    let complete = true;
    for (const [item, cost] of Object.entries(research.cost)) {
      if ((progress[item] || 0) < cost) {
        complete = false;
        break;
      }
    }

    if (complete) {
      this.completeResearch(this.activeResearch);
    }

    this.updateResearchPanel();
    return true;
  }

  applyResearchPoints(points) {
    if (!this.activeResearch) return;
    const research = RESEARCH_TREE[this.activeResearch];
    if (!research) return;

    const progress = this.researchProgress[this.activeResearch] || {};
    this.researchProgress[this.activeResearch] = progress;

    // Distribute points across needed items
    let remaining = points;
    for (const [item, cost] of Object.entries(research.cost)) {
      const current = progress[item] || 0;
      const need = cost - current;
      if (need > 0 && remaining > 0) {
        const give = Math.min(need, remaining);
        progress[item] = current + give;
        remaining -= give;
      }
    }

    // Check if complete
    let complete = true;
    for (const [item, cost] of Object.entries(research.cost)) {
      if ((progress[item] || 0) < cost) {
        complete = false;
        break;
      }
    }

    if (complete) {
      this.completeResearch(this.activeResearch);
    }
    this.updateResearchPanel();
  }

  tryManualResearch(id) {
    if (!this.canResearch(id)) return;
    this.activeResearch = id;
    if (!this.researchProgress[id]) {
      this.researchProgress[id] = {};
    }

    const research = RESEARCH_TREE[id];
    let canAfford = true;
    for (const [item, cost] of Object.entries(research.cost)) {
      const have = this.inventory[item] || 0;
      const contributed = this.researchProgress[id][item] || 0;
      if (have + contributed < cost) {
        canAfford = false;
        break;
      }
    }

    if (canAfford) {
      // Pay cost from inventory
      for (const [item, cost] of Object.entries(research.cost)) {
        const contributed = this.researchProgress[id][item] || 0;
        const need = cost - contributed;
        this.inventory[item] = (this.inventory[item] || 0) - need;
      }
      this.completeResearch(id);
    } else {
      // Contribute what we can
      for (const [item, cost] of Object.entries(research.cost)) {
        const have = this.inventory[item] || 0;
        const contributed = this.researchProgress[id][item] || 0;
        const need = cost - contributed;
        const give = Math.min(have, need);
        if (give > 0) {
          this.researchProgress[id][item] = contributed + give;
          this.inventory[item] -= give;
        }
      }
      // Check if now complete
      let complete = true;
      for (const [item, cost] of Object.entries(research.cost)) {
        if ((this.researchProgress[id][item] || 0) < cost) {
          complete = false;
          break;
        }
      }
      if (complete) {
        this.completeResearch(id);
      }
    }

    this.updateResearchPanel();
    this.updateResourceDisplay();
  }

  completeResearch(id) {
    this.completedResearch.add(id);
    this.stats.researchCompleted++;
    this.activeResearch = null;
    this.audio.play('research');
    this.notifications.add(`Research complete: ${RESEARCH_TREE[id].name}!`, '#4f4');

    // Screen flash effect for research
    this._researchFlash = 0.3;

    this.updateBuildPanel();
    this.updateResearchPanel();

    // Auto-research: find next available research
    if (this.autoResearchEnabled) {
      this.autoStartNextResearch();
    }
  }

  autoStartNextResearch() {
    // Priority: lowest tier first, then by cost
    const available = Object.entries(RESEARCH_TREE)
      .filter(([rid, r]) => this.canResearch(rid))
      .sort((a, b) => a[1].tier - b[1].tier);

    if (available.length > 0) {
      const [nextId, nextR] = available[0];
      this.activeResearch = nextId;
      if (!this.researchProgress[nextId]) {
        this.researchProgress[nextId] = {};
      }
      this.notifications.add(`Auto-research started: ${nextR.name}`, '#aaf');
      this.updateResearchPanel();
    }
  }

  // ============================================================
  // ACHIEVEMENTS
  // ============================================================
  checkAchievements() {
    for (const ach of ACHIEVEMENT_DEFS) {
      if (!this.achievementsEarned.has(ach.id) && ach.check(this)) {
        this.achievementsEarned.add(ach.id);
        this.audio.play('achievement');
        this.notifications.add(`Achievement: ${ach.name}!`, '#fd0');
        // Show banner popup
        this._achievementBanner = { name: ach.name, desc: ach.desc, time: 3.5 };
      }
    }
  }

  // ============================================================
  // ENTITY SELECTION / SIDE PANEL
  // ============================================================
  // Singularity celebration
  triggerSingularityCelebration(wx, wy) {
    this.celebrationActive = true;
    this.celebrationTime = 0;
    this.celebrationPos = { x: wx, y: wy };

    // Massive particle burst
    const colors = ['#fff', '#fd0', '#f4f', '#4ff', '#ff4', '#4f4'];
    for (let i = 0; i < 60; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 50 + Math.random() * 150;
      const color = colors[Math.floor(Math.random() * colors.length)];
      this.particles.particles.push(new Particle(
        wx, wy, color,
        1.5 + Math.random() * 1.5,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed,
        3 + Math.random() * 5
      ));
    }

    // Special sounds
    this.audio.play('achievement');
    setTimeout(() => this.audio.play('research'), 300);
    setTimeout(() => this.audio.play('achievement'), 700);

    this.notifications.add('THE SINGULARITY HAS BEEN CREATED!', '#fd0');
    this.notifications.add('You have mastered the four elements!', '#fff');
    this.notifications.add('Press H to Ascend and start again with bonuses!', '#aaf');
  }

  // Milestone checks
  checkMilestones() {
    if (!this.earnedMilestones) this.earnedMilestones = new Set();
    const totalProduced = this.stats.itemsExtracted + this.stats.itemsCrafted;
    for (const m of MILESTONES) {
      if (!this.earnedMilestones.has(m.items) && totalProduced >= m.items) {
        this.earnedMilestones.add(m.items);
        this.audio.play('milestone');
        this.notifications.add(`Milestone: ${totalProduced.toLocaleString()} items! ${m.reward}`, '#fd0');
      }
    }
  }

  getMilestoneBonus(type) {
    if (!this.earnedMilestones) return 0;
    let bonus = 0;
    for (const m of MILESTONES) {
      if (!this.earnedMilestones.has(m.items)) continue;
      const e = m.effect;
      if (type === 'extract' && (e.extractBonus || e.allBonus)) bonus += e.extractBonus || e.allBonus;
      if (type === 'machine' && (e.speedBonus || e.allBonus)) bonus += e.speedBonus || e.allBonus;
      if (type === 'belt' && (e.beltBonus || e.allBonus)) bonus += e.beltBonus || e.allBonus;
    }
    return bonus;
  }

  // Undo last action
  performUndo() {
    if (!this.undoStack || this.undoStack.length === 0) return;
    const action = this.undoStack.pop();

    if (action.action === 'place') {
      // Undo a placement: remove the building
      this.removeBuildingAt(action.x, action.y);
      // Remove the undo entry that removeBuildingAt just added
      if (this.undoStack.length > 0) this.undoStack.pop();
      this.notifications.add('Undo: building removed', '#aaa');
    } else if (action.action === 'remove') {
      // Undo a removal: re-place the building
      const b = action.building;
      if (this.world.canPlace(b.x, b.y, b.size || 1)) {
        this.world.setBuilding(b.x, b.y, b);
        this.buildings.push(b);
        this.notifications.add('Undo: building restored', '#aaa');
        this.minimapDirty = true;
      }
    }
  }

  // Challenge mode
  startChallenge(challenge) {
    // Reset game state
    [...this.buildings].forEach(b => this.world.removeBuilding(b.x, b.y));
    this.buildings = [];
    this.inventory = { terra: 5, aqua: 5, ignis: 5, aether: 5 };
    this.completedResearch = new Set();
    this.stats = { itemsExtracted: 0, itemsCrafted: 0, beltsPlaced: 0, buildingsPlaced: 0, researchCompleted: 0, highestTier: 0 };
    this.totalTime = 0;
    this.world = new World(WORLD_WIDTH, WORLD_HEIGHT);
    this.camera.x = 100 * TILE_SIZE;
    this.camera.y = 100 * TILE_SIZE;

    this.activeChallenge = { ...challenge, startTime: 0 };
    if (!this.challengeRecords) this.challengeRecords = {};
    this.showChallenges = false;

    // Sandbox mode: unlock everything
    if (challenge.modifier?.sandbox) {
      this.completedResearch = new Set(Object.keys(RESEARCH_TREE));
      this.stats.researchCompleted = this.completedResearch.size;
      for (const id of Object.keys(ITEMS)) {
        this.inventory[id] = 9999;
      }
      this.notifications.add('Sandbox Mode: all items & research unlocked!', '#4ff');
    }

    this.notifications.add(`Challenge started: ${challenge.name}!`, '#fd0');
    this.updateBuildPanel();
    this.updateResourceDisplay();
    this.minimapDirty = true;
  }

  checkChallengeComplete() {
    if (!this.activeChallenge) return;
    const ch = this.activeChallenge;
    let completed = false;
    let score = this.totalTime;

    if (ch.goal === 'singularity' && this.everProduced?.has('singularity')) completed = true;
    if (ch.goal === 'items_1000' && this.stats.itemsExtracted + this.stats.itemsCrafted >= 1000) completed = true;
    if (ch.goal === 'items_500' && this.stats.itemsExtracted + this.stats.itemsCrafted >= 500) completed = true;
    if (ch.goal === 'items_50000' && this.stats.itemsExtracted + this.stats.itemsCrafted >= 50000) completed = true;
    if (ch.goal === 'daily' && this._dailyGoal && this._dailyGoal.check(this)) completed = true;

    if (ch.scoreType === 'buildings') score = this.stats.buildingsPlaced;

    if (completed) {
      const bestKey = ch.bestKey;
      const prev = this.challengeRecords[bestKey];
      const isNewBest = !prev || (ch.scoreType === 'buildings' ? score < prev : score < prev);

      if (isNewBest) {
        this.challengeRecords[bestKey] = score;
      }

      this.audio.play('achievement');
      this.notifications.add(`Challenge "${ch.name}" COMPLETE! ${isNewBest ? 'NEW BEST!' : ''}`, '#fd0');
      this.activeChallenge = null;
    }
  }

  startDailyChallenge() {
    const seed = getDailySeed();
    [...this.buildings].forEach(b => this.world.removeBuilding(b.x, b.y));
    this.buildings = [];
    this.inventory = { terra: 5, aqua: 5, ignis: 5, aether: 5 };
    this.completedResearch = new Set();
    this.stats = { itemsExtracted:0, itemsCrafted:0, beltsPlaced:0, buildingsPlaced:0, researchCompleted:0, highestTier:0 };
    this.totalTime = 0;
    this.world = new World(WORLD_WIDTH, WORLD_HEIGHT, seed);
    this.camera.x = 100 * TILE_SIZE;
    this.camera.y = 100 * TILE_SIZE;
    this.activeChallenge = { id: 'daily', name: `Daily (${seed})`, icon: '📅', bestKey: 'daily_' + seed, goal: 'daily' };
    this._dailyGoal = getDailyGoal();
    if (!this.challengeRecords) this.challengeRecords = {};
    this.showChallenges = false;
    this.notifications.add(`Daily Challenge: ${this._dailyGoal.desc}`, '#fd0');
    this.updateBuildPanel();
    this.updateResourceDisplay();
    this.minimapDirty = true;
  }

  // Recipe cache - rebuild when research count changes
  getRecipesForMachine(machineType) {
    const currentCount = this.completedResearch.size;
    if (currentCount !== this._recipeCacheResearchCount) {
      this._recipeCache = {};
      this._recipeCacheResearchCount = currentCount;
    }
    if (!this._recipeCache[machineType]) {
      this._recipeCache[machineType] = RECIPES.filter(r =>
        r.machine === machineType && (!r.research || this.completedResearch.has(r.research))
      );
    }
    return this._recipeCache[machineType];
  }

  // World events
  updateWorldEvents(dt) {
    // Decrement active event
    if (this.activeEvent) {
      this.activeEvent.remaining -= dt;
      if (this.activeEvent.remaining <= 0) {
        this.notifications.add(`Event ended: ${this.activeEvent.name}`, '#888');
        this.activeEvent = null;
      }

      // Element storm: free resources
      if (this.activeEvent && this.activeEvent.effect.freeResources) {
        if (Math.random() < dt * 2) {
          const elements = ['terra', 'aqua', 'ignis', 'aether'];
          const el = elements[Math.floor(Math.random() * 4)];
          this.inventory[el] = (this.inventory[el] || 0) + 1;
        }
      }
    }

    // Spawn new events periodically
    this.eventTimer += dt;
    if (!this.activeEvent && this.eventTimer >= this.nextEventTime && this.stats.itemsCrafted >= 10) {
      this.eventTimer = 0;
      this.nextEventTime = 180 + Math.random() * 240;
      const event = WORLD_EVENTS[Math.floor(Math.random() * WORLD_EVENTS.length)];
      this.activeEvent = {
        ...event,
        remaining: event.duration,
      };
      this.audio.play('achievement');
      this.notifications.add(`Event: ${event.name} - ${event.desc}`, event.color);
    }
  }

  getEventSpeedMultiplier(type) {
    if (!this.activeEvent || !this.activeEvent.effect) return 1;
    const e = this.activeEvent.effect;
    if (type === 'extractor' && e.extractorSpeed) return e.extractorSpeed;
    if (type === 'machine' && e.machineSpeed) return e.machineSpeed;
    if (type === 'belt' && e.beltSpeed) return e.beltSpeed;
    return 1;
  }

  // Building upgrade system
  canUpgradeBuilding(b) {
    if (!b || b.type === 'conveyor' || b.type === 'trash') return false;
    const level = b.upgradeLevel || 0;
    if (level >= 3) return false;
    return true;
  }

  getUpgradeCost(b) {
    const level = b.upgradeLevel || 0;
    const baseCosts = {
      extractor: [{ metal: 5 }, { steel: 5 }, { eternium: 2 }],
      furnace: [{ crystal: 10 }, { alloy: 10 }, { conduit: 5 }],
      refinery: [{ alloy: 15 }, { conduit: 10 }, { catalyst: 5 }],
      synthesizer: [{ conduit: 20 }, { catalyst: 10 }, { eternium: 5 }],
      splitter: [{ metal: 5 }, { alloy: 5 }, { steel: 3 }],
      merger: [{ metal: 5 }, { alloy: 5 }, { steel: 3 }],
      underground_belt: [{ metal: 8 }, { alloy: 8 }, { steel: 5 }],
      storage: [{ metal: 10 }, { alloy: 10 }, { steel: 5 }],
      research_lab: [{ crystal: 15 }, { conduit: 10 }, { catalyst: 5 }],
    };
    return baseCosts[b.type]?.[level] || { steel: 10 };
  }

  upgradeBuilding(b) {
    if (!this.canUpgradeBuilding(b)) return;
    const cost = this.getUpgradeCost(b);

    for (const [item, amount] of Object.entries(cost)) {
      if ((this.inventory[item] || 0) < amount) {
        this.audio.play('error');
        this.notifications.add('Not enough resources to upgrade!', '#f66');
        return;
      }
    }

    for (const [item, amount] of Object.entries(cost)) {
      this.inventory[item] -= amount;
    }

    b.upgradeLevel = (b.upgradeLevel || 0) + 1;
    this.audio.play('research');
    this.notifications.add(`Upgraded to level ${b.upgradeLevel + 1}!`, '#fd0');
    this.particles.emit(
      b.x * TILE_SIZE + (b.size || 1) * TILE_SIZE / 2,
      b.y * TILE_SIZE + (b.size || 1) * TILE_SIZE / 2,
      '#ffdd00', 10
    );
    this.updateSidePanel();
    this.updateResourceDisplay();
  }

  getBuildingSpeedMultiplier(b) {
    const level = b.upgradeLevel || 0;
    return 1 - level * 0.2; // 20% faster per level (0.8, 0.6, 0.4)
  }

  getBuildingCapacityMultiplier(b) {
    const level = b.upgradeLevel || 0;
    return 1 + level; // 2x, 3x, 4x capacity
  }

  selectEntity(entity) {
    this.selectedEntity = entity;
    const panel = document.getElementById('side-panel');
    if (!entity) {
      panel.classList.remove('visible');
      this.sidePanel.visible = false;
      this.sidePanel.entity = null;
      return;
    }
    this.sidePanel.visible = true;
    this.sidePanel.entity = entity;
    panel.classList.add('visible');
    this.updateSidePanel();
  }

  updateSidePanel() {
    const panel = document.getElementById('side-panel');
    const b = this.sidePanel.entity;
    if (!b) return;

    const def = BUILDINGS[b.type];
    const level = b.upgradeLevel || 0;
    const levelStr = level > 0 ? ` (Lv.${level + 1})` : '';
    const levelStars = level > 0 ? ' ' + '★'.repeat(level) : '';
    let html = `<h3>${def.name}${levelStr}${levelStars}</h3>`;
    html += `<p style="color:#889;margin-bottom:8px;">${def.desc}</p>`;
    html += `<p>Position: (${b.x}, ${b.y})</p>`;
    html += `<p>Direction: ${b.direction}</p>`;

    // Upgrade button
    if (this.canUpgradeBuilding(b)) {
      const cost = this.getUpgradeCost(b);
      const canAfford = Object.entries(cost).every(([item, amt]) => (this.inventory[item] || 0) >= amt);
      const costStr = Object.entries(cost).map(([item, amt]) =>
        `<span style="color:${ITEMS[item]?.color || '#aaa'}">${ITEMS[item]?.name}: ${amt}</span>`
      ).join(', ');
      html += `<div class="recipe-item" id="upgrade-btn" style="margin:6px 0;cursor:pointer;${canAfford ? 'border:1px solid #fd0;' : 'opacity:0.5;'}">`;
      html += `<span style="color:#fd0;">Upgrade to Lv.${level + 2}</span><br>`;
      html += `<span style="font-size:10px;">${costStr}</span>`;
      html += `</div>`;
    } else if (level >= 3) {
      html += `<p style="color:#4a4;">Max level reached!</p>`;
    }

    if (b.type === 'extractor') {
      const tile = this.world.getTile(b.x, b.y);
      if (tile) {
        html += `<p>Resource: <span style="color:${ITEMS[tile.resource]?.color}">${ITEMS[tile.resource]?.name}</span></p>`;
        html += `<p>Remaining: ${tile.amount}</p>`;
      }
      if (b.outputBuffer) {
        html += `<p>Output: <span style="color:${ITEMS[b.outputBuffer]?.color}">${ITEMS[b.outputBuffer]?.name}</span></p>`;
      }
    }

    if (['furnace','refinery','synthesizer'].includes(b.type)) {
      html += `<p>Input: ${b.inputBuffer.map(i => `<span style="color:${ITEMS[i]?.color}">${ITEMS[i]?.name}</span>`).join(', ') || 'empty'}</p>`;
      if (b.processing) {
        const processTime = MACHINE_PROCESS_TIME * (this.completedResearch.has('faster_machines') ? 0.6 : 1) * (b.type === 'synthesizer' ? 1.5 : 1);
        const pct = Math.floor(b.processTimer / processTime * 100);
        html += `<p>Processing: ${pct}% - ${ITEMS[b.currentRecipe?.output]?.name || '?'}</p>`;
      }
      if (b.outputBuffer) {
        html += `<p>Output: <span style="color:${ITEMS[b.outputBuffer]?.color}">${ITEMS[b.outputBuffer]?.name}</span></p>`;
      }

      // Show valid recipes with lock functionality
      html += `<h3 style="margin-top:12px;">Recipes <span style="font-weight:normal;font-size:11px;color:#666;">(click to lock)</span></h3>`;
      if (b.lockedRecipe) {
        html += `<p style="color:#fd0;font-size:11px;">Locked to: ${ITEMS[b.lockedRecipe]?.name} <span class="recipe-item" data-unlock="1" style="cursor:pointer;color:#f66;display:inline;padding:2px 6px;font-size:10px;">Unlock</span></p>`;
      }
      const validRecipes = RECIPES.filter(r => r.machine === b.type && (!r.research || this.completedResearch.has(r.research)));
      for (const r of validRecipes) {
        const isLocked = b.lockedRecipe === r.output;
        html += `<div class="recipe-item" data-recipe="${r.id}" style="${isLocked ? 'border-left:2px solid #fd0;padding-left:6px;' : 'cursor:pointer;'}">`;
        html += r.inputs.map(i => `<span style="color:${ITEMS[i]?.color}">${ITEMS[i]?.name}</span>`).join(' + ');
        html += ` <span class="recipe-arrow">&rarr;</span> `;
        html += `<span style="color:${ITEMS[r.output]?.color}">${ITEMS[r.output]?.name}</span>`;
        html += `</div>`;
      }
    }

    if (b.type === 'storage') {
      html += `<p>Stored: ${b.storedCount} / ${(BUILDINGS.storage.capacity || 100) * (this.getBuildingCapacityMultiplier ? this.getBuildingCapacityMultiplier(b) : 1)}</p>`;
      for (const [item, count] of Object.entries(b.stored || {})) {
        if (count > 0) {
          html += `<p style="margin-left:8px;"><span style="color:${ITEMS[item]?.color}">${ITEMS[item]?.name}</span>: ${count}</p>`;
        }
      }
    }

    if (b.type === 'filter_splitter') {
      html += `<p>Filter: ${b.filterItem ? `<span style="color:${ITEMS[b.filterItem]?.color}">${ITEMS[b.filterItem]?.name}</span>` : 'None (all forward)'}</p>`;
      html += `<h3 style="margin-top:8px;">Set Filter</h3>`;
      const allItems = Object.entries(ITEMS).filter(([k,v]) => this.everProduced && this.everProduced.has(k));
      html += `<div class="recipe-item" data-filter="none" style="cursor:pointer;">None (all items forward)</div>`;
      for (const [id, item] of allItems) {
        const isSelected = b.filterItem === id;
        html += `<div class="recipe-item" data-filter="${id}" style="cursor:pointer;${isSelected ? 'border-left:2px solid #fd0;' : ''}">`;
        html += `<span style="color:${item.color}">${item.name}</span>`;
        html += `</div>`;
      }
    }

    if (b.type === 'infinite_well') {
      const tile = this.world.getTile(b.x, b.y);
      if (tile) {
        html += `<p>Generating: <span style="color:${ITEMS[tile.resource]?.color}">${ITEMS[tile.resource]?.name}</span> (infinite)</p>`;
      }
    }

    if (b.type === 'research_lab') {
      html += `<p>Status: ${b.processing ? 'Processing...' : 'Idle'}</p>`;
      if (this.activeResearch) {
        html += `<p>Current Research: ${RESEARCH_TREE[this.activeResearch]?.name}</p>`;
      }
    }

    panel.innerHTML = html;

    // Filter splitter click handlers
    panel.querySelectorAll('[data-filter]').forEach(el => {
      el.addEventListener('click', () => {
        const filterId = el.dataset.filter;
        if (b && b.type === 'filter_splitter') {
          b.filterItem = filterId === 'none' ? null : filterId;
          this.updateSidePanel();
          this.notifications.add(filterId === 'none' ? 'Filter cleared' : `Filter set: ${ITEMS[filterId]?.name}`, '#4af');
        }
      });
    });

    // Upgrade click handler
    const upgradeBtn = document.getElementById('upgrade-btn');
    if (upgradeBtn) {
      upgradeBtn.addEventListener('click', () => {
        this.upgradeBuilding(b);
      });
    }

    // Recipe lock click handlers
    panel.querySelectorAll('.recipe-item[data-recipe]').forEach(el => {
      el.addEventListener('click', () => {
        const recipeId = el.dataset.recipe;
        const recipe = RECIPES.find(r => r.id === recipeId);
        if (recipe && b) {
          b.lockedRecipe = recipe.output;
          this.updateSidePanel();
          this.notifications.add(`Machine locked to: ${ITEMS[recipe.output]?.name}`, '#fd0');
        }
      });
    });
    panel.querySelectorAll('[data-unlock]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (b) {
          b.lockedRecipe = null;
          this.updateSidePanel();
          this.notifications.add('Machine recipe unlocked', '#aaa');
        }
      });
    });
  }

  // ============================================================
  // UI BUILDING
  // ============================================================
  buildUI() {
    this.updateBuildPanel();
    this.updateResourceDisplay();
    this.buildSpeedControls();
    this.updateResearchPanel();
  }

  updateBuildPanel() {
    const panel = document.getElementById('build-panel');
    const categories = {
      production: { label: 'Production', items: [] },
      logistics: { label: 'Logistics', items: [] },
    };

    for (const [id, def] of Object.entries(BUILDINGS)) {
      const cat = categories[def.category] || categories.production;
      const locked = def.research && !this.completedResearch.has(def.research);
      cat.items.push({ id, def, locked });
    }

    let html = '';
    for (const [catId, cat] of Object.entries(categories)) {
      html += `<div class="build-category">`;
      html += `<div class="category-label">${cat.label}</div>`;
      html += `<div class="category-items">`;
      for (const item of cat.items) {
        const selected = this.selectedBuilding === item.id;
        const cls = `build-btn ${selected ? 'selected' : ''} ${item.locked ? 'locked' : ''}`;
        const costEntries = Object.entries(item.def.cost || {});
        const costStr = costEntries.length > 0
          ? costEntries.map(([k,v]) => `${v}${ITEMS[k]?.name?.charAt(0) || k}`).join('+')
          : 'Free';
        html += `<div class="${cls}" data-building="${item.id}" style="position:relative;" title="${item.def.desc}\nCost: ${costEntries.map(([k,v]) => `${v} ${ITEMS[k]?.name || k}`).join(', ') || 'Free'}">`;
        html += `<div class="build-btn-icon" style="background:${item.def.color};display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:16px;color:#fff;">${item.def.icon}</div>`;
        html += `<div>${item.def.name}</div>`;
        html += `<div class="build-btn-key">${item.def.key}</div>`;
        if (costEntries.length > 0) {
          html += `<div style="position:absolute;bottom:2px;left:0;right:0;text-align:center;font-size:8px;color:#888;overflow:hidden;white-space:nowrap;">${costStr}</div>`;
        }
        html += `</div>`;
      }
      html += `</div></div>`;
    }

    // Research button
    html += `<div class="build-category" style="margin-left:auto;">`;
    html += `<div class="category-label">Other</div>`;
    html += `<div class="category-items">`;
    html += `<div class="build-btn" id="research-btn" style="position:relative;">`;
    html += `<div class="build-btn-icon" style="background:#336688;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:16px;color:#fff;">T</div>`;
    html += `<div>Research</div>`;
    html += `<div class="build-btn-key">T</div>`;
    html += `</div>`;
    html += `<div class="build-btn" id="goals-btn" style="position:relative;">`;
    html += `<div class="build-btn-icon" style="background:#664422;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:16px;color:#fff;">G</div>`;
    html += `<div>Goals</div>`;
    html += `<div class="build-btn-key">G</div>`;
    html += `</div>`;
    html += `<div class="build-btn" id="stats-btn" style="position:relative;">`;
    html += `<div class="build-btn-icon" style="background:#446644;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:16px;color:#fff;">P</div>`;
    html += `<div>Stats</div>`;
    html += `<div class="build-btn-key">P</div>`;
    html += `</div>`;
    // Direction indicator
    html += `<div class="build-btn" id="rotate-btn" style="position:relative;">`;
    html += `<div class="build-btn-icon" style="background:#444;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:20px;color:#fff;">${{up:'↑',right:'→',down:'↓',left:'←'}[this.buildDirection]}</div>`;
    html += `<div>Rotate</div>`;
    html += `<div class="build-btn-key">R</div>`;
    html += `</div>`;
    html += `</div></div>`;

    panel.innerHTML = html;

    // Add click handlers
    panel.querySelectorAll('.build-btn[data-building]').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.building;
        this.selectBuildingType(type);
      });
    });

    const goalsBtn = document.getElementById('goals-btn');
    if (goalsBtn) {
      goalsBtn.addEventListener('click', () => {
        this.showGoalsPanel = !this.showGoalsPanel;
        this.showStatsPanel = false;
      });
    }

    const statsBtn = document.getElementById('stats-btn');
    if (statsBtn) {
      statsBtn.addEventListener('click', () => {
        this.showStatsPanel = !this.showStatsPanel;
        this.showGoalsPanel = false;
      });
    }

    const researchBtn = document.getElementById('research-btn');
    if (researchBtn) {
      researchBtn.addEventListener('click', () => {
        this.showResearchPanel = !this.showResearchPanel;
        this.updateResearchPanel();
      });
    }

    const rotateBtn = document.getElementById('rotate-btn');
    if (rotateBtn) {
      rotateBtn.addEventListener('click', () => {
        this.rotateBuildDirection();
        this.updateBuildPanel();
      });
    }
  }

  updateResourceDisplay() {
    const container = document.getElementById('resource-displays');
    let html = '';

    // Always show base elements first, then produced items sorted by tier
    const baseElements = ['terra', 'aqua', 'ignis', 'aether'];
    const displayOrder = [...baseElements];

    // Add any items in inventory not in base list, sorted by tier then name
    const extras = Object.keys(this.inventory)
      .filter(item => !baseElements.includes(item) && this.inventory[item] > 0)
      .sort((a, b) => (ITEMS[a]?.tier || 0) - (ITEMS[b]?.tier || 0));
    displayOrder.push(...extras);

    for (const id of displayOrder) {
      const count = this.inventory[id] || 0;
      if (count <= 0 && !baseElements.includes(id)) continue;
      const item = ITEMS[id];
      if (!item) continue;
      const tierLabel = item.tier > 0 ? `T${item.tier}` : '';
      html += `<div class="resource-display" title="${item.name} (T${item.tier}): ${item.desc}">`;
      html += `<div class="resource-icon" style="background:${item.color};${count > 0 ? 'box-shadow:0 0 4px ' + item.color + '55;' : ''}font-size:8px;color:rgba(255,255,255,0.6);display:flex;align-items:center;justify-content:center;">${item.name.charAt(0)}</div>`;
      html += `<span class="resource-count" style="${count > 0 ? 'color:#fff;' : 'color:#555;'}">${count}</span>`;
      html += `</div>`;
    }

    container.innerHTML = html;

    // Stats bar
    const statsBar = document.getElementById('stats-bar');
    const timeStr = this.formatTime(this.totalTime);
    statsBar.innerHTML = `
      <span>Buildings: ${this.stats.buildingsPlaced}</span>
      <span>Extracted: ${this.stats.itemsExtracted}</span>
      <span>Crafted: ${this.stats.itemsCrafted}</span>
      <span>Research: ${this.stats.researchCompleted}/${Object.keys(RESEARCH_TREE).length}</span>
      <span>Milestones: ${this.earnedMilestones ? this.earnedMilestones.size : 0}/${MILESTONES.length}</span>
      <span>Time: ${timeStr}</span>
    `;
  }

  formatTime(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    return h > 0 ? `${h}h ${m}m` : `${m}m ${s}s`;
  }

  buildSpeedControls() {
    const container = document.getElementById('speed-controls');
    const speeds = [
      { label: '⏸', speed: 0 },
      { label: '1x', speed: 1 },
      { label: '2x', speed: 2 },
      { label: '5x', speed: 5 },
      { label: '10x', speed: 10 },
      { label: '20x', speed: 20 },
    ];

    let html = '';
    for (const s of speeds) {
      const active = (s.speed === 0 && this.paused) || (s.speed === this.gameSpeed && !this.paused);
      html += `<div class="speed-btn ${active ? 'active' : ''}" data-speed="${s.speed}">${s.label}</div>`;
    }
    container.innerHTML = html;

    container.querySelectorAll('.speed-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const speed = parseInt(btn.dataset.speed);
        if (speed === 0) {
          this.paused = !this.paused;
        } else {
          this.paused = false;
          this.gameSpeed = speed;
        }
        this.buildSpeedControls();
      });
    });
  }

  updateResearchPanel() {
    const panel = document.getElementById('research-panel');
    if (!this.showResearchPanel) {
      panel.classList.remove('visible');
      return;
    }
    panel.classList.add('visible');

    let html = '<h2>Research</h2>';
    html += '<div class="research-grid">';

    // Group by tier
    const tiers = {};
    for (const [id, research] of Object.entries(RESEARCH_TREE)) {
      if (!tiers[research.tier]) tiers[research.tier] = [];
      tiers[research.tier].push({ id, ...research });
    }

    for (const tier of Object.keys(tiers).sort()) {
      html += `<div style="grid-column:1/-1;color:#888;font-size:12px;margin-top:8px;">Tier ${tier}</div>`;
      for (const r of tiers[tier]) {
        const completed = this.completedResearch.has(r.id);
        const available = this.canResearch(r.id);
        const isActive = this.activeResearch === r.id;
        const cls = completed ? 'completed' : available ? 'available' : 'locked';

        // Calculate progress
        const progress = this.researchProgress[r.id] || {};
        let totalNeeded = 0, totalDone = 0;
        for (const [item, cost] of Object.entries(r.cost)) {
          totalNeeded += cost;
          totalDone += Math.min(cost, progress[item] || 0);
        }
        const pct = totalNeeded > 0 ? (totalDone / totalNeeded * 100) : 0;

        html += `<div class="research-node ${cls}" data-research="${r.id}" ${isActive ? 'style="border-color:#ff0;box-shadow:0 0 8px rgba(255,255,0,0.3);"' : ''}>`;
        html += `<div class="rn-name">${r.name} ${completed ? '✓' : ''} ${isActive ? '(active)' : ''}</div>`;
        html += `<div class="rn-desc">${r.desc}</div>`;

        if (!completed) {
          html += `<div class="rn-cost">`;
          for (const [item, cost] of Object.entries(r.cost)) {
            const have = (progress[item] || 0);
            const color = have >= cost ? '#4f4' : ITEMS[item]?.color || '#aaa';
            html += `<span style="color:${color};">${ITEMS[item]?.name}: ${have}/${cost}</span> `;
          }
          html += `</div>`;
          if (pct > 0) {
            html += `<div class="rn-progress"><div class="rn-progress-bar" style="width:${pct}%"></div></div>`;
          }
        }

        html += `</div>`;
      }
    }

    html += '</div>';
    // Auto-research toggle
    const autoLabel = this.autoResearchEnabled ? 'ON' : 'OFF';
    const autoColor = this.autoResearchEnabled ? '#4f4' : '#666';
    html += `<div style="text-align:center;margin-top:12px;">`;
    html += `<span id="auto-research-btn" style="cursor:pointer;padding:4px 12px;background:rgba(40,40,70,0.8);border:1px solid ${autoColor};border-radius:4px;color:${autoColor};font-size:12px;">Auto-Research: ${autoLabel}</span>`;
    html += `</div>`;
    html += '<div style="text-align:center;margin-top:8px;color:#666;font-size:12px;">Click a research node to invest items. Press T to close.</div>';
    panel.innerHTML = html;

    // Add click handlers
    panel.querySelectorAll('.research-node').forEach(node => {
      node.addEventListener('click', () => {
        const id = node.dataset.research;
        if (this.canResearch(id) || this.activeResearch === id) {
          this.tryManualResearch(id);
        }
      });
    });

    const autoBtn = document.getElementById('auto-research-btn');
    if (autoBtn) {
      autoBtn.addEventListener('click', () => {
        this.autoResearchEnabled = !this.autoResearchEnabled;
        this.notifications.add(`Auto-Research ${this.autoResearchEnabled ? 'enabled' : 'disabled'}`, '#aaf');
        if (this.autoResearchEnabled && !this.activeResearch) {
          this.autoStartNextResearch();
        }
        this.updateResearchPanel();
      });
    }
  }

  // ============================================================
  // RENDERING
  // ============================================================
  render() {
    const ctx = this.ctx;
    const canvas = this.canvas;

    // Clear
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = COLORS.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Apply camera
    this.camera.applyTransform(ctx);

    const bounds = this.camera.getVisibleBounds();

    // Draw tiles
    this.drawTiles(ctx, bounds);

    // Draw buildings
    this.drawBuildings(ctx, bounds);

    // Draw build preview
    if (this.selectedBuilding) {
      this.drawBuildPreview(ctx);
    }

    // Draw particles
    this.particles.draw(ctx);

    // Draw HUD overlays
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    // Draw notifications
    this.notifications.draw(ctx, canvas.width, canvas.height);

    // Draw pause indicator
    if (this.paused) {
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = 'bold 48px "Segoe UI", sans-serif';
      ctx.fillStyle = '#fff';
      ctx.textAlign = 'center';
      ctx.fillText('PAUSED', canvas.width / 2, canvas.height / 2);
      ctx.textAlign = 'left';
    }

    // Draw FPS
    ctx.font = '11px monospace';
    ctx.fillStyle = '#444';
    ctx.fillText(`FPS: ${this.fps}`, 8, canvas.height - 4);
  }

  drawTiles(ctx, bounds) {
    const showGridLines = this.camera.zoom >= 0.4;
    const showDetails = this.camera.zoom >= 0.6;
    const showDecorations = this.camera.zoom >= 0.3;

    for (let y = Math.max(0, bounds.top); y < Math.min(WORLD_HEIGHT, bounds.bottom); y++) {
      for (let x = Math.max(0, bounds.left); x < Math.min(WORLD_WIDTH, bounds.right); x++) {
        const px = x * TILE_SIZE;
        const py = y * TILE_SIZE;
        const tile = this.world.getTile(x, y);
        const hasBuilding = this.world.getBuilding(x, y);

        // Base terrain with subtle variation (fast hash instead of SeededRandom)
        const hash = ((x * 7919 + y * 6271) * 16807 % 2147483647) / 2147483647;
        const terrainVar = hash * 0.06;
        const r = Math.floor(26 + terrainVar * 30);
        const g = Math.floor(26 + terrainVar * 25);
        const b2 = Math.floor(46 + terrainVar * 20);
        ctx.fillStyle = `rgb(${r},${g},${b2})`;
        ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);

        // Grid lines
        if (showGridLines) {
          ctx.strokeStyle = `rgba(42,42,74,${0.3 + terrainVar})`;
          ctx.lineWidth = 0.5;
          ctx.strokeRect(px, py, TILE_SIZE, TILE_SIZE);
        }

        // Terrain decorations (when no building)
        if (showDecorations && !hasBuilding && !tile) {
          const decoHash = ((x * 3571 + y * 1237) * 16807 % 2147483647) / 2147483647;
          const decoChance = decoHash;
          if (decoChance < 0.08) {
            // Small grass tufts
            ctx.strokeStyle = 'rgba(40,60,35,0.4)';
            ctx.lineWidth = 1;
            const gx = px + 8 + (hash * TILE_SIZE * 0.6) % (TILE_SIZE - 16);
            const gy = py + 8 + (decoHash * TILE_SIZE * 0.7) % (TILE_SIZE - 16);
            for (let i = 0; i < 3; i++) {
              ctx.beginPath();
              ctx.moveTo(gx + i * 3, gy);
              ctx.lineTo(gx + i * 3 - 1, gy - 5 - i * 2);
              ctx.stroke();
            }
          } else if (decoChance < 0.12) {
            // Small pebble
            ctx.fillStyle = 'rgba(50,50,65,0.3)';
            ctx.beginPath();
            ctx.arc(px + 10 + hash * 28, py + 10 + decoHash * 28, 2 + hash * 2, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Resource deposit with improved visuals
        if (tile && tile.resource && tile.amount > 0) {
          const rc = RESOURCE_COLORS[tile.resource];
          const intensity = Math.min(1, tile.amount / 3000);

          // Base color fill
          ctx.fillStyle = rc.base;
          ctx.fillRect(px + 1, py + 1, TILE_SIZE - 2, TILE_SIZE - 2);

          // Inner glow
          const glowGrad = ctx.createRadialGradient(
            px + TILE_SIZE/2, py + TILE_SIZE/2, 0,
            px + TILE_SIZE/2, py + TILE_SIZE/2, TILE_SIZE/2
          );
          glowGrad.addColorStop(0, rc.glow + Math.floor(intensity * 40).toString(16).padStart(2, '0'));
          glowGrad.addColorStop(1, 'transparent');
          ctx.fillStyle = glowGrad;
          ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);

          // Deposit crystals/dots
          ctx.fillStyle = rc.deposit;
          ctx.globalAlpha = 0.4 + intensity * 0.6;

          const dotCount = Math.ceil(intensity * 6);
          for (let i = 0; i < dotCount; i++) {
            const dh = ((x * 1000 + y + i * 7717) * 16807 % 2147483647) / 2147483647;
            const dh2 = ((x * 2000 + y + i * 3313) * 16807 % 2147483647) / 2147483647;
            const dx = 4 + dh * (TILE_SIZE - 12);
            const dy = 4 + dh2 * (TILE_SIZE - 12);
            const ds = 3 + (dh * 4);
            ctx.beginPath();
            ctx.arc(px + dx + ds/2, py + dy + ds/2, ds/2, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = 1;

          // Shimmer effect on rich deposits
          if (showDetails && intensity > 0.5) {
            const shimmer = Math.sin(this.totalTime * 3 + x * 0.5 + y * 0.7) * 0.15 + 0.1;
            ctx.fillStyle = `rgba(255,255,255,${shimmer})`;
            const sx = px + 8 + hash * (TILE_SIZE - 24);
            const sy = py + 8 + ((hash * 7 + 0.3) % 1) * (TILE_SIZE - 24);
            ctx.beginPath();
            ctx.arc(sx + 4, sy + 4, 2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }
  }

  drawBuildings(ctx, bounds) {
    const detailLevel = this.camera.zoom >= 0.5 ? 'full' : this.camera.zoom >= 0.25 ? 'simple' : 'minimal';

    for (const b of this.buildings) {
      if (b.x + (b.size || 1) < bounds.left || b.x > bounds.right ||
          b.y + (b.size || 1) < bounds.top || b.y > bounds.bottom) continue;

      // Minimal rendering when very zoomed out
      if (detailLevel === 'minimal') {
        const def = BUILDINGS[b.type];
        ctx.fillStyle = def.color;
        ctx.fillRect(b.x * TILE_SIZE + 1, b.y * TILE_SIZE + 1, (b.size||1) * TILE_SIZE - 2, (b.size||1) * TILE_SIZE - 2);
        continue;
      }

      const px = b.x * TILE_SIZE;
      const py = b.y * TILE_SIZE;
      const size = (b.size || 1) * TILE_SIZE;
      const def = BUILDINGS[b.type];

      // Building body with gradient
      const grad = ctx.createLinearGradient(px, py, px + size, py + size);
      grad.addColorStop(0, def.color);
      grad.addColorStop(1, this.darkenColor(def.color, 0.7));
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(px + 2, py + 2, size - 4, size - 4, 3);
      ctx.fill();

      // Inner highlight (top-left shine)
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(px + 3, py + 3, size - 6, (size - 4) * 0.3);

      // Border
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(px + 2, py + 2, size - 4, size - 4, 3);
      ctx.stroke();

      // Idle warning for machines (not processing and no output for a while)
      if (!b.processing && !b.outputBuffer && b.inputBuffer?.length === 0 &&
          ['furnace','refinery','synthesizer'].includes(b.type) && this.camera.zoom >= 0.7) {
        b._idleTime = (b._idleTime || 0) + (this.lastRawDt || 0.016) * this.gameSpeed;
        if (b._idleTime > 5) {
          const blink = Math.sin(this.totalTime * 3) > 0;
          if (blink) {
            ctx.fillStyle = 'rgba(255,100,50,0.15)';
            ctx.fillRect(px, py, size, size);
          }
        }
      } else if (b.processing || b.outputBuffer) {
        b._idleTime = 0;
      }

      // Active glow for processing machines
      if (b.processing && ['furnace','refinery','synthesizer','research_lab'].includes(b.type)) {
        const glowColor = b.type === 'furnace' ? 'rgba(255,100,20,0.15)' :
                          b.type === 'refinery' ? 'rgba(50,200,50,0.12)' :
                          b.type === 'synthesizer' ? 'rgba(150,50,200,0.12)' :
                          'rgba(50,100,255,0.12)';
        const pulse = Math.sin(this.totalTime * 4) * 0.5 + 0.5;
        ctx.fillStyle = glowColor;
        ctx.globalAlpha = 0.5 + pulse * 0.5;
        ctx.fillRect(px - 1, py - 1, size + 2, size + 2);
        ctx.globalAlpha = 1;
      }

      // Type-specific rendering
      switch(b.type) {
        case 'extractor':
          this.drawExtractor(ctx, b, px, py);
          break;
        case 'conveyor':
          this.drawConveyor(ctx, b, px, py);
          break;
        case 'splitter':
          this.drawSplitter(ctx, b, px, py);
          break;
        case 'merger':
          this.drawMerger(ctx, b, px, py);
          break;
        case 'underground_belt':
          this.drawUndergroundBelt(ctx, b, px, py);
          break;
        case 'furnace':
        case 'refinery':
        case 'synthesizer':
          this.drawMachine(ctx, b, px, py, size);
          break;
        case 'storage':
          this.drawStorage(ctx, b, px, py);
          break;
        case 'research_lab':
          this.drawResearchLab(ctx, b, px, py, size);
          break;
        case 'trash':
          ctx.font = 'bold 20px monospace';
          ctx.fillStyle = '#666';
          ctx.textAlign = 'center';
          ctx.fillText('X', px + TILE_SIZE/2, py + TILE_SIZE/2 + 7);
          ctx.textAlign = 'left';
          break;
        case 'infinite_well':
          this.drawInfiniteWell(ctx, b, px, py);
          break;
        case 'inserter':
          this.drawInserter(ctx, b, px, py);
          break;
        case 'filter_splitter':
          this.drawFilterSplitter(ctx, b, px, py);
          break;
      }

      // Draw output buffer item with animation for conveyors
      if (b.outputBuffer && b.type !== 'furnace' && b.type !== 'refinery' && b.type !== 'synthesizer') {
        if (b.type === 'conveyor') {
          // Animate item along belt direction
          const dir = DIR[b.direction];
          const phase = (this.totalTime * CONVEYOR_SPEED) % 1;
          const itemX = px + TILE_SIZE/2 + dir.x * (phase - 0.5) * TILE_SIZE * 0.4;
          const itemY = py + TILE_SIZE/2 + dir.y * (phase - 0.5) * TILE_SIZE * 0.4;
          this.drawItem(ctx, b.outputBuffer, itemX, itemY);
        } else {
          this.drawItem(ctx, b.outputBuffer, px + TILE_SIZE/2, py + TILE_SIZE/2);
        }
      }

      // Upgrade stars
      if (b.upgradeLevel > 0) {
        ctx.font = '10px sans-serif';
        ctx.fillStyle = '#fd0';
        ctx.textAlign = 'right';
        ctx.fillText('★'.repeat(b.upgradeLevel), px + (b.size || 1) * TILE_SIZE - 3, py + 12);
        ctx.textAlign = 'left';
      }

      // Selected highlight
      if (this.selectedEntity === b) {
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.strokeRect(px, py, (b.size || 1) * TILE_SIZE, (b.size || 1) * TILE_SIZE);
      }
    }
  }

  drawExtractor(ctx, b, px, py) {
    const tile = this.world.getTile(b.x, b.y);
    const resColor = tile && tile.resource ? ITEMS[tile.resource]?.color || '#aaa' : '#aaa';

    // Resource color ring
    ctx.strokeStyle = resColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(px + TILE_SIZE/2, py + TILE_SIZE/2, 14, 0, Math.PI * 2);
    ctx.stroke();

    // Spinning drill animation
    const angle = this.totalTime * 3;
    ctx.save();
    ctx.translate(px + TILE_SIZE/2, py + TILE_SIZE/2);
    ctx.rotate(angle);

    ctx.strokeStyle = '#ccc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-8, 0); ctx.lineTo(8, 0);
    ctx.moveTo(0, -8); ctx.lineTo(0, 8);
    ctx.moveTo(-5, -5); ctx.lineTo(5, 5);
    ctx.moveTo(-5, 5); ctx.lineTo(5, -5);
    ctx.stroke();

    // Center dot
    ctx.fillStyle = resColor;
    ctx.beginPath();
    ctx.arc(0, 0, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // Resource amount display
    if (tile && tile.resource && this.camera.zoom >= 0.6) {
      ctx.font = '8px "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      if (tile.amount <= 0) {
        ctx.fillStyle = '#f44';
        ctx.fillText('EMPTY', px + TILE_SIZE/2, py - 2);
      } else if (tile.amount < 50) {
        const blink = Math.sin(this.totalTime * 6) > 0;
        ctx.fillStyle = blink ? '#f44' : '#a33';
        ctx.fillText(`${tile.amount}!`, px + TILE_SIZE/2, py - 2);
      } else if (tile.amount < 500) {
        ctx.fillStyle = '#fa0';
        ctx.fillText(tile.amount, px + TILE_SIZE/2, py - 2);
      } else {
        ctx.fillStyle = 'rgba(150,150,150,0.5)';
        const k = tile.amount >= 1000 ? `${(tile.amount/1000).toFixed(1)}k` : tile.amount;
        ctx.fillText(k, px + TILE_SIZE/2, py - 2);
      }
      ctx.textAlign = 'left';
    }

    // Direction arrow
    this.drawDirectionArrow(ctx, b, px, py, TILE_SIZE);
  }

  drawConveyor(ctx, b, px, py) {
    const dir = DIR[b.direction];
    const cx = px + TILE_SIZE/2;
    const cy = py + TILE_SIZE/2;

    // Detect if this is a corner piece (input from different direction)
    let isCorner = false;
    let inputDir = null;
    for (const [dname, dv] of Object.entries(DIR)) {
      const nx = b.x - dv.x; // look backwards from each direction
      const ny = b.y - dv.y;
      const neighbor = this.world.getBuilding(nx, ny);
      if (neighbor && !neighbor.ref && (neighbor.type === 'conveyor' || neighbor.type === 'splitter' || neighbor.type === 'merger' || neighbor.type === 'filter_splitter')) {
        if (neighbor.direction === dname && dname !== b.direction) {
          isCorner = true;
          inputDir = dname;
          break;
        }
      }
    }

    // Belt track (darker inner area)
    const trackW = TILE_SIZE * 0.6;
    if (dir.x !== 0) {
      ctx.fillStyle = 'rgba(30,30,50,0.5)';
      ctx.fillRect(px, cy - trackW/2, TILE_SIZE, trackW);
      // Track edges
      ctx.strokeStyle = 'rgba(80,80,120,0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px, cy - trackW/2); ctx.lineTo(px + TILE_SIZE, cy - trackW/2);
      ctx.moveTo(px, cy + trackW/2); ctx.lineTo(px + TILE_SIZE, cy + trackW/2);
      ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(30,30,50,0.5)';
      ctx.fillRect(cx - trackW/2, py, trackW, TILE_SIZE);
      ctx.strokeStyle = 'rgba(80,80,120,0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - trackW/2, py); ctx.lineTo(cx - trackW/2, py + TILE_SIZE);
      ctx.moveTo(cx + trackW/2, py); ctx.lineTo(cx + trackW/2, py + TILE_SIZE);
      ctx.stroke();
    }

    // Corner piece: draw additional input track
    if (isCorner && inputDir) {
      const idir = DIR[inputDir];
      ctx.fillStyle = 'rgba(30,30,50,0.5)';
      if (idir.x !== 0) {
        ctx.fillRect(px, cy - trackW/2, TILE_SIZE, trackW);
      } else {
        ctx.fillRect(cx - trackW/2, py, trackW, TILE_SIZE);
      }
      // Corner dot
      ctx.fillStyle = 'rgba(80,80,120,0.4)';
      ctx.beginPath();
      ctx.arc(cx, cy, trackW/3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Animated chevrons (direction indicators)
    const speed = this.completedResearch.has('faster_belts') ? CONVEYOR_SPEED * 1.5 : CONVEYOR_SPEED;
    const offset = (this.totalTime * speed * TILE_SIZE) % 16;

    ctx.save();
    ctx.beginPath();
    ctx.rect(px + 1, py + 1, TILE_SIZE - 2, TILE_SIZE - 2);
    ctx.clip();

    ctx.strokeStyle = 'rgba(255,255,255,0.15)';
    ctx.lineWidth = 1;

    if (dir.x !== 0) {
      for (let i = -1; i < 4; i++) {
        const lx = px + i * 16 + (dir.x > 0 ? offset : -offset);
        // Chevron shape >>
        ctx.beginPath();
        ctx.moveTo(lx, cy - 6);
        ctx.lineTo(lx + 4 * dir.x, cy);
        ctx.lineTo(lx, cy + 6);
        ctx.stroke();
      }
    } else {
      for (let i = -1; i < 4; i++) {
        const ly = py + i * 16 + (dir.y > 0 ? offset : -offset);
        ctx.beginPath();
        ctx.moveTo(cx - 6, ly);
        ctx.lineTo(cx, ly + 4 * dir.y);
        ctx.lineTo(cx + 6, ly);
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  drawSplitter(ctx, b, px, py) {
    ctx.font = 'bold 14px monospace';
    ctx.fillStyle = '#aaa';
    ctx.textAlign = 'center';
    ctx.fillText('Y', px + TILE_SIZE/2, py + TILE_SIZE/2 + 5);
    ctx.textAlign = 'left';
    this.drawDirectionArrow(ctx, b, px, py, TILE_SIZE);
  }

  drawMerger(ctx, b, px, py) {
    ctx.font = 'bold 14px monospace';
    ctx.fillStyle = '#aaa';
    ctx.textAlign = 'center';
    ctx.fillText('M', px + TILE_SIZE/2, py + TILE_SIZE/2 + 5);
    ctx.textAlign = 'left';
    this.drawDirectionArrow(ctx, b, px, py, TILE_SIZE);
  }

  drawUndergroundBelt(ctx, b, px, py) {
    ctx.fillStyle = b.isEntrance ? '#446' : '#664';
    ctx.fillRect(px + 6, py + 6, TILE_SIZE - 12, TILE_SIZE - 12);

    ctx.font = 'bold 12px monospace';
    ctx.fillStyle = '#aaa';
    ctx.textAlign = 'center';
    ctx.fillText(b.isEntrance ? 'IN' : 'OUT', px + TILE_SIZE/2, py + TILE_SIZE/2 + 4);
    ctx.textAlign = 'left';

    if (b.paired) {
      ctx.fillStyle = '#4a4';
      ctx.beginPath();
      ctx.arc(px + TILE_SIZE - 8, py + 8, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    this.drawDirectionArrow(ctx, b, px, py, TILE_SIZE);
  }

  drawMachine(ctx, b, px, py, size) {
    // Machine icon with type-specific styling
    const icon = BUILDINGS[b.type].icon;
    ctx.font = `bold ${size/3}px monospace`;
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.textAlign = 'center';
    ctx.fillText(icon, px + size/2, py + size/2 - 2);
    ctx.textAlign = 'left';

    // Type-specific decorations
    if (b.type === 'furnace' && b.processing) {
      // Flame flicker effect
      const t = this.totalTime;
      for (let i = 0; i < 3; i++) {
        const fx = px + size * 0.3 + Math.sin(t * 5 + i * 2) * 8;
        const fy = py + size * 0.6 + Math.cos(t * 4 + i) * 4;
        const fsize = 3 + Math.sin(t * 6 + i) * 2;
        ctx.fillStyle = i === 0 ? '#ff6622' : i === 1 ? '#ffaa44' : '#ffdd88';
        ctx.globalAlpha = 0.5 + Math.sin(t * 8 + i) * 0.3;
        ctx.beginPath();
        ctx.arc(fx, fy, fsize, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    if (b.type === 'refinery' && b.processing) {
      // Bubbling effect
      const t = this.totalTime;
      for (let i = 0; i < 4; i++) {
        const bx = px + size * 0.3 + (i % 2) * size * 0.4;
        const by = py + size * 0.7 - ((t * 20 + i * 15) % (size * 0.5));
        ctx.fillStyle = '#88ff88';
        ctx.globalAlpha = 0.3;
        ctx.beginPath();
        ctx.arc(bx, by, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    if (b.type === 'synthesizer' && b.processing) {
      // Energy arc effect
      const t = this.totalTime;
      ctx.strokeStyle = '#bb88ff';
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.4 + Math.sin(t * 6) * 0.3;
      ctx.beginPath();
      const cx = px + size/2, cy = py + size/2;
      const r = size * 0.3;
      for (let a = 0; a < Math.PI * 2; a += 0.3) {
        const wobble = Math.sin(t * 10 + a * 3) * 4;
        const rx = cx + Math.cos(a + t * 2) * (r + wobble);
        const ry = cy + Math.sin(a + t * 2) * (r + wobble);
        if (a === 0) ctx.moveTo(rx, ry);
        else ctx.lineTo(rx, ry);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // Processing progress bar with rounded corners
    if (b.processing) {
      const processTime = MACHINE_PROCESS_TIME * (this.completedResearch.has('faster_machines') ? 0.6 : 1) * (b.type === 'synthesizer' ? 1.5 : 1);
      const pct = b.processTimer / processTime;
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.beginPath();
      ctx.roundRect(px + 4, py + size - 12, size - 8, 8, 2);
      ctx.fill();
      const barColor = ITEMS[b.currentRecipe?.output]?.color || '#4f4';
      ctx.fillStyle = barColor;
      ctx.beginPath();
      ctx.roundRect(px + 4, py + size - 12, Math.max(4, (size - 8) * pct), 8, 2);
      ctx.fill();
      // Glow on progress bar
      ctx.fillStyle = barColor + '44';
      ctx.fillRect(px + 4, py + size - 14, (size - 8) * pct, 12);
    }

    // Input buffer indicators
    for (let i = 0; i < b.inputBuffer.length; i++) {
      this.drawItem(ctx, b.inputBuffer[i], px + 8 + i * 14, py + 8);
    }

    // Output item
    if (b.outputBuffer && !b.processing) {
      this.drawItem(ctx, b.outputBuffer, px + size/2, py + size/2 + 10);
    }

    // Recipe label (when zoomed in enough)
    if (this.camera.zoom >= 0.7) {
      const labelText = b.lockedRecipe ? ITEMS[b.lockedRecipe]?.name :
                        b.processing && b.currentRecipe ? ITEMS[b.currentRecipe.output]?.name : null;
      if (labelText) {
        ctx.font = '9px "Segoe UI", sans-serif';
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.textAlign = 'center';
        ctx.fillText(labelText, px + size/2, py + 18);
        ctx.textAlign = 'left';
      }
    }

    // Direction arrow
    this.drawDirectionArrow(ctx, b, px, py, size);
  }

  drawStorage(ctx, b, px, py) {
    ctx.font = 'bold 14px monospace';
    ctx.fillStyle = '#aaa';
    ctx.textAlign = 'center';
    ctx.fillText('B', px + TILE_SIZE/2, py + TILE_SIZE/2 - 2);

    // Count
    ctx.font = '10px monospace';
    ctx.fillText(`${b.storedCount}`, px + TILE_SIZE/2, py + TILE_SIZE/2 + 12);
    ctx.textAlign = 'left';

    this.drawDirectionArrow(ctx, b, px, py, TILE_SIZE);
  }

  drawResearchLab(ctx, b, px, py, size) {
    ctx.font = `bold ${size/3}px monospace`;
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.textAlign = 'center';
    ctx.fillText('L', px + size/2, py + size/2);
    ctx.textAlign = 'left';

    if (b.processing) {
      const processTime = MACHINE_PROCESS_TIME * (this.completedResearch.has('faster_machines') ? 0.6 : 1);
      const pct = b.processTimer / processTime;
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.fillRect(px + 4, py + size - 10, size - 8, 6);
      ctx.fillStyle = '#48f';
      ctx.fillRect(px + 4, py + size - 10, (size - 8) * pct, 6);
    }

    for (let i = 0; i < b.inputBuffer.length; i++) {
      this.drawItem(ctx, b.inputBuffer[i], px + 8 + i * 14, py + 8);
    }
  }

  drawInfiniteWell(ctx, b, px, py) {
    const tile = this.world.getTile(b.x, b.y);
    const resColor = tile && tile.resource ? ITEMS[tile.resource]?.color || '#4af' : '#4af';

    // Pulsing infinity ring
    const pulse = Math.sin(this.totalTime * 2) * 0.3 + 0.7;
    ctx.strokeStyle = resColor;
    ctx.lineWidth = 2;
    ctx.globalAlpha = pulse;
    ctx.beginPath();
    ctx.arc(px + TILE_SIZE/2, py + TILE_SIZE/2, 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(px + TILE_SIZE/2, py + TILE_SIZE/2, 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Infinity symbol
    ctx.font = 'bold 16px sans-serif';
    ctx.fillStyle = resColor;
    ctx.textAlign = 'center';
    ctx.fillText('∞', px + TILE_SIZE/2, py + TILE_SIZE/2 + 6);
    ctx.textAlign = 'left';

    this.drawDirectionArrow(ctx, b, px, py, TILE_SIZE);
  }

  drawInserter(ctx, b, px, py) {
    const dir = DIR[b.direction];
    const cx = px + TILE_SIZE/2;
    const cy = py + TILE_SIZE/2;

    // Arm animation
    const phase = b.swingPhase || 0;
    const armAngle = Math.atan2(dir.y, dir.x);
    const swingOffset = phase > 0 ? Math.sin(this.totalTime * 8) * 0.3 : 0;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(armAngle + swingOffset);

    // Base circle
    ctx.fillStyle = '#556633';
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();

    // Arm
    ctx.strokeStyle = '#88aa44';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-8, 0);
    ctx.lineTo(12, 0);
    ctx.stroke();

    // Grabber
    ctx.strokeStyle = '#aacc66';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(12, -4);
    ctx.lineTo(15, 0);
    ctx.lineTo(12, 4);
    ctx.stroke();

    ctx.restore();

    // Show held item
    if (b.heldItem) {
      this.drawItem(ctx, b.heldItem, cx + dir.x * 6, cy + dir.y * 6);
    }

    this.drawDirectionArrow(ctx, b, px, py, TILE_SIZE);
  }

  drawFilterSplitter(ctx, b, px, py) {
    // V shape icon
    ctx.font = 'bold 14px monospace';
    ctx.fillStyle = '#aac';
    ctx.textAlign = 'center';
    ctx.fillText('V', px + TILE_SIZE/2, py + TILE_SIZE/2 + 5);
    ctx.textAlign = 'left';

    // Show filter item if set
    if (b.filterItem) {
      this.drawItem(ctx, b.filterItem, px + TILE_SIZE - 8, py + 8);
    }

    this.drawDirectionArrow(ctx, b, px, py, TILE_SIZE);
  }

  drawDirectionArrow(ctx, b, px, py, size) {
    const dir = DIR[b.direction];
    const cx = px + size/2;
    const cy = py + size/2;

    ctx.strokeStyle = 'rgba(255,255,255,0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();

    const len = size * 0.3;
    const ex = cx + dir.x * len;
    const ey = cy + dir.y * len;
    ctx.moveTo(cx, cy);
    ctx.lineTo(ex, ey);

    // Arrowhead
    const angle = Math.atan2(dir.y, dir.x);
    const headLen = 6;
    ctx.lineTo(ex - Math.cos(angle - 0.5) * headLen, ey - Math.sin(angle - 0.5) * headLen);
    ctx.moveTo(ex, ey);
    ctx.lineTo(ex - Math.cos(angle + 0.5) * headLen, ey - Math.sin(angle + 0.5) * headLen);
    ctx.stroke();
  }

  drawItem(ctx, itemId, x, y) {
    const item = ITEMS[itemId];
    if (!item) return;
    const r = ITEM_SIZE / 2;

    // Glow
    ctx.fillStyle = item.color + '33';
    ctx.beginPath();
    ctx.arc(x, y, r + 2, 0, Math.PI * 2);
    ctx.fill();

    // Main circle with gradient
    const igr = ctx.createRadialGradient(x - 1, y - 1, 0, x, y, r);
    igr.addColorStop(0, this.lightenColor(item.color, 1.4));
    igr.addColorStop(0.7, item.color);
    igr.addColorStop(1, this.darkenColor(item.color, 0.6));
    ctx.fillStyle = igr;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    // Specular highlight
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.beginPath();
    ctx.arc(x - 1, y - 1.5, r * 0.4, 0, Math.PI * 2);
    ctx.fill();

    // Tier shape marker (accessibility: not just color)
    if (item.tier >= 2 && this.camera?.zoom >= 1.0) {
      ctx.strokeStyle = 'rgba(255,255,255,0.4)';
      ctx.lineWidth = 0.8;
      if (item.tier === 2) {
        // Diamond
        ctx.beginPath();
        ctx.moveTo(x, y-2); ctx.lineTo(x+2, y); ctx.lineTo(x, y+2); ctx.lineTo(x-2, y);
        ctx.closePath(); ctx.stroke();
      } else if (item.tier === 3) {
        // Triangle
        ctx.beginPath();
        ctx.moveTo(x, y-2.5); ctx.lineTo(x+2.5, y+1.5); ctx.lineTo(x-2.5, y+1.5);
        ctx.closePath(); ctx.stroke();
      } else if (item.tier >= 4) {
        // Star
        ctx.beginPath();
        ctx.moveTo(x, y-2.5); ctx.lineTo(x+1, y-0.5); ctx.lineTo(x+2.5, y);
        ctx.lineTo(x+1, y+0.5); ctx.moveTo(x, y+2.5); ctx.lineTo(x-1, y+0.5);
        ctx.lineTo(x-2.5, y); ctx.lineTo(x-1, y-0.5); ctx.lineTo(x, y-2.5);
        ctx.stroke();
      }
    }
  }

  darkenColor(hex, factor) {
    const r = parseInt(hex.slice(1,3), 16);
    const g = parseInt(hex.slice(3,5), 16);
    const b = parseInt(hex.slice(5,7), 16);
    return `rgb(${Math.floor(r*factor)},${Math.floor(g*factor)},${Math.floor(b*factor)})`;
  }

  lightenColor(hex, factor) {
    const r = Math.min(255, parseInt(hex.slice(1,3), 16) * factor);
    const g = Math.min(255, parseInt(hex.slice(3,5), 16) * factor);
    const b = Math.min(255, parseInt(hex.slice(5,7), 16) * factor);
    return `rgb(${Math.floor(r)},${Math.floor(g)},${Math.floor(b)})`;
  }

  drawBuildPreview(ctx) {
    const def = BUILDINGS[this.selectedBuilding];
    const size = def.size || 1;
    const tx = this.mouseTileX;
    const ty = this.mouseTileY;

    const canPlace = this.world.canPlace(tx, ty, size);
    const onResource = (this.selectedBuilding === 'extractor' || this.selectedBuilding === 'infinite_well')
      ? (this.world.getTile(tx, ty)?.resource != null)
      : true;

    const valid = canPlace && onResource;

    ctx.globalAlpha = 0.6;
    // Highlight area
    ctx.fillStyle = valid ? 'rgba(80,120,255,0.2)' : 'rgba(255,50,50,0.25)';
    ctx.fillRect(tx * TILE_SIZE, ty * TILE_SIZE, size * TILE_SIZE, size * TILE_SIZE);

    // Ghost building
    ctx.fillStyle = def.color;
    ctx.globalAlpha = valid ? 0.6 : 0.3;
    ctx.beginPath();
    ctx.roundRect(tx * TILE_SIZE + 2, ty * TILE_SIZE + 2, size * TILE_SIZE - 4, size * TILE_SIZE - 4, 3);
    ctx.fill();

    // Building icon
    ctx.font = `bold ${size * TILE_SIZE / 3}px monospace`;
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.textAlign = 'center';
    ctx.fillText(def.icon, tx * TILE_SIZE + size * TILE_SIZE / 2, ty * TILE_SIZE + size * TILE_SIZE / 2 + size * 4);
    ctx.textAlign = 'left';

    // For extractors: show resource info on preview tile
    if ((this.selectedBuilding === 'extractor' || this.selectedBuilding === 'infinite_well') && valid) {
      const tile = this.world.getTile(tx, ty);
      if (tile && tile.resource) {
        ctx.font = '10px "Segoe UI", sans-serif';
        ctx.fillStyle = ITEMS[tile.resource]?.color || '#fff';
        ctx.textAlign = 'center';
        ctx.fillText(`${ITEMS[tile.resource]?.name}: ${tile.amount}`, tx * TILE_SIZE + TILE_SIZE/2, ty * TILE_SIZE - 4);
        ctx.textAlign = 'left';
      }
    }

    // Border
    ctx.strokeStyle = valid ? 'rgba(100,150,255,0.6)' : 'rgba(255,50,50,0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(tx * TILE_SIZE + 1, ty * TILE_SIZE + 1, size * TILE_SIZE - 2, size * TILE_SIZE - 2, 3);
    ctx.stroke();

    // Direction arrow on preview
    const dir = DIR[this.buildDirection];
    const cx = tx * TILE_SIZE + size * TILE_SIZE / 2;
    const cy = ty * TILE_SIZE + size * TILE_SIZE / 2;
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    const len = size * TILE_SIZE * 0.3;
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + dir.x * len, cy + dir.y * len);
    ctx.stroke();

    ctx.globalAlpha = 1;
  }

  // ============================================================
  // MINIMAP
  // ============================================================
  drawMinimap() {
    if (!this.minimapDirty) return;
    this.minimapDirty = false;

    const mctx = this.minimapCtx;
    const mw = 180;
    const mh = 180;
    const scaleX = mw / WORLD_WIDTH;
    const scaleY = mh / WORLD_HEIGHT;

    mctx.fillStyle = '#111122';
    mctx.fillRect(0, 0, mw, mh);

    // Draw resource patches
    const isHeatmap = this.minimapMode === 'heatmap';
    for (let y = 0; y < WORLD_HEIGHT; y += 2) {
      for (let x = 0; x < WORLD_WIDTH; x += 2) {
        const tile = this.world.getTile(x, y);
        if (tile && tile.resource && tile.amount > 0) {
          if (isHeatmap) {
            // Heatmap: brightness = remaining amount
            const intensity = Math.min(1, tile.amount / 3000);
            const r = Math.floor(intensity * 255);
            const g = Math.floor(intensity * 100);
            mctx.fillStyle = `rgb(${r},${g},0)`;
            mctx.globalAlpha = 0.7;
          } else {
            mctx.fillStyle = RESOURCE_COLORS[tile.resource].deposit;
            mctx.globalAlpha = 0.4;
          }
          mctx.fillRect(x * scaleX, y * scaleY, 2 * scaleX, 2 * scaleY);
        }
      }
    }
    mctx.globalAlpha = 1;

    // Minimap mode label
    if (isHeatmap) {
      mctx.font = '8px sans-serif';
      mctx.fillStyle = '#fa0';
      mctx.textAlign = 'center';
      mctx.fillText('HEATMAP', mw/2, 10);
      mctx.textAlign = 'left';
    }

    // Draw buildings
    for (const b of this.buildings) {
      mctx.fillStyle = BUILDINGS[b.type]?.color || '#888';
      mctx.fillRect(b.x * scaleX, b.y * scaleY, Math.max(1, (b.size||1) * scaleX), Math.max(1, (b.size||1) * scaleY));
    }

    // Draw bookmarks
    if (this.bookmarks) {
      for (let i = 0; i < this.bookmarks.length; i++) {
        const bm = this.bookmarks[i];
        if (bm) {
          const bmx = (bm.x / TILE_SIZE) * scaleX;
          const bmy = (bm.y / TILE_SIZE) * scaleY;
          mctx.fillStyle = '#fd0';
          mctx.font = 'bold 8px sans-serif';
          mctx.textAlign = 'center';
          mctx.fillText(`${i + 1}`, bmx, bmy + 3);
          mctx.textAlign = 'left';
        }
      }
    }

    // Draw viewport rectangle
    const bounds = this.camera.getVisibleBounds();
    mctx.strokeStyle = '#fff';
    mctx.lineWidth = 1;
    mctx.strokeRect(
      bounds.left * scaleX,
      bounds.top * scaleY,
      (bounds.right - bounds.left) * scaleX,
      (bounds.bottom - bounds.top) * scaleY
    );
  }

  // ============================================================
  // CONTRACTS SYSTEM - repeatable production challenges
  // ============================================================
  generateContract() {
    // Mix of tiers: 40% easy (0-1), 35% medium (1-2), 25% hard (2+)
    const maxTier = Math.min(4, Math.floor(this.stats.researchCompleted / 5));
    const roll = Math.random();
    let targetTier;
    if (roll < 0.4) targetTier = Math.min(1, maxTier);
    else if (roll < 0.75) targetTier = Math.min(2, maxTier);
    else targetTier = maxTier;

    const items = Object.entries(ITEMS).filter(([k, v]) => v.tier === targetTier);
    if (items.length === 0) return null;

    const [itemId, itemDef] = items[Math.floor(Math.random() * items.length)];
    const baseAmount = [20, 15, 10, 8, 5, 3][itemDef.tier] || 10;
    const amount = baseAmount + Math.floor(Math.random() * baseAmount);
    const timeLimit = 180 + itemDef.tier * 90 + Math.floor(Math.random() * 120);

    // Reward: items from same or higher tier
    const rewardTier = Math.min(5, itemDef.tier + 1);
    const rewardItems = Object.entries(ITEMS).filter(([k, v]) => v.tier === rewardTier);
    const [rewardId] = rewardItems.length > 0
      ? rewardItems[Math.floor(Math.random() * rewardItems.length)]
      : [itemId];
    const rewardAmount = Math.max(1, Math.ceil(amount / (itemDef.tier + 2)));

    return {
      id: Date.now(),
      itemId,
      itemName: itemDef.name,
      amount,
      timeLimit,
      timeRemaining: timeLimit,
      produced: 0,
      rewardId,
      rewardName: ITEMS[rewardId]?.name || rewardId,
      rewardAmount,
      active: false,
      completed: false,
      failed: false,
    };
  }

  startContract(contract) {
    contract.active = true;
    contract.produced = 0;
    contract.timeRemaining = contract.timeLimit;
    this.notifications.add(`Contract started: ${contract.amount}x ${contract.itemName}`, '#4af');
  }

  updateContracts(dt) {
    if (!this.contracts) return;
    for (const c of this.contracts) {
      if (!c.active || c.completed || c.failed) continue;
      c.timeRemaining -= dt;
      if (c.timeRemaining <= 0) {
        c.failed = true;
        c.active = false;
        this.notifications.add(`Contract failed: ${c.itemName}`, '#f66');
      } else if (c.produced >= c.amount) {
        c.completed = true;
        c.active = false;
        this.inventory[c.rewardId] = (this.inventory[c.rewardId] || 0) + c.rewardAmount;
        this.audio.play('contract');
        this.notifications.add(`Contract complete! +${c.rewardAmount} ${c.rewardName}`, '#4f4');
        this.stats.contractsCompleted = (this.stats.contractsCompleted || 0) + 1;
        this.updateResourceDisplay();
      }
    }

    // Clean up completed/failed contracts after a delay
    this.contracts = this.contracts.filter(c => {
      if (c.failed) return false;
      if (c.completed) {
        c._completedTimer = (c._completedTimer || 3) - dt;
        return c._completedTimer > 0; // Show "Completed!" for 3 seconds
      }
      return true;
    });
    while (this.contracts.length < 3) {
      const newContract = this.generateContract();
      if (newContract) this.contracts.push(newContract);
      else break;
    }
  }

  recordProductionForContracts(itemId) {
    if (!this.contracts) return;
    for (const c of this.contracts) {
      if (c.active && !c.completed && !c.failed && c.itemId === itemId) {
        c.produced++;
      }
    }
  }

  // ============================================================
  // SAVE / LOAD
  // ============================================================
  saveGame() {
    const save = {
      version: 1,
      seed: this.world.seed,
      inventory: this.inventory,
      completedResearch: [...this.completedResearch],
      researchProgress: this.researchProgress,
      activeResearch: this.activeResearch,
      achievementsEarned: [...this.achievementsEarned],
      stats: this.stats,
      totalTime: this.totalTime,
      camera: { x: this.camera.x, y: this.camera.y, zoom: this.camera.targetZoom },
      buildings: this.buildings.map(b => ({
        type: b.type,
        x: b.x,
        y: b.y,
        size: b.size,
        direction: b.direction,
        inputBuffer: b.inputBuffer,
        outputBuffer: b.outputBuffer,
        processTimer: b.processTimer,
        processing: b.processing,
        currentRecipe: b.currentRecipe,
        extractTimer: b.extractTimer,
        stored: b.stored,
        storedCount: b.storedCount,
        splitToggle: b.splitToggle,
        paired: b.paired,
        pairX: b.pairX,
        pairY: b.pairY,
        isEntrance: b.isEntrance,
        researchOutput: b.researchOutput,
      })),
      // Save tile amounts (for depleted resources)
      tileAmounts: this.world.tiles.reduce((acc, tile, i) => {
        if (tile && tile.resource) {
          acc[i] = tile.amount;
        }
        return acc;
      }, {}),
    };

    try {
      localStorage.setItem('elemental_forge_save', JSON.stringify(save));
    } catch(e) {
      console.error('Save failed:', e);
    }
  }

  loadGame() {
    try {
      const data = localStorage.getItem('elemental_forge_save');
      if (!data) return;

      const save = JSON.parse(data);
      if (save.version < 1) return;

      // Restore world with same seed
      this.world = new World(WORLD_WIDTH, WORLD_HEIGHT, save.seed);

      // Restore tile amounts
      if (save.tileAmounts) {
        for (const [idx, amount] of Object.entries(save.tileAmounts)) {
          if (this.world.tiles[idx]) {
            this.world.tiles[idx].amount = amount;
          }
        }
      }

      // Restore state
      this.inventory = save.inventory || {};
      this.completedResearch = new Set(save.completedResearch || []);
      this.researchProgress = save.researchProgress || {};
      this.activeResearch = save.activeResearch;
      this.achievementsEarned = new Set(save.achievementsEarned || []);
      this.stats = save.stats || this.stats;
      this.totalTime = save.totalTime || 0;

      // Restore camera
      if (save.camera) {
        this.camera.x = save.camera.x;
        this.camera.y = save.camera.y;
        this.camera.zoom = save.camera.zoom;
        this.camera.targetZoom = save.camera.zoom;
      }

      // Restore buildings
      this.buildings = [];
      for (const bs of (save.buildings || [])) {
        const building = { ...bs };
        this.world.setBuilding(bs.x, bs.y, building);
        this.buildings.push(building);
      }

      this.updateBuildPanel();
      this.updateResourceDisplay();
      this.minimapDirty = true;

      this.notifications.add('Game loaded!', '#4f4');
    } catch(e) {
      console.error('Load failed:', e);
    }
  }

  // ============================================================
  // GAME LOOP
  // ============================================================
  gameLoop(time) {
    const dt = Math.min((time - this.lastTime) / 1000, 0.1); // cap at 100ms
    this.lastTime = time;
    this.lastRawDt = dt;
    this.frame++;

    // FPS counter
    this.fpsCounter++;
    this.fpsTime += dt;
    if (this.fpsTime >= 1) {
      this.fps = this.fpsCounter;
      this.fpsCounter = 0;
      this.fpsTime = 0;
    }

    // Update
    this.update(dt);

    // Render
    this.render();

    // Minimap
    this.drawMinimap();

    // Update side panel periodically
    if (this.sidePanel.visible && this.frame % 15 === 0) {
      this.updateSidePanel();
    }

    // Update resource display periodically
    if (this.frame % 30 === 0) {
      this.updateResourceDisplay();
    }

    requestAnimationFrame((t) => this.gameLoop(t));
  }
}

// ============================================================
// MILESTONE REWARDS - permanent bonuses at production milestones
// ============================================================
const MILESTONES = [
  { items: 100,    reward: 'Production +10%', effect: { speedBonus: 0.1 } },
  { items: 500,    reward: 'Extraction +15%', effect: { extractBonus: 0.15 } },
  { items: 1000,   reward: 'Belt Speed +20%', effect: { beltBonus: 0.2 } },
  { items: 2500,   reward: 'Production +20%', effect: { speedBonus: 0.2 } },
  { items: 5000,   reward: 'All Speeds +15%', effect: { allBonus: 0.15 } },
  { items: 10000,  reward: 'Production +30%', effect: { speedBonus: 0.3 } },
  { items: 25000,  reward: 'Extraction +30%', effect: { extractBonus: 0.3 } },
  { items: 50000,  reward: 'All Speeds +25%', effect: { allBonus: 0.25 } },
  { items: 100000, reward: 'MEGA BONUS: All +50%', effect: { allBonus: 0.5 } },
  { items: 250000, reward: 'ULTRA: All +100%', effect: { allBonus: 1.0 } },
];

// ============================================================
// DAILY CHALLENGE - same seed every day, compete for best time
// ============================================================
function getDailySeed() {
  const d = new Date();
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}

function getDailyGoal() {
  const goals = [
    { desc: 'Produce 20 Mud', check: g => (g.productionCounts?.mud || 0) >= 20 },
    { desc: 'Produce 20 Lightning', check: g => (g.productionCounts?.lightning || 0) >= 20 },
    { desc: 'Produce 10 Crystal', check: g => (g.productionCounts?.crystal || 0) >= 10 },
    { desc: 'Extract 500 elements', check: g => g.stats.itemsExtracted >= 500 },
    { desc: 'Craft 200 items', check: g => g.stats.itemsCrafted >= 200 },
    { desc: 'Research 3 technologies', check: g => g.stats.researchCompleted >= 3 },
    { desc: 'Place 50 buildings', check: g => g.stats.buildingsPlaced >= 50 },
  ];
  return goals[getDailySeed() % goals.length];
}

// ============================================================
// CHALLENGE MODES - special constraint runs for replayability
// ============================================================
const CHALLENGE_MODES = [
  { id: 'speedrun', name: 'Speed Run', desc: 'Reach Singularity as fast as possible', icon: '⚡',
    modifier: { gameSpeedMin: 1 }, goal: 'singularity', bestKey: 'best_speedrun' },
  { id: 'minimalist', name: 'Minimalist', desc: 'Reach Singularity with fewest buildings', icon: '📐',
    modifier: {}, goal: 'singularity', bestKey: 'best_minimalist', scoreType: 'buildings' },
  { id: 'no_research', name: 'Raw Power', desc: 'Produce 1000 items without researching', icon: '💪',
    modifier: { noResearch: true }, goal: 'items_1000', bestKey: 'best_noResearch' },
  { id: 'one_element', name: 'Purist', desc: 'Produce 500 items using only 2 extractors', icon: '🎯',
    modifier: { maxExtractors: 2 }, goal: 'items_500', bestKey: 'best_purist' },
  { id: 'marathon', name: 'Marathon', desc: 'Produce 50,000 items total', icon: '🏃',
    modifier: {}, goal: 'items_50000', bestKey: 'best_marathon' },
  { id: 'sandbox', name: 'Sandbox', desc: 'Unlimited resources, all research unlocked', icon: '🧪',
    modifier: { sandbox: true }, goal: 'none', bestKey: null },
];

// ============================================================
// GOALS / CHALLENGES SYSTEM
// ============================================================
const GOALS = [
  // Chapter 1: Getting Started
  { id: 'g1', name: 'First Extraction', desc: 'Place an Extractor on a resource deposit', chapter: 1,
    check: g => g.stats.itemsExtracted >= 1, reward: 'Tutorial: use 1-9 keys to select buildings, R to rotate' },
  { id: 'g2', name: 'Assembly Line', desc: 'Connect an Extractor to a Furnace with Conveyors', chapter: 1,
    check: g => g.stats.itemsCrafted >= 1, reward: 'Unlocks Goal Chapter 2' },
  { id: 'g3', name: 'Dual Elements', desc: 'Extract all 4 base elements', chapter: 1,
    check: g => ['terra','aqua','ignis','aether'].every(e => (g.inventory[e] || 0) > 0 || g.stats.itemsExtracted >= 4), reward: null },
  { id: 'g4', name: 'Compound Creator', desc: 'Produce 5 different tier 1 compounds', chapter: 1,
    check: g => {
      const t1 = ['steam','mud','dust','lightning','magma','frost'];
      return t1.filter(c => g.everProduced.has(c)).length >= 5;
    }, reward: null },

  // Chapter 2: Expansion
  { id: 'g5', name: 'Mass Production', desc: 'Have 50 items in inventory at once', chapter: 2,
    check: g => Object.values(g.inventory).reduce((a,b)=>a+b,0) >= 50, reward: null },
  { id: 'g6', name: 'Research Pioneer', desc: 'Complete Advanced Compounds research', chapter: 2,
    check: g => g.completedResearch.has('advanced_compounds'), reward: null },
  { id: 'g7', name: 'Refinery Online', desc: 'Produce your first tier 2 compound', chapter: 2,
    check: g => g.stats.highestTier >= 2, reward: null },
  { id: 'g8', name: 'Logistics Master', desc: 'Place 50 conveyor belts', chapter: 2,
    check: g => g.stats.beltsPlaced >= 50, reward: null },
  { id: 'g9', name: 'Speed Upgrade', desc: 'Research both Faster Extraction and Faster Belts', chapter: 2,
    check: g => g.completedResearch.has('faster_extractors') && g.completedResearch.has('faster_belts'), reward: null },

  // Chapter 3: Complexity
  { id: 'g10', name: 'Synthesis Breakthrough', desc: 'Research Synthesis and build a Synthesizer', chapter: 3,
    check: g => g.completedResearch.has('synthesis') && g.buildings.some(b => b.type === 'synthesizer'), reward: null },
  { id: 'g11', name: 'Production Chain', desc: 'Produce a tier 3 compound', chapter: 3,
    check: g => g.stats.highestTier >= 3, reward: null },
  { id: 'g12', name: 'Factory Complex', desc: 'Place 200 buildings total', chapter: 3,
    check: g => g.stats.buildingsPlaced >= 200, reward: null },
  { id: 'g13', name: 'All Tier 2', desc: 'Produce all tier 2 compounds at least once', chapter: 3,
    check: g => {
      const t2 = Object.entries(ITEMS).filter(([k,v]) => v.tier === 2).map(([k]) => k);
      return t2.every(c => g.everProduced.has(c));
    }, reward: null },

  // Chapter 4: Mastery
  { id: 'g14', name: 'Legendary Material', desc: 'Produce a tier 4 compound', chapter: 4,
    check: g => g.stats.highestTier >= 4, reward: null },
  { id: 'g15', name: 'Mega Factory', desc: 'Place 500 buildings and produce 5000 items', chapter: 4,
    check: g => g.stats.buildingsPlaced >= 500 && g.stats.itemsExtracted + g.stats.itemsCrafted >= 5000, reward: null },
  { id: 'g16', name: 'All Research', desc: 'Complete all research projects', chapter: 4,
    check: g => g.completedResearch.size >= Object.keys(RESEARCH_TREE).length, reward: null },

  // Chapter 5: Endgame
  { id: 'g17', name: 'The Singularity', desc: 'Create a Singularity - the ultimate material', chapter: 5,
    check: g => g.everProduced.has('singularity'), reward: 'You have mastered the elements. Congratulations!' },
  { id: 'g18', name: 'Mass Singularity', desc: 'Produce 10 Singularities', chapter: 5,
    check: g => (g.productionCounts.singularity || 0) >= 10, reward: null },
  { id: 'g19', name: 'Automation Master', desc: 'Produce 100,000 items total', chapter: 5,
    check: g => g.stats.itemsExtracted + g.stats.itemsCrafted >= 100000, reward: null },
  // Chapter 6: Post-Ascension
  { id: 'g20', name: 'Dark Matter', desc: 'Produce Dark Matter (Ascension 1+)', chapter: 6,
    check: g => g.everProduced && g.everProduced.has('dark_matter'), reward: null },
  { id: 'g21', name: 'Cosmic Dust', desc: 'Produce Cosmic Dust', chapter: 6,
    check: g => g.everProduced && g.everProduced.has('cosmic_dust'), reward: null },
  { id: 'g22', name: 'Omega Crystal', desc: 'Produce Omega Crystal (Ascension 2+)', chapter: 6,
    check: g => g.everProduced && g.everProduced.has('omega_crystal'), reward: null },
  { id: 'g23', name: 'Genesis Spark', desc: 'Create the Genesis Spark (Ascension 3+)', chapter: 6,
    check: g => g.everProduced && g.everProduced.has('genesis_spark'), reward: 'You have created the spark of creation. The universe bows to you.' },
  { id: 'g24', name: 'Ascension Master', desc: 'Reach Ascension Level 5', chapter: 6,
    check: g => (g.ascensionLevel || 0) >= 5, reward: null },
  { id: 'g25', name: 'Factory Titan', desc: 'Place 1000 buildings in a single run', chapter: 6,
    check: g => g.stats.buildingsPlaced >= 1000, reward: null },
  { id: 'g26', name: 'Perfectionist', desc: 'Complete all other goals', chapter: 6,
    check: g => g.completedGoals && g.completedGoals.size >= GOALS.length - 1, reward: 'You have completed Elemental Forge. Thank you for playing!' },
];

// ============================================================
// BLUEPRINT SYSTEM
// ============================================================
class BlueprintSystem {
  constructor(game) {
    this.game = game;
    this.blueprints = []; // saved blueprints
    this.clipboard = null; // current copy
    this.selecting = false;
    this.selectStart = null;
    this.selectEnd = null;
  }

  startSelect(tx, ty) {
    this.selecting = true;
    this.selectStart = { x: tx, y: ty };
    this.selectEnd = { x: tx, y: ty };
  }

  updateSelect(tx, ty) {
    if (this.selecting) {
      this.selectEnd = { x: tx, y: ty };
    }
  }

  endSelect() {
    if (!this.selecting) return;
    this.selecting = false;

    const x1 = Math.min(this.selectStart.x, this.selectEnd.x);
    const y1 = Math.min(this.selectStart.y, this.selectEnd.y);
    const x2 = Math.max(this.selectStart.x, this.selectEnd.x);
    const y2 = Math.max(this.selectStart.y, this.selectEnd.y);

    // Copy buildings in selection
    const buildings = [];
    const seen = new Set();
    for (let x = x1; x <= x2; x++) {
      for (let y = y1; y <= y2; y++) {
        let b = this.game.world.getBuilding(x, y);
        if (b && b.ref) {
          b = this.game.world.getBuilding(...b.ref.split(',').map(Number));
        }
        if (b && !seen.has(`${b.x},${b.y}`)) {
          seen.add(`${b.x},${b.y}`);
          buildings.push({
            type: b.type,
            dx: b.x - x1,
            dy: b.y - y1,
            direction: b.direction,
            size: b.size,
          });
        }
      }
    }

    if (buildings.length > 0) {
      this.clipboard = { buildings, width: x2 - x1 + 1, height: y2 - y1 + 1 };
      this.game.notifications.add(`Copied ${buildings.length} buildings to clipboard`, '#4af');
    }
  }

  paste(tx, ty) {
    if (!this.clipboard) return;
    let placed = 0;
    for (const bp of this.clipboard.buildings) {
      const bx = tx + bp.dx;
      const by = ty + bp.dy;
      const def = BUILDINGS[bp.type];
      const size = bp.size || def.size || 1;

      if (bx < 0 || by < 0 || bx + size > WORLD_WIDTH || by + size > WORLD_HEIGHT) continue;
      if (!this.game.world.canPlace(bx, by, size)) continue;

      // Check cost
      let canAfford = true;
      for (const [item, amount] of Object.entries(def.cost || {})) {
        if ((this.game.inventory[item] || 0) < amount) { canAfford = false; break; }
      }
      if (!canAfford) continue;

      // Check research
      if (def.research && !this.game.completedResearch.has(def.research)) continue;

      // Check extractor on resource
      if (bp.type === 'extractor') {
        const tile = this.game.world.getTile(bx, by);
        if (!tile || !tile.resource) continue;
      }

      // Pay cost
      for (const [item, amount] of Object.entries(def.cost || {})) {
        this.game.inventory[item] -= amount;
      }

      const building = {
        type: bp.type, x: bx, y: by, size: size,
        direction: bp.direction,
        inputBuffer: [], outputBuffer: null,
        processTimer: 0, processing: false, currentRecipe: null,
        extractTimer: 0, stored: {}, storedCount: 0,
        splitToggle: false, paired: false, pairX: null, pairY: null,
        isEntrance: true, researchOutput: 0,
      };

      this.game.world.setBuilding(bx, by, building);
      this.game.buildings.push(building);
      this.game.stats.buildingsPlaced++;
      if (bp.type === 'conveyor') this.game.stats.beltsPlaced++;
      placed++;
    }

    if (placed > 0) {
      this.game.audio.play('place');
      this.game.notifications.add(`Pasted ${placed} buildings`, '#4af');
      this.game.minimapDirty = true;
    }
  }

  saveBlueprintToSlot(name) {
    if (!this.clipboard) return;
    this.blueprints.push({ name, data: JSON.parse(JSON.stringify(this.clipboard)) });
    this.game.notifications.add(`Blueprint saved: ${name}`, '#4af');
  }

  loadBlueprintFromSlot(index) {
    if (index >= 0 && index < this.blueprints.length) {
      this.clipboard = JSON.parse(JSON.stringify(this.blueprints[index].data));
      this.game.notifications.add(`Blueprint loaded: ${this.blueprints[index].name}`, '#4af');
    }
  }

  getSelectionBounds() {
    if (!this.selecting) return null;
    return {
      x1: Math.min(this.selectStart.x, this.selectEnd.x),
      y1: Math.min(this.selectStart.y, this.selectEnd.y),
      x2: Math.max(this.selectStart.x, this.selectEnd.x),
      y2: Math.max(this.selectStart.y, this.selectEnd.y),
    };
  }
}

// ============================================================
// PRODUCTION STATISTICS TRACKER
// ============================================================
class ProductionTracker {
  constructor() {
    this.history = [];
    this.rates = {};
    this.lastCalcTime = 0;
    this.windowSize = 60;
    this.rateSnapshots = []; // total rate per minute over time (for chart)
  }

  record(item, type) {
    this.history.push({ time: performance.now() / 1000, item, type });
    // Hard cap to prevent memory issues in long sessions
    if (this.history.length > 5000) {
      this.history = this.history.slice(-3000);
    }
  }

  calculate() {
    const now = performance.now() / 1000;
    if (now - this.lastCalcTime < 1) return; // only calc once per second
    this.lastCalcTime = now;

    const cutoff = now - this.windowSize;

    // Remove old entries
    while (this.history.length > 0 && this.history[0].time < cutoff) {
      this.history.shift();
    }

    // Calculate rates
    this.rates = {};
    for (const entry of this.history) {
      this.rates[entry.item] = (this.rates[entry.item] || 0) + 1;
    }

    // Convert to per-minute
    for (const key of Object.keys(this.rates)) {
      this.rates[key] = Math.round(this.rates[key] * 60 / this.windowSize * 10) / 10;
    }

    // Save rate snapshot for chart (every 10 seconds)
    const totalRate = this.getTotalRate();
    if (this.rateSnapshots.length === 0 || now - (this.rateSnapshots[this.rateSnapshots.length-1]?.t || 0) > 10) {
      this.rateSnapshots.push({ t: now, r: totalRate });
      if (this.rateSnapshots.length > 60) this.rateSnapshots.shift(); // keep 10 minutes
    }
  }

  getRate(item) {
    return this.rates[item] || 0;
  }

  getTotalRate() {
    return Object.values(this.rates).reduce((a, b) => a + b, 0);
  }
}

// ============================================================
// TUTORIAL SYSTEM
// ============================================================
const TUTORIAL_STEPS = [
  {
    id: 'welcome',
    title: 'Welcome to Elemental Forge!',
    text: 'You are an alchemist in a pocket dimension rich with elemental energy.\nYour goal: automate the extraction and combination of elements to create the ultimate material - the Singularity.',
    trigger: () => true,
  },
  {
    id: 'place_extractor',
    title: 'Step 1: Extract Elements',
    text: 'Press 1 to select the Extractor, then click on a colored deposit.\nLook for colored patches: brown=Terra, blue=Aqua, red=Ignis, cyan=Aether.\nPress R to set output direction before placing.',
    trigger: g => g.stats.buildingsPlaced === 0,
  },
  {
    id: 'place_conveyor',
    title: 'Step 2: Transport',
    text: 'Press 2 for Conveyor Belts. Click and drag to place a line.\nDirection auto-adjusts to your drag direction!\nConnect the Extractor output to where you want items to go.',
    trigger: g => g.stats.itemsExtracted >= 1 && g.stats.beltsPlaced === 0,
  },
  {
    id: 'place_furnace',
    title: 'Step 3: Combine Elements',
    text: 'Press 6 for a Furnace (2x2). Feed 2 different elements via conveyors.\nExample: Terra + Aqua = Mud, Ignis + Aether = Lightning.\nClick a placed Furnace to see all recipes and lock to one.',
    trigger: g => g.stats.beltsPlaced >= 3 && g.stats.itemsCrafted === 0,
  },
  {
    id: 'research_intro',
    title: 'Step 4: Research',
    text: 'Press T to open the Research panel.\nClick a research node to invest items from your inventory.\nResearch unlocks new buildings, recipes, and upgrades!',
    trigger: g => g.stats.itemsCrafted >= 5 && g.stats.researchCompleted === 0,
  },
  {
    id: 'tutorial_done',
    title: 'You\'re Ready!',
    text: 'Tips:\n- WASD to move camera, scroll to zoom, right-click to remove\n- Shift+drag to copy buildings, Ctrl+V to paste, Ctrl+Z to undo\n- E for Encyclopedia, P for Stats, G for Goals, F1 for all hotkeys\n- Try the Contracts on the left for bonus rewards!',
    trigger: g => g.stats.researchCompleted >= 1,
  },
];

// ============================================================
// ENHANCED GAME CLASS (extends main Game)
// ============================================================
// Patch the Game class with enhanced features

const OriginalGameInit = Game.prototype.constructor;

// Add to Game constructor
const originalConstructor = Game.prototype.gameLoop;

// We'll monkey-patch the Game class to add new features
const originalInit = Game;

// Override window.onload to enhance the game
window.addEventListener('load', () => {
  // Enhance Game prototype before instantiation

  const origProto = Game.prototype;

  // Store original methods
  const origUpdate = origProto.update;
  const origRender = origProto.render;
  const origSaveGame = origProto.saveGame;
  const origLoadGame = origProto.loadGame;
  const origSetupInput = origProto.setupInput;
  const origBuildUI = origProto.buildUI;
  const origUpdateExtractor = origProto.updateExtractor;
  const origUpdateMachine = origProto.updateMachine;

  // Enhanced constructor additions
  const origGameLoop = origProto.gameLoop;

  origProto.initEnhancements = function() {
    // New state
    this.everProduced = new Set();
    this.productionCounts = {};
    this.completedGoals = new Set();
    this.contracts = [];
    this.showContractsPanel = false;
    this.earnedMilestones = new Set();

    // Map bookmarks (Ctrl+1-5 to set, 1-5 while holding Alt to jump)
    this.bookmarks = [null, null, null, null, null];

    // Combo system
    this.comboCount = 0;
    this.comboTimer = 0;
    this.comboBestStreak = 0;

    // Personal records
    this.records = {
      fastestSingularity: null, // seconds
      highestProductionRate: 0, // items/min
      largestFactory: 0, // buildings count
      mostItemsProduced: 0,
      ascensionCount: 0,
      totalPlaytime: 0,
    };

    // Generate initial contracts after a short delay
    setTimeout(() => {
      if (this.contracts.length === 0) {
        for (let i = 0; i < 3; i++) {
          const c = this.generateContract();
          if (c) this.contracts.push(c);
        }
      }
    }, 2000);
    this.productionTracker = new ProductionTracker();
    this.blueprintSystem = new BlueprintSystem(this);
    this.tutorialStep = 0;
    this.tutorialDismissed = new Set();
    this.showGoalsPanel = false;
    this.showStatsPanel = false;
    this.showTutorial = true;
  };

  // Enhanced update
  origProto.update = function(dt) {
    origUpdate.call(this, dt);

    if (!this.productionTracker) return;

    // Production rates
    this.productionTracker.calculate();

    // Check goals
    if (this.frame % 60 === 30) {
      this.checkGoals();
    }

    // Tutorial progression
    this.updateTutorial();

    // Contracts
    if (this.contracts && !this.paused) {
      const contractDt = (this.lastRawDt || 0.016) * this.gameSpeed;
      this.updateContracts(contractDt);
    }

    // Combo timer decay
    if (this.comboTimer > 0) {
      this.comboTimer -= (this.lastRawDt || 0.016) * this.gameSpeed;
      if (this.comboTimer <= 0 && this.comboCount > 5) {
        this.notifications.add(`Combo ended: x${this.comboCount}`, '#888');
        this.comboCount = 0;
      }
    }

    // Floating texts
    if (this.floatingTexts) {
      this.floatingTexts.update((this.lastRawDt || 0.016) * this.gameSpeed);
    }

    // World events
    this.updateWorldEvents((this.lastRawDt || 0.016) * this.gameSpeed);
  };

  // Enhanced extractor
  origProto.updateExtractor = function(b, dt, speedMul) {
    // Push output to next building first
    if (b.outputBuffer) {
      const dir = DIR[b.direction];
      const nx = b.x + dir.x;
      const ny = b.y + dir.y;
      const next = this.world.getBuilding(nx, ny);
      if (next) {
        const target = next.ref ? this.world.getBuilding(...next.ref.split(',').map(Number)) : next;
        if (this.tryInsertItem(target, b.outputBuffer, nx, ny)) {
          b.outputBuffer = null;
        }
      }
      return;
    }

    const tile = this.world.getTile(b.x, b.y);
    if (!tile || !tile.resource || tile.amount <= 0) return;

    b.extractTimer += dt;
    const upgradeMul = this.getBuildingSpeedMultiplier ? this.getBuildingSpeedMultiplier(b) : 1;
    const rate = EXTRACTOR_RATE * speedMul * upgradeMul;
    if (b.extractTimer >= rate) {
      b.extractTimer -= rate;
      b.outputBuffer = tile.resource;
      tile.amount--;
      this.stats.itemsExtracted++;

      if (this.productionTracker) {
        this.productionTracker.record(tile.resource, 'extract');
        this.everProduced = this.everProduced || new Set();
        this.everProduced.add(tile.resource);
        this.productionCounts = this.productionCounts || {};
        this.productionCounts[tile.resource] = (this.productionCounts[tile.resource] || 0) + 1;
        if (this.recordProductionForContracts) this.recordProductionForContracts(tile.resource);
      }

      this.particles.emit(
        b.x * TILE_SIZE + TILE_SIZE/2,
        b.y * TILE_SIZE + TILE_SIZE/2,
        ITEMS[tile.resource].color, 2
      );
    }
  };

  // Enhanced machine update
  origProto.updateMachine = function(b, dt, speedMul) {
    if (b.processing) {
      b.processTimer += dt;
      const upgMul = this.getBuildingSpeedMultiplier ? this.getBuildingSpeedMultiplier(b) : 1;
      const processTime = MACHINE_PROCESS_TIME * speedMul * upgMul * (b.type === 'synthesizer' ? 1.5 : 1);
      if (b.processTimer >= processTime) {
        b.processTimer = 0;
        b.processing = false;
        b.outputBuffer = b.currentRecipe.output;
        b.inputBuffer = [];
        b.currentRecipe = null;
        this.stats.itemsCrafted++;

        const tier = ITEMS[b.outputBuffer]?.tier || 0;
        if (tier > this.stats.highestTier) this.stats.highestTier = tier;

        if (this.productionTracker) {
          this.productionTracker.record(b.outputBuffer, 'craft');
          this.everProduced = this.everProduced || new Set();
          const isNewDiscovery = !this.everProduced.has(b.outputBuffer);
          this.everProduced.add(b.outputBuffer);
          // New item discovery celebration
          if (isNewDiscovery) {
            const item = ITEMS[b.outputBuffer];
            this._discoveryFlash = 0.4;
            const isSecret = ['rainbow', 'philosophers_dust'].includes(b.outputBuffer);
            const prefix = isSecret ? 'SECRET DISCOVERY' : 'NEW DISCOVERY';
            const discovered = this.everProduced.size;
            const total = Object.keys(ITEMS).length;
            this.notifications.add(`${prefix}: ${item?.name}! (Tier ${item?.tier}) [${discovered}/${total}]`, item?.color || '#fd0');
            if (isSecret) {
              this.notifications.add('You found a hidden recipe through experimentation!', '#f4f');
              this._discoveryFlash = 0.8;
            }
            // Collection milestone notifications
            if (discovered === 10) this.notifications.add('Collection: 10 items discovered! Keep exploring!', '#4af');
            if (discovered === 20) this.notifications.add('Collection: 20 items! You\'re halfway there!', '#4af');
            if (discovered === 30) this.notifications.add('Collection: 30 items! Almost complete!', '#fa0');
            if (discovered === total) {
              this.notifications.add('COMPLETE COLLECTION! All items discovered!', '#fd0');
              this.audio.play('achievement');
              this._discoveryFlash = 1.2;
            }
            if (this.floatingTexts) {
              this.floatingTexts.add(
                b.x * TILE_SIZE + b.size * TILE_SIZE / 2,
                b.y * TILE_SIZE - 20,
                `NEW: ${item?.name}!`,
                '#fd0', 16
              );
            }
          }
          this.productionCounts = this.productionCounts || {};
          this.productionCounts[b.outputBuffer] = (this.productionCounts[b.outputBuffer] || 0) + 1;
          if (this.recordProductionForContracts) this.recordProductionForContracts(b.outputBuffer);
        }

        // Floating text
        if (this.floatingTexts && ITEMS[b.outputBuffer]) {
          this.floatingTexts.add(
            b.x * TILE_SIZE + b.size * TILE_SIZE / 2,
            b.y * TILE_SIZE,
            `+1 ${ITEMS[b.outputBuffer].name}`,
            ITEMS[b.outputBuffer].color,
            b.outputBuffer === 'singularity' ? 18 : 10
          );
        }

        // Genesis Spark endgame card
        if (b.outputBuffer === 'genesis_spark' && this.productionCounts.genesis_spark === 1) {
          this._endgameCard = { time: 0 };
          this.audio.play('achievement');
          setTimeout(() => this.audio.play('achievement'), 500);
          setTimeout(() => this.audio.play('achievement'), 1000);
        }

        // Special celebration for first Singularity!
        if (b.outputBuffer === 'singularity' && this.productionCounts.singularity === 1) {
          this.triggerSingularityCelebration(b.x * TILE_SIZE + b.size * TILE_SIZE / 2, b.y * TILE_SIZE + b.size * TILE_SIZE / 2);
          // Record fastest singularity
          if (this.records && (!this.records.fastestSingularity || this.totalTime < this.records.fastestSingularity)) {
            this.records.fastestSingularity = Math.floor(this.totalTime);
            this.notifications.add(`New record! Singularity in ${this.formatTime(this.totalTime)}`, '#fd0');
          }
        }

        const craftTier = ITEMS[b.outputBuffer]?.tier || 0;
        this.audio.play(craftTier >= 1 ? `craft_t${craftTier}` : 'craft');
        const particleCount = 4 + craftTier * 3;
        this.particles.emit(
          b.x * TILE_SIZE + b.size * TILE_SIZE / 2,
          b.y * TILE_SIZE + b.size * TILE_SIZE / 2,
          ITEMS[b.outputBuffer].color, particleCount
        );

        // Combo system
        if (this.comboTimer > 0) {
          this.comboCount++;
          if (this.comboCount > this.comboBestStreak) this.comboBestStreak = this.comboCount;
          if (this.comboCount % 10 === 0 && this.comboCount > 0) {
            this.notifications.add(`Combo x${this.comboCount}!`, '#fd0');
            if (this.floatingTexts) {
              this.floatingTexts.add(
                b.x * TILE_SIZE + b.size * TILE_SIZE / 2,
                b.y * TILE_SIZE - 10,
                `COMBO x${this.comboCount}!`,
                '#fd0', 14
              );
            }
          }
        } else {
          this.comboCount = 1;
        }
        this.comboTimer = 3; // 3 seconds to keep combo alive
      }
      return;
    }

    if (b.outputBuffer) {
      const dir = DIR[b.direction];
      const outX = b.x + (b.direction === 'right' ? b.size : b.direction === 'left' ? -1 : 0);
      const outY = b.y + (b.direction === 'down' ? b.size : b.direction === 'up' ? -1 : 0);
      const next = this.world.getBuilding(outX, outY);
      if (next) {
        const target = next.ref ? this.world.getBuilding(...next.ref.split(',').map(Number)) : next;
        if (this.tryInsertItem(target, b.outputBuffer, outX, outY)) {
          b.outputBuffer = null;
        }
      } else {
        this.inventory[b.outputBuffer] = (this.inventory[b.outputBuffer] || 0) + 1;
        b.outputBuffer = null;
        this.updateResourceDisplay();
      }
      return;
    }

    if (b.inputBuffer.length > 0) {
      const sortedInputs = [...b.inputBuffer].sort();
      const validRecipes = RECIPES.filter(r => {
        if (r.machine !== b.type) return false;
        if (r.research && !this.completedResearch.has(r.research)) return false;
        if (b.lockedRecipe && r.output !== b.lockedRecipe) return false;
        const sortedRecipe = [...r.inputs].sort();
        if (sortedRecipe.length !== sortedInputs.length) return false;
        return sortedRecipe.every((v, i) => v === sortedInputs[i]);
      });

      if (validRecipes.length > 0) {
        b.currentRecipe = validRecipes[0];
        b.processing = true;
        b.processTimer = 0;
      }
    }
  };

  // Enhanced render
  origProto.render = function() {
    const ctx = this.ctx;
    const canvas = this.canvas;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = COLORS.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    this.camera.applyTransform(ctx);

    // Camera shake effect
    if (this._cameraShake) {
      this._cameraShake.duration -= (this.lastRawDt || 0.016);
      if (this._cameraShake.duration > 0) {
        const i = this._cameraShake.intensity;
        ctx.translate((Math.random() - 0.5) * i, (Math.random() - 0.5) * i);
      } else {
        this._cameraShake = null;
      }
    }

    const bounds = this.camera.getVisibleBounds();

    this.drawTiles(ctx, bounds);
    this.drawBuildings(ctx, bounds);

    // Production overlay mode (Q key)
    if (this.showProductionOverlay) {
      this.drawProductionOverlay(ctx, bounds);
    }

    // Blueprint selection box
    if (this.blueprintSystem && this.blueprintSystem.selecting) {
      const sel = this.blueprintSystem.getSelectionBounds();
      if (sel) {
        ctx.strokeStyle = '#4af';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 3]);
        ctx.strokeRect(
          sel.x1 * TILE_SIZE, sel.y1 * TILE_SIZE,
          (sel.x2 - sel.x1 + 1) * TILE_SIZE,
          (sel.y2 - sel.y1 + 1) * TILE_SIZE
        );
        ctx.setLineDash([]);
      }
    }

    // Blueprint paste preview
    if (this.blueprintSystem && this.blueprintSystem.clipboard && this.keys['v'] && this.keys['control']) {
      const bp = this.blueprintSystem.clipboard;
      ctx.globalAlpha = 0.3;
      ctx.fillStyle = '#4af';
      ctx.fillRect(
        this.mouseTileX * TILE_SIZE, this.mouseTileY * TILE_SIZE,
        bp.width * TILE_SIZE, bp.height * TILE_SIZE
      );
      ctx.globalAlpha = 1;
    }

    if (this.selectedBuilding) {
      this.drawBuildPreview(ctx);
    }

    this.particles.draw(ctx);

    // Floating texts (in world space)
    if (this.floatingTexts) {
      this.floatingTexts.draw(ctx);
    }

    // HUD
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    // Active event banner
    if (this.activeEvent) {
      const evW = 300;
      const evX = canvas.width / 2 - evW / 2;
      const evY = 52;
      ctx.fillStyle = 'rgba(10,10,30,0.85)';
      ctx.strokeStyle = this.activeEvent.color + '88';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(evX, evY, evW, 28, 6);
      ctx.fill();
      ctx.stroke();

      ctx.font = 'bold 12px "Segoe UI", sans-serif';
      ctx.fillStyle = this.activeEvent.color;
      ctx.textAlign = 'center';
      const remaining = Math.ceil(this.activeEvent.remaining);
      ctx.fillText(`${this.activeEvent.name} (${remaining}s)`, canvas.width / 2, evY + 18);
      ctx.textAlign = 'left';

      // Progress bar
      const pct = this.activeEvent.remaining / this.activeEvent.duration;
      ctx.fillStyle = this.activeEvent.color + '44';
      ctx.fillRect(evX + 2, evY + 24, (evW - 4) * pct, 2);
    }

    if (!this.showTitleScreen) {
      this.notifications.draw(ctx, canvas.width, canvas.height);
    }

    // Tutorial overlay
    if (!this.showTitleScreen) this.drawTutorial(ctx);

    // Goals panel
    if (this.showGoalsPanel) {
      this.drawGoalsPanel(ctx);
    }

    // Stats panel
    if (this.showStatsPanel) {
      this.drawStatsPanel(ctx);
    }

    // Contracts panel (top-left, always visible when contracts exist)
    if (!this.showTitleScreen) this.drawContractsHUD(ctx);

    // Ascension panel
    if (this.showAscensionPanel) {
      this.drawAscensionPanel(ctx);
    }

    if (this.paused) {
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = 'bold 48px "Segoe UI", sans-serif';
      ctx.fillStyle = '#fff';
      ctx.textAlign = 'center';
      ctx.fillText('PAUSED', canvas.width / 2, canvas.height / 2);
      ctx.textAlign = 'left';
    }

    // Help panel
    if (this.showHelpPanel) {
      this.drawHelpPanel(ctx);
    }

    // Settings panel
    if (this.showSettings) {
      this.drawSettingsPanel(ctx);
    }

    // Achievements panel (inside Goals panel)
    if (this.showGoalsPanel) {
      this.drawAchievementsInGoals(ctx);
    }

    // Notification log
    if (this.showNotifLog) {
      this.drawNotifLog(ctx);
    }

    // Challenge mode panel
    if (this.showChallenges) {
      this.drawChallengesPanel(ctx);
    }

    // Encyclopedia panel
    if (this.showEncyclopedia) {
      this.drawEncyclopedia(ctx);
    }

    // Hover tooltip
    this.drawHoverTooltip(ctx);

    ctx.font = '11px monospace';
    ctx.fillStyle = '#333';
    ctx.fillText(`FPS: ${this.fps}  (${this.mouseTileX},${this.mouseTileY})`, 8, canvas.height - 4);

    // Auto-save indicator
    if (this._saveIndicator > 0) {
      this._saveIndicator -= (this.lastRawDt || 0.016);
      ctx.globalAlpha = Math.min(1, this._saveIndicator * 2);
      ctx.font = '10px "Segoe UI", sans-serif';
      ctx.fillStyle = '#4a4';
      ctx.textAlign = 'right';
      ctx.fillText('Saved', canvas.width - 195, canvas.height - 4);
      ctx.textAlign = 'left';
      ctx.globalAlpha = 1;
    }

    // Selected building info bar
    if (this.selectedBuilding && !this.showTitleScreen) {
      const def = BUILDINGS[this.selectedBuilding];
      const isMachine = ['furnace','refinery','synthesizer'].includes(this.selectedBuilding);
      const barH = isMachine ? 36 : 22;
      ctx.fillStyle = 'rgba(15,15,30,0.85)';
      ctx.fillRect(0, 48, canvas.width, barH);
      ctx.font = '12px "Segoe UI", sans-serif';
      ctx.fillStyle = '#aac';
      ctx.textAlign = 'center';
      const costStr = Object.entries(def.cost || {}).map(([k,v]) => `${v} ${ITEMS[k]?.name || k}`).join(', ') || 'Free';
      ctx.fillText(`${def.name}: ${def.desc}  |  Cost: ${costStr}  |  R: rotate  |  Right-click: cancel`, canvas.width / 2, 63);
      // Show available recipes for machines
      if (isMachine) {
        const recipes = this.getRecipesForMachine ? this.getRecipesForMachine(this.selectedBuilding) : [];
        if (recipes.length > 0) {
          ctx.font = '10px "Segoe UI", sans-serif';
          ctx.fillStyle = '#779';
          const recipeStrs = recipes.slice(0, 6).map(r =>
            r.inputs.map(i => ITEMS[i]?.name?.charAt(0) || '?').join('+') + '→' + (ITEMS[r.output]?.name || '?')
          );
          ctx.fillText('Recipes: ' + recipeStrs.join('  |  ') + (recipes.length > 6 ? '  ...' : ''), canvas.width / 2, 78);
        }
      }
      ctx.textAlign = 'left';
    }

    // Placement counter display
    if (this.selectedBuilding && this._placementCount > 1 && this._placementType === this.selectedBuilding) {
      ctx.font = 'bold 14px "Segoe UI", sans-serif';
      ctx.fillStyle = '#4af';
      ctx.textAlign = 'right';
      ctx.fillText(`x${this._placementCount} placed`, canvas.width - 10, 46);
      ctx.textAlign = 'left';
    }

    // Reset counter when building type changes
    if (!this.selectedBuilding || this._placementType !== this.selectedBuilding) {
      this._placementCount = 0;
    }

    // Smart guide tip (what to do next)
    if (!this.showTitleScreen && !this.showSettings && this.camera.zoom >= 0.5 && !this.selectedBuilding) {
      let tip = null;
      if (this.stats.buildingsPlaced === 0) tip = 'Tip: Press 1 to select Extractor, click on a colored deposit to place it';
      else if (this.stats.beltsPlaced === 0 && this.stats.itemsExtracted > 0) tip = 'Tip: Press 2 for Conveyor Belts, R to rotate, drag to place multiple';
      else if (this.stats.itemsCrafted === 0 && this.stats.beltsPlaced > 2) tip = 'Tip: Press 6 for Furnace, feed 2 different elements into it via conveyors';
      else if (this.stats.researchCompleted === 0 && this.stats.itemsCrafted > 10) tip = 'Tip: Press T to open Research, click nodes to invest items';
      else if (this.stats.researchCompleted > 0 && this.stats.highestTier < 2 && this.completedResearch.has('advanced_compounds'))
        tip = 'Tip: Press 7 for Refinery (needs Crystal+Metal). Combine Tier 1 items into Tier 2!';
      else if (this.stats.highestTier >= 2 && !this.completedResearch.has('synthesis') && this.stats.researchCompleted >= 5)
        tip = 'Tip: Research Synthesis to unlock Synthesizer (press T). Then craft Tier 3 materials!';
      else if (this.stats.highestTier >= 3 && !this.everProduced?.has('singularity'))
        tip = 'Goal: Create a Singularity! Need Void Shard + Philosopher\'s Stone + Eternium in Synthesizer';
      else if (this.everProduced?.has('singularity') && (this.ascensionLevel || 0) === 0)
        tip = 'Tip: Press H to Ascend! Keep research, gain permanent bonuses, start fresh stronger';
      else if (this.selectedBuilding === 'conveyor') tip = 'Drag to place multiple  |  Auto-direction on drag  |  R to rotate manually';

      if (tip) {
        ctx.font = '11px "Segoe UI", sans-serif';
        ctx.fillStyle = 'rgba(150,150,200,0.5)';
        ctx.textAlign = 'center';
        ctx.fillText(tip, canvas.width / 2, 92);
        ctx.textAlign = 'left';
      }
    }

    // Active challenge indicator
    if (this.activeChallenge) {
      ctx.fillStyle = 'rgba(10,10,30,0.8)';
      ctx.beginPath();
      ctx.roundRect(canvas.width - 220, 54, 210, 24, 4);
      ctx.fill();
      ctx.font = 'bold 11px "Segoe UI", sans-serif';
      ctx.fillStyle = '#fd0';
      ctx.textAlign = 'right';
      ctx.fillText(`${this.activeChallenge.icon} ${this.activeChallenge.name}`, canvas.width - 15, 70);
      ctx.textAlign = 'left';
    }

    // Combo counter display
    if (this.comboCount > 5 && this.comboTimer > 0) {
      const comboSize = 14 + Math.min(this.comboCount / 5, 6);
      ctx.font = `bold ${comboSize}px "Segoe UI", sans-serif`;
      ctx.globalAlpha = Math.min(1, this.comboTimer);
      ctx.fillStyle = this.comboCount >= 50 ? '#f44' : this.comboCount >= 20 ? '#fd0' : '#4af';
      ctx.textAlign = 'right';
      ctx.fillText(`Combo x${this.comboCount}`, canvas.width - 200, 80);
      ctx.globalAlpha = 1;
      ctx.textAlign = 'left';
    }

    // Follow mode indicator
    if (this.followMode) {
      ctx.font = '12px "Segoe UI", sans-serif';
      ctx.fillStyle = '#4af';
      ctx.textAlign = 'center';
      const ftName = this.followTarget ? (BUILDINGS[this.followTarget.type]?.name || this.followTarget.type) : '?';
      ctx.fillText(`Following: ${ftName} at (${this.followTarget?.x},${this.followTarget?.y})  |  Press F to stop`, canvas.width / 2, canvas.height - 135);
      ctx.textAlign = 'left';
    }

    // Achievement banner
    if (this._achievementBanner && this._achievementBanner.time > 0) {
      this._achievementBanner.time -= (this.lastRawDt || 0.016);
      const ab = this._achievementBanner;
      const alpha = Math.min(1, ab.time, (3.5 - (3.5 - ab.time)) > 3 ? (3.5 - ab.time) / 0.5 : 1);
      ctx.globalAlpha = alpha;

      const bw = 350;
      const bh = 60;
      const bx = canvas.width / 2 - bw / 2;
      const by = canvas.height * 0.2;

      ctx.fillStyle = 'rgba(20,15,5,0.92)';
      ctx.strokeStyle = 'rgba(255,200,50,0.6)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 8);
      ctx.fill();
      ctx.stroke();

      // Gold accent line
      ctx.fillStyle = '#fd0';
      ctx.fillRect(bx + 10, by + bh - 4, bw - 20, 2);

      ctx.font = 'bold 10px "Segoe UI", sans-serif';
      ctx.fillStyle = '#a88';
      ctx.textAlign = 'center';
      ctx.fillText('ACHIEVEMENT UNLOCKED', canvas.width / 2, by + 18);

      ctx.font = 'bold 16px "Segoe UI", sans-serif';
      ctx.fillStyle = '#fd0';
      ctx.fillText(ab.name, canvas.width / 2, by + 38);

      ctx.font = '11px "Segoe UI", sans-serif';
      ctx.fillStyle = '#aa8';
      ctx.fillText(ab.desc, canvas.width / 2, by + 52);

      ctx.textAlign = 'left';
      ctx.globalAlpha = 1;
    }

    // Endgame card (Genesis Spark)
    if (this._endgameCard) {
      this._endgameCard.time += (this.lastRawDt || 0.016);
      const et = this._endgameCard.time;
      if (et < 12) {
        const alpha = Math.min(1, et * 0.5);
        ctx.fillStyle = `rgba(0,0,0,${alpha * 0.85})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.globalAlpha = Math.min(1, et);
        ctx.font = 'bold 52px "Segoe UI", sans-serif';
        ctx.textAlign = 'center';
        const tGrad = ctx.createLinearGradient(canvas.width/2 - 200, 0, canvas.width/2 + 200, 0);
        tGrad.addColorStop(0, '#ff88ff');
        tGrad.addColorStop(0.5, '#ffffff');
        tGrad.addColorStop(1, '#88ffff');
        ctx.fillStyle = tGrad;
        ctx.fillText('Genesis Spark Created', canvas.width/2, canvas.height * 0.25);

        if (et > 2) {
          ctx.font = '18px "Segoe UI", sans-serif';
          ctx.fillStyle = '#aac';
          ctx.fillText('You have created the spark of creation itself.', canvas.width/2, canvas.height * 0.33);
          ctx.fillText('The universe trembles at your mastery of the elements.', canvas.width/2, canvas.height * 0.37);
        }

        if (et > 4) {
          ctx.font = '14px "Segoe UI", sans-serif';
          ctx.fillStyle = '#889';
          const stats = [
            `Play Time: ${this.formatTime(this.totalTime)}`,
            `Items Produced: ${(this.stats.itemsExtracted + this.stats.itemsCrafted).toLocaleString()}`,
            `Buildings Placed: ${this.stats.buildingsPlaced}`,
            `Research Completed: ${this.stats.researchCompleted}/${Object.keys(RESEARCH_TREE).length}`,
            `Items Discovered: ${this.everProduced ? this.everProduced.size : 0}/${Object.keys(ITEMS).length}`,
            `Ascension Level: ${this.ascensionLevel || 0}`,
          ];
          let sy = canvas.height * 0.45;
          for (const s of stats) {
            ctx.fillText(s, canvas.width/2, sy);
            sy += 24;
          }
        }

        if (et > 7) {
          ctx.font = '16px "Segoe UI", sans-serif';
          ctx.fillStyle = '#fd0';
          ctx.fillText('Thank you for playing Elemental Forge!', canvas.width/2, canvas.height * 0.78);
          ctx.font = '12px "Segoe UI", sans-serif';
          ctx.fillStyle = '#666';
          ctx.fillText('Click to continue playing...', canvas.width/2, canvas.height * 0.83);
        }

        ctx.globalAlpha = 1;
        ctx.textAlign = 'left';

        // Click to dismiss after 7 seconds
        if (et > 7 && this._endgameCard._clicked) {
          this._endgameCard = null;
        }
      } else {
        this._endgameCard = null;
      }
    }

    // Research flash
    if (this._researchFlash > 0) {
      this._researchFlash -= (this.lastRawDt || 0.016);
      ctx.fillStyle = `rgba(80,255,80,${this._researchFlash * 0.5})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // New item discovery flash
    if (this._discoveryFlash > 0) {
      this._discoveryFlash -= (this.lastRawDt || 0.016);
      ctx.fillStyle = `rgba(255,200,50,${this._discoveryFlash * 0.4})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // Singularity celebration overlay
    if (this.celebrationActive) {
      this.celebrationTime += (this.lastRawDt || 0.016);
      const ct = this.celebrationTime;
      if (ct < 5) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        // Screen flash
        if (ct < 0.3) {
          ctx.fillStyle = `rgba(255,255,255,${(0.3 - ct) * 2})`;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        // Golden border pulse
        const pulse = Math.sin(ct * 6) * 0.3 + 0.3;
        ctx.strokeStyle = `rgba(255,215,0,${pulse})`;
        ctx.lineWidth = 4;
        ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);

        // Big text
        if (ct > 0.5) {
          const alpha = Math.min(1, (ct - 0.5) * 2);
          ctx.globalAlpha = alpha;
          ctx.font = 'bold 48px "Segoe UI", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillStyle = '#fd0';
          ctx.fillText('SINGULARITY CREATED!', canvas.width/2, canvas.height * 0.3);
          ctx.font = '20px "Segoe UI", sans-serif';
          ctx.fillStyle = '#aac';
          ctx.fillText('You have unified all elements into one.', canvas.width/2, canvas.height * 0.38);
          ctx.fillText(`Time: ${this.formatTime(this.totalTime)}  |  Items: ${(this.stats.itemsExtracted + this.stats.itemsCrafted).toLocaleString()}  |  Buildings: ${this.stats.buildingsPlaced}`, canvas.width/2, canvas.height * 0.44);
          ctx.globalAlpha = 1;
          ctx.textAlign = 'left';
        }
      } else {
        this.celebrationActive = false;
      }
    }

    // Skip HUD elements during title screen
    if (this.showTitleScreen) {
      // Don't draw tutorials, contracts, tooltips during title
      this.titleAnimTime = (this.titleAnimTime || 0) + (this.lastRawDt || 0.016);
      const t = this.titleAnimTime;
      const w = canvas.width;
      const h = canvas.height;

      // Slow cinematic camera pan during title
      this.camera.x = 100 * TILE_SIZE + Math.sin(t * 0.15) * 200;
      this.camera.y = 100 * TILE_SIZE + Math.cos(t * 0.1) * 150;

      // Dark overlay
      ctx.fillStyle = `rgba(5,5,15,${Math.min(0.7, t * 0.5)})`;
      ctx.fillRect(0, 0, w, h);

      // Title
      const titleAlpha = Math.min(1, t * 0.8);
      ctx.globalAlpha = titleAlpha;

      // Glow behind title
      const glowGrad = ctx.createRadialGradient(w/2, h * 0.32, 0, w/2, h * 0.32, 250);
      glowGrad.addColorStop(0, 'rgba(100,80,200,0.15)');
      glowGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, w, h);

      ctx.font = 'bold 64px "Segoe UI", sans-serif';
      ctx.textAlign = 'center';

      // Text shadow
      ctx.fillStyle = 'rgba(100,80,200,0.4)';
      ctx.fillText('Elemental Forge', w/2 + 2, h * 0.32 + 2);

      // Main title with gradient
      const titleGrad = ctx.createLinearGradient(w/2 - 200, 0, w/2 + 200, 0);
      titleGrad.addColorStop(0, '#8866cc');
      titleGrad.addColorStop(0.3, '#aaaaee');
      titleGrad.addColorStop(0.5, '#ffffff');
      titleGrad.addColorStop(0.7, '#aaaaee');
      titleGrad.addColorStop(1, '#8866cc');
      ctx.fillStyle = titleGrad;
      ctx.fillText('Elemental Forge', w/2, h * 0.32);

      // Subtitle
      ctx.font = '18px "Segoe UI", sans-serif';
      ctx.fillStyle = '#889';
      ctx.fillText('Master the Four Elements through Alchemy & Automation', w/2, h * 0.38);

      // Floating element icons
      const elements = [
        { name: 'Terra', color: COLORS.terra, x: w * 0.3, y: h * 0.5 },
        { name: 'Aqua', color: COLORS.aqua, x: w * 0.43, y: h * 0.5 },
        { name: 'Ignis', color: COLORS.ignis, x: w * 0.57, y: h * 0.5 },
        { name: 'Aether', color: COLORS.aether, x: w * 0.7, y: h * 0.5 },
      ];

      for (let i = 0; i < elements.length; i++) {
        const el = elements[i];
        const bob = Math.sin(t * 2 + i * 1.5) * 8;
        const pulse = Math.sin(t * 3 + i) * 0.2 + 0.8;

        // Glow
        ctx.fillStyle = el.color + '33';
        ctx.beginPath();
        ctx.arc(el.x, el.y + bob, 24 * pulse, 0, Math.PI * 2);
        ctx.fill();

        // Circle
        ctx.fillStyle = el.color;
        ctx.beginPath();
        ctx.arc(el.x, el.y + bob, 16, 0, Math.PI * 2);
        ctx.fill();

        // Label
        ctx.font = '12px "Segoe UI", sans-serif';
        ctx.fillStyle = el.color;
        ctx.fillText(el.name, el.x, el.y + bob + 30);
      }

      // Start buttons
      const hasSave = localStorage.getItem('elemental_forge_save');
      ctx.globalAlpha = titleAlpha;

      if (hasSave) {
        // Save info
        try {
          const saveData = JSON.parse(hasSave);
          const saveTime = saveData.totalTime || 0;
          const saveBldg = saveData.stats?.buildingsPlaced || 0;
          const saveRes = (saveData.completedResearch || []).length;
          const saveAsc = saveData.ascensionLevel || 0;
          ctx.font = '12px "Segoe UI", sans-serif';
          ctx.fillStyle = '#667';
          ctx.fillText(`Save: ${this.formatTime(saveTime)} played  |  ${saveBldg} buildings  |  ${saveRes}/31 research${saveAsc > 0 ? `  |  Ascension ${saveAsc}` : ''}`, w/2, h * 0.60);
        } catch(e) {}

        // Continue button
        const btnY1 = h * 0.63;
        const btnW = 200;
        const btnH = 36;
        ctx.fillStyle = 'rgba(50,50,120,0.7)';
        ctx.strokeStyle = 'rgba(150,150,255,0.5)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(w/2 - btnW/2, btnY1, btnW, btnH, 6);
        ctx.fill();
        ctx.stroke();
        ctx.font = 'bold 16px "Segoe UI", sans-serif';
        ctx.fillStyle = '#ddf';
        ctx.fillText('Continue', w/2, btnY1 + 23);
        this._titleContinueBtn = { x: w/2 - btnW/2, y: btnY1, w: btnW, h: btnH };

        // New Game button
        const btnY2 = h * 0.71;
        ctx.fillStyle = 'rgba(40,40,60,0.5)';
        ctx.strokeStyle = 'rgba(100,100,150,0.3)';
        ctx.beginPath();
        ctx.roundRect(w/2 - btnW/2, btnY2, btnW, btnH, 6);
        ctx.fill();
        ctx.stroke();
        ctx.font = '14px "Segoe UI", sans-serif';
        ctx.fillStyle = '#889';
        ctx.fillText('New Game', w/2, btnY2 + 23);
        this._titleNewBtn = { x: w/2 - btnW/2, y: btnY2, w: btnW, h: btnH };
      } else {
        const blink = Math.sin(t * 4) * 0.3 + 0.7;
        ctx.globalAlpha = blink * titleAlpha;
        ctx.font = 'bold 20px "Segoe UI", sans-serif';
        ctx.fillStyle = '#aac';
        ctx.fillText('Click anywhere to start', w/2, h * 0.68);
      }

      // Version
      ctx.globalAlpha = 0.3 * titleAlpha;
      ctx.font = '12px "Segoe UI", sans-serif';
      ctx.fillStyle = '#666';
      ctx.fillText(`v1.0  |  ${Object.keys(BUILDINGS).length} Buildings  |  ${Object.keys(RESEARCH_TREE).length} Research  |  ${Object.keys(ITEMS).length} Items  |  Seed: ${this.world.seed}`, w/2, h * 0.75);
      ctx.globalAlpha = 0.2 * titleAlpha;
      ctx.fillText('Press F1 for help  |  F5 for new seed', w/2, h * 0.79);

      ctx.globalAlpha = 1;
      ctx.textAlign = 'left';
    }
  };

  origProto.drawAchievementsInGoals = function(ctx) {
    // Draw achievements below the goals panel
    const w = 500;
    const x = this.canvas.width / 2 - w / 2;
    const baseY = this.canvas.height / 2 + 225 + 20; // below goals panel

    if (baseY > this.canvas.height - 140) return; // not enough space

    ctx.fillStyle = 'rgba(10,10,25,0.9)';
    ctx.strokeStyle = 'rgba(200,180,50,0.3)';
    ctx.lineWidth = 1;
    const achH = Math.min(200, 30 + ACHIEVEMENT_DEFS.length * 18);
    ctx.beginPath();
    ctx.roundRect(x, baseY, w, achH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 12px "Segoe UI", sans-serif';
    ctx.fillStyle = '#886';
    ctx.textAlign = 'center';
    const earned = this.achievementsEarned ? this.achievementsEarned.size : 0;
    ctx.fillText(`Achievements (${earned}/${ACHIEVEMENT_DEFS.length})`, x + w/2, baseY + 16);

    let cy = baseY + 32;
    ctx.font = '11px "Segoe UI", sans-serif';
    ctx.textAlign = 'left';
    for (const ach of ACHIEVEMENT_DEFS) {
      if (cy > baseY + achH - 10) break;
      const done = this.achievementsEarned && this.achievementsEarned.has(ach.id);
      ctx.fillStyle = done ? '#4a4' : '#444';
      ctx.fillText(`${done ? '★' : '☆'} ${ach.name}`, x + 15, cy);
      ctx.fillStyle = done ? '#363' : '#333';
      ctx.textAlign = 'right';
      ctx.fillText(ach.desc, x + w - 15, cy);
      ctx.textAlign = 'left';
      cy += 18;
    }
  };

  origProto.drawNotifLog = function(ctx) {
    const w = 400;
    const h = 400;
    const x = this.canvas.width / 2 - w / 2;
    const y = this.canvas.height / 2 - h / 2;

    ctx.fillStyle = 'rgba(8,8,20,0.97)';
    ctx.strokeStyle = 'rgba(100,150,255,0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 10);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 16px "Segoe UI", sans-serif';
    ctx.fillStyle = '#aac';
    ctx.textAlign = 'center';
    ctx.fillText('Notification Log', x + w/2, y + 24);

    const history = this.notifications.history || [];
    let cy = y + 45;
    ctx.font = '11px "Segoe UI", sans-serif';
    ctx.textAlign = 'left';

    for (let i = history.length - 1; i >= 0 && cy < y + h - 25; i--) {
      const n = history[i];
      const ago = Math.floor((Date.now() - n.timestamp) / 1000);
      const agoStr = ago < 60 ? `${ago}s ago` : ago < 3600 ? `${Math.floor(ago/60)}m ago` : `${Math.floor(ago/3600)}h ago`;
      ctx.fillStyle = '#555';
      ctx.fillText(agoStr, x + 10, cy);
      ctx.fillStyle = n.color;
      ctx.fillText(n.text, x + 70, cy);
      cy += 16;
    }

    if (history.length === 0) {
      ctx.fillStyle = '#555';
      ctx.textAlign = 'center';
      ctx.fillText('No notifications yet', x + w/2, y + h/2);
    }

    ctx.fillStyle = '#444';
    ctx.textAlign = 'center';
    ctx.fillText('Press L to close', x + w/2, y + h - 10);
    ctx.textAlign = 'left';
  };

  origProto.drawChallengesPanel = function(ctx) {
    const w = 550;
    const h = 460;
    const x = this.canvas.width / 2 - w / 2;
    const y = this.canvas.height / 2 - h / 2;

    ctx.fillStyle = 'rgba(8,8,20,0.97)';
    ctx.strokeStyle = 'rgba(200,150,50,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 10);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 18px "Segoe UI", sans-serif';
    ctx.fillStyle = '#fd0';
    ctx.textAlign = 'center';
    ctx.fillText('Challenge Modes', x + w/2, y + 28);
    ctx.font = '11px "Segoe UI", sans-serif';
    ctx.fillStyle = '#888';
    ctx.fillText('Special constraint runs for experienced players', x + w/2, y + 46);

    this._challengeBtns = [];
    let cy = y + 65;
    for (const ch of CHALLENGE_MODES) {
      const active = this.activeChallenge?.id === ch.id;
      const best = this.challengeRecords?.[ch.bestKey];

      ctx.fillStyle = active ? 'rgba(60,60,30,0.6)' : 'rgba(30,30,50,0.5)';
      ctx.strokeStyle = active ? 'rgba(200,200,50,0.4)' : 'rgba(60,60,100,0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(x + 15, cy, w - 30, 50, 6);
      ctx.fill();
      ctx.stroke();

      ctx.font = 'bold 14px "Segoe UI", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillStyle = active ? '#fd0' : '#ccd';
      ctx.fillText(`${ch.icon} ${ch.name}`, x + 25, cy + 20);

      ctx.font = '11px "Segoe UI", sans-serif';
      ctx.fillStyle = '#889';
      ctx.fillText(ch.desc, x + 25, cy + 38);

      // Best score
      ctx.textAlign = 'right';
      if (best) {
        ctx.fillStyle = '#cc8';
        ctx.fillText(`Best: ${ch.scoreType === 'buildings' ? best + ' buildings' : this.formatTime(best)}`, x + w - 25, cy + 20);
      }
      if (!active) {
        ctx.fillStyle = '#4af';
        ctx.fillText('Start', x + w - 25, cy + 38);
      } else {
        ctx.fillStyle = '#fa0';
        ctx.fillText('Active!', x + w - 25, cy + 38);
      }
      ctx.textAlign = 'left';

      this._challengeBtns.push({ x: x + 15, y: cy, w: w - 30, h: 50, challenge: ch });
      cy += 56;
    }

    // Daily Challenge section
    cy += 8;
    ctx.fillStyle = 'rgba(40,30,10,0.5)';
    ctx.strokeStyle = 'rgba(200,150,50,0.3)';
    ctx.beginPath();
    ctx.roundRect(x + 15, cy, w - 30, 50, 6);
    ctx.fill();
    ctx.stroke();

    const daily = getDailyGoal();
    const dailySeed = getDailySeed();
    const dailyBest = this.challengeRecords?.['daily_' + dailySeed];
    ctx.font = 'bold 14px "Segoe UI", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#fd0';
    ctx.fillText(`Daily Challenge (Seed: ${dailySeed})`, x + 25, cy + 20);
    ctx.font = '11px "Segoe UI", sans-serif';
    ctx.fillStyle = '#cc8';
    ctx.fillText(daily.desc, x + 25, cy + 38);
    ctx.textAlign = 'right';
    if (dailyBest) {
      ctx.fillStyle = '#4f4';
      ctx.fillText(`Best: ${this.formatTime(dailyBest)}`, x + w - 25, cy + 20);
    }
    ctx.fillStyle = '#4af';
    ctx.fillText('Start', x + w - 25, cy + 38);
    ctx.textAlign = 'left';
    this._dailyChallengeBtn = { x: x + 15, y: cy, w: w - 30, h: 50 };

    cy += 60;
    ctx.font = '11px "Segoe UI", sans-serif';
    ctx.fillStyle = '#555';
    ctx.textAlign = 'center';
    ctx.fillText('Starting a challenge resets your current game. Press Escape to close.', x + w/2, y + h - 12);
    ctx.textAlign = 'left';
  };

  origProto.drawSettingsPanel = function(ctx) {
    const w = 400;
    const h = 420;
    const x = this.canvas.width / 2 - w / 2;
    const y = this.canvas.height / 2 - h / 2;

    ctx.fillStyle = 'rgba(8,8,20,0.97)';
    ctx.strokeStyle = 'rgba(100,150,255,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 10);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 18px "Segoe UI", sans-serif';
    ctx.fillStyle = '#aac';
    ctx.textAlign = 'center';
    ctx.fillText('Settings', x + w/2, y + 28);

    let cy = y + 60;

    // Sound toggle
    ctx.font = '14px "Segoe UI", sans-serif';
    ctx.fillStyle = '#aaa';
    ctx.textAlign = 'left';
    ctx.fillText('Sound Effects', x + 20, cy);
    ctx.textAlign = 'right';
    ctx.fillStyle = this.audio.enabled ? '#4f4' : '#f44';
    ctx.fillText(this.audio.enabled ? 'ON' : 'OFF', x + w - 20, cy);
    this._settingSoundBtn = { x: x + w - 60, y: cy - 14, w: 50, h: 20 };
    cy += 35;

    // Music toggle
    ctx.textAlign = 'left';
    ctx.fillStyle = '#aaa';
    ctx.fillText('Ambient Music', x + 20, cy);
    ctx.textAlign = 'right';
    ctx.fillStyle = this.audio.ambientPlaying ? '#4f4' : '#f44';
    ctx.fillText(this.audio.ambientPlaying ? 'ON' : 'OFF', x + w - 20, cy);
    this._settingMusicBtn = { x: x + w - 60, y: cy - 14, w: 50, h: 20 };
    cy += 35;

    // Edge scrolling
    ctx.textAlign = 'left';
    ctx.fillStyle = '#aaa';
    ctx.fillText('Edge Scrolling', x + 20, cy);
    ctx.textAlign = 'right';
    this.edgeScrollEnabled = this.edgeScrollEnabled !== false;
    ctx.fillStyle = this.edgeScrollEnabled ? '#4f4' : '#f44';
    ctx.fillText(this.edgeScrollEnabled ? 'ON' : 'OFF', x + w - 20, cy);
    this._settingEdgeBtn = { x: x + w - 60, y: cy - 14, w: 50, h: 20 };
    cy += 45;

    // Delete save
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(100,30,30,0.6)';
    ctx.strokeStyle = 'rgba(200,50,50,0.4)';
    ctx.beginPath();
    ctx.roundRect(x + w/2 - 80, cy, 160, 30, 4);
    ctx.fill();
    ctx.stroke();
    ctx.font = '13px "Segoe UI", sans-serif';
    ctx.fillStyle = '#f66';
    ctx.fillText('Delete Save Data', x + w/2, cy + 20);
    this._settingDeleteBtn = { x: x + w/2 - 80, y: cy, w: 160, h: 30 };
    cy += 40;

    // Save slots
    ctx.font = 'bold 12px "Segoe UI", sans-serif';
    ctx.fillStyle = '#668';
    ctx.fillText('Save Slots', x + w/2, cy);
    cy += 18;

    this._saveSlotBtns = [];
    for (let i = 1; i <= 3; i++) {
      const slotKey = `elemental_forge_slot_${i}`;
      const hasSlot = !!localStorage.getItem(slotKey);
      const btnX = x + 20 + (i - 1) * 120;

      ctx.fillStyle = hasSlot ? 'rgba(40,60,40,0.6)' : 'rgba(40,40,60,0.4)';
      ctx.strokeStyle = hasSlot ? 'rgba(80,150,80,0.4)' : 'rgba(80,80,120,0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(btnX, cy, 110, 40, 4);
      ctx.fill();
      ctx.stroke();

      ctx.font = '11px "Segoe UI", sans-serif';
      ctx.fillStyle = hasSlot ? '#8a8' : '#666';
      ctx.fillText(`Slot ${i}`, btnX + 55, cy + 15);
      ctx.font = '9px "Segoe UI", sans-serif';
      ctx.fillStyle = '#555';
      ctx.fillText(hasSlot ? 'Load / Save' : 'Empty - Save', btnX + 55, cy + 30);

      this._saveSlotBtns.push({ x: btnX, y: cy, w: 110, h: 40, slot: i, key: slotKey, hasData: hasSlot });
    }
    cy += 55;

    ctx.font = '11px "Segoe UI", sans-serif';
    ctx.fillStyle = '#555';
    ctx.fillText('Press Escape to close', x + w/2, y + h - 12);
    ctx.textAlign = 'left';
  };

  // Get full production chain for an item (recursive)
  origProto.getProductionChain = function(itemId, depth = 0) {
    if (depth > 10) return null; // prevent infinite recursion
    const recipe = RECIPES.find(r => r.output === itemId);
    if (!recipe) return { item: itemId, tier: ITEMS[itemId]?.tier || 0, base: true };
    return {
      item: itemId,
      tier: ITEMS[itemId]?.tier || 0,
      recipe: recipe,
      machine: recipe.machine,
      inputs: recipe.inputs.map(inp => this.getProductionChain(inp, depth + 1)),
    };
  };

  origProto.drawEncyclopedia = function(ctx) {
    const w = 650;
    const h = 520;
    const x = this.canvas.width / 2 - w / 2;
    const y = this.canvas.height / 2 - h / 2;

    ctx.fillStyle = 'rgba(8,8,20,0.97)';
    ctx.strokeStyle = 'rgba(100,150,255,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 10);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 18px "Segoe UI", sans-serif';
    ctx.fillStyle = '#aac';
    ctx.textAlign = 'center';
    ctx.fillText('Recipe Encyclopedia', x + w/2, y + 28);

    // Tabs
    const tabs = ['All Items', 'T0 Base', 'T1', 'T2', 'T3', 'T4', 'T5'];
    const tabTier = this.encyclopediaTab || 0; // -1=all, 0-5=tier
    const tabW = w / tabs.length;
    for (let i = 0; i < tabs.length; i++) {
      const tx = x + i * tabW;
      const active = (i === 0 && tabTier === -1) || (i > 0 && tabTier === i - 1);
      ctx.fillStyle = active ? 'rgba(60,60,120,0.6)' : 'rgba(30,30,60,0.4)';
      ctx.fillRect(tx, y + 38, tabW - 1, 22);
      ctx.font = '11px "Segoe UI", sans-serif';
      ctx.fillStyle = active ? '#fff' : '#888';
      ctx.fillText(tabs[i], tx + tabW/2, y + 53);
    }

    // Items list
    let items;
    if (tabTier === -1) {
      items = Object.entries(ITEMS);
    } else {
      items = Object.entries(ITEMS).filter(([k, v]) => v.tier === tabTier);
    }

    const scrollOffset = this.encyclopediaScroll || 0;
    let cy = y + 70;
    this._encyclopediaItemBtns = [];
    const maxY = y + h - 30;

    ctx.textAlign = 'left';
    for (let i = scrollOffset; i < items.length && cy < maxY; i++) {
      const [id, item] = items[i];
      const discovered = this.everProduced && this.everProduced.has(id);

      // Item row
      ctx.fillStyle = discovered ? 'rgba(40,40,70,0.5)' : 'rgba(25,25,45,0.5)';
      ctx.fillRect(x + 10, cy - 12, w - 20, 48);

      // Item circle
      if (discovered) {
        this.drawItem(ctx, id, x + 30, cy + 6);
      } else {
        ctx.fillStyle = '#333';
        ctx.beginPath();
        ctx.arc(x + 30, cy + 6, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Item info
      ctx.font = 'bold 12px "Segoe UI", sans-serif';
      ctx.fillStyle = discovered ? item.color : '#555';
      ctx.fillText(discovered ? item.name : '???', x + 48, cy + 2);

      ctx.font = '10px "Segoe UI", sans-serif';
      ctx.fillStyle = '#666';
      ctx.fillText(`Tier ${item.tier}  |  ${discovered ? item.desc : 'Not yet discovered'}`, x + 48, cy + 16);

      // Recipe (if it has one)
      const recipe = RECIPES.find(r => r.output === id);
      if (recipe && discovered) {
        const recipeText = recipe.inputs.map(inp => ITEMS[inp]?.name || inp).join(' + ') + ' → ' + item.name;
        ctx.fillStyle = '#557';
        ctx.fillText(`Recipe: ${recipeText}  (${recipe.machine})`, x + 48, cy + 30);
      }

      // Production count
      if (discovered && this.productionCounts && this.productionCounts[id]) {
        ctx.textAlign = 'right';
        ctx.fillStyle = '#888';
        ctx.fillText(`Produced: ${this.productionCounts[id].toLocaleString()}`, x + w - 20, cy + 2);
        ctx.textAlign = 'left';
      }

      // Store click bounds for chain view
      if (!this._encyclopediaItemBtns) this._encyclopediaItemBtns = [];
      this._encyclopediaItemBtns.push({ x: x + 10, y: cy - 12, w: w - 20, h: 48, id });

      // Show production chain if this item is selected
      if (this.encyclopediaSelectedItem === id && discovered && recipe) {
        cy += 4;
        // Draw chain preview
        const chain = this.getProductionChain(id);
        if (chain && chain.inputs) {
          ctx.fillStyle = 'rgba(30,40,60,0.8)';
          ctx.fillRect(x + 20, cy, w - 40, 24);
          ctx.font = '10px "Segoe UI", sans-serif';
          ctx.fillStyle = '#99b';
          ctx.textAlign = 'left';
          // Flatten chain to show full tree
          const flatChain = [];
          const flatten = (node, depth) => {
            if (!node) return;
            flatChain.push({ name: ITEMS[node.item]?.name || node.item, color: ITEMS[node.item]?.color || '#888', base: node.base, machine: node.machine });
            if (node.inputs) node.inputs.forEach(inp => flatten(inp, depth + 1));
          };
          flatten(chain, 0);
          const chainStr = flatChain.filter(c => c.base).map(c => c.name).join(' + ') + ` → ${ITEMS[id]?.name}`;
          ctx.fillText(`Full chain: ${chainStr}`, x + 28, cy + 16);
          ctx.textAlign = 'left';
          cy += 28;
        }
      }

      cy += 52;
    }

    ctx.font = '11px "Segoe UI", sans-serif';
    ctx.fillStyle = '#555';
    ctx.textAlign = 'center';
    const discovered = this.everProduced ? this.everProduced.size : 0;
    ctx.fillText(`${discovered}/${Object.keys(ITEMS).length} discovered  |  Press E to close  |  Scroll to browse`, x + w/2, y + h - 10);
    ctx.textAlign = 'left';

    // Store tab click bounds
    this._encyclopediaTabs = tabs.map((t, i) => ({ x: x + i * tabW, y: y + 38, w: tabW, h: 22, tier: i === 0 ? -1 : i - 1 }));
  };

  origProto.drawHelpPanel = function(ctx) {
    const w = 520;
    const h = 440;
    const x = this.canvas.width / 2 - w / 2;
    const y = this.canvas.height / 2 - h / 2;

    ctx.fillStyle = 'rgba(10,10,25,0.96)';
    ctx.strokeStyle = 'rgba(100,150,255,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 10);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 18px "Segoe UI", sans-serif';
    ctx.fillStyle = '#aac';
    ctx.textAlign = 'center';
    ctx.fillText('Elemental Forge - Help', x + w/2, y + 28);

    const keys = [
      ['1-9, 0', 'Select building to place'],
      ['W', 'Infinite Well (endgame extractor)'],
      ['V', 'Filter Splitter'],
      ['X', 'Void Bin'],
      ['R', 'Rotate build direction'],
      ['Right-click', 'Remove building / cancel'],
      ['WASD / Arrows', 'Move camera'],
      ['Scroll', 'Zoom in/out'],
      ['Space', 'Pause / Unpause'],
      ['+/-', 'Increase / Decrease game speed'],
      ['T', 'Research panel'],
      ['G', 'Goals panel'],
      ['P', 'Production statistics'],
      ['Q', 'Production overlay (bottleneck finder)'],
      ['H', 'Ascension panel'],
      ['F1 / ?', 'This help panel'],
      ['Shift+drag', 'Blueprint: select area to copy'],
      ['Ctrl+V', 'Blueprint: paste copied buildings'],
      ['E', 'Recipe Encyclopedia'],
      ['L', 'Notification Log (recent events)'],
      ['J', 'Challenge Modes (special constraint runs)'],
      ['I', 'Inserter (grab & place between buildings)'],
      ['F', 'Follow mode (select building first)'],
      ['Ctrl+Z', 'Undo last placement/removal'],
      ['Right-drag', 'Mass delete buildings'],
      ['Click minimap', 'Jump camera to location'],
      ['Ctrl+1-5', 'Set map bookmark at current position'],
      ['Alt+1-5', 'Jump to saved bookmark'],
      ['Ctrl+click', 'Copy building type & settings'],
      ['Click building', 'Inspect / set recipe / upgrade'],
      ['Click contract', 'Start contract challenge'],
    ];

    ctx.font = '12px "Segoe UI", sans-serif';
    ctx.textAlign = 'left';
    let cy = y + 55;
    for (const [key, desc] of keys) {
      ctx.fillStyle = '#fd0';
      ctx.fillText(key, x + 20, cy);
      ctx.fillStyle = '#99a';
      ctx.fillText(desc, x + 160, cy);
      cy += 19;
      if (cy > y + h - 30) break;
    }

    ctx.font = '11px "Segoe UI", sans-serif';
    ctx.fillStyle = '#555';
    ctx.textAlign = 'center';
    ctx.fillText('Press F1 or ? to close', x + w/2, y + h - 12);
    ctx.textAlign = 'left';
  };

  origProto.drawProductionOverlay = function(ctx, bounds) {
    // Show status indicators over each building
    for (const b of this.buildings) {
      if (b.x < bounds.left - 1 || b.x > bounds.right + 1 ||
          b.y < bounds.top - 1 || b.y > bounds.bottom + 1) continue;

      const px = b.x * TILE_SIZE;
      const py = b.y * TILE_SIZE;
      const s = (b.size || 1) * TILE_SIZE;
      const cx = px + s / 2;
      const cy = py + s / 2;

      // Status: green = active, yellow = blocked output, red = idle/starved
      let status = 'idle';
      let statusColor = '#888';

      if (['extractor', 'infinite_well'].includes(b.type)) {
        if (b.outputBuffer) { status = 'blocked'; statusColor = '#fa0'; }
        else { status = 'active'; statusColor = '#4a4'; }
      } else if (['furnace','refinery','synthesizer'].includes(b.type)) {
        if (b.processing) { status = 'active'; statusColor = '#4a4'; }
        else if (b.outputBuffer) { status = 'blocked'; statusColor = '#fa0'; }
        else if (b.inputBuffer.length > 0) { status = 'partial'; statusColor = '#aa4'; }
        else { status = 'starved'; statusColor = '#a44'; }
      } else if (b.type === 'conveyor' || b.type === 'filter_splitter') {
        if (b.outputBuffer) { status = 'carrying'; statusColor = '#4a4'; }
      }

      // Draw status dot
      if (b.type !== 'conveyor') {
        ctx.fillStyle = statusColor;
        ctx.globalAlpha = 0.8;
        ctx.beginPath();
        ctx.arc(px + s - 6, py + 6, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // Show throughput on machines
      if (['furnace','refinery','synthesizer'].includes(b.type) && this.camera.zoom >= 0.5) {
        ctx.font = '9px "Segoe UI", sans-serif';
        ctx.fillStyle = statusColor;
        ctx.textAlign = 'center';
        const label = status === 'active' ? 'WORKING' :
                     status === 'blocked' ? 'BLOCKED' :
                     status === 'starved' ? 'NO INPUT' :
                     status === 'partial' ? 'WAITING' : '';
        ctx.fillText(label, cx, py - 3);
        ctx.textAlign = 'left';
      }
    }

    // Flow lines: draw colored lines showing item movement on conveyors
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.4;
    for (const b of this.buildings) {
      if (b.type === 'conveyor' && b.outputBuffer) {
        const color = ITEMS[b.outputBuffer]?.color || '#888';
        const dir = DIR[b.direction];
        const sx = b.x * TILE_SIZE + TILE_SIZE/2;
        const sy = b.y * TILE_SIZE + TILE_SIZE/2;
        const ex = sx + dir.x * TILE_SIZE;
        const ey = sy + dir.y * TILE_SIZE;
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(ex, ey);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;

    // Factory efficiency summary
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    let active = 0, blocked = 0, starved = 0, total = 0;
    for (const b of this.buildings) {
      if (['furnace','refinery','synthesizer','research_lab'].includes(b.type)) {
        total++;
        if (b.processing) active++;
        else if (b.outputBuffer) blocked++;
        else if (b.inputBuffer.length === 0) starved++;
      }
    }
    if (total > 0) {
      const efficiency = Math.round(active / total * 100);
      const ex = this.canvas.width - 195;
      ctx.fillStyle = 'rgba(10,10,30,0.85)';
      ctx.beginPath();
      ctx.roundRect(ex, 54, 185, 52, 6);
      ctx.fill();
      ctx.font = 'bold 12px "Segoe UI", sans-serif';
      ctx.fillStyle = efficiency >= 70 ? '#4f4' : efficiency >= 40 ? '#fa0' : '#f44';
      ctx.textAlign = 'center';
      ctx.fillText(`Factory: ${efficiency}% efficient`, ex + 92, 72);
      ctx.font = '10px "Segoe UI", sans-serif';
      ctx.fillStyle = '#888';
      ctx.fillText(`${active} active | ${blocked} blocked | ${starved} idle`, ex + 92, 88);
      ctx.textAlign = 'left';
    }
  };

  origProto.drawContractsHUD = function(ctx) {
    if (!this.contracts || this.contracts.length === 0) return;

    const x = 10;
    let y = 95;
    const w = 220;

    ctx.font = 'bold 11px "Segoe UI", sans-serif';
    ctx.fillStyle = '#886';
    ctx.fillText('Contracts', x, y);
    y += 14;

    for (const c of this.contracts) {
      const h = 38;
      ctx.fillStyle = c.active ? 'rgba(20,20,40,0.85)' : 'rgba(20,20,40,0.6)';
      ctx.strokeStyle = c.completed ? 'rgba(80,200,80,0.4)' : c.active ? 'rgba(100,150,255,0.3)' : 'rgba(80,80,120,0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 4);
      ctx.fill();
      ctx.stroke();

      ctx.font = '11px "Segoe UI", sans-serif';
      const itemColor = ITEMS[c.itemId]?.color || '#aaa';
      ctx.fillStyle = itemColor;
      ctx.fillText(`${c.itemName} x${c.amount}`, x + 6, y + 14);

      if (c.active) {
        // Progress bar
        const pct = Math.min(1, c.produced / c.amount);
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.fillRect(x + 6, y + 20, w - 12, 4);
        ctx.fillStyle = pct >= 1 ? '#4f4' : '#48f';
        ctx.fillRect(x + 6, y + 20, (w - 12) * pct, 4);

        // Time remaining
        const mins = Math.floor(c.timeRemaining / 60);
        const secs = Math.floor(c.timeRemaining % 60);
        ctx.fillStyle = c.timeRemaining < 30 ? '#f66' : '#888';
        ctx.font = '10px "Segoe UI", sans-serif';
        ctx.fillText(`${c.produced}/${c.amount}  |  ${mins}:${secs.toString().padStart(2,'0')}`, x + 6, y + 34);

        // Reward
        ctx.fillStyle = '#666';
        ctx.textAlign = 'right';
        ctx.fillText(`+${c.rewardAmount} ${c.rewardName}`, x + w - 6, y + 34);
        ctx.textAlign = 'left';
      } else if (c.completed) {
        ctx.fillStyle = '#4a4';
        ctx.fillText('Completed!', x + 6, y + 30);
      } else {
        // Click to start
        ctx.fillStyle = '#666';
        ctx.font = '10px "Segoe UI", sans-serif';
        ctx.fillText('Click to start  |  ', x + 6, y + 30);
        ctx.fillStyle = ITEMS[c.rewardId]?.color || '#aaa';
        ctx.fillText(`Reward: ${c.rewardAmount}x ${c.rewardName}`, x + 90, y + 30);
      }

      // Store bounds for click detection
      c._bounds = { x, y, w, h };
      y += h + 4;
    }
  };

  origProto.drawAscensionPanel = function(ctx) {
    const w = 500;
    const h = 580;
    const x = this.canvas.width / 2 - w / 2;
    const y = this.canvas.height / 2 - h / 2;

    ctx.fillStyle = 'rgba(5,5,20,0.97)';
    ctx.strokeStyle = 'rgba(200,180,50,0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 12);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 20px "Segoe UI", sans-serif';
    ctx.fillStyle = '#fd0';
    ctx.textAlign = 'center';
    ctx.fillText('Ascension', x + w/2, y + 32);

    ctx.font = '13px "Segoe UI", sans-serif';
    ctx.fillStyle = '#aab';
    ctx.fillText(`Current Level: ${this.ascensionLevel || 0}`, x + w/2, y + 56);
    ctx.fillText(`Total Singularities: ${this.singularitiesTotal || 0}`, x + w/2, y + 76);

    let cy = y + 105;
    ctx.font = 'bold 12px "Segoe UI", sans-serif';
    ctx.fillStyle = '#886';
    ctx.fillText('Ascension Bonuses', x + w/2, cy);
    cy += 22;

    ctx.font = '12px "Segoe UI", sans-serif';
    ctx.textAlign = 'left';
    for (let i = 0; i < ASCENSION_BONUSES.length; i++) {
      const bonus = ASCENSION_BONUSES[i];
      const earned = (this.ascensionLevel || 0) >= bonus.level;
      ctx.fillStyle = earned ? '#4a4' : '#555';
      ctx.fillText(`Level ${bonus.level}: ${bonus.desc} ${earned ? '(active)' : ''}`, x + 30, cy);
      cy += 18;
    }

    cy += 15;
    ctx.textAlign = 'center';
    const canAscend = this.everProduced && this.everProduced.has('singularity');
    ctx.font = 'bold 14px "Segoe UI", sans-serif';
    ctx.fillStyle = canAscend ? '#fd0' : '#555';
    ctx.fillText(canAscend ? '[ Click here to Ascend ]' : 'Produce a Singularity to Ascend', x + w/2, cy);

    // Store bounds for click
    this._ascensionBtnBounds = canAscend ? { x: x + 100, y: cy - 16, w: w - 200, h: 24 } : null;

    cy += 20;

    // Keep/Lose summary
    ctx.font = 'bold 11px "Segoe UI", sans-serif';
    ctx.fillStyle = '#4a4';
    ctx.textAlign = 'left';
    ctx.fillText('KEEP:', x + 30, cy);
    ctx.font = '11px "Segoe UI", sans-serif';
    ctx.fillText('Research, Achievements, Goals, Records, Milestones, Blueprints', x + 75, cy);
    cy += 16;
    ctx.font = 'bold 11px "Segoe UI", sans-serif';
    ctx.fillStyle = '#a44';
    ctx.fillText('LOSE:', x + 30, cy);
    ctx.font = '11px "Segoe UI", sans-serif';
    ctx.fillText('Buildings, Inventory, Map (new seed generated)', x + 75, cy);

    // Prestige shop (if has singularities)
    const singCount = this.inventory.singularity || 0;
    const totalSing = (this.singularitiesTotal || 0) + singCount;
    if (totalSing > 0 || (this.ascensionLevel || 0) > 0) {
      cy += 12;
      ctx.font = 'bold 11px "Segoe UI", sans-serif';
      ctx.fillStyle = '#fd0';
      ctx.textAlign = 'center';
      ctx.fillText(`Prestige Shop (${singCount} Singularities available)`, x + w/2, cy);
      cy += 14;

      this._prestigeShopBtns = [];
      const purchased = this.prestigePurchases || new Set();
      ctx.font = '10px "Segoe UI", sans-serif';
      ctx.textAlign = 'left';
      for (const item of PRESTIGE_SHOP) {
        const bought = purchased.has(item.id);
        const canBuy = !bought && singCount >= item.cost;
        ctx.fillStyle = bought ? 'rgba(30,50,30,0.5)' : canBuy ? 'rgba(40,40,20,0.5)' : 'rgba(30,30,40,0.3)';
        ctx.fillRect(x + 20, cy - 8, w - 40, 16);
        ctx.fillStyle = bought ? '#4a4' : canBuy ? '#cc8' : '#555';
        ctx.fillText(`${bought ? '✓' : `[${item.cost}]`} ${item.name}: ${item.desc}`, x + 25, cy + 3);
        if (canBuy) {
          this._prestigeShopBtns.push({ x: x+20, y: cy-8, w: w-40, h: 16, item });
        }
        cy += 18;
      }
    }

    cy += 12;
    ctx.font = '11px "Segoe UI", sans-serif';
    ctx.fillStyle = '#555';
    ctx.textAlign = 'center';
    ctx.fillText('Press Escape to close', x + w/2, cy);
    ctx.textAlign = 'left';
  };

  origProto.drawHoverTooltip = function(ctx) {
    // Only show when not placing buildings and not in any panel
    if (this.selectedBuilding || this.showResearchPanel || this.showGoalsPanel || this.showStatsPanel) return;

    const tx = this.mouseTileX;
    const ty = this.mouseTileY;
    const b = this.world.getBuilding(tx, ty);
    const tile = this.world.getTile(tx, ty);

    let lines = [];
    let titleColor = '#dde';

    if (b) {
      const main = b.ref ? this.world.getBuilding(...b.ref.split(',').map(Number)) : b;
      if (main) {
        const def = BUILDINGS[main.type];
        lines.push({ text: def.name, color: '#dde', bold: true });
        lines.push({ text: def.desc, color: '#889' });

        if (main.type === 'extractor') {
          const t = this.world.getTile(main.x, main.y);
          if (t && t.resource) {
            lines.push({ text: `Resource: ${ITEMS[t.resource]?.name} (${t.amount} left)`, color: ITEMS[t.resource]?.color || '#aaa' });
          }
        }
        if (main.type === 'conveyor' && main.outputBuffer) {
          lines.push({ text: `Carrying: ${ITEMS[main.outputBuffer]?.name}`, color: ITEMS[main.outputBuffer]?.color });
        }
        if (['furnace','refinery','synthesizer'].includes(main.type)) {
          if (main.processing && main.currentRecipe) {
            const pt = MACHINE_PROCESS_TIME * (this.completedResearch.has('faster_machines') ? 0.6 : 1) * (main.type === 'synthesizer' ? 1.5 : 1);
            const pct = Math.floor(main.processTimer / pt * 100);
            lines.push({ text: `Crafting: ${ITEMS[main.currentRecipe.output]?.name} (${pct}%)`, color: ITEMS[main.currentRecipe.output]?.color });
          } else if (main.outputBuffer) {
            lines.push({ text: `Output: ${ITEMS[main.outputBuffer]?.name}`, color: ITEMS[main.outputBuffer]?.color });
          } else if (main.inputBuffer.length > 0) {
            lines.push({ text: `Waiting for inputs (${main.inputBuffer.length}/${BUILDINGS[main.type].inputSlots})`, color: '#aa8' });
          } else {
            lines.push({ text: 'Idle', color: '#666' });
          }
        }
        if (main.type === 'storage') {
          lines.push({ text: `Stored: ${main.storedCount}/${(BUILDINGS.storage.capacity || 100) * (this.getBuildingCapacityMultiplier ? this.getBuildingCapacityMultiplier(main) : 1)}`, color: '#aaa' });
        }
      }
    } else if (tile && tile.resource && tile.amount > 0) {
      lines.push({ text: `${ITEMS[tile.resource]?.name} Deposit`, color: ITEMS[tile.resource]?.color, bold: true });
      lines.push({ text: `Amount: ${tile.amount}`, color: '#889' });
      lines.push({ text: 'Place an Extractor here (1)', color: '#556' });
    }

    if (lines.length === 0) return;

    // Draw tooltip near mouse
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const padding = 8;
    const lineHeight = 16;
    const maxWidth = 250;
    ctx.font = '12px "Segoe UI", sans-serif';

    const tooltipW = maxWidth;
    const tooltipH = padding * 2 + lines.length * lineHeight;
    let tooltipX = this.mouseX + 16;
    let tooltipY = this.mouseY - tooltipH / 2;

    // Keep on screen
    if (tooltipX + tooltipW > this.canvas.width) tooltipX = this.mouseX - tooltipW - 16;
    if (tooltipY < 50) tooltipY = 50;
    if (tooltipY + tooltipH > this.canvas.height - 130) tooltipY = this.canvas.height - 130 - tooltipH;

    ctx.fillStyle = 'rgba(10,10,25,0.92)';
    ctx.strokeStyle = 'rgba(100,120,200,0.4)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(tooltipX, tooltipY, tooltipW, tooltipH, 6);
    ctx.fill();
    ctx.stroke();

    let y = tooltipY + padding + 12;
    for (const line of lines) {
      ctx.font = line.bold ? 'bold 12px "Segoe UI", sans-serif' : '12px "Segoe UI", sans-serif';
      ctx.fillStyle = line.color;
      ctx.fillText(line.text, tooltipX + padding, y);
      y += lineHeight;
    }
  };

  // Goal checking
  origProto.checkGoals = function() {
    if (!this.completedGoals) this.completedGoals = new Set();
    for (const goal of GOALS) {
      if (!this.completedGoals.has(goal.id) && goal.check(this)) {
        this.completedGoals.add(goal.id);
        this.audio.play('achievement');
        this.notifications.add(`Goal Complete: ${goal.name}!`, '#fd0');
        if (goal.reward) {
          this.notifications.add(goal.reward, '#aaf');
        }
      }
    }
  };

  // Tutorial
  origProto.updateTutorial = function() {
    if (!this.showTutorial) return;
    if (!this.tutorialDismissed) this.tutorialDismissed = new Set();

    // Find current applicable tutorial step
    for (let i = TUTORIAL_STEPS.length - 1; i >= 0; i--) {
      if (TUTORIAL_STEPS[i].trigger(this) && !this.tutorialDismissed.has(TUTORIAL_STEPS[i].id)) {
        this.tutorialStep = i;
        return;
      }
    }
  };

  origProto.drawTutorial = function(ctx) {
    if (!this.showTutorial) return;
    if (!this.tutorialDismissed) this.tutorialDismissed = new Set();

    const step = TUTORIAL_STEPS[this.tutorialStep];
    if (!step || this.tutorialDismissed.has(step.id)) return;
    if (!step.trigger(this)) return;

    const w = 420;
    const lines = step.text.split('\n');
    const h = 80 + lines.length * 18;
    const x = this.canvas.width / 2 - w / 2;
    const y = 60;

    ctx.fillStyle = 'rgba(10,10,30,0.92)';
    ctx.strokeStyle = 'rgba(100,150,255,0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 10);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 15px "Segoe UI", sans-serif';
    ctx.fillStyle = '#aac';
    ctx.textAlign = 'center';
    ctx.fillText(step.title, x + w/2, y + 28);

    ctx.font = '13px "Segoe UI", sans-serif';
    ctx.fillStyle = '#99a';
    for (let i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], x + w/2, y + 52 + i * 18);
    }

    ctx.font = '11px "Segoe UI", sans-serif';
    ctx.fillStyle = '#666';
    ctx.fillText('Click here or press Enter to dismiss', x + w/2, y + h - 12);
    ctx.textAlign = 'left';

    // Store bounds for click detection
    this._tutorialBounds = { x, y, w, h };
  };

  origProto.drawGoalsPanel = function(ctx) {
    const w = 500;
    const h = 450;
    const x = this.canvas.width / 2 - w / 2;
    const y = this.canvas.height / 2 - h / 2;

    ctx.fillStyle = 'rgba(10,10,30,0.95)';
    ctx.strokeStyle = 'rgba(100,150,255,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 10);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 18px "Segoe UI", sans-serif';
    ctx.fillStyle = '#aac';
    ctx.textAlign = 'center';
    ctx.fillText('Goals & Milestones', x + w/2, y + 30);

    let currentY = y + 55;
    let lastChapter = 0;

    for (const goal of GOALS) {
      if (goal.chapter !== lastChapter) {
        lastChapter = goal.chapter;
        ctx.font = 'bold 13px "Segoe UI", sans-serif';
        ctx.fillStyle = '#668';
        ctx.fillText(`Chapter ${goal.chapter}`, x + w/2, currentY);
        currentY += 20;
      }

      const done = this.completedGoals && this.completedGoals.has(goal.id);
      ctx.font = '12px "Segoe UI", sans-serif';
      ctx.fillStyle = done ? '#4a4' : '#888';
      ctx.textAlign = 'left';
      ctx.fillText(`${done ? '  ' : '  '} ${goal.name}`, x + 20, currentY);
      ctx.fillStyle = done ? '#363' : '#555';
      ctx.textAlign = 'right';
      ctx.fillText(goal.desc, x + w - 20, currentY);
      currentY += 20;

      if (currentY > y + h - 30) break;
    }

    ctx.font = '11px "Segoe UI", sans-serif';
    ctx.fillStyle = '#555';
    ctx.textAlign = 'center';
    const completed = this.completedGoals ? this.completedGoals.size : 0;
    ctx.fillText(`${completed}/${GOALS.length} completed  |  Press G to close`, x + w/2, y + h - 12);
    ctx.textAlign = 'left';
  };

  origProto.drawStatsPanel = function(ctx) {
    const w = 400;
    const h = 560;
    const x = this.canvas.width / 2 - w / 2;
    const y = this.canvas.height / 2 - h / 2;

    ctx.fillStyle = 'rgba(10,10,30,0.95)';
    ctx.strokeStyle = 'rgba(100,150,255,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 10);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 18px "Segoe UI", sans-serif';
    ctx.fillStyle = '#aac';
    ctx.textAlign = 'center';
    ctx.fillText('Production Statistics', x + w/2, y + 30);

    let currentY = y + 60;

    // Overall stats
    ctx.font = '13px "Segoe UI", sans-serif';
    ctx.textAlign = 'left';
    const stats = [
      ['Total Extracted', this.stats.itemsExtracted],
      ['Total Crafted', this.stats.itemsCrafted],
      ['Buildings Placed', this.stats.buildingsPlaced],
      ['Belts Placed', this.stats.beltsPlaced],
      ['Research Done', `${this.stats.researchCompleted}/${Object.keys(RESEARCH_TREE).length}`],
      ['Highest Tier', this.stats.highestTier],
      ['Unique Items', `${this.everProduced ? this.everProduced.size : 0}/${Object.keys(ITEMS).length}`],
      ['Active Buildings', this.buildings.length],
      ['Contracts Done', this.stats.contractsCompleted || 0],
      ['Play Time', this.formatTime(this.totalTime)],
    ];

    for (const [label, value] of stats) {
      ctx.fillStyle = '#888';
      ctx.fillText(label, x + 20, currentY);
      ctx.fillStyle = '#ccc';
      ctx.textAlign = 'right';
      ctx.fillText(String(value), x + w - 20, currentY);
      ctx.textAlign = 'left';
      currentY += 22;
    }

    currentY += 10;
    ctx.font = 'bold 13px "Segoe UI", sans-serif';
    ctx.fillStyle = '#668';
    ctx.fillText('Production Rates (per min)', x + 20, currentY);
    currentY += 20;

    // Production rates
    if (this.productionTracker) {
      const rates = Object.entries(this.productionTracker.rates)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);

      ctx.font = '12px "Segoe UI", sans-serif';
      for (const [item, rate] of rates) {
        if (rate <= 0) continue;
        ctx.fillStyle = ITEMS[item]?.color || '#888';
        ctx.textAlign = 'left';
        ctx.fillText(ITEMS[item]?.name || item, x + 30, currentY);
        ctx.fillStyle = '#aaa';
        ctx.textAlign = 'right';
        ctx.fillText(`${rate}/min`, x + w - 20, currentY);
        ctx.textAlign = 'left';
        currentY += 18;
        if (currentY > y + h - 120) break;
      }

      // Mini production chart
      const snaps = this.productionTracker.rateSnapshots || [];
      if (snaps.length > 2) {
        currentY += 8;
        const cW = w - 40, cH = 35, cX = x + 20, cY = currentY;
        ctx.fillStyle = 'rgba(20,20,40,0.5)';
        ctx.fillRect(cX, cY, cW, cH);
        const maxR = Math.max(1, ...snaps.map(s => s.r));
        ctx.strokeStyle = '#4af';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let i = 0; i < snaps.length; i++) {
          const sx2 = cX + (i / (snaps.length - 1)) * cW;
          const sy2 = cY + cH - (snaps[i].r / maxR) * (cH - 2);
          i === 0 ? ctx.moveTo(sx2, sy2) : ctx.lineTo(sx2, sy2);
        }
        ctx.stroke();
        ctx.font = '7px sans-serif';
        ctx.fillStyle = '#445';
        ctx.textAlign = 'right';
        ctx.fillText(`${Math.round(maxR)}/m`, cX + cW, cY - 1);
        ctx.textAlign = 'left';
        currentY += cH + 8;
      }
    }

    ctx.font = '11px "Segoe UI", sans-serif';
    // Personal records section
    if (this.records) {
      currentY += 15;
      ctx.font = 'bold 13px "Segoe UI", sans-serif';
      ctx.fillStyle = '#886';
      ctx.fillText('Personal Records', x + 20, currentY);
      currentY += 20;

      ctx.font = '12px "Segoe UI", sans-serif';
      const records = [
        ['Fastest Singularity', this.records.fastestSingularity ? this.formatTime(this.records.fastestSingularity) : 'Not yet'],
        ['Peak Production Rate', `${this.records.highestProductionRate}/min`],
        ['Largest Factory', `${this.records.largestFactory} buildings`],
        ['Most Items Produced', this.records.mostItemsProduced.toLocaleString()],
        ['Total Playtime', this.formatTime(this.records.totalPlaytime)],
      ];
      for (const [label, value] of records) {
        if (currentY > y + h - 30) break;
        ctx.fillStyle = '#776';
        ctx.textAlign = 'left';
        ctx.fillText(label, x + 30, currentY);
        ctx.fillStyle = '#cc8';
        ctx.textAlign = 'right';
        ctx.fillText(String(value), x + w - 20, currentY);
        ctx.textAlign = 'left';
        currentY += 18;
      }
    }

    // Previous run comparison
    if (this.previousRun && currentY < y + h - 40) {
      currentY += 5;
      ctx.font = 'bold 11px "Segoe UI", sans-serif';
      ctx.fillStyle = '#558';
      ctx.fillText('Previous Run', x + 20, currentY);
      currentY += 16;
      ctx.font = '11px "Segoe UI", sans-serif';
      const prev = this.previousRun;
      const currItems = this.stats.itemsExtracted + this.stats.itemsCrafted;
      const prevItems = prev.items;
      const timeDiff = this.totalTime < prev.time;
      ctx.fillStyle = '#667';
      ctx.fillText(`Time: ${this.formatTime(prev.time)}`, x + 30, currentY);
      ctx.fillStyle = timeDiff ? '#4a4' : '#a44';
      ctx.textAlign = 'right';
      ctx.fillText(timeDiff ? 'Faster!' : '', x + w - 20, currentY);
      ctx.textAlign = 'left';
    }

    ctx.fillStyle = '#555';
    ctx.textAlign = 'center';
    ctx.fillText('Press P to close', x + w/2, y + h - 12);
    ctx.textAlign = 'left';
  };

  // Enhanced save
  origProto.saveGame = function() {
    const save = {
      version: 3,
      seed: this.world.seed,
      inventory: this.inventory,
      completedResearch: [...this.completedResearch],
      researchProgress: this.researchProgress,
      activeResearch: this.activeResearch,
      achievementsEarned: [...this.achievementsEarned],
      stats: this.stats,
      totalTime: this.totalTime,
      camera: { x: this.camera.x, y: this.camera.y, zoom: this.camera.targetZoom },
      everProduced: this.everProduced ? [...this.everProduced] : [],
      productionCounts: this.productionCounts || {},
      completedGoals: this.completedGoals ? [...this.completedGoals] : [],
      tutorialDismissed: this.tutorialDismissed ? [...this.tutorialDismissed] : [],
      ascensionLevel: this.ascensionLevel || 0,
      singularitiesTotal: this.singularitiesTotal || 0,
      contracts: (this.contracts || []).map(c => ({...c, _bounds: undefined})),
      previousRun: this.previousRun || null,
      prestigePurchases: this.prestigePurchases ? [...this.prestigePurchases] : [],
      challengeRecords: this.challengeRecords || {},
      activeChallenge: this.activeChallenge || null,
      bookmarks: this.bookmarks || [],
      records: this.records || {},
      earnedMilestones: this.earnedMilestones ? [...this.earnedMilestones] : [],
      autoResearchEnabled: this.autoResearchEnabled || false,
      activeEvent: this.activeEvent,
      eventTimer: this.eventTimer,
      nextEventTime: this.nextEventTime,
      blueprints: this.blueprintSystem ? this.blueprintSystem.blueprints : [],
      buildings: this.buildings.map(b => ({
        type: b.type, x: b.x, y: b.y, size: b.size,
        direction: b.direction,
        inputBuffer: b.inputBuffer, outputBuffer: b.outputBuffer,
        processTimer: b.processTimer, processing: b.processing,
        currentRecipe: b.currentRecipe, extractTimer: b.extractTimer,
        stored: b.stored, storedCount: b.storedCount,
        splitToggle: b.splitToggle, paired: b.paired,
        pairX: b.pairX, pairY: b.pairY,
        isEntrance: b.isEntrance, researchOutput: b.researchOutput,
        lockedRecipe: b.lockedRecipe || null,
        upgradeLevel: b.upgradeLevel || 0,
        filterItem: b.filterItem || null,
        heldItem: b.heldItem || null,
      })),
      tileAmounts: this.world.tiles.reduce((acc, tile, i) => {
        if (tile && tile.resource) acc[i] = tile.amount;
        return acc;
      }, {}),
    };

    try {
      localStorage.setItem('elemental_forge_save', JSON.stringify(save));
    } catch(e) {
      console.error('Save failed:', e);
    }
  };

  // Enhanced load
  const origLoadGameFn = origProto.loadGame;
  origProto.loadGame = function() {
    try {
      const data = localStorage.getItem('elemental_forge_save');
      if (!data) return;

      const save = JSON.parse(data);
      if (save.version < 1) return;

      this.world = new World(WORLD_WIDTH, WORLD_HEIGHT, save.seed);

      if (save.tileAmounts) {
        for (const [idx, amount] of Object.entries(save.tileAmounts)) {
          if (this.world.tiles[idx]) this.world.tiles[idx].amount = amount;
        }
      }

      this.inventory = save.inventory || {};
      this.completedResearch = new Set(save.completedResearch || []);
      this.researchProgress = save.researchProgress || {};
      this.activeResearch = save.activeResearch;
      this.achievementsEarned = new Set(save.achievementsEarned || []);
      this.stats = save.stats || this.stats;
      this.totalTime = save.totalTime || 0;

      // Enhanced data
      this.everProduced = new Set(save.everProduced || []);
      this.productionCounts = save.productionCounts || {};
      this.completedGoals = new Set(save.completedGoals || []);
      this.tutorialDismissed = new Set(save.tutorialDismissed || []);
      this.ascensionLevel = save.ascensionLevel || 0;
      this.singularitiesTotal = save.singularitiesTotal || 0;
      this.contracts = save.contracts || [];
      this.previousRun = save.previousRun || null;
      this.prestigePurchases = new Set(save.prestigePurchases || []);
      this.challengeRecords = save.challengeRecords || {};
      this.activeChallenge = save.activeChallenge || null;
      if (save.bookmarks) this.bookmarks = save.bookmarks;
      if (save.records) this.records = { ...this.records, ...save.records };
      this.earnedMilestones = new Set(save.earnedMilestones || []);
      this.autoResearchEnabled = save.autoResearchEnabled || false;
      this.activeEvent = save.activeEvent || null;
      this.eventTimer = save.eventTimer || 0;
      this.nextEventTime = save.nextEventTime || 180;
      if (this.blueprintSystem && save.blueprints) {
        this.blueprintSystem.blueprints = save.blueprints;
      }

      if (save.camera) {
        this.camera.x = save.camera.x;
        this.camera.y = save.camera.y;
        this.camera.zoom = save.camera.zoom;
        this.camera.targetZoom = save.camera.zoom;
      }

      this.buildings = [];
      for (const bs of (save.buildings || [])) {
        const building = { ...bs };
        this.world.setBuilding(bs.x, bs.y, building);
        this.buildings.push(building);
      }

      this.updateBuildPanel();
      this.updateResourceDisplay();
      this.minimapDirty = true;
      this.notifications.add('Game loaded!', '#4f4');
    } catch(e) {
      console.error('Load failed:', e);
    }
  };

  // Enhanced keyboard handler - add new hotkeys
  const origOnKeyDown = origProto.onKeyDown;
  origProto.onKeyDown = function(e) {
    this.keys[e.key.toLowerCase()] = true;

    // Konami code easter egg
    if (!this._konamiBuffer) this._konamiBuffer = [];
    const konamiSeq = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
    this._konamiBuffer.push(e.key);
    if (this._konamiBuffer.length > 10) this._konamiBuffer.shift();
    if (this._konamiBuffer.length === 10 && this._konamiBuffer.every((k,i) => k.toLowerCase() === konamiSeq[i].toLowerCase())) {
      this._konamiBuffer = [];
      for (const id of Object.keys(ITEMS)) {
        this.inventory[id] = (this.inventory[id] || 0) + 10;
      }
      this.audio.play('achievement');
      this.notifications.add('CHEAT ACTIVATED: +10 of every item!', '#f4f');
      this._discoveryFlash = 1.0;
      this.updateResourceDisplay();
      return;
    }

    // Map bookmarks: Ctrl+1-5 to set, Alt+1-5 to jump
    if (e.ctrlKey && e.key >= '1' && e.key <= '5') {
      const idx = parseInt(e.key) - 1;
      this.bookmarks[idx] = { x: this.camera.x, y: this.camera.y, zoom: this.camera.targetZoom };
      this.notifications.add(`Bookmark ${e.key} saved`, '#4af');
      e.preventDefault();
      return;
    }
    if (e.altKey && e.key >= '1' && e.key <= '5') {
      const idx = parseInt(e.key) - 1;
      if (this.bookmarks[idx]) {
        this.camera.x = this.bookmarks[idx].x;
        this.camera.y = this.bookmarks[idx].y;
        this.camera.targetZoom = this.bookmarks[idx].zoom;
        this.notifications.add(`Jumped to bookmark ${e.key}`, '#4af');
      }
      e.preventDefault();
      return;
    }

    // Undo
    if (e.ctrlKey && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      this.performUndo();
      return;
    }

    // Blueprint hotkeys
    if (e.ctrlKey && e.key.toLowerCase() === 'c') {
      if (this.blueprintSystem) {
        this.blueprintSystem.endSelect();
      }
      return;
    }
    if (e.ctrlKey && e.key.toLowerCase() === 'v') {
      if (this.blueprintSystem && this.blueprintSystem.clipboard) {
        this.blueprintSystem.paste(this.mouseTileX, this.mouseTileY);
      }
      return;
    }

    // New panel hotkeys
    if (e.key.toLowerCase() === 'g' && !e.ctrlKey) {
      this.showGoalsPanel = !this.showGoalsPanel;
      this.showStatsPanel = false;
      return;
    }
    if (e.key.toLowerCase() === 'p' && !e.ctrlKey) {
      this.showStatsPanel = !this.showStatsPanel;
      this.showGoalsPanel = false;
      return;
    }
    if (e.key.toLowerCase() === 'h' && !e.ctrlKey) {
      this.showAscensionPanel = !this.showAscensionPanel;
      return;
    }
    if (e.key.toLowerCase() === 'q' && !e.ctrlKey) {
      this.showProductionOverlay = !this.showProductionOverlay;
      return;
    }
    if (e.key === 'F1' || e.key === '?') {
      e.preventDefault();
      this.showHelpPanel = !this.showHelpPanel;
      return;
    }
    // Follow mode - track items through factory
    if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !this.showTitleScreen) {
      if (this.followMode) {
        this.followMode = false;
        this.notifications.add('Follow mode disabled', '#888');
      } else if (this.selectedEntity) {
        this.followMode = true;
        this.followTarget = this.selectedEntity;
        this.notifications.add(`Following: ${BUILDINGS[this.selectedEntity.type]?.name}`, '#4af');
      }
      return;
    }
    if (e.key.toLowerCase() === 'l' && !e.ctrlKey && !this.showTitleScreen) {
      this.showNotifLog = !this.showNotifLog;
      return;
    }
    if (e.key.toLowerCase() === 'j' && !e.ctrlKey && !this.showTitleScreen) {
      this.showChallenges = !this.showChallenges;
      return;
    }
    if (e.key.toLowerCase() === 'e' && !e.ctrlKey && !this.showTitleScreen) {
      this.showEncyclopedia = !this.showEncyclopedia;
      this.encyclopediaTab = -1;
      this.encyclopediaScroll = 0;
      return;
    }
    if (e.key === 'F5' && this.showTitleScreen) {
      e.preventDefault();
      // Generate new world seed
      this.world = new World(WORLD_WIDTH, WORLD_HEIGHT);
      this.minimapDirty = true;
      this.notifications.add(`New seed: ${this.world.seed}`, '#4af');
      return;
    }

    // Dismiss tutorial
    if (e.key === 'Enter') {
      const step = TUTORIAL_STEPS[this.tutorialStep];
      if (step && this.tutorialDismissed) {
        this.tutorialDismissed.add(step.id);
      }
    }

    // Blueprint selection (Shift+drag)
    if (e.key === 'Shift') {
      if (this.blueprintSystem && !this.selectedBuilding) {
        this.blueprintSystem.startSelect(this.mouseTileX, this.mouseTileY);
      }
    }

    // Original hotkeys
    switch(e.key.toLowerCase()) {
      case 'escape':
        this.selectedBuilding = null;
        // If any panel is open, close it. Otherwise toggle settings.
        if (this.showResearchPanel || this.showGoalsPanel || this.showStatsPanel ||
            this.showAscensionPanel || this.showEncyclopedia || this.showHelpPanel || this.showSettings ||
            this.showChallenges || this.showNotifLog) {
          this.showResearchPanel = false;
          this.showGoalsPanel = false;
          this.showStatsPanel = false;
          this.showAscensionPanel = false;
          this.showEncyclopedia = false;
          this.showHelpPanel = false;
          this.showSettings = false;
          this.showChallenges = false;
          this.showNotifLog = false;
        } else if (this.selectedBuilding) {
          this.selectedBuilding = null;
        } else {
          this.showSettings = !this.showSettings;
        }
        this.selectEntity(null);
        if (this.blueprintSystem) this.blueprintSystem.selecting = false;
        this.updateBuildPanel();
        this.updateResearchPanel();
        break;
      case 'r':
        if (!e.ctrlKey) this.rotateBuildDirection();
        break;
      case 't':
        if (!e.ctrlKey) {
          this.showResearchPanel = !this.showResearchPanel;
          this.updateResearchPanel();
        }
        break;
      case '1': this.selectBuildingType('extractor'); break;
      case '2': this.selectBuildingType('conveyor'); break;
      case '3': this.selectBuildingType('splitter'); break;
      case '4': this.selectBuildingType('merger'); break;
      case '5': this.selectBuildingType('underground_belt'); break;
      case '6': this.selectBuildingType('furnace'); break;
      case '7': this.selectBuildingType('refinery'); break;
      case '8': this.selectBuildingType('synthesizer'); break;
      case '9': this.selectBuildingType('storage'); break;
      case '0': this.selectBuildingType('research_lab'); break;
      case 'x': if (!e.ctrlKey) this.selectBuildingType('trash'); break;
      case 'i': if (!e.ctrlKey) this.selectBuildingType('inserter'); break;
      case ' ':
        e.preventDefault();
        this.paused = !this.paused;
        break;
      case '+': case '=': {
        const sp = [1,2,5,10,20];
        const ci = sp.indexOf(this.gameSpeed);
        if (ci < sp.length - 1) { this.gameSpeed = sp[ci+1]; this.paused = false; this.buildSpeedControls(); }
        break;
      }
      case '-': case '_': {
        const sp2 = [1,2,5,10,20];
        const ci2 = sp2.indexOf(this.gameSpeed);
        if (ci2 > 0) { this.gameSpeed = sp2[ci2-1]; this.buildSpeedControls(); }
        break;
      }
    }
  };

  const origOnKeyUp = origProto.onKeyUp;
  origProto.onKeyUp = function(e) {
    this.keys[e.key.toLowerCase()] = false;

    if (e.key === 'Shift' && this.blueprintSystem) {
      this.blueprintSystem.endSelect();
    }
  };

  // Enhanced mouse move for blueprint selection
  const origOnMouseMove = origProto.onMouseMove;
  origProto.onMouseMove = function(e) {
    origOnMouseMove.call(this, e);

    if (this.blueprintSystem && this.blueprintSystem.selecting) {
      this.blueprintSystem.updateSelect(this.mouseTileX, this.mouseTileY);
    }
  };

  // Enhanced mouse down for tutorial dismiss
  const origOnMouseDown = origProto.onMouseDown;
  origProto.onMouseDown = function(e) {
    // Challenge clicks
    if (this.showChallenges && this._challengeBtns) {
      const rect3 = this.canvas.getBoundingClientRect();
      const mx3 = e.clientX - rect3.left;
      const my3 = e.clientY - rect3.top;
      for (const btn of this._challengeBtns) {
        if (mx3 >= btn.x && mx3 <= btn.x + btn.w && my3 >= btn.y && my3 <= btn.y + btn.h) {
          if (confirm(`Start "${btn.challenge.name}" challenge? This will reset your current game.`)) {
            this.startChallenge(btn.challenge);
          }
          return;
        }
      }
      // Daily challenge
      if (this._dailyChallengeBtn) {
        const db = this._dailyChallengeBtn;
        if (mx3 >= db.x && mx3 <= db.x + db.w && my3 >= db.y && my3 <= db.y + db.h) {
          if (confirm('Start Daily Challenge? This will reset your current game.')) {
            this.startDailyChallenge();
          }
          return;
        }
      }
    }

    // Settings clicks
    if (this.showSettings) {
      const rect2 = this.canvas.getBoundingClientRect();
      const mx2 = e.clientX - rect2.left;
      const my2 = e.clientY - rect2.top;
      const inBtn = (btn) => btn && mx2 >= btn.x && mx2 <= btn.x + btn.w && my2 >= btn.y && my2 <= btn.y + btn.h;

      if (inBtn(this._settingSoundBtn)) {
        this.audio.enabled = !this.audio.enabled;
        return;
      }
      if (inBtn(this._settingMusicBtn)) {
        if (this.audio.ambientPlaying) this.audio.stopAmbient();
        else this.audio.startAmbient();
        return;
      }
      if (inBtn(this._settingEdgeBtn)) {
        this.edgeScrollEnabled = !this.edgeScrollEnabled;
        return;
      }
      if (inBtn(this._settingDeleteBtn)) {
        if (confirm('Are you sure you want to delete your save?')) {
          localStorage.removeItem('elemental_forge_save');
          location.reload();
        }
        return;
      }
      // Save slot clicks
      if (this._saveSlotBtns) {
        for (const slot of this._saveSlotBtns) {
          if (inBtn(slot)) {
            if (slot.hasData) {
              const choice = confirm(`Slot ${slot.slot} has data.\nOK = Load this slot\nCancel = Overwrite with current save`);
              if (choice) {
                // Load from slot
                const data = localStorage.getItem(slot.key);
                if (data) {
                  localStorage.setItem('elemental_forge_save', data);
                  location.reload();
                }
              } else {
                // Save to slot
                const current = localStorage.getItem('elemental_forge_save');
                if (current) {
                  localStorage.setItem(slot.key, current);
                  this.notifications.add(`Saved to Slot ${slot.slot}`, '#4f4');
                }
              }
            } else {
              // Save to empty slot
              const current = localStorage.getItem('elemental_forge_save');
              if (current) {
                localStorage.setItem(slot.key, current);
                this.notifications.add(`Saved to Slot ${slot.slot}`, '#4f4');
              }
            }
            return;
          }
        }
      }
    }

    // Encyclopedia clicks
    if (this.showEncyclopedia) {
      const rect2 = this.canvas.getBoundingClientRect();
      const mx2 = e.clientX - rect2.left;
      const my2 = e.clientY - rect2.top;
      // Tab clicks
      if (this._encyclopediaTabs) {
        for (const tab of this._encyclopediaTabs) {
          if (mx2 >= tab.x && mx2 <= tab.x + tab.w && my2 >= tab.y && my2 <= tab.y + tab.h) {
            this.encyclopediaTab = tab.tier;
            this.encyclopediaScroll = 0;
            this.encyclopediaSelectedItem = null;
            return;
          }
        }
      }
      // Item clicks - toggle production chain
      if (this._encyclopediaItemBtns) {
        for (const btn of this._encyclopediaItemBtns) {
          if (mx2 >= btn.x && mx2 <= btn.x + btn.w && my2 >= btn.y && my2 <= btn.y + btn.h) {
            this.encyclopediaSelectedItem = this.encyclopediaSelectedItem === btn.id ? null : btn.id;
            return;
          }
        }
      }
    }

    // Check contract click
    if (this.contracts) {
      const rect2 = this.canvas.getBoundingClientRect();
      const mx2 = e.clientX - rect2.left;
      const my2 = e.clientY - rect2.top;
      for (const c of this.contracts) {
        if (c._bounds && !c.active && !c.completed && !c.failed) {
          const b2 = c._bounds;
          if (mx2 >= b2.x && mx2 <= b2.x + b2.w && my2 >= b2.y && my2 <= b2.y + b2.h) {
            this.startContract(c);
            return;
          }
        }
      }
    }

    // Prestige shop clicks
    if (this.showAscensionPanel && this._prestigeShopBtns) {
      const rect = this.canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      for (const btn of this._prestigeShopBtns) {
        if (mx >= btn.x && mx <= btn.x + btn.w && my >= btn.y && my <= btn.y + btn.h) {
          if (!this.prestigePurchases) this.prestigePurchases = new Set();
          this.inventory.singularity = (this.inventory.singularity || 0) - btn.item.cost;
          this.prestigePurchases.add(btn.item.id);
          this.audio.play('research');
          this.notifications.add(`Purchased: ${btn.item.name}!`, '#fd0');
          this.updateResourceDisplay();
          return;
        }
      }
    }

    // Check ascension panel click
    if (this.showAscensionPanel && this._ascensionBtnBounds) {
      const rect = this.canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const ab = this._ascensionBtnBounds;
      if (mx >= ab.x && mx <= ab.x + ab.w && my >= ab.y && my <= ab.y + ab.h) {
        this.performAscension();
        return;
      }
    }

    // Check tutorial click
    if (this._tutorialBounds) {
      const rect = this.canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const tb = this._tutorialBounds;
      if (mx >= tb.x && mx <= tb.x + tb.w && my >= tb.y && my <= tb.y + tb.h) {
        const step = TUTORIAL_STEPS[this.tutorialStep];
        if (step && this.tutorialDismissed) {
          this.tutorialDismissed.add(step.id);
        }
        return;
      }
    }

    origOnMouseDown.call(this, e);
  };

  // Now create the game
  window.game = new Game();

  // Initialize enhancements
  window.game.initEnhancements();

  // Re-load to pick up enhanced data
  window.game.loadGame();
});

// Remove the original window.onload
// (It's already been overridden above)

// ============================================================
// PRESTIGE / ASCENSION SYSTEM
// ============================================================
// After creating Singularity, players can "Ascend" which:
// - Resets the map and buildings
// - Keeps research, achievements, and goals
// - Grants permanent multipliers
// - Unlocks new recipes and buildings
// - Increases resource density
// This creates an infinite scaling loop for 100+ hours

// Prestige shop items (bought with Singularities during Ascension)
const PRESTIGE_SHOP = [
  { id: 'start_steam', name: 'Steam Starter', desc: 'Start with 20 Steam after Ascension', cost: 2, effect: { startItem: 'steam', amount: 20 } },
  { id: 'start_metal', name: 'Metal Starter', desc: 'Start with 10 Metal after Ascension', cost: 3, effect: { startItem: 'metal', amount: 10 } },
  { id: 'start_crystal', name: 'Crystal Starter', desc: 'Start with 10 Crystal after Ascension', cost: 3, effect: { startItem: 'crystal', amount: 10 } },
  { id: 'bigger_map', name: 'Rich Deposits', desc: '+50% resource deposit amounts', cost: 5, effect: { depositBonus: 0.5 } },
  { id: 'fast_start', name: 'Quick Start', desc: 'Start with 4 free Extractors', cost: 4, effect: { freeExtractors: 4 } },
  { id: 'extra_contracts', name: 'Contract Master', desc: '5 contracts instead of 3', cost: 3, effect: { extraContracts: 2 } },
  { id: 'lucky_events', name: 'Lucky Star', desc: 'Events happen 2x more often', cost: 5, effect: { eventFreq: 0.5 } },
];

const ASCENSION_BONUSES = [
  { level: 1, desc: 'Extractors 2x faster', effect: 'extractor_2x' },
  { level: 2, desc: 'Machines 2x faster', effect: 'machine_2x' },
  { level: 3, desc: 'Belts 2x faster', effect: 'belt_2x' },
  { level: 4, desc: 'Start with all Tier 1 research', effect: 'start_t1_research' },
  { level: 5, desc: 'Double resource density', effect: 'double_resources' },
  { level: 6, desc: 'Extractors 3x faster', effect: 'extractor_3x' },
  { level: 7, desc: 'Start with all Tier 2 research', effect: 'start_t2_research' },
  { level: 8, desc: 'Triple resource density', effect: 'triple_resources' },
  { level: 9, desc: 'Machines 3x faster', effect: 'machine_3x' },
  { level: 10, desc: 'Singularity Master - all bonuses doubled', effect: 'master' },
];

// Extend the game with ascension system after it's created
const _origInitEnhancements = Game.prototype.initEnhancements;
Game.prototype.initEnhancements = function() {
  _origInitEnhancements.call(this);
  this.ascensionLevel = 0;
  this.singularitiesTotal = 0;
  this.showAscensionPanel = false;

  // Prestige multipliers based on ascension level
  this.getExtractorSpeedMul = () => {
    let mul = 1;
    if (this.completedResearch.has('faster_extractors')) mul *= 0.667;
    if (this.ascensionLevel >= 1) mul *= 0.5;
    if (this.ascensionLevel >= 6) mul *= 0.33;
    if (this.getEventSpeedMultiplier) mul *= this.getEventSpeedMultiplier('extractor');
    const milestoneBonus = this.getMilestoneBonus ? this.getMilestoneBonus('extract') : 0;
    if (milestoneBonus > 0) mul *= 1 / (1 + milestoneBonus);
    return mul;
  };

  this.getBeltSpeedMul = () => {
    let mul = 1;
    if (this.completedResearch.has('faster_belts')) mul *= 1.5;
    if (this.ascensionLevel >= 3) mul *= 2;
    if (this.getEventSpeedMultiplier) mul *= this.getEventSpeedMultiplier('belt');
    const milestoneBonus = this.getMilestoneBonus ? this.getMilestoneBonus('belt') : 0;
    if (milestoneBonus > 0) mul *= (1 + milestoneBonus);
    return mul;
  };

  this.getMachineSpeedMul = () => {
    let mul = 1;
    if (this.completedResearch.has('faster_machines')) mul *= 0.6;
    if (this.ascensionLevel >= 2) mul *= 0.5;
    if (this.ascensionLevel >= 9) mul *= 0.33;
    if (this.getEventSpeedMultiplier) mul *= this.getEventSpeedMultiplier('machine');
    const milestoneBonus = this.getMilestoneBonus ? this.getMilestoneBonus('machine') : 0;
    if (milestoneBonus > 0) mul *= 1 / (1 + milestoneBonus);
    return mul;
  };
};

// Override update to use ascension multipliers
const _origUpdate = Game.prototype.update;
Game.prototype.update = function(dt) {
  if (this.paused) return;

  dt *= this.gameSpeed;
  this.totalTime += dt;

  // Camera keyboard movement
  const camSpeed = 400 / this.camera.zoom;
  if (this.keys['w'] || this.keys['arrowup'])    this.camera.y -= camSpeed * dt;
  if (this.keys['s'] || this.keys['arrowdown'])   this.camera.y += camSpeed * dt;
  if (this.keys['a'] || this.keys['arrowleft'])   this.camera.x -= camSpeed * dt;
  if (this.keys['d'] || this.keys['arrowright'])  this.camera.x += camSpeed * dt;

  // Edge scrolling (mouse near screen edges)
  if (!this.isDragging && !this.showTitleScreen && document.hasFocus() && this.edgeScrollEnabled !== false) {
    const edgeSize = 20;
    const edgeSpeed = camSpeed * 0.7;
    if (this.mouseX < edgeSize) this.camera.x -= edgeSpeed * dt;
    if (this.mouseX > this.canvas.width - edgeSize) this.camera.x += edgeSpeed * dt;
    if (this.mouseY < edgeSize + 48) {} // skip top bar area
    else if (this.mouseY < edgeSize + 48 + edgeSize) this.camera.y -= edgeSpeed * dt;
    if (this.mouseY > this.canvas.height - edgeSize - 120) {} // skip build panel
  }

  this.camera.update();

  // Follow mode - smoothly track a building
  if (this.followMode && this.followTarget) {
    const ft = this.followTarget;
    const targetX = ft.x * TILE_SIZE + (ft.size || 1) * TILE_SIZE / 2;
    const targetY = ft.y * TILE_SIZE + (ft.size || 1) * TILE_SIZE / 2;
    this.camera.x += (targetX - this.camera.x) * 0.05;
    this.camera.y += (targetY - this.camera.y) * 0.05;

    // Auto-follow output chain: when output is pushed, follow the next building
    if (ft.type === 'conveyor' && !ft.outputBuffer) {
      const dir = DIR[ft.direction];
      const next = this.world.getBuilding(ft.x + dir.x, ft.y + dir.y);
      if (next && !next.ref) {
        this.followTarget = next;
      }
    }
  }

  // Use ascension-aware multipliers
  const extractorMul = this.getExtractorSpeedMul ? this.getExtractorSpeedMul() :
    (this.completedResearch.has('faster_extractors') ? 0.667 : 1);
  const beltMul = this.getBeltSpeedMul ? this.getBeltSpeedMul() :
    (this.completedResearch.has('faster_belts') ? 1.5 : 1);
  const machineMul = this.getMachineSpeedMul ? this.getMachineSpeedMul() :
    (this.completedResearch.has('faster_machines') ? 0.6 : 1);

  for (const b of this.buildings) {
    switch(b.type) {
      case 'extractor': this.updateExtractor(b, dt, extractorMul); break;
      case 'conveyor': this.updateConveyor(b, dt, beltMul); break;
      case 'splitter': this.updateSplitter(b, dt, beltMul); break;
      case 'merger': this.updateMerger(b, dt, beltMul); break;
      case 'underground_belt': this.updateUndergroundBelt(b, dt, beltMul); break;
      case 'furnace': case 'refinery': case 'synthesizer':
        this.updateMachine(b, dt, machineMul); break;
      case 'storage': this.updateStorage(b, dt); break;
      case 'research_lab': this.updateResearchLab(b, dt, machineMul); break;
      case 'trash': this.updateTrash(b, dt); break;
      case 'infinite_well': this.updateInfiniteWell(b, dt, extractorMul); break;
      case 'filter_splitter': this.updateFilterSplitter(b, dt, beltMul); break;
      case 'inserter': this.updateInserter(b, dt); break;
    }
  }

  this.updateFloatingItems(dt, beltMul);
  this.particles.update(dt);
  this.notifications.update(dt);

  if (this.frame % 60 === 0) {
    this.checkAchievements();
    this.checkMilestones();
    if (this.activeChallenge) this.checkChallengeComplete();
    // Update records
    if (this.records) {
      const total = this.stats.itemsExtracted + this.stats.itemsCrafted;
      if (total > this.records.mostItemsProduced) this.records.mostItemsProduced = total;
      if (this.stats.buildingsPlaced > this.records.largestFactory) this.records.largestFactory = this.stats.buildingsPlaced;
      if (this.productionTracker) {
        const rate = this.productionTracker.getTotalRate();
        if (rate > this.records.highestProductionRate) this.records.highestProductionRate = Math.round(rate * 10) / 10;
      }
      this.records.totalPlaytime = this.totalTime;
    }
  }
  if (this.productionTracker) this.productionTracker.calculate();
  if (this.frame % 60 === 30) this.checkGoals();
  this.updateTutorial();
  if (this.contracts) this.updateContracts(dt);
};

// Ascension function
Game.prototype.performAscension = function() {
  if (!this.everProduced || !this.everProduced.has('singularity')) {
    this.notifications.add('You need to produce a Singularity first!', '#f66');
    return;
  }

  // Save previous run stats for comparison
  this.previousRun = {
    time: this.totalTime,
    items: this.stats.itemsExtracted + this.stats.itemsCrafted,
    buildings: this.stats.buildingsPlaced,
    singularities: this.productionCounts?.singularity || 0,
  };

  this.ascensionLevel = (this.ascensionLevel || 0) + 1;
  this.singularitiesTotal = (this.singularitiesTotal || 0) + (this.productionCounts?.singularity || 0);

  // Keep: research, achievements, goals, ascension level, total singularities, stats
  const keepResearch = new Set(this.completedResearch);
  const keepAchievements = new Set(this.achievementsEarned);
  const keepGoals = new Set(this.completedGoals);
  const keepStats = { ...this.stats };
  const keepTime = this.totalTime;
  const keepBlueprints = this.blueprintSystem ? [...this.blueprintSystem.blueprints] : [];
  const keepTutorial = new Set(this.tutorialDismissed || []);

  // Reset world
  const newSeed = Math.floor(Math.random() * 999999);
  this.world = new World(WORLD_WIDTH, WORLD_HEIGHT, newSeed);

  // Apply resource density bonus
  if (this.ascensionLevel >= 5) {
    for (const tile of this.world.tiles) {
      if (tile && tile.resource) tile.amount *= 2;
    }
  }
  if (this.ascensionLevel >= 8) {
    for (const tile of this.world.tiles) {
      if (tile && tile.resource) tile.amount = Math.floor(tile.amount * 1.5);
    }
  }

  // Reset game state
  this.buildings = [];
  this.inventory = {};
  this.researchProgress = {};
  this.activeResearch = null;
  this.floatingItems = [];
  this.everProduced = new Set();
  this.productionCounts = {};

  // Restore kept state
  this.completedResearch = keepResearch;
  this.achievementsEarned = keepAchievements;
  this.completedGoals = keepGoals;
  this.stats = keepStats;
  this.stats.buildingsPlaced = 0; // Reset building count for new run
  this.stats.beltsPlaced = 0;
  this.totalTime = keepTime;
  if (this.blueprintSystem) this.blueprintSystem.blueprints = keepBlueprints;
  this.tutorialDismissed = keepTutorial;

  // Apply start-with-research bonuses
  if (this.ascensionLevel >= 4) {
    for (const [id, r] of Object.entries(RESEARCH_TREE)) {
      if (r.tier <= 1) this.completedResearch.add(id);
    }
  }
  if (this.ascensionLevel >= 7) {
    for (const [id, r] of Object.entries(RESEARCH_TREE)) {
      if (r.tier <= 2) this.completedResearch.add(id);
    }
  }

  // Reset camera to center
  this.camera.x = WORLD_WIDTH / 2 * TILE_SIZE;
  this.camera.y = WORLD_HEIGHT / 2 * TILE_SIZE;

  this.showAscensionPanel = false;
  this.minimapDirty = true;
  this.updateBuildPanel();
  this.updateResourceDisplay();

  this.audio.play('achievement');
  this.notifications.add(`Ascension ${this.ascensionLevel} complete!`, '#fd0');
  this.notifications.add(ASCENSION_BONUSES[Math.min(this.ascensionLevel - 1, ASCENSION_BONUSES.length - 1)].desc, '#4af');

  this.saveGame();
};
