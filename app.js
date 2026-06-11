// --------------------------------------------------
// APP STATE & CONSTANTS
// --------------------------------------------------
const STROKE_INDEX = [18, 2, 16, 4, 14, 6, 12, 8, 10, 17, 1, 15, 3, 13, 5, 11, 7, 9];
const PARS = [4, 4, 3, 5, 4, 3, 4, 5, 4, 4, 3, 5, 4, 4, 3, 5, 4, 4]; // Default course pars

let state = {
  gameFormat: 'skins',
  betValue: 10,
  players: [],
  currentHoleIndex: 0,
  scores: {} // Format: { holeIndex: { playerIndex: score } }
};

// --------------------------------------------------
// DOM ELEMENTS
// --------------------------------------------------
const screens = {
  setup: document.getElementById('screen-setup'),
  scorecard: document.getElementById('screen-scorecard'),
  results: document.getElementById('screen-results')
};

// --------------------------------------------------
// UTILITY: NAVIGATION
// --------------------------------------------------
function showScreen(screenId) {
  Object.values(screens).forEach(screen => screen.classList.remove('active'));
  screens[screenId].classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --------------------------------------------------
// SETUP SCREEN LOGIC
// --------------------------------------------------
const playersListContainer = document.getElementById('players-list');
const btnAddPlayer = document.getElementById('btn-add-player');
const btnStartGame = document.getElementById('btn-start-game');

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
  
  // Initialize scores structure if empty
  state.scores = {};
  for (let hole = 0; hole < 18; hole++) {
    state.scores[hole] = {};
    state.players.forEach((_, pIdx) => {
      // Default score is Par of the hole
      state.scores[hole][pIdx] = PARS[hole];
    });
  }
  
  state.currentHoleIndex = 0;
  renderHoleScores();
  showScreen('scorecard');
});

// --------------------------------------------------
// SCORECARD SCREEN LOGIC
// --------------------------------------------------
const btnPrevHole = document.getElementById('btn-prev-hole');
const btnNextHole = document.getElementById('btn-next-hole');
const currentHoleLabel = document.getElementById('current-hole-label');
const holeScoresContainer = document.getElementById('hole-scores-container');
const btnShowResults = document.getElementById('btn-show-results');
const btnBackToSetup = document.getElementById('btn-back-to-setup');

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
  calculateResults();
  showScreen('results');
});

function renderHoleScores() {
  const holeIdx = state.currentHoleIndex;
  const par = PARS[holeIdx];
  const si = STROKE_INDEX[holeIdx];
  
  currentHoleLabel.textContent = `Лунка ${holeIdx + 1} (Par ${par}, SI ${si})`;
  holeScoresContainer.innerHTML = '';
  
  state.players.forEach((player, pIdx) => {
    const scoreVal = state.scores[holeIdx][pIdx];
    const row = document.createElement('div');
    row.className = 'score-row';
    
    // Calculate pops (handicap strokes allocated to this hole)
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
  
  // Attach score listeners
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

function calculateHolePops(handicap, strokeIndex) {
  let pops = Math.floor(handicap / 18);
  const remainder = handicap % 18;
  if (strokeIndex <= remainder) {
    pops++;
  }
  return pops;
}

// --------------------------------------------------
// MATHEMATICAL ENGINE (CALCULATING PAYOUTS)
// --------------------------------------------------
function calculateResults() {
  const resultsTableContainer = document.getElementById('results-table-container');
  const transactionsList = document.getElementById('payout-transactions-list');
  
  let playerBalances = Array(state.players.length).fill(0);
  let playerGrossSum = Array(state.players.length).fill(0);
  let playerNetSum = Array(state.players.length).fill(0);
  
  // Calculate aggregate stats
  for (let pIdx = 0; pIdx < state.players.length; pIdx++) {
    let grossTotal = 0;
    let netTotal = 0;
    for (let h = 0; h < 18; h++) {
      const gross = state.scores[h][pIdx];
      const pops = calculateHolePops(state.players[pIdx].handicap, STROKE_INDEX[h]);
      grossTotal += gross;
      netTotal += (gross - pops);
    }
    playerGrossSum[pIdx] = grossTotal;
    playerNetSum[pIdx] = netTotal;
  }
  
  if (state.gameFormat === 'skins') {
    // SKINS LOGIC
    let carryOver = 0;
    let skinsWon = Array(state.players.length).fill(0);
    
    for (let h = 0; h < 18; h++) {
      carryOver++;
      let minNet = Infinity;
      let minPlayers = [];
      
      for (let pIdx = 0; pIdx < state.players.length; pIdx++) {
        const gross = state.scores[h][pIdx];
        const pops = calculateHolePops(state.players[pIdx].handicap, STROKE_INDEX[h]);
        const net = gross - pops;
        
        if (net < minNet) {
          minNet = net;
          minPlayers = [pIdx];
        } else if (net === minNet) {
          minPlayers.push(pIdx);
        }
      }
      
      // Only one player wins the hole
      if (minPlayers.length === 1) {
        const winnerIdx = minPlayers[0];
        skinsWon[winnerIdx] += carryOver;
        carryOver = 0;
      }
    }
    
    // Calculate Balances based on Skins Difference
    // In Skins, winner takes skinsVal * difference from other players
    const totalSkins = skinsWon.reduce((a, b) => a + b, 0);
    const n = state.players.length;
    for (let i = 0; i < n; i++) {
      playerBalances[i] = (skinsWon[i] * n - totalSkins) * state.betValue / n;
    }
    
    // Render Leaderboard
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
          <td class="${balanceClass}">${balanceSign}${playerBalances[idx].toFixed(2)}$</td>
        </tr>
      `;
    });
    tableHtml += '</tbody></table>';
    resultsTableContainer.innerHTML = tableHtml;
    
  } else if (state.gameFormat === 'nassau') {
    // NASSAU LOGIC (Match play between player 1 and player 2 only, or multi-way)
    // For simplicity, Nassau handles Match Play (Player 1 vs Player 2)
    // Nassau pays Front 9, Back 9, and Overall 18
    const n = state.players.length;
    
    if (n >= 2) {
      // Calculate Front 9, Back 9, and Overall 18 match stats between P1 and P2
      // We calculate all pairs or just P1 vs rest
      // Let's implement full pairwise Nassau match play payouts
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          let p1SkinsFront = 0;
          let p2SkinsFront = 0;
          let p1SkinsBack = 0;
          let p2SkinsBack = 0;
          
          for (let h = 0; h < 18; h++) {
            const si = STROKE_INDEX[h];
            const net1 = state.scores[h][i] - calculateHolePops(state.players[i].handicap, si);
            const net2 = state.scores[h][j] - calculateHolePops(state.players[j].handicap, si);
            
            const isFront = h < 9;
            if (net1 < net2) {
              if (isFront) p1SkinsFront++; else p1SkinsBack++;
            } else if (net2 < net1) {
              if (isFront) p2SkinsFront++; else p2SkinsBack++;
            }
          }
          
          // Front 9 winner
          let frontPayout = 0;
          if (p1SkinsFront > p2SkinsFront) frontPayout = state.betValue;
          else if (p2SkinsFront > p1SkinsFront) frontPayout = -state.betValue;
          
          // Back 9 winner
          let backPayout = 0;
          if (p1SkinsBack > p2SkinsBack) backPayout = state.betValue;
          else if (p2SkinsBack > p1SkinsBack) backPayout = -state.betValue;
          
          // Overall winner
          let overallPayout = 0;
          const p1Overall = p1SkinsFront + p1SkinsBack;
          const p2Overall = p2SkinsFront + p2SkinsBack;
          if (p1Overall > p2Overall) overallPayout = state.betValue;
          else if (p2Overall > p1Overall) overallPayout = -state.betValue;
          
          const totalPairBalance = frontPayout + backPayout + overallPayout;
          playerBalances[i] += totalPairBalance;
          playerBalances[j] -= totalPairBalance;
        }
      }
    }
    
    // Render Leaderboard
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
          <td class="${balanceClass}">${balanceSign}${playerBalances[idx].toFixed(2)}$</td>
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
        <span class="amount">${t.amount.toFixed(2)}$</span>
      `;
      transactionsList.appendChild(row);
    });
  }
  
  // Update Share text
  const shareBtn = document.getElementById('btn-share-results');
  shareBtn.onclick = () => {
    let text = `⛳ *Итоги раунда (${state.gameFormat.toUpperCase()})*\n\n`;
    state.players.forEach((player, idx) => {
      const bal = playerBalances[idx];
      text += `• ${player.name}: Gross ${playerGrossSum[idx]} | Net ${playerNetSum[idx]} | ${bal >= 0 ? '+' : ''}${bal.toFixed(2)}$\n`;
    });
    text += `\n*Взаиморасчеты:*\n`;
    if (transactions.length === 0) {
      text += `Ничья! Все сыграли в ноль.\n`;
    } else {
      transactions.forEach(t => {
        text += `• ${state.players[t.from].name} ➡️ ${state.players[t.to].name}: ${t.amount.toFixed(2)}$\n`;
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
// OTHER GENERAL EVENT LISTENERS
// --------------------------------------------------
document.getElementById('btn-new-round').addEventListener('click', () => {
  showScreen('setup');
});
