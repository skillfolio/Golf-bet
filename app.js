// --------------------------------------------------
// APP STATE & CONSTANTS
// --------------------------------------------------
const STROKE_INDEX = [18, 2, 16, 4, 14, 6, 12, 8, 10, 17, 1, 15, 3, 13, 5, 11, 7, 9];
const PARS = [4, 4, 3, 5, 4, 3, 4, 5, 4, 4, 3, 5, 4, 4, 3, 5, 4, 4]; // Default course pars

const TRANSLATIONS = {
  ru: {
    setup_title: "Настройка раунда",
    setup_subtitle: "Укажи формат игры и участников для начала расчета",
    game_format: "Формат игры",
    bet_value: "Ставка за очко / лунку",
    currency: "Валюта",
    players_hcp: "Игроки и гандикапы",
    add_player: "+ Добавить игрока",
    course_parameters: "Параметры поля",
    default_course: "По умолчанию",
    custom_course: "Настроить поле...",
    custom_course_hint: "Укажи Par и Stroke Index (SI) для лунок:",
    hole_header: "Лунка",
    start_game: "Начать раунд",
    history_title: "История раундов",
    load_round: "Загрузить",
    scorecard_title: "Счет по лункам",
    toggle_full_table_off: "👁️ Вся таблица (18 лунок)",
    toggle_full_table_on: "👁️ Показать одну лунку",
    calculate_payouts: "Расчет выплат",
    change_settings: "Изменить настройки",
    results_title: "Расчет результатов",
    results_subtitle: "Итоговый баланс раунда и сетка выплат",
    transactions_title: "Взаиморасчеты",
    copy_report: "Скопировать отчет",
    new_round: "Новый раунд",
    footer_made_for: "Сделано для гольфистов.",
    max_players_alert: "Максимум 4 игрока.",
    min_players_alert: "Нужно добавить как минимум 2 игроков.",
    tie_message: "Ничья! Никто никому не должен.",
    debt_message: "должен",
    copied_alert: "Результаты скопированы в буфер обмена!",
    hole_label_prefix: "Лунка",
    leaderboard_player: "Игрок",
    leaderboard_balance: "Баланс",
    share_title: "Итоги раунда",
    share_transactions: "Взаиморасчеты",
    share_tie: "Ничья! Все сыграли в ноль.",
    preset_name_placeholder: "Название поля (напр. Сколково)",
    save_preset: "Сохранить",
    enter_preset_name_alert: "Пожалуйста, введи название поля.",
    help_title: "Как пользоваться",
    help_subtitle: "Руководство по расчету гольф-ставок",
    help_sec1_title: "1. Настройка раунда",
    help_sec1_text: "Укажи формат, ставку, валюту и добавь от 2 до 4 игроков с их гандикапами (HCP). Также можно выбрать поле по умолчанию или создать свое с Par и SI для каждой лунки.",
    help_sec2_title: "2. Форматы ставок",
    help_skins_desc: "Чистый счет (Net) сравнивается на каждой лунке. Лунку выигрывает только единоличный лидер. При ничьей скин переносится (carry over) дальше, накапливая сумму.",
    help_nassau_desc: "Три матча в одном: Front 9 (первые 9), Back 9 (вторые 9) и Overall 18 (весь раунд). Включает автоматические прессы (Auto-Press), когда один из игроков отстает на 2 очка.",
    help_sec3_title: "3. Ввод счета",
    help_sec3_text: "Вводи количество ударов (Gross) по лункам на экране ввода или переключись на режим «Вся таблица» (18 лунок) для быстрого обзора. Чистый счет (Net) с учетом Pops рассчитывается автоматически.",
    help_sec4_title: "4. Результаты и шаринг",
    help_sec4_text: "Алгоритм автоматически минимизирует количество платежей между игроками. Кнопка «Скопировать отчет» копирует текстовую сводку результатов для отправки в мессенджеры.",
    close_help: "Назад"
  },
  en: {
    setup_title: "Round Setup",
    setup_subtitle: "Specify game format and players to start calculation",
    game_format: "Game Format",
    bet_value: "Bet per point / hole",
    currency: "Currency",
    players_hcp: "Players & Handicaps",
    add_player: "+ Add Player",
    course_parameters: "Course Settings",
    default_course: "Default",
    custom_course: "Customize...",
    custom_course_hint: "Set Par and Stroke Index (SI) for each hole:",
    hole_header: "Hole",
    start_game: "Start Round",
    history_title: "Round History",
    load_round: "Load",
    scorecard_title: "Hole Scores",
    toggle_full_table_off: "👁️ Full Scorecard (18 holes)",
    toggle_full_table_on: "👁️ Show Single Hole",
    calculate_payouts: "Calculate Payouts",
    change_settings: "Change Setup",
    results_title: "Calculation Results",
    results_subtitle: "Final round balances and payout table",
    transactions_title: "Settlements",
    copy_report: "Copy Report",
    new_round: "New Round",
    footer_made_for: "Made for golfers.",
    max_players_alert: "Maximum 4 players.",
    min_players_alert: "Must add at least 2 players.",
    tie_message: "It's a tie! Nobody owes anyone.",
    debt_message: "owes",
    copied_alert: "Results copied to clipboard!",
    hole_label_prefix: "Hole",
    leaderboard_player: "Player",
    leaderboard_balance: "Balance",
    share_title: "Round Summary",
    share_transactions: "Settlements",
    share_tie: "Tie! Everyone finished even.",
    preset_name_placeholder: "Course name (e.g. Pebble Beach)",
    save_preset: "Save",
    enter_preset_name_alert: "Please enter a course name.",
    help_title: "How to Use",
    help_subtitle: "Golf payout calculator guide",
    help_sec1_title: "1. Setup Round",
    help_sec1_text: "Choose format, bet value, currency, and add 2 to 4 players with their handicaps (HCP). You can use the default course settings or custom set Par and SI for holes.",
    help_sec2_title: "2. Game Formats",
    help_skins_desc: "Net scores are compared on each hole. A skin is won only by a single leader. On ties, the skin carries over to the next hole, accumulating the bet value.",
    help_nassau_desc: "Three matches in one: Front 9, Back 9, and Overall 18. Includes auto-presses whenever a player falls 2 holes down, opening a parallel match.",
    help_sec3_title: "3. Score Entry",
    help_sec3_text: "Enter Gross strokes hole-by-hole or toggle 'Full Scorecard' (18 holes) for a fast round view. Net score is calculated automatically based on hole handicap strokes (Pops).",
    help_sec4_title: "4. Results & Sharing",
    help_sec4_text: "The algorithm minimizes the number of transactions between players. The 'Copy Report' button copies a clean text summary to your clipboard for easy messaging.",
    close_help: "Back"
  },
  ja: {
    setup_title: "ラウンド設定",
    setup_subtitle: "ゲーム形式とプレイヤーを指定して計算を開始します",
    game_format: "ゲーム形式",
    bet_value: "ポイント/ホールあたりの賭け金",
    currency: "通貨",
    players_hcp: "プレイヤーとハンディキャップ",
    add_player: "+ プレイヤーを追加",
    course_parameters: "コース設定",
    default_course: "デフォルト",
    custom_course: "カスタマイズ...",
    custom_course_hint: "各ホールのParとStroke Index（SI）を設定します：",
    hole_header: "ホール",
    start_game: "ラウンド開始",
    history_title: "ラウンド履歴",
    load_round: "読み込み",
    scorecard_title: "ホールスコア",
    toggle_full_table_off: "👁️ スコアカード（18ホール）",
    toggle_full_table_on: "👁️ 1ホール表示",
    calculate_payouts: "支払い計算",
    change_settings: "設定変更",
    results_title: "計算結果",
    results_subtitle: "最終ラウンドの残高と支払いテーブル",
    transactions_title: "決済情報",
    copy_report: "レポートをコピー",
    new_round: "新規ラウンド",
    footer_made_for: "ゴルファーのために作成。",
    max_players_alert: "最大4名のプレイヤー。",
    min_players_alert: "少なくとも2名のプレイヤーを追加してください。",
    tie_message: "引き分け！ 誰も誰にも借りはありません。",
    debt_message: "の負債額",
    copied_alert: "結果がクリップボードにコピーされました！",
    hole_label_prefix: "ホール",
    leaderboard_player: "プレイヤー",
    leaderboard_balance: "残高",
    share_title: "ラウンド概要",
    share_transactions: "決済情報",
    share_tie: "引き分け！ 全員イーブンで終了しました。",
    preset_name_placeholder: "コース名（例：ペブルビーチ）",
    save_preset: "保存",
    enter_preset_name_alert: "コース名を入力してください。",
    help_title: "使い方ガイド",
    help_subtitle: "ゴルフ賭け金計算ガイド",
    help_sec1_title: "1. ラウンド設定",
    help_sec1_text: "形式、賭け金、通貨を選択し、ハンディキャップ（HCP）を持つ2〜4名のプレイヤーを追加します。デフォルト設定のほか、ParとSIを個別にカスタマイズ可能です。",
    help_sec2_title: "2. ゲーム形式",
    help_skins_desc: "各ホールでネットスコアが比較されます。単独首位のみがスキンを獲得し、同点の場合は次のホールにキャリーオーバーされてプールされます。",
    help_nassau_desc: "Front 9、Back 9、Overall 18の3つのマッチが1つに。プレイヤーが2ダウンになると自動的に新しいプレスが追加されます。",
    help_sec3_title: "3. スコア入力",
    help_sec3_text: "各ホールの打数（Gross）を入力します。テーブル全体の表示に切り替えると、18ホール分をまとめて一覧で見ることができます。ハンディキャップを引いたスコアは自動計算されます。",
    help_sec4_title: "4. 結果と共有",
    help_sec4_text: "アルゴリズムがプレイヤー間の精算数を最小限に抑えます。「レポートをコピー」でメッセージ用の結果要約を簡単にコピーできます。",
    close_help: "戻る"
  },
  ko: {
    setup_title: "라운드 설정",
    setup_subtitle: "계산을 시작할 게임 형식 및 플레이어를 지정하세요",
    game_format: "게임 형식",
    bet_value: "포인트 / 홀당 베팅액",
    currency: "화폐",
    players_hcp: "플레이어 및 핸디캡",
    add_player: "+ 플레이어 추가",
    course_parameters: "코스 설정",
    default_course: "기본설정",
    custom_course: "직접설정...",
    custom_course_hint: "각 홀의 Par 및 Stroke Index (SI)를 설정하세요:",
    hole_header: "홀",
    start_game: "라운드 시작",
    history_title: "라운드 기록",
    load_round: "불러오기",
    scorecard_title: "홀별 스코어",
    toggle_full_table_off: "👁️ 전체 스코어카드 (18홀)",
    toggle_full_table_on: "👁️ 1개 홀 보기",
    calculate_payouts: "정산 계산",
    change_settings: "설정 변경",
    results_title: "정산 결과",
    results_subtitle: "최종 라운드 잔액 및 정산 테이블",
    transactions_title: "정산 내역",
    copy_report: "결과 복사하기",
    new_round: "새 라운드",
    footer_made_for: "골퍼들을 위해 제작됨.",
    max_players_alert: "최대 플레이어는 4명입니다.",
    min_players_alert: "최소 2명의 플레이어를 추가해야 합니다.",
    tie_message: "무승부! 서로 정산할 금액이 없습니다.",
    debt_message: "에게 지급",
    copied_alert: "결과가 클립보드에 복사되었습니다!",
    hole_label_prefix: "홀",
    leaderboard_player: "플레이어",
    leaderboard_balance: "균형",
    share_title: "라운드 결과 요약",
    share_transactions: "정산 내역",
    share_tie: "무승부! 모두 이븐으로 완료되었습니다.",
    preset_name_placeholder: "코스 이름 (예: 페블 비치)",
    save_preset: "저장",
    enter_preset_name_alert: "코스 이름을 입력해 주세요.",
    help_title: "사용 방법",
    help_subtitle: "골프 정산 계산기 가이드",
    help_sec1_title: "1. 라운드 설정",
    help_sec1_text: "게임 형식, 베팅액, 화폐를 설정하고 핸디캡(HCP)이 있는 플레이어 2~4명을 추가하세요. 홀의 Par와 SI도 맞춤 설정하거나 기본 값을 사용할 수 있습니다.",
    help_sec2_title: "2. 게임 형식",
    help_skins_desc: "각 홀에서 네트 스코어를 비교합니다. 단독 선두만 스킨을 획득하며, 동점일 경우 스킨은 다음 홀로 이월(Carry over)되어 누적됩니다.",
    help_nassau_desc: "Front 9, Back 9, Overall 18의 세 가지 매치가 하나로 구성됩니다. 매치 중 한 플레이어가 2홀 차로 뒤지면 자동 프레스(Auto-Press) 매치가 개설됩니다.",
    help_sec3_title: "3. 스코어 입력",
    help_sec3_text: "홀별 또는 '전체 스코어카드'(18홀) 표에서 그로스(Gross) 타수를 입력하세요. 난이도(SI)에 따라 네트 스코어가 자동으로 계산됩니다.",
    help_sec4_title: "4. 결과 및 공유",
    help_sec4_text: "정산 알고리즘이 플레이어 간 송금 횟수를 최소화합니다. '결과 복사하기' 버튼으로 단체 대화방에 공유할 요약 텍스트를 클립보드에 복사할 수 있습니다.",
    close_help: "돌아가기"
  },
  es: {
    setup_title: "Configuración del Juego",
    setup_subtitle: "Especifica el formato y jugadores para comenzar el cálculo",
    game_format: "Formato de Juego",
    bet_value: "Apuesta por hoyo / punto",
    currency: "Moneda",
    players_hcp: "Jugadores y Hándicaps",
    add_player: "+ Añadir Jugador",
    course_parameters: "Ajustes del Campo",
    default_course: "Por defecto",
    custom_course: "Personalizar campo...",
    custom_course_hint: "Indica el Par y Stroke Index (SI) por hoyo:",
    hole_header: "Hoyo",
    start_game: "Iniciar Ronda",
    history_title: "Historial de Rondas",
    load_round: "Cargar",
    scorecard_title: "Puntuación por Hoyo",
    toggle_full_table_off: "👁️ Ver Tarjeta Completa (18 hoyos)",
    toggle_full_table_on: "👁️ Ver Hoyo Individual",
    calculate_payouts: "Calcular Payouts",
    change_settings: "Modificar Ajustes",
    results_title: "Cálculo de Resultados",
    results_subtitle: "Saldo final de la ronda y tabla de pagos",
    transactions_title: "Liquidaciones",
    copy_report: "Copiar Reporte",
    new_round: "Nueva Ronda",
    footer_made_for: "Hecho para golfistas.",
    max_players_alert: "Máximo 4 jugadores.",
    min_players_alert: "Debes añadir al menos 2 jugadores.",
    tie_message: "¡Empate! Nadie le debe a nadie.",
    debt_message: "debe a",
    copied_alert: "¡Resultados copiados al portapapeles!",
    hole_label_prefix: "Hoyo",
    leaderboard_player: "Jugador",
    leaderboard_balance: "Balance",
    share_title: "Resumen de la Ronda",
    share_transactions: "Liquidaciones",
    share_tie: "¡Empate! Todos terminaron iguales.",
    preset_name_placeholder: "Nombre del campo (ej. Pebble Beach)",
    save_preset: "Guardar",
    enter_preset_name_alert: "Por favor, introduce el nombre del campo.",
    help_title: "Cómo Usar",
    help_subtitle: "Guía de la calculadora de apuestas de golf",
    help_sec1_title: "1. Configurar Ronda",
    help_sec1_text: "Selecciona formato, valor de apuesta, moneda y añade de 2 a 4 jugadores con sus hándicaps (HCP). Puedes usar el campo por defecto o personalizar el Par y SI hoyo por hoyo.",
    help_sec2_title: "2. Formatos de Juego",
    help_skins_desc: "Se comparan los golpes netos en cada hoyo. Solo el líder único gana el skin. En caso de empate, el skin se acumula para el siguiente hoyo incrementando su valor.",
    help_nassau_desc: "Tres partidos en uno: Front 9, Back 9 y Overall 18. Incluye apuestas automáticas (Auto-Press) en cuanto un jugador se queda 2 hoyos abajo, abriendo un match paralelo.",
    help_sec3_title: "3. Registrar Golpes",
    help_sec3_text: "Introduce los golpes reales (Gross) hoyo por hoyo o en el modo 'Tarjeta Completa' (18 hoyos). El hándicap neto se calcula automáticamente según el Stroke Index.",
    help_sec4_title: "4. Resultados y Compartir",
    help_sec4_text: "El algoritmo reduce al mínimo las transacciones de pago entre jugadores. El botón 'Copiar Reporte' copia un resumen limpio al portapapeles para compartir en chats.",
    close_help: "Volver"
  }
};

let currentLang = 'ru';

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
  results: document.getElementById('screen-results'),
  help: document.getElementById('screen-help')
};

const playersListContainer = document.getElementById('players-list');
const btnAddPlayer = document.getElementById('btn-add-player');
const btnStartGame = document.getElementById('btn-start-game');

const courseGridContainer = document.getElementById('course-grid-container');
const customCourseFields = document.getElementById('custom-course-fields');
const coursePresetSelect = document.getElementById('course-preset-select');
const presetNameInput = document.getElementById('preset-name-input');
const btnSavePreset = document.getElementById('btn-save-preset');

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
const langSelector = document.getElementById('lang-selector');

const btnHelp = document.getElementById('btn-help');
const btnCloseHelp = document.getElementById('btn-close-help');

let isGridView = false;
let previousScreenId = 'setup';

// --------------------------------------------------
// UTILITY: NAVIGATION
// --------------------------------------------------
function showScreen(screenId) {
  Object.values(screens).forEach(screen => screen.classList.remove('active'));
  screens[screenId].classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --------------------------------------------------
// HELP SCREEN NAVIGATION
// --------------------------------------------------
btnHelp.addEventListener('click', () => {
  const activeScreen = Object.keys(screens).find(key => screens[key].classList.contains('active'));
  if (activeScreen && activeScreen !== 'help') {
    previousScreenId = activeScreen;
  }
  showScreen('help');
});

btnCloseHelp.addEventListener('click', () => {
  showScreen(previousScreenId);
});

// --------------------------------------------------
// MULTI-LANGUAGE ENGINE
// --------------------------------------------------
function updateLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('golf_lang', lang);
  
  // Translate standard UI text
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
      const innerSpan = el.querySelector('span');
      if (innerSpan) {
        innerSpan.textContent = TRANSLATIONS[lang][key];
      } else {
        el.textContent = TRANSLATIONS[lang][key];
      }
    }
  });
  
  // Translate scorecard button label
  const btnToggleSpan = btnToggleView.querySelector('span');
  if (btnToggleSpan) {
    btnToggleSpan.textContent = isGridView 
      ? TRANSLATIONS[lang].toggle_full_table_on 
      : TRANSLATIONS[lang].toggle_full_table_off;
  }
  
  // Update scorecard view if visible
  if (screens.scorecard.classList.contains('active')) {
    renderHoleScores();
    if (isGridView) {
      renderScorecardGrid();
    }
  } else if (screens.results.classList.contains('active')) {
    calculateResults();
  }
  
  // Setup player placeholders
  const nameInputs = playersListContainer.querySelectorAll('.player-name');
  nameInputs.forEach((input, idx) => {
    const defaultPrefix = lang === 'ru' ? 'Игрок' : 
                          lang === 'ja' ? 'プレイヤー' : 
                          lang === 'ko' ? '플레이어' : 
                          lang === 'es' ? 'Jugador' : 'Player';
    const defaultName = `${defaultPrefix} ${idx + 1}`;
    input.placeholder = defaultName;
    
    // Auto-update default names
    if (/^(Игрок|Player|プレイヤー|플레이어|Jugador) \d+$/.test(input.value)) {
      input.value = defaultName;
    }
  });
  
  // Update Course Grid header
  const headerSpans = customCourseFields.querySelectorAll('.course-grid-header span');
  if (headerSpans.length >= 3) {
    headerSpans[0].textContent = TRANSLATIONS[lang].hole_header;
  }
  
  // Translate preset name input placeholder
  if (presetNameInput && TRANSLATIONS[lang].preset_name_placeholder) {
    presetNameInput.placeholder = TRANSLATIONS[lang].preset_name_placeholder;
  }
  
  // Reload dropdown option labels
  renderPresetsDropdown();
  renderHistory();
}

langSelector.addEventListener('change', (e) => {
  updateLanguage(e.target.value);
});

// --------------------------------------------------
// COURSE PRESETS DATABASE
// --------------------------------------------------
function renderPresetsDropdown() {
  const currentVal = coursePresetSelect.value;
  coursePresetSelect.innerHTML = `
    <option value="default">${TRANSLATIONS[currentLang].default_course}</option>
    <option value="custom">${TRANSLATIONS[currentLang].custom_course}</option>
  `;
  
  const presets = JSON.parse(localStorage.getItem('golf_course_presets') || '{}');
  Object.keys(presets).forEach(name => {
    const option = document.createElement('option');
    option.value = name;
    option.textContent = name;
    coursePresetSelect.appendChild(option);
  });
  
  // Restore value if still exists
  if (Array.from(coursePresetSelect.options).some(o => o.value === currentVal)) {
    coursePresetSelect.value = currentVal;
  }
}

coursePresetSelect.addEventListener('change', (e) => {
  const val = e.target.value;
  if (val === 'default') {
    customCourseFields.classList.add('hidden');
    state.coursePars = [...PARS];
    state.courseSI = [...STROKE_INDEX];
  } else if (val === 'custom') {
    customCourseFields.classList.remove('hidden');
    // Populate custom inputs with current pars/SI
    const parInputs = courseGridContainer.querySelectorAll('.course-par-input');
    const siInputs = courseGridContainer.querySelectorAll('.course-si-input');
    for (let h = 0; h < 18; h++) {
      parInputs[h].value = state.coursePars[h];
      siInputs[h].value = state.courseSI[h];
    }
  } else {
    customCourseFields.classList.add('hidden');
    const presets = JSON.parse(localStorage.getItem('golf_course_presets') || '{}');
    const preset = presets[val];
    if (preset) {
      state.coursePars = [...preset.pars];
      state.courseSI = [...preset.si];
    }
  }
});

btnSavePreset.addEventListener('click', () => {
  const name = presetNameInput.value.trim();
  if (!name) {
    alert(TRANSLATIONS[currentLang].enter_preset_name_alert);
    return;
  }
  
  const parsToSave = [];
  const siToSave = [];
  const parInputs = courseGridContainer.querySelectorAll('.course-par-input');
  const siInputs = courseGridContainer.querySelectorAll('.course-si-input');
  
  for (let h = 0; h < 18; h++) {
    parsToSave.push(parseInt(parInputs[h].value, 10) || PARS[h]);
    siToSave.push(parseInt(siInputs[h].value, 10) || STROKE_INDEX[h]);
  }
  
  const presets = JSON.parse(localStorage.getItem('golf_course_presets') || '{}');
  presets[name] = {
    pars: parsToSave,
    si: siToSave
  };
  
  localStorage.setItem('golf_course_presets', JSON.stringify(presets));
  
  state.coursePars = parsToSave;
  state.courseSI = siToSave;
  
  presetNameInput.value = '';
  
  renderPresetsDropdown();
  coursePresetSelect.value = name;
  customCourseFields.classList.add('hidden');
});

// --------------------------------------------------
// SETUP SCREEN & HISTORY LOGIC
// --------------------------------------------------
function initCourseGrid() {
  courseGridContainer.innerHTML = '';
  for (let h = 0; h < 18; h++) {
    const row = document.createElement('div');
    row.className = 'course-grid-row';
    row.innerHTML = `
      <span>${TRANSLATIONS[currentLang].hole_label_prefix} ${h + 1}</span>
      <input type="number" class="form-input course-par-input" data-hole="${h}" value="${PARS[h]}" min="3" max="5">
      <input type="number" class="form-input course-si-input" data-hole="${h}" value="${STROKE_INDEX[h]}" min="1" max="18">
    `;
    courseGridContainer.appendChild(row);
  }
}

btnAddPlayer.addEventListener('click', () => {
  const playerCount = playersListContainer.children.length;
  if (playerCount >= 4) {
    alert(TRANSLATIONS[currentLang].max_players_alert);
    return;
  }
  
  const defaultPrefix = currentLang === 'ru' ? 'Игрок' : 
                        currentLang === 'ja' ? 'プレイヤー' : 
                        currentLang === 'ko' ? '플레이어' : 
                        currentLang === 'es' ? 'Jugador' : 'Player';
  const defaultName = `${defaultPrefix} ${playerCount + 1}`;
  
  const row = document.createElement('div');
  row.className = 'player-setup-row';
  row.innerHTML = `
    <input type="text" class="form-input player-name" placeholder="${defaultName}" value="${defaultName}">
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
      name: nameInput.value.trim() || 'Player',
      handicap: parseInt(hcpInput.value, 10) || 0
    });
  });
  
  if (state.players.length < 2) {
    alert(TRANSLATIONS[currentLang].min_players_alert);
    return;
  }
  
  state.gameFormat = document.querySelector('input[name="game-format"]:checked').value;
  state.betValue = parseFloat(document.getElementById('bet-value').value) || 10;
  state.currency = document.getElementById('bet-currency').value || '$';
  
  // Custom course configuration
  const selectedPreset = coursePresetSelect.value;
  if (selectedPreset === 'default') {
    state.coursePars = [...PARS];
    state.courseSI = [...STROKE_INDEX];
  } else if (selectedPreset === 'custom') {
    state.coursePars = [];
    state.courseSI = [];
    const parInputs = courseGridContainer.querySelectorAll('.course-par-input');
    const siInputs = courseGridContainer.querySelectorAll('.course-si-input');
    
    for (let h = 0; h < 18; h++) {
      state.coursePars.push(parseInt(parInputs[h].value, 10) || PARS[h]);
      state.courseSI.push(parseInt(siInputs[h].value, 10) || STROKE_INDEX[h]);
    }
  } else {
    const presets = JSON.parse(localStorage.getItem('golf_course_presets') || '{}');
    const preset = presets[selectedPreset];
    if (preset) {
      state.coursePars = [...preset.pars];
      state.courseSI = [...preset.si];
    }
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
  
  const toggleSpan = btnToggleView.querySelector('span');
  if (toggleSpan) {
    toggleSpan.textContent = TRANSLATIONS[currentLang].toggle_full_table_off;
  }
  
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
        <button class="btn btn-secondary btn-load-round">${TRANSLATIONS[currentLang].load_round}</button>
        <button class="btn btn-secondary text-danger btn-delete-round" data-id="${round.id}">❌</button>
      </div>
    `;
    
    item.querySelector('.btn-load-round').addEventListener('click', () => {
      loadRound(round.id);
    });
    
    historyList.appendChild(item);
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
      <input type="text" class="form-input player-name" value="${player.name}">
      <input type="number" class="form-input player-handicap" value="${player.handicap}" min="0" max="54">
    `;
    playersListContainer.appendChild(row);
  });
  
  // Set select dropdown value
  const isCustom = JSON.stringify(state.coursePars) !== JSON.stringify(PARS) || JSON.stringify(state.courseSI) !== JSON.stringify(STROKE_INDEX);
  const presets = JSON.parse(localStorage.getItem('golf_course_presets') || '{}');
  let matchingPresetName = '';
  Object.keys(presets).forEach(name => {
    const p = presets[name];
    if (JSON.stringify(p.pars) === JSON.stringify(state.coursePars) && JSON.stringify(p.si) === JSON.stringify(state.courseSI)) {
      matchingPresetName = name;
    }
  });
  
  if (matchingPresetName) {
    coursePresetSelect.value = matchingPresetName;
    customCourseFields.classList.add('hidden');
  } else if (isCustom) {
    coursePresetSelect.value = 'custom';
    customCourseFields.classList.remove('hidden');
    const parInputs = courseGridContainer.querySelectorAll('.course-par-input');
    const siInputs = courseGridContainer.querySelectorAll('.course-si-input');
    for (let h = 0; h < 18; h++) {
      parInputs[h].value = state.coursePars[h];
      siInputs[h].value = state.courseSI[h];
    }
  } else {
    coursePresetSelect.value = 'default';
    customCourseFields.classList.add('hidden');
  }
  
  state.currentHoleIndex = 0;
  isGridView = false;
  
  const toggleSpan = btnToggleView.querySelector('span');
  if (toggleSpan) {
    toggleSpan.textContent = TRANSLATIONS[currentLang].toggle_full_table_off;
  }
  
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
    btnToggleView.querySelector('span').textContent = TRANSLATIONS[currentLang].toggle_full_table_on;
    singleHoleView.classList.add('hidden');
    holeSelectorWrapper.classList.add('hidden');
    fullGridView.classList.remove('hidden');
    renderScorecardGrid();
  } else {
    btnToggleView.querySelector('span').textContent = TRANSLATIONS[currentLang].toggle_full_table_off;
    singleHoleView.classList.remove('hidden');
    holeSelectorWrapper.classList.remove('hidden');
    fullGridView.classList.add('hidden');
    renderHoleScores();
  }
});

function renderScorecardGrid() {
  gridScorecardTable.innerHTML = '';
  
  const headerRow = document.createElement('tr');
  headerRow.innerHTML = `<th class="hole-col">${TRANSLATIONS[currentLang].hole_header}</th><th>Par</th><th>SI</th>`;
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
  
  currentHoleLabel.textContent = `${TRANSLATIONS[currentLang].hole_label_prefix} ${holeIdx + 1} (Par ${par}, SI ${si})`;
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
      
      if (minPlayers.length === 1) {
        const winnerIdx = minPlayers[0];
        skinsWon[winnerIdx] += carryOver;
        carryOver = 0;
      }
    }
    
    const totalSkins = skinsWon.reduce((a, b) => a + b, 0);
    for (let i = 0; i < n; i++) {
      playerBalances[i] = (skinsWon[i] * n - totalSkins) * state.betValue;
    }
    
    // Render Skins Table
    let tableHtml = `
      <table class="leaderboard-table">
        <thead>
          <tr>
            <th class="player-name-col">${TRANSLATIONS[currentLang].leaderboard_player}</th>
            <th>Gross</th>
            <th>Net</th>
            <th>Skins</th>
            <th>${TRANSLATIONS[currentLang].leaderboard_balance}</th>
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
            <th class="player-name-col">${TRANSLATIONS[currentLang].leaderboard_player}</th>
            <th>Gross</th>
            <th>Net</th>
            <th>${TRANSLATIONS[currentLang].leaderboard_balance}</th>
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
    transactionsList.innerHTML = `<div class="transaction-row">${TRANSLATIONS[currentLang].tie_message}</div>`;
  } else {
    transactions.forEach(t => {
      const row = document.createElement('div');
      row.className = 'transaction-row';
      row.innerHTML = `
        <span><span class="debtor">${state.players[t.from].name}</span> ${TRANSLATIONS[currentLang].debt_message} <span class="creditor">${state.players[t.to].name}</span></span>
        <span class="amount">${t.amount.toFixed(2)} ${currSym}</span>
      `;
      transactionsList.appendChild(row);
    });
  }
  
  // Share results text
  const shareBtn = document.getElementById('btn-share-results');
  shareBtn.onclick = () => {
    let text = `⛳ *${TRANSLATIONS[currentLang].share_title} (${state.gameFormat.toUpperCase()})*\n\n`;
    state.players.forEach((player, idx) => {
      const bal = playerBalances[idx];
      text += `• ${player.name}: Gross ${playerGrossSum[idx]} | Net ${playerNetSum[idx]} | ${bal >= 0 ? '+' : ''}${bal.toFixed(2)} ${currSym}\n`;
    });
    text += `\n*${TRANSLATIONS[currentLang].share_transactions}:*\n`;
    if (transactions.length === 0) {
      text += `${TRANSLATIONS[currentLang].share_tie}\n`;
    } else {
      transactions.forEach(t => {
        text += `• ${state.players[t.from].name} ➡️ ${state.players[t.to].name}: ${t.amount.toFixed(2)} ${currSym}\n`;
      });
    }
    
    navigator.clipboard.writeText(text).then(() => {
      alert(TRANSLATIONS[currentLang].copied_alert);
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
  
  function runMatchSegment(startHole, endHole) {
    let matches = [{ startHole: startHole, status: 0 }];
    
    for (let h = startHole; h <= endHole; h++) {
      let holeResult = 0;
      if (net1[h] < net2[h]) holeResult = 1;
      else if (net2[h] < net1[h]) holeResult = -1;
      
      matches.forEach(m => {
        m.status += holeResult;
      });
      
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
const savedLang = localStorage.getItem('golf_lang') || 'ru';
langSelector.value = savedLang;

initCourseGrid();
updateLanguage(savedLang);
