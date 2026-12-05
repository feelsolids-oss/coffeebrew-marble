/**
 * ☕ 커피브루마블 (Coffee Brew Marble) - 1단계 로컬 멀티플레이 프로토타입
 * Vanilla JS Game Engine & UI Controller
 */

(() => {
  'use strict';

  // ================= 캐릭터 일러스트 SVG & 메타데이터 =================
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

  // ================= 16칸 시계방향 보드판 데이터 =================
  // 0번 좌하단(5,1) -> 좌상단(1,1) -> 우상단(1,5) -> 우하단(5,5) 시계방향 배치
  const BOARD_TEMPLATE = [
    { id: 0,  row: 5, col: 1, type: 'start',    emoji: '🏁', name: '출발',           sub: '월급 +30만', corner: true },
    { id: 1,  row: 4, col: 1, type: 'land',     emoji: '🍎', name: '진안 사과밭',     price: 10 },
    { id: 2,  row: 3, col: 1, type: 'land',     emoji: '🍉', name: '진안 수박밭',     price: 12 },
    { id: 3,  row: 2, col: 1, type: 'chance',   emoji: '🎁', name: '복불복 찬스',     sub: '황금열쇠' },
    { id: 4,  row: 1, col: 1, type: 'island',   emoji: '⛄', name: '폭설 고립',       sub: '1턴 휴식', corner: true },
    { id: 5,  row: 1, col: 2, type: 'land',     emoji: '🌊', name: '용담댐',         price: 16 },
    { id: 6,  row: 1, col: 3, type: 'land',     emoji: '🏞️', name: '운일암반일암',   price: 18 },
    { id: 7,  row: 1, col: 4, type: 'chance',   emoji: '🎁', name: '복불복 찬스',     sub: '황금열쇠' },
    { id: 8,  row: 1, col: 5, type: 'festival', emoji: '🎉', name: '진안고원 축제',   sub: '내땅 통행x2', corner: true },
    { id: 9,  row: 2, col: 5, type: 'land',     emoji: '♨️', name: '진안홍삼스파',   price: 22 },
    { id: 10, row: 3, col: 5, type: 'land',     emoji: '⛰️', name: '마이산 탑영제',   price: 25 },
    { id: 11, row: 4, col: 5, type: 'shuttle',  emoji: '🚚', name: '커피부릉 셔틀',   sub: '원하는칸 이동' },
    { id: 12, row: 5, col: 5, type: 'chance',   emoji: '🎁', name: '복불복 찬스',     sub: '황금열쇠', corner: true },
    { id: 13, row: 5, col: 4, type: 'land',     emoji: '🥪', name: '브루레이어스',   price: 28 },
    { id: 14, row: 5, col: 3, type: 'tax',      emoji: '💸', name: '국세청 세금',     sub: '현금 15%' },
    { id: 15, row: 5, col: 2, type: 'land',     emoji: '☕', name: '커피브루 본점',   price: 35 }
  ];

  // 복불복 찬스(황금열쇠) 6종
  const CHANCE_CARDS = [
    {
      id: 'bonus',
      icon: '💰',
      title: '보너스 당첨!',
      desc: '진안 행운 당첨금! 즉시 +30만 원을 획득합니다.'
    },
    {
      id: 'shield',
      icon: '🛡️',
      title: '통행료 면제권!',
      desc: '든든한 방패 획득! 남의 땅을 밟을 때 통행료 1회 자동 면제됩니다.'
    },
    {
      id: 'donate',
      icon: '🎁',
      title: '강제 기부!',
      desc: '내 땅 중 가장 비싼 땅 1곳을 랜덤 상대에게 통째로 넘깁니다!'
    },
    {
      id: 'go_start',
      icon: '🚀',
      title: '출발지로 즉시 이동!',
      desc: '출발지까지 논스톱 직행! 월급 +30만 원을 받습니다.'
    },
    {
      id: 'dinner_fee',
      icon: '🍻',
      title: '전체 회식비 각출!',
      desc: '오늘 회식이다! 모든 플레이어가 즉시 15만 원씩 지불합니다.'
    },
    {
      id: 'maisan_aura',
      icon: '⛰️',
      title: '마이산의 기운!',
      desc: '신비한 기운이 깃듭니다! 내 모든 땅의 통행료가 영구히 +20% 상승합니다.'
    }
  ];

  // 주사위 눈금(1~6) 3x3 그리드 인덱스 (0~8)
  const DIE_PIPS = {
    1: [4],
    2: [2, 6],
    3: [2, 4, 6],
    4: [0, 2, 6, 8],
    5: [0, 2, 4, 6, 8],
    6: [0, 2, 3, 5, 6, 8]
  };

  // ================= 로비 설정 상태 =================
  const lobbyConfig = {
    selectedBet: '☕ 아메리카노 쏘기',
    playerCount: 3,
    slots: [
      { charId: 'squirrel', customName: '' },
      { charId: 'boar', customName: '' },
      { charId: 'hanwoo', customName: '' },
      { charId: 'ginseng', customName: '' }
    ]
  };

  // ================= 런타임 게임 상태 =================
  let state = null;
  let gaugeRAF = null;
  let gaugeValue = 15;
  let gaugeDir = 1;
  let lastFrameTime = 0;
  let boardSelectionResolver = null;
  let confettiRAF = null;

  // ================= DOM 참조 =================
  const el = {
    lobbyScreen: document.getElementById('lobbyScreen'),
    gameScreen: document.getElementById('gameScreen'),
    gameContainer: document.getElementById('gameContainer'),
    betSelector: document.getElementById('betSelector'),
    playerCountSelector: document.getElementById('playerCountSelector'),
    playerSetupList: document.getElementById('playerSetupList'),
    startGameBtn: document.getElementById('startGameBtn'),

    activeBetBadge: document.getElementById('activeBetBadge'),
    turnCounterBadge: document.getElementById('turnCounterBadge'),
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
    receiptBetItem: document.getElementById('receiptBetItem'),
    receiptLoserAvatar: document.getElementById('receiptLoserAvatar'),
    receiptLoserName: document.getElementById('receiptLoserName'),
    receiptLoserCash: document.getElementById('receiptLoserCash'),
    receiptStandings: document.getElementById('receiptStandings'),
    receiptPayerShort: document.getElementById('receiptPayerShort'),
    restartSameBtn: document.getElementById('restartSameBtn'),
    goLobbyFromReceiptBtn: document.getElementById('goLobbyFromReceiptBtn'),

    confirmModal: document.getElementById('confirmModal'),
    cancelLeaveBtn: document.getElementById('cancelLeaveBtn'),
    confirmLeaveBtn: document.getElementById('confirmLeaveBtn'),

    fxLayer: document.getElementById('fxLayer'),
    confettiCanvas: document.getElementById('confettiCanvas')
  };

  // ================= 유틸리티 함수 =================
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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

  // 통행료 계산 (기본 1배, 랜드마크 2.5배, 마이산 기운 +20% 중첩, 진안고원 축제 2배)
  function calculateToll(tile) {
    if (tile.type !== 'land' || tile.owner === null) return 0;
    const owner = state.players[tile.owner];
    const baseMult = tile.isLandmark ? 2.5 : 1.0;
    const auraMult = 1 + owner.maisanBuffs * 0.2;
    const festMult = tile.isFestival ? 2.0 : 1.0;
    return Math.max(1, Math.round(tile.price * baseMult * auraMult * festMult));
  }

  // 일반 땅 인수 비용 (땅값의 1.5배)
  function calculateTakeoverCost(tile) {
    return Math.round(tile.price * 1.5);
  }

  // 플레이어 총 자산 계산 (보유 현금 + 보유 토지 가치)
  function calculateTotalAssets(playerIdx) {
    const p = state.players[playerIdx];
    const landValue = state.tiles
      .filter((t) => t.type === 'land' && t.owner === playerIdx)
      .reduce((acc, t) => acc + (t.isLandmark ? Math.round(t.price * 2) : t.price), 0);
    return p.cash + landValue;
  }

  // ================= 시각 연출 (플로팅 금액 / 화면 흔들림 / 주사위 눈금) =================
  function spawnFloatingText(targetEl, text, variant = 'minus', offsetY = 0) {
    if (!targetEl) return;
    const rect = targetEl.getBoundingClientRect();
    const pop = document.createElement('div');
    pop.className = `float-popup ${variant}`;
    pop.textContent = text;
    pop.style.left = `${rect.left + rect.width / 2}px`;
    pop.style.top = `${rect.top + rect.height * 0.35 + offsetY}px`;
    el.fxLayer.appendChild(pop);
    setTimeout(() => pop.remove(), 1400);
  }

  function triggerScreenShake() {
    el.gameContainer.classList.remove('shake-hard');
    void el.gameContainer.offsetWidth;
    el.gameContainer.classList.add('shake-hard');
  }

  function setTicker(msg) {
    el.eventTicker.textContent = msg;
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

  // ================= 1. 로비 UI 초기화 & 이벤트 =================
  function renderLobbyPlayerSetup() {
    el.playerSetupList.innerHTML = '';
    for (let i = 0; i < lobbyConfig.playerCount; i++) {
      const slot = lobbyConfig.slots[i];
      const theme = PLAYER_THEMES[i];
      const currentChar = getCharacter(slot.charId);
      const displayPlaceholder = `${currentChar.name}`;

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
            placeholder="${displayPlaceholder}"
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

    // 이름 입력 바인딩
    el.playerSetupList.querySelectorAll('.p-name-input').forEach((input) => {
      input.addEventListener('input', (e) => {
        const idx = Number(e.target.dataset.slotIdx);
        const charDefault = getCharacter(lobbyConfig.slots[idx].charId).name;
        const val = e.target.value.trim();
        lobbyConfig.slots[idx].customName = val === charDefault ? '' : val;
      });
    });

    // 캐릭터 칩 선택 바인딩 (중복 시 자동 스왑으로 말 구분 유지)
    el.playerSetupList.querySelectorAll('.char-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.slotIdx);
        const targetCharId = btn.dataset.charId;
        const prevCharId = lobbyConfig.slots[idx].charId;
        if (prevCharId === targetCharId) return;

        // 다른 슬롯이 해당 캐릭터를 쓰고 있으면 스왑
        const otherIdx = lobbyConfig.slots.findIndex((s) => s.charId === targetCharId);
        if (otherIdx !== -1) {
          lobbyConfig.slots[otherIdx].charId = prevCharId;
        }
        lobbyConfig.slots[idx].charId = targetCharId;
        renderLobbyPlayerSetup();
      });
    });
  }

  function bindLobbyEvents() {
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

    el.startGameBtn.addEventListener('click', () => {
      startNewGame();
    });
  }

  // ================= 2. 게임 초기화 & 렌더링 =================
  function startNewGame() {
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
        tag: theme.label,
        name: slot.customName || ch.name,
        charId: ch.id,
        svg: ch.svg,
        color: theme.color,
        soft: theme.soft,
        cash: 100, // 초기 자금 100만 원
        pos: 0,
        islandTurns: 0,
        hasShuttle: false,
        shields: 0,
        maisanBuffs: 0
      });
    }

    const tiles = BOARD_TEMPLATE.map((t) => ({
      ...t,
      owner: null,
      isLandmark: false,
      isFestival: false
    }));

    state = {
      betTitle: lobbyConfig.selectedBet,
      players,
      tiles,
      currentIdx: 0,
      turnCount: 1,
      phase: 'IDLE', // READY_ROLL | ROLLING | MOVING | MODAL | SELECT_TILE | GAME_OVER
      activeTileLanding: 0,
      consecutiveDoubles: 0
    };

    el.lobbyScreen.classList.remove('active');
    el.gameScreen.classList.add('active');
    el.activeBetBadge.textContent = state.betTitle;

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
    // 기존 동적 타일 제거 (center-stage는 유지)
    el.boardGrid.querySelectorAll('.board-tile').forEach((node) => node.remove());

    state.tiles.forEach((tile) => {
      const div = document.createElement('div');
      const extraClasses = [];
      if (tile.corner) extraClasses.push('corner-tile');
      if (tile.type === 'chance') extraClasses.push('chance-tile');
      if (tile.type === 'shuttle') extraClasses.push('special-tile');
      if (tile.type === 'tax') extraClasses.push('tax-tile');

      div.className = `board-tile ${extraClasses.join(' ')}`;
      div.dataset.tileId = String(tile.id);
      div.style.gridRow = String(tile.row);
      div.style.gridColumn = String(tile.col);

      if (tile.type === 'land') {
        div.innerHTML = `
          <div class="tile-owner-bar">
            <span class="tile-owner-name">빈 땅</span>
            <span class="tile-building"></span>
          </div>
          <span class="tile-Festival-tag hidden">🎉x2</span>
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
        if (state && state.phase === 'SELECT_TILE' && boardSelectionResolver) {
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

        if (tile.owner !== null) {
          const owner = state.players[tile.owner];
          div.classList.add('owned-tile');
          div.style.setProperty('--owner-color', owner.color);
          div.style.setProperty('--owner-soft', owner.soft);
          ownerBarName.textContent = `${owner.tag}`;
          buildingSpan.textContent = tile.isLandmark ? '👑' : '🏠';
          priceSpan.textContent = `통행 ${calculateToll(tile)}만`;
        } else {
          div.classList.remove('owned-tile');
          div.style.removeProperty('--owner-color');
          div.style.removeProperty('--owner-soft');
          ownerBarName.textContent = '빈 땅';
          buildingSpan.textContent = '';
          priceSpan.textContent = `땅 ${tile.price}만`;
        }

        festTag.classList.toggle('hidden', !tile.isFestival);
      }
    });
  }

  function renderPlayerHuds() {
    if (!state) return;
    el.turnCounterBadge.textContent = `${state.turnCount}턴`;
    el.playerHudList.innerHTML = state.players.map((p, idx) => {
      const landCount = state.tiles.filter((t) => t.type === 'land' && t.owner === idx).length;
      const landmarkCount = state.tiles.filter((t) => t.type === 'land' && t.owner === idx && t.isLandmark).length;
      const isActive = idx === state.currentIdx;

      const badges = [];
      if (p.shields > 0) badges.push(`<span class="status-pill shield">🛡️ 면제권 x${p.shields}</span>`);
      if (p.maisanBuffs > 0) badges.push(`<span class="status-pill buff">⛰️ 통행 +${p.maisanBuffs * 20}%</span>`);
      if (p.islandTurns > 0) badges.push(`<span class="status-pill island">⛄ 고립중</span>`);
      if (p.hasShuttle) badges.push(`<span class="status-pill shuttle">🚚 셔틀대기</span>`);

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
            ${badges.length ? `<div class="hud-badges">${badges.join('')}</div>` : ''}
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
      if (token) {
        token.classList.toggle('active-token', p.idx === state.currentIdx);
      }
    });
    positionAllTokens();
  }

  function positionAllTokens() {
    if (!state) return;
    const wrapperRect = el.tokensLayer.getBoundingClientRect();
    if (wrapperRect.width === 0) return;

    // 같은 칸에 있는 말끼리 겹치지 않도록 오프셋 배치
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

  // ================= 3. 게이지 바 루프 & 턴 준비 =================
  function startGaugeLoop() {
    stopGaugeLoop();
    lastFrameTime = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
      lastFrameTime = now;
      // 왕복 속도 (초당 약 145% 이동 -> 쫄깃한 손맛)
      gaugeValue += gaugeDir * 145 * dt;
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

    state.activeTileLanding = player.pos;
    updateBoardTilesUI();
    renderPlayerHuds();
    renderTokens(false);

    el.turnAvatar.innerHTML = player.svg;
    el.turnTitle.textContent = isExtraDoubleTurn
      ? `🔥 ${player.tag} ${player.name} 한 번 더!`
      : `${player.tag} ${player.name}의 차례`;
    el.doubleBadge.classList.toggle('hidden', !isExtraDoubleTurn);
    el.diceSumBubble.classList.add('hidden');

    // 커피부릉 셔틀 대기 상태일 경우 즉시 원하는 칸 선택 모드 진입
    if (player.hasShuttle) {
      player.hasShuttle = false;
      renderPlayerHuds();
      el.turnSubtext.textContent = '🚚 커피부릉 셔틀 발동! 원하는 칸을 터치하세요!';
      setTicker(`🚚 ${player.name}님이 원하는 칸으로 즉시 이동합니다!`);

      const targetTileId = await promptBoardTileSelection(
        state.tiles.filter((t) => t.id !== player.pos).map((t) => t.id),
        '🚚 커피부릉 셔틀! 이동할 칸을 보드판에서 직접 터치하세요!'
      );
      if (!state || state.phase === 'GAME_OVER') return;

      const steps = (targetTileId - player.pos + 16) % 16;
      await movePlayerSteps(player, steps);
      if (!state || state.phase === 'GAME_OVER') return;

      await handleTileArrival(player, player.pos, false);
      if (!state || state.phase === 'GAME_OVER') return;

      advanceToNextPlayer();
      return;
    }

    // 일반 턴 또는 폭설 고립(무인도) 턴
    el.diceControlBox.classList.remove('hidden');
    el.boardSelectPrompt.classList.add('hidden');
    el.rollActionBtn.disabled = false;

    if (player.islandTurns > 0) {
      el.turnSubtext.textContent = '⛄ 폭설 고립 중! 더블이 나오면 즉시 탈출합니다!';
      el.rollActionBtn.textContent = '⛄ 탈출 주사위 STOP!';
      setTicker(`⛄ ${player.name}님 고립 중! 더블을 노려보세요!`);
    } else {
      el.turnSubtext.textContent = '왕복하는 게이지를 원하는 타이밍에 터치해 멈추세요!';
      el.rollActionBtn.textContent = '🎯 타이밍 맞춰 STOP!';
      if (!isExtraDoubleTurn) {
        setTicker(`🎲 ${player.tag} ${player.name}님, 주사위 게이지를 멈춰주세요!`);
      }
    }

    state.phase = 'READY_ROLL';
    startGaugeLoop();
  }

  // 게이지 스톱 & 주사위 굴리기
  async function handleStopAndRoll() {
    if (!state || state.phase !== 'READY_ROLL') return;
    state.phase = 'ROLLING';
    stopGaugeLoop();
    el.rollActionBtn.disabled = true;

    const player = state.players[state.currentIdx];

    // 멈춘 게이지 구간 피드백 연출 (약: 0~27.5 / 중: 27.5~52.5, 75~100 / MAX: 52.5~75)
    let powerZone = 'mid';
    if (gaugeValue >= 52.5 && gaugeValue <= 75) {
      powerZone = 'perfect';
      spawnFloatingText(el.gaugeTrack, '🔥 MAX 파워!', 'special');
    } else if (gaugeValue < 27.5) {
      powerZone = 'low';
      spawnFloatingText(el.gaugeTrack, '🍃 살살 굴리기!', 'plus');
    } else {
      spawnFloatingText(el.gaugeTrack, '⚡ 굿 타이밍!', 'plus');
    }

    // 게이지 존 손맛을 살짝 반영하되 모든 눈금 가능성을 열어둔 주사위 생성
    const rollSingleDie = (zone) => {
      const r = Math.random();
      if (zone === 'low') {
        return r < 0.35 ? Math.floor(Math.random() * 3) + 1 : Math.floor(Math.random() * 6) + 1;
      }
      if (zone === 'perfect') {
        return r < 0.35 ? Math.floor(Math.random() * 3) + 4 : Math.floor(Math.random() * 6) + 1;
      }
      return Math.floor(Math.random() * 6) + 1;
    };

    const d1 = rollSingleDie(powerZone);
    const d2 = rollSingleDie(powerZone);
    const sum = d1 + d2;
    const isDouble = d1 === d2;

    // 주사위 회전 애니메이션
    el.die1.classList.add('rolling');
    el.die2.classList.add('rolling');
    el.doubleBadge.classList.add('hidden');
    el.diceSumBubble.classList.add('hidden');

    for (let i = 0; i < 7; i++) {
      renderDieFace(el.die1, Math.floor(Math.random() * 6) + 1);
      renderDieFace(el.die2, Math.floor(Math.random() * 6) + 1);
      await sleep(65);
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

    await sleep(320);

    // 폭설 고립(무인도) 상태 처리
    if (player.islandTurns > 0) {
      if (isDouble) {
        player.islandTurns = 0;
        renderPlayerHuds();
        setTicker(`🔥 더블(${d1},${d2})! ${player.name}님이 폭설 고립에서 즉시 탈출합니다!`);
        spawnFloatingText(getTileEl(player.pos), '⛄ 탈출 성공!', 'plus');
        await sleep(380);
        // 즉시 탈출하여 주사위 합만큼 이동 (탈출에 더블을 사용했으므로 추가 턴은 없음)
        await movePlayerSteps(player, sum);
        if (!state || state.phase === 'GAME_OVER') return;
        await handleTileArrival(player, player.pos, false);
        if (!state || state.phase === 'GAME_OVER') return;
        advanceToNextPlayer();
        return;
      } else {
        // 1턴 휴식 소모
        player.islandTurns = 0;
        renderPlayerHuds();
        setTicker(`⛄ (${d1},${d2}) 더블 실패! ${player.name}님은 따뜻한 라떼 마시며 이번 턴을 쉽니다.`);
        spawnFloatingText(getTileEl(player.pos), '⛄ 1턴 휴식', 'special');
        await sleep(950);
        advanceToNextPlayer();
        return;
      }
    }

    // 일반 이동
    setTicker(`🎲 ${player.name}: ${d1} + ${d2} = ${sum}칸 이동!${isDouble ? ' (더블!)' : ''}`);
    await movePlayerSteps(player, sum);
    if (!state || state.phase === 'GAME_OVER') return;

    const landedOnIsland = player.pos === 4;
    await handleTileArrival(player, player.pos, isDouble);
    if (!state || state.phase === 'GAME_OVER') return;

    // 더블이고 폭설 고립에 빠지지 않았으며 셔틀 대기 상태가 아니면 한 번 더 굴리기 (최대 연속 2회 제한으로 무한루프 방지)
    if (isDouble && !landedOnIsland && player.islandTurns === 0 && !player.hasShuttle && state.consecutiveDoubles < 2) {
      state.consecutiveDoubles += 1;
      setTicker(`🔥 더블 보너스! ${player.name}님이 주사위를 한 번 더 굴립니다!`);
      await sleep(420);
      prepareTurn(true);
    } else {
      advanceToNextPlayer();
    }
  }

  // ================= 4. 말 바운스 이동 & 출발지 월급 처리 =================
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

      // 0번 출발지를 지나가거나 도착할 때마다 월급 +30만 원 지급
      if (player.pos === 0) {
        player.cash += 30;
        renderPlayerHuds();
        spawnFloatingText(getTileEl(0), '🏁 월급 +30만!', 'plus');
        spawnFloatingText(getPlayerCardEl(player.idx), '+30만', 'plus');
        setTicker(`🏁 ${player.name}님이 출발지를 지나 월급 +30만 원을 받았습니다!`);
      }

      await sleep(205);
    }
    await sleep(140);
  }

  // ================= 5. 도착한 칸 이벤트 처리 =================
  async function handleTileArrival(player, tileId) {
    if (!state || state.phase === 'GAME_OVER') return;
    const tile = state.tiles[tileId];

    switch (tile.type) {
      case 'start': {
        setTicker(`🏁 ${player.name}님이 출발지에 안착했습니다!`);
        await sleep(350);
        break;
      }

      case 'island': {
        player.islandTurns = 1;
        renderPlayerHuds();
        spawnFloatingText(getTileEl(4), '⛄ 폭설 고립!', 'special');
        setTicker(`⛄ 폭설 주의보! ${player.name}님이 무인도에 고립되었습니다. (1턴 휴식)`);
        await showSimpleNoticeModal({
          badge: '코너 이벤트',
          emoji: '⛄',
          title: '폭설 고립 (무인도)',
          desc: '진안 고원에 폭설이 내렸습니다! 다음 1턴 동안 쉬어가며, 더블이 나오면 즉시 탈출합니다.'
        });
        break;
      }

      case 'festival': {
        const myLands = state.tiles.filter((t) => t.type === 'land' && t.owner === player.idx);
        if (myLands.length === 0) {
          setTicker(`🎉 ${player.name}님이 진안고원 축제에 도착했지만 보유한 땅이 없습니다.`);
          spawnFloatingText(getTileEl(8), '보유 땅 없음', 'special');
          await sleep(650);
        } else {
          setTicker(`🎉 진안고원 축제! 통행료를 2배로 올릴 내 땅을 선택하세요!`);
          const chosenTileId = await promptBoardTileSelection(
            myLands.map((t) => t.id),
            '🎉 진안고원 축제! 통행료 2배를 적용할 내 땅을 터치하세요!'
          );
          if (!state || state.phase === 'GAME_OVER') return;

          // 기존 축제 해제 후 선택한 땅에 축제 2배 적용
          state.tiles.forEach((t) => { t.isFestival = false; });
          const targetLand = state.tiles[chosenTileId];
          targetLand.isFestival = true;
          updateBoardTilesUI();
          spawnFloatingText(getTileEl(chosenTileId), '🎉 통행료 x2!', 'special');
          setTicker(`🎉 [${targetLand.name}]에서 축제가 열려 통행료가 ${calculateToll(targetLand)}만 원이 되었습니다!`);
          await sleep(600);
        }
        break;
      }

      case 'shuttle': {
        player.hasShuttle = true;
        renderPlayerHuds();
        spawnFloatingText(getTileEl(11), '🚚 셔틀 예약!', 'plus');
        setTicker(`🚚 커피부릉 셔틀 탑승! 다음 턴에 원하는 칸으로 즉시 이동합니다.`);
        await showSimpleNoticeModal({
          badge: '스페셜 이동',
          emoji: '🚚',
          title: '커피부릉 셔틀 탑승!',
          desc: '다음 내 차례가 시작될 때 주사위 없이 보드판 위 원하는 칸으로 즉시 이동합니다!'
        });
        break;
      }

      case 'tax': {
        const taxAmount = player.cash > 0 ? Math.max(1, Math.round(player.cash * 0.15)) : 0;
        if (taxAmount > 0) {
          player.cash -= taxAmount;
          triggerScreenShake();
          renderPlayerHuds();
          spawnFloatingText(getTileEl(14), `-${taxAmount}만`, 'minus');
          spawnFloatingText(getPlayerCardEl(player.idx), `-${taxAmount}만`, 'minus');
          setTicker(`💸 국세청(진안군청) 세금 징수! ${player.name}님이 보유 현금의 15%(${taxAmount}만 원)를 납부했습니다.`);
        } else {
          setTicker(`💸 보유 현금이 0원이라 징수할 세금이 없습니다!`);
          spawnFloatingText(getTileEl(14), '세금 0원', 'special');
        }
        await sleep(750);
        if (checkAndHandleBankruptcy()) return;
        break;
      }

      case 'chance': {
        await handleChanceCard(player);
        break;
      }

      case 'land': {
        await handleLandTile(player, tile);
        break;
      }
    }
  }

  // ================= 6. 토지 구매 / 내 땅 랜드마크 / 통행료 & 인수 =================
  async function handleLandTile(player, tile) {
    // 1) 빈 땅 도착 시
    if (tile.owner === null) {
      const canBuy = player.cash >= tile.price;
      const buyDecision = await showDecisionModal({
        badge: '빈 땅 도착',
        emoji: tile.emoji,
        title: tile.name,
        desc: canBuy
          ? '땅을 구매하고 기본 건물(🏠)을 바로 세울까요?'
          : '보유 현금이 부족하여 구매할 수 없습니다.',
        rows: [
          ['구매 가격', `${tile.price}만 원`],
          ['기본 통행료', `${tile.price}만 원`],
          ['내 보유 현금', `${player.cash}만 원`]
        ],
        primaryText: canBuy ? `🏠 구매하기 (${tile.price}만)` : '현금 부족',
        primaryDisabled: !canBuy,
        secondaryText: '그냥 지나가기'
      });

      if (buyDecision && canBuy) {
        player.cash -= tile.price;
        tile.owner = player.idx;
        tile.isLandmark = false;
        renderPlayerHuds();
        updateBoardTilesUI();
        spawnFloatingText(getTileEl(tile.id), '🏠 건물 건설!', 'plus');
        spawnFloatingText(getPlayerCardEl(player.idx), `-${tile.price}만`, 'minus');
        setTicker(`🏠 ${player.name}님이 [${tile.name}]을(를) 구매했습니다!`);
        await sleep(450);
      }
      return;
    }

    // 2) 내 땅에 다시 도착 시: 즉시 '랜드마크(인수 불가)'로 업그레이드!
    if (tile.owner === player.idx) {
      if (!tile.isLandmark) {
        tile.isLandmark = true;
        renderPlayerHuds();
        updateBoardTilesUI();
        const newToll = calculateToll(tile);
        spawnFloatingText(getTileEl(tile.id), '👑 랜드마크 완성!', 'special');
        setTicker(`👑 [${tile.name}] 랜드마크 승격! 이제 인수 불가 & 통행료 ${newToll}만 원!`);
        await showSimpleNoticeModal({
          badge: '자동 업그레이드!',
          emoji: '👑',
          title: `${tile.name} 랜드마크 건설!`,
          desc: `내 땅에 다시 방문하여 즉시 랜드마크(인수 불가)로 승격되었습니다! (현재 통행료: ${newToll}만 원)`
        });
      } else {
        setTicker(`👑 든든한 내 랜드마크 [${tile.name}]에서 잠시 쉬어갑니다.`);
        spawnFloatingText(getTileEl(tile.id), '👑 내 랜드마크', 'plus');
        await sleep(450);
      }
      return;
    }

    // 3) 남의 땅 도착 시: 통행료 자동 지불 (면제권 보유 시 자동 방어) + 일반 땅이면 1.5배 즉시 인수 가능
    const owner = state.players[tile.owner];
    const toll = calculateToll(tile);

    if (player.shields > 0) {
      player.shields -= 1;
      renderPlayerHuds();
      spawnFloatingText(getTileEl(tile.id), '🛡️ 통행료 면제!', 'special');
      spawnFloatingText(getPlayerCardEl(player.idx), '🛡️ 방어 성공!', 'plus');
      setTicker(`🛡️ ${player.name}님이 통행료 면제권으로 ${owner.name}님의 통행료 ${toll}만 원을 방어했습니다!`);
      await sleep(750);
    } else {
      // 통행료 자동 지불 (현금이 부족하면 마이너스가 되어 즉시 첫 파산!)
      const actualTransfer = Math.max(0, Math.min(player.cash, toll));
      player.cash -= toll;
      owner.cash += actualTransfer;

      triggerScreenShake();
      renderPlayerHuds();
      spawnFloatingText(getTileEl(tile.id), `💸 -${toll}만`, 'minus');
      spawnFloatingText(getPlayerCardEl(player.idx), `-${toll}만`, 'minus');
      if (actualTransfer > 0) {
        spawnFloatingText(getPlayerCardEl(owner.idx), `+${actualTransfer}만`, 'plus');
      }
      setTicker(`💥 ${player.name}님이 ${owner.name}님에게 [${tile.name}] 통행료 ${toll}만 원을 지불했습니다!`);

      await sleep(800);
      if (checkAndHandleBankruptcy()) return;
    }

    // 생존했고 랜드마크가 아닌 일반 땅이라면 땅값 1.5배로 즉시 인수 기회 제공
    if (!tile.isLandmark) {
      const takeoverCost = calculateTakeoverCost(tile);
      if (player.cash >= takeoverCost) {
        const wantTakeover = await showDecisionModal({
          badge: '일반 땅 인수 찬스',
          emoji: '⚔️',
          title: `${tile.name} 인수하기`,
          desc: `${owner.name}님의 땅을 땅값의 1.5배(${takeoverCost}만 원)로 즉시 인수할까요?`,
          rows: [
            ['인수 비용 (1.5배)', `${takeoverCost}만 원`],
            ['인수 후 내 잔액', `${player.cash - takeoverCost}만 원`]
          ],
          primaryText: `⚔️ 즉시 인수 (${takeoverCost}만)`,
          primaryDisabled: false,
          secondaryText: '포기하기'
        });

        if (wantTakeover) {
          player.cash -= takeoverCost;
          owner.cash += takeoverCost;
          tile.owner = player.idx;
          tile.isFestival = false;
          renderPlayerHuds();
          updateBoardTilesUI();
          spawnFloatingText(getTileEl(tile.id), `⚔️ ${player.tag} 인수!`, 'special');
          spawnFloatingText(getPlayerCardEl(player.idx), `-${takeoverCost}만`, 'minus');
          spawnFloatingText(getPlayerCardEl(owner.idx), `+${takeoverCost}만`, 'plus');
          setTicker(`⚔️ ${player.name}님이 [${tile.name}]을(를) ${takeoverCost}만 원에 전격 인수했습니다!`);
          await sleep(500);
        }
      }
    }
  }

  // ================= 7. 복불복 찬스(황금열쇠) 6종 처리 =================
  async function handleChanceCard(player) {
    state.phase = 'MODAL';
    const card = CHANCE_CARDS[Math.floor(Math.random() * CHANCE_CARDS.length)];

    el.chanceCard.classList.remove('flipped');
    el.chanceResultIcon.textContent = card.icon;
    el.chanceResultTitle.textContent = card.title;
    el.chanceResultDesc.textContent = card.desc;
    el.chanceModal.classList.remove('hidden');

    await sleep(420);
    el.chanceCard.classList.add('flipped');

    await new Promise((resolve) => {
      const onConfirm = () => {
        el.chanceConfirmBtn.removeEventListener('click', onConfirm);
        resolve();
      };
      el.chanceConfirmBtn.addEventListener('click', onConfirm);
    });

    el.chanceModal.classList.add('hidden');
    await sleep(180);

    switch (card.id) {
      case 'bonus': {
        player.cash += 30;
        renderPlayerHuds();
        spawnFloatingText(getTileEl(player.pos), '+30만 당첨!', 'plus');
        spawnFloatingText(getPlayerCardEl(player.idx), '+30만', 'plus');
        setTicker(`💰 보너스 당첨! ${player.name}님이 +30만 원을 획득했습니다!`);
        await sleep(550);
        break;
      }

      case 'shield': {
        player.shields += 1;
        renderPlayerHuds();
        spawnFloatingText(getPlayerCardEl(player.idx), '🛡️ 면제권 획득!', 'special');
        setTicker(`🛡️ ${player.name}님이 [통행료 면제권]을 획득했습니다!`);
        await sleep(500);
        break;
      }

      case 'donate': {
        const myLands = state.tiles.filter((t) => t.type === 'land' && t.owner === player.idx);
        if (myLands.length === 0) {
          spawnFloatingText(getTileEl(player.pos), '기부할 땅 없음 😅', 'special');
          setTicker(`😅 ${player.name}님은 보유한 땅이 없어 강제 기부를 면했습니다!`);
          await sleep(600);
        } else {
          // 가장 비싼 땅 선정 (땅값 기준 내림차순, 동률 시 랜드마크 우선)
          myLands.sort((a, b) => (b.price - a.price) || (Number(b.isLandmark) - Number(a.isLandmark)));
          const bestLand = myLands[0];
          const others = state.players.filter((p) => p.idx !== player.idx);
          const luckyTarget = others[Math.floor(Math.random() * others.length)];

          bestLand.owner = luckyTarget.idx;
          bestLand.isFestival = false;
          renderPlayerHuds();
          updateBoardTilesUI();

          triggerScreenShake();
          spawnFloatingText(getTileEl(bestLand.id), `🎁 ${luckyTarget.tag}에게 기부!`, 'special');
          spawnFloatingText(getPlayerCardEl(luckyTarget.idx), `🎁 ${bestLand.name} 획득!`, 'plus');
          setTicker(`😱 강제 기부! ${player.name}님의 최고가 땅 [${bestLand.name}]이(가) ${luckyTarget.name}님에게 넘어갔습니다!`);
          await sleep(800);
        }
        break;
      }

      case 'go_start': {
        const stepsToStart = (16 - player.pos) % 16 || 16;
        setTicker(`🚀 ${player.name}님이 출발지로 즉시 이동하여 월급 +30만 원을 받습니다!`);
        await movePlayerSteps(player, stepsToStart);
        await sleep(350);
        break;
      }

      case 'dinner_fee': {
        triggerScreenShake();
        state.players.forEach((p) => {
          p.cash -= 15;
          spawnFloatingText(getPlayerCardEl(p.idx), '-15만', 'minus');
        });
        spawnFloatingText(getTileEl(player.pos), '🍻 전원 -15만!', 'minus');
        renderPlayerHuds();
        setTicker('🍻 전체 회식비 각출! 모든 플레이어가 15만 원씩 지불했습니다!');
        await sleep(850);
        if (checkAndHandleBankruptcy()) return;
        break;
      }

      case 'maisan_aura': {
        player.maisanBuffs += 1;
        renderPlayerHuds();
        updateBoardTilesUI();
        spawnFloatingText(getPlayerCardEl(player.idx), '⛰️ 통행료 +20%!', 'special');
        setTicker(`⛰️ 마이산의 기운! ${player.name}님의 모든 땅 통행료가 영구히 +20% 상승했습니다!`);
        await sleep(600);
        break;
      }
    }
  }

  // ================= 8. 보드 칸 직접 선택 & 모달 헬퍼 =================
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
          if (tileEl) {
            tileEl.classList.remove('tile-selectable', 'tile-dimmed');
          }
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

  // ================= 9. 턴 전환 & 첫 파산(즉시 종료) 판정 =================
  function advanceToNextPlayer() {
    if (!state || state.phase === 'GAME_OVER') return;
    state.consecutiveDoubles = 0;
    state.currentIdx = (state.currentIdx + 1) % state.players.length;
    if (state.currentIdx === 0) {
      state.turnCount += 1;
    }
    prepareTurn(false);
  }

  function checkAndHandleBankruptcy() {
    if (!state) return false;
    const bankruptPlayers = state.players.filter((p) => p.cash < 0);
    if (bankruptPlayers.length === 0) return false;

    // 동시에 파산한 경우(전체 회식비 등) 잔액이 가장 적은 플레이어 우선
    bankruptPlayers.sort((a, b) => a.cash - b.cash);
    const loser = bankruptPlayers[0];
    triggerGameOver(loser);
    return true;
  }

  function triggerGameOver(loser) {
    state.phase = 'GAME_OVER';
    stopGaugeLoop();
    el.rollActionBtn.disabled = true;
    setTicker(`🎉 게임 종료! 첫 파산자 [${loser.tag} ${loser.name}]님이 오늘의 내기 당첨!`);

    // 영수증 데이터 세팅
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    el.receiptDate.textContent = `${now.getFullYear()}.${pad(now.getMonth() + 1)}.${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
    el.receiptTurns.textContent = `총 ${state.turnCount} 턴`;
    el.receiptBetItem.textContent = state.betTitle;
    el.receiptLoserAvatar.innerHTML = loser.svg;
    el.receiptLoserName.textContent = `${loser.tag} ${loser.name}`;
    el.receiptLoserCash.textContent = `최종 현금: ${formatMoney(loser.cash)} (첫 파산!)`;
    el.receiptPayerShort.textContent = `${loser.tag} ${loser.name}`;

    // 생존자 순위 (총자산 순)
    const survivors = state.players
      .filter((p) => p.idx !== loser.idx)
      .map((p) => ({
        ...p,
        totalAssets: calculateTotalAssets(p.idx)
      }))
      .sort((a, b) => b.totalAssets - a.totalAssets);

    el.receiptStandings.innerHTML = survivors
      .map((s, rankIdx) => `
        <div class="standing-row ${rankIdx === 0 ? 'winner' : ''}">
          <span>${rankIdx === 0 ? '🏆 ' : '☕ '}${s.tag} ${s.name}</span>
          <span>현금 ${s.cash}만 (총자산 ${s.totalAssets}만)</span>
        </div>
      `)
      .join('');

    startConfetti();
    el.receiptModal.classList.remove('hidden');
  }

  // ================= 10. 축하 폭죽(Confetti) 파티클 엔진 =================
  function startConfetti() {
    stopConfetti();
    const canvas = el.confettiCanvas;
    const ctx = canvas.getContext('2d');
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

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
    if (ctx) {
      ctx.clearRect(0, 0, el.confettiCanvas.width, el.confettiCanvas.height);
    }
  }

  // ================= 11. 전역 이벤트 바인딩 =================
  function bindGameEvents() {
    const onGaugeStopTrigger = (e) => {
      if (state && state.phase === 'READY_ROLL') {
        e.preventDefault();
        handleStopAndRoll();
      }
    };

    el.rollActionBtn.addEventListener('pointerdown', onGaugeStopTrigger);
    el.gaugeTrack.addEventListener('pointerdown', onGaugeStopTrigger);

    window.addEventListener('keydown', (e) => {
      if ((e.code === 'Space' || e.code === 'Enter') && state && state.phase === 'READY_ROLL') {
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

    // 로비 복귀 확인 모달
    el.backToLobbyBtn.addEventListener('click', () => {
      el.confirmModal.classList.remove('hidden');
    });
    el.cancelLeaveBtn.addEventListener('click', () => {
      el.confirmModal.classList.add('hidden');
    });
    el.confirmLeaveBtn.addEventListener('click', () => {
      stopGaugeLoop();
      stopConfetti();
      state = null;
      el.confirmModal.classList.add('hidden');
      el.gameScreen.classList.remove('active');
      el.lobbyScreen.classList.add('active');
    });

    // 영수증 버튼들
    el.restartSameBtn.addEventListener('click', () => {
      startNewGame();
    });

    el.goLobbyFromReceiptBtn.addEventListener('click', () => {
      stopConfetti();
      state = null;
      el.receiptModal.classList.add('hidden');
      el.gameScreen.classList.remove('active');
      el.lobbyScreen.classList.add('active');
    });
  }

  // ================= 부트스트랩 =================
  function init() {
    initDicePips();
    renderLobbyPlayerSetup();
    bindLobbyEvents();
    bindGameEvents();
  }

  init();
})();
