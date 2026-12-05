/**
 * ☕ 커피브루마블 (Coffee Brew Marble) — 오리지널 클린 밸런스 에디션
 * - 전원 100% 동일 스펙 & 무과금 순수 실력+운 밸런스
 * - 3구간 거리 조준 게이지(근거리 2~5 / 중거리 6~8 / 원거리 9~12) & 3연속 더블 폭설 고립행
 * - 4개 컬러 라인(일반 땅 8곳) + 인수불가 관광지 3곳 + 독점 승리 3종(라인/트리플/관광지)
 * - 클린 찬스카드 8종 & 로컬/온라인(Supabase Realtime) 완벽 호환
 */

(() => {
  'use strict';

  // ================= 캐릭터 일러스트 SVG (전원 100% 동일 스펙) =================
  const CHARACTERS = [
    {
      id: 'squirrel',
      name: '힙망이',
      desc: '다람쥐',
      svg: `<svg viewBox="0 0 64 64" width="1em" height="1em" style="display:block">
        <circle cx="16" cy="18" r="10" fill="#B86B35"/>
        <circle cx="48" cy="18" r="10" fill="#B86B35"/>
        <circle cx="16" cy="18" r="5.5" fill="#F6C89F"/>
        <circle cx="48" cy="18" r="5.5" fill="#F6C89F"/>
        <ellipse cx="32" cy="36" rx="22" ry="20" fill="#D48446"/>
        <ellipse cx="32" cy="41" rx="15" ry="13" fill="#FFF1DF"/>
        <path d="M20 18 Q32 8 44 18 Z" fill="#5D371E"/>
        <circle cx="24" cy="34" r="3.3" fill="#2A1810"/>
        <circle cx="40" cy="34" r="3.3" fill="#2A1810"/>
        <circle cx="25" cy="33" r="1.1" fill="#FFF"/>
        <circle cx="41" cy="33" r="1.1" fill="#FFF"/>
        <ellipse cx="18" cy="39" rx="4" ry="2.5" fill="#FF8A80" opacity="0.75"/>
        <ellipse cx="46" cy="39" rx="4" ry="2.5" fill="#FF8A80" opacity="0.75"/>
        <ellipse cx="32" cy="38" rx="3.2" ry="2.3" fill="#4E2A14"/>
        <path d="M28 43 Q32 47 36 43" stroke="#4E2A14" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'boar',
      name: '진안 흑돼지',
      desc: '흑돼지',
      svg: `<svg viewBox="0 0 64 64" width="1em" height="1em" style="display:block">
        <polygon points="10,24 16,8 26,18" fill="#37343A"/>
        <polygon points="54,24 48,8 38,18" fill="#37343A"/>
        <polygon points="14,21 17,12 23,18" fill="#F4979C"/>
        <polygon points="50,21 47,12 41,18" fill="#F4979C"/>
        <ellipse cx="32" cy="36" rx="23" ry="20" fill="#433F46"/>
        <circle cx="23" cy="31" r="3.3" fill="#FFF"/>
        <circle cx="41" cy="31" r="3.3" fill="#FFF"/>
        <circle cx="23.5" cy="31" r="2" fill="#1B191C"/>
        <circle cx="40.5" cy="31" r="2" fill="#1B191C"/>
        <ellipse cx="16" cy="38" rx="4" ry="2.5" fill="#FF7B89" opacity="0.7"/>
        <ellipse cx="48" cy="38" rx="4" ry="2.5" fill="#FF7B89" opacity="0.7"/>
        <ellipse cx="32" cy="40" rx="9.5" ry="6.8" fill="#FF9EAB"/>
        <ellipse cx="28.8" cy="40" rx="2" ry="2.8" fill="#6E2E37"/>
        <ellipse cx="35.2" cy="40" rx="2" ry="2.8" fill="#6E2E37"/>
      </svg>`
    },
    {
      id: 'hanwoo',
      name: '진안 한우',
      desc: '한우',
      svg: `<svg viewBox="0 0 64 64" width="1em" height="1em" style="display:block">
        <path d="M16 18 Q10 8 18 7 Q20 12 22 16 Z" fill="#F2C97D" stroke="#B88736" stroke-width="1.5"/>
        <path d="M48 18 Q54 8 46 7 Q44 12 42 16 Z" fill="#F2C97D" stroke="#B88736" stroke-width="1.5"/>
        <ellipse cx="11" cy="26" rx="6" ry="4" transform="rotate(-20 11 26)" fill="#C97E42"/>
        <ellipse cx="53" cy="26" rx="6" ry="4" transform="rotate(20 53 26)" fill="#C97E42"/>
        <ellipse cx="32" cy="35" rx="21" ry="19" fill="#E39A5C"/>
        <circle cx="23.5" cy="30" r="3.2" fill="#2A1810"/>
        <circle cx="40.5" cy="30" r="3.2" fill="#2A1810"/>
        <circle cx="24.5" cy="29" r="1.1" fill="#FFF"/>
        <circle cx="41.5" cy="29" r="1.1" fill="#FFF"/>
        <ellipse cx="32" cy="43" rx="13.5" ry="8.5" fill="#FFE3CC"/>
        <circle cx="27.5" cy="42" r="2" fill="#6E3B20"/>
        <circle cx="36.5" cy="42" r="2" fill="#6E3B20"/>
        <path d="M28 47 Q32 50 36 47" stroke="#6E3B20" stroke-width="2" fill="none" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'ginseng',
      name: '진안 홍삼',
      desc: '홍삼',
      svg: `<svg viewBox="0 0 64 64" width="1em" height="1em" style="display:block">
        <ellipse cx="32" cy="11" rx="4.5" ry="7.5" fill="#2FA866"/>
        <ellipse cx="23" cy="14" rx="4" ry="6.5" transform="rotate(-32 23 14)" fill="#3DC279"/>
        <ellipse cx="41" cy="14" rx="4" ry="6.5" transform="rotate(32 41 14)" fill="#3DC279"/>
        <path d="M16 34 Q16 19 32 19 Q48 19 48 34 Q48 51 39 55 L36 58 L32 53 L28 58 L25 55 Q16 51 16 34 Z" fill="#D94336"/>
        <path d="M22 25 Q32 22 42 25" stroke="#F07367" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.7"/>
        <circle cx="25" cy="35" r="3.1" fill="#2B110E"/>
        <circle cx="39" cy="35" r="3.1" fill="#2B110E"/>
        <circle cx="26" cy="34" r="1.1" fill="#FFF"/>
        <circle cx="40" cy="34" r="1.1" fill="#FFF"/>
        <ellipse cx="19.5" cy="39.5" rx="3.5" ry="2.2" fill="#FF9E99" opacity="0.85"/>
        <ellipse cx="44.5" cy="39.5" rx="3.5" ry="2.2" fill="#FF9E99" opacity="0.85"/>
        <path d="M27.5 42 Q32 46.5 36.5 42" stroke="#FFF4F2" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      </svg>`
    }
  ];

  const PLAYER_THEMES = [
    { color: '#e5533d', soft: '#ffe6e2', label: '1P' },
    { color: '#2f76e6', soft: '#e3eeff', label: '2P' },
    { color: '#1ca664', soft: '#dff7eb', label: '3P' },
    { color: '#9347e0', soft: '#f1e4ff', label: '4P' }
  ];

  // ================= 4개 컬러 라인 & 관광지 3곳 정의 =================
  const COLOR_LINES = [
    { id: 1, name: '1라인(특산물/자연)', short: '1라인', tileIds: [1, 2] },
    { id: 2, name: '2라인(수변/계곡)',   short: '2라인', tileIds: [6, 7] },
    { id: 3, name: '3라인(힐링/명소)',   short: '3라인', tileIds: [9, 11] },
    { id: 4, name: '4라인(브랜드/도심)', short: '4라인', tileIds: [13, 14] }
  ];

  const TOURIST_TILE_IDS = [5, 10, 15];
  const SHUTTLE_TILE_ID = 3;
  const ISLAND_BAIL = 20; // 폭설 고립 보석금 (만 원)

  // 16칸 시계방향 보드판: 코너 4곳(0, 4, 8, 12) + 컬러라인 일반 땅 8곳 + 관광지(인수불가) 3곳 + 찬스 보너스칸(3)
  const BOARD_TEMPLATE = [
    { id: 0,  row: 5, col: 1, type: 'start',    emoji: '🏁', name: '출발',           sub: '월급 +30만', corner: true },
    { id: 1,  row: 4, col: 1, type: 'land',     emoji: '🍎', name: '진안 사과밭',     price: 10, line: 1, isTourist: false },
    { id: 2,  row: 3, col: 1, type: 'land',     emoji: '🍉', name: '진안 수박밭',     price: 12, line: 1, isTourist: false },
    { id: 3,  row: 2, col: 1, type: 'shuttle',  emoji: '🚚', name: '커피부릉 셔틀',   sub: '원하는 칸 이동' },
    { id: 4,  row: 1, col: 1, type: 'island',   emoji: '⛄', name: '폭설 고립',       sub: '무인도·1턴휴식', corner: true },
    { id: 5,  row: 1, col: 2, type: 'land',     emoji: '🌊', name: '용담댐',         price: 16, line: null, isTourist: true },
    { id: 6,  row: 1, col: 3, type: 'land',     emoji: '🏞️', name: '운일암반일암',   price: 18, line: 2, isTourist: false },
    { id: 7,  row: 1, col: 4, type: 'land',     emoji: '🌉', name: '구봉산 출렁다리', price: 20, line: 2, isTourist: false },
    { id: 8,  row: 1, col: 5, type: 'festival', emoji: '🎉', name: '진안고원 축제',   sub: '내땅 통행x2', corner: true },
    { id: 9,  row: 2, col: 5, type: 'land',     emoji: '♨️', name: '진안홍삼스파',   price: 22, line: 3, isTourist: false },
    { id: 10, row: 3, col: 5, type: 'land',     emoji: '⛰️', name: '마이산 탑영제',   price: 25, line: null, isTourist: true },
    { id: 11, row: 4, col: 5, type: 'land',     emoji: '🌲', name: '데미샘 휴양림',   price: 24, line: 3, isTourist: false },
    { id: 12, row: 5, col: 5, type: 'chance',   emoji: '🎁', name: '복불복 찬스',     sub: '찬스카드 8종', corner: true },
    { id: 13, row: 5, col: 4, type: 'land',     emoji: '🥪', name: '브루레이어스',   price: 28, line: 4, isTourist: false },
    { id: 14, row: 5, col: 3, type: 'land',     emoji: '🥐', name: '브루 베이커리',   price: 30, line: 4, isTourist: false },
    { id: 15, row: 5, col: 2, type: 'land',     emoji: '☕', name: '커피브루 본점',   price: 35, line: null, isTourist: true }
  ];

  // ================= 클린 찬스카드(복불복) 8종 =================
  const CHANCE_CARDS = [
    {
      id: 'bonus',
      icon: '💰',
      title: '진안군 지원금!',
      desc: '진안군 여행 지원금 당첨! 즉시 +30만 원을 수령합니다.'
    },
    {
      id: 'free_pass',
      icon: '🎫',
      title: '무료 통행권!',
      desc: '남의 땅에 도착했을 때 통행료 1회를 자동으로 면제받는 티켓을 획득합니다.'
    },
    {
      id: 'city_change',
      icon: '🔄',
      title: '도시 체인지!',
      desc: '내 일반 땅 1개와 상대방의 일반 땅 1개를 맞교환합니다! (랜드마크·관광지 제외)'
    },
    {
      id: 'forced_sale',
      icon: '🏦',
      title: '강제 매각!',
      desc: '내 땅 중 1곳을 선택해 은행에 땅값의 70%를 받고 즉시 현금화합니다.'
    },
    {
      id: 'hold_festival',
      icon: '🎉',
      title: '진안 축제 개최!',
      desc: '내 땅 중 1곳을 골라 통행료 2배(🎉x2 축제 배지)를 적용합니다!'
    },
    {
      id: 'go_start',
      icon: '🏁',
      title: '출발지로 이동!',
      desc: '출발(0번) 칸으로 즉시 이동하며 월급 +30만 원을 수령합니다!'
    },
    {
      id: 'go_island',
      icon: '⛄',
      title: '폭설 고립 이동!',
      desc: '갑작스러운 폭설 주의보! 폭설 고립(4번) 칸으로 즉시 이동합니다. (다음 턴에 보석금 20만 탈출 또는 더블 도전)'
    },
    {
      id: 'fair_dinner',
      icon: '🍻',
      title: '상생 회식비!',
      desc: '현재 총자산 1등 플레이어가 나머지 플레이어들에게 각 15만 원씩 회식비를 나눠 줍니다! (1등 현금이 부족하면 가진 만큼만)'
    }
  ];

  const DIE_PIPS = {
    1: [4],
    2: [2, 6],
    3: [2, 4, 6],
    4: [0, 2, 6, 8],
    5: [0, 2, 4, 6, 8],
    6: [0, 2, 3, 5, 6, 8]
  };

  // ================= 설정 & 클라이언트 ID =================
  const CFG = window.COFFEEBREW_CONFIG || {
    tableName: 'marble_rooms',
    storageKeys: {
      clientId: 'coffeebrew_marble_client_id_v1',
      activeSession: 'coffeebrew_marble_online_session_v1',
      runtimeSupabase: 'coffeebrew_marble_supabase_override_v1'
    },
    getEffectiveCredentials: () => ({ url: '', anonKey: '', isConfigured: false }),
    saveRuntimeCredentials: () => false,
    clearRuntimeCredentials: () => {}
  };

  function getOrCreateClientId() {
    try {
      let cid = localStorage.getItem(CFG.storageKeys.clientId);
      if (!cid) {
        cid = (window.crypto && crypto.randomUUID)
          ? `cb_${crypto.randomUUID()}`
          : `cb_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem(CFG.storageKeys.clientId, cid);
      }
      return cid;
    } catch (_) {
      return `cb_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    }
  }

  const myClientId = getOrCreateClientId();

  // ================= 로비 설정 상태 =================
  const lobbyConfig = {
    mode: 'local',
    onlineSubtab: 'create',
    selectedBet: '☕ 아메리카노 쏘기',
    playerCount: 3,
    slots: [
      { charId: 'squirrel', customName: '' },
      { charId: 'boar', customName: '' },
      { charId: 'hanwoo', customName: '' },
      { charId: 'ginseng', customName: '' }
    ],
    onlineBet: '☕ 아메리카노 쏘기',
    onlineMaxPlayers: 4,
    hostCharId: 'squirrel',
    hostCustomName: '',
    guestCharId: 'boar',
    guestCustomName: ''
  };

  // ================= 런타임 상태 =================
  let state = null;
  let supabaseClient = null;
  let roomChannel = null;
  let pollTimer = null;
  let onlineCtx = {
    roomCode: null,
    hostClientId: null,
    version: 0,
    lastFxSeq: 0,
    lastRollSeq: 0,
    syncChain: Promise.resolve(),
    isBusyActing: false
  };

  let gaugeRAF = null;
  let gaugeValue = 15;
  let gaugeDir = 1;
  let lastFrameTime = 0;
  let boardSelectionResolver = null;
  let confettiRAF = null;
  let toastTimer = null;

  // ================= DOM 참조 =================
  const el = {
    toastBanner: document.getElementById('toastBanner'),
    lobbyScreen: document.getElementById('lobbyScreen'),
    waitingScreen: document.getElementById('waitingScreen'),
    gameScreen: document.getElementById('gameScreen'),
    gameContainer: document.getElementById('gameContainer'),

    modeSelector: document.getElementById('modeSelector'),
    modeLocalBtn: document.getElementById('modeLocalBtn'),
    modeOnlineBtn: document.getElementById('modeOnlineBtn'),
    localSetupPanel: document.getElementById('localSetupPanel'),
    onlineSetupPanel: document.getElementById('onlineSetupPanel'),

    betSelector: document.getElementById('betSelector'),
    playerCountSelector: document.getElementById('playerCountSelector'),
    playerSetupList: document.getElementById('playerSetupList'),
    startGameBtn: document.getElementById('startGameBtn'),

    supabaseStatusBadge: document.getElementById('supabaseStatusBadge'),
    openDbConfigBtn: document.getElementById('openDbConfigBtn'),
    reconnectBanner: document.getElementById('reconnectBanner'),
    reconnectCodeLabel: document.getElementById('reconnectCodeLabel'),
    reconnectRoomBtn: document.getElementById('reconnectRoomBtn'),
    dismissReconnectBtn: document.getElementById('dismissReconnectBtn'),
    dbFallbackNotice: document.getElementById('dbFallbackNotice'),
    fallbackToLocalBtn: document.getElementById('fallbackToLocalBtn'),

    subtabCreateBtn: document.getElementById('subtabCreateBtn'),
    subtabJoinBtn: document.getElementById('subtabJoinBtn'),
    onlineCreateBox: document.getElementById('onlineCreateBox'),
    onlineJoinBox: document.getElementById('onlineJoinBox'),
    onlineBetSelector: document.getElementById('onlineBetSelector'),
    onlineMaxCountSelector: document.getElementById('onlineMaxCountSelector'),
    hostNameInput: document.getElementById('hostNameInput'),
    hostCharPicker: document.getElementById('hostCharPicker'),
    createRoomBtn: document.getElementById('createRoomBtn'),
    joinRoomCodeInput: document.getElementById('joinRoomCodeInput'),
    guestNameInput: document.getElementById('guestNameInput'),
    guestCharPicker: document.getElementById('guestCharPicker'),
    joinRoomBtn: document.getElementById('joinRoomBtn'),

    waitingBetBadge: document.getElementById('waitingBetBadge'),
    waitingRoomCode: document.getElementById('waitingRoomCode'),
    copyRoomCodeBtn: document.getElementById('copyRoomCodeBtn'),
    waitingCountStatus: document.getElementById('waitingCountStatus'),
    waitingSlotsGrid: document.getElementById('waitingSlotsGrid'),
    waitingCharSwitch: document.getElementById('waitingCharSwitch'),
    guestWaitingMsg: document.getElementById('guestWaitingMsg'),
    leaveWaitingBtn: document.getElementById('leaveWaitingBtn'),
    hostStartOnlineBtn: document.getElementById('hostStartOnlineBtn'),

    activeBetBadge: document.getElementById('activeBetBadge'),
    turnCounterBadge: document.getElementById('turnCounterBadge'),
    onlineRoomBadge: document.getElementById('onlineRoomBadge'),
    backToLobbyBtn: document.getElementById('backToLobbyBtn'),
    playerHudList: document.getElementById('playerHudList'),

    boardGrid: document.getElementById('boardGrid'),
    tokensLayer: document.getElementById('tokensLayer'),
    turnBanner: document.getElementById('turnBanner'),
    turnAvatar: document.getElementById('turnAvatar'),
    turnTitle: document.getElementById('turnTitle'),
    turnSubtext: document.getElementById('turnSubtext'),
    doubleBadge: document.getElementById('doubleBadge'),

    die1: document.getElementById('die1'),
    die2: document.getElementById('die2'),
    diceSumBubble: document.getElementById('diceSumBubble'),
    diceControlBox: document.getElementById('diceControlBox'),
    gaugeTrack: document.getElementById('gaugeTrack'),
    gaugeFill: document.getElementById('gaugeFill'),
    gaugeCursor: document.getElementById('gaugeCursor'),
    rollActionBtn: document.getElementById('rollActionBtn'),
    boardSelectPrompt: document.getElementById('boardSelectPrompt'),
    selectPromptText: document.getElementById('selectPromptText'),
    eventTicker: document.getElementById('eventTicker'),

    actionModal: document.getElementById('actionModal'),
    modalBadge: document.getElementById('modalBadge'),
    modalEmoji: document.getElementById('modalEmoji'),
    modalTitle: document.getElementById('modalTitle'),
    modalDesc: document.getElementById('modalDesc'),
    modalPriceBox: document.getElementById('modalPriceBox'),
    modalActions: document.getElementById('modalActions'),

    chanceModal: document.getElementById('chanceModal'),
    chanceCard: document.getElementById('chanceCard'),
    chanceResultIcon: document.getElementById('chanceResultIcon'),
    chanceResultTitle: document.getElementById('chanceResultTitle'),
    chanceResultDesc: document.getElementById('chanceResultDesc'),
    chanceConfirmBtn: document.getElementById('chanceConfirmBtn'),

    receiptModal: document.getElementById('receiptModal'),
    receiptDate: document.getElementById('receiptDate'),
    receiptTurns: document.getElementById('receiptTurns'),
    receiptEndReason: document.getElementById('receiptEndReason'),
    receiptBetItem: document.getElementById('receiptBetItem'),
    receiptLoserAvatar: document.getElementById('receiptLoserAvatar'),
    receiptLoserLabel: document.getElementById('receiptLoserLabel'),
    receiptLoserName: document.getElementById('receiptLoserName'),
    receiptLoserCash: document.getElementById('receiptLoserCash'),
    receiptStandings: document.getElementById('receiptStandings'),
    receiptPayerShort: document.getElementById('receiptPayerShort'),
    receiptGuestHint: document.getElementById('receiptGuestHint'),
    restartSameBtn: document.getElementById('restartSameBtn'),
    goLobbyFromReceiptBtn: document.getElementById('goLobbyFromReceiptBtn'),

    confirmModal: document.getElementById('confirmModal'),
    modalTitleConfirm: document.getElementById('modalTitleConfirm'),
    modalDescConfirm: document.getElementById('modalDescConfirm'),
    cancelLeaveBtn: document.getElementById('cancelLeaveBtn'),
    confirmLeaveBtn: document.getElementById('confirmLeaveBtn'),

    dbConfigModal: document.getElementById('dbConfigModal'),
    dbUrlInput: document.getElementById('dbUrlInput'),
    dbKeyInput: document.getElementById('dbKeyInput'),
    resetDbConfigBtn: document.getElementById('resetDbConfigBtn'),
    closeDbConfigBtn: document.getElementById('closeDbConfigBtn'),
    saveDbConfigBtn: document.getElementById('saveDbConfigBtn'),

    fxLayer: document.getElementById('fxLayer'),
    confettiCanvas: document.getElementById('confettiCanvas')
  };

  // ================= 공통 계산 & 독점 현황 유틸리티 =================
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  function showToast(message, duration = 2800) {
    if (!el.toastBanner) return;
    el.toastBanner.textContent = message;
    el.toastBanner.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toastBanner.classList.add('hidden');
    }, duration);
  }

  function showScreen(screenName) {
    el.lobbyScreen.classList.toggle('active', screenName === 'lobby');
    el.waitingScreen.classList.toggle('active', screenName === 'waiting');
    el.gameScreen.classList.toggle('active', screenName === 'game');
  }

  function getCharacter(charId) {
    return CHARACTERS.find((c) => c.id === charId) || CHARACTERS[0];
  }

  function formatMoney(manWon) {
    return `${manWon}만 원`;
  }

  function getTileEl(tileId) {
    return el.boardGrid.querySelector(`.board-tile[data-tile-id="${tileId}"]`);
  }

  function getPlayerCardEl(playerIndex) {
    return el.playerHudList.querySelector(`.player-hud-card[data-player-idx="${playerIndex}"]`);
  }

  function isOnlineMode() {
    return Boolean(state && state.mode === 'online');
  }

  function isMyTurn() {
    if (!state) return false;
    if (state.mode === 'local') return true;
    const currentP = state.players[state.currentIdx];
    return Boolean(currentP && currentP.clientId === myClientId);
  }

  function getMyPlayerIdx() {
    if (!state || state.mode !== 'online') return -1;
    return state.players.findIndex((p) => p.clientId === myClientId);
  }

  // 클린 밸런스 통행료: 기본 1배, 랜드마크 2.5배, 축제 개최 땅 2배 (캐릭터 간 패시브 차이 0%)
  function calculateToll(tile) {
    if (!state || tile.type !== 'land' || tile.owner === null) return 0;
    const baseMult = tile.isLandmark ? 2.5 : 1.0;
    const festMult = tile.isFestival ? 2.0 : 1.0;
    return Math.max(1, Math.round(tile.price * baseMult * festMult));
  }

  function calculateTakeoverCost(tile) {
    return Math.round(tile.price * 1.5);
  }

  function calculateSellRefund(tile) {
    return Math.max(1, Math.round(tile.price * 0.7));
  }

  function calculateTotalAssets(playerIdx) {
    const p = state.players[playerIdx];
    const landValue = state.tiles
      .filter((t) => t.type === 'land' && t.owner === playerIdx)
      .reduce((acc, t) => acc + (t.isLandmark ? Math.round(t.price * 2) : t.price), 0);
    return p.cash + landValue;
  }

  // 플레이어별 3대 독점 진행도 계산 (라인 독점 / 트리플 독점 / 관광지 독점)
  function getPlayerMonopolyStats(playerIdx) {
    const touristCount = TOURIST_TILE_IDS.filter((id) => state.tiles[id].owner === playerIdx).length;

    let occupiedLines = 0;
    let completedLine = null;
    let bestLineInfo = { short: '1라인', owned: 0, total: 2 };
    const occupiedLineIds = [];

    COLOR_LINES.forEach((line) => {
      const ownedInLine = line.tileIds.filter((id) => state.tiles[id].owner === playerIdx).length;
      if (ownedInLine >= 1) {
        occupiedLines += 1;
        occupiedLineIds.push(line.id);
      }
      if (ownedInLine === line.tileIds.length) {
        completedLine = line;
      }
      if (ownedInLine > bestLineInfo.owned) {
        bestLineInfo = { short: line.short, owned: ownedInLine, total: line.tileIds.length };
      }
    });

    return {
      touristCount,
      touristTotal: TOURIST_TILE_IDS.length,
      occupiedLines,
      occupiedLineIds,
      tripleTarget: 3,
      completedLine,
      bestLineInfo
    };
  }

  // 가중치 기반 거리 조준 주사위 생성 (근거리 2~5 / 중거리 6~8 / 원거리 9~12 + 약간의 오차 변수)
  function rollWeightedDicePair(zone) {
    const bounds = {
      short: [2, 5],
      mid: [6, 8],
      long: [9, 12]
    }[zone] || [6, 8];

    const [minSum, maxSum] = bounds;
    const candidates = [];
    let totalWeight = 0;

    for (let d1 = 1; d1 <= 6; d1++) {
      for (let d2 = 1; d2 <= 6; d2++) {
        const s = d1 + d2;
        let w = 0.35; // 기본 변수 확률
        if (s >= minSum && s <= maxSum) {
          w = 6.0; // 조준 구간 높은 가중치
        } else if (s === minSum - 1 || s === maxSum + 1) {
          w = 1.8; // ±1칸 인접 오차
        }
        candidates.push({ d1, d2, w });
        totalWeight += w;
      }
    }

    let pick = Math.random() * totalWeight;
    for (const item of candidates) {
      pick -= item.w;
      if (pick <= 0) {
        return [item.d1, item.d2];
      }
    }
    return [3, 4];
  }

  function nowDateString() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${now.getFullYear()}.${pad(now.getMonth() + 1)}.${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
  }

  // ================= 세션 저장소 (새로고침 / 화면 꺼짐 복구용) =================
  function saveActiveOnlineSession(roomCode) {
    try {
      localStorage.setItem(
        CFG.storageKeys.activeSession,
        JSON.stringify({ roomCode, clientId: myClientId, savedAt: Date.now() })
      );
      refreshReconnectBanner();
    } catch (_) {}
  }

  function getSavedOnlineSession() {
    try {
      const raw = localStorage.getItem(CFG.storageKeys.activeSession);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !/^[0-9]{4}$/.test(parsed.roomCode)) return null;
      if (Date.now() - (parsed.savedAt || 0) > 12 * 60 * 60 * 1000) {
        clearActiveOnlineSession();
        return null;
      }
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function clearActiveOnlineSession() {
    try {
      localStorage.removeItem(CFG.storageKeys.activeSession);
      refreshReconnectBanner();
    } catch (_) {}
  }

  // ================= Supabase 초기화 & 연결 관리 =================
  function initSupabaseClient() {
    const creds = CFG.getEffectiveCredentials();
    if (!creds.isConfigured) {
      supabaseClient = null;
      updateDbStatusUI(false, '🟠 DB 키 미설정 (로컬 플레이 가능)');
      return false;
    }
    if (!window.supabase || typeof window.supabase.createClient !== 'function') {
      supabaseClient = null;
      updateDbStatusUI(false, '🟠 네트워크 오프라인 (로컬 플레이 가능)');
      return false;
    }
    try {
      supabaseClient = window.supabase.createClient(creds.url, creds.anonKey, {
        auth: { persistSession: false },
        realtime: { params: { eventsPerSecond: 20 } }
      });
      updateDbStatusUI(true, '🟢 온라인 서버 연결 준비됨');
      return true;
    } catch (err) {
      console.error('Supabase init error:', err);
      supabaseClient = null;
      updateDbStatusUI(false, '🟠 DB 연결 설정 오류');
      return false;
    }
  }

  function updateDbStatusUI(ready, text) {
    el.supabaseStatusBadge.textContent = text;
    el.supabaseStatusBadge.classList.toggle('ready', ready);
    el.supabaseStatusBadge.classList.toggle('missing', !ready);
    el.dbFallbackNotice.classList.toggle('hidden', ready);
  }

  function refreshReconnectBanner() {
    const saved = getSavedOnlineSession();
    const creds = CFG.getEffectiveCredentials();
    if (saved && creds.isConfigured) {
      el.reconnectCodeLabel.textContent = saved.roomCode;
      el.reconnectBanner.classList.remove('hidden');
    } else {
      el.reconnectBanner.classList.add('hidden');
    }
  }

  // ================= 시각 연출 헬퍼 =================
  function spawnFloatingText(targetEl, text, variant = 'minus', offsetY = 0) {
    if (!targetEl) return;
    const rect = targetEl.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return;
    const pop = document.createElement('div');
    pop.className = `float-popup ${variant}`;
    pop.textContent = text;
    pop.style.left = `${rect.left + rect.width / 2}px`;
    pop.style.top = `${rect.top + rect.height * 0.35 + offsetY}px`;
    el.fxLayer.appendChild(pop);
    setTimeout(() => pop.remove(), 1400);
  }

  function playSerializedPopup(p) {
    if (!p) return;
    let target = null;
    if (p.targetType === 'tile') target = getTileEl(p.targetId);
    else if (p.targetType === 'player') target = getPlayerCardEl(p.targetId);
    else if (p.targetType === 'die') target = el.die1;
    else if (p.targetType === 'gauge') target = el.gaugeTrack;
    spawnFloatingText(target, p.text, p.variant || 'minus');
  }

  function triggerScreenShake() {
    el.gameContainer.classList.remove('shake-hard');
    void el.gameContainer.offsetWidth;
    el.gameContainer.classList.add('shake-hard');
  }

  function setTicker(msg) {
    if (msg) el.eventTicker.textContent = msg;
  }

  function initDicePips() {
    [el.die1, el.die2].forEach((dieEl, idx) => {
      const grid = dieEl.querySelector('.pip-grid');
      grid.innerHTML = '';
      for (let i = 0; i < 9; i++) {
        const pip = document.createElement('span');
        pip.className = 'pip';
        grid.appendChild(pip);
      }
      renderDieFace(dieEl, idx === 0 ? 1 : 6);
    });
  }

  function renderDieFace(dieEl, value) {
    dieEl.dataset.face = String(value);
    const pips = dieEl.querySelectorAll('.pip');
    const activeIndices = DIE_PIPS[value] || [];
    pips.forEach((pip, idx) => {
      pip.classList.toggle('on', activeIndices.includes(idx));
    });
  }

  // ================= 1. 로비 UI (로컬 & 온라인) =================
  function renderLobbyPlayerSetup() {
    el.playerSetupList.innerHTML = '';
    for (let i = 0; i < lobbyConfig.playerCount; i++) {
      const slot = lobbyConfig.slots[i];
      const theme = PLAYER_THEMES[i];
      const currentChar = getCharacter(slot.charId);

      const card = document.createElement('div');
      card.className = 'player-setup-card';
      card.innerHTML = `
        <div class="player-setup-top">
          <span class="p-tag" style="background:${theme.color}">${theme.label}</span>
          <input
            type="text"
            class="p-name-input"
            maxlength="10"
            data-slot-idx="${i}"
            value="${slot.customName || currentChar.name}"
            placeholder="${currentChar.name}"
            aria-label="${theme.label} 이름"
          />
        </div>
        <div class="char-picker">
          ${CHARACTERS.map((ch) => `
            <button
              type="button"
              class="char-chip ${ch.id === slot.charId ? 'active' : ''}"
              data-slot-idx="${i}"
              data-char-id="${ch.id}"
            >
              <span class="char-emoji">${ch.svg}</span>
              <span class="char-label">${ch.name}</span>
            </button>
          `).join('')}
        </div>
      `;
      el.playerSetupList.appendChild(card);
    }

    el.playerSetupList.querySelectorAll('.p-name-input').forEach((input) => {
      input.addEventListener('input', (e) => {
        const idx = Number(e.target.dataset.slotIdx);
        const charDefault = getCharacter(lobbyConfig.slots[idx].charId).name;
        const val = e.target.value.trim();
        lobbyConfig.slots[idx].customName = val === charDefault ? '' : val;
      });
    });

    el.playerSetupList.querySelectorAll('.char-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.slotIdx);
        const targetCharId = btn.dataset.charId;
        const prevCharId = lobbyConfig.slots[idx].charId;
        if (prevCharId === targetCharId) return;

        const otherIdx = lobbyConfig.slots.findIndex((s) => s.charId === targetCharId);
        if (otherIdx !== -1) {
          lobbyConfig.slots[otherIdx].charId = prevCharId;
        }
        lobbyConfig.slots[idx].charId = targetCharId;
        renderLobbyPlayerSetup();
      });
    });
  }

  function renderSingleProfilePicker(containerEl, selectedCharId, onPick) {
    containerEl.innerHTML = CHARACTERS.map((ch) => `
      <button
        type="button"
        class="char-chip ${ch.id === selectedCharId ? 'active' : ''}"
        data-char-id="${ch.id}"
      >
        <span class="char-emoji">${ch.svg}</span>
        <span class="char-label">${ch.name}</span>
      </button>
    `).join('');

    containerEl.querySelectorAll('.char-chip').forEach((btn) => {
      btn.addEventListener('click', () => onPick(btn.dataset.charId));
    });
  }

  function renderOnlineProfilePickers() {
    renderSingleProfilePicker(el.hostCharPicker, lobbyConfig.hostCharId, (charId) => {
      const prevDefault = getCharacter(lobbyConfig.hostCharId).name;
      lobbyConfig.hostCharId = charId;
      if (!lobbyConfig.hostCustomName || el.hostNameInput.value.trim() === prevDefault) {
        lobbyConfig.hostCustomName = '';
        el.hostNameInput.value = getCharacter(charId).name;
      }
      renderOnlineProfilePickers();
    });

    renderSingleProfilePicker(el.guestCharPicker, lobbyConfig.guestCharId, (charId) => {
      const prevDefault = getCharacter(lobbyConfig.guestCharId).name;
      lobbyConfig.guestCharId = charId;
      if (!lobbyConfig.guestCustomName || el.guestNameInput.value.trim() === prevDefault) {
        lobbyConfig.guestCustomName = '';
        el.guestNameInput.value = getCharacter(charId).name;
      }
      renderOnlineProfilePickers();
    });
  }

  function switchLobbyMode(mode) {
    lobbyConfig.mode = mode;
    el.modeLocalBtn.classList.toggle('active', mode === 'local');
    el.modeOnlineBtn.classList.toggle('active', mode === 'online');
    el.localSetupPanel.classList.toggle('hidden', mode !== 'local');
    el.onlineSetupPanel.classList.toggle('hidden', mode !== 'online');
    if (mode === 'online') {
      initSupabaseClient();
      refreshReconnectBanner();
    }
  }

  function switchOnlineSubtab(subtab) {
    lobbyConfig.onlineSubtab = subtab;
    el.subtabCreateBtn.classList.toggle('active', subtab === 'create');
    el.subtabJoinBtn.classList.toggle('active', subtab === 'join');
    el.onlineCreateBox.classList.toggle('hidden', subtab !== 'create');
    el.onlineJoinBox.classList.toggle('hidden', subtab !== 'join');
  }

  // ================= 2. 온라인 방 생성 / 참가 / 대기실 & 실시간 구독 =================
  function buildPlayingGameState(lobbyPlayers) {
    // 모든 플레이어 시작 자금 100만, 동일 스펙 초기화
    const players = lobbyPlayers.map((lp, i) => {
      const ch = getCharacter(lp.charId);
      const theme = PLAYER_THEMES[i];
      return {
        idx: i,
        clientId: lp.clientId,
        tag: theme.label,
        name: lp.name || ch.name,
        charId: ch.id,
        color: theme.color,
        soft: theme.soft,
        cash: 100,
        pos: 0,
        islandTurns: 0,
        shields: 0
      };
    });

    const compactTiles = BOARD_TEMPLATE.map((t) => ({
      id: t.id,
      owner: null,
      isLandmark: false,
      isFestival: false
    }));

    return {
      lobbyPlayers,
      players,
      tiles: compactTiles,
      currentIdx: 0,
      turnCount: 1,
      consecutiveDoubles: 0,
      activeTileLanding: 0,
      isExtraDoubleTurn: false,
      turnStage: 'READY_ROLL',
      pendingData: null,
      dice: { d1: 1, d2: 6, sum: 7, isDouble: false, rollSeq: 0 },
      fx: {
        seq: 1,
        actorClientId: '',
        move: null,
        teleportPos: null,
        shake: false,
        popups: [],
        ticker: '☕ 오리지널 클린 밸런스 내기 한판이 시작되었습니다!'
      },
      result: null
    };
  }

  // ================= marble_rooms 테이블 어댑터 =================
  // marble_rooms 컬럼: room_code, status, game_state(jsonb), updated_at
  // 방장/내기 종목/최대 인원/버전 같은 방 정보는 game_state._meta 안에 함께 저장한다.
  // 앱 내부에서는 { room_code, status, host_client_id, bet_title, max_players, version, game_state } 형태로 다룬다.
  function fromDbRow(dbRow) {
    if (!dbRow) return null;
    const rawGs = dbRow.game_state || {};
    const meta = rawGs._meta || {};
    const gameState = { ...rawGs };
    delete gameState._meta;
    return {
      room_code: dbRow.room_code,
      status: dbRow.status || 'waiting',
      updated_at: dbRow.updated_at,
      host_client_id: meta.hostClientId || '',
      bet_title: meta.betTitle || '☕ 아메리카노 쏘기',
      max_players: Number(meta.maxPlayers || 4),
      version: Number(meta.version || 0),
      game_state: gameState
    };
  }

  function toDbRow(appRow) {
    return {
      room_code: appRow.room_code,
      status: appRow.status,
      updated_at: new Date().toISOString(),
      game_state: {
        ...(appRow.game_state || {}),
        _meta: {
          hostClientId: appRow.host_client_id,
          betTitle: appRow.bet_title,
          maxPlayers: appRow.max_players,
          version: appRow.version
        }
      }
    };
  }

  async function dbFetchRoom(code) {
    const { data, error } = await supabaseClient
      .from(CFG.tableName)
      .select('*')
      .eq('room_code', code)
      .maybeSingle();
    if (error) throw error;
    return fromDbRow(data);
  }

  async function dbInsertRoom(appRow) {
    const { data, error } = await supabaseClient
      .from(CFG.tableName)
      .upsert(toDbRow(appRow), { onConflict: 'room_code' })
      .select()
      .single();
    if (error) throw error;
    return fromDbRow(data);
  }

  async function dbUpdateRoom(appRow) {
    const { data, error } = await supabaseClient
      .from(CFG.tableName)
      .update(toDbRow(appRow))
      .eq('room_code', appRow.room_code)
      .select()
      .single();
    if (error) throw error;
    return fromDbRow(data);
  }

  async function generateUniqueRoomCode() {
    for (let attempt = 0; attempt < 8; attempt++) {
      const code = String(Math.floor(1000 + Math.random() * 9000));
      const { data, error } = await supabaseClient
        .from(CFG.tableName)
        .select('room_code, updated_at')
        .eq('room_code', code)
        .maybeSingle();

      if (error) throw error;
      if (!data) return code;

      const ageMs = Date.now() - new Date(data.updated_at).getTime();
      if (ageMs > 12 * 60 * 60 * 1000) return code;
    }
    return String(Math.floor(1000 + Math.random() * 9000));
  }

  async function handleCreateOnlineRoom() {
    if (!supabaseClient && !initSupabaseClient()) {
      showToast('⚠️ 먼저 Supabase DB 키를 설정해 주세요! (로컬 대전은 바로 플레이 가능)');
      el.dbFallbackNotice.classList.remove('hidden');
      return;
    }

    el.createRoomBtn.disabled = true;
    el.createRoomBtn.textContent = '⏳ 방 생성 중...';

    try {
      const roomCode = await generateUniqueRoomCode();
      const hostChar = getCharacter(lobbyConfig.hostCharId);
      const hostName = el.hostNameInput.value.trim() || hostChar.name;

      const payload = {
        room_code: roomCode,
        status: 'waiting',
        host_client_id: myClientId,
        bet_title: lobbyConfig.onlineBet,
        max_players: lobbyConfig.onlineMaxPlayers,
        version: 1,
        game_state: {
          lobbyPlayers: [
            {
              clientId: myClientId,
              name: hostName,
              charId: hostChar.id,
              joinedAt: Date.now()
            }
          ]
        }
      };

      const data = await dbInsertRoom(payload);

      saveActiveOnlineSession(roomCode);
      await connectToOnlineRoom(roomCode, data);
      showToast(`✨ 방 [${roomCode}] 생성 완료! 친구들을 초대하세요.`);
    } catch (err) {
      console.error('Create room error:', err);
      showToast('❌ 방 생성 실패: 테이블(supabase_online_rooms.sql) 실행 여부를 확인해 주세요.');
    } finally {
      el.createRoomBtn.disabled = false;
      el.createRoomBtn.textContent = '✨ 4자리 방 코드 생성하기';
    }
  }

  async function handleJoinOnlineRoom(prefilledCode = null, isSilentReconnect = false) {
    if (!supabaseClient && !initSupabaseClient()) {
      if (!isSilentReconnect) {
        showToast('⚠️ 먼저 Supabase DB 키를 설정해 주세요! (로컬 대전은 바로 플레이 가능)');
        el.dbFallbackNotice.classList.remove('hidden');
      }
      return false;
    }

    const code = String(prefilledCode || el.joinRoomCodeInput.value || '').trim();
    if (!/^[0-9]{4}$/.test(code)) {
      if (!isSilentReconnect) showToast('🔑 숫자 4자리 방 코드를 정확히 입력해 주세요!');
      return false;
    }

    el.joinRoomBtn.disabled = true;
    el.joinRoomBtn.textContent = '⏳ 입장 확인 중...';

    try {
      const room = await dbFetchRoom(code);

      if (!room) {
        if (isSilentReconnect) clearActiveOnlineSession();
        else showToast(`❌ 방 [${code}]을(를) 찾을 수 없습니다.`);
        return false;
      }

      const gs = room.game_state || {};
      const lobbyPlayers = Array.isArray(gs.lobbyPlayers) ? [...gs.lobbyPlayers] : [];
      const inGamePlayers = Array.isArray(gs.players) ? gs.players : [];

      const alreadyInLobby = lobbyPlayers.some((p) => p.clientId === myClientId);
      const alreadyInGame = inGamePlayers.some((p) => p.clientId === myClientId);

      if (alreadyInLobby || alreadyInGame) {
        saveActiveOnlineSession(code);
        await connectToOnlineRoom(code, room);
        showToast(`🔄 방 [${code}]에 다시 복귀했습니다!`);
        return true;
      }

      if (isSilentReconnect) {
        clearActiveOnlineSession();
        return false;
      }

      if (room.status !== 'waiting') {
        showToast('⚠️ 이미 게임이 시작되었거나 종료된 방입니다.');
        return false;
      }
      if (lobbyPlayers.length >= room.max_players) {
        showToast(`⚠️ 방 인원이 가득 찼습니다 (${room.max_players}/${room.max_players}명).`);
        return false;
      }

      let chosenCharId = lobbyConfig.guestCharId;
      const usedChars = new Set(lobbyPlayers.map((p) => p.charId));
      let autoSwitched = false;
      if (usedChars.has(chosenCharId)) {
        const freeChar = CHARACTERS.find((c) => !usedChars.has(c.id)) || CHARACTERS[0];
        chosenCharId = freeChar.id;
        autoSwitched = true;
      }

      const guestChar = getCharacter(chosenCharId);
      const rawGuestName = el.guestNameInput.value.trim();
      const defaultSelectedCharName = getCharacter(lobbyConfig.guestCharId).name;
      const guestName = (!rawGuestName || (autoSwitched && rawGuestName === defaultSelectedCharName))
        ? guestChar.name
        : rawGuestName;

      lobbyPlayers.push({
        clientId: myClientId,
        name: guestName,
        charId: chosenCharId,
        joinedAt: Date.now()
      });

      const nextVersion = Number(room.version || 1) + 1;
      const isRoomFullNow = lobbyPlayers.length >= room.max_players;
      const nextStatus = isRoomFullNow ? 'playing' : 'waiting';
      const nextGameState = isRoomFullNow
        ? buildPlayingGameState(lobbyPlayers)
        : { ...gs, lobbyPlayers };

      const updatedRoom = await dbUpdateRoom({
        ...room,
        status: nextStatus,
        version: nextVersion,
        game_state: nextGameState
      });

      saveActiveOnlineSession(code);
      await connectToOnlineRoom(code, updatedRoom);
      broadcastRoomRow(updatedRoom);

      if (autoSwitched) {
        showToast(`💡 캐릭터가 겹쳐 [${guestChar.name}](으)로 입장했습니다!`);
      } else {
        showToast(`🎉 방 [${code}]에 입장했습니다!`);
      }
      return true;
    } catch (err) {
      console.error('Join room error:', err);
      if (!isSilentReconnect) showToast('❌ 방 입장 중 오류가 발생했습니다.');
      return false;
    } finally {
      el.joinRoomBtn.disabled = false;
      el.joinRoomBtn.textContent = '🚀 방 입장하기';
    }
  }

  async function connectToOnlineRoom(roomCode, initialRow) {
    disconnectOnlineChannel();

    onlineCtx = {
      roomCode,
      hostClientId: initialRow.host_client_id,
      version: 0,
      lastFxSeq: 0,
      lastRollSeq: 0,
      syncChain: Promise.resolve(),
      isBusyActing: false
    };

    roomChannel = supabaseClient
      .channel(`cb_room_${roomCode}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: CFG.tableName,
          filter: `room_code=eq.${roomCode}`
        },
        (payload) => {
          if (payload && payload.new && payload.new.room_code) {
            enqueueRoomRowUpdate(fromDbRow(payload.new), false);
          }
        }
      )
      .on('broadcast', { event: 'room_sync' }, ({ payload }) => {
        if (payload && payload.row) {
          enqueueRoomRowUpdate(payload.row, false);
        }
      })
      .subscribe();

    pollTimer = setInterval(() => {
      fetchLatestOnlineRoomRow();
    }, 2500);

    await applyOnlineRoomRow(initialRow, true);
  }

  function disconnectOnlineChannel() {
    if (pollTimer) {
      clearInterval(pollTimer);
      pollTimer = null;
    }
    if (roomChannel && supabaseClient) {
      try {
        supabaseClient.removeChannel(roomChannel);
      } catch (_) {}
    }
    roomChannel = null;
  }

  function broadcastRoomRow(row) {
    if (!roomChannel || !row) return;
    try {
      roomChannel.send({
        type: 'broadcast',
        event: 'room_sync',
        payload: { row }
      });
    } catch (_) {}
  }

  async function fetchLatestOnlineRoomRow() {
    if (!supabaseClient || !onlineCtx.roomCode || onlineCtx.isBusyActing) return;
    try {
      const data = await dbFetchRoom(onlineCtx.roomCode);
      if (data && Number(data.version) > onlineCtx.version) {
        enqueueRoomRowUpdate(data, false);
      }
    } catch (_) {}
  }

  function enqueueRoomRowUpdate(row, isInitialRestore = false) {
    onlineCtx.syncChain = onlineCtx.syncChain
      .then(() => applyOnlineRoomRow(row, isInitialRestore))
      .catch((err) => console.error('Sync apply error:', err));
  }

  function renderWaitingRoom(row) {
    const gs = row.game_state || {};
    const lobbyPlayers = gs.lobbyPlayers || [];
    const maxP = row.max_players || 4;
    const isHost = row.host_client_id === myClientId;

    el.waitingBetBadge.textContent = row.bet_title;
    el.waitingRoomCode.textContent = row.room_code;
    el.waitingCountStatus.textContent = `참가자 ${lobbyPlayers.length} / ${maxP}명 (인원이 다 차거나 방장이 시작하면 즉시 출발!)`;

    const cardsHtml = [];
    for (let i = 0; i < maxP; i++) {
      const p = lobbyPlayers[i];
      const theme = PLAYER_THEMES[i];
      if (p) {
        const ch = getCharacter(p.charId);
        const isMe = p.clientId === myClientId;
        const isSlotHost = p.clientId === row.host_client_id;
        cardsHtml.push(`
          <div class="waiting-slot-card ${isMe ? 'me-slot' : ''}">
            <div class="waiting-slot-avatar" style="background:${theme.soft}; border:2px solid ${theme.color}">
              ${ch.svg}
            </div>
            <div class="waiting-slot-info">
              <div class="waiting-slot-top">
                <span class="p-tag" style="background:${theme.color}">${theme.label}</span>
                ${isSlotHost ? '<span class="host-pill">👑 방장</span>' : ''}
                ${isMe ? '<span class="me-pill">나 (ME)</span>' : ''}
              </div>
              <div class="waiting-slot-name">${p.name}</div>
            </div>
          </div>
        `);
      } else {
        cardsHtml.push(`
          <div class="waiting-slot-card empty-slot">
            <div class="waiting-slot-avatar">☕</div>
            <div class="waiting-slot-info">
              <div class="waiting-slot-top">
                <span class="p-tag" style="background:#bfb1a0">${theme.label}</span>
              </div>
              <div class="waiting-slot-name">참가자 대기 중...</div>
            </div>
          </div>
        `);
      }
    }
    el.waitingSlotsGrid.innerHTML = cardsHtml.join('');

    const meEntry = lobbyPlayers.find((p) => p.clientId === myClientId);
    const takenByOthers = new Set(
      lobbyPlayers.filter((p) => p.clientId !== myClientId).map((p) => p.charId)
    );
    el.waitingCharSwitch.innerHTML = CHARACTERS.map((ch) => {
      const isMine = meEntry && meEntry.charId === ch.id;
      const disabled = takenByOthers.has(ch.id);
      return `
        <button
          type="button"
          class="char-chip ${isMine ? 'active' : ''}"
          data-char-id="${ch.id}"
          ${disabled ? 'disabled style="opacity:0.4;cursor:not-allowed"' : ''}
        >
          <span class="char-emoji">${ch.svg}</span>
          <span class="char-label">${ch.name}${disabled ? '(사용중)' : ''}</span>
        </button>
      `;
    }).join('');

    el.waitingCharSwitch.querySelectorAll('.char-chip:not(:disabled)').forEach((btn) => {
      btn.addEventListener('click', () => handleChangeMyWaitingCharacter(row, btn.dataset.charId));
    });

    if (isHost) {
      el.hostStartOnlineBtn.classList.remove('hidden');
      el.guestWaitingMsg.classList.add('hidden');
      const canStart = lobbyPlayers.length >= 2;
      el.hostStartOnlineBtn.disabled = !canStart;
      el.hostStartOnlineBtn.textContent = canStart
        ? `🎲 게임 시작하기 (${lobbyPlayers.length}인 출발!)`
        : '⏳ 최소 2명 이상 모여야 시작 가능';
    } else {
      el.hostStartOnlineBtn.classList.add('hidden');
      el.guestWaitingMsg.classList.remove('hidden');
    }
  }

  async function handleChangeMyWaitingCharacter(latestRow, newCharId) {
    if (!supabaseClient || !onlineCtx.roomCode) return;
    const gs = latestRow.game_state || {};
    const lobbyPlayers = Array.isArray(gs.lobbyPlayers) ? [...gs.lobbyPlayers] : [];
    const meIdx = lobbyPlayers.findIndex((p) => p.clientId === myClientId);
    if (meIdx === -1) return;
    if (lobbyPlayers.some((p, i) => i !== meIdx && p.charId === newCharId)) return;

    const prevDefaultName = getCharacter(lobbyPlayers[meIdx].charId).name;
    const newChar = getCharacter(newCharId);
    const updatedName = lobbyPlayers[meIdx].name === prevDefaultName ? newChar.name : lobbyPlayers[meIdx].name;

    lobbyPlayers[meIdx] = {
      ...lobbyPlayers[meIdx],
      charId: newCharId,
      name: updatedName
    };

    let data = null;
    try {
      data = await dbUpdateRoom({
        ...latestRow,
        version: Number(latestRow.version || 1) + 1,
        game_state: { ...gs, lobbyPlayers }
      });
    } catch (err) {
      console.error('Character change error:', err);
    }

    if (data) {
      enqueueRoomRowUpdate(data, false);
      broadcastRoomRow(data);
    }
  }

  async function handleHostStartGame() {
    if (!supabaseClient || !onlineCtx.roomCode) return;
    el.hostStartOnlineBtn.disabled = true;
    try {
      const room = await dbFetchRoom(onlineCtx.roomCode);

      if (!room) return;
      const lobbyPlayers = (room.game_state && room.game_state.lobbyPlayers) || [];
      if (lobbyPlayers.length < 2) {
        showToast('최소 2명 이상 참가해야 시작할 수 있습니다.');
        return;
      }

      const playingState = buildPlayingGameState(lobbyPlayers);
      const updated = await dbUpdateRoom({
        ...room,
        status: 'playing',
        version: Number(room.version || 1) + 1,
        game_state: playingState
      });

      enqueueRoomRowUpdate(updated, false);
      broadcastRoomRow(updated);
    } catch (err) {
      console.error('Host start error:', err);
      showToast('❌ 게임 시작 처리 중 오류가 발생했습니다.');
      el.hostStartOnlineBtn.disabled = false;
    }
  }

  async function handleLeaveWaitingRoom() {
    const code = onlineCtx.roomCode;
    if (supabaseClient && code) {
      try {
        const room = await dbFetchRoom(code);

        if (room && room.status === 'waiting') {
          const gs = room.game_state || {};
          const remaining = (gs.lobbyPlayers || []).filter((p) => p.clientId !== myClientId);
          const newHost = remaining.length > 0 ? remaining[0].clientId : room.host_client_id;
          const updated = await dbUpdateRoom({
            ...room,
            host_client_id: newHost,
            version: Number(room.version || 1) + 1,
            game_state: { ...gs, lobbyPlayers: remaining }
          });
          if (updated) broadcastRoomRow(updated);
        }
      } catch (_) {}
    }

    disconnectOnlineChannel();
    clearActiveOnlineSession();
    onlineCtx.roomCode = null;
    state = null;
    showScreen('lobby');
  }

  // ================= 3. 온라인 상태 수신 & 관전자 연출 동기화 =================
  function hydrateRuntimeStateFromRoom(row) {
    const gs = row.game_state || {};
    const players = (gs.players || []).map((p, idx) => {
      const ch = getCharacter(p.charId);
      const theme = PLAYER_THEMES[idx];
      return {
        ...p,
        idx,
        tag: theme.label,
        color: theme.color,
        soft: theme.soft,
        svg: ch.svg,
        shields: p.shields || 0,
        islandTurns: p.islandTurns || 0
      };
    });

    const compactTiles = gs.tiles || [];
    const tiles = BOARD_TEMPLATE.map((tmpl) => {
      const saved = compactTiles.find((ct) => ct.id === tmpl.id) || {};
      return {
        ...tmpl,
        owner: saved.owner !== undefined ? saved.owner : null,
        isLandmark: Boolean(saved.isLandmark),
        isFestival: Boolean(saved.isFestival)
      };
    });

    return {
      mode: 'online',
      roomCode: row.room_code,
      hostClientId: row.host_client_id,
      betTitle: row.bet_title,
      lobbyPlayers: gs.lobbyPlayers || [],
      players,
      tiles,
      currentIdx: gs.currentIdx || 0,
      turnCount: gs.turnCount || 1,
      consecutiveDoubles: gs.consecutiveDoubles || 0,
      activeTileLanding: gs.activeTileLanding || 0,
      isExtraDoubleTurn: Boolean(gs.isExtraDoubleTurn),
      phase: 'IDLE',
      turnStage: gs.turnStage || 'READY_ROLL',
      pendingData: gs.pendingData || null,
      dice: gs.dice || { d1: 1, d2: 6, sum: 7, isDouble: false, rollSeq: 0 },
      fx: gs.fx || { seq: 0, actorClientId: '', move: null, shake: false, popups: [], ticker: '' },
      result: gs.result || null
    };
  }

  function serializeRuntimeStateForDb() {
    return {
      lobbyPlayers: state.lobbyPlayers || [],
      players: state.players.map((p) => ({
        idx: p.idx,
        clientId: p.clientId,
        tag: p.tag,
        name: p.name,
        charId: p.charId,
        cash: p.cash,
        pos: p.pos,
        islandTurns: p.islandTurns,
        shields: p.shields
      })),
      tiles: state.tiles.map((t) => ({
        id: t.id,
        owner: t.owner,
        isLandmark: t.isLandmark,
        isFestival: t.isFestival
      })),
      currentIdx: state.currentIdx,
      turnCount: state.turnCount,
      consecutiveDoubles: state.consecutiveDoubles,
      activeTileLanding: state.activeTileLanding,
      isExtraDoubleTurn: state.isExtraDoubleTurn,
      turnStage: state.turnStage,
      pendingData: state.pendingData,
      dice: state.dice,
      fx: state.fx,
      result: state.result
    };
  }

  async function pushOnlineGameState(fxPatch = {}, statusOverride = null) {
    if (!isOnlineMode() || !supabaseClient || !onlineCtx.roomCode) return;

    onlineCtx.version += 1;
    onlineCtx.lastFxSeq += 1;

    state.fx = {
      seq: onlineCtx.lastFxSeq,
      actorClientId: myClientId,
      move: fxPatch.move || null,
      shake: Boolean(fxPatch.shake),
      popups: fxPatch.popups || [],
      ticker: fxPatch.ticker || el.eventTicker.textContent || ''
    };

    const nextStatus = statusOverride || (state.turnStage === 'GAME_OVER' ? 'finished' : 'playing');
    const serialized = serializeRuntimeStateForDb();

    let data = null;
    try {
      data = await dbUpdateRoom({
        ...buildCurrentRoomMetaRow(),
        status: nextStatus,
        version: onlineCtx.version,
        game_state: serialized
      });
    } catch (error) {
      console.error('pushOnlineGameState error:', error);
      return;
    }
    if (data) {
      onlineCtx.version = Math.max(onlineCtx.version, Number(data.version));
      broadcastRoomRow(data);
    }
  }

  // 현재 방의 메타 정보(방장 / 내기 종목 / 최대 인원)로 앱 형식 행 뼈대를 만든다.
  function buildCurrentRoomMetaRow() {
    const meta = onlineCtx.roomMeta || {};
    return {
      room_code: onlineCtx.roomCode,
      host_client_id: meta.hostClientId || (state && state.hostClientId) || '',
      bet_title: meta.betTitle || (state && state.betTitle) || '☕ 아메리카노 쏘기',
      max_players: meta.maxPlayers || (state && state.players ? state.players.length : 4)
    };
  }

  async function applyOnlineRoomRow(row, isInitialRestore = false) {
    if (!row) return;
    const incomingVer = Number(row.version || 0);
    if (!isInitialRestore && incomingVer <= onlineCtx.version) return;

    onlineCtx.version = incomingVer;
    onlineCtx.hostClientId = row.host_client_id;
    onlineCtx.roomMeta = {
      hostClientId: row.host_client_id,
      betTitle: row.bet_title,
      maxPlayers: row.max_players
    };

    if (row.status === 'waiting') {
      stopConfetti();
      stopGaugeLoop();
      el.receiptModal.classList.add('hidden');
      el.actionModal.classList.add('hidden');
      el.chanceModal.classList.add('hidden');
      showScreen('waiting');
      renderWaitingRoom(row);
      return;
    }

    const wasInGameScreen = el.gameScreen.classList.contains('active') && state && state.mode === 'online';
    const prevPositions = state ? state.players.map((p) => p.pos) : null;
    const nextState = hydrateRuntimeStateFromRoom(row);
    const isGameRestarted = Boolean(state && state.turnStage === 'GAME_OVER' && nextState.turnStage !== 'GAME_OVER');

    const incomingFx = nextState.fx || {};
    const incomingDice = nextState.dice || {};
    const isRemoteActor = incomingFx.actorClientId && incomingFx.actorClientId !== myClientId;

    if (!wasInGameScreen || isGameRestarted) {
      stopConfetti();
      stopGaugeLoop();
      el.receiptModal.classList.add('hidden');
      el.actionModal.classList.add('hidden');
      el.chanceModal.classList.add('hidden');

      state = nextState;
      onlineCtx.lastFxSeq = incomingFx.seq || 0;
      onlineCtx.lastRollSeq = incomingDice.rollSeq || 0;

      showScreen('game');
      setupGameTopHeader();
      renderBoardTiles();
      renderPlayerHuds();
      renderTokens(true);
      updateBoardTilesUI();
      renderDieFace(el.die1, state.dice.d1 || 1);
      renderDieFace(el.die2, state.dice.d2 || 6);

      await new Promise((r) => requestAnimationFrame(r));
      positionAllTokens();
      syncOnlineTurnView(true);
      return;
    }

    // 관전자 화면 실시간 주사위/이동 애니메이션 재생
    if (isRemoteActor && !isInitialRestore) {
      if ((incomingDice.rollSeq || 0) > onlineCtx.lastRollSeq) {
        onlineCtx.lastRollSeq = incomingDice.rollSeq;
        el.die1.classList.add('rolling');
        el.die2.classList.add('rolling');
        el.diceSumBubble.classList.add('hidden');
        for (let i = 0; i < 5; i++) {
          renderDieFace(el.die1, Math.floor(Math.random() * 6) + 1);
          renderDieFace(el.die2, Math.floor(Math.random() * 6) + 1);
          await sleep(55);
        }
        el.die1.classList.remove('rolling');
        el.die2.classList.remove('rolling');
        renderDieFace(el.die1, incomingDice.d1);
        renderDieFace(el.die2, incomingDice.d2);
        el.diceSumBubble.textContent = String(incomingDice.sum);
        el.diceSumBubble.classList.remove('hidden');
        el.doubleBadge.classList.toggle('hidden', !incomingDice.isDouble);
      }

      if (incomingFx.move && incomingFx.move.steps > 0 && prevPositions) {
        const mPlayer = state.players[incomingFx.move.playerIdx];
        if (mPlayer) {
          mPlayer.pos = incomingFx.move.fromPos;
          const tokenEl = document.getElementById(`token-p${mPlayer.idx}`);
          for (let s = 1; s <= incomingFx.move.steps; s++) {
            mPlayer.pos = (mPlayer.pos + 1) % 16;
            state.activeTileLanding = mPlayer.pos;
            if (tokenEl) {
              tokenEl.classList.remove('hopping');
              void tokenEl.offsetWidth;
              tokenEl.classList.add('hopping');
            }
            positionAllTokens();
            updateBoardTilesUI();
            if (mPlayer.pos === 0) {
              spawnFloatingText(getTileEl(0), '🏁 월급 +30만!', 'plus');
            }
            await sleep(170);
          }
        }
      }
    }

    state = nextState;
    onlineCtx.lastRollSeq = Math.max(onlineCtx.lastRollSeq, incomingDice.rollSeq || 0);
    renderDieFace(el.die1, state.dice.d1 || 1);
    renderDieFace(el.die2, state.dice.d2 || 6);
    renderPlayerHuds();
    renderTokens(false);
    updateBoardTilesUI();

    if (isRemoteActor && (incomingFx.seq || 0) > onlineCtx.lastFxSeq) {
      onlineCtx.lastFxSeq = incomingFx.seq;
      if (incomingFx.shake) triggerScreenShake();
      (incomingFx.popups || []).forEach((pop) => playSerializedPopup(pop));
      if (incomingFx.ticker) setTicker(incomingFx.ticker);
    } else {
      onlineCtx.lastFxSeq = Math.max(onlineCtx.lastFxSeq, incomingFx.seq || 0);
      if (incomingFx.ticker) setTicker(incomingFx.ticker);
    }

    syncOnlineTurnView(isInitialRestore);
  }

  function syncOnlineTurnView(isRestore = false) {
    if (!state || state.mode !== 'online') return;

    const currentP = state.players[state.currentIdx];
    if (!currentP) return;

    if (state.turnStage === 'GAME_OVER' || state.result) {
      state.phase = 'GAME_OVER';
      stopGaugeLoop();
      showReceiptScreen(state.result);
      return;
    }

    el.receiptModal.classList.add('hidden');
    stopConfetti();

    el.turnAvatar.innerHTML = currentP.svg;
    el.turnTitle.textContent = state.isExtraDoubleTurn
      ? `🔥 ${currentP.tag} ${currentP.name} 한 번 더! (${state.consecutiveDoubles}연속 더블)`
      : `${currentP.tag} ${currentP.name}의 차례`;
    el.doubleBadge.classList.toggle('hidden', !state.isExtraDoubleTurn);

    if (!isMyTurn()) {
      stopGaugeLoop();
      state.phase = 'WATCHING';
      el.actionModal.classList.add('hidden');
      el.chanceModal.classList.add('hidden');
      el.boardSelectPrompt.classList.add('hidden');
      el.diceControlBox.classList.remove('hidden');
      el.gaugeTrack.classList.add('gauge-locked');
      el.rollActionBtn.disabled = true;
      el.rollActionBtn.textContent = `⏳ ${getCharacter(currentP.charId).name}님이 진행 중입니다...`;

      const stageDescriptions = {
        READY_ROLL: `${currentP.name}님이 거리 조준 게이지를 맞추는 중입니다...`,
        SELECT_FESTIVAL: `🎉 ${currentP.name}님이 진안 축제 개최 땅을 고르는 중입니다...`,
        SELECT_CITY_SWAP: `🔄 ${currentP.name}님이 도시 체인지 맞교환 땅을 고르는 중입니다...`,
        SELECT_FORCED_SALE: `🏦 ${currentP.name}님이 매각할 땅을 고르는 중입니다...`,
        DECIDE_BUY: `🏠 ${currentP.name}님이 토지 구매 여부를 선택 중입니다...`,
        DECIDE_TAKEOVER: `⚔️ ${currentP.name}님이 일반 땅 인수 여부를 선택 중입니다...`,
        CHANCE_REVEAL: `🗝️ ${currentP.name}님이 복불복 찬스카드를 확인 중입니다...`,
        SELECT_SHUTTLE: `🚚 ${currentP.name}님이 커피부릉 셔틀로 이동할 칸을 고르는 중입니다...`,
        DECIDE_ISLAND: `⛄ ${currentP.name}님이 폭설 고립 탈출 방법(보석금 / 더블)을 고르는 중입니다...`
      };
      el.turnSubtext.textContent = stageDescriptions[state.turnStage] || `${currentP.name}님이 턴을 진행 중입니다...`;
      return;
    }

    if (onlineCtx.isBusyActing && !isRestore) return;

    el.gaugeTrack.classList.remove('gauge-locked');

    if (state.turnStage === 'READY_ROLL') {
      prepareTurn(state.isExtraDoubleTurn);
    } else if (isRestore) {
      resumeOnlinePendingAction(currentP);
    }
  }

  async function resumeOnlinePendingAction(player) {
    if (!state || !isMyTurn()) return;
    onlineCtx.isBusyActing = true;
    try {
      const pd = state.pendingData || {};
      const wasDouble = Boolean(pd.isDouble);

      if (state.turnStage === 'SELECT_FESTIVAL') {
        await executeFestivalChoice(player);
        await finishTurnAfterArrival(player, wasDouble, false);
        return;
      }
      if (state.turnStage === 'SELECT_SHUTTLE') {
        await executeShuttleMove(player, wasDouble);
        if (!state || state.phase === 'GAME_OVER') return;
        await finishTurnAfterArrival(player, wasDouble, player.pos === 4);
        return;
      }
      if (state.turnStage === 'SELECT_FORCED_SALE') {
        await executeForcedSaleChoice(player);
        await finishTurnAfterArrival(player, wasDouble, false);
        return;
      }
      if (state.turnStage === 'SELECT_CITY_SWAP') {
        await executeCityChangeChoice(player);
        if (state.phase === 'GAME_OVER') return;
        await finishTurnAfterArrival(player, wasDouble, false);
        return;
      }
      if (state.turnStage === 'DECIDE_BUY' && pd.tileId !== undefined) {
        await promptBuyLand(player, state.tiles[pd.tileId]);
        if (state.phase === 'GAME_OVER') return;
        await finishTurnAfterArrival(player, wasDouble, false);
        return;
      }
      if (state.turnStage === 'DECIDE_TAKEOVER' && pd.tileId !== undefined) {
        await promptTakeoverLand(player, state.tiles[pd.tileId]);
        if (state.phase === 'GAME_OVER') return;
        await finishTurnAfterArrival(player, wasDouble, false);
        return;
      }

      state.turnStage = 'READY_ROLL';
      prepareTurn(false);
    } finally {
      onlineCtx.isBusyActing = false;
    }
  }

  // ================= 4. 로컬 & 온라인 공용 보드 렌더링 =================
  function setupGameTopHeader() {
    el.activeBetBadge.textContent = state.betTitle;
    if (state.mode === 'online') {
      const myIdx = getMyPlayerIdx();
      const myTag = myIdx >= 0 ? state.players[myIdx].tag : '관전';
      el.onlineRoomBadge.textContent = `🌐 방 ${state.roomCode} · 나: ${myTag}`;
      el.onlineRoomBadge.classList.remove('hidden');
      el.backToLobbyBtn.textContent = '🚪 나가기';
    } else {
      el.onlineRoomBadge.classList.add('hidden');
      el.backToLobbyBtn.textContent = '🏠 로비';
    }
  }

  function startLocalGame() {
    disconnectOnlineChannel();
    stopConfetti();
    stopGaugeLoop();
    el.receiptModal.classList.add('hidden');
    el.actionModal.classList.add('hidden');
    el.chanceModal.classList.add('hidden');
    el.confirmModal.classList.add('hidden');

    const players = [];
    for (let i = 0; i < lobbyConfig.playerCount; i++) {
      const slot = lobbyConfig.slots[i];
      const ch = getCharacter(slot.charId);
      const theme = PLAYER_THEMES[i];
      players.push({
        idx: i,
        clientId: `local_${i}`,
        tag: theme.label,
        name: slot.customName || ch.name,
        charId: ch.id,
        svg: ch.svg,
        color: theme.color,
        soft: theme.soft,
        cash: 100,
        pos: 0,
        islandTurns: 0,
        shields: 0
      });
    }

    const tiles = BOARD_TEMPLATE.map((t) => ({
      ...t,
      owner: null,
      isLandmark: false,
      isFestival: false
    }));

    state = {
      mode: 'local',
      betTitle: lobbyConfig.selectedBet,
      players,
      tiles,
      currentIdx: 0,
      turnCount: 1,
      phase: 'IDLE',
      turnStage: 'READY_ROLL',
      pendingData: null,
      activeTileLanding: 0,
      consecutiveDoubles: 0,
      isExtraDoubleTurn: false,
      dice: { d1: 1, d2: 6, sum: 7, isDouble: false, rollSeq: 0 },
      fx: {},
      result: null
    };

    showScreen('game');
    setupGameTopHeader();
    renderBoardTiles();
    renderPlayerHuds();
    renderTokens(true);
    updateBoardTilesUI();

    requestAnimationFrame(() => {
      positionAllTokens();
      prepareTurn(false);
    });
  }

  function renderBoardTiles() {
    el.boardGrid.querySelectorAll('.board-tile').forEach((node) => node.remove());

    state.tiles.forEach((tile) => {
      const div = document.createElement('div');
      const extraClasses = [];
      if (tile.corner) extraClasses.push('corner-tile');
      if (tile.type === 'chance') extraClasses.push('chance-tile');
      if (tile.type === 'shuttle') extraClasses.push('special-tile');
      if (tile.isTourist) extraClasses.push('tourist-tile');
      if (tile.line) extraClasses.push(`line-${tile.line}`);

      div.className = `board-tile ${extraClasses.join(' ')}`;
      div.dataset.tileId = String(tile.id);
      div.style.gridRow = String(tile.row);
      div.style.gridColumn = String(tile.col);

      if (tile.type === 'land') {
        const lineBadgeHtml = tile.isTourist
          ? '<span class="tile-line-pill tourist">🏝️관광지</span>'
          : `<span class="tile-line-pill l${tile.line}">${tile.line}라인</span>`;

        div.innerHTML = `
          <div class="tile-owner-bar">
            <span class="tile-owner-name">${tile.isTourist ? '명소(인수불가)' : '빈 땅'}</span>
            <span class="tile-building"></span>
          </div>
          ${lineBadgeHtml}
          <span class="tile-Festival-tag hidden">🎉FESTIVAL</span>
          <div class="tile-icon-wrap">
            <span class="tile-emoji">${tile.emoji}</span>
          </div>
          <div class="tile-name">${tile.name}</div>
          <div class="tile-price">땅 ${tile.price}만</div>
        `;
      } else {
        div.innerHTML = `
          <span class="tile-num">${tile.id}</span>
          <div class="tile-icon-wrap">
            <span class="tile-emoji">${tile.emoji}</span>
          </div>
          <div class="tile-name">${tile.name}</div>
          <div class="tile-price">${tile.sub || ''}</div>
        `;
      }

      div.addEventListener('click', () => {
        if (state && state.phase === 'SELECT_TILE' && isMyTurn() && boardSelectionResolver) {
          if (div.classList.contains('tile-selectable')) {
            boardSelectionResolver(tile.id);
          }
        }
      });

      el.boardGrid.appendChild(div);
    });
  }

  function updateBoardTilesUI() {
    if (!state) return;
    state.tiles.forEach((tile) => {
      const div = getTileEl(tile.id);
      if (!div) return;
      div.classList.toggle('active-landing', state.activeTileLanding === tile.id);

      if (tile.type === 'land') {
        const ownerBarName = div.querySelector('.tile-owner-name');
        const buildingSpan = div.querySelector('.tile-building');
        const priceSpan = div.querySelector('.tile-price');
        const festTag = div.querySelector('.tile-Festival-tag');

        if (tile.owner !== null && state.players[tile.owner]) {
          const owner = state.players[tile.owner];
          div.classList.add('owned-tile');
          div.style.setProperty('--owner-color', owner.color);
          div.style.setProperty('--owner-soft', owner.soft);
          ownerBarName.textContent = tile.isTourist ? `${owner.tag} 🔒` : `${owner.tag}`;
          buildingSpan.textContent = tile.isLandmark ? '👑' : (tile.isTourist ? '🏝️' : '🏠');
          priceSpan.textContent = `통행 ${calculateToll(tile)}만`;
        } else {
          div.classList.remove('owned-tile');
          div.style.removeProperty('--owner-color');
          div.style.removeProperty('--owner-soft');
          ownerBarName.textContent = tile.isTourist ? '명소(인수불가)' : '빈 땅';
          buildingSpan.textContent = '';
          priceSpan.textContent = `땅 ${tile.price}만`;
        }

        festTag.classList.toggle('hidden', !tile.isFestival);
      }
    });
  }

  // 플레이어 현황판 + 실시간 독점 진행도(관광지 2/3, 트리플 2/3, 라인 1/2) 표시
  function renderPlayerHuds() {
    if (!state) return;
    el.turnCounterBadge.textContent = `${state.turnCount}턴`;
    const myIdx = getMyPlayerIdx();

    el.playerHudList.innerHTML = state.players.map((p, idx) => {
      const landCount = state.tiles.filter((t) => t.type === 'land' && t.owner === idx).length;
      const landmarkCount = state.tiles.filter((t) => t.type === 'land' && t.owner === idx && t.isLandmark).length;
      const isActive = idx === state.currentIdx;
      const isMe = state.mode === 'online' && idx === myIdx;
      const mStats = getPlayerMonopolyStats(idx);

      const statusBadges = [];
      if (isMe) statusBadges.push('<span class="me-pill">나</span>');
      if (p.shields > 0) statusBadges.push(`<span class="status-pill shield">🛡️ 무료통행권 x${p.shields}</span>`);
      if (p.islandTurns > 0) statusBadges.push('<span class="status-pill island">⛄ 고립중</span>');

      // 독점 진행도 배지 3종
      const touristImminent = mStats.touristCount === mStats.touristTotal - 1;
      const tripleImminent = mStats.occupiedLines === mStats.tripleTarget - 1;
      const lineImminent = mStats.bestLineInfo.owned === mStats.bestLineInfo.total - 1;

      const monoHtml = `
        <div class="monopoly-tracker">
          <span class="mono-chip ${touristImminent ? 'imminent' : ''}">
            🏝️관광지 ${mStats.touristCount}/${mStats.touristTotal}${touristImminent ? '⚠️' : ''}
          </span>
          <span class="mono-chip ${tripleImminent ? 'imminent' : ''}">
            🌈트리플 ${Math.min(3, mStats.occupiedLines)}/3${tripleImminent ? '⚠️' : ''}
          </span>
          <span class="mono-chip ${lineImminent ? 'imminent' : ''}">
            🏁${mStats.bestLineInfo.short} ${mStats.bestLineInfo.owned}/${mStats.bestLineInfo.total}${lineImminent ? '⚠️' : ''}
          </span>
          ${mStats.occupiedLineIds.length > 0
            ? `<span class="mono-chip">📍점령 ${mStats.occupiedLineIds.join('·')}라인</span>`
            : ''}
        </div>
      `;

      return `
        <div
          class="player-hud-card ${isActive ? 'active-turn' : ''}"
          data-player-idx="${idx}"
          style="--p-color:${p.color}; --p-soft:${p.soft}"
        >
          <div class="hud-avatar-box">
            ${p.svg}
            <span class="hud-turn-dot">${p.tag}</span>
          </div>
          <div class="hud-main">
            <div class="hud-name-row">
              <span class="hud-name">${p.name}</span>
              <span class="hud-land-count">🏠 ${landCount}${landmarkCount > 0 ? ` · 👑${landmarkCount}` : ''}</span>
            </div>
            <div class="hud-cash ${p.cash <= 25 ? 'low-cash' : ''}">${formatMoney(p.cash)}</div>
            ${monoHtml}
            ${statusBadges.length ? `<div class="hud-badges">${statusBadges.join('')}</div>` : ''}
          </div>
        </div>
      `;
    }).join('');
  }

  function renderTokens(recreate = false) {
    if (!state) return;
    if (recreate) {
      el.tokensLayer.innerHTML = '';
      state.players.forEach((p) => {
        const token = document.createElement('div');
        token.className = 'board-token';
        token.id = `token-p${p.idx}`;
        token.style.setProperty('--token-color', p.color);
        token.innerHTML = `${p.svg}<span class="token-tag">${p.tag}</span>`;
        el.tokensLayer.appendChild(token);
      });
    }
    state.players.forEach((p) => {
      const token = document.getElementById(`token-p${p.idx}`);
      if (token) token.classList.toggle('active-token', p.idx === state.currentIdx);
    });
    positionAllTokens();
  }

  function positionAllTokens() {
    if (!state) return;
    const wrapperRect = el.tokensLayer.getBoundingClientRect();
    if (wrapperRect.width === 0) return;

    const groups = {};
    state.players.forEach((p) => {
      if (!groups[p.pos]) groups[p.pos] = [];
      groups[p.pos].push(p);
    });

    const multiOffsets = {
      1: [[0, 0]],
      2: [[-10, 4], [10, 4]],
      3: [[-11, -5], [11, -5], [0, 10]],
      4: [[-11, -7], [11, -7], [-11, 10], [11, 10]]
    };

    Object.entries(groups).forEach(([tileIdStr, pList]) => {
      const tileEl = getTileEl(Number(tileIdStr));
      if (!tileEl) return;
      const tRect = tileEl.getBoundingClientRect();
      const centerX = tRect.left - wrapperRect.left + tRect.width / 2;
      const centerY = tRect.top - wrapperRect.top + tRect.height / 2;
      const offsets = multiOffsets[pList.length] || multiOffsets[4];

      pList.forEach((p, idxInTile) => {
        const tokenEl = document.getElementById(`token-p${p.idx}`);
        if (!tokenEl) return;
        const [ox, oy] = offsets[idxInTile];
        tokenEl.style.left = `${centerX + ox}px`;
        tokenEl.style.top = `${centerY + oy}px`;
      });
    });
  }

  // ================= 5. 3구간 거리 조준 게이지 & 3연속 더블 처리 =================
  function startGaugeLoop() {
    stopGaugeLoop();
    lastFrameTime = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
      lastFrameTime = now;
      gaugeValue += gaugeDir * 142 * dt;
      if (gaugeValue >= 97) {
        gaugeValue = 97;
        gaugeDir = -1;
      } else if (gaugeValue <= 3) {
        gaugeValue = 3;
        gaugeDir = 1;
      }
      el.gaugeFill.style.width = `${gaugeValue}%`;
      el.gaugeCursor.style.left = `${gaugeValue}%`;
      gaugeRAF = requestAnimationFrame(tick);
    };
    gaugeRAF = requestAnimationFrame(tick);
  }

  function stopGaugeLoop() {
    if (gaugeRAF) {
      cancelAnimationFrame(gaugeRAF);
      gaugeRAF = null;
    }
  }

  async function prepareTurn(isExtraDoubleTurn = false) {
    if (!state || state.phase === 'GAME_OVER') return;
    const player = state.players[state.currentIdx];
    state.isExtraDoubleTurn = isExtraDoubleTurn;
    state.activeTileLanding = player.pos;

    updateBoardTilesUI();
    renderPlayerHuds();
    renderTokens(false);

    el.turnAvatar.innerHTML = player.svg;
    el.turnTitle.textContent = isExtraDoubleTurn
      ? `🔥 ${player.tag} ${player.name} 한 번 더! (${state.consecutiveDoubles}연속 더블)`
      : `${player.tag} ${player.name}의 차례`;
    el.doubleBadge.classList.toggle('hidden', !isExtraDoubleTurn);
    el.diceSumBubble.classList.add('hidden');

    if (isOnlineMode() && !isMyTurn()) {
      syncOnlineTurnView(false);
      return;
    }

    // 폭설 고립 상태로 턴 시작: [보석금 20만 내고 바로 출발] 또는 [더블 노리기(실패 시 1턴 휴식)] 선택
    if (player.islandTurns > 0) {
      onlineCtx.isBusyActing = true;
      try {
        state.turnStage = 'DECIDE_ISLAND';
        if (isOnlineMode()) {
          await pushOnlineGameState({
            ticker: `⛄ ${player.name}님이 폭설 고립 탈출 방법을 고르는 중입니다...`
          });
        }

        const canPayBail = player.cash >= ISLAND_BAIL;
        const payBail = await showDecisionModal({
          badge: '폭설 고립 탈출',
          emoji: '⛄',
          title: '어떻게 탈출할까요?',
          desc: canPayBail
            ? `보석금 ${ISLAND_BAIL}만 원을 내고 바로 주사위를 굴리거나, 더블을 노려 무료 탈출을 시도하세요. (더블 실패 시 이번 턴은 휴식)`
            : `보석금(${ISLAND_BAIL}만 원)이 부족합니다. 더블을 노려 탈출을 시도하세요. (실패 시 이번 턴은 휴식)`,
          rows: [
            ['보석금', `${ISLAND_BAIL}만 원`],
            ['내 보유 현금', `${player.cash}만 원`]
          ],
          primaryText: canPayBail ? `💸 보석금 내고 출발` : '보석금 부족',
          primaryDisabled: !canPayBail,
          secondaryText: '🎲 더블 노리기'
        });

        if (!state || state.phase === 'GAME_OVER') return;

        if (payBail && canPayBail) {
          player.cash -= ISLAND_BAIL;
          player.islandTurns = 0;
          renderPlayerHuds();
          const bailMsg = `💸 ${player.name}님이 보석금 ${ISLAND_BAIL}만 원을 내고 폭설 고립에서 탈출했습니다!`;
          const popups = [
            { targetType: 'tile', targetId: 4, text: '💸 보석금 탈출!', variant: 'special' },
            { targetType: 'player', targetId: player.idx, text: `-${ISLAND_BAIL}만`, variant: 'minus' }
          ];
          spawnFloatingText(getTileEl(4), '💸 보석금 탈출!', 'special');
          spawnFloatingText(getPlayerCardEl(player.idx), `-${ISLAND_BAIL}만`, 'minus');
          setTicker(bailMsg);
          if (isOnlineMode()) {
            await pushOnlineGameState({ popups, ticker: bailMsg });
          }
        }
      } finally {
        onlineCtx.isBusyActing = false;
      }
    }

    el.gaugeTrack.classList.remove('gauge-locked');
    el.diceControlBox.classList.remove('hidden');
    el.boardSelectPrompt.classList.add('hidden');
    el.rollActionBtn.disabled = false;

    if (player.islandTurns > 0) {
      el.turnSubtext.textContent = '⛄ 폭설 고립 중! 더블이 나오면 즉시 탈출합니다!';
      el.rollActionBtn.textContent = '⛄ 탈출 주사위 STOP!';
      setTicker(`⛄ ${player.name}님 고립 중! 더블을 노려보세요!`);
    } else {
      el.turnSubtext.textContent = '원하는 거리 구간(근 2~5 / 중 6~8 / 원 9~12)에서 STOP!';
      el.rollActionBtn.textContent = '🎯 거리 조준 STOP!';
      if (!isExtraDoubleTurn) {
        setTicker(`🎲 ${player.tag} ${player.name}님, 파워 게이지 구간에 맞춰 멈춰주세요!`);
      }
    }

    state.turnStage = 'READY_ROLL';
    state.phase = 'READY_ROLL';
    startGaugeLoop();
  }

  async function handleStopAndRoll() {
    if (!state || state.phase !== 'READY_ROLL' || !isMyTurn()) return;
    state.phase = 'ROLLING';
    onlineCtx.isBusyActing = true;
    stopGaugeLoop();
    el.rollActionBtn.disabled = true;

    try {
      const player = state.players[state.currentIdx];

      // 3구간 거리 조준 판정 (0~33.3%: 근거리 / 33.3~66.7%: 중거리 / 66.7~100%: 원거리)
      let aimZone = 'mid';
      let aimLabel = '🎯 중거리(6~8) 조준!';
      if (gaugeValue < 33.34) {
        aimZone = 'short';
        aimLabel = '🎯 근거리(2~5) 조준!';
        spawnFloatingText(el.gaugeTrack, aimLabel, 'plus');
      } else if (gaugeValue < 66.67) {
        aimZone = 'mid';
        spawnFloatingText(el.gaugeTrack, aimLabel, 'special');
      } else {
        aimZone = 'long';
        aimLabel = '🎯 원거리(9~12) 조준!';
        spawnFloatingText(el.gaugeTrack, aimLabel, 'special');
      }

      const [d1, d2] = rollWeightedDicePair(aimZone);
      const sum = d1 + d2;
      const isDouble = d1 === d2;

      state.dice = {
        d1,
        d2,
        sum,
        isDouble,
        rollSeq: (state.dice.rollSeq || 0) + 1
      };
      onlineCtx.lastRollSeq = state.dice.rollSeq;

      el.die1.classList.add('rolling');
      el.die2.classList.add('rolling');
      el.doubleBadge.classList.add('hidden');
      el.diceSumBubble.classList.add('hidden');

      for (let i = 0; i < 7; i++) {
        renderDieFace(el.die1, Math.floor(Math.random() * 6) + 1);
        renderDieFace(el.die2, Math.floor(Math.random() * 6) + 1);
        await sleep(58);
      }

      el.die1.classList.remove('rolling');
      el.die2.classList.remove('rolling');
      renderDieFace(el.die1, d1);
      renderDieFace(el.die2, d2);

      el.diceSumBubble.textContent = String(sum);
      el.diceSumBubble.classList.remove('hidden');

      if (isDouble) {
        el.doubleBadge.classList.remove('hidden');
        spawnFloatingText(el.die1, '✨ 더블!', 'special');
      }

      await sleep(280);

      // [폭설 고립 상태 처리]
      if (player.islandTurns > 0) {
        if (isDouble) {
          player.islandTurns = 0;
          renderPlayerHuds();
          const msg = `🔥 더블(${d1},${d2})! ${player.name}님이 폭설 고립에서 즉시 탈출합니다!`;
          setTicker(msg);
          spawnFloatingText(getTileEl(player.pos), '⛄ 탈출 성공!', 'plus');

          const fromPos = player.pos;
          await sleep(320);
          await movePlayerSteps(player, sum);
          if (!state || state.phase === 'GAME_OVER') return;

          if (isOnlineMode()) {
            await pushOnlineGameState({
              move: { playerIdx: player.idx, fromPos, steps: sum },
              popups: [{ targetType: 'tile', targetId: fromPos, text: '⛄ 탈출 성공!', variant: 'plus' }],
              ticker: msg
            });
          }

          await handleTileArrival(player, player.pos, false);
          if (!state || state.phase === 'GAME_OVER') return;
          await finishTurnAfterArrival(player, false, false);
          return;
        } else {
          player.islandTurns = 0;
          renderPlayerHuds();
          const msg = `⛄ (${d1},${d2}) 더블 실패! ${player.name}님은 따뜻한 커피 마시며 이번 턴을 쉽니다.`;
          setTicker(msg);
          spawnFloatingText(getTileEl(player.pos), '⛄ 1턴 휴식', 'special');

          if (isOnlineMode()) {
            await pushOnlineGameState({
              popups: [{ targetType: 'tile', targetId: player.pos, text: '⛄ 1턴 휴식', variant: 'special' }],
              ticker: msg
            });
          }

          await sleep(820);
          await finishTurnAfterArrival(player, false, true);
          return;
        }
      }

      // [3연속 더블 과속 규칙]: 연속 더블 3회 달성 시 이동하지 않고 즉시 폭설 고립(4번)으로 강제 이동!
      if (isDouble && state.consecutiveDoubles >= 2) {
        state.consecutiveDoubles = 0;
        player.pos = 4;
        player.islandTurns = 1;
        state.activeTileLanding = 4;
        triggerScreenShake();
        positionAllTokens();
        updateBoardTilesUI();
        renderPlayerHuds();

        const tripleDoubleMsg = `🚨 3연속 더블! ${player.name}님이 과속으로 폭설 고립(무인도)으로 직행합니다!`;
        setTicker(tripleDoubleMsg);
        spawnFloatingText(getTileEl(4), '🚨 3연속 더블 고립!', 'minus');

        if (isOnlineMode()) {
          await pushOnlineGameState({
            shake: true,
            popups: [{ targetType: 'tile', targetId: 4, text: '🚨 3연속 더블 고립!', variant: 'minus' }],
            ticker: tripleDoubleMsg
          });
        }

        await showSimpleNoticeModal({
          badge: '3연속 더블 과속!',
          emoji: '🚨',
          title: '폭설 고립(무인도) 직행!',
          desc: '연속 3번 더블이 나와 폭설 고립(4번) 칸으로 즉시 이동하며 턴이 종료됩니다!'
        });

        await advanceToNextPlayer();
        return;
      }

      // [일반 이동]
      const moveMsg = `🎲 ${player.name} [${aimLabel.replace('🎯 ', '')}] → ${d1}+${d2}=${sum}칸 이동!${isDouble ? ' (더블!)' : ''}`;
      setTicker(moveMsg);
      const fromPos = player.pos;
      await movePlayerSteps(player, sum);
      if (!state || state.phase === 'GAME_OVER') return;

      if (isOnlineMode()) {
        await pushOnlineGameState({
          move: { playerIdx: player.idx, fromPos, steps: sum },
          ticker: moveMsg
        });
      }

      const landedOnIsland = player.pos === 4;
      await handleTileArrival(player, player.pos, isDouble);
      if (!state || state.phase === 'GAME_OVER') return;

      await finishTurnAfterArrival(player, isDouble, landedOnIsland);
    } finally {
      onlineCtx.isBusyActing = false;
    }
  }

  async function finishTurnAfterArrival(player, isDouble, landedOnIsland) {
    if (!state || state.phase === 'GAME_OVER') return;

    if (isDouble && !landedOnIsland && player.islandTurns === 0) {
      state.consecutiveDoubles += 1;
      state.isExtraDoubleTurn = true;
      state.turnStage = 'READY_ROLL';
      state.pendingData = null;
      const bonusMsg = `🔥 더블 보너스(${state.consecutiveDoubles}/2)! ${player.name}님이 한 번 더 굴립니다! (3연속 시 무인도행)`;
      setTicker(bonusMsg);

      if (isOnlineMode()) {
        await pushOnlineGameState({ ticker: bonusMsg });
      }
      await sleep(350);
      prepareTurn(true);
    } else {
      await advanceToNextPlayer();
    }
  }

  async function movePlayerSteps(player, steps) {
    state.phase = 'MOVING';
    const tokenEl = document.getElementById(`token-p${player.idx}`);

    for (let s = 1; s <= steps; s++) {
      player.pos = (player.pos + 1) % 16;
      state.activeTileLanding = player.pos;

      if (tokenEl) {
        tokenEl.classList.remove('hopping');
        void tokenEl.offsetWidth;
        tokenEl.classList.add('hopping');
      }
      positionAllTokens();
      updateBoardTilesUI();

      if (player.pos === 0) {
        player.cash += 30;
        renderPlayerHuds();
        spawnFloatingText(getTileEl(0), '🏁 월급 +30만!', 'plus');
        spawnFloatingText(getPlayerCardEl(player.idx), '+30만', 'plus');
        setTicker(`🏁 ${player.name}님이 출발지를 지나 월급 +30만 원을 수령했습니다!`);
      }

      await sleep(190);
    }
    await sleep(120);
  }

  // ================= 6. 칸 도착 이벤트 & 일반 땅 / 관광지(인수불가) 처리 =================
  async function executeFestivalChoice(player) {
    const myLands = state.tiles.filter((t) => t.type === 'land' && t.owner === player.idx);
    if (myLands.length === 0) return;

    state.turnStage = 'SELECT_FESTIVAL';
    if (isOnlineMode()) {
      await pushOnlineGameState({
        ticker: `🎉 ${player.name}님이 진안 축제를 개최할 내 땅을 선택 중입니다!`
      });
    }

    const chosenTileId = await promptBoardTileSelection(
      myLands.map((t) => t.id),
      '🎉 진안 축제 개최! 통행료 2배(🎉x2)를 적용할 내 땅을 터치하세요!'
    );
    if (!state || state.phase === 'GAME_OVER') return;

    state.tiles.forEach((t) => { t.isFestival = false; });
    const targetLand = state.tiles[chosenTileId];
    targetLand.isFestival = true;
    state.pendingData = null;
    updateBoardTilesUI();

    const msg = `🎉 [${targetLand.name}] 축제 개최! 통행료가 2배(${calculateToll(targetLand)}만 원)가 되었습니다!`;
    spawnFloatingText(getTileEl(chosenTileId), '🎉 통행료 x2!', 'special');
    setTicker(msg);

    if (isOnlineMode()) {
      await pushOnlineGameState({
        popups: [{ targetType: 'tile', targetId: chosenTileId, text: '🎉 통행료 x2!', variant: 'special' }],
        ticker: msg
      });
    }
    await sleep(480);
  }

  // 커피부릉 셔틀: 도착 즉시 원하는 칸을 골라 시계방향으로 이동 (출발지를 지나면 월급 +30만) 후 그 칸 효과 발동
  async function executeShuttleMove(player, isDouble) {
    state.turnStage = 'SELECT_SHUTTLE';
    state.pendingData = { isDouble };

    const boardMsg = `🚚 ${player.name}님이 커피부릉 셔틀에 탑승! 이동할 칸을 고르는 중...`;
    spawnFloatingText(getTileEl(SHUTTLE_TILE_ID), '🚚 셔틀 탑승!', 'plus');
    setTicker(boardMsg);
    if (isOnlineMode()) {
      await pushOnlineGameState({
        popups: [{ targetType: 'tile', targetId: SHUTTLE_TILE_ID, text: '🚚 셔틀 탑승!', variant: 'plus' }],
        ticker: boardMsg
      });
    }

    const targetId = await promptBoardTileSelection(
      state.tiles.filter((t) => t.id !== SHUTTLE_TILE_ID).map((t) => t.id),
      '🚚 커피부릉 셔틀! 바로 이동할 칸을 터치하세요! (출발지를 지나면 월급 +30만)'
    );
    if (!state || state.phase === 'GAME_OVER') return;

    const fromPos = player.pos;
    const steps = (targetId - fromPos + 16) % 16;
    await movePlayerSteps(player, steps);
    if (!state || state.phase === 'GAME_OVER') return;

    state.pendingData = null;
    const arriveMsg = `🚚 ${player.name}님이 셔틀을 타고 [${state.tiles[player.pos].name}](으)로 이동했습니다!`;
    setTicker(arriveMsg);
    if (isOnlineMode()) {
      await pushOnlineGameState({
        move: { playerIdx: player.idx, fromPos, steps },
        ticker: arriveMsg
      });
    }

    await handleTileArrival(player, player.pos, isDouble);
  }

  async function handleTileArrival(player, tileId, isDouble) {
    if (!state || state.phase === 'GAME_OVER') return;
    const tile = state.tiles[tileId];

    switch (tile.type) {
      case 'start': {
        setTicker(`🏁 ${player.name}님이 출발지에 안착했습니다!`);
        await sleep(280);
        break;
      }

      case 'island': {
        player.islandTurns = 1;
        renderPlayerHuds();
        const msg = `⛄ 폭설 고립! ${player.name}님이 무인도에 갇혔습니다. (1턴 휴식 / 더블 탈출)`;
        spawnFloatingText(getTileEl(4), '⛄ 폭설 고립!', 'special');
        setTicker(msg);

        if (isOnlineMode()) {
          await pushOnlineGameState({
            popups: [{ targetType: 'tile', targetId: 4, text: '⛄ 폭설 고립!', variant: 'special' }],
            ticker: msg
          });
        }

        await showSimpleNoticeModal({
          badge: '코너 특수칸',
          emoji: '⛄',
          title: '폭설 고립 (무인도)',
          desc: '진안 고원 폭설에 갇혔습니다! 다음 턴 시작 시 [보석금 20만 원 내고 바로 출발] 또는 [더블 노리기(실패 시 휴식)] 중 하나를 고를 수 있어요.'
        });
        break;
      }

      case 'festival': {
        const myLands = state.tiles.filter((t) => t.type === 'land' && t.owner === player.idx);
        if (myLands.length === 0) {
          const msg = `🎉 ${player.name}님이 진안고원 축제에 도착했지만 보유한 땅이 없습니다.`;
          setTicker(msg);
          spawnFloatingText(getTileEl(8), '보유 땅 없음', 'special');
          if (isOnlineMode()) {
            await pushOnlineGameState({
              popups: [{ targetType: 'tile', targetId: 8, text: '보유 땅 없음', variant: 'special' }],
              ticker: msg
            });
          }
          await sleep(520);
        } else {
          state.pendingData = { isDouble };
          await executeFestivalChoice(player);
        }
        break;
      }

      case 'chance': {
        await handleChanceCard(player, isDouble);
        break;
      }

      case 'shuttle': {
        await executeShuttleMove(player, isDouble);
        break;
      }

      case 'land': {
        await handleLandTile(player, tile, isDouble);
        break;
      }
    }
  }

  async function promptBuyLand(player, tile) {
    const canBuy = player.cash >= tile.price;
    const categoryLabel = tile.isTourist
      ? '🏝️ 관광지 명소 (인수불가 거점)'
      : `🏠 ${tile.line}라인 일반 땅`;

    const buyDecision = await showDecisionModal({
      badge: categoryLabel,
      emoji: tile.emoji,
      title: tile.name,
      desc: canBuy
        ? (tile.isTourist
            ? '인수불가 특수 거점 [관광지]를 구매할까요? (3곳 모두 모으면 관광지 독점 승리!)'
            : '땅을 구매하고 기본 건물(🏠)을 건설할까요?')
        : '보유 현금이 부족하여 구매할 수 없습니다.',
      rows: [
        ['구매 가격', `${tile.price}만 원`],
        ['기본 통행료 (1배)', `${tile.price}만 원`],
        ['특징', tile.isTourist ? '🔒 상대방 인수 불가' : '재방문 시 랜드마크 승격'],
        ['내 보유 현금', `${player.cash}만 원`]
      ],
      primaryText: canBuy ? `${tile.isTourist ? '🏝️' : '🏠'} 구매하기 (${tile.price}만)` : '현금 부족',
      primaryDisabled: !canBuy,
      secondaryText: '그냥 지나가기'
    });

    state.pendingData = null;

    if (buyDecision && canBuy) {
      player.cash -= tile.price;
      tile.owner = player.idx;
      tile.isLandmark = false;
      renderPlayerHuds();
      updateBoardTilesUI();

      const buildPopText = tile.isTourist ? '🏝️ 관광지 점령!' : '🏠 건물 건설!';
      const msg = `${tile.isTourist ? '🏝️' : '🏠'} ${player.name}님이 [${tile.name}]을(를) 구매했습니다!`;
      spawnFloatingText(getTileEl(tile.id), buildPopText, 'plus');
      spawnFloatingText(getPlayerCardEl(player.idx), `-${tile.price}만`, 'minus');
      setTicker(msg);

      const popups = [
        { targetType: 'tile', targetId: tile.id, text: buildPopText, variant: 'plus' },
        { targetType: 'player', targetId: player.idx, text: `-${tile.price}만`, variant: 'minus' }
      ];

      // 구매 즉시 독점 승리 3종 달성 여부 검사!
      if (await checkAndHandleMonopolyVictory(player.idx, { popups })) return;

      if (isOnlineMode()) {
        await pushOnlineGameState({ popups, ticker: msg });
      }
      await sleep(400);
    }
  }

  async function promptTakeoverLand(player, tile) {
    // 관광지 및 랜드마크는 절대 인수 불가!
    if (tile.isTourist || tile.isLandmark) {
      state.pendingData = null;
      return;
    }

    const owner = state.players[tile.owner];
    const takeoverCost = calculateTakeoverCost(tile);
    if (!owner || player.cash < takeoverCost) {
      state.pendingData = null;
      return;
    }

    const wantTakeover = await showDecisionModal({
      badge: `${tile.line}라인 일반 땅 인수`,
      emoji: '⚔️',
      title: `${tile.name} 인수하기`,
      desc: `${owner.name}님의 일반 땅을 땅값의 1.5배(${takeoverCost}만 원)로 인수할까요?`,
      rows: [
        ['인수 비용 (1.5배)', `${takeoverCost}만 원`],
        ['인수 후 내 잔액', `${player.cash - takeoverCost}만 원`]
      ],
      primaryText: `⚔️ 인수하기 (${takeoverCost}만)`,
      primaryDisabled: false,
      secondaryText: '포기하기'
    });

    state.pendingData = null;

    if (wantTakeover) {
      player.cash -= takeoverCost;
      owner.cash += takeoverCost;
      tile.owner = player.idx;
      tile.isFestival = false;
      renderPlayerHuds();
      updateBoardTilesUI();

      const msg = `⚔️ ${player.name}님이 [${tile.name}]을(를) ${takeoverCost}만 원에 인수했습니다!`;
      const popups = [
        { targetType: 'tile', targetId: tile.id, text: `⚔️ ${player.tag} 인수!`, variant: 'special' },
        { targetType: 'player', targetId: player.idx, text: `-${takeoverCost}만`, variant: 'minus' },
        { targetType: 'player', targetId: owner.idx, text: `+${takeoverCost}만`, variant: 'plus' }
      ];
      spawnFloatingText(getTileEl(tile.id), `⚔️ ${player.tag} 인수!`, 'special');
      spawnFloatingText(getPlayerCardEl(player.idx), `-${takeoverCost}만`, 'minus');
      spawnFloatingText(getPlayerCardEl(owner.idx), `+${takeoverCost}만`, 'plus');
      setTicker(msg);

      // 인수로 인한 독점 승리 3종 즉시 판정!
      if (await checkAndHandleMonopolyVictory(player.idx, { popups })) return;

      if (isOnlineMode()) {
        await pushOnlineGameState({ popups, ticker: msg });
      }
      await sleep(450);
    }
  }

  async function handleLandTile(player, tile, isDouble) {
    // 1) 빈 땅(일반 땅 / 관광지) 구매
    if (tile.owner === null) {
      state.turnStage = 'DECIDE_BUY';
      state.pendingData = { tileId: tile.id, isDouble };
      if (isOnlineMode()) {
        await pushOnlineGameState({
          ticker: `🏠 ${player.name}님이 [${tile.name}] 구매를 고민 중입니다...`
        });
      }
      await promptBuyLand(player, tile);
      return;
    }

    // 2) 내 땅 재방문 시: 일반 랜드마크 또는 관광지 랜드마크(2.5배, 왕관 표시) 완성
    if (tile.owner === player.idx) {
      if (!tile.isLandmark) {
        tile.isLandmark = true;
        renderPlayerHuds();
        updateBoardTilesUI();
        const newToll = calculateToll(tile);
        const lmTitle = tile.isTourist ? '관광지 랜드마크 완성!' : '랜드마크 업그레이드!';
        const msg = `👑 [${tile.name}] ${lmTitle} (인수 불가 · 통행료 ${newToll}만 원)`;
        spawnFloatingText(getTileEl(tile.id), `👑 ${lmTitle}`, 'special');
        setTicker(msg);

        if (isOnlineMode()) {
          await pushOnlineGameState({
            popups: [{ targetType: 'tile', targetId: tile.id, text: `👑 ${lmTitle}`, variant: 'special' }],
            ticker: msg
          });
        }

        await showSimpleNoticeModal({
          badge: tile.isTourist ? '관광지 명소 완성' : '랜드마크 건설',
          emoji: '👑',
          title: `${tile.name} ${lmTitle}`,
          desc: `내 거점에 재방문하여 통행료가 땅값의 2.5배(${newToll}만 원)로 상승했습니다!`
        });
      } else {
        const msg = `👑 든든한 내 랜드마크 [${tile.name}]에서 쉬어갑니다.`;
        setTicker(msg);
        spawnFloatingText(getTileEl(tile.id), '👑 내 랜드마크', 'plus');
        if (isOnlineMode()) {
          await pushOnlineGameState({
            popups: [{ targetType: 'tile', targetId: tile.id, text: '👑 내 랜드마크', variant: 'plus' }],
            ticker: msg
          });
        }
        await sleep(400);
      }
      return;
    }

    // 3) 남의 땅 도착 시: 무료 통행권 확인 -> 통행료 지불 -> 파산 체크 -> 일반 건물일 때만 인수 가능
    const owner = state.players[tile.owner];
    const toll = calculateToll(tile);

    if (player.shields > 0) {
      player.shields -= 1;
      renderPlayerHuds();
      const msg = `🎫 ${player.name}님이 [무료 통행권]으로 ${owner.name}님의 통행료 ${toll}만 원을 면제받았습니다!`;
      spawnFloatingText(getTileEl(tile.id), '🎫 통행료 면제!', 'special');
      spawnFloatingText(getPlayerCardEl(player.idx), '🎫 티켓 사용!', 'plus');
      setTicker(msg);

      if (isOnlineMode()) {
        await pushOnlineGameState({
          popups: [
            { targetType: 'tile', targetId: tile.id, text: '🎫 통행료 면제!', variant: 'special' },
            { targetType: 'player', targetId: player.idx, text: '🎫 티켓 사용!', variant: 'plus' }
          ],
          ticker: msg
        });
      }
      await sleep(700);
    } else {
      const actualTransfer = Math.max(0, Math.min(player.cash, toll));
      player.cash -= toll;
      owner.cash += actualTransfer;

      triggerScreenShake();
      renderPlayerHuds();

      const msg = `💥 ${player.name}님이 ${owner.name}님에게 [${tile.name}] 통행료 ${toll}만 원을 지불했습니다!${tile.isTourist ? ' (관광지 인수불가 🔒)' : ''}`;
      const popups = [
        { targetType: 'tile', targetId: tile.id, text: `💸 -${toll}만`, variant: 'minus' },
        { targetType: 'player', targetId: player.idx, text: `-${toll}만`, variant: 'minus' }
      ];
      spawnFloatingText(getTileEl(tile.id), `💸 -${toll}만`, 'minus');
      spawnFloatingText(getPlayerCardEl(player.idx), `-${toll}만`, 'minus');
      if (actualTransfer > 0) {
        spawnFloatingText(getPlayerCardEl(owner.idx), `+${actualTransfer}만`, 'plus');
        popups.push({ targetType: 'player', targetId: owner.idx, text: `+${actualTransfer}만`, variant: 'plus' });
      }
      setTicker(msg);

      if (isOnlineMode() && player.cash >= 0) {
        await pushOnlineGameState({ shake: true, popups, ticker: msg });
      }

      await sleep(750);
      if (await checkAndHandleBankruptcy({ shake: true, popups })) return;
    }

    // 관광지와 랜드마크는 인수 불가, 일반 건물만 1.5배 인수 가능
    if (!tile.isTourist && !tile.isLandmark && player.cash >= calculateTakeoverCost(tile)) {
      state.turnStage = 'DECIDE_TAKEOVER';
      state.pendingData = { tileId: tile.id, isDouble };
      if (isOnlineMode()) {
        await pushOnlineGameState({
          ticker: `⚔️ ${player.name}님이 [${tile.name}] 인수를 고민 중입니다...`
        });
      }
      await promptTakeoverLand(player, tile);
    }
  }

  // ================= 7. 클린 찬스카드(복불복) 8종 처리 =================
  async function executeCityChangeChoice(player) {
    const myNormalLands = state.tiles.filter(
      (t) => t.type === 'land' && !t.isTourist && !t.isLandmark && t.owner === player.idx
    );
    const oppNormalLands = state.tiles.filter(
      (t) => t.type === 'land' && !t.isTourist && !t.isLandmark && t.owner !== null && t.owner !== player.idx
    );

    if (myNormalLands.length === 0 || oppNormalLands.length === 0) {
      const msg = `🔄 교환 가능한 일반 땅(랜드마크·관광지 제외)이 부족하여 도시 체인지를 넘어갑니다.`;
      setTicker(msg);
      spawnFloatingText(getTileEl(player.pos), '교환 대상 없음', 'special');
      if (isOnlineMode()) {
        await pushOnlineGameState({ ticker: msg });
      }
      await sleep(600);
      return;
    }

    state.turnStage = 'SELECT_CITY_SWAP';
    if (isOnlineMode()) {
      await pushOnlineGameState({
        ticker: `🔄 ${player.name}님이 [도시 체인지]할 땅을 고르고 있습니다!`
      });
    }

    const myPickedId = await promptBoardTileSelection(
      myNormalLands.map((t) => t.id),
      '🔄 도시 체인지 (1/2): 상대에게 건네줄 [내 일반 땅]을 터치하세요!'
    );
    if (!state || state.phase === 'GAME_OVER') return;

    const oppPickedId = await promptBoardTileSelection(
      oppNormalLands.map((t) => t.id),
      '🔄 도시 체인지 (2/2): 맞교환으로 가져올 [상대 일반 땅]을 터치하세요!'
    );
    if (!state || state.phase === 'GAME_OVER') return;

    const myLand = state.tiles[myPickedId];
    const oppLand = state.tiles[oppPickedId];
    const oppOwnerIdx = oppLand.owner;
    const oppPlayer = state.players[oppOwnerIdx];

    myLand.owner = oppOwnerIdx;
    oppLand.owner = player.idx;
    myLand.isFestival = false;
    oppLand.isFestival = false;
    state.pendingData = null;

    renderPlayerHuds();
    updateBoardTilesUI();
    triggerScreenShake();

    const msg = `🔄 도시 체인지! ${player.name}님의 [${myLand.name}] ↔ ${oppPlayer.name}님의 [${oppLand.name}] 맞교환!`;
    const popups = [
      { targetType: 'tile', targetId: myLand.id, text: `🔄 ${oppPlayer.tag} 소유!`, variant: 'special' },
      { targetType: 'tile', targetId: oppLand.id, text: `🔄 ${player.tag} 소유!`, variant: 'plus' }
    ];
    spawnFloatingText(getTileEl(myLand.id), `🔄 ${oppPlayer.tag} 소유!`, 'special');
    spawnFloatingText(getTileEl(oppLand.id), `🔄 ${player.tag} 소유!`, 'plus');
    setTicker(msg);

    // 교환 결과로 내가 독점 달성했는지, 혹은 상대가 독점 달성했는지 모두 검사!
    if (await checkAndHandleMonopolyVictory(player.idx, { shake: true, popups })) return;
    if (await checkAndHandleMonopolyVictory(oppOwnerIdx, { shake: true, popups })) return;

    if (isOnlineMode()) {
      await pushOnlineGameState({ shake: true, popups, ticker: msg });
    }
    await sleep(650);
  }

  async function executeForcedSaleChoice(player) {
    const myLands = state.tiles.filter((t) => t.type === 'land' && t.owner === player.idx);
    if (myLands.length === 0) {
      const msg = `🏦 ${player.name}님은 보유한 땅이 없어 강제 매각을 넘어갑니다.`;
      setTicker(msg);
      spawnFloatingText(getTileEl(player.pos), '보유 땅 없음', 'special');
      if (isOnlineMode()) {
        await pushOnlineGameState({ ticker: msg });
      }
      await sleep(550);
      return;
    }

    state.turnStage = 'SELECT_FORCED_SALE';
    if (isOnlineMode()) {
      await pushOnlineGameState({
        ticker: `🏦 ${player.name}님이 은행에 매각할 땅(70% 환급)을 선택 중입니다!`
      });
    }

    const soldTileId = await promptBoardTileSelection(
      myLands.map((t) => t.id),
      '🏦 강제 매각: 땅값의 70%를 받고 현금화할 [내 땅]을 터치하세요!'
    );
    if (!state || state.phase === 'GAME_OVER') return;

    const soldTile = state.tiles[soldTileId];
    const refund = calculateSellRefund(soldTile);
    soldTile.owner = null;
    soldTile.isLandmark = false;
    soldTile.isFestival = false;
    player.cash += refund;
    state.pendingData = null;

    renderPlayerHuds();
    updateBoardTilesUI();

    const msg = `🏦 ${player.name}님이 [${soldTile.name}]을(를) 매각해 현금 +${refund}만 원을 확보했습니다!`;
    const popups = [
      { targetType: 'tile', targetId: soldTile.id, text: `🏦 매각 (+${refund}만)`, variant: 'special' },
      { targetType: 'player', targetId: player.idx, text: `+${refund}만`, variant: 'plus' }
    ];
    spawnFloatingText(getTileEl(soldTile.id), `🏦 매각 (+${refund}만)`, 'special');
    spawnFloatingText(getPlayerCardEl(player.idx), `+${refund}만`, 'plus');
    setTicker(msg);

    if (isOnlineMode()) {
      await pushOnlineGameState({ popups, ticker: msg });
    }
    await sleep(550);
  }

  async function handleChanceCard(player, isDouble) {
    state.phase = 'MODAL';
    state.turnStage = 'CHANCE_REVEAL';
    const card = CHANCE_CARDS[Math.floor(Math.random() * CHANCE_CARDS.length)];

    if (isOnlineMode()) {
      await pushOnlineGameState({
        ticker: `🗝️ ${player.name}님이 찬스카드 [${card.icon} ${card.title}]을(를) 뽑았습니다!`
      });
    }

    el.chanceCard.classList.remove('flipped');
    el.chanceResultIcon.textContent = card.icon;
    el.chanceResultTitle.textContent = card.title;
    el.chanceResultDesc.textContent = card.desc;
    el.chanceModal.classList.remove('hidden');

    await sleep(380);
    el.chanceCard.classList.add('flipped');

    await new Promise((resolve) => {
      const onConfirm = () => {
        el.chanceConfirmBtn.removeEventListener('click', onConfirm);
        resolve();
      };
      el.chanceConfirmBtn.addEventListener('click', onConfirm);
    });

    el.chanceModal.classList.add('hidden');
    await sleep(150);

    switch (card.id) {
      case 'bonus': {
        player.cash += 30;
        renderPlayerHuds();
        const msg = `💰 보너스 지원금! ${player.name}님이 +30만 원을 획득했습니다!`;
        spawnFloatingText(getTileEl(player.pos), '+30만 지원!', 'plus');
        spawnFloatingText(getPlayerCardEl(player.idx), '+30만', 'plus');
        setTicker(msg);
        if (isOnlineMode()) {
          await pushOnlineGameState({
            popups: [
              { targetType: 'tile', targetId: player.pos, text: '+30만 지원!', variant: 'plus' },
              { targetType: 'player', targetId: player.idx, text: '+30만', variant: 'plus' }
            ],
            ticker: msg
          });
        }
        await sleep(500);
        break;
      }

      case 'free_pass': {
        player.shields += 1;
        renderPlayerHuds();
        const msg = `🎫 ${player.name}님이 [무료 통행권]을 획득했습니다!`;
        spawnFloatingText(getPlayerCardEl(player.idx), '🎫 무료통행 +1', 'special');
        setTicker(msg);
        if (isOnlineMode()) {
          await pushOnlineGameState({
            popups: [{ targetType: 'player', targetId: player.idx, text: '🎫 무료통행 +1', variant: 'special' }],
            ticker: msg
          });
        }
        await sleep(450);
        break;
      }

      case 'city_change': {
        state.pendingData = { isDouble };
        await executeCityChangeChoice(player);
        break;
      }

      case 'forced_sale': {
        state.pendingData = { isDouble };
        await executeForcedSaleChoice(player);
        break;
      }

      case 'hold_festival': {
        const myLands = state.tiles.filter((t) => t.type === 'land' && t.owner === player.idx);
        if (myLands.length === 0) {
          const msg = `🎉 보유한 땅이 없어 축제를 개최하지 못했습니다.`;
          setTicker(msg);
          spawnFloatingText(getTileEl(player.pos), '보유 땅 없음', 'special');
          if (isOnlineMode()) await pushOnlineGameState({ ticker: msg });
          await sleep(500);
        } else {
          state.pendingData = { isDouble };
          await executeFestivalChoice(player);
        }
        break;
      }

      case 'go_start': {
        const fromPos = player.pos;
        const stepsToStart = (16 - fromPos) % 16 || 16;
        const msg = `🏁 ${player.name}님이 출발지로 이동하여 월급 +30만 원을 수령합니다!`;
        setTicker(msg);
        await movePlayerSteps(player, stepsToStart);
        if (isOnlineMode()) {
          await pushOnlineGameState({
            move: { playerIdx: player.idx, fromPos, steps: stepsToStart },
            popups: [{ targetType: 'player', targetId: player.idx, text: '+30만', variant: 'plus' }],
            ticker: msg
          });
        }
        await sleep(300);
        break;
      }

      case 'go_island': {
        player.pos = 4;
        player.islandTurns = 1;
        state.activeTileLanding = 4;
        positionAllTokens();
        updateBoardTilesUI();
        renderPlayerHuds();

        const msg = `⛄ 폭설 주의보! ${player.name}님이 폭설 고립(4번) 칸으로 이동했습니다.`;
        spawnFloatingText(getTileEl(4), '⛄ 폭설 고립!', 'special');
        setTicker(msg);
        if (isOnlineMode()) {
          await pushOnlineGameState({
            popups: [{ targetType: 'tile', targetId: 4, text: '⛄ 폭설 고립!', variant: 'special' }],
            ticker: msg
          });
        }
        await sleep(600);
        break;
      }

      case 'fair_dinner': {
        // 총자산 1위(동률 시 보유 현금 1위)가 나머지에게 각 15만 원씩 분배. 현금이 모자라면 가진 만큼만 균등 분배해 파산은 유발하지 않음
        const ranked = state.players
          .map((p) => ({ p, assets: calculateTotalAssets(p.idx) }))
          .sort((a, b) => (b.assets - a.assets) || (b.p.cash - a.p.cash));

        const leader = ranked[0].p;
        const others = state.players.filter((p) => p.idx !== leader.idx);
        const affordableShare = others.length > 0 ? Math.floor(Math.max(0, leader.cash) / others.length) : 0;
        const share = Math.min(15, affordableShare);
        const actualDonated = share * others.length;

        if (actualDonated <= 0) {
          const msg = `🍻 1위 ${leader.name}님의 현금이 부족해 회식이 다음으로 미뤄졌습니다!`;
          setTicker(msg);
          spawnFloatingText(getTileEl(player.pos), '회식 패스!', 'special');
          if (isOnlineMode()) await pushOnlineGameState({ ticker: msg });
          await sleep(550);
        } else {
          leader.cash -= actualDonated;
          const popups = [
            { targetType: 'player', targetId: leader.idx, text: `-${actualDonated}만 쾌척!`, variant: 'minus' }
          ];
          spawnFloatingText(getPlayerCardEl(leader.idx), `-${actualDonated}만 쾌척!`, 'minus');

          others.forEach((op) => {
            op.cash += share;
            spawnFloatingText(getPlayerCardEl(op.idx), `+${share}만`, 'plus');
            popups.push({ targetType: 'player', targetId: op.idx, text: `+${share}만`, variant: 'plus' });
          });

          triggerScreenShake();
          renderPlayerHuds();
          const msg = `🍻 상생 회식비! 1등 ${leader.name}님이 나머지 플레이어들에게 ${share}만 원씩, 총 ${actualDonated}만 원을 나눴습니다!`;
          setTicker(msg);

          if (isOnlineMode()) {
            await pushOnlineGameState({ shake: true, popups, ticker: msg });
          }
          await sleep(750);
        }
        break;
      }
    }
  }

  // ================= 8. 보드 칸 선택 & 모달 헬퍼 =================
  function promptBoardTileSelection(validTileIds, messageText) {
    state.phase = 'SELECT_TILE';
    el.diceControlBox.classList.add('hidden');
    el.boardSelectPrompt.classList.remove('hidden');
    el.selectPromptText.textContent = messageText;

    state.tiles.forEach((t) => {
      const tileEl = getTileEl(t.id);
      if (!tileEl) return;
      const selectable = validTileIds.includes(t.id);
      tileEl.classList.toggle('tile-selectable', selectable);
      tileEl.classList.toggle('tile-dimmed', !selectable);
    });

    return new Promise((resolve) => {
      boardSelectionResolver = (pickedId) => {
        boardSelectionResolver = null;
        state.tiles.forEach((t) => {
          const tileEl = getTileEl(t.id);
          if (tileEl) tileEl.classList.remove('tile-selectable', 'tile-dimmed');
        });
        el.boardSelectPrompt.classList.add('hidden');
        el.diceControlBox.classList.remove('hidden');
        resolve(pickedId);
      };
    });
  }

  function showDecisionModal({ badge, emoji, title, desc, rows = [], primaryText, primaryDisabled, secondaryText }) {
    state.phase = 'MODAL';
    el.modalBadge.textContent = badge;
    el.modalEmoji.textContent = emoji;
    el.modalTitle.textContent = title;
    el.modalDesc.textContent = desc;

    if (rows.length > 0) {
      el.modalPriceBox.classList.remove('hidden');
      el.modalPriceBox.innerHTML = rows
        .map(([label, val]) => `<div class="price-row"><span>${label}</span><strong>${val}</strong></div>`)
        .join('');
    } else {
      el.modalPriceBox.classList.add('hidden');
    }

    el.modalActions.innerHTML = `
      <button type="button" id="modalNoBtn" class="modal-btn secondary">${secondaryText}</button>
      <button type="button" id="modalYesBtn" class="modal-btn primary" ${primaryDisabled ? 'disabled' : ''}>${primaryText}</button>
    `;
    el.actionModal.classList.remove('hidden');

    return new Promise((resolve) => {
      const cleanup = (result) => {
        el.actionModal.classList.add('hidden');
        resolve(result);
      };
      document.getElementById('modalNoBtn').addEventListener('click', () => cleanup(false), { once: true });
      const yesBtn = document.getElementById('modalYesBtn');
      if (!primaryDisabled) {
        yesBtn.addEventListener('click', () => cleanup(true), { once: true });
      }
    });
  }

  function showSimpleNoticeModal({ badge, emoji, title, desc }) {
    state.phase = 'MODAL';
    el.modalBadge.textContent = badge;
    el.modalEmoji.textContent = emoji;
    el.modalTitle.textContent = title;
    el.modalDesc.textContent = desc;
    el.modalPriceBox.classList.add('hidden');
    el.modalActions.innerHTML = `
      <button type="button" id="modalOkBtn" class="modal-btn primary">확인</button>
    `;
    el.actionModal.classList.remove('hidden');

    return new Promise((resolve) => {
      document.getElementById('modalOkBtn').addEventListener('click', () => {
        el.actionModal.classList.add('hidden');
        resolve();
      }, { once: true });
    });
  }

  // ================= 9. 턴 전환 · 독점 승리 3종 · 첫 파산 · 영수증 결과창 =================
  async function advanceToNextPlayer() {
    if (!state || state.phase === 'GAME_OVER') return;
    state.consecutiveDoubles = 0;
    state.isExtraDoubleTurn = false;
    state.currentIdx = (state.currentIdx + 1) % state.players.length;
    if (state.currentIdx === 0) {
      state.turnCount += 1;
    }
    const nextP = state.players[state.currentIdx];
    state.activeTileLanding = nextP.pos;
    state.turnStage = 'READY_ROLL';
    state.pendingData = null;

    if (isOnlineMode()) {
      await pushOnlineGameState({
        ticker: `🎲 ${nextP.tag} ${nextP.name}님의 차례입니다!`
      });
      syncOnlineTurnView(false);
    } else {
      prepareTurn(false);
    }
  }

  // 독점 승리 3종 판정 (관광지 독점 -> 라인 독점 -> 트리플 독점)
  async function checkAndHandleMonopolyVictory(candidateIdx, extraFx = {}) {
    if (!state || state.phase === 'GAME_OVER') return false;
    const stats = getPlayerMonopolyStats(candidateIdx);

    let reasonType = null;
    let reasonLabel = null;

    if (stats.touristCount >= stats.touristTotal) {
      reasonType = 'TOURIST_MONOPOLY';
      reasonLabel = '🏝️ 관광지 독점 승리 (3대 명소 완성)';
    } else if (stats.completedLine) {
      reasonType = 'LINE_MONOPOLY';
      reasonLabel = `🏁 라인 독점 승리 (${stats.completedLine.name})`;
    } else if (stats.occupiedLines >= stats.tripleTarget) {
      reasonType = 'TRIPLE_MONOPOLY';
      reasonLabel = '🌈 트리플 독점 승리 (3개 라인 점령)';
    }

    if (!reasonType) return false;

    const winner = state.players[candidateIdx];
    // 독점 승리 시 나머지 플레이어 중 최저 총자산(동률 시 최저 현금) 플레이어가 오늘의 내기 당첨자!
    const others = state.players
      .filter((p) => p.idx !== winner.idx)
      .map((p) => ({ p, totalAssets: calculateTotalAssets(p.idx) }))
      .sort((a, b) => (a.totalAssets - b.totalAssets) || (a.p.cash - b.p.cash));

    const loser = others[0].p;
    const endedAtStr = nowDateString();

    const resultObj = {
      reasonType,
      reasonLabel,
      winnerIdx: winner.idx,
      loserIdx: loser.idx,
      endedAtStr
    };

    state.phase = 'GAME_OVER';
    state.turnStage = 'GAME_OVER';
    state.pendingData = null;
    state.result = resultObj;
    stopGaugeLoop();

    const endMsg = `🏆 ${winner.tag} ${winner.name}님 [${reasonLabel}] 달성! 최저 자산 ${loser.name}님이 내기 당첨!`;
    setTicker(endMsg);

    if (isOnlineMode()) {
      await pushOnlineGameState(
        {
          shake: Boolean(extraFx.shake),
          popups: extraFx.popups || [],
          ticker: endMsg
        },
        'finished'
      );
    }

    await sleep(450);
    showReceiptScreen(resultObj);
    return true;
  }

  async function checkAndHandleBankruptcy(extraFx = {}) {
    if (!state || state.phase === 'GAME_OVER') return false;
    const bankruptPlayers = state.players.filter((p) => p.cash < 0);
    if (bankruptPlayers.length === 0) return false;

    bankruptPlayers.sort((a, b) => a.cash - b.cash);
    const loser = bankruptPlayers[0];
    const endedAtStr = nowDateString();

    const survivors = state.players
      .filter((p) => p.idx !== loser.idx)
      .map((p) => ({ p, totalAssets: calculateTotalAssets(p.idx) }))
      .sort((a, b) => b.totalAssets - a.totalAssets);
    const topWinner = survivors[0] ? survivors[0].p : null;

    const resultObj = {
      reasonType: 'BANKRUPTCY',
      reasonLabel: '💥 파산 승 (첫 파산 발생)',
      winnerIdx: topWinner ? topWinner.idx : null,
      loserIdx: loser.idx,
      endedAtStr
    };

    state.phase = 'GAME_OVER';
    state.turnStage = 'GAME_OVER';
    state.pendingData = null;
    state.result = resultObj;
    stopGaugeLoop();

    const endMsg = `🎉 게임 종료! 첫 파산자 [${loser.tag} ${loser.name}]님이 오늘의 내기 당첨!`;
    setTicker(endMsg);

    if (isOnlineMode()) {
      await pushOnlineGameState(
        {
          shake: Boolean(extraFx.shake),
          popups: extraFx.popups || [],
          ticker: endMsg
        },
        'finished'
      );
    }

    showReceiptScreen(resultObj);
    return true;
  }

  function showReceiptScreen(resultInfo) {
    const res = resultInfo || state.result || {};
    const loser = state.players[res.loserIdx !== undefined ? res.loserIdx : 0];
    if (!loser) return;

    const winner = res.winnerIdx !== null && res.winnerIdx !== undefined
      ? state.players[res.winnerIdx]
      : null;
    const isMonopolyWin = res.reasonType && res.reasonType !== 'BANKRUPTCY';

    el.rollActionBtn.disabled = true;
    el.receiptDate.textContent = res.endedAtStr || nowDateString();
    el.receiptTurns.textContent = `총 ${state.turnCount} 턴`;
    el.receiptEndReason.textContent = res.reasonLabel || '💥 파산 승 (첫 파산 발생)';
    el.receiptBetItem.textContent = state.betTitle;

    el.receiptLoserAvatar.innerHTML = loser.svg;
    el.receiptLoserName.textContent = `${loser.tag} ${loser.name}`;
    el.receiptPayerShort.textContent = `${loser.tag} ${loser.name}`;

    if (isMonopolyWin && winner) {
      el.receiptLoserLabel.textContent = `독점 종료 · 최저 자산 꼴찌 (오늘의 물주)`;
      el.receiptLoserCash.textContent = `최종 총자산: ${calculateTotalAssets(loser.idx)}만 원 (현금 ${loser.cash}만)`;
    } else {
      el.receiptLoserLabel.textContent = '첫 파산자 (오늘의 물주)';
      el.receiptLoserCash.textContent = `최종 현금: ${formatMoney(loser.cash)} (첫 파산!)`;
    }

    const othersRanked = state.players
      .filter((p) => p.idx !== loser.idx)
      .map((p) => ({
        ...p,
        totalAssets: calculateTotalAssets(p.idx),
        isMonoChamp: Boolean(isMonopolyWin && winner && p.idx === winner.idx)
      }))
      .sort((a, b) => (Number(b.isMonoChamp) - Number(a.isMonoChamp)) || (b.totalAssets - a.totalAssets));

    el.receiptStandings.innerHTML = othersRanked
      .map((s, rankIdx) => {
        const prefix = s.isMonoChamp ? '👑 독점승 ' : (rankIdx === 0 ? '🏆 ' : '☕ ');
        return `
          <div class="standing-row ${rankIdx === 0 ? 'winner' : ''}">
            <span>${prefix}${s.tag} ${s.name}</span>
            <span>현금 ${s.cash}만 (자산 ${s.totalAssets}만)</span>
          </div>
        `;
      })
      .join('');

    if (isOnlineMode()) {
      const amHost = state.hostClientId === myClientId;
      el.restartSameBtn.disabled = !amHost;
      el.restartSameBtn.textContent = amHost ? '🔄 같은 멤버로 다시 한 판!' : '⏳ 방장 재시작 대기 중';
      el.goLobbyFromReceiptBtn.textContent = '🚪 방 나가기';
      el.receiptGuestHint.classList.toggle('hidden', amHost);
    } else {
      el.restartSameBtn.disabled = false;
      el.restartSameBtn.textContent = '🔄 다시 한 판 하기';
      el.goLobbyFromReceiptBtn.textContent = '⚙️ 설정 바꾸기';
      el.receiptGuestHint.classList.add('hidden');
    }

    if (el.receiptModal.classList.contains('hidden')) {
      startConfetti();
      el.receiptModal.classList.remove('hidden');
      armReceiptIdleReset();
    }
  }

  async function handleRestartFromReceipt() {
    if (!state) return;
    if (state.mode === 'local') {
      startLocalGame();
      return;
    }

    if (state.hostClientId !== myClientId || !supabaseClient || !onlineCtx.roomCode) return;

    el.restartSameBtn.disabled = true;
    try {
      const lobbyList = (state.lobbyPlayers && state.lobbyPlayers.length >= 2)
        ? state.lobbyPlayers
        : state.players.map((p) => ({ clientId: p.clientId, name: p.name, charId: p.charId }));

      const freshGameState = buildPlayingGameState(lobbyList);
      onlineCtx.version += 1;

      const data = await dbUpdateRoom({
        ...buildCurrentRoomMetaRow(),
        status: 'playing',
        version: onlineCtx.version,
        game_state: freshGameState
      });

      el.gameScreen.classList.remove('active');
      await applyOnlineRoomRow(data, true);
      broadcastRoomRow(data);
      showToast('🔄 같은 멤버로 새로운 내기 판이 시작되었습니다!');
    } catch (err) {
      console.error('Online restart error:', err);
      showToast('❌ 재시작 처리 중 오류가 발생했습니다.');
      el.restartSameBtn.disabled = false;
    }
  }

  // ================= 10. 축하 폭죽(Confetti) 파티클 엔진 =================
  function startConfetti() {
    stopConfetti();
    const canvas = el.confettiCanvas;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#e5533d', '#f5b427', '#249c74', '#2f76e6', '#9347e0', '#ff85a1'];
    const particles = Array.from({ length: 110 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height * 0.8 - 20,
      w: Math.random() * 9 + 6,
      h: Math.random() * 5 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 3.2,
      vy: Math.random() * 3.5 + 2.4,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.22
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        if (p.y > canvas.height + 20) {
          p.y = -15;
          p.x = Math.random() * canvas.width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      confettiRAF = requestAnimationFrame(render);
    };
    confettiRAF = requestAnimationFrame(render);
  }

  function stopConfetti() {
    if (confettiRAF) {
      cancelAnimationFrame(confettiRAF);
      confettiRAF = null;
    }
    const ctx = el.confettiCanvas.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, el.confettiCanvas.width, el.confettiCanvas.height);
  }

  // ================= 11. 이벤트 바인딩 & 자동 복귀 =================
  function bindEvents() {
    el.modeSelector.addEventListener('click', (e) => {
      const btn = e.target.closest('.mode-switch-btn');
      if (!btn) return;
      switchLobbyMode(btn.dataset.mode);
    });

    el.betSelector.addEventListener('click', (e) => {
      const btn = e.target.closest('.bet-btn');
      if (!btn) return;
      lobbyConfig.selectedBet = btn.dataset.bet;
      el.betSelector.querySelectorAll('.bet-btn').forEach((b) => b.classList.toggle('selected', b === btn));
    });

    el.playerCountSelector.addEventListener('click', (e) => {
      const btn = e.target.closest('.count-btn');
      if (!btn) return;
      lobbyConfig.playerCount = Number(btn.dataset.count);
      el.playerCountSelector.querySelectorAll('.count-btn').forEach((b) => b.classList.toggle('selected', b === btn));
      renderLobbyPlayerSetup();
    });

    el.startGameBtn.addEventListener('click', startLocalGame);

    el.subtabCreateBtn.addEventListener('click', () => switchOnlineSubtab('create'));
    el.subtabJoinBtn.addEventListener('click', () => switchOnlineSubtab('join'));
    el.fallbackToLocalBtn.addEventListener('click', () => switchLobbyMode('local'));

    el.onlineBetSelector.addEventListener('click', (e) => {
      const btn = e.target.closest('.bet-btn');
      if (!btn) return;
      lobbyConfig.onlineBet = btn.dataset.bet;
      el.onlineBetSelector.querySelectorAll('.bet-btn').forEach((b) => b.classList.toggle('selected', b === btn));
    });

    el.onlineMaxCountSelector.addEventListener('click', (e) => {
      const btn = e.target.closest('.count-btn');
      if (!btn) return;
      lobbyConfig.onlineMaxPlayers = Number(btn.dataset.count);
      el.onlineMaxCountSelector.querySelectorAll('.count-btn').forEach((b) => b.classList.toggle('selected', b === btn));
    });

    el.hostNameInput.addEventListener('input', (e) => {
      const def = getCharacter(lobbyConfig.hostCharId).name;
      const val = e.target.value.trim();
      lobbyConfig.hostCustomName = val === def ? '' : val;
    });

    el.guestNameInput.addEventListener('input', (e) => {
      const def = getCharacter(lobbyConfig.guestCharId).name;
      const val = e.target.value.trim();
      lobbyConfig.guestCustomName = val === def ? '' : val;
    });

    el.joinRoomCodeInput.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 4);
    });

    el.createRoomBtn.addEventListener('click', handleCreateOnlineRoom);
    el.joinRoomBtn.addEventListener('click', () => handleJoinOnlineRoom(null, false));

    el.reconnectRoomBtn.addEventListener('click', () => {
      const saved = getSavedOnlineSession();
      if (saved) handleJoinOnlineRoom(saved.roomCode, false);
    });
    el.dismissReconnectBtn.addEventListener('click', clearActiveOnlineSession);

    el.copyRoomCodeBtn.addEventListener('click', async () => {
      const code = el.waitingRoomCode.textContent.trim();
      try {
        await navigator.clipboard.writeText(code);
        showToast(`📋 방 코드 [${code}]가 복사되었습니다!`);
      } catch (_) {
        showToast(`방 코드: ${code}`);
      }
    });

    el.hostStartOnlineBtn.addEventListener('click', handleHostStartGame);
    el.leaveWaitingBtn.addEventListener('click', handleLeaveWaitingRoom);

    el.openDbConfigBtn.addEventListener('click', () => {
      const creds = CFG.getEffectiveCredentials();
      el.dbUrlInput.value = creds.url || '';
      el.dbKeyInput.value = creds.anonKey || '';
      el.dbConfigModal.classList.remove('hidden');
    });

    el.closeDbConfigBtn.addEventListener('click', () => {
      el.dbConfigModal.classList.add('hidden');
    });

    el.resetDbConfigBtn.addEventListener('click', () => {
      CFG.clearRuntimeCredentials();
      el.dbUrlInput.value = '';
      el.dbKeyInput.value = '';
      initSupabaseClient();
      refreshReconnectBanner();
      showToast('브라우저 임시 DB 키가 초기화되었습니다.');
    });

    el.saveDbConfigBtn.addEventListener('click', () => {
      const saved = CFG.saveRuntimeCredentials(el.dbUrlInput.value, el.dbKeyInput.value);
      if (!saved) {
        showToast('⚠️ 올바른 Supabase URL과 Key를 입력해 주세요.');
        return;
      }
      const ok = initSupabaseClient();
      refreshReconnectBanner();
      el.dbConfigModal.classList.add('hidden');
      if (ok) showToast('✅ Supabase 연결 설정이 저장되었습니다!');
    });

    const onGaugeStopTrigger = (e) => {
      if (state && state.phase === 'READY_ROLL' && isMyTurn()) {
        e.preventDefault();
        handleStopAndRoll();
      }
    };

    el.rollActionBtn.addEventListener('pointerdown', onGaugeStopTrigger);
    el.gaugeTrack.addEventListener('pointerdown', onGaugeStopTrigger);

    window.addEventListener('keydown', (e) => {
      if ((e.code === 'Space' || e.code === 'Enter') && state && state.phase === 'READY_ROLL' && isMyTurn()) {
        e.preventDefault();
        handleStopAndRoll();
      }
    });

    window.addEventListener('resize', () => {
      requestAnimationFrame(positionAllTokens);
      setTimeout(positionAllTokens, 120);
      if (confettiRAF) {
        el.confettiCanvas.width = window.innerWidth;
        el.confettiCanvas.height = window.innerHeight;
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && onlineCtx.roomCode) {
        fetchLatestOnlineRoomRow();
      }
    });

    el.backToLobbyBtn.addEventListener('click', () => {
      if (isOnlineMode()) {
        el.modalTitleConfirm.textContent = '온라인 방에서 나가실까요?';
        el.modalDescConfirm.textContent = '방에서 나가 로비로 이동합니다. (방 코드를 알면 다시 복귀할 수 있습니다)';
      } else {
        el.modalTitleConfirm.textContent = '게임을 중단할까요?';
        el.modalDescConfirm.textContent = '현재 진행 중인 로컬 내기 판이 초기화되고 로비로 돌아갑니다.';
      }
      el.confirmModal.classList.remove('hidden');
    });

    el.cancelLeaveBtn.addEventListener('click', () => {
      el.confirmModal.classList.add('hidden');
    });

    el.confirmLeaveBtn.addEventListener('click', () => {
      stopGaugeLoop();
      stopConfetti();
      if (isOnlineMode()) {
        disconnectOnlineChannel();
        clearActiveOnlineSession();
        onlineCtx.roomCode = null;
      }
      state = null;
      el.confirmModal.classList.add('hidden');
      el.receiptModal.classList.add('hidden');
      showScreen('lobby');
    });

    el.restartSameBtn.addEventListener('click', handleRestartFromReceipt);
    el.goLobbyFromReceiptBtn.addEventListener('click', returnToLobbyFromReceipt);

    // 영수증 화면에서 터치/키 입력이 있으면 3분 자동 리셋 타이머를 다시 시작
    ['pointerdown', 'keydown'].forEach((evtName) => {
      document.addEventListener(evtName, () => {
        if (!el.receiptModal.classList.contains('hidden')) armReceiptIdleReset();
      }, { passive: true });
    });
  }

  // ================= 영수증 3분 무입력 시 초기 로비 자동 리셋 =================
  const RECEIPT_IDLE_RESET_MS = 3 * 60 * 1000;
  let receiptIdleTimer = null;

  function armReceiptIdleReset() {
    if (receiptIdleTimer) clearTimeout(receiptIdleTimer);
    receiptIdleTimer = setTimeout(() => {
      receiptIdleTimer = null;
      if (!el.receiptModal.classList.contains('hidden')) {
        returnToLobbyFromReceipt();
        showToast('⏰ 3분 동안 입력이 없어 처음 화면으로 돌아왔습니다.');
      }
    }, RECEIPT_IDLE_RESET_MS);
  }

  function returnToLobbyFromReceipt() {
    if (receiptIdleTimer) {
      clearTimeout(receiptIdleTimer);
      receiptIdleTimer = null;
    }
    stopConfetti();
    if (isOnlineMode()) {
      disconnectOnlineChannel();
      clearActiveOnlineSession();
      onlineCtx.roomCode = null;
    }
    state = null;
    el.receiptModal.classList.add('hidden');
    showScreen('lobby');
  }

  // ?table=1 ~ ?table=6 으로 접속하면 온라인 닉네임을 'N번 테이블'로 자동 입력
  function applyTableNicknameFromUrl(params) {
    const tableNum = Number(params.get('table'));
    if (!Number.isInteger(tableNum) || tableNum < 1 || tableNum > 6) return;
    const tableName = `${tableNum}번 테이블`;
    lobbyConfig.hostCustomName = tableName;
    lobbyConfig.guestCustomName = tableName;
    el.hostNameInput.value = tableName;
    el.guestNameInput.value = tableName;
  }

  // ================= 부트스트랩 =================
  async function init() {
    initDicePips();
    renderLobbyPlayerSetup();
    renderOnlineProfilePickers();
    initSupabaseClient();
    refreshReconnectBanner();
    bindEvents();

    const params = new URLSearchParams(window.location.search);
    applyTableNicknameFromUrl(params);
    const roomParam = params.get('room');
    if (roomParam && /^[0-9]{4}$/.test(roomParam)) {
      switchLobbyMode('online');
      switchOnlineSubtab('join');
      el.joinRoomCodeInput.value = roomParam;
    }

    const savedSession = getSavedOnlineSession();
    if (savedSession && CFG.getEffectiveCredentials().isConfigured) {
      switchLobbyMode('online');
      await handleJoinOnlineRoom(savedSession.roomCode, true);
    }
  }

  init();
})();
