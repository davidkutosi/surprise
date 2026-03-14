// ===== GAME DATA =====
const GAMES = [
  {
    id: 0,
    name: "Dragon Kingdom Online",
    creator: "BloxStudio Games",
    desc: "Forge your destiny in a vast medieval world. Battle fearsome dragons, build mighty empires, trade with merchants, and conquer the realm. With hundreds of quests and daily events, the adventure never ends!",
    players: "2.4M",
    visits: "1.2B",
    rating: 98,
    likes: "4.8M",
    artClass: "art-bg-1",
    artIcon: "castle",
    badge: "featured",
    category: ["popular", "adventure"],
    tags: ["Adventure", "RPG", "Fantasy", "Multiplayer", "Open World"]
  },
  {
    id: 1,
    name: "Speed Run Simulator",
    creator: "FastLane Dev",
    desc: "Race against the clock and other players! Upgrade your speed, unlock new abilities, and blaze through over 50 unique obstacle courses. Can you reach Max Speed?",
    players: "980K",
    visits: "450M",
    rating: 91,
    likes: "2.1M",
    artClass: "art-bg-4",
    artIcon: "runner",
    badge: "hot",
    category: ["popular", "simulator"],
    tags: ["Simulator", "Racing", "Upgrades", "Competitive"]
  },
  {
    id: 2,
    name: "Battle Royale Blox",
    creator: "WarZone Creations",
    desc: "100 players drop in, one walks out. Loot weapons, build forts, and eliminate your enemies. The storm is closing in — will you be the last one standing?",
    players: "5.1M",
    visits: "3.2B",
    rating: 94,
    likes: "8.9M",
    artClass: "art-bg-3",
    artIcon: "parachute",
    badge: "hot",
    category: ["popular", "fighting"],
    tags: ["Battle Royale", "Shooting", "Survival", "PvP", "Building"]
  },
  {
    id: 3,
    name: "Obby Tower of Doom",
    creator: "TowerMaster99",
    desc: "Climb 500 levels of death-defying obstacle courses. One wrong step and you fall back to the bottom. With weekly new floors added, this obby never ends!",
    players: "720K",
    visits: "680M",
    rating: 88,
    likes: "1.5M",
    artClass: "art-bg-5",
    artIcon: "tower",
    badge: null,
    category: ["popular", "obby"],
    tags: ["Obby", "Platformer", "Challenge", "Parkour"]
  },
  {
    id: 4,
    name: "Pizza Shop Tycoon",
    creator: "TycoonKing Dev",
    desc: "Build your pizza empire from a tiny food cart to a global franchise. Hire chefs, buy upgrades, manage your staff, and become the richest pizza mogul in the world!",
    players: "1.1M",
    visits: "820M",
    rating: 92,
    likes: "2.4M",
    artClass: "art-bg-8",
    artIcon: "pizza",
    badge: "hot",
    category: ["popular", "tycoon"],
    tags: ["Tycoon", "Business", "Idle", "Building", "Management"]
  },
  {
    id: 5,
    name: "Survival Island 2",
    creator: "WildCraft Studios",
    desc: "Crash-landed on a mysterious island. Gather resources, craft weapons and tools, build a shelter, and survive the night against wild creatures. Can you escape the island?",
    players: "1.8M",
    visits: "900M",
    rating: 96,
    likes: "3.2M",
    artClass: "art-bg-2",
    artIcon: "island",
    badge: "new",
    category: ["new", "adventure"],
    tags: ["Survival", "Crafting", "Open World", "Adventure", "Nature"]
  },
  {
    id: 6,
    name: "Anime Sword Fighters",
    creator: "SakuraGames",
    desc: "Choose your anime warrior, master devastating combo attacks, and battle in iconic arenas. With 40+ characters inspired by classic anime, unleash your inner hero!",
    players: "2.9M",
    visits: "1.8B",
    rating: 95,
    likes: "5.5M",
    artClass: "art-bg-6",
    artIcon: "sword",
    badge: "trending",
    category: ["new", "fighting"],
    tags: ["Fighting", "Anime", "PvP", "Combos", "Characters"]
  },
  {
    id: 7,
    name: "Blox Roleplay City",
    creator: "CityLife Studios",
    desc: "Live your dream life in a massive, detailed city. Get a job, buy a house, drive cars, hang out with friends, or cause chaos. The city is your sandbox!",
    players: "3.4M",
    visits: "2.1B",
    rating: 93,
    likes: "6.2M",
    artClass: "art-bg-7",
    artIcon: "city",
    badge: "trending",
    category: ["new", "roleplay"],
    tags: ["Roleplay", "City", "Social", "Jobs", "Cars", "Houses"]
  },
  {
    id: 8,
    name: "Mega Obby Madness",
    creator: "ObbyLabs",
    desc: "The craziest, most unpredictable obby ever made. Moving platforms, rotating walls, lava floors, and surprise traps on every level. Bring friends — you'll need them!",
    players: "450K",
    visits: "220M",
    rating: 85,
    likes: "890K",
    artClass: "art-bg-4",
    artIcon: "obby",
    badge: "new",
    category: ["new", "obby"],
    tags: ["Obby", "Parkour", "Challenge", "Funny", "Friends"]
  },
  {
    id: 9,
    name: "Mining Empire",
    creator: "DepthDev Games",
    desc: "Dig deeper, mine richer ores, and build the greatest underground empire. Upgrade your pickaxe, hire miners, discover rare gems, and reach the planet's core!",
    players: "660K",
    visits: "510M",
    rating: 89,
    likes: "1.3M",
    artClass: "art-bg-8",
    artIcon: "mine",
    badge: null,
    category: ["simulator", "tycoon"],
    tags: ["Mining", "Simulator", "Idle", "Upgrades", "Tycoon"]
  },
  {
    id: 10,
    name: "Ninja Warrior Blox",
    creator: "Shadow Clan Studio",
    desc: "Master the way of the ninja. Unlock powerful jutsu, infiltrate enemy strongholds, and challenge rival clans. Train your skills and rise to become the ultimate ninja!",
    players: "1.3M",
    visits: "740M",
    rating: 90,
    likes: "2.0M",
    artClass: "art-bg-6",
    artIcon: "ninja",
    badge: null,
    category: ["adventure", "fighting"],
    tags: ["Ninja", "Fighting", "RPG", "Clans", "Skills"]
  },
  {
    id: 11,
    name: "Sky Wars Blox",
    creator: "AirForce Studios",
    desc: "Battle on floating islands high above the clouds. Gather resources, build bridges to neighboring islands, and knock your enemies off into the void!",
    players: "890K",
    visits: "560M",
    rating: 87,
    likes: "1.7M",
    artClass: "art-bg-5",
    artIcon: "sky",
    badge: null,
    category: ["fighting", "popular"],
    tags: ["PvP", "Minigame", "Building", "Strategy"]
  }
];

// ===== CARD ART GENERATORS =====
function getCardArt(game) {
  const icons = {
    castle: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none">
      <rect x="25" y="40" width="30" height="32" fill="#6b7280" rx="2"/>
      <rect x="15" y="25" width="16" height="48" fill="#9ca3af" rx="2"/>
      <rect x="49" y="25" width="16" height="48" fill="#9ca3af" rx="2"/>
      <rect x="16" y="20" width="4" height="10" fill="#374151"/>
      <rect x="22" y="20" width="4" height="10" fill="#374151"/>
      <rect x="50" y="20" width="4" height="10" fill="#374151"/>
      <rect x="56" y="20" width="4" height="10" fill="#374151"/>
      <line x1="40" y1="10" x2="40" y2="28" stroke="#9ca3af" stroke-width="2"/>
      <polygon points="40,8 50,28 30,28" fill="#e7000f"/>
    </svg>`,
    runner: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none">
      <circle cx="40" cy="18" r="8" fill="#fbbf24"/>
      <rect x="32" y="28" width="16" height="20" fill="#3b82f6" rx="2"/>
      <line x1="32" y1="36" x2="20" y2="44" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
      <line x1="48" y1="36" x2="58" y2="30" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
      <line x1="36" y1="48" x2="28" y2="65" stroke="#3b82f6" stroke-width="4" stroke-linecap="round"/>
      <line x1="44" y1="48" x2="56" y2="62" stroke="#3b82f6" stroke-width="4" stroke-linecap="round"/>
      <path d="M 18 44 Q 30 38 42 42 Q 52 46 62 42" stroke="#10b981" stroke-width="3" fill="none"/>
    </svg>`,
    parachute: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none">
      <path d="M 20 35 Q 40 10 60 35 Z" fill="#e74c3c"/>
      <line x1="20" y1="35" x2="38" y2="58" stroke="white" stroke-width="1.5"/>
      <line x1="40" y1="35" x2="40" y2="58" stroke="white" stroke-width="1.5"/>
      <line x1="60" y1="35" x2="42" y2="58" stroke="white" stroke-width="1.5"/>
      <rect x="35" y="58" width="10" height="14" fill="#1e40af" rx="2"/>
      <circle cx="40" cy="55" r="5" fill="#fbbf24"/>
    </svg>`,
    tower: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none">
      <rect x="28" y="8" width="24" height="12" fill="#60a5fa" rx="2"/>
      <rect x="20" y="22" width="40" height="8" fill="#3b82f6" rx="2"/>
      <rect x="24" y="32" width="32" height="8" fill="#2563eb" rx="2"/>
      <rect x="28" y="42" width="24" height="8" fill="#1d4ed8" rx="2"/>
      <rect x="24" y="52" width="32" height="8" fill="#1e40af" rx="2"/>
      <rect x="20" y="62" width="40" height="12" fill="#1e3a8a" rx="2"/>
      <circle cx="40" cy="14" r="4" fill="#fbbf24"/>
    </svg>`,
    pizza: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none">
      <path d="M 40 15 L 70 65 L 10 65 Z" fill="#f59e0b"/>
      <path d="M 40 20 L 65 63 L 15 63 Z" fill="#dc2626"/>
      <circle cx="35" cy="45" r="4" fill="#fbbf24"/>
      <circle cx="48" cy="40" r="4" fill="#fbbf24"/>
      <circle cx="40" cy="55" r="3" fill="#fbbf24"/>
      <path d="M 10 65 Q 40 72 70 65" stroke="#f59e0b" stroke-width="4" fill="none" stroke-linecap="round"/>
    </svg>`,
    island: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none">
      <ellipse cx="40" cy="58" rx="28" ry="12" fill="#92400e"/>
      <ellipse cx="40" cy="55" rx="24" ry="8" fill="#a16207"/>
      <line x1="40" y1="55" x2="40" y2="25" stroke="#78350f" stroke-width="4"/>
      <ellipse cx="40" cy="22" rx="14" ry="14" fill="#16a34a"/>
      <ellipse cx="32" cy="28" rx="10" ry="10" fill="#15803d"/>
      <path d="M 12 65 Q 40 72 68 65" stroke="#38bdf8" stroke-width="3" fill="none"/>
    </svg>`,
    sword: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none">
      <line x1="40" y1="10" x2="40" y2="55" stroke="#c0c0c0" stroke-width="6" stroke-linecap="round"/>
      <rect x="28" y="52" width="24" height="6" fill="#f59e0b" rx="2"/>
      <rect x="36" y="58" width="8" height="14" fill="#92400e" rx="2"/>
      <path d="M 40 10 L 34 22 L 40 15 L 46 22 Z" fill="#e2e8f0"/>
      <circle cx="24" cy="40" r="6" fill="#7c3aed" opacity="0.6"/>
      <circle cx="56" cy="35" r="4" fill="#e74c3c" opacity="0.6"/>
    </svg>`,
    city: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none">
      <rect x="8" y="40" width="14" height="32" fill="#374151"/>
      <rect x="24" y="28" width="18" height="44" fill="#4b5563"/>
      <rect x="44" y="20" width="14" height="52" fill="#6b7280"/>
      <rect x="60" y="35" width="12" height="37" fill="#374151"/>
      <rect x="10" y="44" width="3" height="3" fill="#fbbf24" rx="1"/>
      <rect x="15" y="44" width="3" height="3" fill="#fbbf24" rx="1"/>
      <rect x="10" y="50" width="3" height="3" fill="#fbbf24" rx="1"/>
      <rect x="26" y="32" width="3" height="3" fill="#60a5fa" rx="1"/>
      <rect x="32" y="32" width="3" height="3" fill="#60a5fa" rx="1"/>
      <rect x="46" y="24" width="3" height="3" fill="#fbbf24" rx="1"/>
      <rect x="52" y="24" width="3" height="3" fill="#fbbf24" rx="1"/>
      <rect x="46" y="30" width="3" height="3" fill="#60a5fa" rx="1"/>
    </svg>`,
    obby: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none">
      <rect x="10" y="60" width="18" height="8" fill="#10b981" rx="3"/>
      <rect x="32" y="48" width="16" height="8" fill="#3b82f6" rx="3"/>
      <rect x="52" y="38" width="18" height="8" fill="#f59e0b" rx="3"/>
      <rect x="34" y="28" width="12" height="8" fill="#e74c3c" rx="3"/>
      <rect x="20" y="18" width="20" height="8" fill="#9b59b6" rx="3"/>
      <circle cx="22" cy="55" r="5" fill="#fbbf24"/>
      <path d="M 27 55 L 37 43 L 47 43 L 57 33" stroke="white" stroke-width="2" stroke-dasharray="3,2" fill="none"/>
    </svg>`,
    mine: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none">
      <rect x="20" y="30" width="40" height="40" fill="#374151" rx="2"/>
      <rect x="28" y="38" width="8" height="8" fill="#60a5fa" rx="1"/>
      <rect x="44" y="38" width="8" height="8" fill="#a78bfa" rx="1"/>
      <rect x="28" y="52" width="8" height="8" fill="#fbbf24" rx="1"/>
      <rect x="44" y="52" width="8" height="8" fill="#10b981" rx="1"/>
      <polygon points="30,14 50,14 56,30 24,30" fill="#6b7280"/>
      <line x1="40" y1="14" x2="40" y2="8" stroke="#9ca3af" stroke-width="3"/>
      <circle cx="40" cy="6" r="4" fill="#fbbf24"/>
    </svg>`,
    ninja: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none">
      <circle cx="40" cy="20" r="10" fill="#1f2937"/>
      <rect x="32" y="18" width="16" height="4" fill="#374151"/>
      <rect x="31" y="30" width="18" height="22" fill="#111827" rx="2"/>
      <line x1="31" y1="40" x2="16" y2="48" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
      <line x1="49" y1="40" x2="64" y2="34" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
      <line x1="36" y1="52" x2="30" y2="68" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
      <line x1="44" y1="52" x2="50" y2="68" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
      <path d="M 60 30 L 70 20 L 68 32 L 78 22 L 74 36" stroke="#c0c0c0" stroke-width="2" fill="none"/>
      <circle cx="40" cy="21" r="2" fill="#ef4444"/>
    </svg>`,
    sky: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none">
      <ellipse cx="25" cy="55" rx="16" ry="8" fill="#4b5563"/>
      <ellipse cx="55" cy="60" rx="18" ry="8" fill="#374151"/>
      <rect x="12" y="36" width="26" height="20" fill="#6b7280" rx="3"/>
      <rect x="42" y="42" width="26" height="20" fill="#4b5563" rx="3"/>
      <line x1="38" y1="46" x2="42" y2="46" stroke="#fbbf24" stroke-width="3"/>
      <circle cx="20" cy="30" r="6" fill="#fbbf24"/>
      <circle cx="60" cy="35" r="5" fill="#ef4444"/>
    </svg>`
  };
  return icons[game.artIcon] || icons['castle'];
}

// ===== RENDER GAMES =====
function createGameCard(game) {
  const card = document.createElement('div');
  card.className = 'game-card';
  card.onclick = () => openGame(game.id);

  const badgeHTML = game.badge
    ? `<span class="game-badge ${game.badge}">${game.badge.toUpperCase()}</span>`
    : '';

  card.innerHTML = `
    <div class="game-thumbnail">
      <div class="thumbnail-art ${game.artClass}">
        ${getCardArt(game)}
      </div>
      ${badgeHTML}
      <div class="play-overlay">
        <div class="play-btn-circle">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </div>
      </div>
    </div>
    <div class="game-info">
      <div class="game-name" title="${game.name}">${game.name}</div>
      <div class="game-creator">${game.creator}</div>
      <div class="game-meta">
        <div class="game-players">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
          ${game.players}
        </div>
        <div class="game-rating">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          ${game.rating}%
        </div>
      </div>
    </div>
  `;

  return card;
}

function renderSection(games, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';
  games.forEach(game => container.appendChild(createGameCard(game)));
}

function initGames() {
  const popular = GAMES.filter(g => g.category.includes('popular'));
  const newGames = GAMES.filter(g => g.category.includes('new'));

  renderSection(popular.slice(0, 6), 'popularGrid');
  renderSection(newGames.slice(0, 6), 'newGrid');
}

// ===== FILTER GAMES =====
function filterGames(category, btn) {
  // Update active tab
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const popularSection = document.getElementById('popularSection');
  const newSection = document.getElementById('newSection');
  const allSection = document.getElementById('allGamesSection');
  const allGrid = document.getElementById('allGamesGrid');
  const allTitle = document.getElementById('allGamesTitle');

  if (category === 'all') {
    popularSection.style.display = '';
    newSection.style.display = '';
    allSection.style.display = 'none';
    return;
  }

  popularSection.style.display = 'none';
  newSection.style.display = 'none';
  allSection.style.display = '';

  const filtered = GAMES.filter(g => g.category.includes(category));
  const label = category.charAt(0).toUpperCase() + category.slice(1);
  allTitle.textContent = `${label} Games (${filtered.length})`;
  allGrid.innerHTML = '';
  filtered.forEach(game => allGrid.appendChild(createGameCard(game)));
}

// ===== SEARCH =====
function handleSearch() {
  const query = document.getElementById('searchInput').value.trim().toLowerCase();
  const banner = document.getElementById('searchBanner');
  const searchResultsText = document.getElementById('searchResultsText');

  const popularSection = document.getElementById('popularSection');
  const newSection = document.getElementById('newSection');
  const allSection = document.getElementById('allGamesSection');
  const allGrid = document.getElementById('allGamesGrid');
  const allTitle = document.getElementById('allGamesTitle');

  if (!query) {
    banner.style.display = 'none';
    popularSection.style.display = '';
    newSection.style.display = '';
    allSection.style.display = 'none';
    return;
  }

  const results = GAMES.filter(g =>
    g.name.toLowerCase().includes(query) ||
    g.creator.toLowerCase().includes(query) ||
    g.tags.some(t => t.toLowerCase().includes(query)) ||
    g.desc.toLowerCase().includes(query)
  );

  banner.style.display = '';
  searchResultsText.textContent = `Results for "${query}": ${results.length} game${results.length !== 1 ? 's' : ''} found`;

  popularSection.style.display = 'none';
  newSection.style.display = 'none';
  allSection.style.display = '';
  allTitle.textContent = `Search Results`;
  allGrid.innerHTML = '';

  if (results.length === 0) {
    allGrid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 60px 0; color: var(--text-muted);">
      <p style="font-size:24px; margin-bottom:8px">No games found</p>
      <p style="font-size:14px">Try a different search term</p>
    </div>`;
  } else {
    results.forEach(game => allGrid.appendChild(createGameCard(game)));
  }
}

function clearSearch() {
  document.getElementById('searchInput').value = '';
  handleSearch();
}

// ===== MODAL =====
function openGame(id) {
  const game = GAMES.find(g => g.id === id);
  if (!game) return;

  document.getElementById('modalTitle').textContent = game.name;
  document.getElementById('modalCreator').textContent = `by ${game.creator}`;
  document.getElementById('modalDesc').textContent = game.desc;

  // Art
  const modalArt = document.getElementById('modalArt');
  modalArt.className = `modal-art ${game.artClass}`;
  modalArt.innerHTML = `<div style="transform: scale(2.5)">${getCardArt(game)}</div>`;

  // Rating
  const ratingColor = game.rating >= 95 ? '#2ecc71' : game.rating >= 85 ? '#f39c12' : '#e74c3c';
  document.getElementById('modalRating').innerHTML = `
    <div class="rating-circle" style="border-color:${ratingColor}; color:${ratingColor}">${game.rating}%</div>
    <span style="font-size:11px; color:var(--text-muted); margin-top:4px">LIKED</span>
  `;

  // Stats
  document.getElementById('modalStats').innerHTML = `
    <div class="stat-item">
      <div class="stat-value">${game.players}</div>
      <div class="stat-label">Playing Now</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">${game.visits}</div>
      <div class="stat-label">Total Visits</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">${game.likes}</div>
      <div class="stat-label">Total Likes</div>
    </div>
  `;

  // Tags
  document.getElementById('modalTags').innerHTML = game.tags.map(t => `<span class="tag">${t}</span>`).join('');

  // Play button
  document.getElementById('modalPlayBtn').onclick = () => {
    showToast(`Launching ${game.name}...`, 'success');
    setTimeout(closeModal, 1200);
  };

  // Like button reset
  const likeBtn = document.getElementById('modalLikeBtn');
  likeBtn.classList.remove('liked');

  // Related games
  const related = GAMES
    .filter(g => g.id !== id && g.category.some(c => game.category.includes(c)))
    .slice(0, 4);

  const miniList = document.getElementById('miniGamesList');
  miniList.innerHTML = '';
  related.forEach(g => {
    const el = document.createElement('div');
    el.className = 'mini-game-card';
    el.onclick = () => openGame(g.id);
    el.innerHTML = `
      <div class="mini-thumb ${g.artClass}" style="transform:none">
        <div style="transform:scale(1.1)">${getCardArt(g)}</div>
      </div>
      <div class="mini-name">${g.name}</div>
    `;
    miniList.appendChild(el);
  });

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(event) {
  if (event && event.target !== event.currentTarget) return;
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ===== INTERACTIONS =====
function toggleLike(btn) {
  btn.classList.toggle('liked');
  if (btn.classList.contains('liked')) {
    showToast('Added to your likes!', 'success');
  }
}

function shareGame() {
  const title = document.getElementById('modalTitle').textContent;
  if (navigator.share) {
    navigator.share({ title: title, url: window.location.href });
  } else {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Link copied to clipboard!', 'success');
  }
}

// ===== TOAST =====
function showToast(msg, type = '') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = `toast ${type} show`;
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== HERO SLIDER =====
let currentSlide = 0;
let slideTimer;

function goToSlide(n) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.dot');

  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');

  currentSlide = (n + slides.length) % slides.length;

  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function changeSlide(dir) {
  clearInterval(slideTimer);
  goToSlide(currentSlide + dir);
  startSlideTimer();
}

function startSlideTimer() {
  slideTimer = setInterval(() => goToSlide(currentSlide + 1), 5000);
}

// ===== PROFILE DROPDOWN =====
function toggleProfile() {
  document.getElementById('profileDropdown').classList.toggle('open');
}

document.addEventListener('click', function(e) {
  const dropdown = document.getElementById('profileDropdown');
  if (!e.target.closest('.avatar-btn') && !e.target.closest('.profile-dropdown')) {
    dropdown.classList.remove('open');
  }
});

// ===== KEYBOARD NAV =====
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeModal();
    document.getElementById('profileDropdown').classList.remove('open');
  }
  if (e.key === 'ArrowLeft' && !document.getElementById('modalOverlay').classList.contains('open')) {
    changeSlide(-1);
  }
  if (e.key === 'ArrowRight' && !document.getElementById('modalOverlay').classList.contains('open')) {
    changeSlide(1);
  }
});

// ===== INIT =====
document.addEventListener('DOMContentLoaded', function() {
  initGames();
  startSlideTimer();

  // Animate game cards on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  setTimeout(() => {
    document.querySelectorAll('.game-card').forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = `opacity 0.4s ease ${i * 0.05}s, transform 0.4s ease ${i * 0.05}s, box-shadow 0.25s, border-color 0.25s`;
      observer.observe(card);
    });
  }, 100);
});
