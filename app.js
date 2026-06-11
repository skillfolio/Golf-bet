// --------------------------------------------------
// APP STATE & CONSTANTS
// --------------------------------------------------
const STROKE_INDEX = [18, 2, 16, 4, 14, 6, 12, 8, 10, 17, 1, 15, 3, 13, 5, 11, 7, 9];
const PARS = [4, 4, 3, 5, 4, 3, 4, 5, 4, 4, 3, 5, 4, 4, 3, 5, 4, 4]; // Default course pars

let state = {
  gameFormat: 'skins',
  betValue: 10,
  currency: '$',
  players: [],
  currentHoleIndex: 0,
  scores: {}, // Format: { holeIndex: { playerIndex: score } }
  coursePars: [...PARS],
  courseSI: [...STROKE_INDEX]
};

// --------------------------------------------------
// DOM ELEMENTS
// --------------------------------------------------
const screens = {
  setup: document.getElementById('screen-setup'),
  scorecard: document.getElementById('screen-scorecard'),
  results: document.getElementById('screen-results')
};

const playersListContainer = document.getElementById('players-list');
const btnAddPlayer = document.getElementById('btn-add-player');
const btnStartGame = document.getElementById('btn-start-game');

const courseGridContainer = document.getElementById('course-grid-container');
const courseCustomRadio = document.getElementById('course-custom');
const courseDefaultRadio = document.getElementById('course-default');
const customCourseFields = document.getElementById('custom-course-fields');

const historyContainer = document.getElementById('history-container');
const historyList = document.getElementById('history-list');

const btnPrevHole = document.getElementById('btn-prev-hole');
const btnNextHole = document.getElementById('btn-next-hole');
const currentHoleLabel = document.getElementById('current-hole-label');
const holeScoresContainer = document.getElementById('hole-scores-container');
const btnShowResults = document.getElementById('btn-show-results');
const btnBackToSetup = document.getElementById('btn-back-to-setup');

const btnToggleView = document.getElementById('btn-toggle-view');
const singleHoleView = document.getElementById('single-hole-view');
const fullGridView = document.getElementById('full-grid-view');
const holeSelectorWrapper = document.getElementById('hole-selector-wrapper');
const gridScorecardTable = document.getElementById('grid-scorecard-table');

let isGridView = false;

// --------------------------------------------------
// UTILITY: NAVIGATION
// --------------------------------------------------
function showScreen(screenId) {
  Object.values(screens).forEach(screen => screen.classList.remove('active'));
  screens[screenId].classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --------------------------------------------------
// SETUP SCREEN & HISTORY LOGIC
// --------------------------------------------------
function initCourseGrid() {
  courseGridContainer.innerHTML = '';
  for (let h = 0; h < 18; h++) {
    const row = document.createElement('div');
    row.className = 'course-grid-row';
    row.innerHTML = `
      <span>Лунка ${h + 1}</span>
      <input type="number" class="form-input course-par-input" data-hole="${h}" value="${PARS[h]}" min="3" max="5">
      <input type="number" class="form-input course-si-input" data-hole="${h}" value="${STROKE_INDEX[h]}" min="1" max="18">
    `;
    courseGridContainer.appendChild(row);
  }
}

courseCustomRadio.addEventListener('change', () => {
  customCourseFields.classList.remove('hidden');
});

courseDefaultRadio.addEventListener('change', () => {
  customCourseFields.classList.add('hidden');
});

btnAddPlayer.addEventListener('click', () => {
  const playerCount = playersListContainer.children.length;
  if (playerCount >= 4) {
    alert('Максимум 4 игрока.');
    return;
  }
  
  const row = document.createElement('div');
  row.className = 'player-setup-row';
  row.innerHTML = `
    <input type="text" class="form-input player-name" placeholder="Игрок ${playerCount + 1}" value="Игрок ${playerCount + 1}">
    <input type="number" class="form-input player-handicap" placeholder="HCP" value="0" min="0" max="54">
  `;
  playersListContainer.appendChild(row);
});

btnStartGame.addEventListener('click', () => {
  const rows = playersListContainer.querySelectorAll('.player-setup-row');
  state.players = [];
  
  rows.forEach(row => {
    const nameInput = row.querySelector('.player-name');
    const hcpInput = row.querySelector('.player-handicap');
    state.players.push({
      name: nameInput.value.trim() || 'Игрок',
      handicap: parseInt(hcpInput.value, 10) || 0
    });
  });
  
  if (state.players.length < 2) {
    alert('Нужно добавить как минимум 2 игроков.');
    return;
  }
  
  state.gameFormat = document.querySelector('input[name="game-format"]:checked').value;
  state.betValue = parseFloat(document.getElementById('bet-value').value) || 10;
  state.currency = document.getElementById('bet-currency').value || '$';
  
  // Custom course configuration
  if (courseCustomRadio.checked) {
    state.coursePars = [];
    state.courseSI = [];
    const parInputs = courseGridContainer.querySelectorAll('.course-par-input');
    const siInputs = courseGridContainer.querySelectorAll('.course-si-input');
    
    for (let h = 0; h < 18; h++) {
      state.coursePars.push(parseInt(parInputs[h].value, 10) || PARS[h]);
      state.courseSI.push(parseInt(siInputs[h].value, 10) || STROKE_INDEX[h]);
    }
  } else {
    state.coursePars = [...PARS];
    state.courseSI = [...STROKE_INDEX];
  }
  
  // Initialize scores structure if empty
  if (Object.keys(state.scores).length === 0) {
    state.scores = {};
    for (let hole = 0; hole < 18; hole++) {
      state.scores[hole] = {};
      state.players.forEach((_, pIdx) => {
        state.scores[hole][pIdx] = state.coursePars[hole];
      });
    }
  }
  
  state.currentHoleIndex = 0;
  isGridView = false;
  btnToggleView.querySelector('span').textContent = '👁️ Вся таблица (18 лунок)';
  singleHoleView.classList.remove('hidden');
  holeSelectorWrapper.classList.remove('hidden');
  fullGridView.classList.add('hidden');
  
  renderHoleScores();
  showScreen('scorecard');
});

// --------------------------------------------------
// HISTORY PERSISTENCE
// --------------------------------------------------
function saveRoundToHistory() {
  const history = JSON.parse(localStorage.getItem('golf_history') || '[]');
  
  // Remove duplicate if saving updated round
  const existingIndex = history.findIndex(r => r.id === state.id);
  const roundToSave = {
    id: state.id || Date.now().toString(),
    date: state.date || new Date().toLocaleString('ru-RU'),
    gameFormat: state.gameFormat,
    betValue: state.betValue,
    currency: state.currency || '$',
    players: state.players,
    scores: state.scores,
    coursePars: state.coursePars,
    courseSI: state.courseSI
  };
  
  if (existingIndex !== -1) {
    history[existingIndex] = roundToSave;
  } else {
    state.id = roundToSave.id;
    state.date = roundToSave.date;
    history.unshift(roundToSave);
  }
  
  localStorage.setItem('golf_history', JSON.stringify(history));
  renderHistory();
}

function renderHistory() {
  const history = JSON.parse(localStorage.getItem('golf_history') || '[]');
  
  if (history.length === 0) {
    historyContainer.classList.add('hidden');
    return;
  }
  
  historyContainer.classList.remove('hidden');
  historyList.innerHTML = '';
  
  history.forEach(round => {
    const names = round.players.map(p => p.name).join(', ');
    const currSym = round.currency || '$';
    const item = document.createElement('div');
    item.className = 'history-item';
    item.innerHTML = `
      <div class="history-info">
        <span class="history-date">${round.date}</span>
        <span class="history-players">${names}</span>
        <span class="history-format">${round.gameFormat.toUpperCase()} • ${round.betValue} ${currSym}</span>
      </div>
      <div class="history-actions">
        <button class="btn btn-secondary btn-load-round" data-id="${round.id}">Загрузить</button>
        <button class="btn btn-secondary text-danger btn-delete-round" data-id="${round.id}">❌</button>
      </div>
    `;
    historyList.appendChild(item);
  });
  
  historyList.querySelectorAll('.btn-load-round').forEach(btn => {
    btn.addEventListener('click', (e) => {
      loadRound(e.currentTarget.getAttribute('data-id'));
    });
  });
  
  historyList.querySelectorAll('.btn-delete-round').forEach(btn => {
    btn.addEventListener('click', (e) => {
      deleteRound(e.currentTarget.getAttribute('data-id'));
    });
  });
}

// --------------------------------------------------
// ROUND LOADER & DELETER
// --------------------------------------------------
function loadRound(id) {
  const history = JSON.parse(localStorage.getItem('golf_history') || '[]');
  const round = history.find(r => r.id === id);
  if (!round) return;
  
  state.id = round.id;
  state.date = round.date;
  state.gameFormat = round.gameFormat;
  state.betValue = round.betValue;
  state.currency = round.currency || '$';
  state.players = round.players;
  state.scores = round.scores;
  state.coursePars = round.coursePars || [...PARS];
  state.courseSI = round.courseSI || [...STROKE_INDEX];
  
  document.getElementById('bet-value').value = state.betValue;
  document.getElementById('bet-currency').value = state.currency;
  document.querySelector(`input[name="game-format"][value="${state.gameFormat}"]`).checked = true;
  
  playersListContainer.innerHTML = '';
  state.players.forEach((player, pIdx) => {
    const row = document.createElement('div');
    row.className = 'player-setup-row';
    row.innerHTML = `
      <input type="text" class="form-input player-name" placeholder="Игрок ${pIdx + 1}" value="${player.name}">
      <input type="number" class="form-input player-handicap" placeholder="HCP" value="${player.handicap}" min="0" max="54">
    `;
    playersListContainer.appendChild(row);
  });
  
  const isCustom = JSON.stringify(state.coursePars) !== JSON.stringify(PARS) || JSON.stringify(state.courseSI) !== JSON.stringify(STROKE_INDEX);
  if (isCustom) {
    courseCustomRadio.checked = true;
    customCourseFields.classList.remove('hidden');
    const parInputs = courseGridContainer.querySelectorAll('.course-par-input');
    const siInputs = courseGridContainer.querySelectorAll('.course-si-input');
    for (let h = 0; h < 18; h++) {
      parInputs[h].value = state.coursePars[h];
      siInputs[h].value = state.courseSI[h];
    }
  } else {
    courseDefaultRadio.checked = true;
    customCourseFields.classList.add('hidden');
  }
  
  state.currentHoleIndex = 0;
  isGridView = false;
  btnToggleView.querySelector('span').textContent = '👁️ Вся таблица (18 лунок)';
  singleHoleView.classList.remove('hidden');
  holeSelectorWrapper.classList.remove('hidden');
  fullGridView.classList.add('hidden');
  
  renderHoleScores();
  showScreen('scorecard');
}

function deleteRound(id) {
  let history = JSON.parse(localStorage.getItem('golf_history') || '[]');
  history = history.filter(r => r.id !== id);
  localStorage.setItem('golf_history', JSON.stringify(history));
  renderHistory();
}

// --------------------------------------------------
// SCORECARD VIEW TOGGLE & GRID SCORECARD
// --------------------------------------------------
btnToggleView.addEventListener('click', () => {
  isGridView = !isGridView;
  if (isGridView) {
    btnToggleView.querySelector('span').textContent = '👁️ Показать одну лунку';
    singleHoleView.classList.add('hidden');
    holeSelectorWrapper.classList.add('hidden');
    fullGridView.classList.remove('hidden');
    renderScorecardGrid();
  } else {
    btnToggleView.querySelector('span').textContent = '👁️ Вся таблица (18 лунок)';
    singleHoleView.classList.remove('hidden');
    holeSelectorWrapper.classList.remove('hidden');
    fullGridView.classList.add('hidden');
    renderHoleScores();
  }
});

function renderScorecardGrid() {
  gridScorecardTable.innerHTML = '';
  
  const headerRow = document.createElement('tr');
  headerRow.innerHTML = `<th class="hole-col">Лунка</th><th>Par</th><th>SI</th>`;
  state.players.forEach(player => {
    headerRow.innerHTML += `<th>${player.name}</th>`;
  });
  gridScorecardTable.appendChild(headerRow);
  
  for (let h = 0; h < 18; h++) {
    const row = document.createElement('tr');
    row.innerHTML = `<td>${h + 1}</td><td>${state.coursePars[h]}</td><td>${state.courseSI[h]}</td>`;
    
    state.players.forEach((player, pIdx) => {
      const scoreVal = state.scores[h][pIdx] !== undefined ? state.scores[h][pIdx] : state.coursePars[h];
      row.innerHTML += `
        <td>
          <input type="number" class="grid-score-input" data-hole="${h}" data-pidx="${pIdx}" value="${scoreVal}" min="1">
        </td>
      `;
    });
    gridScorecardTable.appendChild(row);
  }
  
  gridScorecardTable.querySelectorAll('.grid-score-input').forEach(input => {
    input.addEventListener('change', (e) => {
      const h = parseInt(e.target.getAttribute('data-hole'), 10);
      const pIdx = parseInt(e.target.getAttribute('data-pidx'), 10);
      const val = parseInt(e.target.value, 10);
      if (val > 0) {
        state.scores[h][pIdx] = val;
      }
    });
  });
}

// --------------------------------------------------
// SCORECARD HOLE VIEW & NAVIGATION
// --------------------------------------------------
btnPrevHole.addEventListener('click', () => {
  if (state.currentHoleIndex > 0) {
    state.currentHoleIndex--;
    renderHoleScores();
  }
});

btnNextHole.addEventListener('click', () => {
  if (state.currentHoleIndex < 17) {
    state.currentHoleIndex++;
    renderHoleScores();
  }
});

btnBackToSetup.addEventListener('click', () => showScreen('setup'));

btnShowResults.addEventListener('click', () => {
  saveRoundToHistory();
  calculateResults();
  showScreen('results');
});

function calculateHolePops(handicap, strokeIndex) {
  let pops = Math.floor(handicap / 18);
  const remainder = handicap % 18;
  if (strokeIndex <= remainder) {
    pops++;
  }
  return pops;
}

function renderHoleScores() {
  const holeIdx = state.currentHoleIndex;
  const par = state.coursePars[holeIdx];
  const si = state.courseSI[holeIdx];
  
  currentHoleLabel.textContent = `Лунка ${holeIdx + 1} (Par ${par}, SI ${si})`;
  holeScoresContainer.innerHTML = '';
  
  state.players.forEach((player, pIdx) => {
    const scoreVal = state.scores[holeIdx][pIdx] !== undefined ? state.scores[holeIdx][pIdx] : par;
    const row = document.createElement('div');
    row.className = 'score-row';
    
    const pops = calculateHolePops(player.handicap, si);
    const popsText = pops > 0 ? ` (-${pops})` : '';
    
    row.innerHTML = `
      <div class="player-info">
        <span class="player-name-label">${player.name}</span>
        <span class="player-hcp-label">HCP: ${player.handicap}${popsText}</span>
      </div>
      <div class="score-control">
        <button class="btn btn-icon btn-score-dec" data-pidx="${pIdx}">-</button>
        <span class="score-val" id="score-val-${pIdx}">${scoreVal}</span>
        <button class="btn btn-icon btn-score-inc" data-pidx="${pIdx}">+</button>
      </div>
    `;
    holeScoresContainer.appendChild(row);
  });
  
  holeScoresContainer.querySelectorAll('.btn-score-dec').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const pidx = parseInt(e.currentTarget.getAttribute('data-pidx'), 10);
      if (state.scores[holeIdx][pidx] > 1) {
        state.scores[holeIdx][pidx]--;
        document.getElementById(`score-val-${pidx}`).textContent = state.scores[holeIdx][pidx];
      }
    });
  });
  
  holeScoresContainer.querySelectorAll('.btn-score-inc').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const pidx = parseInt(e.currentTarget.getAttribute('data-pidx'), 10);
      state.scores[holeIdx][pidx]++;
      document.getElementById(`score-val-${pidx}`).textContent = state.scores[holeIdx][pidx];
    });
  });
}

// --------------------------------------------------
// MATHEMATICAL ENGINE (CALCULATING PAYOUTS)
// --------------------------------------------------
function calculateResults() {
  const resultsTableContainer = document.getElementById('results-table-container');
  const transactionsList = document.getElementById('payout-transactions-list');
  
  const n = state.players.length;
  let playerBalances = Array(n).fill(0);
  let playerGrossSum = Array(n).fill(0);
  let playerNetSum = Array(n).fill(0);
  
  // Calculate aggregate stats
  for (let pIdx = 0; pIdx < n; pIdx++) {
    let grossTotal = 0;
    let netTotal = 0;
    for (let h = 0; h < 18; h++) {
      const score = state.scores[h][pIdx] !== undefined ? state.scores[h][pIdx] : state.coursePars[h];
      const pops = calculateHolePops(state.players[pIdx].handicap, state.courseSI[h]);
      grossTotal += score;
      netTotal += (score - pops);
    }
    playerGrossSum[pIdx] = grossTotal;
    playerNetSum[pIdx] = netTotal;
  }
  
  const currSym = state.currency || '$';
  
  if (state.gameFormat === 'skins') {
    // SKINS LOGIC
    let carryOver = 0;
    let skinsWon = Array(n).fill(0);
    
    for (let h = 0; h < 18; h++) {
      carryOver++;
      let minNet = Infinity;
      let minPlayers = [];
      
      for (let pIdx = 0; pIdx < n; pIdx++) {
        const score = state.scores[h][pIdx] !== undefined ? state.scores[h][pIdx] : state.coursePars[h];
        const pops = calculateHolePops(state.players[pIdx].handicap, state.courseSI[h]);
        const net = score - pops;
        
        if (net < minNet) {
          minNet = net;
          minPlayers = [pIdx];
        } else if (net === minNet) {
          minPlayers.push(pIdx);
        }
      }
      
      // Only one player wins the hole skin
      if (minPlayers.length === 1) {
        const winnerIdx = minPlayers[0];
        skinsWon[winnerIdx] += carryOver;
        carryOver = 0;
      }
    }
    
    // In Skins: Winner gets betValue per skin from each player.
    // Net balance = (skinsWon_i * n - totalSkins) * betValue
    const totalSkins = skinsWon.reduce((a, b) => a + b, 0);
    for (let i = 0; i < n; i++) {
      playerBalances[i] = (skinsWon[i] * n - totalSkins) * state.betValue;
    }
    
    // Render Skins Table
    let tableHtml = `
      <table class="leaderboard-table">
        <thead>
          <tr>
            <th class="player-name-col">Игрок</th>
            <th>Gross</th>
            <th>Net</th>
            <th>Skins</th>
            <th>Баланс</th>
          </tr>
        </thead>
        <tbody>
    `;
    
    state.players.forEach((player, idx) => {
      const balanceClass = playerBalances[idx] >= 0 ? 'text-success' : 'text-danger';
      const balanceSign = playerBalances[idx] >= 0 ? '+' : '';
      tableHtml += `
        <tr>
          <td class="player-name-col">${player.name}</td>
          <td>${playerGrossSum[idx]}</td>
          <td>${playerNetSum[idx]}</td>
          <td>${skinsWon[idx]}</td>
          <td class="${balanceClass}">${balanceSign}${playerBalances[idx].toFixed(2)} ${currSym}</td>
        </tr>
      `;
    });
    tableHtml += '</tbody></table>';
    resultsTableContainer.innerHTML = tableHtml;
    
  } else if (state.gameFormat === 'nassau') {
    // Pairwise match play with auto-presses
    // Calculates net matches between all player pairs
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const payout = calcNassauPayout(i, j);
        playerBalances[i] += payout;
        playerBalances[j] -= payout;
      }
    }
    
    // Render Nassau Table
    let tableHtml = `
      <table class="leaderboard-table">
        <thead>
          <tr>
            <th class="player-name-col">Игрок</th>
            <th>Gross</th>
            <th>Net</th>
            <th>Баланс</th>
          </tr>
        </thead>
        <tbody>
    `;
    
    state.players.forEach((player, idx) => {
      const balanceClass = playerBalances[idx] >= 0 ? 'text-success' : 'text-danger';
      const balanceSign = playerBalances[idx] >= 0 ? '+' : '';
      tableHtml += `
        <tr>
          <td class="player-name-col">${player.name}</td>
          <td>${playerGrossSum[idx]}</td>
          <td>${playerNetSum[idx]}</td>
          <td class="${balanceClass}">${balanceSign}${playerBalances[idx].toFixed(2)} ${currSym}</td>
        </tr>
      `;
    });
    tableHtml += '</tbody></table>';
    resultsTableContainer.innerHTML = tableHtml;
  }
  
  // Generate Transactions
  const transactions = minimizeTransactions(playerBalances);
  transactionsList.innerHTML = '';
  
  if (transactions.length === 0) {
    transactionsList.innerHTML = '<div class="transaction-row">Ничья! Никто никому не должен.</div>';
  } else {
    transactions.forEach(t => {
      const row = document.createElement('div');
      row.className = 'transaction-row';
      row.innerHTML = `
        <span><span class="debtor">${state.players[t.from].name}</span> должен <span class="creditor">${state.players[t.to].name}</span></span>
        <span class="amount">${t.amount.toFixed(2)} ${currSym}</span>
      `;
      transactionsList.appendChild(row);
    });
  }
  
  // Share results text
  const shareBtn = document.getElementById('btn-share-results');
  shareBtn.onclick = () => {
    let text = `⛳ *Итоги раунда (${state.gameFormat.toUpperCase()})*\n\n`;
    state.players.forEach((player, idx) => {
      const bal = playerBalances[idx];
      text += `• ${player.name}: Gross ${playerGrossSum[idx]} | Net ${playerNetSum[idx]} | ${bal >= 0 ? '+' : ''}${bal.toFixed(2)} ${currSym}\n`;
    });
    text += `\n*Взаиморасчеты:*\n`;
    if (transactions.length === 0) {
      text += `Ничья! Все сыграли в ноль.\n`;
    } else {
      transactions.forEach(t => {
        text += `• ${state.players[t.from].name} ➡️ ${state.players[t.to].name}: ${t.amount.toFixed(2)} ${currSym}\n`;
      });
    }
    
    navigator.clipboard.writeText(text).then(() => {
      alert('Результаты скопированы в буфер обмена!');
    }).catch(err => {
      console.error('Failed to copy text: ', err);
    });
  };
}

// --------------------------------------------------
// NASSAU AUTO-PRESS PAIR CALCULATOR
// --------------------------------------------------
function calcNassauPayout(idx1, idx2) {
  const p1 = state.players[idx1];
  const p2 = state.players[idx2];
  
  // Calculate net scores on each hole
  const net1 = [];
  const net2 = [];
  for (let h = 0; h < 18; h++) {
    const score1 = state.scores[h][idx1] !== undefined ? state.scores[h][idx1] : state.coursePars[h];
    const score2 = state.scores[h][idx2] !== undefined ? state.scores[h][idx2] : state.coursePars[h];
    
    const pops1 = calculateHolePops(p1.handicap, state.courseSI[h]);
    const pops2 = calculateHolePops(p2.handicap, state.courseSI[h]);
    
    net1.push(score1 - pops1);
    net2.push(score2 - pops2);
  }
  
  // Evaluates a single subsegment of holes for match play with presses
  function runMatchSegment(startHole, endHole) {
    let matches = [{ startHole: startHole, status: 0 }];
    
    for (let h = startHole; h <= endHole; h++) {
      let holeResult = 0; // 1 if P1 wins, -1 if P2 wins
      if (net1[h] < net2[h]) holeResult = 1;
      else if (net2[h] < net1[h]) holeResult = -1;
      
      matches.forEach(m => {
        m.status += holeResult;
      });
      
      // Auto-press triggers if a player falls 2 down in any active match
      const any2Down = matches.some(m => Math.abs(m.status) >= 2);
      if (any2Down && h < endHole) {
        const alreadyExists = matches.some(m => m.startHole === h + 1);
        if (!alreadyExists) {
          matches.push({ startHole: h + 1, status: 0 });
        }
      }
    }
    
    let segmentPoints = 0;
    matches.forEach(m => {
      if (m.status > 0) segmentPoints += 1;
      else if (m.status < 0) segmentPoints -= 1;
    });
    
    return segmentPoints * state.betValue;
  }
  
  const front = runMatchSegment(0, 8);
  const back = runMatchSegment(9, 17);
  const overall = runMatchSegment(0, 17);
  
  return front + back + overall;
}

// --------------------------------------------------
// TRANSACTION MINIMIZATION ALGORITHM (Greedy)
// --------------------------------------------------
function minimizeTransactions(balances) {
  let debtors = [];
  let creditors = [];
  
  balances.forEach((bal, idx) => {
    if (bal < -0.01) {
      debtors.push({ index: idx, amount: -bal });
    } else if (bal > 0.01) {
      creditors.push({ index: idx, amount: bal });
    }
  });
  
  let transactions = [];
  let dIdx = 0;
  let cIdx = 0;
  
  while (dIdx < debtors.length && cIdx < creditors.length) {
    let debtor = debtors[dIdx];
    let creditor = creditors[cIdx];
    
    let amountTransferred = Math.min(debtor.amount, creditor.amount);
    transactions.push({
      from: debtor.index,
      to: creditor.index,
      amount: amountTransferred
    });
    
    debtor.amount -= amountTransferred;
    creditor.amount -= amountTransferred;
    
    if (debtor.amount < 0.01) dIdx++;
    if (creditor.amount < 0.01) cIdx++;
  }
  
  return transactions;
}

// --------------------------------------------------
// INITIALIZATION & STATICS
// --------------------------------------------------
document.getElementById('btn-new-round').addEventListener('click', () => {
  state.scores = {};
  state.id = null;
  state.date = null;
  showScreen('setup');
});

// Init on DOM Content Loaded
initCourseGrid();
renderHistory();
