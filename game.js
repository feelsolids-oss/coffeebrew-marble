/**
 * ☕ 커피브루마블 (Coffee Brew Marble)
 * - 모바일(100dvh 세로) & 태블릿(가로/세로) 1화면 반응형 UI 에디션
 * - 오리지널 클린 밸런스 룰 + 클린 찬스카드 8종 + Supabase(marble_rooms) 실시간 멀티플레이
 */

(() => {
  'use strict';

  // ================= 귀여운 SD 미니 아이콘 / 아바타 6종 (전원 100% 동일 스펙) =================
  const CHARACTERS = [
    {
      id: 'squirrel',
      name: '힙망이',
      svg: `<svg viewBox="0 0 64 64" width="1em" height="1em" style="display:block">
        <circle cx="16" cy="18" r="10" fill="#C67A43"/>
        <circle cx="48" cy="18" r="10" fill="#C67A43"/>
        <circle cx="16" cy="18" r="5.5" fill="#FAD2B0"/>
        <circle cx="48" cy="18" r="5.5" fill="#FAD2B0"/>
        <ellipse cx="32" cy="36" rx="22" ry="20" fill="#DF8F52"/>
        <ellipse cx="32" cy="41" rx="15" ry="13" fill="#FFF4E6"/>
        <path d="M19 18 Q32 7 45 18 Z" fill="#6B4226"/>
        <circle cx="24" cy="34" r="3.2" fill="#2D1B12"/>
        <circle cx="40" cy="34" r="3.2" fill="#2D1B12"/>
        <circle cx="25" cy="33" r="1.1" fill="#FFF"/>
        <circle cx="41" cy="33" r="1.1" fill="#FFF"/>
        <ellipse cx="18" cy="39" rx="4" ry="2.4" fill="#FF8E85" opacity="0.8"/>
        <ellipse cx="46" cy="39" rx="4" ry="2.4" fill="#FF8E85" opacity="0.8"/>
        <ellipse cx="32" cy="38" rx="3" ry="2.2" fill="#522E18"/>
        <path d="M28 43 Q32 47 36 43" stroke="#522E18" stroke-width="2.3" fill="none" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'cup',
      name: '라떼컵',
      svg: `<svg viewBox="0 0 64 64" width="1em" height="1em" style="display:block">
        <path d="M46 25 H52 A7 7 0 0 1 52 39 H45" fill="none" stroke="#FF8A78" stroke-width="5" stroke-linecap="round"/>
        <path d="M14 20 H48 V36 A17 17 0 0 1 31 53 H31 A17 17 0 0 1 14 36 Z" fill="#FFFDF9" stroke="#E5CFC0" stroke-width="2.5"/>
        <ellipse cx="31" cy="20" rx="17" ry="6" fill="#D89A6C"/>
        <path d="M27 19 C27 17 31 17 31 19 C31 17 35 17 35 19 C35 22 31 24 31 24 C31 24 27 22 27 19 Z" fill="#FFF7EE"/>
        <circle cx="24" cy="35" r="2.8" fill="#3D281D"/>
        <circle cx="38" cy="35" r="2.8" fill="#3D281D"/>
        <ellipse cx="19.5" cy="39" rx="3.4" ry="2" fill="#FF968A" opacity="0.8"/>
        <ellipse cx="42.5" cy="39" rx="3.4" ry="2" fill="#FF968A" opacity="0.8"/>
        <path d="M27.5 40 Q31 43.5 34.5 40" stroke="#3D281D" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'bean',
      name: '원두알',
      svg: `<svg viewBox="0 0 64 64" width="1em" height="1em" style="display:block">
        <ellipse cx="32" cy="34" rx="20" ry="23" transform="rotate(-10 32 34)" fill="#7A482A"/>
        <path d="M31 12 Q25 25 33 34 Q39 43 31 56" stroke="#4B2814" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <circle cx="23" cy="32" r="3" fill="#FFF"/>
        <circle cx="41" cy="30" r="3" fill="#FFF"/>
        <circle cx="23.5" cy="32" r="1.8" fill="#23120A"/>
        <circle cx="41.5" cy="30" r="1.8" fill="#23120A"/>
        <ellipse cx="18" cy="37" rx="3.5" ry="2.1" fill="#FF8E85" opacity="0.85"/>
        <ellipse cx="45" cy="35" rx="3.5" ry="2.1" fill="#FF8E85" opacity="0.85"/>
        <path d="M28 40 Q32.5 43.5 36.5 39" stroke="#FFEAD9" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'pot',
      name: '브루포트',
      svg: `<svg viewBox="0 0 64 64" width="1em" height="1em" style="display:block">
        <path d="M12 38 Q6 32 10 24" fill="none" stroke="#5EC6A6" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M47 26 L55 29" stroke="#3BA383" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="31" cy="14" r="4" fill="#F8C646"/>
        <path d="M20 18 H42 L47 46 A8 8 0 0 1 39 54 H23 A8 8 0 0 1 15 46 Z" fill="#6FD4B5" stroke="#3BA383" stroke-width="2.2"/>
        <rect x="19" y="16" width="24" height="5" rx="2.5" fill="#3BA383"/>
        <circle cx="25" cy="35" r="2.8" fill="#233831"/>
        <circle cx="37" cy="35" r="2.8" fill="#233831"/>
        <ellipse cx="20.5" cy="39.5" rx="3.2" ry="2" fill="#FF968A" opacity="0.85"/>
        <ellipse cx="41.5" cy="39.5" rx="3.2" ry="2" fill="#FF968A" opacity="0.85"/>
        <path d="M28 41 Q31 44 34 41" stroke="#233831" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'boar',
      name: '흑돼지',
      svg: `<svg viewBox="0 0 64 64" width="1em" height="1em" style="display:block">
        <polygon points="11,24 16,9 26,18" fill="#46414A"/>
        <polygon points="53,24 48,9 38,18" fill="#46414A"/>
        <ellipse cx="32" cy="36" rx="22" ry="19.5" fill="#524C57"/>
        <circle cx="23" cy="31" r="3.1" fill="#FFF"/>
        <circle cx="41" cy="31" r="3.1" fill="#FFF"/>
        <circle cx="23.5" cy="31" r="1.9" fill="#1E1B20"/>
        <circle cx="40.5" cy="31" r="1.9" fill="#1E1B20"/>
        <ellipse cx="16.5" cy="38" rx="3.8" ry="2.3" fill="#FF8B99" opacity="0.75"/>
        <ellipse cx="47.5" cy="38" rx="3.8" ry="2.3" fill="#FF8B99" opacity="0.75"/>
        <ellipse cx="32" cy="40" rx="9" ry="6.4" fill="#FFA6B2"/>
        <ellipse cx="29" cy="40" rx="1.8" ry="2.6" fill="#6E2E37"/>
        <ellipse cx="35" cy="40" rx="1.8" ry="2.6" fill="#6E2E37"/>
      </svg>`
    },
    {
      id: 'ginseng',
      name: '홍삼군',
      svg: `<svg viewBox="0 0 64 64" width="1em" height="1em" style="display:block">
        <ellipse cx="32" cy="11" rx="4.2" ry="7" fill="#38B26F"/>
        <ellipse cx="23.5" cy="14" rx="3.8" ry="6" transform="rotate(-30 23.5 14)" fill="#4ECA86"/>
        <ellipse cx="40.5" cy="14" rx="3.8" ry="6" transform="rotate(30 40.5 14)" fill="#4ECA86"/>
        <path d="M17 34 Q17 19 32 19 Q47 19 47 34 Q47 50 38.5 54 L35.5 57 L32 52.5 L28.5 57 L25.5 54 Q17 50 17 34 Z" fill="#EB5A4E"/>
        <circle cx="25.5" cy="35" r="2.9" fill="#2B110E"/>
        <circle cx="38.5" cy="35" r="2.9" fill="#2B110E"/>
        <ellipse cx="20" cy="39.5" rx="3.3" ry="2" fill="#FFACA6" opacity="0.9"/>
        <ellipse cx="44" cy="39.5" rx="3.3" ry="2" fill="#FFACA6" opacity="0.9"/>
        <path d="M28 42 Q32 45.8 36 42" stroke="#FFF4F2" stroke-width="2.3" fill="none" stroke-linecap="round"/>
      </svg>`
    }
  ];

  // 선명한 플레이어 고유 컬러 & 파스텔 바닥 톤 (1P 블루 / 2P 레드 / 3P 그린 / 4P 옐로우)
  const PLAYER_THEMES = [
    { color: '#2563eb', soft: '#bfdbfe', label: '1P' },
    { color: '#ef4444', soft: '#fecaca', label: '2P' },
    { color: '#16a34a', soft: '#bbf7d0', label: '3P' },
    { color: '#eab308', soft: '#fef08a', label: '4P' }
  ];

  // ================= 4개 컬러 라인 & 관광지 3곳 & 24칸(7x7 사각 루프) 보드 데이터 =================
  const COLOR_LINES = [
    { id: 1, name: '1라인 · 진안특산물', short: '1라인', tileIds: [1, 2, 4] },
    { id: 2, name: '2라인 · 고원명소', short: '2라인', tileIds: [7, 9, 10] },
    { id: 3, name: '3라인 · 힐링·시장', short: '3라인', tileIds: [13, 15, 16] },
    { id: 4, name: '4라인 · 브루브랜드', short: '4라인', tileIds: [19, 21, 22] }
  ];

  const TOURIST_TILE_IDS = [5, 11, 17, 23];
  const BOARD_SIDES = [
    { name: '1번 변', tileIds: [1, 2, 4, 5] },
    { name: '2번 변', tileIds: [7, 9, 10, 11] },
    { name: '3번 변', tileIds: [13, 15, 16] },
    { name: '4번 변', tileIds: [19, 21, 22, 23] }
  ];
  const SHUTTLE_TILE_ID = 3;
  const ISLAND_TILE_ID = 6;
  const START_CASH = 100;
  const START_SALARY = 14;
  const SHIELD_DUP_BONUS = 10;
  const REST_BONUS = 5;
  const ISLAND_BAIL = 18;
  const MAX_SHIELDS = 1;
  const TAKEOVER_MULT = 1.4;
  const FORCED_SALE_RATE = 0.65;
  const DEBT_SALE_RATE = 0.65;

  const RAW_BOARD_TEMPLATE = [
    {
      id: 0, row: 7, col: 1, type: 'start', emoji: '🏁',
      shortName: '출발', name: '출발점 · 진안고원 관문', corner: true,
      category: '특별이벤트',
      description: `청정 진안고원 여행이 시작되는 출발 관문입니다. 한 바퀴를 돌아 지나가거나 도착할 때마다 원두 보너스 +${START_SALARY}만 원을 받습니다.`
    },
    {
      id: 1, row: 6, col: 1, type: 'land', emoji: '🍎',
      shortName: '사과밭', name: '진안 고원 사과밭', price: 10, line: 1, isTourist: false,
      category: '특산물',
      description: '해발 400m 이상 진안 고원의 큰 일교차와 풍부한 가을 햇살이 키워낸 명품 꿀사과 산지입니다. 과육이 단단하고 아삭하며 새콤달콤한 과즙이 가득해 진안 대표 과일로 사랑받습니다.'
    },
    {
      id: 2, row: 5, col: 1, type: 'land', emoji: '🍉',
      shortName: '수박밭', name: '진안 고원 수박밭', price: 11, line: 1, isTourist: false,
      category: '특산물',
      description: '서늘한 고랭지 기후에서 자라 한여름에도 당도가 뛰어나고 아삭함이 살아있는 고원 수박 단지입니다. 매년 여름 동향면 일대에서는 시원한 진안고원 수박축제가 펼쳐집니다.'
    },
    {
      id: 3, row: 4, col: 1, type: 'shuttle', emoji: '🚚',
      shortName: '부릉출장', name: '커피부릉 출장 (세계여행)',
      category: '특별이벤트',
      description: '진안 전역으로 스페셜티 커피 케이터링을 떠나는 커피부릉 출장 거점입니다! 도착 시 출장이 접수되며, 다음 내 턴에 주사위를 굴리는 대신 원하는 칸을 직접 클릭해 즉시 이동합니다.'
    },
    {
      id: 4, row: 3, col: 1, type: 'land', emoji: '🐷',
      shortName: '흑돼지촌', name: '진안 흑돼지·인삼촌', price: 12, line: 1, isTourist: false,
      category: '특산물',
      description: '대한민국 유일 홍삼한방특구 진안의 6년근 인삼·홍삼과 쫄깃한 고원 흑돼지(깜돈)를 함께 즐기는 특산 미식촌입니다. 참숯에 구운 흑돼지와 진한 인삼 향이 여행의 활력을 더해줍니다.'
    },
    {
      id: 5, row: 2, col: 1, type: 'land', emoji: '🌊',
      shortName: '용담댐', name: '용담댐 호반 · 관광지', price: 16, line: null, isTourist: true,
      category: '관광명소',
      description: '금강 상류를 막아 탄생한 국내 다섯 번째 규모의 아름다운 인공 호수입니다. 물안개 피어오르는 호반 드라이브길과 용담호 조각공원이 어우러진 인수 불가 핵심 관광지입니다.'
    },
    {
      id: 6, row: 1, col: 1, type: 'island', emoji: '⛄',
      shortName: '폭설고립', name: '고원 폭설 고립지 (무인도)', corner: true,
      category: '특별이벤트',
      description: `겨울 진안 고원의 함박눈에 잠시 발이 묶인 설경 대피소입니다. 다음 턴 시작 시 탈출 비용(${ISLAND_BAIL}만 원) 지불 후 즉시 이동하거나 주사위 더블 탈출에 도전할 수 있습니다.`
    },
    {
      id: 7, row: 1, col: 2, type: 'land', emoji: '🌉',
      shortName: '구봉산', name: '구봉산 출렁다리', price: 14, line: 2, isTourist: false,
      category: '관광명소',
      description: '아홉 개의 뾰족한 봉우리가 병풍처럼 솟은 구봉산 중턱을 잇는 100m 무주탑 출렁다리입니다. 다리 위에서 바라보는 진안 고원의 첩첩산중 파노라마가 아찔한 감동을 선사합니다.'
    },
    {
      id: 8, row: 1, col: 3, type: 'chance', emoji: '🗝️',
      shortName: '황금열쇠', name: '복불복 황금열쇠', corner: false,
      category: '특별이벤트',
      description: '예측 불허의 행운과 전략 변수가 담긴 황금열쇠 칸입니다. 지원금, 통행료 면제권, 도시 체인지, 세금·유지비 등 12종의 찬스카드 중 1장이 즉시 발동됩니다!'
    },
    {
      id: 9, row: 1, col: 4, type: 'land', emoji: '🌲',
      shortName: '메타길', name: '부귀 메타세콰이어길', price: 16, line: 2, isTourist: false,
      category: '관광명소',
      description: '수많은 영화와 드라마 촬영지로 사랑받는 약 1.5km의 아름드리 메타세콰이어 가로수길입니다. 초록빛 여름 터널부터 가을 황금 단풍까지 걷기만 해도 화보 같은 풍경이 펼쳐집니다.'
    },
    {
      id: 10, row: 1, col: 5, type: 'land', emoji: '🏔️',
      shortName: '운장산', name: '운장산 구름정원', price: 18, line: 2, isTourist: false,
      category: '관광명소',
      description: '해발 1,126m 호남의 지붕 운장산과 맑은 갈거계곡을 품은 천혜의 고산 명소입니다. 운해가 발아래 펼쳐지는 구름정원 산행 코스로 사계절 등산객의 사랑을 받습니다.'
    },
    {
      id: 11, row: 1, col: 6, type: 'land', emoji: '⛰️',
      shortName: '마이산', name: '마이산 탑영제 · 관광지', price: 18, line: null, isTourist: true,
      category: '관광명소',
      description: '말의 두 귀를 닮은 세계적 역암 봉우리 마이산과 신비로운 돌탑군이 호수 수면에 그대로 비치는 절경입니다. 봄 벚꽃과 가을 단풍 반영이 유명한 진안 대표 인수 불가 관광지입니다.'
    },
    {
      id: 12, row: 1, col: 7, type: 'festival', emoji: '🎉',
      shortName: '축제개최', name: '진안 축제 개최', corner: true,
      category: '특별이벤트',
      description: '진안 고원을 뜨겁게 달구는 문화관광 축제 개최 칸입니다! 도착 시 내 땅(일반·관광지) 1곳의 통행료를 2배(x2)로 올리며, 같은 땅에 중복 개최 시 최대 4배(x4)까지 상승합니다.'
    },
    {
      id: 13, row: 2, col: 7, type: 'land', emoji: '🌳',
      shortName: '데미샘', name: '데미샘 자연휴양림', price: 20, line: 3, isTourist: false,
      category: '관광명소',
      description: '천상데미 봉우리 아래 솟아나는 섬진강 첫물 발원지 데미샘을 품은 고요한 산림 휴양림입니다. 울창한 잣나무·편백 숲길을 걸으며 맑은 피톤치드 산림욕을 만끽할 수 있습니다.'
    },
    {
      id: 14, row: 3, col: 7, type: 'rest', emoji: '🛋️',
      shortName: '고원쉼터', name: '고원 숲속 카페쉼터',
      category: '특별이벤트',
      description: `솔바람 불어오는 진안 숲길 벤치에서 따뜻한 드립 커피 한 잔과 함께 쉬어가는 쉼터입니다. 도착하는 플레이어에게 소소한 여행 용돈 +${REST_BONUS}만 원을 드립니다.`
    },
    {
      id: 15, row: 4, col: 7, type: 'land', emoji: '🏮',
      shortName: '고원시장', name: '진안고원시장', price: 21, line: 3, isTourist: false,
      category: '로컬맛집·카페',
      description: '매월 4일·9일 오일장의 정겨운 활기와 푸짐한 인심이 넘치는 진안 대표 전통시장입니다. 뜨끈한 순대국밥과 메밀전, 갓 수확한 수삼·산나물 등 고원 별미가 가득합니다.'
    },
    {
      id: 16, row: 5, col: 7, type: 'land', emoji: '🔥',
      shortName: '로스팅랩', name: '브루 로스팅랩', price: 22, line: 3, isTourist: false,
      category: '로컬맛집·카페',
      description: '엄선한 세계 각지 생두를 진안 고원의 기압과 습도에 맞춰 정교하게 볶아내는 커피브루의 로스팅 연구소입니다. 원두 본연의 화사한 향미와 깊은 단맛이 이곳에서 완성됩니다.'
    },
    {
      id: 17, row: 6, col: 7, type: 'land', emoji: '🏞️',
      shortName: '운일암', name: '운일암반일암 · 관광지', price: 20, line: null, isTourist: true,
      category: '관광명소',
      description: '구름만 오가던 깎아지른 기암절벽과 맑은 옥빛 계곡물이 빚어낸 진안 제1의 협곡 비경입니다. 절벽 위 구름다리와 화강암 반석이 어우러진 진안 4대 절대 소유(인수 불가) 관광지입니다.'
    },
    {
      id: 18, row: 7, col: 7, type: 'chance', emoji: '🗝️',
      shortName: '황금열쇠', name: '복불복 황금열쇠', corner: true,
      category: '특별이벤트',
      description: '승부의 흐름을 단숨에 뒤집는 코너 황금열쇠 칸입니다! 덱에서 카드를 뽑아 역전 찬스를 노려보세요.'
    },
    {
      id: 19, row: 7, col: 6, type: 'land', emoji: '🥪',
      shortName: '레이어스', name: '브루레이어스', price: 24, line: 4, isTourist: false,
      category: '로컬맛집·카페',
      description: '진안 로컬 식재료의 신선함을 겹겹이 쌓아 올린 수제 브런치와 시그니처 디저트를 선보이는 플래그십 카페입니다. 감각적인 공간에서 여유로운 브런치 타임을 즐길 수 있습니다.'
    },
    {
      id: 20, row: 7, col: 5, type: 'rest', emoji: '🛋️',
      shortName: '브루쉼터', name: '브루 라운지 쉼터',
      category: '특별이벤트',
      description: `은은한 원두 향기와 음악이 흐르는 커피브루 라운지 소파 쉼터입니다. 도착하면 달콤한 휴식 보너스 +${REST_BONUS}만 원을 받습니다.`
    },
    {
      id: 21, row: 7, col: 4, type: 'land', emoji: '🥐',
      shortName: '베이커리', name: '브루 베이커리', price: 26, line: 4, isTourist: false,
      category: '로컬맛집·카페',
      description: '매일 아침 고소한 프랑스산 버터 향과 함께 겉바속촉 크루아상·수제 빵을 구워내는 베이커리 라운지입니다. 스페셜티 아메리카노와 갓 구운 페이스트리의 페어링이 일품입니다.'
    },
    {
      id: 22, row: 7, col: 3, type: 'land', emoji: '☕',
      shortName: '커피브루', name: '커피브루 본점', price: 28, line: 4, isTourist: false,
      category: '로컬맛집·카페',
      description: '진안 고원의 자연과 스페셜티 커피 문화를 잇는 커피브루의 최고가 시그니처 플래그십 본점입니다. 4차 랜드마크 타워가 세워지면 단숨에 승부를 결정짓는 핵심 요충지입니다.'
    },
    {
      id: 23, row: 7, col: 2, type: 'land', emoji: '♨️',
      shortName: '홍삼스파', name: '진안홍삼스파 · 관광지', price: 22, line: null, isTourist: true,
      category: '관광명소',
      description: '진안 홍삼 한방 테라피와 마이산 봉우리가 정면으로 보이는 옥상 노천탕(아쿠아존)을 갖춘 힐링 명소입니다. 한 번 점령하면 상대가 절대 인수할 수 없는 진안 4대 관광지 거점입니다.'
    }
  ];

  const BOARD_TEMPLATE = RAW_BOARD_TEMPLATE.map((t) => ({
    ...t,
    story: t.description
  }));
  const BOARD_SIZE = BOARD_TEMPLATE.length;

  // 클린 찬스카드 8종
  const CHANCE_CARDS = [
    {
      id: 'bonus',
      icon: '💰',
      title: '진안군 지원금!',
      desc: `진안군 여행 지원금 당첨! 즉시 +${START_SALARY}만 원을 수령합니다.`
    },
    {
      id: 'free_pass',
      icon: '🛡️',
      title: '통행료 면제권!',
      desc: `상대 땅 도착 시 직접 선택해 통행료 1회를 면제받습니다! (최대 1장 · 중복 시 +${SHIELD_DUP_BONUS}만 원 대체 보상)`
    },
    {
      id: 'city_change',
      icon: '🔄',
      title: '도시 체인지!',
      desc: '내 일반 땅 1개와 상대방의 일반 땅 1개를 맞교환합니다! (교환 불가 시 +12만 원)'
    },
    {
      id: 'forced_sale',
      icon: '🏦',
      title: '강제 매각!',
      desc: '내 땅 중 1곳을 선택해 은행에 원가의 65%를 받고 즉시 현금화합니다.'
    },
    {
      id: 'hold_festival',
      icon: '🎉',
      title: '진안 축제 개최!',
      desc: '내 땅(일반·관광지) 1곳에 축제를 열어 통행료를 x2배(중복 개최 시 최대 x4배)로 올립니다!'
    },
    {
      id: 'go_start',
      icon: '🏁',
      title: '출발지로 이동!',
      desc: `출발 칸으로 즉시 이동하며 한 바퀴 보너스 +${START_SALARY}만 원을 수령합니다!`
    },
    {
      id: 'go_island',
      icon: '⛄',
      title: '폭설 고립 이동!',
      desc: `갑작스러운 폭설 주의보! 폭설 고립 칸으로 이동합니다. (다음 턴 보석금 ${ISLAND_BAIL}만/더블 선택)`
    },
    {
      id: 'fair_dinner',
      icon: '🍻',
      title: '상생 회식비!',
      desc: '현재 총자산 1등 플레이어가 나머지 플레이어들에게 각 최대 12만 원씩 회식비를 쏩니다!'
    },
    {
      id: 'jump',
      icon: '🚀',
      title: '원하는 곳으로 점프!',
      desc: `빈 땅 또는 내 땅 1곳을 골라 즉시 이동합니다! (출발지 경유 시 +${START_SALARY}만)`
    },
    {
      id: 'festival_time',
      icon: '🎊',
      title: '페스티벌 타임!',
      desc: '지금부터 한 바퀴(전원 1턴씩) 동안 모든 통행료가 1.5배로 상승합니다!'
    },
    {
      id: 'emergency_fund',
      icon: '🚑',
      title: '긴급 자금 지원!',
      desc: '총자산 최하위 플레이어라면 구제 자금 +15만 원! (그 외 +8만 원)'
    },
    {
      id: 'maintenance',
      icon: '🧾',
      title: '세금·유지비 청구!',
      desc: '보유 건물·관광지 규모에 비례한 유지비(단계당 4만 원, 최소 10만 원)를 납부합니다.'
    }
  ];

  // 덱 소진 시 자동 셔플되는 찬스 덱 (카드 순서는 기기별 로컬 보관, 효과 결과만 서버 동기화)
  let chanceDeck = [];
  let lastReceiptText = '';
  async function shareReceiptResult() {
    const text = lastReceiptText || '커피브루마블 결과';
    try {
      if (navigator.share) {
        await navigator.share({ title: '커피브루 내기 영수증', text });
        return;
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
    try {
      await navigator.clipboard.writeText(text);
      showToast('📋 결과가 복사되었습니다!');
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (_e) { ok = false; }
      document.body.removeChild(ta);
      showToast(ok ? '📋 결과가 복사되었습니다!' : '⚠️ 복사에 실패했습니다.');
    }
  }
  function drawChanceCard() {
    if (!Array.isArray(chanceDeck) || chanceDeck.length === 0) {
      chanceDeck = CHANCE_CARDS.slice();
      for (let i = chanceDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [chanceDeck[i], chanceDeck[j]] = [chanceDeck[j], chanceDeck[i]];
      }
    }
    return chanceDeck.pop();
  }

  const DIE_PIPS = {
    1: [4],
    2: [2, 6],
    3: [2, 4, 6],
    4: [0, 2, 6, 8],
    5: [0, 2, 4, 6, 8],
    6: [0, 2, 3, 5, 6, 8]
  };

  // ================= Web Audio 귀여운 보드게임 효과음 신디사이저 =================
  const SOUND_STORAGE_KEY = 'coffeebrew_sound_enabled_v1';
  let soundEnabled = true;
  try {
    const savedSnd = localStorage.getItem(SOUND_STORAGE_KEY);
    if (savedSnd !== null) soundEnabled = savedSnd === '1';
  } catch (_) {}

  let audioCtx = null;

  function ensureAudioCtx() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration = 0.09, type = 'sine', gainVal = 0.08, delay = 0) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.01);
    } catch (_) {}
  }

  function playSfx(kind) {
    if (!soundEnabled) return;
    switch (kind) {
      case 'tap':
        playTone(580, 0.06, 'triangle', 0.07);
        break;
      case 'step':
        playTone(480, 0.055, 'sine', 0.06);
        playTone(680, 0.05, 'sine', 0.05, 0.03);
        break;
      case 'buy':
        playTone(523.25, 0.09, 'triangle', 0.08);
        playTone(659.25, 0.12, 'triangle', 0.08, 0.07);
        break;
      case 'landmark':
        // 밝은 팡파르 코드 (C-E-G 동시 + 상승 하이 C)
        [523.25, 659.25, 783.99].forEach((f) => playTone(f, 0.42, 'triangle', 0.07));
        playTone(1046.5, 0.3, 'triangle', 0.08, 0.2);
        playTone(1318.5, 0.34, 'triangle', 0.07, 0.3);
        break;
      case 'pay':
        playTone(300, 0.12, 'sawtooth', 0.06);
        playTone(210, 0.16, 'sawtooth', 0.06, 0.09);
        break;
      case 'bankrupt':
        playTone(196, 0.28, 'sawtooth', 0.08);
        playTone(147, 0.32, 'sawtooth', 0.08, 0.2);
        playTone(98, 0.5, 'sawtooth', 0.09, 0.42);
        break;
      case 'roll':
        for (let i = 0; i < 6; i++) {
          playTone(260 + (i % 3) * 90, 0.04, 'square', 0.035, i * 0.055);
        }
        break;
      case 'chance':
        // 반짝이는 스윕
        [660, 784, 988, 1175, 1568].forEach((f, i) => playTone(f, 0.1, 'sine', 0.06, i * 0.05));
        break;
      case 'warn':
        [880, 659.25, 880, 1046.5].forEach((f, idx) => {
          playTone(f, 0.11, 'sawtooth', 0.075, idx * 0.085);
        });
        break;
      case 'win':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
          playTone(f, 0.16, 'triangle', 0.09, idx * 0.09);
        });
        break;
    }
  }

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

  // ================= 단일 표준 게임 모드 & 직접 방문 해금 헬퍼 =================
  function normalizeGameMode() {
    return 'standard';
  }

  function getPlayerVisitCount(tile, playerIdx) {
    if (!tile) return 0;
    if (Array.isArray(tile.visitsByPlayer) && playerIdx !== null && playerIdx !== undefined) {
      return Math.max(0, Number(tile.visitsByPlayer[playerIdx]) || 0);
    }
    return Math.max(0, Number(tile.visits) || 0);
  }

  function incrementDirectVisit(tile, playerIdx) {
    if (!tile || playerIdx === null || playerIdx === undefined) return 0;
    if (!Array.isArray(tile.visitsByPlayer)) {
      tile.visitsByPlayer = [0, 0, 0, 0];
    }
    tile.visitsByPlayer[playerIdx] = Math.max(0, Number(tile.visitsByPlayer[playerIdx]) || 0) + 1;
    tile.visits = tile.visitsByPlayer[playerIdx];
    return tile.visitsByPlayer[playerIdx];
  }

  // 방문 횟수 기반 빠른 해금 상한선: 1회→Lv.2(1~2차 해금), 2회→Lv.3, 3회 이상→Lv.4 랜드마크
  function getUnlockedLevel(tile, playerIdx = null) {
    const v = playerIdx !== null && playerIdx !== undefined
      ? getPlayerVisitCount(tile, playerIdx)
      : Math.max(0, Number(tile && tile.visits) || 0);
    if (v <= 0) return 0;
    if (v === 1) return 2;
    if (v === 2) return 3;
    return 4;
  }

  function stageLabelShort(lv) {
    return lv >= 4 ? 'Lv.4 랜드마크' : `Lv.${lv}`;
  }

  function buildUnlockInfoHtml(visits, unlocked, nextBuildLv, isFirstBuy = false) {
    const nextUnlock = unlocked >= 4
      ? '🎉 Lv.4 랜드마크까지 전체 해금 완료!'
      : `🔓 직접 방문 ${visits + 1}회차에 ${stageLabelShort(unlocked + 1)} 해금`;
    const stepRule = isFirstBuy
      ? `🏗️ 첫 매입 해금: <b>최대 ${stageLabelShort(nextBuildLv)}</b> 선택 가능`
      : `🏗️ 재방문 증축: <b>1단계 상승 (${stageLabelShort(nextBuildLv)})</b>`;
    return `<span>📍 직접 방문 <b>${visits}회</b> · 해금 상한 <b>${stageLabelShort(unlocked)}</b></span><span>${stepRule} · ${nextUnlock}</span>`;
  }

  // ================= 로비 설정 상태 =================
  const lobbyConfig = {
    mode: 'local',
    gameMode: 'speed',
    onlineGameMode: 'speed',
    onlineSubtab: 'create',
    selectedBet: '☕ 아메리카노 쏘기',
    playerCount: 3,
    slots: [
      { charId: 'squirrel', customName: '' },
      { charId: 'cup', customName: '' },
      { charId: 'bean', customName: '' },
      { charId: 'pot', customName: '' }
    ],
    onlineBet: '☕ 아메리카노 쏘기',
    onlineMaxPlayers: 4,
    hostCharId: 'squirrel',
    hostCustomName: '',
    guestCharId: 'cup',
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
    roomMeta: null,
    version: 0,
    lastFxSeq: 0,
    lastRollSeq: 0,
    syncChain: Promise.resolve(),
    isBusyActing: false
  };

  let gaugeRAF = null;
  let gaugeValue = 18;
  let gaugeDir = 1;
  let lastFrameTime = 0;
  let boardSelectionResolver = null;
  let confettiRAF = null;
  let toastTimer = null;

  const RECEIPT_IDLE_RESET_MS = 3 * 60 * 1000;
  let receiptIdleTimer = null;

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
    gameModeSelector: document.getElementById('gameModeSelector'),
    onlineGameModeSelector: document.getElementById('onlineGameModeSelector'),
    gameModeBadge: document.getElementById('gameModeBadge'),
    buildLocalGuide: document.getElementById('buildLocalGuide'),
    buildUnlockInfo: document.getElementById('buildUnlockInfo'),
    receiptModeBadge: document.getElementById('receiptModeBadge'),
    waitingRoomCode: document.getElementById('waitingRoomCode'),
    copyRoomCodeBtn: document.getElementById('copyRoomCodeBtn'),
    waitingCountStatus: document.getElementById('waitingCountStatus'),
    waitingSlotsGrid: document.getElementById('waitingSlotsGrid'),
    waitingCharSwitch: document.getElementById('waitingCharSwitch'),
    guestWaitingMsg: document.getElementById('guestWaitingMsg'),
    leaveWaitingBtn: document.getElementById('leaveWaitingBtn'),
    hostStartOnlineBtn: document.getElementById('hostStartOnlineBtn'),

    // 메인 상단 바 (48px 이하 컴팩트)
    activeBetBadge: document.getElementById('activeBetBadge'),
    turnCounterBadge: document.getElementById('turnCounterBadge'),
    onlineRoomBadge: document.getElementById('onlineRoomBadge'),
    topMyAssetText: document.getElementById('topMyAssetText'),
    lobbyHelpBtn: document.getElementById('lobbyHelpBtn'),
    gameHelpBtn: document.getElementById('gameHelpBtn'),
    helpModal: document.getElementById('helpModal'),
    closeHelpModalBtn: document.getElementById('closeHelpModalBtn'),
    soundToggleBtn: document.getElementById('soundToggleBtn'),
    backToLobbyBtn: document.getElementById('backToLobbyBtn'),

    // 중앙 보드 & 하단 독
    boardSquareBox: document.getElementById('boardSquareBox'),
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
    playerHudList: document.getElementById('playerHudList'),
    diceControlBox: document.getElementById('diceControlBox'),
    gaugeTrack: document.getElementById('gaugeTrack'),
    gaugeFill: document.getElementById('gaugeFill'),
    gaugeCursor: document.getElementById('gaugeCursor'),
    rollActionBtn: document.getElementById('rollActionBtn'),
    boardSelectPrompt: document.getElementById('boardSelectPrompt'),
    selectPromptText: document.getElementById('selectPromptText'),
    eventTicker: document.getElementById('eventTicker'),

    // 칸 상세 바텀시트
    tileSheetBackdrop: document.getElementById('tileSheetBackdrop'),
    tileDetailSheet: document.getElementById('tileDetailSheet'),
    sheetEmoji: document.getElementById('sheetEmoji'),
    sheetCategoryBadge: document.getElementById('sheetCategoryBadge'),
    sheetBadge: document.getElementById('sheetBadge'),
    sheetTitle: document.getElementById('sheetTitle'),
    sheetStory: document.getElementById('sheetStory'),
    sheetStatsGrid: document.getElementById('sheetStatsGrid'),
    closeTileSheetBtn: document.getElementById('closeTileSheetBtn'),

    // 모달
    actionModal: document.getElementById('actionModal'),
    modalBadge: document.getElementById('modalBadge'),
    modalEmoji: document.getElementById('modalEmoji'),
    modalTitle: document.getElementById('modalTitle'),
    modalDesc: document.getElementById('modalDesc'),
    modalLocalGuide: document.getElementById('modalLocalGuide'),
    modalPriceBox: document.getElementById('modalPriceBox'),
    modalActions: document.getElementById('modalActions'),

    // 4단계 체크박스 건설 모달
    buildModal: document.getElementById('buildModal'),
    buildModalBadge: document.getElementById('buildModalBadge'),
    buildModalEmoji: document.getElementById('buildModalEmoji'),
    buildModalTitle: document.getElementById('buildModalTitle'),
    buildModalSubtitle: document.getElementById('buildModalSubtitle'),
    buildStageList: document.getElementById('buildStageList'),
    buildMyCashText: document.getElementById('buildMyCashText'),
    buildTotalCostText: document.getElementById('buildTotalCostText'),
    buildExpectedTollText: document.getElementById('buildExpectedTollText'),
    buildCancelBtn: document.getElementById('buildCancelBtn'),
    buildConfirmBtn: document.getElementById('buildConfirmBtn'),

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
    receiptShareBtn: document.getElementById('receiptShareBtn'),
    receiptWinnerName: document.getElementById('receiptWinnerName'),
    receiptWinnerAvatar: document.getElementById('receiptWinnerAvatar'),
    receiptWinnerAssets: document.getElementById('receiptWinnerAssets'),
    receiptWinnerRibbon: document.getElementById('receiptWinnerRibbon'),
    receiptPlaytime: document.getElementById('receiptPlaytime'),
    receiptMaxToll: document.getElementById('receiptMaxToll'),
    receiptHoldings: document.getElementById('receiptHoldings'),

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

  function showToast(message, duration = 2600) {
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

  // ================= 4단계 건설 밸런스 & 통행료/인수비 계산 (10~15분 압축 밸런스) =================
  // Lv.1 대비 통행료 배율: Lv.1(1.0배) -> Lv.2(2.2배) -> Lv.3(4.0배) -> Lv.4 랜드마크(7.5배)
  const BUILD_STAGES = [
    { level: 0, icon: '🚩', short: '토지 부지', name: '토지 부지 매입', mult: 1, lv1Ratio: '기본' },
    { level: 1, icon: '☕', short: '1단계 부스', name: '1차: 테이크아웃 부스', mult: 1.8, lv1Ratio: 'Lv.1 기준' },
    { level: 2, icon: '🏪', short: '2단계 카페', name: '2차: 단층 카페 매장', mult: 4.0, lv1Ratio: 'Lv.1의 2.2배' },
    { level: 3, icon: '🏭', short: '3단계 플래그십', name: '3차: 복층 플래그십', mult: 7.2, lv1Ratio: 'Lv.1의 4배' },
    { level: 4, icon: '👑', short: '4단계 랜드마크', name: '4차: 랜드마크 (절대영토)', mult: 13.5, lv1Ratio: 'Lv.1의 7.5배' }
  ];

  const TOLL_MULTIPLIERS = [1, 1.8, 4.0, 7.2, 13.5];
  // 관광지 보유 수별 통행료 배율: 1곳 1배 -> 2곳 2.5배 -> 3곳 5배 (4곳은 즉시 독점 승리, 표기 8배)
  const TOURIST_TOLL_MULTS = [0, 1, 2.5, 5, 8];

  function getTouristMultByCount(cnt) {
    const c = Math.max(1, Math.min(4, Number(cnt) || 1));
    return TOURIST_TOLL_MULTS[c] || 1;
  }

  // 땅 기본 통행료 대폭 상향 (일반 땅: 매입가의 50%, 관광지: 매입가의 88%)
  function getBaseToll(tile) {
    if (tile.isTourist) return Math.max(14, Math.round(tile.price * 0.88));
    return Math.max(5, Math.round(tile.price * 0.5));
  }

  // 단계별 건설비 곡선 (100만 시작 자금 기준 1~2바퀴 전략적 현금 압박 설계)
  function getStageBuildCost(tile, stageLevel) {
    if (stageLevel === 0) return tile.price;
    if (stageLevel === 1) return Math.max(4, Math.round(tile.price * 0.4));
    if (stageLevel === 2) return Math.max(6, Math.round(tile.price * 0.55));
    if (stageLevel === 3) return Math.max(8, Math.round(tile.price * 0.75));
    if (stageLevel === 4) return Math.max(10, Math.round(tile.price * 1.0));
    return 0;
  }

  function getOwnedTouristCount(ownerIdx) {
    if (!state || ownerIdx === null || ownerIdx === undefined) return 0;
    return state.tiles.filter((t) => t.isTourist && t.owner === ownerIdx).length;
  }

  function getTileFestivalMult(tile) {
    if (!tile) return 1;
    const m = Number(tile.festivalMult) || 0;
    if (m >= 4) return 4;
    if (m >= 2 || tile.isFestival) return 2;
    return 1;
  }

  // 현재까지 해당 지역에 투입된 땅값 + 건설비 누적 합계 (관광지는 일반 건물을 짓지 않으므로 매입가 그대로)
  function getInvestedCost(tile) {
    if (!tile || tile.type !== 'land' || tile.owner === null) return 0;
    if (tile.isTourist) return tile.price;
    const lv = tile.buildLevel || 0;
    let sum = tile.price;
    for (let s = 1; s <= lv; s++) {
      sum += getStageBuildCost(tile, s);
    }
    return sum;
  }

  function getTileStageName(tile) {
    if (tile.owner === null) return '0단계: 미소유 빈 땅';
    if (tile.isTourist) {
      const cnt = Math.max(1, getOwnedTouristCount(tile.owner));
      return `🏝️🛡️ 진안 관광지 (${cnt}곳 보유 · ${cnt}배)`;
    }
    const lv = tile.buildLevel || 0;
    if (lv >= 4 || tile.isLandmark) return '👑🛡️ 4단계 랜드마크 (인수불가)';
    return (BUILD_STAGES[lv] && BUILD_STAGES[lv].short) || '부지 보유';
  }

  // 페스티벌 타임(찬스카드): 남은 턴 동안 전체 통행료 배율 (null/undefined 안전)
  function getFestivalTimeMult() {
    const ft = state && state.festivalTime;
    if (ft && Number(ft.turnsLeft) > 0 && Number(ft.mult) > 1) return Number(ft.mult);
    return 1;
  }

  // 통행료 계산:
  // - 관광지: 보유 개수별 1곳(1배) -> 2곳(2.5배) -> 3곳(5배) -> 4곳(즉시 독점 승리)
  // - 일반 땅: Lv.1 기준 Lv.2(2.2배) -> Lv.3(4배) -> Lv.4 랜드마크(7.5배, 인수불가)
  // - 진안 축제 개최 배수(x2 / 최대 x4) 및 페스티벌 타임 배율 중첩 적용
  function calculateToll(tile, previewLevel = null) {
    if (!tile || tile.type !== 'land') return 0;
    if (previewLevel === null && (!state || tile.owner === null)) return 0;

    const tileFest = getTileFestivalMult(tile);
    const festMult = tileFest * getFestivalTimeMult();

    if (tile.isTourist) {
      const count = previewLevel !== null
        ? Math.max(1, Math.min(4, Number(previewLevel) || 1))
        : Math.max(1, Math.min(4, getOwnedTouristCount(tile.owner)));
      return Math.max(1, Math.round(getBaseToll(tile) * getTouristMultByCount(count) * festMult));
    }

    const lv = previewLevel !== null ? previewLevel : (tile.buildLevel || 0);
    const mult = TOLL_MULTIPLIERS[lv] || 1;
    return Math.max(1, Math.round(getBaseToll(tile) * mult * festMult));
  }

  // 인수 비용: 3단계 이하 일반 땅에 한해 [투입된 땅값 + 건설비 합계의 1.4배]
  function calculateTakeoverCost(tile) {
    return Math.round(getInvestedCost(tile) * TAKEOVER_MULT);
  }

  // 강제 매각 환급금: 현재 투입된 땅값 + 건설비의 65%
  function calculateSellRefund(tile) {
    const basis = tile.owner !== null ? getInvestedCost(tile) : tile.price;
    return Math.max(1, Math.round(basis * FORCED_SALE_RATE));
  }

  function calculateTotalAssets(playerIdx) {
    const p = state.players[playerIdx];
    const landValue = state.tiles
      .filter((t) => t.type === 'land' && t.owner === playerIdx)
      .reduce((acc, t) => acc + getInvestedCost(t), 0);
    return p.cash + landValue;
  }

  // 승리 조건용 독점 통계: 오직 '진안 관광지 독점'만 판정 (컬러/한 줄 독점 제외)
  function getPlayerMonopolyStats(playerIdx) {
    const touristCount = TOURIST_TILE_IDS.filter((id) => state.tiles[id] && state.tiles[id].owner === playerIdx).length;
    const touristTotal = TOURIST_TILE_IDS.length;
    const hasImminentWarning = touristCount === touristTotal - 1;

    return {
      touristCount,
      touristTotal,
      hasImminentWarning
    };
  }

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
        let w = 0.35;
        if (s >= minSum && s <= maxSum) w = 6.0;
        else if (s === minSum - 1 || s === maxSum + 1) w = 1.8;
        candidates.push({ d1, d2, w });
        totalWeight += w;
      }
    }

    let pick = Math.random() * totalWeight;
    for (const item of candidates) {
      pick -= item.w;
      if (pick <= 0) return [item.d1, item.d2];
    }
    return [3, 4];
  }

  function nowDateString() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${now.getFullYear()}.${pad(now.getMonth() + 1)}.${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
  }

  // ================= 진안군 로컬 가이드 헬퍼 & 상세 바텀시트 =================
  function getCategoryMeta(category) {
    const map = {
      '관광명소': { icon: '🏞️', label: '관광명소', cls: 'cat-spot' },
      '특산물': { icon: '🍎', label: '진안 특산물', cls: 'cat-produce' },
      '로컬맛집·카페': { icon: '☕', label: '로컬맛집·카페', cls: 'cat-cafe' },
      '특별이벤트': { icon: '✨', label: '특별이벤트', cls: 'cat-event' }
    };
    return map[category] || map['관광명소'];
  }

  function renderLocalGuideBoxHtml(tile) {
    if (!tile) return '';
    const meta = getCategoryMeta(tile.category);
    const desc = tile.description || tile.story || '';
    return `
      <div class="local-guide-head">
        <span class="guide-cat-badge ${meta.cls}">${meta.icon} ${meta.label}</span>
        <span class="local-guide-caption">진안군 로컬 가이드</span>
      </div>
      <p class="local-guide-desc">${desc}</p>
    `;
  }

  function openTileDetailSheet(tileId) {
    if (!state) return;
    const tile = state.tiles[tileId];
    if (!tile) return;

    playSfx('tap');
    el.sheetEmoji.textContent = tile.emoji;
    el.sheetTitle.textContent = tile.name;
    el.sheetStory.textContent = tile.description || tile.story || '';

    const catMeta = getCategoryMeta(tile.category);
    if (el.sheetCategoryBadge) {
      el.sheetCategoryBadge.className = `guide-cat-badge ${catMeta.cls}`;
      el.sheetCategoryBadge.textContent = `${catMeta.icon} ${catMeta.label}`;
      el.sheetCategoryBadge.classList.remove('hidden');
    }
    const guideHead = el.tileDetailSheet && el.tileDetailSheet.querySelector('.sheet-guide-head');
    if (guideHead) guideHead.textContent = '📍 진안군 명소·특산물 가이드';

    if (tile.type === 'land') {
      const lineObj = COLOR_LINES.find((l) => l.id === tile.line);
      el.sheetBadge.textContent = tile.isTourist
        ? '🏝️ 관광지 거점 (인수불가)'
        : (lineObj ? lineObj.name : '일반 땅');

      const ownerText = tile.owner !== null && state.players[tile.owner]
        ? `${state.players[tile.owner].tag} ${state.players[tile.owner].name} (${getTileStageName(tile)})`
        : '0단계: 미소유 빈 땅';

      const baseT = getBaseToll(tile);
      const fMult = getTileFestivalMult(tile);
      const festSuffix = fMult >= 4 ? ' (🎆축제x4)' : (fMult >= 2 ? ' (🎉축제x2)' : '');
      const currentToll = tile.owner !== null
        ? `${calculateToll(tile)}만 원${festSuffix}`
        : `기본 ${baseT}만 원 (1배)`;

      const t1 = Math.round(baseT * 1);
      const t2 = Math.round(baseT * 2.5);
      const t3 = Math.round(baseT * 5);
      const lv0T = Math.round(baseT * TOLL_MULTIPLIERS[0]);
      const lv1T = Math.round(baseT * TOLL_MULTIPLIERS[1]);
      const lv2T = Math.round(baseT * TOLL_MULTIPLIERS[2]);
      const lv3T = Math.round(baseT * TOLL_MULTIPLIERS[3]);
      const lv4T = Math.round(baseT * TOLL_MULTIPLIERS[4]);
      const tierInfo = tile.isTourist
        ? `1곳(${t1}만·1배) · 2곳(${t2}만·2.5배) · 3곳(${t3}만·5배) · 4곳(즉시 독점 승리!)`
        : `부지(${lv0T}만) · Lv.1(${lv1T}만) · Lv.2(${lv2T}만·2.2배) · Lv.3(${lv3T}만·4배) · 👑랜드마크(${lv4T}만·7.5배)`;

      const takeoverText = tile.isTourist
        ? '🛡️ 절대 소유 · 상대방 인수 불가 (관광지 전용)'
        : (tile.isLandmark || tile.buildLevel >= 4
            ? '👑🛡️ 4단계 랜드마크 절대 영토 · 상대방 인수 불가!'
            : (tile.owner !== null
                ? `⚔️ ${calculateTakeoverCost(tile)}만 원 (투자금 ${getInvestedCost(tile)}만의 ${TAKEOVER_MULT}배)`
                : `땅값 🫘 ${tile.price}만 원`));

      const myViewerIdx = state.mode === 'online' ? Math.max(0, getMyPlayerIdx()) : state.currentIdx;
      let unlockText;
      if (tile.isTourist) {
        const curCnt = tile.owner !== null ? getOwnedTouristCount(tile.owner) : 0;
        const curMult = curCnt > 0 ? getTouristMultByCount(curCnt) : 1;
        unlockText = `🏝️ 건물 미건설 전용 거점 · 보유 관광지(${curCnt}/${TOURIST_TILE_IDS.length}곳, 현재 ${curMult}배) · 1곳 1배 → 2곳 2.5배 → 3곳 5배 · 4곳 독점 즉시 승리!`;
      } else {
        const v = getPlayerVisitCount(tile, myViewerIdx);
        const un = v > 0 ? getUnlockedLevel(tile, myViewerIdx) : 0;
        unlockText = v === 0
          ? '1회 방문: Lv.1~2 해금 · 2회 방문: Lv.3 해금 · 3회 방문: Lv.4 랜드마크 해금 (재방문 시 1턴 1단계 증축)'
          : `📍 내 직접 방문 ${v}회 (해금 상한 ${stageLabelShort(un)}) · 재방문 1단계씩 증축 · ${un >= 4 ? '전체 해금 완료!' : `🔓 ${v + 1}회 방문 시 ${stageLabelShort(un + 1)} 해금`}`;
      }

      el.sheetStatsGrid.innerHTML = `
        <div class="sheet-stat-box">
          <span class="sheet-stat-label">소유자 · 현재 단계</span>
          <span class="sheet-stat-val">${ownerText}</span>
        </div>
        <div class="sheet-stat-box">
          <span class="sheet-stat-label">현재 통행료</span>
          <span class="sheet-stat-val">💸 ${currentToll}</span>
        </div>
        <div class="sheet-stat-box" style="grid-column: 1 / -1;">
          <span class="sheet-stat-label">방문 횟수 · 건물 해금 조건</span>
          <span class="sheet-stat-val" style="font-size:0.86rem;">${unlockText}</span>
        </div>
        <div class="sheet-stat-box" style="grid-column: 1 / -1;">
          <span class="sheet-stat-label">단계별 통행료 표</span>
          <span class="sheet-stat-val" style="font-size:0.86rem;">${tierInfo}</span>
        </div>
        <div class="sheet-stat-box" style="grid-column: 1 / -1;">
          <span class="sheet-stat-label">인수 조건 / 기본 땅값</span>
          <span class="sheet-stat-val">${takeoverText}</span>
        </div>
      `;
    } else {
      el.sheetBadge.textContent = tile.corner ? '⭐ 코너 특수칸' : '✨ 스페셜 칸';
      const ruleSummary = {
        start: ['보너스 효과', `지나갈 때마다 +${START_SALARY}만 원`],
        rest: ['쉼터 효과', `도착하면 휴식 용돈 +${REST_BONUS}만 원`],
        shuttle: ['커피부릉 출장', '도착 시 예약 → 다음 내 턴에 원하는 칸 클릭해 즉시 이동'],
        island: ['무인도 탈출 조건', `다음 턴 보석금 ${ISLAND_BAIL}만 원 즉시 이동 또는 더블 탈출`],
        festival: ['진안 축제 개최', '내 땅(일반·관광지) 1곳 통행료 x2배 (중복 시 최대 x4배)'],
        chance: ['카드 구성', '클린 찬스카드 12종 랜덤']
      }[tile.type] || ['효과', '특수 이벤트 발동'];

      el.sheetStatsGrid.innerHTML = `
        <div class="sheet-stat-box" style="grid-column: 1 / -1;">
          <span class="sheet-stat-label">${ruleSummary[0]}</span>
          <span class="sheet-stat-val">${ruleSummary[1]}</span>
        </div>
      `;
    }

    el.tileSheetBackdrop.classList.remove('hidden');
  }

  function openPlayerDetailSheet(playerIdx) {
    if (!state || !state.players[playerIdx]) return;
    const p = state.players[playerIdx];
    const mStats = getPlayerMonopolyStats(playerIdx);
    const ownedLands = state.tiles.filter((t) => t.type === 'land' && t.owner === playerIdx);

    playSfx('tap');
    el.sheetEmoji.innerHTML = p.svg;
    if (el.sheetCategoryBadge) el.sheetCategoryBadge.classList.add('hidden');
    const guideHead = el.tileDetailSheet && el.tileDetailSheet.querySelector('.sheet-guide-head');
    if (guideHead) guideHead.textContent = '🎒 보유 지역 현황';
    el.sheetBadge.textContent = `${p.tag} 플레이어 상세 현황`;
    el.sheetTitle.textContent = p.name;
    el.sheetStory.textContent = ownedLands.length > 0
      ? `보유 거점: ${ownedLands.map((t) => `${t.shortName}${t.isLandmark ? '★' : (t.isTourist ? '🏝️' : (t.buildLevel > 0 ? `(Lv.${t.buildLevel})` : ''))}`).join(', ')}`
      : '아직 보유한 땅이 없습니다.';

    el.sheetStatsGrid.innerHTML = `
      <div class="sheet-stat-box">
        <span class="sheet-stat-label">보유 현금 / 총자산</span>
        <span class="sheet-stat-val">🫘 ${p.cash}만 / 총 ${calculateTotalAssets(playerIdx)}만</span>
      </div>
      <div class="sheet-stat-box">
        <span class="sheet-stat-label">보유 아이템 · 턴 상태</span>
        <span class="sheet-stat-val">${p.shields > 0 ? '🛡️ 통행료 면제권 보유 (1/1)' : '면제권 없음'}${p.islandTurns > 0 ? ' · ⛄무인도' : ''}${p.pendingTravelChoice ? ' · 🚚출장대기' : ''}</span>
      </div>
      <div class="sheet-stat-box" style="grid-column: 1 / -1;">
        <span class="sheet-stat-label">진안 관광지 독점 승리 진행도 (${mStats.touristTotal}곳 모두 소유 시 즉시 승리)</span>
        <span class="sheet-stat-val">🏝️ ${mStats.touristCount} / ${mStats.touristTotal}곳 보유 ${mStats.touristCount > 0 ? `(현재 관광지 통행료 ${getTouristMultByCount(mStats.touristCount)}배)` : ''}${mStats.hasImminentWarning ? ' · 🚨독점 임박!' : ''}</span>
      </div>
    `;

    el.tileSheetBackdrop.classList.remove('hidden');
  }

  function closeTileDetailSheet() {
    el.tileSheetBackdrop.classList.add('hidden');
  }

  // ================= 세션 저장소 & Supabase 초기화 =================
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

  function initSupabaseClient() {
    const creds = CFG.getEffectiveCredentials();
    if (!creds.isConfigured) {
      supabaseClient = null;
      updateDbStatusUI(false, '🟠 DB 키 미설정 (로컬 플레이 가능)');
      return false;
    }
    if (!window.supabase || typeof window.supabase.createClient !== 'function') {
      supabaseClient = null;
      updateDbStatusUI(false, '🟠 오프라인 (로컬 플레이 가능)');
      return false;
    }
    try {
      supabaseClient = window.supabase.createClient(creds.url, creds.anonKey, {
        auth: { persistSession: false },
        realtime: { params: { eventsPerSecond: 20 } }
      });
      updateDbStatusUI(true, '🟢 온라인 서버 연결됨');
      return true;
    } catch (err) {
      console.error('Supabase init error:', err);
      supabaseClient = null;
      updateDbStatusUI(false, '🟠 DB 설정 오류');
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
  // ================= 비주얼 업그레이드: SD 피규어 코스튬 / 미니어처 건물 / 연출 =================
  // 슬롯(P1~P4)별 코스튬 오버레이 (캐릭터 얼굴 SVG 위에 겹침, viewBox 64)
  const COSTUME_SVGS = [
    // P1 힙망이: 파란 스냅백 + 목에 건 미니 헤드폰
    `<svg class="tk-costume" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M13 24 Q14 5 32 5 Q50 5 51 24 Z" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.6"/>
      <rect x="10" y="22" width="44" height="4.5" rx="2.2" fill="#1d4ed8"/>
      <path d="M45 25 L62 28 Q60 33 44 29 Z" fill="#2563eb" stroke="#1d4ed8" stroke-width="1.2"/>
      <circle cx="32" cy="12" r="2.4" fill="#93c5fd"/>
      <path d="M14 52 Q32 68 50 52" stroke="#334155" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <circle cx="14" cy="52" r="4.6" fill="#f43f5e" stroke="#9f1239" stroke-width="1.2"/>
      <circle cx="50" cy="52" r="4.6" fill="#f43f5e" stroke="#9f1239" stroke-width="1.2"/>
    </svg>`,
    // P2 브루니: 코랄 바리스타 베레모 + 휘핑크림 리본
    `<svg class="tk-costume" viewBox="0 0 64 64" aria-hidden="true">
      <ellipse cx="31" cy="12" rx="23" ry="9.5" fill="#ff7b68" stroke="#d95441" stroke-width="1.6" transform="rotate(-8 31 12)"/>
      <circle cx="43" cy="3.5" r="3.2" fill="#d95441"/>
      <g transform="translate(51 24)">
        <path d="M0 0 L10 -7 L10 7 Z M0 0 L-10 -7 L-10 7 Z" fill="#fff7ee" stroke="#ffc2b6" stroke-width="1.6" stroke-linejoin="round"/>
        <circle r="3.2" fill="#ffb3a6" stroke="#ff8a78" stroke-width="1"/>
      </g>
    </svg>`,
    // P3 로스터 킴: 고글 (앞치마·핸드드립 포트는 CSS 바디)
    `<svg class="tk-costume" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M9 19 H55" stroke="#8a5a1a" stroke-width="4.4" stroke-linecap="round"/>
      <circle cx="23" cy="19" r="8" fill="#a5ecff" stroke="#e0a800" stroke-width="3.2"/>
      <circle cx="41" cy="19" r="8" fill="#a5ecff" stroke="#e0a800" stroke-width="3.2"/>
      <path d="M18 16 Q21 13 25 15" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M36 16 Q39 13 43 15" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,
    // P4 마이산 수호자: 쌍봉우리 왕관 (망토는 CSS 바디)
    `<svg class="tk-costume" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M14 23 L21 2 L32 15 L43 2 L50 23 Z" fill="#a78bfa" stroke="#6d4fd6" stroke-width="2" stroke-linejoin="round"/>
      <path d="M14 23 H50 V27.5 H14 Z" fill="#5ee0c0" stroke="#2fb98e" stroke-width="1.4"/>
      <circle cx="21" cy="2.5" r="3" fill="#fde047" stroke="#d4a017" stroke-width="1"/>
      <circle cx="43" cy="2.5" r="3" fill="#fde047" stroke="#d4a017" stroke-width="1"/>
    </svg>`
  ];

  const CHEEK_SVG = `<svg class="tk-cheeks" viewBox="0 0 64 64" aria-hidden="true">
      <ellipse cx="15.5" cy="41" rx="5" ry="3" fill="#ff8aa0" opacity="0.38"/>
      <ellipse cx="48.5" cy="41" rx="5" ry="3" fill="#ff8aa0" opacity="0.38"/>
    </svg>`;

  const MOOD_SVGS = {
    cheer: `<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="#ffe27a" stroke="#6a3f26" stroke-width="2"/>
      <path d="M8 14 Q11 9 14 14" stroke="#6a3f26" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M18 14 Q21 9 24 14" stroke="#6a3f26" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M9 19 Q16 29 23 19 Z" fill="#c2412d" stroke="#6a3f26" stroke-width="1.8" stroke-linejoin="round"/>
      <ellipse cx="7" cy="20" rx="3" ry="2" fill="#ff8aa0" opacity="0.7"/><ellipse cx="25" cy="20" rx="3" ry="2" fill="#ff8aa0" opacity="0.7"/></svg>`,
    panic: `<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="#cfe9ff" stroke="#6a3f26" stroke-width="2"/>
      <circle cx="11" cy="13" r="3.6" fill="#fff" stroke="#6a3f26" stroke-width="1.6"/><circle cx="21" cy="13" r="3.6" fill="#fff" stroke="#6a3f26" stroke-width="1.6"/>
      <circle cx="11" cy="13.5" r="1.4" fill="#2b1a10"/><circle cx="21" cy="13.5" r="1.4" fill="#2b1a10"/>
      <path d="M10 23 Q13 20 16 23 Q19 26 22 23" stroke="#6a3f26" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <path d="M27 4 Q31 10 27 12 Q23 10 27 4 Z" fill="#6cc4ff" stroke="#2f7fd0" stroke-width="1.2"/></svg>`
  };

  function buildTokenFigureHTML(p) {
    const slot = Math.max(0, Math.min(3, Number(p.idx) || 0));
    return `
      <span class="tk-ring r2"></span><span class="tk-ring r1"></span><span class="tk-shadow"></span>
      <div class="tk-figure">
        <span class="tk-cape"></span>
        <span class="tk-leg l"></span><span class="tk-leg r"></span>
        <span class="tk-body"></span>
        <span class="tk-arm l"></span><span class="tk-arm r"></span>
        <div class="tk-head">${p.svg}${CHEEK_SVG}${COSTUME_SVGS[slot]}</div>
      </div>
      <span class="tk-mood"></span>
      <span class="token-tag">${p.tag}</span>`;
  }

  const moodTimers = {};
  const imminentSeen = new Set();
  const lastCashSeen = {};
  const cashDelta = {};

  // 이 플레이어가 지금 자금으로 '다음에' 무언가 지을 수 있는지 (가장 싼 건설/매입 비용 기준)
  function getCheapestBuildCost(p) {
    if (!state) return Infinity;
    let cheapest = Infinity;
    state.tiles.forEach((t) => {
      if (t.type !== 'land') return;
      if (t.owner === null) {
        cheapest = Math.min(cheapest, t.isTourist ? t.price : t.price + getStageBuildCost(t, 1));
      } else if (t.owner === p.idx && !t.isTourist && !t.isLandmark && (t.buildLevel || 0) < 4) {
        const next = (t.buildLevel || 0) + 1;
        cheapest = Math.min(cheapest, getStageBuildCost(t, next));
      }
    });
    return cheapest;
  }
  function setPlayerMood(playerIdx, mood, ms = 1500) {
    const token = document.getElementById(`token-p${playerIdx}`);
    if (!token || !MOOD_SVGS[mood]) return;
    const moodEl = token.querySelector('.tk-mood');
    if (moodEl) moodEl.innerHTML = MOOD_SVGS[mood];
    token.classList.remove('mood-cheer', 'mood-panic');
    void token.offsetWidth;
    token.classList.add(`mood-${mood}`);
    clearTimeout(moodTimers[playerIdx]);
    moodTimers[playerIdx] = setTimeout(() => token.classList.remove('mood-cheer', 'mood-panic'), ms);
  }

  // 칸 위로 솟아오르는 2.5D 입체 건물 SVG (지붕·어닝은 소유자 고유 컬러 연동)
  function buildingSvg(lv) {
    const oc = 'var(--owner-color, #2563eb)';
    const stroke = '#3b2314';
    if (lv === 'T') {
      // 관광지 거점: 입체 육각 정자 파빌리온
      return `<svg viewBox="0 0 64 68" overflow="visible">
        <ellipse cx="32" cy="60" rx="22" ry="4.5" fill="rgba(45,28,16,0.24)"/>
        <rect x="14" y="53" width="36" height="6" rx="2" fill="#d9c3a3" stroke="${stroke}" stroke-width="2"/>
        <rect x="19" y="34" width="5" height="19" fill="#fffdf9" stroke="${stroke}" stroke-width="1.8"/>
        <rect x="40" y="34" width="5" height="19" fill="#fffdf9" stroke="${stroke}" stroke-width="1.8"/>
        <rect x="29.5" y="36" width="5" height="17" fill="#f3e5d0" stroke="${stroke}" stroke-width="1.6"/>
        <path d="M8 35 Q32 27 56 35 L48 20 H16 Z" fill="${oc}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M16 20 L32 10 L48 20 Z" fill="${oc}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="32" cy="8.5" r="3.5" fill="#facc15" stroke="${stroke}" stroke-width="1.6"/>
      </svg>`;
    }
    if (lv === 1) {
      // 1차 건물: 아담한 커피 카트 / 소형 테이크아웃 부스
      return `<svg viewBox="0 0 64 68" overflow="visible">
        <ellipse cx="32" cy="61" rx="20" ry="4" fill="rgba(45,28,16,0.22)"/>
        <rect x="15" y="38" width="34" height="20" rx="3" fill="#fff5e4" stroke="${stroke}" stroke-width="2.2"/>
        <rect x="15" y="47" width="34" height="11" rx="2" fill="#d99b66" stroke="${stroke}" stroke-width="2"/>
        <rect x="20" y="40" width="24" height="6" rx="1.5" fill="#5c3a21"/>
        <circle cx="22" cy="59" r="4.2" fill="#5c3a21" stroke="${stroke}" stroke-width="1.8"/>
        <circle cx="42" cy="59" r="4.2" fill="#5c3a21" stroke="${stroke}" stroke-width="1.8"/>
        <path d="M11 38 L16 23 H48 L53 38 Z" fill="#ffffff" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M16 23 H24 L22 38 H12 Z" fill="${oc}"/>
        <path d="M29 23 H36 L36 38 H28 Z" fill="${oc}"/>
        <path d="M41 23 H48 L52 38 H43 Z" fill="${oc}"/>
        <path d="M11 38 L53 38" stroke="${stroke}" stroke-width="2"/>
        <rect x="27" y="13" width="10" height="10" rx="2" fill="#ffffff" stroke="${stroke}" stroke-width="1.8"/>
        <rect x="26" y="11" width="12" height="3.2" rx="1.5" fill="${oc}" stroke="${stroke}" stroke-width="1.5"/>
      </svg>`;
    }
    if (lv === 2) {
      // 2차 건물: 지붕과 CAFE 간판이 달린 단층 카페 매장
      return `<svg viewBox="0 0 64 68" overflow="visible">
        <ellipse cx="32" cy="61" rx="24" ry="4.5" fill="rgba(45,28,16,0.25)"/>
        <rect x="10" y="28" width="44" height="31" rx="3" fill="#fff7ea" stroke="${stroke}" stroke-width="2.2"/>
        <rect x="46" y="28" width="8" height="31" rx="2" fill="#ebd6bc" stroke="${stroke}" stroke-width="2"/>
        <path d="M6 29 L15 14 H49 L58 29 Z" fill="${oc}" stroke="${stroke}" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M8 29 H56 V33 H8 Z" fill="#ffffff" stroke="${stroke}" stroke-width="1.8"/>
        <rect x="14" y="36" width="14" height="12" rx="2" fill="#fef08a" stroke="${stroke}" stroke-width="2"/>
        <path d="M21 36 V48 M14 42 H28" stroke="${stroke}" stroke-width="1.4"/>
        <rect x="33" y="38" width="11" height="21" rx="2.5" fill="#7c4a27" stroke="${stroke}" stroke-width="2"/>
        <circle cx="41" cy="49" r="1.4" fill="#facc15"/>
        <rect x="17" y="5" width="30" height="11" rx="3.5" fill="#ffffff" stroke="${oc}" stroke-width="2.6"/>
        <text x="32" y="13.2" font-size="8.2" text-anchor="middle" fill="#2c1810" font-weight="900" font-family="sans-serif">CAFE</text>
      </svg>`;
    }
    if (lv === 3) {
      // 3차 건물: 테라스와 간판·굴뚝이 화려한 복층 플래그십 매장
      return `<svg viewBox="0 0 64 68" overflow="visible">
        <ellipse cx="32" cy="62" rx="27" ry="5" fill="rgba(45,28,16,0.28)"/>
        <circle class="smoke-puff" cx="49" cy="-2" r="4" fill="#ffffff" opacity="0.9"/>
        <rect x="45" y="2" width="8" height="14" rx="1.5" fill="#b45309" stroke="${stroke}" stroke-width="2"/>
        <rect x="8" y="34" width="48" height="26" rx="2.5" fill="#fde8cd" stroke="${stroke}" stroke-width="2.3"/>
        <rect x="11" y="14" width="42" height="21" rx="2.5" fill="#fff9f0" stroke="${stroke}" stroke-width="2.3"/>
        <path d="M6 15 L32 1 L58 15 Z" fill="${oc}" stroke="${stroke}" stroke-width="2.4" stroke-linejoin="round"/>
        <rect x="16" y="19" width="11" height="10" rx="1.8" fill="#bae6fd" stroke="${stroke}" stroke-width="1.8"/>
        <rect x="37" y="19" width="11" height="10" rx="1.8" fill="#bae6fd" stroke="${stroke}" stroke-width="1.8"/>
        <rect x="6" y="32" width="52" height="4.5" rx="1.5" fill="${oc}" stroke="${stroke}" stroke-width="1.9"/>
        <path d="M10 28 H54 M14 28 V32 M22 28 V32 M30 28 V32 M38 28 V32 M46 28 V32 M50 28 V32" stroke="#ffffff" stroke-width="1.8"/>
        <rect x="13" y="40" width="12" height="11" rx="2" fill="#fef08a" stroke="${stroke}" stroke-width="1.9"/>
        <rect x="39" y="40" width="12" height="11" rx="2" fill="#fef08a" stroke="${stroke}" stroke-width="1.9"/>
        <rect x="27" y="41" width="10" height="19" rx="2" fill="#6b3e20" stroke="${stroke}" stroke-width="2"/>
        <rect x="19" y="7" width="26" height="9" rx="3" fill="#3b2314" stroke="#facc15" stroke-width="2"/>
        <text x="32" y="13.8" font-size="6.8" text-anchor="middle" fill="#fde047" font-weight="900" font-family="sans-serif">BREW</text>
      </svg>`;
    }
    // 4차 랜드마크: 칸 위로 120% 웅장하게 솟은 시그니처 타워 + 황금빛 후광(Glow) + 왕관
    return `<svg viewBox="0 -18 64 86" overflow="visible">
      <circle class="lm-halo-glow" cx="32" cy="18" r="29" fill="rgba(250,204,21,0.34)"/>
      <ellipse class="landmark-ring" cx="32" cy="58" rx="28" ry="7" fill="none" stroke="#facc15" stroke-width="3.2"/>
      <ellipse cx="32" cy="62" rx="26" ry="5" fill="rgba(45,28,16,0.32)"/>
      <path d="M4 59 L16 28 L25 46 L48 24 L60 59 Z" fill="#6ee7b7" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="15" y="38" width="34" height="23" rx="3" fill="#fef3c7" stroke="${stroke}" stroke-width="2.3"/>
      <rect x="19" y="14" width="26" height="26" rx="2.5" fill="#ffffff" stroke="${stroke}" stroke-width="2.3"/>
      <rect x="17" y="12" width="30" height="5" rx="2" fill="${oc}" stroke="${stroke}" stroke-width="2"/>
      <rect x="13" y="36" width="38" height="5" rx="2" fill="${oc}" stroke="${stroke}" stroke-width="2"/>
      <rect x="23" y="19" width="7" height="12" rx="1.5" fill="#fef08a" stroke="${stroke}" stroke-width="1.8"/>
      <rect x="34" y="19" width="7" height="12" rx="1.5" fill="#fef08a" stroke="${stroke}" stroke-width="1.8"/>
      <rect x="26" y="44" width="12" height="17" rx="2.5" fill="${oc}" stroke="${stroke}" stroke-width="2"/>
      <path d="M16 12 L20 -5 L27 4 L32 -10 L37 4 L44 -5 L48 12 Z" fill="#facc15" stroke="${stroke}" stroke-width="2.3" stroke-linejoin="round"/>
      <circle cx="32" cy="-12" r="4" fill="#ef4444" stroke="${stroke}" stroke-width="1.8"/>
      <circle cx="20" cy="-6" r="2.6" fill="#38bdf8" stroke="${stroke}" stroke-width="1.4"/>
      <circle cx="44" cy="-6" r="2.6" fill="#38bdf8" stroke="${stroke}" stroke-width="1.4"/>
      <path d="M54 -4 L55.8 0.5 L60 2 L55.8 3.5 L54 8 L52.2 3.5 L48 2 L52.2 0.5 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="1"/>
      <path d="M10 -1 L11.4 2.5 L15 4 L11.4 5.5 L10 9 L8.6 5.5 L5 4 L8.6 2.5 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="1"/>
    </svg>`;
  }

  // 만화풍 텍스트 배너 + 색종이 버스트 (1~1.5초)
  let bannerTimer = null;
  function burstConfetti(count = 26) {
    if (!el.fxLayer) return;
    const colors = ['#ff7b68', '#f8c646', '#4ec49f', '#63abf9', '#9e82f7', '#ffa6b2'];
    for (let i = 0; i < count; i++) {
      const bit = document.createElement('span');
      bit.className = 'confetti-bit';
      const ang = Math.random() * Math.PI * 2;
      const dist = 90 + Math.random() * 150;
      bit.style.setProperty('--dx', `${Math.cos(ang) * dist}px`);
      bit.style.setProperty('--dy', `${Math.sin(ang) * dist - 30}px`);
      bit.style.setProperty('--rot', `${(Math.random() - 0.5) * 900}deg`);
      bit.style.setProperty('--c', colors[i % colors.length]);
      el.fxLayer.appendChild(bit);
      setTimeout(() => bit.remove(), 1400);
    }
  }

  function showComicBanner(text, kind = 'gold') {
    if (!el.fxLayer) return;
    el.fxLayer.querySelectorAll('.comic-banner').forEach((n) => n.remove());
    const b = document.createElement('div');
    b.className = `comic-banner ${kind}`;
    b.textContent = text;
    el.fxLayer.appendChild(b);
    burstConfetti(kind === 'danger' ? 16 : 30);
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => b.remove(), 1500);
  }

  // 칸 위 팝업 문구로 캐릭터 표정/연출 트리거 (로컬·온라인 원격 팝업 공통 경로)
  function reactToTilePopup(targetEl, text) {
    try {
      if (!state || !targetEl || !targetEl.classList || !targetEl.classList.contains('board-tile')) return;
      const tile = state.tiles[Number(targetEl.dataset.tileId)];
      if (!tile) return;
      if (/랜드마크 완성|명소 완성|무료 랜드마크/.test(text)) {
        showComicBanner('👑 LANDMARK!', 'gold');
      }
      const tollMatch = /^💸 -(\d+)만/.exec(text);
      if (tollMatch) {
        if (state.players[state.currentIdx]) setPlayerMood(state.currentIdx, 'panic');
        if (tile.owner !== null && tile.owner !== state.currentIdx) setPlayerMood(tile.owner, 'cheer');
        if (Number(tollMatch[1]) >= 25) showComicBanner(`💸 통행료 ${tollMatch[1]}만!`, 'danger');
        return;
      }
      if (tile.owner !== null && /☕|토지 매입|랜드마크|증축|점령|인수|무료/.test(text)) {
        setPlayerMood(tile.owner, 'cheer');
      }
    } catch (_) {}
  }

  function spawnFloatingText(targetEl, text, variant = 'minus', offsetY = 0) {
    if (!targetEl) return;
    reactToTilePopup(targetEl, text);
    const rect = targetEl.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return;
    const pop = document.createElement('div');
    pop.className = `float-popup ${variant}`;
    pop.textContent = text;
    pop.style.left = `${rect.left + rect.width / 2}px`;
    pop.style.top = `${rect.top + rect.height * 0.35 + offsetY}px`;
    el.fxLayer.appendChild(pop);
    setTimeout(() => pop.remove(), 1300);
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

  function updateSoundBtnUI() {
    if (!el.soundToggleBtn) return;
    el.soundToggleBtn.textContent = soundEnabled ? '🔊' : '🔇';
  }

  // ================= 1. 로비 UI =================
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
        playSfx('tap');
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
      btn.addEventListener('click', () => {
        playSfx('tap');
        onPick(btn.dataset.charId);
      });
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

  // ================= 2. marble_rooms 어댑터 & 온라인 방 관리 =================
  function buildPlayingGameState(lobbyPlayers, gameMode = 'speed') {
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
        cash: START_CASH,
        pos: 0,
        islandTurns: 0,
        pendingTravelChoice: false,
        shields: 0,
        lapCount: 0
      };
    });

    const compactTiles = BOARD_TEMPLATE.map((t) => ({
      id: t.id,
      owner: null,
      buildLevel: 0,
      visits: 0,
      visitsByPlayer: [0, 0, 0, 0],
      isLandmark: false,
      isFestival: false,
      festivalMult: 1
    }));

    return {
      gameMode: normalizeGameMode(gameMode),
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
        shake: false,
        popups: [],
        ticker: '💡 칸을 터치하면 통행료와 상세 정보를 볼 수 있어요!'
      },
      imminentWarnedPlayers: [],
      festivalTime: { mult: 1, turnsLeft: 0 },
      stats: { startedAt: Date.now(), maxToll: null },
      result: null
    };
  }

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
      if (Date.now() - new Date(data.updated_at).getTime() > 12 * 60 * 60 * 1000) return code;
    }
    return String(Math.floor(1000 + Math.random() * 9000));
  }

  async function handleCreateOnlineRoom() {
    if (!supabaseClient && !initSupabaseClient()) {
      showToast('⚠️ 먼저 온라인 서버 키를 확인해 주세요!');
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
          gameMode: normalizeGameMode(lobbyConfig.onlineGameMode),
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
      showToast(`✨ 방 [${roomCode}] 생성 완료!`);
    } catch (err) {
      console.error('Create room error:', err);
      showToast('❌ 방 생성 중 오류가 발생했습니다.');
    } finally {
      el.createRoomBtn.disabled = false;
      el.createRoomBtn.textContent = '✨ 4자리 방 코드 만들기';
    }
  }

  async function handleJoinOnlineRoom(prefilledCode = null, isSilentReconnect = false) {
    if (!supabaseClient && !initSupabaseClient()) {
      if (!isSilentReconnect) {
        showToast('⚠️ 먼저 온라인 서버 키를 확인해 주세요!');
        el.dbFallbackNotice.classList.remove('hidden');
      }
      return false;
    }

    const code = String(prefilledCode || el.joinRoomCodeInput.value || '').trim();
    if (!/^[0-9]{4}$/.test(code)) {
      if (!isSilentReconnect) showToast('🔑 숫자 4자리 방 코드를 입력해 주세요!');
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

      if (lobbyPlayers.some((p) => p.clientId === myClientId) || inGamePlayers.some((p) => p.clientId === myClientId)) {
        saveActiveOnlineSession(code);
        await connectToOnlineRoom(code, room);
        showToast(`🔄 방 [${code}]에 복귀했습니다!`);
        return true;
      }

      if (isSilentReconnect) {
        clearActiveOnlineSession();
        return false;
      }

      if (room.status !== 'waiting') {
        showToast('⚠️ 이미 진행 중이거나 종료된 방입니다.');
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
        ? buildPlayingGameState(lobbyPlayers, gs.gameMode)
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

      if (autoSwitched) showToast(`💡 캐릭터 중복으로 [${guestChar.name}](으)로 입장했습니다!`);
      else showToast(`🎉 방 [${code}]에 입장했습니다!`);
      return true;
    } catch (err) {
      console.error('Join room error:', err);
      if (!isSilentReconnect) showToast('❌ 방 입장 중 오류가 발생했습니다.');
      return false;
    } finally {
      el.joinRoomBtn.disabled = false;
      el.joinRoomBtn.textContent = '🚀 대기실 입장하기';
    }
  }

  async function connectToOnlineRoom(roomCode, initialRow) {
    disconnectOnlineChannel();

    onlineCtx = {
      roomCode,
      hostClientId: initialRow.host_client_id,
      roomMeta: {
        hostClientId: initialRow.host_client_id,
        betTitle: initialRow.bet_title,
        maxPlayers: initialRow.max_players
      },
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
    el.waitingCountStatus.textContent = `참가자 ${lobbyPlayers.length} / ${maxP}명`;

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
                ${isMe ? '<span class="me-pill">나</span>' : ''}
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
                <span class="p-tag" style="background:#c4b6a5">${theme.label}</span>
              </div>
              <div class="waiting-slot-name">대기 중...</div>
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
          ${disabled ? 'disabled style="opacity:0.38;cursor:not-allowed"' : ''}
        >
          <span class="char-emoji">${ch.svg}</span>
          <span class="char-label">${ch.name}</span>
        </button>
      `;
    }).join('');

    el.waitingCharSwitch.querySelectorAll('.char-chip:not(:disabled)').forEach((btn) => {
      btn.addEventListener('click', () => {
        playSfx('tap');
        handleChangeMyWaitingCharacter(row, btn.dataset.charId);
      });
    });

    if (isHost) {
      el.hostStartOnlineBtn.classList.remove('hidden');
      el.guestWaitingMsg.classList.add('hidden');
      const canStart = lobbyPlayers.length >= 2;
      el.hostStartOnlineBtn.disabled = !canStart;
      el.hostStartOnlineBtn.textContent = canStart
        ? `🎲 게임 시작하기 (${lobbyPlayers.length}인)`
        : '⏳ 최소 2인 대기 중';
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

    lobbyPlayers[meIdx] = { ...lobbyPlayers[meIdx], charId: newCharId, name: updatedName };

    try {
      const data = await dbUpdateRoom({
        ...latestRow,
        version: Number(latestRow.version || 1) + 1,
        game_state: { ...gs, lobbyPlayers }
      });
      if (data) {
        enqueueRoomRowUpdate(data, false);
        broadcastRoomRow(data);
      }
    } catch (err) {
      console.error('Character change error:', err);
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

      const playingState = buildPlayingGameState(lobbyPlayers, room.game_state && room.game_state.gameMode);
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
        shields: Math.min(MAX_SHIELDS, Math.max(0, Number(p.shields) || 0)),
        islandTurns: Math.max(0, Number(p.islandTurns) || 0),
        pendingTravelChoice: Boolean(p.pendingTravelChoice || p.pendingTravel),
        lapCount: Math.max(0, Number(p.lapCount) || 0)
      };
    });

    const compactTiles = gs.tiles || [];
    const tiles = BOARD_TEMPLATE.map((tmpl) => {
      const saved = compactTiles.find((ct) => ct.id === tmpl.id) || {};
      const hasOwner = saved.owner !== null && saved.owner !== undefined;
      const isLm = tmpl.isTourist ? false : Boolean(saved.isLandmark || saved.buildLevel === 4);
      const bLv = tmpl.isTourist ? 0 : (saved.buildLevel !== undefined ? Number(saved.buildLevel) : (isLm ? 4 : 0));
      const rawFestMult = Number(saved.festivalMult) || (saved.isFestival ? 2 : 1);
      const festMult = hasOwner ? (rawFestMult >= 4 ? 4 : (rawFestMult >= 2 ? 2 : 1)) : 1;
      const vbp = Array.isArray(saved.visitsByPlayer)
        ? [0, 1, 2, 3].map((i) => Math.max(0, Number(saved.visitsByPlayer[i]) || 0))
        : [0, 1, 2, 3].map((i) => (hasOwner && saved.owner === i ? Math.max(1, Number(saved.visits) || bLv) : 0));
      return {
        ...tmpl,
        owner: hasOwner ? saved.owner : null,
        buildLevel: hasOwner ? bLv : 0,
        visits: hasOwner ? Math.max(0, Number(saved.visits) || vbp[saved.owner] || 0) : 0,
        visitsByPlayer: vbp,
        isLandmark: hasOwner ? isLm : false,
        isFestival: festMult > 1,
        festivalMult: festMult
      };
    });

    return {
      mode: 'online',
      gameMode: normalizeGameMode(gs.gameMode),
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
      imminentWarnedPlayers: Array.isArray(gs.imminentWarnedPlayers) ? gs.imminentWarnedPlayers : [],
      festivalTime: {
        mult: Number(gs.festivalTime && gs.festivalTime.mult) || 1,
        turnsLeft: Number(gs.festivalTime && gs.festivalTime.turnsLeft) || 0
      },
      stats: {
        startedAt: Number(gs.stats && gs.stats.startedAt) || Date.now(),
        maxToll: (gs.stats && gs.stats.maxToll) || null
      },
      result: gs.result || null
    };
  }

  function serializeRuntimeStateForDb() {
    return {
      gameMode: normalizeGameMode(state.gameMode),
      lobbyPlayers: state.lobbyPlayers || [],
      players: state.players.map((p) => ({
        idx: p.idx,
        clientId: p.clientId,
        tag: p.tag,
        name: p.name,
        charId: p.charId,
        cash: p.cash,
        pos: p.pos,
        islandTurns: Math.max(0, Number(p.islandTurns) || 0),
        pendingTravelChoice: Boolean(p.pendingTravelChoice),
        shields: Math.min(MAX_SHIELDS, Math.max(0, Number(p.shields) || 0)),
        lapCount: Math.max(0, Number(p.lapCount) || 0)
      })),
      tiles: state.tiles.map((t) => {
        const fm = t.owner !== null ? getTileFestivalMult(t) : 1;
        return {
          id: t.id,
          owner: t.owner,
          buildLevel: t.isTourist ? 0 : (t.buildLevel || 0),
          visits: Math.max(0, Number(t.visits) || 0),
          visitsByPlayer: Array.isArray(t.visitsByPlayer)
            ? [0, 1, 2, 3].map((i) => Math.max(0, Number(t.visitsByPlayer[i]) || 0))
            : [0, 0, 0, 0],
          isLandmark: t.isTourist ? false : Boolean(t.isLandmark || t.buildLevel === 4),
          isFestival: fm > 1,
          festivalMult: fm
        };
      }),
      currentIdx: state.currentIdx,
      turnCount: state.turnCount,
      consecutiveDoubles: state.consecutiveDoubles,
      activeTileLanding: state.activeTileLanding,
      isExtraDoubleTurn: state.isExtraDoubleTurn,
      turnStage: state.turnStage,
      pendingData: state.pendingData,
      dice: state.dice,
      fx: state.fx,
      imminentWarnedPlayers: Array.isArray(state.imminentWarnedPlayers) ? state.imminentWarnedPlayers : [],
      festivalTime: state.festivalTime || { mult: 1, turnsLeft: 0 },
      stats: state.stats || { startedAt: Date.now(), maxToll: null },
      result: state.result
    };
  }

  function buildCurrentRoomMetaRow() {
    const meta = onlineCtx.roomMeta || {};
    return {
      room_code: onlineCtx.roomCode,
      host_client_id: meta.hostClientId || (state && state.hostClientId) || '',
      bet_title: meta.betTitle || (state && state.betTitle) || '☕ 아메리카노 쏘기',
      max_players: meta.maxPlayers || (state && state.players ? state.players.length : 4)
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

    try {
      const data = await dbUpdateRoom({
        ...buildCurrentRoomMetaRow(),
        status: nextStatus,
        version: onlineCtx.version,
        game_state: serialized
      });
      if (data) {
        onlineCtx.version = Math.max(onlineCtx.version, Number(data.version));
        broadcastRoomRow(data);
      }
    } catch (error) {
      console.error('pushOnlineGameState error:', error);
    }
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
      el.buildModal.classList.add('hidden');
      el.chanceModal.classList.add('hidden');
      closeTileDetailSheet();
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
      el.buildModal.classList.add('hidden');
      el.chanceModal.classList.add('hidden');
      closeTileDetailSheet();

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
            mPlayer.pos = (mPlayer.pos + 1) % BOARD_SIZE;
            state.activeTileLanding = mPlayer.pos;
            playSfx('step');
            if (tokenEl) {
              tokenEl.classList.remove('hopping');
              void tokenEl.offsetWidth;
              tokenEl.classList.add('hopping');
            }
            positionAllTokens();
            updateBoardTilesUI();
            if (mPlayer.pos === 0) {
              spawnFloatingText(getTileEl(0), `🏁 +${START_SALARY}만!`, 'plus');
            }
            await sleep(165);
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
      el.rollActionBtn.classList.remove('pulse-ready');
      showReceiptScreen(state.result);
      return;
    }

    el.receiptModal.classList.add('hidden');
    stopConfetti();

    el.turnAvatar.innerHTML = currentP.svg;
    el.turnTitle.textContent = state.isExtraDoubleTurn
      ? `🔥 ${currentP.name} 한 번 더!`
      : `${currentP.tag} ${currentP.name} 차례`;
    el.doubleBadge.classList.toggle('hidden', !state.isExtraDoubleTurn);

    if (!isMyTurn()) {
      stopGaugeLoop();
      state.phase = 'WATCHING';
      el.actionModal.classList.add('hidden');
      el.buildModal.classList.add('hidden');
      el.chanceModal.classList.add('hidden');
      el.boardSelectPrompt.classList.add('hidden');
      el.diceControlBox.classList.remove('hidden');
      el.gaugeTrack.classList.add('gauge-locked');
      el.rollActionBtn.disabled = true;
      el.rollActionBtn.classList.remove('pulse-ready');
      el.rollActionBtn.textContent = `⏳ ${getCharacter(currentP.charId).name}님이 진행 중입니다...`;

      const stageDescriptions = {
        READY_ROLL: `${currentP.name}님이 주사위 게이지를 조준 중입니다...`,
        SELECT_FESTIVAL: `🎉 ${currentP.name}님이 축제 땅을 고르는 중입니다...`,
        SELECT_CITY_SWAP: `🔄 ${currentP.name}님이 교환할 땅을 고르는 중입니다...`,
        SELECT_JUMP: `🚀 ${currentP.name}님이 점프할 땅을 고르는 중입니다...`,
        SELECT_START_BONUS: `🏁 ${currentP.name}님이 출발지 보너스 땅을 고르는 중입니다...`,
        SELECT_DEBT_SALE: `🏦 ${currentP.name}님이 지불 자금 마련을 위해 땅을 매각 중입니다...`,
        SELECT_FORCED_SALE: `🏦 ${currentP.name}님이 매각할 땅을 고르는 중입니다...`,
        DECIDE_BUY: `🏗️ ${currentP.name}님이 토지 및 건물 건설을 선택 중입니다...`,
        DECIDE_UPGRADE: `🏗️ ${currentP.name}님이 추가 건설·랜드마크를 선택 중입니다...`,
        DECIDE_SHIELD: `🛡️ ${currentP.name}님이 통행료 면제권 사용 여부를 선택 중입니다...`,
        DECIDE_TAKEOVER: `⚔️ ${currentP.name}님이 땅 인수를 고민 중입니다...`,
        CHANCE_REVEAL: `🗝️ ${currentP.name}님이 황금열쇠를 확인 중입니다...`,
        SELECT_TRAVEL: `🚚 ${currentP.name}님이 커피부릉 출장 목적지를 고르는 중입니다...`,
        SELECT_SHUTTLE: `🚚 ${currentP.name}님이 커피부릉 출장 목적지를 고르는 중입니다...`,
        DECIDE_ISLAND: `⛄ ${currentP.name}님이 무인도 탈출 방법을 고르는 중입니다...`
      };
      el.turnSubtext.textContent = stageDescriptions[state.turnStage] || `${currentP.name}님이 진행 중입니다...`;
      return;
    }

    if (onlineCtx.isBusyActing && !isRestore) return;

    el.gaugeTrack.classList.remove('gauge-locked');

    if (state.turnStage === 'READY_ROLL' || state.turnStage === 'SELECT_TRAVEL' || state.turnStage === 'SELECT_SHUTTLE') {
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

      if (state.turnStage === 'SELECT_TRAVEL' || state.turnStage === 'SELECT_SHUTTLE') {
        player.pendingTravelChoice = true;
        onlineCtx.isBusyActing = false;
        await prepareTurn(false);
        return;
      }
      if (state.turnStage === 'DECIDE_SHIELD' && pd.tileId !== undefined) {
        await handleLandTile(player, state.tiles[pd.tileId], wasDouble, true);
        if (!state || state.phase === 'GAME_OVER') return;
        await finishTurnAfterArrival(player, wasDouble, false);
        return;
      }
      if (state.turnStage === 'SELECT_START_BONUS') {
        await executeStartExactBonus(player);
        if (!state || state.phase === 'GAME_OVER') return;
        await finishTurnAfterArrival(player, wasDouble, false);
        return;
      }
      if (state.turnStage === 'SELECT_FESTIVAL') {
        await executeFestivalChoice(player);
        await finishTurnAfterArrival(player, wasDouble, false);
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
      if (state.turnStage === 'DECIDE_UPGRADE' && pd.tileId !== undefined) {
        await promptUpgradeBuild(player, state.tiles[pd.tileId]);
        if (state.phase === 'GAME_OVER') return;
        await finishTurnAfterArrival(player, wasDouble, false);
        return;
      }
      if (state.turnStage === 'DECIDE_TAKEOVER' && pd.tileId !== undefined) {
        await promptTakeoverLand(player, state.tiles[pd.tileId], wasDouble);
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

  // ================= 4. 컴팩트 보드판 & 상단바 & 하단 독 렌더링 =================
  function setupGameTopHeader() {
    const shortBet = state.betTitle.replace(' 쏘기', '').replace(' 내기', '');
    el.activeBetBadge.textContent = shortBet;
    if (el.gameModeBadge) el.gameModeBadge.classList.add('hidden');
    if (state.mode === 'online') {
      el.onlineRoomBadge.textContent = `🌐 ${state.roomCode}`;
      el.onlineRoomBadge.classList.remove('hidden');
    } else {
      el.onlineRoomBadge.classList.add('hidden');
    }
    updateTopAssetBadge();
  }

  function updateTopAssetBadge() {
    if (!state || !el.topMyAssetText) return;
    if (state.mode === 'online') {
      const myIdx = getMyPlayerIdx();
      const targetP = myIdx >= 0 ? state.players[myIdx] : state.players[state.currentIdx];
      if (targetP) el.topMyAssetText.textContent = `${targetP.cash}만 원`;
    } else {
      const curP = state.players[state.currentIdx];
      if (curP) el.topMyAssetText.textContent = `${curP.tag} ${curP.cash}만 원`;
    }
  }

  function startLocalGame() {
    disconnectOnlineChannel();
    stopConfetti();
    stopGaugeLoop();
    el.receiptModal.classList.add('hidden');
    el.actionModal.classList.add('hidden');
    el.buildModal.classList.add('hidden');
    el.chanceModal.classList.add('hidden');
    el.confirmModal.classList.add('hidden');
    closeTileDetailSheet();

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
        cash: START_CASH,
        pos: 0,
        islandTurns: 0,
        pendingTravelChoice: false,
        shields: 0,
        lapCount: 0
      });
    }

    const tiles = BOARD_TEMPLATE.map((t) => ({
      ...t,
      owner: null,
      buildLevel: 0,
      visits: 0,
      visitsByPlayer: [0, 0, 0, 0],
      isLandmark: false,
      isFestival: false,
      festivalMult: 1
    }));

    state = {
      mode: 'local',
      gameMode: normalizeGameMode(lobbyConfig.gameMode),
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
      imminentWarnedPlayers: [],
      festivalTime: { mult: 1, turnsLeft: 0 },
      stats: { startedAt: Date.now(), maxToll: null },
      result: null
    };
    chanceDeck = [];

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

  // 다이어트된 아기자기한 타일 렌더링 (아이콘 + 2~4글자 이름 + 소유자 컬러띠 + 건물 컵/별 단계)
  function renderBoardTiles() {
    el.boardGrid.querySelectorAll('.board-tile').forEach((node) => node.remove());

    state.tiles.forEach((tile) => {
      const div = document.createElement('div');
      const extraClasses = [];
      if (tile.type === 'land') extraClasses.push('land-tile');
      if (tile.corner) extraClasses.push('corner-tile');
      if (tile.type === 'chance') extraClasses.push('chance-tile');
      if (tile.type === 'shuttle') extraClasses.push('special-tile');
      if (tile.type === 'rest') extraClasses.push('rest-tile');
      if (tile.isTourist) extraClasses.push('tourist-tile');
      if (tile.line) extraClasses.push(`line-${tile.line}`);
      if (tile.row >= 2 && tile.row <= 6) extraClasses.push('side-row-tile');
      if (tile.row === 1) extraClasses.push('top-row-tile');

      div.className = `board-tile ${extraClasses.join(' ')}`;
      div.dataset.tileId = String(tile.id);
      div.dataset.row = String(tile.row);
      div.dataset.col = String(tile.col);
      div.style.gridRow = String(tile.row);
      div.style.gridColumn = String(tile.col);
      div.style.zIndex = String(tile.row + 4);

      div.innerHTML = `
        <div class="tile-owner-ribbon"></div>
        <span class="tile-fest-dot hidden" title="축제 통행료 2배">🎉x2</span>
        <div class="tile-emoji">${tile.emoji}</div>
        <div class="tile-building"></div>
        <span class="tile-flag"></span>
        <span class="tile-lv-badge"></span>
        <div class="tile-short-name">${tile.shortName}</div>
        <div class="tile-toll-pill"></div>
        <div class="tile-tier-stars"></div>
      `;

      div.addEventListener('click', () => {
        if (state && state.phase === 'SELECT_TILE' && isMyTurn() && boardSelectionResolver) {
          if (div.classList.contains('tile-selectable')) {
            playSfx('tap');
            boardSelectionResolver(tile.id);
          }
          return;
        }
        openTileDetailSheet(tile.id);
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

      const festDot = div.querySelector('.tile-fest-dot');
      const tierEl = div.querySelector('.tile-tier-stars');
      const bldEl = div.querySelector('.tile-building');
      const flagEl = div.querySelector('.tile-flag');
      const lvBadgeEl = div.querySelector('.tile-lv-badge');
      const tollPillEl = div.querySelector('.tile-toll-pill');

      const ownerP = tile.type === 'land' && tile.owner !== null ? state.players[tile.owner] : null;
      const isLm = Boolean(tile.isLandmark || tile.buildLevel === 4);

      // 2.5D 입체 건물 렌더링 (1~3차, 4차 랜드마크, 관광지 파빌리온)
      let showKey = '';
      let showRank = 0;
      if (ownerP) {
        if (isLm) {
          showKey = '4';
          showRank = 4;
        } else if (tile.isTourist) {
          showKey = 'T';
          showRank = 1;
        } else {
          const lv = Math.max(0, Math.min(3, tile.buildLevel || 0));
          showKey = lv > 0 ? String(lv) : '';
          showRank = lv;
        }
      }

      if (bldEl) {
        const prevKey = div.dataset.bKey || '';
        const prevRank = Number(div.dataset.bRank || 0);
        if (showKey !== prevKey) {
          div.dataset.bKey = showKey;
          div.dataset.bRank = String(showRank);
          div.dataset.bLv = showKey === 'T' ? '1' : (showKey || '0');
          bldEl.innerHTML = showKey ? buildingSvg(showKey === 'T' ? 'T' : Number(showKey)) : '';
          if (showKey && showRank >= prevRank) {
            bldEl.classList.remove('pop-build');
            void bldEl.offsetWidth;
            bldEl.classList.add('pop-build');
          }
        }
        div.classList.toggle('has-building', Boolean(showKey));
      }

      // 모서리 소유자 깃발 배지 (좁은 칸에서도 안 겹치게 컴팩트 표기)
      if (flagEl) {
        if (ownerP) {
          flagEl.textContent = ownerP.tag;
          flagEl.style.background = ownerP.color;
          flagEl.classList.add('on');
        } else {
          flagEl.textContent = '';
          flagEl.classList.remove('on');
        }
      }

      // 단계 & 인수불가 방패 뱃지 (좁은 칸에서도 좌측 깃발과 절대 겹치지 않는 컴팩트 표기)
      if (lvBadgeEl) {
        if (ownerP && !tile.isTourist && isLm) {
          lvBadgeEl.textContent = '👑🛡️';
          lvBadgeEl.title = '4단계 랜드마크 · 상대방 인수 불가';
          lvBadgeEl.dataset.lv = '4';
          lvBadgeEl.classList.add('on');
        } else if (ownerP && tile.isTourist) {
          const tCnt = Math.max(1, getOwnedTouristCount(tile.owner));
          const tMult = getTouristMultByCount(tCnt);
          lvBadgeEl.textContent = `🛡️x${tMult}`;
          lvBadgeEl.title = `진안 관광지 ${tCnt}곳 보유 (${tMult}배) · 인수 불가`;
          lvBadgeEl.dataset.lv = 'T';
          lvBadgeEl.classList.add('on');
        } else if (ownerP && (tile.buildLevel || 0) >= 1) {
          const lv = tile.buildLevel || 1;
          lvBadgeEl.textContent = `Lv${lv}`;
          lvBadgeEl.title = `${lv}단계 건물`;
          lvBadgeEl.dataset.lv = String(lv);
          lvBadgeEl.classList.add('on');
        } else if (ownerP) {
          lvBadgeEl.textContent = '부지';
          lvBadgeEl.title = '토지 보유';
          lvBadgeEl.dataset.lv = '0';
          lvBadgeEl.classList.add('on');
        } else {
          lvBadgeEl.textContent = '';
          lvBadgeEl.title = '';
          lvBadgeEl.classList.remove('on');
        }
      }

      if (tile.type === 'land') {
        div.classList.toggle('landmark-built', Boolean(ownerP && !tile.isTourist && isLm));
        const fMult = ownerP ? getTileFestivalMult(tile) : 1;

        if (ownerP) {
          div.classList.add('owned-tile');
          div.style.setProperty('--owner-color', ownerP.color);
          div.style.setProperty('--owner-soft', ownerP.soft);

          const curToll = calculateToll(tile);
          const festIcon = fMult >= 4 ? '🎆' : (fMult >= 2 ? '🎉' : '');
          if (tollPillEl) {
            tollPillEl.textContent = `${festIcon}${curToll}만`;
            tollPillEl.classList.add('on');
            tollPillEl.classList.toggle('high-toll', curToll >= 25 || isLm || fMult >= 4);
          }
          tierEl.textContent = '';
        } else {
          div.classList.remove('owned-tile');
          div.style.removeProperty('--owner-color');
          div.style.removeProperty('--owner-soft');
          if (tollPillEl) {
            tollPillEl.textContent = '';
            tollPillEl.classList.remove('on', 'high-toll');
          }
          tierEl.textContent = tile.isTourist ? `🏝️${tile.price}만` : `${tile.price}만`;
        }

        if (festDot) {
          if (fMult >= 4) {
            festDot.textContent = '🎆x4';
            festDot.classList.add('fest-x4');
            festDot.classList.remove('hidden');
          } else if (fMult >= 2) {
            festDot.textContent = '🎉x2';
            festDot.classList.remove('fest-x4', 'hidden');
          } else {
            festDot.classList.add('hidden');
            festDot.classList.remove('fest-x4');
          }
        }
      } else {
        if (tollPillEl) {
          tollPillEl.textContent = '';
          tollPillEl.classList.remove('on', 'high-toll');
        }
        const cornerHints = {
          start: `+${START_SALARY}만`,
          rest: `+${REST_BONUS}만`,
          shuttle: '출장예약',
          island: `탈출${ISLAND_BAIL}만`,
          festival: 'x2·x4',
          chance: '찬스'
        };
        tierEl.textContent = cornerHints[tile.type] || '';
      }
    });
  }

  // 하단 독 4인 미니 프로필 뱃지 렌더링 (터치 시 상세 독점/보유 현황 시트 표시)
  function renderPlayerHuds() {
    if (!state) return;
    el.turnCounterBadge.textContent = `${state.turnCount}턴`;
    updateTopAssetBadge();

    const myIdx = getMyPlayerIdx();

    // 독점 임박(클래식) 최초 감지 시 '독점 찬스!' 배너 (같은 상태에서는 1회만)
    if (state.turnCount <= 1) imminentSeen.clear();
    // 보유금 변동 추적 (새 판 시작 시 초기화)
    if (state.players.every((pp) => pp.cash === START_CASH)) {
      Object.keys(lastCashSeen).forEach((k) => delete lastCashSeen[k]);
      Object.keys(cashDelta).forEach((k) => delete cashDelta[k]);
    }
    state.players.forEach((pp, i) => {
      const ck = `${state.roomCode || 'local'}:${i}`;
      const prev = lastCashSeen[ck];
      if (prev !== undefined && prev !== pp.cash) cashDelta[ck] = { val: pp.cash - prev, at: Date.now() };
      lastCashSeen[ck] = pp.cash;
    });

    if (!Array.isArray(state.imminentWarnedPlayers)) state.imminentWarnedPlayers = [];
    state.players.forEach((p, i) => {
      const key = `${state.roomCode || 'local'}:${i}`;
      if (getPlayerMonopolyStats(i).hasImminentWarning) {
        if (!imminentSeen.has(key)) {
          imminentSeen.add(key);
          if (!state.imminentWarnedPlayers.includes(i)) state.imminentWarnedPlayers.push(i);
          const warnMsg = `🚨 [${p.name}] 진안 관광지 독점까지 단 1곳!`;
          playSfx('warn');
          setTicker(warnMsg);
          showToast(warnMsg, 3600);
          showComicBanner(warnMsg, 'danger');
        }
      } else {
        imminentSeen.delete(key);
        state.imminentWarnedPlayers = state.imminentWarnedPlayers.filter((idx) => idx !== i);
      }
    });

    el.playerHudList.innerHTML = state.players.map((p, idx) => {
      const isActive = idx === state.currentIdx;
      const isMe = state.mode === 'online' && idx === myIdx;
      const mStats = getPlayerMonopolyStats(idx);

      let cornerPill = '';
      if (mStats.hasImminentWarning) {
        cornerPill = `<span class="mini-alert-dot">🚨관광지${mStats.touristCount}/${mStats.touristTotal}</span>`;
      } else if (p.pendingTravelChoice) {
        cornerPill = '<span class="mini-alert-dot">🚚출장대기</span>';
      } else if (p.shields > 0) {
        cornerPill = '<span class="mini-alert-dot">🛡️면제권</span>';
      } else if (p.islandTurns > 0) {
        cornerPill = '<span class="mini-alert-dot">⛄무인도</span>';
      }

      const ck2 = `${state.roomCode || 'local'}:${idx}`;
      const dl = cashDelta[ck2];
      const elapsed = dl ? Date.now() - dl.at : 99999;
      const recent = dl && elapsed < 1700;
      const flashCls = recent ? (dl.val > 0 ? 'cash-flash-up' : 'cash-flash-down') : '';
      const delayStyle = recent ? `style="animation-delay:-${elapsed}ms"` : '';
      const deltaChip = recent
        ? `<span class="cash-delta ${dl.val > 0 ? 'up' : 'down'}" ${delayStyle}>${dl.val > 0 ? '+' : '-'}${Math.abs(dl.val)}만</span>`
        : '';
      let statusChip = '';
      if (isActive) {
        const canBuild = p.cash >= getCheapestBuildCost(p);
        statusChip = `<span class="turn-flag">${isMe ? '내 차례!' : '차례'}</span>`
          + `<span class="build-chip ${canBuild ? 'ok' : 'no'}">${canBuild ? '🏗️ 건설 가능' : '💸 자금 부족'}</span>`;
      }

      return `
        <div
          class="player-hud-card ${isActive ? 'active-turn' : ''}${isMe ? ' is-me' : ''}"
          data-player-idx="${idx}"
          style="--p-color:${p.color}; --p-soft:${p.soft}"
          title="터치하여 보유 땅·독점 진행도 보기"
        >
          ${cornerPill}
          <div class="mini-avatar-wrap">
            ${p.svg}
            <span class="mini-p-dot">${p.tag}</span>
          </div>
          <div class="mini-info">
            <div class="mini-name-line">
              <span class="mini-name">${isMe ? `나·${p.name}` : p.name}</span>
            </div>
            <div class="mini-cash ${p.cash <= 25 ? 'low-cash' : ''} ${flashCls}" ${delayStyle}>
              <span class="cash-amt">${p.cash}</span><span class="cash-unit">만 원</span>${deltaChip}
            </div>
            ${statusChip ? `<div class="mini-status">${statusChip}</div>` : ''}
          </div>
        </div>
      `;
    }).join('');

    el.playerHudList.querySelectorAll('.player-hud-card').forEach((cardEl) => {
      cardEl.addEventListener('click', () => {
        openPlayerDetailSheet(Number(cardEl.dataset.playerIdx));
      });
    });
  }

  function renderTokens(recreate = false) {
    if (!state) return;
    if (recreate) {
      el.tokensLayer.innerHTML = '';
      state.players.forEach((p) => {
        const token = document.createElement('div');
        token.className = `board-token tk-p${Math.min(3, p.idx)}`;
        token.id = `token-p${p.idx}`;
        token.style.setProperty('--token-color', p.color);
        token.innerHTML = buildTokenFigureHTML(p);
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
      2: [[-8, 3], [8, 3]],
      3: [[-9, -4], [9, -4], [0, 8]],
      4: [[-9, -6], [9, -6], [-9, 8], [9, 8]]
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

  // ================= 5. 거리 조준 게이지 & 펄스 주사위 컨트롤 =================
  function startGaugeLoop() {
    stopGaugeLoop();
    lastFrameTime = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
      lastFrameTime = now;
      gaugeValue += gaugeDir * 140 * dt;
      if (gaugeValue >= 96) {
        gaugeValue = 96;
        gaugeDir = -1;
      } else if (gaugeValue <= 4) {
        gaugeValue = 4;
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
      ? `🔥 ${player.name} 한 번 더!`
      : `${player.tag} ${player.name} 차례`;
    el.doubleBadge.classList.toggle('hidden', !isExtraDoubleTurn);
    el.diceSumBubble.classList.add('hidden');

    if (isOnlineMode() && !isMyTurn()) {
      syncOnlineTurnView(false);
      return;
    }

    // [커피부릉 출장(세계여행)]: 이전 턴에 출장 칸에 도착했다면 주사위 대신 원하는 칸을 직접 클릭해 즉시 이동!
    if (player.pendingTravelChoice && player.islandTurns === 0) {
      if (state.phase === 'SELECT_TILE' && Boolean(boardSelectionResolver)) return;
      onlineCtx.isBusyActing = true;
      let landedOnIslandAfterTravel = false;
      try {
        stopGaugeLoop();
        state.turnStage = 'SELECT_TRAVEL';
        el.turnTitle.textContent = `🚚 ${player.name} 커피부릉 출장!`;
        el.turnSubtext.textContent = '주사위 대신 이동할 원하는 칸을 보드에서 직접 클릭하세요!';
        el.gaugeTrack.classList.add('gauge-locked');
        el.rollActionBtn.disabled = true;
        el.rollActionBtn.classList.remove('pulse-ready');
        el.rollActionBtn.textContent = '🚚 보드에서 목적지 칸을 선택하세요!';

        if (isOnlineMode()) {
          await pushOnlineGameState({
            ticker: `🚚 ${player.name}님이 커피부릉 출장 목적지를 고르고 있습니다!`
          });
        }

        const targetId = await promptBoardTileSelection(
          state.tiles.filter((t) => t.id !== player.pos).map((t) => t.id),
          '🚚 커피부릉 출장! 즉시 이동할 원하는 칸을 클릭하세요!'
        );
        if (!state || state.phase === 'GAME_OVER') return;

        player.pendingTravelChoice = false;
        renderPlayerHuds();

        const fromPos = player.pos;
        const steps = (targetId - fromPos + BOARD_SIZE) % BOARD_SIZE;
        await movePlayerSteps(player, steps);
        if (!state || state.phase === 'GAME_OVER') return;

        state.pendingData = null;
        const arriveMsg = `🚚 ${player.name}님이 커피부릉 출장으로 [${state.tiles[player.pos].name}]에 도착했습니다!`;
        setTicker(arriveMsg);
        if (isOnlineMode()) {
          await pushOnlineGameState({
            move: { playerIdx: player.idx, fromPos, steps },
            ticker: arriveMsg
          });
        }

        await handleTileArrival(player, player.pos, false, false);
        if (!state || state.phase === 'GAME_OVER') return;
        landedOnIslandAfterTravel = player.pos === ISLAND_TILE_ID;
      } finally {
        onlineCtx.isBusyActing = false;
      }
      await finishTurnAfterArrival(player, false, landedOnIslandAfterTravel);
      return;
    }

    // 무인도(폭설 고립): 보석금 즉시 탈출 vs 주사위 더블 노리기 선택
    if (player.islandTurns > 0) {
      onlineCtx.isBusyActing = true;
      try {
        state.turnStage = 'DECIDE_ISLAND';
        if (isOnlineMode()) {
          await pushOnlineGameState({
            ticker: `⛄ ${player.name}님이 폭설 탈출 방법을 선택 중입니다...`
          });
        }

        const canPayBail = player.cash >= ISLAND_BAIL;
        const payBail = await showDecisionModal({
          badge: '폭설 고립 탈출',
          emoji: '⛄',
          title: '어떻게 탈출할까요?',
          desc: canPayBail
            ? `보석금 ${ISLAND_BAIL}만 원을 내고 바로 출발하거나, 주사위 더블에 도전하세요!`
            : `보석금(${ISLAND_BAIL}만 원)이 부족합니다. 더블을 노려 탈출에 도전하세요!`,
          rows: [
            ['보석금', `${ISLAND_BAIL}만 원`],
            ['보유 원두', `${player.cash}만 원`]
          ],
          primaryText: canPayBail ? `💸 ${ISLAND_BAIL}만 내고 즉시 출발` : '보석금 부족',
          primaryDisabled: !canPayBail,
          secondaryText: '🎲 더블 노리기'
        });

        if (!state || state.phase === 'GAME_OVER') return;

        if (payBail && canPayBail) {
          player.cash -= ISLAND_BAIL;
          player.islandTurns = 0;
          playSfx('pay');
          renderPlayerHuds();
          const bailMsg = `💸 ${player.name}님이 보석금 ${ISLAND_BAIL}만 원으로 즉시 탈출했습니다!`;
          const popups = [
            { targetType: 'tile', targetId: ISLAND_TILE_ID, text: '💸 탈출!', variant: 'special' },
            { targetType: 'player', targetId: player.idx, text: `-${ISLAND_BAIL}만`, variant: 'minus' }
          ];
          spawnFloatingText(getTileEl(ISLAND_TILE_ID), '💸 탈출!', 'special');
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
    el.rollActionBtn.classList.add('pulse-ready');

    if (player.islandTurns > 0) {
      el.turnSubtext.textContent = '더블이 나오면 폭설에서 즉시 탈출해요!';
      el.rollActionBtn.textContent = '🎲 탈출 주사위 굴리기!';
    } else {
      el.turnSubtext.textContent = '원하는 거리 구간에 맞춰 버튼을 누르세요!';
      el.rollActionBtn.textContent = '🎲 주사위 굴리기!';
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
    el.rollActionBtn.classList.remove('pulse-ready');
    playSfx('roll');

    try {
      const player = state.players[state.currentIdx];

      let aimZone = 'mid';
      let aimLabel = '중거리(6~8)';
      if (gaugeValue < 33.34) {
        aimZone = 'short';
        aimLabel = '근거리(2~5)';
        spawnFloatingText(el.gaugeTrack, '🎯 근거리!', 'plus');
      } else if (gaugeValue < 66.67) {
        aimZone = 'mid';
        spawnFloatingText(el.gaugeTrack, '🎯 중거리!', 'special');
      } else {
        aimZone = 'long';
        aimLabel = '원거리(9~12)';
        spawnFloatingText(el.gaugeTrack, '🎯 원거리!', 'special');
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

      for (let i = 0; i < 6; i++) {
        renderDieFace(el.die1, Math.floor(Math.random() * 6) + 1);
        renderDieFace(el.die2, Math.floor(Math.random() * 6) + 1);
        await sleep(56);
      }

      el.die1.classList.remove('rolling');
      el.die2.classList.remove('rolling');
      renderDieFace(el.die1, d1);
      renderDieFace(el.die2, d2);

      el.diceSumBubble.textContent = String(sum);
      el.diceSumBubble.classList.remove('hidden');

      if (isDouble) {
        el.doubleBadge.classList.remove('hidden');
        spawnFloatingText(el.die1, '✨ DOUBLE!', 'special');
        showComicBanner('🎲 DOUBLE!', 'chance');
      }

      await sleep(260);

      if (player.islandTurns > 0) {
        if (isDouble) {
          player.islandTurns = 0;
          renderPlayerHuds();
          const msg = `🔥 더블(${d1},${d2})! ${player.name}님이 폭설에서 탈출합니다!`;
          setTicker(msg);
          spawnFloatingText(getTileEl(player.pos), '⛄ 탈출!', 'plus');

          const fromPos = player.pos;
          await sleep(280);
          await movePlayerSteps(player, sum);
          if (!state || state.phase === 'GAME_OVER') return;

          if (isOnlineMode()) {
            await pushOnlineGameState({
              move: { playerIdx: player.idx, fromPos, steps: sum },
              popups: [{ targetType: 'tile', targetId: fromPos, text: '⛄ 탈출!', variant: 'plus' }],
              ticker: msg
            });
          }

          await handleTileArrival(player, player.pos, false, true);
          if (!state || state.phase === 'GAME_OVER') return;
          await finishTurnAfterArrival(player, false, false);
          return;
        } else {
          player.islandTurns = 0;
          renderPlayerHuds();
          const msg = `⛄ (${d1},${d2}) 더블 실패! 이번 턴은 따뜻하게 쉬어갑니다.`;
          setTicker(msg);
          spawnFloatingText(getTileEl(player.pos), '⛄ 1턴 휴식', 'special');

          if (isOnlineMode()) {
            await pushOnlineGameState({
              popups: [{ targetType: 'tile', targetId: player.pos, text: '⛄ 1턴 휴식', variant: 'special' }],
              ticker: msg
            });
          }

          await sleep(780);
          await finishTurnAfterArrival(player, false, true);
          return;
        }
      }

      // 3연속 더블 무인도(폭설 고립) 직행: 남은 더블 카운트 0으로 초기화 후 즉시 턴 종료
      if (isDouble && state.consecutiveDoubles >= 2) {
        state.consecutiveDoubles = 0;
        state.isExtraDoubleTurn = false;
        player.pendingTravelChoice = false;
        player.pos = ISLAND_TILE_ID;
        player.islandTurns = 1;
        state.activeTileLanding = ISLAND_TILE_ID;
        playSfx('pay');
        triggerScreenShake();
        positionAllTokens();
        updateBoardTilesUI();
        renderPlayerHuds();

        const tripleDoubleMsg = `🚨 3연속 더블! ${player.name}님이 폭설 고립 칸으로 직행합니다!`;
        setTicker(tripleDoubleMsg);
        spawnFloatingText(getTileEl(ISLAND_TILE_ID), '🚨 3연속 더블!', 'minus');

        if (isOnlineMode()) {
          await pushOnlineGameState({
            shake: true,
            popups: [{ targetType: 'tile', targetId: ISLAND_TILE_ID, text: '🚨 3연속 더블!', variant: 'minus' }],
            ticker: tripleDoubleMsg
          });
        }

        await showSimpleNoticeModal({
          badge: '3연속 더블!',
          emoji: '🚨',
          title: '폭설 고립 직행!',
          desc: '연속 3번 더블이 나와 폭설 고립 칸으로 이동하며 턴이 종료됩니다.'
        });

        await advanceToNextPlayer();
        return;
      }

      const moveMsg = `🎲 ${player.name} (${aimLabel}) → ${d1}+${d2}=${sum}칸 이동!`;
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

      const landedOnIsland = player.pos === ISLAND_TILE_ID;
      await handleTileArrival(player, player.pos, isDouble, true);
      if (!state || state.phase === 'GAME_OVER') return;

      await finishTurnAfterArrival(player, isDouble, landedOnIsland);
    } finally {
      onlineCtx.isBusyActing = false;
    }
  }

  async function finishTurnAfterArrival(player, isDouble, landedOnIsland) {
    if (!state || state.phase === 'GAME_OVER') return;
    onlineCtx.isBusyActing = false;

    const blockExtraTurn = landedOnIsland || player.pos === ISLAND_TILE_ID || player.islandTurns > 0 || Boolean(player.pendingTravelChoice);
    if (isDouble && !blockExtraTurn) {
      state.consecutiveDoubles += 1;
      state.isExtraDoubleTurn = true;
      state.turnStage = 'READY_ROLL';
      state.pendingData = null;
      const bonusMsg = `🔥 DOUBLE! ${player.name}님 한 번 더 굴리세요! (${state.consecutiveDoubles}/2)`;
      setTicker(bonusMsg);

      if (isOnlineMode()) {
        await pushOnlineGameState({ ticker: bonusMsg });
      }
      await sleep(320);
      prepareTurn(true);
    } else {
      await advanceToNextPlayer();
    }
  }

  async function movePlayerSteps(player, steps) {
    state.phase = 'MOVING';
    const tokenEl = document.getElementById(`token-p${player.idx}`);

    for (let s = 1; s <= steps; s++) {
      player.pos = (player.pos + 1) % BOARD_SIZE;
      state.activeTileLanding = player.pos;
      playSfx('step');

      if (tokenEl) {
        tokenEl.classList.remove('hopping');
        void tokenEl.offsetWidth;
        tokenEl.classList.add('hopping');
      }
      positionAllTokens();
      updateBoardTilesUI();

      if (player.pos === 0) {
        player.lapCount = (Number(player.lapCount) || 0) + 1;
        player.cash += START_SALARY;
        playSfx('buy');
        renderPlayerHuds();
        spawnFloatingText(getTileEl(0), `🏁 +${START_SALARY}만!`, 'plus');
        spawnFloatingText(getPlayerCardEl(player.idx), `+${START_SALARY}만`, 'plus');
        setTicker(`🏁 ${player.name}님 출발지 통과! 월급 +${START_SALARY}만 원!`);
      }

      await sleep(195);
    }
    await sleep(110);
  }

  // ================= 6. 칸 도착 이벤트 & 상세 바텀시트 액션 =================
  async function executeFestivalChoice(player) {
    const myLands = state.tiles.filter((t) => t.type === 'land' && t.owner === player.idx);
    if (myLands.length === 0) return;

    const upgradable = myLands.filter((t) => getTileFestivalMult(t) < 4);
    const selectable = upgradable.length > 0 ? upgradable : myLands;

    state.turnStage = 'SELECT_FESTIVAL';
    if (isOnlineMode()) {
      await pushOnlineGameState({
        ticker: `🎉 ${player.name}님이 진안 축제를 개최할 땅을 선택 중입니다!`
      });
    }

    const chosenTileId = await promptBoardTileSelection(
      selectable.map((t) => t.id),
      '🎉 축제를 열 [내 땅(일반·관광지)]을 클릭하세요! (x2배, 중복 개최 시 최대 x4배)'
    );
    if (!state || state.phase === 'GAME_OVER') return;

    const targetLand = state.tiles[chosenTileId];
    const prevMult = getTileFestivalMult(targetLand);
    const nextMult = prevMult >= 2 ? 4 : 2;
    targetLand.festivalMult = nextMult;
    targetLand.isFestival = true;
    state.pendingData = null;

    playSfx('landmark');
    updateBoardTilesUI();

    const badgeTxt = nextMult >= 4 ? '🎆 FESTIVAL x4!' : '🎉 FESTIVAL x2!';
    const msg = nextMult >= 4
      ? `🎆 [${targetLand.name}] 축제 중복 개최로 최대 x4배 달성! (통행료 ${calculateToll(targetLand)}만 원)`
      : `🎉 [${targetLand.name}] 진안 축제 개최(x2)! (통행료 ${calculateToll(targetLand)}만 원)`;
    spawnFloatingText(getTileEl(chosenTileId), badgeTxt, 'special');
    if (nextMult >= 4) showComicBanner(`🎆 ${targetLand.shortName} 축제 x4!`, 'gold');
    setTicker(msg);

    if (isOnlineMode()) {
      await pushOnlineGameState({
        popups: [{ targetType: 'tile', targetId: chosenTileId, text: badgeTxt, variant: 'special' }],
        ticker: msg
      });
    }
    await sleep(480);
  }

  // 커피부릉 출장(세계여행) 칸 도착: 출장 대기 상태 ON -> 다음 내 턴에 원하는 칸 클릭 이동
  async function handleArrivalAtTravelTile(player) {
    player.pendingTravelChoice = true;
    state.consecutiveDoubles = 0;
    state.isExtraDoubleTurn = false;
    playSfx('buy');
    renderPlayerHuds();
    updateBoardTilesUI();

    const msg = `🚚 ${player.name}님 커피부릉 출장 접수 완료! 다음 턴에 원하는 칸을 클릭해 즉시 이동합니다.`;
    spawnFloatingText(getTileEl(SHUTTLE_TILE_ID), '🚚 출장 예약!', 'special');
    setTicker(msg);

    if (isOnlineMode()) {
      await pushOnlineGameState({
        popups: [{ targetType: 'tile', targetId: SHUTTLE_TILE_ID, text: '🚚 출장 예약!', variant: 'special' }],
        ticker: msg
      });
    }

    await showSimpleNoticeModal({
      badge: '🚚 커피부릉 출장 (세계여행)',
      emoji: '🚚',
      title: '다음 턴 원하는 곳으로 출발!',
      desc: '커피부릉 출장이 예약되었습니다! 다음 내 턴이 오면 주사위를 굴리지 않고 보드에서 원하는 칸을 직접 클릭해 즉시 이동할 수 있어요.'
    });
  }

  // 클래식 보너스: 주사위로 출발지에 정확히 멈추면 내 일반 땅 1곳 무료 1단계 업그레이드 (3단계 땅은 랜드마크 승격)
  async function executeStartExactBonus(player) {
    const candidates = state.tiles.filter(
      (t) => t.type === 'land' && !t.isTourist && t.owner === player.idx && !t.isLandmark && (t.buildLevel || 0) < 4
    );
    if (candidates.length === 0) {
      const msg = '🏁 출발지 정확히 도착! 하지만 무료로 증축할 일반 땅이 없어요.';
      setTicker(msg);
      if (isOnlineMode()) await pushOnlineGameState({ ticker: msg });
      await sleep(420);
      return;
    }

    state.turnStage = 'SELECT_START_BONUS';
    if (isOnlineMode()) {
      await pushOnlineGameState({ ticker: `🏁 ${player.name}님이 출발지 보너스 땅을 선택 중입니다!` });
    }
    const pickedId = await promptBoardTileSelection(
      candidates.map((t) => t.id),
      '🏁 출발지 정확히 도착! 무료 1단계 업그레이드할 [내 일반 땅]을 클릭하세요!'
    );
    if (!state || state.phase === 'GAME_OVER') return;

    const tile = state.tiles[pickedId];
    const nextLv = Math.min(4, (tile.buildLevel || 0) + 1);
    tile.buildLevel = nextLv;
    tile.isLandmark = tile.buildLevel === 4;
    tile.visits = Math.max(Number(tile.visits) || 0, tile.buildLevel);
    state.pendingData = null;
    playSfx(tile.isLandmark ? 'landmark' : 'buy');
    renderPlayerHuds();
    updateBoardTilesUI();

    const label = tile.isLandmark ? '👑🛡️ 무료 랜드마크!' : `🎁 무료 ${tile.buildLevel}단계!`;
    const msg = `🏁 출발지 정확히 도착 보너스! [${tile.name}] ${tile.isLandmark ? '랜드마크(인수불가) 승격' : tile.buildLevel + '단계 무료 증축'}!`;
    spawnFloatingText(getTileEl(tile.id), label, 'special');
    setTicker(msg);
    if (isOnlineMode()) {
      await pushOnlineGameState({
        popups: [{ targetType: 'tile', targetId: tile.id, text: label, variant: 'special' }],
        ticker: msg
      });
    }
    await sleep(480);
  }

  async function handleTileArrival(player, tileId, isDouble, fromDice = false) {
    if (!state || state.phase === 'GAME_OVER') return;
    const tile = state.tiles[tileId];

    switch (tile.type) {
      case 'start': {
        setTicker(`🏁 ${player.name}님이 출발점에 도착했습니다!`);
        await sleep(260);
        break;
      }

      case 'island': {
        state.consecutiveDoubles = 0;
        state.isExtraDoubleTurn = false;
        player.islandTurns = 1;
        player.pendingTravelChoice = false;
        renderPlayerHuds();
        const msg = `⛄ ${player.name}님이 폭설 고립 칸에 갇혔습니다!`;
        spawnFloatingText(getTileEl(ISLAND_TILE_ID), '⛄ 폭설 고립!', 'special');
        setTicker(msg);

        if (isOnlineMode()) {
          await pushOnlineGameState({
            popups: [{ targetType: 'tile', targetId: ISLAND_TILE_ID, text: '⛄ 폭설 고립!', variant: 'special' }],
            ticker: msg
          });
        }

        await showSimpleNoticeModal({
          badge: '코너 특수칸',
          emoji: '⛄',
          title: '폭설 고립 (무인도)',
          desc: `다음 턴 시작 시 [보석금 ${ISLAND_BAIL}만 원 지불 후 즉시 이동] 또는 [주사위 더블 탈출]을 선택할 수 있어요.`
        });
        break;
      }

      case 'rest': {
        player.cash += REST_BONUS;
        playSfx('buy');
        renderPlayerHuds();
        const restMsg = `🛋️ ${player.name}님이 쉼터에서 커피 한 잔! 용돈 +${REST_BONUS}만 원`;
        spawnFloatingText(getTileEl(tile.id), `🛋️ +${REST_BONUS}만`, 'plus');
        spawnFloatingText(getPlayerCardEl(player.idx), `+${REST_BONUS}만`, 'plus');
        setTicker(restMsg);
        if (isOnlineMode()) {
          await pushOnlineGameState({
            popups: [
              { targetType: 'tile', targetId: tile.id, text: `🛋️ +${REST_BONUS}만`, variant: 'plus' },
              { targetType: 'player', targetId: player.idx, text: `+${REST_BONUS}만`, variant: 'plus' }
            ],
            ticker: restMsg
          });
        }
        await sleep(420);
        break;
      }

      case 'festival': {
        const myLands = state.tiles.filter((t) => t.type === 'land' && t.owner === player.idx);
        if (myLands.length === 0) {
          const msg = `🎉 진안고원 축제에 도착했지만 아직 보유한 땅이 없어요.`;
          setTicker(msg);
          spawnFloatingText(getTileEl(12), '보유 땅 없음', 'special');
          if (isOnlineMode()) {
            await pushOnlineGameState({
              popups: [{ targetType: 'tile', targetId: 12, text: '보유 땅 없음', variant: 'special' }],
              ticker: msg
            });
          }
          await sleep(480);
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
        await handleArrivalAtTravelTile(player);
        break;
      }

      case 'land': {
        await handleLandTile(player, tile, isDouble);
        break;
      }
    }
  }

  // 4단계 체크박스형 건설 선택 모달 (신규 매입 시 최대 2단계 / 재방문·인수 직후 3단계 / 3단계 완공 시 4단계 랜드마크)
  // 방문 해금 상한선(1~4회)과 1턴 1단계 건설을 분리한 건설 모달
  function showCheckboxBuildModal(player, tile, isFirstBuy) {
    closeTileDetailSheet();

    const curLv = isFirstBuy ? -1 : (tile.buildLevel || 0);
    const nextStepLv = isFirstBuy ? 2 : curLv + 1;
    const minTarget = isFirstBuy ? 0 : nextStepLv;

    const visitCount = Math.max(1, getPlayerVisitCount(tile, player.idx));
    const unlockedLv = getUnlockedLevel(tile, player.idx);

    // 빈 땅 첫 매입은 1회 방문 해금(Lv.1~2) 이내 선택 가능, 재방문은 행동(턴)당 1단계(curLv + 1)씩 상승!
    const maxTarget = Math.min(nextStepLv, unlockedLv);

    if (maxTarget < minTarget) {
      const needVisits = minTarget >= 4 ? 3 : (minTarget >= 3 ? 2 : 1);
      const lockMsg = `🔒 내 직접 방문 ${visitCount}회 (해금 상한 ${stageLabelShort(unlockedLv)}). `
        + `${stageLabelShort(minTarget)} 업그레이드는 직접 방문 ${needVisits}회 달성 시 해금됩니다!`;
      setTicker(lockMsg);
      return showSimpleNoticeModal({
        badge: '🔒 방문 횟수 해금 대기',
        emoji: '🔒',
        title: tile.name,
        desc: lockMsg
      }).then(() => null);
    }

    state.phase = 'MODAL';
    const isLandmarkStep = !isFirstBuy && nextStepLv === 4;

    const calcTotalCostForTarget = (targetLv) => {
      let sum = 0;
      const startLv = isFirstBuy ? 0 : curLv + 1;
      for (let s = startLv; s <= targetLv; s++) {
        sum += getStageBuildCost(tile, s);
      }
      return sum;
    };

    let selectedTarget = minTarget;
    for (let lv = maxTarget; lv >= minTarget; lv--) {
      if (calcTotalCostForTarget(lv) <= player.cash) {
        selectedTarget = lv;
        break;
      }
    }

    const lineObj = COLOR_LINES.find((l) => l.id === tile.line);
    const lineTitle = lineObj ? lineObj.name : `${tile.line}라인`;
    el.buildModalBadge.textContent = isFirstBuy
      ? `${lineTitle} · 첫 방문 매입 (Lv.1~2 해금)`
      : (isLandmarkStep ? `${lineTitle} · 👑🛡️ 4차 랜드마크 승격!` : `${lineTitle} · 1단계 증축 (${stageLabelShort(maxTarget)})`);
    el.buildModalEmoji.textContent = tile.emoji;
    el.buildModalTitle.textContent = tile.name;
    el.buildModalSubtitle.textContent = isFirstBuy
      ? '1회 방문으로 Lv.1~2가 해금되었습니다! 보유 자금에 맞춰 원하는 단계를 선택하세요.'
      : (isLandmarkStep
          ? '직접 방문 3회 이상 & 3차 건물 완공! 상대가 절대 인수할 수 없는 4차 랜드마크를 세울까요?'
          : `재방문 시 한 턴에 1단계씩 증축합니다. 이번 방문으로 ${stageLabelShort(maxTarget)} 증축이 가능합니다!`);
    if (el.buildLocalGuide) el.buildLocalGuide.innerHTML = renderLocalGuideBoxHtml(tile);
    if (el.buildUnlockInfo) el.buildUnlockInfo.innerHTML = buildUnlockInfoHtml(visitCount, unlockedLv, maxTarget, isFirstBuy);

    el.buildCancelBtn.textContent = isFirstBuy ? '그냥 지나가기' : '이번 턴 증축 안 함';

    const renderRowsAndSummary = () => {
      const baseT = getBaseToll(tile);
      const rowsHtml = BUILD_STAGES.map((st) => {
        const lv = st.level;
        const stepCost = getStageBuildCost(tile, lv);
        const stepToll = calculateToll(tile, lv);
        const isBuilt = !isFirstBuy && lv <= curLv;
        const isLocked = lv > maxTarget;
        const isChecked = !isBuilt && !isLocked && lv <= selectedTarget;
        const isLmRow = lv === 4;

        let rowClass = 'build-stage-row';
        if (isLmRow) rowClass += ' landmark-row';
        if (isBuilt) rowClass += ' already-built';
        else if (isLocked) rowClass += ' locked-stage';
        else if (isChecked) rowClass += ' checked';

        let checkMark = '';
        if (isBuilt || isChecked) checkMark = '✓';
        else if (isLocked) checkMark = '🔒';

        let rightTag = `+${stepCost}만`;
        if (isBuilt) rightTag = '완공됨';
        else if (isLocked) {
          const reqV = lv >= 4 ? 3 : (lv === 3 ? 2 : 1);
          rightTag = lv > unlockedLv ? `방문 ${reqV}회 해금` : '다음 재방문 시';
        }

        const lockExtra = lv === 4 ? ' · 🛡️인수불가' : '';

        return `
          <div class="${rowClass}" data-stage-lv="${lv}">
            <div class="stage-check-box">${checkMark}</div>
            <div class="stage-info-main">
              <div class="stage-name-line">
                <span>${st.icon} ${st.name}</span>
              </div>
              <div class="stage-toll-hint">통행료 ${stepToll}만 원 (${st.lv1Ratio}${lockExtra})</div>
            </div>
            <div class="stage-cost-tag">${rightTag}</div>
          </div>
        `;
      }).join('');

      el.buildStageList.innerHTML = rowsHtml;

      const totalCost = calcTotalCostForTarget(selectedTarget);
      const expectedToll = calculateToll(tile, selectedTarget);
      const stMeta = BUILD_STAGES[selectedTarget] || BUILD_STAGES[0];
      const canAfford = player.cash >= totalCost;

      el.buildMyCashText.textContent = `🫘 ${player.cash}만`;
      el.buildTotalCostText.textContent = `${totalCost}만 원`;
      el.buildTotalCostText.classList.toggle('over-budget', !canAfford);
      el.buildExpectedTollText.textContent = `${expectedToll}만 (${stMeta.lv1Ratio})`;

      el.buildConfirmBtn.disabled = !canAfford;
      if (!canAfford) {
        el.buildConfirmBtn.textContent = `원두 부족 (${totalCost}만 필요)`;
      } else if (selectedTarget === 4) {
        el.buildConfirmBtn.textContent = `👑🛡️ ${totalCost}만 랜드마크 건설!`;
      } else {
        el.buildConfirmBtn.textContent = `🏗️ ${totalCost}만 결제·건설`;
      }

      el.buildStageList.querySelectorAll('.build-stage-row').forEach((rowEl) => {
        rowEl.addEventListener('click', () => {
          const clickedLv = Number(rowEl.dataset.stageLv);
          if (clickedLv < minTarget || clickedLv > maxTarget) return;
          playSfx('tap');
          if (clickedLv === selectedTarget && clickedLv > minTarget) {
            selectedTarget = clickedLv - 1;
          } else {
            selectedTarget = clickedLv;
          }
          renderRowsAndSummary();
        });
      });
    };

    renderRowsAndSummary();
    el.buildModal.classList.remove('hidden');

    return new Promise((resolve) => {
      const onCancel = () => {
        cleanup();
        playSfx('tap');
        resolve(null);
      };
      const onConfirm = () => {
        const cost = calcTotalCostForTarget(selectedTarget);
        if (player.cash < cost) return;
        cleanup();
        playSfx(selectedTarget === 4 ? 'landmark' : 'buy');
        resolve({ targetLevel: selectedTarget, totalCost: cost });
      };
      const cleanup = () => {
        el.buildCancelBtn.removeEventListener('click', onCancel);
        el.buildConfirmBtn.removeEventListener('click', onConfirm);
        el.buildModal.classList.add('hidden');
      };

      el.buildCancelBtn.addEventListener('click', onCancel);
      el.buildConfirmBtn.addEventListener('click', onConfirm);
    });
  }

  async function promptBuyLand(player, tile) {
    // 1) 진안 관광지(4곳) 매입: 일반 건물 미건설 · 절대 소유(인수 불가) · 보유 개수 비례 1~4배 통행료
    if (tile.isTourist) {
      const canBuy = player.cash >= tile.price;
      const bToll = getBaseToll(tile);
      const buyDecision = await showDecisionModal({
        badge: '🏝️ 진안 관광지 (절대 소유 · 인수불가)',
        emoji: tile.emoji,
        title: tile.name,
        desc: canBuy ? '상대방이 절대 인수할 수 없는 진안 4대 핵심 관광지입니다!' : '보유 원두가 부족하여 구매할 수 없습니다.',
        guideTile: tile,
        rows: [
          ['관광지 매입가', `🫘 ${tile.price}만 원`],
          ['보유 수별 통행료 (1 / 2.5 / 5배)', `1곳 ${bToll}만 → 2곳 ${Math.round(bToll * 2.5)}만 → 3곳 ${Math.round(bToll * 5)}만`],
          ['독점 승리 조건', `🏝️ ${TOURIST_TILE_IDS.length}곳 전부 소유 시 즉시 독점 승리! · 🛡️ 인수 불가`],
          ['내 보유 원두', `${player.cash}만 원`]
        ],
        primaryText: canBuy ? `🏝️ 구매하기 (${tile.price}만)` : '원두 부족',
        primaryDisabled: !canBuy,
        secondaryText: '패스'
      });

      state.pendingData = null;

      if (buyDecision && canBuy) {
        player.cash -= tile.price;
        tile.owner = player.idx;
        tile.buildLevel = 0;
        tile.isLandmark = false;
        playSfx('buy');
        renderPlayerHuds();
        updateBoardTilesUI();

        const ownedCnt = getOwnedTouristCount(player.idx);
        const msg = `🏝️ ${player.name}님이 진안 관광지 [${tile.name}] 점령! (${ownedCnt}/${TOURIST_TILE_IDS.length}곳 · 통행료 ${getTouristMultByCount(ownedCnt)}배)`;
        const popups = [
          { targetType: 'tile', targetId: tile.id, text: `🏝️ 관광지 ${ownedCnt}/${TOURIST_TILE_IDS.length}!`, variant: 'plus' },
          { targetType: 'player', targetId: player.idx, text: `-${tile.price}만`, variant: 'minus' }
        ];
        spawnFloatingText(getTileEl(tile.id), `🏝️ 관광지 ${ownedCnt}/${TOURIST_TILE_IDS.length}!`, 'plus');
        spawnFloatingText(getPlayerCardEl(player.idx), `-${tile.price}만`, 'minus');
        setTicker(msg);

        if (await checkAndHandleMonopolyVictory(player.idx, { popups })) return;
        if (isOnlineMode()) await pushOnlineGameState({ popups, ticker: msg });
        await sleep(380);
      }
      return;
    }

    // 2) 일반 땅 첫 방문: 1차 건물(Lv.1)까지만 건설 가능
    const choice = await showCheckboxBuildModal(player, tile, true);
    state.pendingData = null;
    if (!choice) return;

    player.cash -= choice.totalCost;
    tile.owner = player.idx;
    tile.buildLevel = choice.targetLevel;
    tile.isLandmark = false;
    renderPlayerHuds();
    updateBoardTilesUI();

    const stInfo = BUILD_STAGES[choice.targetLevel] || BUILD_STAGES[0];
    const popLabel = choice.targetLevel > 0 ? `☕ ${stInfo.short}!` : '🚩 토지 매입!';
    const msg = `🏗️ ${player.name}님이 [${tile.name}] ${stInfo.short} 건설! (통행료 ${calculateToll(tile)}만)`;
    const popups = [
      { targetType: 'tile', targetId: tile.id, text: popLabel, variant: 'plus' },
      { targetType: 'player', targetId: player.idx, text: `-${choice.totalCost}만`, variant: 'minus' }
    ];
    spawnFloatingText(getTileEl(tile.id), popLabel, 'plus');
    spawnFloatingText(getPlayerCardEl(player.idx), `-${choice.totalCost}만`, 'minus');
    setTicker(msg);

    if (isOnlineMode()) await pushOnlineGameState({ popups, ticker: msg });
    await sleep(380);
  }

  // 내 땅 직접 재방문 시: 해금 상한 내에서 1단계씩만 증축 (4회차 이상 & Lv.3 완공 시 4차 랜드마크 승격)
  async function promptUpgradeBuild(player, tile) {
    if (!tile || tile.isTourist || tile.isLandmark || (tile.buildLevel || 0) >= 4) {
      state.pendingData = null;
      return;
    }

    const choice = await showCheckboxBuildModal(player, tile, false);
    state.pendingData = null;
    if (!choice) return;

    player.cash -= choice.totalCost;
    tile.buildLevel = choice.targetLevel;
    tile.isLandmark = choice.targetLevel === 4;
    renderPlayerHuds();
    updateBoardTilesUI();

    const isLmNow = tile.isLandmark;
    const stInfo = BUILD_STAGES[choice.targetLevel];
    const popLabel = isLmNow ? '👑🛡️ 랜드마크 완성!' : `${'☕'.repeat(choice.targetLevel)} ${stInfo.short}!`;
    const msg = isLmNow
      ? `👑🛡️ [${tile.name}] 4차 랜드마크 완성! (통행료 ${calculateToll(tile)}만 · 절대영토 인수불가)`
      : `🏗️ [${tile.name}] ${stInfo.short} 증축 완료! (통행료 ${calculateToll(tile)}만)`;

    const popups = [
      { targetType: 'tile', targetId: tile.id, text: popLabel, variant: isLmNow ? 'special' : 'plus' },
      { targetType: 'player', targetId: player.idx, text: `-${choice.totalCost}만`, variant: 'minus' }
    ];
    spawnFloatingText(getTileEl(tile.id), popLabel, isLmNow ? 'special' : 'plus');
    spawnFloatingText(getPlayerCardEl(player.idx), `-${choice.totalCost}만`, 'minus');
    setTicker(msg);

    if (isOnlineMode()) await pushOnlineGameState({ popups, ticker: msg });
    await sleep(400);
  }

  async function promptTakeoverLand(player, tile) {
    if (tile.isTourist || tile.isLandmark || (tile.buildLevel || 0) >= 4) {
      state.pendingData = null;
      return;
    }

    const owner = state.players[tile.owner];
    const invested = getInvestedCost(tile);
    const takeoverCost = calculateTakeoverCost(tile);
    if (!owner || player.cash < takeoverCost) {
      state.pendingData = null;
      return;
    }

    const curStageLabel = getTileStageName(tile);
    const wantTakeover = await showDecisionModal({
      badge: `${tile.line}라인 인수 찬스`,
      emoji: tile.emoji,
      title: `${tile.name} 인수하기`,
      desc: `${owner.name}님의 [${curStageLabel}] 지역을 투자금의 ${TAKEOVER_MULT}배로 인수할까요? (인수 후 다시 직접 방문하면 다음 단계 건물을 올릴 수 있어요!)`,
      guideTile: tile,
      rows: [
        ['현재 건물 단계', curStageLabel],
        ['누적 투자금 (땅+건물)', `${invested}만 원`],
        [`인수 비용 (${TAKEOVER_MULT}배)`, `⚔️ ${takeoverCost}만 원`],
        ['인수 후 남은 원두', `${player.cash - takeoverCost}만 원`]
      ],
      primaryText: `⚔️ 인수하기 (${takeoverCost}만)`,
      primaryDisabled: false,
      secondaryText: '지나가기'
    });

    state.pendingData = null;
    if (!wantTakeover) return;

    player.cash -= takeoverCost;
    owner.cash += takeoverCost;
    tile.owner = player.idx;
    tile.isFestival = false;
    tile.festivalMult = 1;
    // 인수한 건물의 현재 단계 이상으로 직접 방문 카운트 보정해 다음 재방문 시 다음 단계가 열리도록 보장
    if (!Array.isArray(tile.visitsByPlayer)) tile.visitsByPlayer = [0, 0, 0, 0];
    const minVisitForNext = (tile.buildLevel || 0) >= 3 ? 2 : 1;
    tile.visitsByPlayer[player.idx] = Math.max(tile.visitsByPlayer[player.idx] || 1, minVisitForNext);
    tile.visits = tile.visitsByPlayer[player.idx];

    playSfx('landmark');
    renderPlayerHuds();
    updateBoardTilesUI();

    const msg = `⚔️ ${player.name}님이 [${tile.name}] (${curStageLabel}) 인수 성공!`;
    const popups = [
      { targetType: 'tile', targetId: tile.id, text: `⚔️ ${player.tag} 인수!`, variant: 'special' },
      { targetType: 'player', targetId: player.idx, text: `-${takeoverCost}만`, variant: 'minus' },
      { targetType: 'player', targetId: owner.idx, text: `+${takeoverCost}만`, variant: 'plus' }
    ];
    spawnFloatingText(getTileEl(tile.id), `⚔️ ${player.tag} 인수!`, 'special');
    spawnFloatingText(getPlayerCardEl(player.idx), `-${takeoverCost}만`, 'minus');
    spawnFloatingText(getPlayerCardEl(owner.idx), `+${takeoverCost}만`, 'plus');
    setTicker(msg);

    if (isOnlineMode()) {
      await pushOnlineGameState({ popups, ticker: msg });
    }
    await sleep(380);
  }

  async function handleLandTile(player, tile, isDouble, skipVisitIncrement = false) {
    // 플레이어가 직접 해당 칸에 도착했을 때만 해당 플레이어의 방문 횟수 +1 증가
    if (!skipVisitIncrement && !tile.isTourist) {
      incrementDirectVisit(tile, player.idx);
    }

    // 1) 미소유 빈 땅 도착
    if (tile.owner === null) {
      state.turnStage = 'DECIDE_BUY';
      state.pendingData = { tileId: tile.id, isDouble };
      if (isOnlineMode()) {
        await pushOnlineGameState({
          ticker: `🏗️ ${player.name}님이 [${tile.name}] 매입·건설을 선택 중입니다...`
        });
      }
      await promptBuyLand(player, tile);
      return;
    }

    // 2) 내 소유 땅 직접 재방문
    if (tile.owner === player.idx) {
      if (tile.isTourist) {
        const cnt = Math.max(1, getOwnedTouristCount(player.idx));
        const tMult = getTouristMultByCount(cnt);
        const curToll = calculateToll(tile);
        const msg = `🏝️ 내 진안 관광지 [${tile.name}] 방문! (${cnt}/${TOURIST_TILE_IDS.length}곳 보유 · ${tMult}배 · 통행료 ${curToll}만 원)`;
        setTicker(msg);
        spawnFloatingText(getTileEl(tile.id), `🏝️ 관광지 x${tMult}`, 'plus');
        if (isOnlineMode()) {
          await pushOnlineGameState({
            popups: [{ targetType: 'tile', targetId: tile.id, text: `🏝️ 관광지 x${tMult}`, variant: 'plus' }],
            ticker: msg
          });
        }
        await sleep(380);
        return;
      }

      if (!tile.isLandmark && (tile.buildLevel || 0) < 4) {
        state.turnStage = 'DECIDE_UPGRADE';
        state.pendingData = { tileId: tile.id, isDouble };
        if (isOnlineMode()) {
          await pushOnlineGameState({
            ticker: `🏗️ ${player.name}님이 [${tile.name}] 1단계 증축을 선택 중입니다...`
          });
        }
        await promptUpgradeBuild(player, tile);
      } else {
        const msg = `👑🛡️ 내 랜드마크 [${tile.name}]에서 여유로운 커피 타임!`;
        setTicker(msg);
        spawnFloatingText(getTileEl(tile.id), '👑🛡️ 내 랜드마크', 'plus');
        if (isOnlineMode()) {
          await pushOnlineGameState({
            popups: [{ targetType: 'tile', targetId: tile.id, text: '👑🛡️ 내 랜드마크', variant: 'plus' }],
            ticker: msg
          });
        }
        await sleep(360);
      }
      return;
    }

    // 3) 상대방 땅 도착: 면제권 보유 시 [면제권 사용 vs 현금 지불(면제권 보존)] 직접 선택!
    const owner = state.players[tile.owner];
    const toll = calculateToll(tile);
    let usedShield = false;

    if (player.shields > 0) {
      state.turnStage = 'DECIDE_SHIELD';
      state.pendingData = { tileId: tile.id, isDouble };
      if (isOnlineMode()) {
        await pushOnlineGameState({
          ticker: `🛡️ ${player.name}님이 통행료 면제권 사용 여부를 선택 중입니다...`
        });
      }

      usedShield = await showDecisionModal({
        badge: '🛡️ 통행료 면제권 보유 (1/1)',
        emoji: '🛡️',
        title: `통행료 ${toll}만 원! 면제권을 사용할까요?`,
        desc: `${owner.name}님의 [${tile.name}] 통행료가 발생했습니다. 면제권을 써서 0원으로 통과하거나, 현금으로 지불하고 면제권을 아껴둘 수 있습니다.`,
        guideTile: tile,
        rows: [
          ['발생 통행료', `💸 ${toll}만 원`],
          ['내 보유 현금', `🫘 ${player.cash}만 원`],
          ['보유 면제권', '🛡️ 1장 (최대 1장)']
        ],
        primaryText: '🛡️ 면제권 사용 (0원 통과)',
        primaryDisabled: false,
        secondaryText: `💸 현금 지불 (${toll}만 · 보존)`
      });
      state.pendingData = null;
      if (!state || state.phase === 'GAME_OVER') return;
    }

    if (usedShield) {
      player.shields = 0;
      playSfx('buy');
      renderPlayerHuds();
      const msg = `🛡️ ${player.name}님이 통행료 면제권을 사용해 [${tile.shortName}] 통행료 ${toll}만 원을 0원으로 통과했습니다!`;
      spawnFloatingText(getTileEl(tile.id), '🛡️ 0원 통과!', 'special');
      spawnFloatingText(getPlayerCardEl(player.idx), '🛡️ 면제 사용', 'plus');
      setTicker(msg);

      if (isOnlineMode()) {
        await pushOnlineGameState({
          popups: [
            { targetType: 'tile', targetId: tile.id, text: '🛡️ 0원 통과!', variant: 'special' },
            { targetType: 'player', targetId: player.idx, text: '🛡️ 면제 사용', variant: 'plus' }
          ],
          ticker: msg
        });
      }
      await sleep(620);
    } else {
      await sellLandsToCoverDebt(player, toll);
      if (!state || state.phase === 'GAME_OVER') return;
      const actualTransfer = Math.max(0, Math.min(player.cash, toll));
      player.cash -= toll;
      owner.cash += actualTransfer;
      if (!state.stats) state.stats = { startedAt: Date.now(), maxToll: null };
      if (!state.stats.maxToll || toll > Number(state.stats.maxToll.amount || 0)) {
        state.stats.maxToll = { amount: toll, payerIdx: player.idx, ownerIdx: owner.idx, tileName: tile.shortName || tile.name };
      }

      playSfx(player.cash < 0 ? 'bankrupt' : 'pay');
      if (toll >= 25 || player.cash < 0) triggerScreenShake();
      renderPlayerHuds();

      const msg = `💥 ${player.name}님이 ${owner.name}님에게 [${tile.shortName}] 통행료 ${toll}만 원 지불!`;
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

      await sleep(720);
      if (await checkAndHandleBankruptcy({ shake: true, popups })) return;
    }

    if (tile.isTourist || tile.isLandmark || (tile.buildLevel || 0) >= 4) {
      spawnFloatingText(getTileEl(tile.id), '🛡️ 인수 불가', 'special', 18);
      return;
    }

    if ((tile.buildLevel || 0) <= 3 && player.cash >= calculateTakeoverCost(tile)) {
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

  // ================= 7. 클린 찬스카드 8종 =================
  async function executeCityChangeChoice(player) {
    const myNormalLands = state.tiles.filter(
      (t) => t.type === 'land' && !t.isTourist && !t.isLandmark && t.owner === player.idx
    );
    const oppNormalLands = state.tiles.filter(
      (t) => t.type === 'land' && !t.isTourist && !t.isLandmark && t.owner !== null && t.owner !== player.idx
    );

    if (myNormalLands.length === 0 || oppNormalLands.length === 0) {
      player.cash += 12;
      playSfx('buy');
      renderPlayerHuds();
      const msg = '🔄 맞교환할 일반 땅이 부족해 보너스 +12만 원을 대신 받습니다!';
      setTicker(msg);
      spawnFloatingText(getPlayerCardEl(player.idx), '+12만', 'plus');
      if (isOnlineMode()) await pushOnlineGameState({ ticker: msg });
      await sleep(550);
      return;
    }

    state.turnStage = 'SELECT_CITY_SWAP';
    if (isOnlineMode()) {
      await pushOnlineGameState({ ticker: `🔄 ${player.name}님이 도시 체인지 땅을 고르는 중입니다!` });
    }

    const myPickedId = await promptBoardTileSelection(
      myNormalLands.map((t) => t.id),
      '🔄 (1/2) 건네줄 [내 일반 땅]을 터치하세요!'
    );
    if (!state || state.phase === 'GAME_OVER') return;

    const oppPickedId = await promptBoardTileSelection(
      oppNormalLands.map((t) => t.id),
      '🔄 (2/2) 가져올 [상대 일반 땅]을 터치하세요!'
    );
    if (!state || state.phase === 'GAME_OVER') return;

    const myLand = state.tiles[myPickedId];
    const oppLand = state.tiles[oppPickedId];
    const oppOwnerIdx = oppLand.owner;
    const oppPlayer = state.players[oppOwnerIdx];

    myLand.owner = oppOwnerIdx;
    oppLand.owner = player.idx;
    if (!Array.isArray(myLand.visitsByPlayer)) myLand.visitsByPlayer = [0, 0, 0, 0];
    if (!Array.isArray(oppLand.visitsByPlayer)) oppLand.visitsByPlayer = [0, 0, 0, 0];
    myLand.visitsByPlayer[oppOwnerIdx] = Math.max(myLand.visitsByPlayer[oppOwnerIdx] || 1, (myLand.buildLevel || 0) >= 3 ? 2 : 1);
    oppLand.visitsByPlayer[player.idx] = Math.max(oppLand.visitsByPlayer[player.idx] || 1, (oppLand.buildLevel || 0) >= 3 ? 2 : 1);
    myLand.isFestival = false;
    myLand.festivalMult = 1;
    oppLand.isFestival = false;
    oppLand.festivalMult = 1;
    state.pendingData = null;

    playSfx('landmark');
    renderPlayerHuds();
    updateBoardTilesUI();
    triggerScreenShake();

    const msg = `🔄 도시 체인지! [${myLand.shortName}] ↔ [${oppLand.shortName}] 맞교환!`;
    const popups = [
      { targetType: 'tile', targetId: myLand.id, text: `🔄 ${oppPlayer.tag}`, variant: 'special' },
      { targetType: 'tile', targetId: oppLand.id, text: `🔄 ${player.tag}`, variant: 'plus' }
    ];
    spawnFloatingText(getTileEl(myLand.id), `🔄 ${oppPlayer.tag}`, 'special');
    spawnFloatingText(getTileEl(oppLand.id), `🔄 ${player.tag}`, 'plus');
    setTicker(msg);

    if (await checkAndHandleMonopolyVictory(player.idx, { shake: true, popups })) return;
    if (await checkAndHandleMonopolyVictory(oppOwnerIdx, { shake: true, popups })) return;

    if (isOnlineMode()) {
      await pushOnlineGameState({ shake: true, popups, ticker: msg });
    }
    await sleep(600);
  }

  async function executeForcedSaleChoice(player) {
    const myLands = state.tiles.filter((t) => t.type === 'land' && t.owner === player.idx);
    if (myLands.length === 0) {
      const msg = '🏦 보유한 땅이 없어 강제 매각을 넘어갑니다.';
      setTicker(msg);
      spawnFloatingText(getTileEl(player.pos), '보유 땅 없음', 'special');
      if (isOnlineMode()) await pushOnlineGameState({ ticker: msg });
      await sleep(500);
      return;
    }

    state.turnStage = 'SELECT_FORCED_SALE';
    if (isOnlineMode()) {
      await pushOnlineGameState({ ticker: `🏦 ${player.name}님이 매각할 땅을 고르는 중입니다!` });
    }

    let soldTile = null;
    while (!soldTile) {
      const pickedId = await promptBoardTileSelection(
        myLands.map((t) => t.id),
        '🏦 65% 가격으로 팔 [내 땅]을 터치하세요!'
      );
      if (!state || state.phase === 'GAME_OVER') return;
      const candidate = state.tiles[pickedId];
      const refundPreview = calculateSellRefund(candidate);
      const ok = await showDecisionModal({
        badge: '🏦 부동산 매각 (65% 환급)',
        emoji: candidate.emoji,
        title: `${candidate.name} 매각`,
        desc: myLands.length > 1
          ? '아래 지역의 투자금을 정산하고 현금을 확보할까요?'
          : '보유 중인 유일한 지역을 매각해 현금을 확보합니다.',
        guideTile: candidate,
        rows: [
          ['현재 단계', getTileStageName(candidate)],
          ['누적 투자금', `${getInvestedCost(candidate)}만 원`],
          ['매각 환급금 (65%)', `💰 +${refundPreview}만 원`]
        ],
        primaryText: `🏦 매각하고 +${refundPreview}만 받기`,
        primaryDisabled: false,
        secondaryText: myLands.length > 1 ? '다른 땅 고르기' : null
      });
      if (!state || state.phase === 'GAME_OVER') return;
      if (ok || myLands.length === 1) soldTile = candidate;
    }

    const refund = calculateSellRefund(soldTile);
    soldTile.owner = null;
    soldTile.buildLevel = 0;
    soldTile.visits = 0;
    soldTile.visitsByPlayer = [0, 0, 0, 0];
    soldTile.isLandmark = false;
    soldTile.isFestival = false;
    soldTile.festivalMult = 1;
    player.cash += refund;
    state.pendingData = null;

    playSfx('buy');
    renderPlayerHuds();
    updateBoardTilesUI();

    const msg = `🏦 [${soldTile.shortName}] 매각 완료! 급전 +${refund}만 원 확보!`;
    const popups = [
      { targetType: 'tile', targetId: soldTile.id, text: `🏦 +${refund}만`, variant: 'special' },
      { targetType: 'player', targetId: player.idx, text: `+${refund}만`, variant: 'plus' }
    ];
    spawnFloatingText(getTileEl(soldTile.id), `🏦 +${refund}만`, 'special');
    spawnFloatingText(getPlayerCardEl(player.idx), `+${refund}만`, 'plus');
    setTicker(msg);

    if (isOnlineMode()) {
      await pushOnlineGameState({ popups, ticker: msg });
    }
    await sleep(500);
  }

  // 단일 표준 모드 파산 방어: 현금 부족 시 일반 땅(랜드마크·관광지 제외)을 원가의 65%에 매각해 방어 (축제 배수도 함께 초기화)
  async function sellLandsToCoverDebt(player, needed) {
    if (!state) return;
    const prevStage = state.turnStage;
    while (state && state.phase !== 'GAME_OVER' && player.cash < needed) {
      const sellable = state.tiles.filter(
        (t) => t.type === 'land' && !t.isTourist && t.owner === player.idx && !t.isLandmark && (t.buildLevel || 0) < 4
      );
      if (sellable.length === 0) break;

      state.turnStage = 'SELECT_DEBT_SALE';
      if (isOnlineMode()) {
        await pushOnlineGameState({ ticker: `🏦 ${player.name}님이 지불 자금 마련을 위해 땅을 매각 중입니다...` });
      }
      const shortage = needed - player.cash;
      const pickedId = await promptBoardTileSelection(
        sellable.map((t) => t.id),
        `🏦 ${shortage}만 부족! 매각할 [내 일반 땅]을 클릭하세요 (원가의 65% 환급)`
      );
      if (!state || state.phase === 'GAME_OVER') return;

      const soldTile = state.tiles[pickedId];
      const refund = Math.max(1, Math.round(getInvestedCost(soldTile) * DEBT_SALE_RATE));
      const confirmSell = await showDecisionModal({
        badge: `🏦 긴급 매각 방어 (${shortage}만 부족)`,
        emoji: soldTile.emoji,
        title: `${soldTile.name} 매각`,
        desc: '파산을 막기 위해 아래 지역을 매입·건설 원가의 65%로 매각합니다. (매각 시 축제 배수도 초기화됩니다)',
        guideTile: soldTile,
        rows: [
          ['현재 부족 금액', `🚨 ${shortage}만 원`],
          ['누적 투자 원가', `${getInvestedCost(soldTile)}만 원`],
          ['긴급 매각 환급금 (65%)', `💰 +${refund}만 원`]
        ],
        primaryText: `🏦 매각하고 +${refund}만 확보`,
        primaryDisabled: false,
        secondaryText: sellable.length > 1 ? '다른 땅 고르기' : null
      });
      if (!state || state.phase === 'GAME_OVER') return;
      if (!confirmSell && sellable.length > 1) continue;

      player.cash += refund;
      soldTile.owner = null;
      soldTile.buildLevel = 0;
      soldTile.visits = 0;
      soldTile.visitsByPlayer = [0, 0, 0, 0];
      soldTile.isLandmark = false;
      soldTile.isFestival = false;
      soldTile.festivalMult = 1;
      playSfx('buy');
      renderPlayerHuds();
      updateBoardTilesUI();

      const msg = `🏦 ${player.name}님이 [${soldTile.name}]을(를) 매각해 ${refund}만 원을 마련했습니다.`;
      const popups = [
        { targetType: 'tile', targetId: soldTile.id, text: '🏦 매각', variant: 'special' },
        { targetType: 'player', targetId: player.idx, text: `+${refund}만`, variant: 'plus' }
      ];
      spawnFloatingText(getTileEl(soldTile.id), '🏦 매각', 'special');
      spawnFloatingText(getPlayerCardEl(player.idx), `+${refund}만`, 'plus');
      setTicker(msg);
      if (isOnlineMode()) await pushOnlineGameState({ popups, ticker: msg });
      await sleep(420);
    }
    if (state && state.phase !== 'GAME_OVER') state.turnStage = prevStage;
  }

  async function handleChanceCard(player, isDouble) {
    state.phase = 'MODAL';
    state.turnStage = 'CHANCE_REVEAL';
    const card = drawChanceCard();
    playSfx('chance');

    if (isOnlineMode()) {
      await pushOnlineGameState({
        ticker: `🗝️ ${player.name}님이 [${card.icon} ${card.title}] 카드를 뽑았습니다!`
      });
    }

    el.chanceCard.classList.remove('flipped');
    el.chanceResultIcon.textContent = card.icon;
    el.chanceResultTitle.textContent = card.title;
    el.chanceResultDesc.textContent = card.desc;
    el.chanceModal.classList.remove('hidden');

    await sleep(360);
    el.chanceCard.classList.add('flipped');

    await new Promise((resolve) => {
      const onConfirm = () => {
        playSfx('tap');
        el.chanceConfirmBtn.removeEventListener('click', onConfirm);
        resolve();
      };
      el.chanceConfirmBtn.addEventListener('click', onConfirm);
    });

    el.chanceModal.classList.add('hidden');
    await sleep(140);

    switch (card.id) {
      case 'bonus': {
        player.cash += START_SALARY;
        playSfx('buy');
        renderPlayerHuds();
        const msg = `💰 진안군 지원금! ${player.name}님 +${START_SALARY}만 원 획득!`;
        spawnFloatingText(getTileEl(player.pos), `+${START_SALARY}만!`, 'plus');
        spawnFloatingText(getPlayerCardEl(player.idx), `+${START_SALARY}만`, 'plus');
        setTicker(msg);
        if (isOnlineMode()) {
          await pushOnlineGameState({
            popups: [
              { targetType: 'tile', targetId: player.pos, text: `+${START_SALARY}만!`, variant: 'plus' },
              { targetType: 'player', targetId: player.idx, text: `+${START_SALARY}만`, variant: 'plus' }
            ],
            ticker: msg
          });
        }
        await sleep(450);
        break;
      }

      case 'free_pass': {
        if (player.shields >= MAX_SHIELDS) {
          player.cash += SHIELD_DUP_BONUS;
          playSfx('buy');
          renderPlayerHuds();
          const dupMsg = `🛡️ ${player.name}님은 이미 면제권을 보유(1/1) 중이라 대체 보너스 +${SHIELD_DUP_BONUS}만 원을 받았습니다!`;
          const popups = [
            { targetType: 'tile', targetId: player.pos, text: `🛡️중복 +${SHIELD_DUP_BONUS}만!`, variant: 'plus' },
            { targetType: 'player', targetId: player.idx, text: `+${SHIELD_DUP_BONUS}만`, variant: 'plus' }
          ];
          spawnFloatingText(getTileEl(player.pos), `🛡️중복 +${SHIELD_DUP_BONUS}만!`, 'plus');
          spawnFloatingText(getPlayerCardEl(player.idx), `+${SHIELD_DUP_BONUS}만`, 'plus');
          setTicker(dupMsg);
          if (isOnlineMode()) {
            await pushOnlineGameState({ popups, ticker: dupMsg });
          }
        } else {
          player.shields = MAX_SHIELDS;
          playSfx('buy');
          renderPlayerHuds();
          const msg = `🛡️ ${player.name}님이 [통행료 면제권]을 획득했습니다! (보유 1/1)`;
          spawnFloatingText(getPlayerCardEl(player.idx), '🛡️ 면제권 보유', 'special');
          setTicker(msg);
          if (isOnlineMode()) {
            await pushOnlineGameState({
              popups: [{ targetType: 'player', targetId: player.idx, text: '🛡️ 면제권 보유', variant: 'special' }],
              ticker: msg
            });
          }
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
          const msg = '🎉 보유한 땅이 없어 축제를 열지 못했습니다.';
          setTicker(msg);
          spawnFloatingText(getTileEl(player.pos), '보유 땅 없음', 'special');
          if (isOnlineMode()) await pushOnlineGameState({ ticker: msg });
          await sleep(450);
        } else {
          state.pendingData = { isDouble };
          await executeFestivalChoice(player);
        }
        break;
      }

      case 'go_start': {
        const fromPos = player.pos;
        const stepsToStart = (BOARD_SIZE - fromPos) % BOARD_SIZE || BOARD_SIZE;
        const msg = `🏁 ${player.name}님 출발지로 직행! 월급 +${START_SALARY}만 원!`;
        setTicker(msg);
        await movePlayerSteps(player, stepsToStart);
        if (isOnlineMode()) {
          await pushOnlineGameState({
            move: { playerIdx: player.idx, fromPos, steps: stepsToStart },
            popups: [{ targetType: 'player', targetId: player.idx, text: `+${START_SALARY}만`, variant: 'plus' }],
            ticker: msg
          });
        }
        await sleep(280);
        break;
      }

      case 'go_island': {
        state.consecutiveDoubles = 0;
        state.isExtraDoubleTurn = false;
        player.pos = ISLAND_TILE_ID;
        player.islandTurns = 1;
        player.pendingTravelChoice = false;
        state.activeTileLanding = ISLAND_TILE_ID;
        playSfx('pay');
        positionAllTokens();
        updateBoardTilesUI();
        renderPlayerHuds();

        const msg = `⛄ 폭설 주의보! ${player.name}님이 폭설 고립 칸으로 이동했습니다.`;
        spawnFloatingText(getTileEl(ISLAND_TILE_ID), '⛄ 폭설 고립!', 'special');
        setTicker(msg);
        if (isOnlineMode()) {
          await pushOnlineGameState({
            popups: [{ targetType: 'tile', targetId: ISLAND_TILE_ID, text: '⛄ 폭설 고립!', variant: 'special' }],
            ticker: msg
          });
        }
        await sleep(550);
        break;
      }

      case 'fair_dinner': {
        const ranked = state.players
          .map((p) => ({ p, assets: calculateTotalAssets(p.idx) }))
          .sort((a, b) => (b.assets - a.assets) || (b.p.cash - a.p.cash));

        const leader = ranked[0].p;
        const others = state.players.filter((p) => p.idx !== leader.idx);
        const affordableShare = others.length > 0 ? Math.floor(Math.max(0, leader.cash) / others.length) : 0;
        const share = Math.min(12, affordableShare);
        const actualDonated = share * others.length;

        if (actualDonated <= 0) {
          const msg = `🍻 1등 ${leader.name}님의 현금이 부족해 회식이 미뤄졌어요!`;
          setTicker(msg);
          spawnFloatingText(getTileEl(player.pos), '회식 패스!', 'special');
          if (isOnlineMode()) await pushOnlineGameState({ ticker: msg });
          await sleep(500);
        } else {
          leader.cash -= actualDonated;
          const popups = [
            { targetType: 'player', targetId: leader.idx, text: `-${actualDonated}만`, variant: 'minus' }
          ];
          spawnFloatingText(getPlayerCardEl(leader.idx), `-${actualDonated}만`, 'minus');

          others.forEach((op) => {
            op.cash += share;
            spawnFloatingText(getPlayerCardEl(op.idx), `+${share}만`, 'plus');
            popups.push({ targetType: 'player', targetId: op.idx, text: `+${share}만`, variant: 'plus' });
          });

          playSfx('buy');
          triggerScreenShake();
          renderPlayerHuds();
          const msg = `🍻 상생 회식비! 1등 ${leader.name}님이 각 ${share}만 원씩 쐈습니다!`;
          setTicker(msg);

          if (isOnlineMode()) {
            await pushOnlineGameState({ shake: true, popups, ticker: msg });
          }
          await sleep(700);
        }
        break;
      }

      case 'jump': {
        const targets = state.tiles.filter(
          (t) => t.type === 'land' && t.id !== player.pos && (t.owner === null || t.owner === player.idx)
        );
        if (targets.length === 0) {
          const msg = '🚀 이동할 수 있는 빈 땅/내 땅이 없어 점프를 넘어갑니다.';
          setTicker(msg);
          if (isOnlineMode()) await pushOnlineGameState({ ticker: msg });
          await sleep(500);
          break;
        }
        state.turnStage = 'SELECT_JUMP';
        state.pendingData = { isDouble };
        if (isOnlineMode()) {
          await pushOnlineGameState({ ticker: `🚀 ${player.name}님이 점프할 땅을 고르는 중입니다!` });
        }
        const pickedId = await promptBoardTileSelection(
          targets.map((t) => t.id),
          '🚀 이동할 [빈 땅 또는 내 땅]을 터치하세요!'
        );
        if (!state || state.phase === 'GAME_OVER') return;
        const fromPos = player.pos;
        const stepsToTarget = (pickedId - fromPos + BOARD_SIZE) % BOARD_SIZE || BOARD_SIZE;
        const msg = `🚀 ${player.name}님이 [${state.tiles[pickedId].name}](으)로 점프!`;
        setTicker(msg);
        state.pendingData = null;
        await movePlayerSteps(player, stepsToTarget);
        if (isOnlineMode()) {
          await pushOnlineGameState({
            move: { playerIdx: player.idx, fromPos, steps: stepsToTarget },
            ticker: msg
          });
        }
        if (!state || state.phase === 'GAME_OVER') return;
        await handleTileArrival(player, player.pos, isDouble);
        break;
      }

      case 'festival_time': {
        state.festivalTime = { mult: 1.5, turnsLeft: state.players.length };
        playSfx('landmark');
        updateBoardTilesUI();
        const msg = `🎊 페스티벌 타임! 한 바퀴 동안 모든 통행료 1.5배!`;
        spawnFloatingText(getTileEl(player.pos), '🎊 통행료 x1.5', 'special');
        setTicker(msg);
        if (isOnlineMode()) {
          await pushOnlineGameState({
            popups: [{ targetType: 'tile', targetId: player.pos, text: '🎊 통행료 x1.5', variant: 'special' }],
            ticker: msg
          });
        }
        await sleep(520);
        break;
      }

      case 'emergency_fund': {
        const ranked = state.players
          .map((p) => ({ p, assets: calculateTotalAssets(p.idx) }))
          .sort((a, b) => (a.assets - b.assets) || (a.p.cash - b.p.cash));
        const lowest = ranked[0].p;
        const target = lowest.idx === player.idx ? player : player;
        const amount = lowest.idx === player.idx ? 15 : 8;
        target.cash += amount;
        playSfx('buy');
        renderPlayerHuds();
        const msg = lowest.idx === player.idx
          ? `🚑 긴급 자금 지원! 최하위 ${player.name}님 +15만 원!`
          : `🚑 긴급 자금 지원! ${player.name}님 +8만 원!`;
        spawnFloatingText(getPlayerCardEl(target.idx), `+${amount}만`, 'plus');
        setTicker(msg);
        if (isOnlineMode()) {
          await pushOnlineGameState({
            popups: [{ targetType: 'player', targetId: target.idx, text: `+${amount}만`, variant: 'plus' }],
            ticker: msg
          });
        }
        await sleep(480);
        break;
      }

      case 'maintenance': {
        const buildingCount = state.tiles
          .filter((t) => t.type === 'land' && t.owner === player.idx)
          .reduce((acc, t) => acc + (t.isTourist ? 1 : Math.max(1, Number(t.buildLevel || 0))), 0);
        const fee = Math.max(10, buildingCount * 4);
        await sellLandsToCoverDebt(player, fee);
        if (!state || state.phase === 'GAME_OVER') return;
        player.cash -= fee;
        playSfx(player.cash < 0 ? 'bankrupt' : 'pay');
        renderPlayerHuds();
        const msg = `🧾 세금·유지비 청구! ${player.name}님 보유 규모(${buildingCount}) → -${fee}만 원`;
        spawnFloatingText(getPlayerCardEl(player.idx), `-${fee}만`, 'minus');
        setTicker(msg);
        if (isOnlineMode()) {
          await pushOnlineGameState({
            popups: [{ targetType: 'player', targetId: player.idx, text: `-${fee}만`, variant: 'minus' }],
            ticker: msg
          });
        }
        await sleep(520);
        await checkAndHandleBankruptcy({});
        break;
      }
    }
  }

  // ================= 8. 보드 칸 선택 & 액션 바텀시트 헬퍼 =================
  function promptBoardTileSelection(validTileIds, messageText) {
    closeTileDetailSheet();
    state.phase = 'SELECT_TILE';
    el.rollActionBtn.disabled = true;
    el.rollActionBtn.classList.remove('pulse-ready');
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
        resolve(pickedId);
      };
    });
  }

  function showDecisionModal({ badge, emoji, title, desc, guideTile = null, rows = [], primaryText, primaryDisabled, secondaryText }) {
    closeTileDetailSheet();
    state.phase = 'MODAL';
    el.modalBadge.textContent = badge;
    el.modalEmoji.textContent = emoji;
    el.modalTitle.textContent = title;
    el.modalDesc.textContent = desc;

    if (el.modalLocalGuide) {
      if (guideTile) {
        el.modalLocalGuide.innerHTML = renderLocalGuideBoxHtml(guideTile);
        el.modalLocalGuide.classList.remove('hidden');
      } else {
        el.modalLocalGuide.innerHTML = '';
        el.modalLocalGuide.classList.add('hidden');
      }
    }

    if (rows.length > 0) {
      el.modalPriceBox.classList.remove('hidden');
      el.modalPriceBox.innerHTML = rows
        .map(([label, val]) => `<div class="price-row"><span>${label}</span><strong>${val}</strong></div>`)
        .join('');
    } else {
      el.modalPriceBox.classList.add('hidden');
    }

    const noBtnHtml = secondaryText
      ? `<button type="button" id="modalNoBtn" class="modal-btn secondary">${secondaryText}</button>`
      : '';
    el.modalActions.innerHTML = `
      ${noBtnHtml}
      <button type="button" id="modalYesBtn" class="modal-btn primary" ${primaryDisabled ? 'disabled' : ''}>${primaryText}</button>
    `;
    el.actionModal.classList.remove('hidden');

    return new Promise((resolve) => {
      const cleanup = (result) => {
        playSfx('tap');
        el.actionModal.classList.add('hidden');
        if (el.modalLocalGuide) el.modalLocalGuide.classList.add('hidden');
        resolve(result);
      };
      const noBtn = document.getElementById('modalNoBtn');
      if (noBtn) noBtn.addEventListener('click', () => cleanup(false), { once: true });
      const yesBtn = document.getElementById('modalYesBtn');
      if (!primaryDisabled && yesBtn) {
        yesBtn.addEventListener('click', () => cleanup(true), { once: true });
      }
    });
  }

  function showSimpleNoticeModal({ badge, emoji, title, desc }) {
    closeTileDetailSheet();
    state.phase = 'MODAL';
    el.modalBadge.textContent = badge;
    el.modalEmoji.textContent = emoji;
    el.modalTitle.textContent = title;
    el.modalDesc.textContent = desc;
    if (el.modalLocalGuide) {
      el.modalLocalGuide.innerHTML = '';
      el.modalLocalGuide.classList.add('hidden');
    }
    el.modalPriceBox.classList.add('hidden');
    el.modalActions.innerHTML = `
      <button type="button" id="modalOkBtn" class="modal-btn primary">확인</button>
    `;
    el.actionModal.classList.remove('hidden');

    return new Promise((resolve) => {
      document.getElementById('modalOkBtn').addEventListener('click', () => {
        playSfx('tap');
        el.actionModal.classList.add('hidden');
        resolve();
      }, { once: true });
    });
  }

  // ================= 9. 턴 전환 · 독점 승리 3종 · 파산 · 영수증 =================
  async function advanceToNextPlayer() {
    if (!state || state.phase === 'GAME_OVER') return;
    onlineCtx.isBusyActing = false;
    state.consecutiveDoubles = 0;
    state.isExtraDoubleTurn = false;
    if (state.festivalTime && state.festivalTime.turnsLeft > 0) {
      state.festivalTime.turnsLeft -= 1;
      if (state.festivalTime.turnsLeft <= 0) {
        state.festivalTime = { mult: 1, turnsLeft: 0 };
        setTicker('🎊 페스티벌 타임이 끝났습니다. 통행료가 원래대로 돌아옵니다.');
      }
    }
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

  async function checkAndHandleMonopolyVictory(candidateIdx, extraFx = {}) {
    if (!state || state.phase === 'GAME_OVER') return false;
    const stats = getPlayerMonopolyStats(candidateIdx);

    // 컬러 독점·한 줄 독점은 제외하고, 오직 '진안 관광지 전체 독점' 달성 시에만 즉시 승리!
    if (stats.touristCount < stats.touristTotal) return false;

    const reasonType = 'TOURIST_MONOPOLY';
    const reasonLabel = `🏝️ 진안 관광지 독점 승리! (${stats.touristTotal}곳 전체 점령)`;

    const winner = state.players[candidateIdx];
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
      endedAtStr,
      endedAtMs: Date.now()
    };

    state.phase = 'GAME_OVER';
    state.turnStage = 'GAME_OVER';
    state.pendingData = null;
    state.result = resultObj;
    stopGaugeLoop();
    playSfx('win');
    showComicBanner('🏝️ 진안 관광지 독점 승리!', 'gold');

    const endMsg = `🏝️ 진안 관광지 독점 승리! [${winner.name}]님 우승 · [${loser.name}]님 내기 당첨!`;
    setTicker(endMsg);

    if (isOnlineMode()) {
      await pushOnlineGameState(
        {
          shake: true,
          popups: extraFx.popups || [],
          ticker: endMsg
        },
        'finished'
      );
    }

    await sleep(650);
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
      endedAtStr,
      endedAtMs: Date.now()
    };

    state.phase = 'GAME_OVER';
    state.turnStage = 'GAME_OVER';
    state.pendingData = null;
    state.result = resultObj;
    stopGaugeLoop();
    playSfx('bankrupt');
    setTimeout(() => playSfx('win'), 900);

    const endMsg = `🎉 게임 종료! 첫 파산자 [${loser.name}]님 내기 당첨!`;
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
    closeTileDetailSheet();
    const res = resultInfo || state.result || {};
    const loser = state.players[res.loserIdx !== undefined ? res.loserIdx : 0];
    if (!loser) return;

    const winner = res.winnerIdx !== null && res.winnerIdx !== undefined
      ? state.players[res.winnerIdx]
      : null;
    const isMonopolyWin = res.reasonType && res.reasonType !== 'BANKRUPTCY';

    el.rollActionBtn.disabled = true;
    el.rollActionBtn.classList.remove('pulse-ready');
    el.actionModal.classList.add('hidden');
    el.buildModal.classList.add('hidden');
    el.chanceModal.classList.add('hidden');
    el.receiptDate.textContent = res.endedAtStr || nowDateString();
    el.receiptTurns.textContent = `총 ${state.turnCount} 턴`;
    el.receiptEndReason.textContent = res.reasonLabel || '💥 파산 승 (첫 파산 발생)';
    el.receiptBetItem.textContent = state.betTitle;
    if (el.receiptModeBadge) el.receiptModeBadge.textContent = '단일 표준 모드';

    el.receiptLoserAvatar.innerHTML = loser.svg;
    el.receiptLoserName.textContent = `${loser.tag} ${loser.name}`;
    el.receiptPayerShort.textContent = `${loser.tag} ${loser.name}`;

    // 주요 기록 요약 (null/undefined 안전)
    const st = state.stats || {};
    const endMs = Number(res.endedAtMs) || Date.now();
    const playSec = Math.max(0, Math.round((endMs - (Number(st.startedAt) || endMs)) / 1000));
    const playText = `${Math.floor(playSec / 60)}분 ${String(playSec % 60).padStart(2, '0')}초`;
    const mt = st.maxToll;
    const maxTollText = mt && Number(mt.amount) > 0
      ? `${mt.amount}만 원 (${(state.players[mt.payerIdx] || {}).name || '?'} → ${(state.players[mt.ownerIdx] || {}).name || '?'}, ${mt.tileName || ''})`
      : '기록 없음';
    const holdingLines = state.players.map((p) => {
      const owned = state.tiles.filter((t) => t.type === 'land' && t.owner === p.idx);
      const lm = owned.filter((t) => t.isLandmark || t.buildLevel === 4).length;
      return `${p.name} ${owned.length}곳/👑${lm}`;
    });
    el.receiptPlaytime.textContent = playText;
    el.receiptMaxToll.textContent = maxTollText;
    el.receiptHoldings.textContent = holdingLines.join(' · ');

    lastReceiptText = [
      '☕ COFFEE BREW BET RECEIPT',
      `일시: ${res.endedAtStr || nowDateString()}`,
      `내기: ${state.betTitle}`,
      `종료: ${res.reasonLabel || '파산'}`,
      `🏆 승자: ${winner ? winner.name : '-'}`,
      `💸 오늘의 물주: ${loser.name}`,
      `총 ${state.turnCount}턴 · ${playText}`,
      `최고 통행료: ${maxTollText}`,
      `보유: ${holdingLines.join(' / ')}`,
      '맛있게 잘 먹겠습니다! 커피브루마블 https://feelsolids-oss.github.io/coffeebrew-marble/'
    ].join('\n');

    // ---- 순위 계산: 1등(우승자) → 자산순 → 꼴찌(파산자) ----
    const buildingCountOf = (pIdx) => state.tiles
      .filter((tt) => tt.type === 'land' && tt.owner === pIdx)
      .reduce((acc, tt) => acc + (tt.isTourist ? (tt.isLandmark ? 1 : 0) : Number(tt.buildLevel || 0)), 0);
    const landCountOf = (pIdx) => state.tiles.filter((tt) => tt.type === 'land' && tt.owner === pIdx).length;

    const middle = state.players
      .filter((p) => p.idx !== loser.idx && (!winner || p.idx !== winner.idx))
      .sort((a, b) => calculateTotalAssets(b.idx) - calculateTotalAssets(a.idx));
    let champion = winner;
    if (!champion) champion = middle.shift() || null;
    const ranked = [champion, ...middle, loser].filter(Boolean)
      .filter((p, i, arr) => arr.findIndex((q) => q.idx === p.idx) === i);

    // ---- 1등 우승 카드 ----
    if (champion) {
      el.receiptWinnerAvatar.innerHTML = champion.svg;
      el.receiptWinnerAvatar.style.setProperty('--hero-color', champion.color);
      el.receiptWinnerName.textContent = `👑 1등 우승: ${champion.name}`;
      el.receiptWinnerAssets.textContent = `최종 총자산 ${calculateTotalAssets(champion.idx)}만 원 (${champion.tag})`;
    } else {
      el.receiptWinnerAvatar.textContent = '🏆';
      el.receiptWinnerName.textContent = '👑 1등 우승: -';
      el.receiptWinnerAssets.textContent = '';
    }
    el.receiptWinnerRibbon.textContent = isMonopolyWin ? '👑 CHAMPION · 독점 승리!' : '👑 CHAMPION · 최종 1위!';

    // ---- 파산(꼴찌) 경고 배너 ----
    el.receiptLoserAvatar.style.setProperty('--hero-color', loser.color);
    if (isMonopolyWin && winner) {
      el.receiptLoserLabel.textContent = '오늘의 내기 당첨 (최저 자산)';
      el.receiptLoserName.textContent = `💸 꼴찌(물주): ${loser.name}`;
      el.receiptLoserCash.textContent = `최종 총자산 ${calculateTotalAssets(loser.idx)}만 원 · 현금 ${loser.cash}만 원`;
    } else {
      el.receiptLoserLabel.textContent = '오늘의 내기 당첨 (첫 파산 발생)';
      el.receiptLoserName.textContent = `💸 파산(꼴찌): ${loser.name}`;
      el.receiptLoserCash.textContent = `최종 현금 ${formatMoney(loser.cash)}`;
    }

    // ---- 최종 순위 리스트 ----
    const total = ranked.length;
    el.receiptStandings.innerHTML = ranked.map((p, i) => {
      const isFirst = i === 0;
      const isLast = i === total - 1 && p.idx === loser.idx;
      const badge = isFirst ? '👑' : (isLast ? '💸' : String(i + 1));
      const tagLine = isFirst ? '1등' : (isLast ? (isMonopolyWin ? '꼴찌' : '파산') : `${i + 1}등`);
      return `
        <div class="rank-row ${isFirst ? 'rank-first' : ''} ${isLast ? 'rank-last' : ''}">
          <div class="rank-badge">${badge}</div>
          <div class="rank-main">
            <div class="rank-name">
              <span class="rank-chip" style="background:${p.color}"></span>
              <span>${tagLine} · ${p.tag} ${p.name}</span>
            </div>
            <div class="rank-sub">현금 ${p.cash}만 · 땅 ${landCountOf(p.idx)}곳 · 건물 ${buildingCountOf(p.idx)}개</div>
          </div>
          <div class="rank-total">
            <small>총자산</small>
            <strong>${calculateTotalAssets(p.idx)}만</strong>
          </div>
        </div>
      `;
    }).join('');

    if (isOnlineMode()) {
      const amHost = state.hostClientId === myClientId;
      el.restartSameBtn.disabled = !amHost;
      el.restartSameBtn.textContent = amHost ? '🔄 다시 하기' : '⏳ 방장 대기 중';
      el.goLobbyFromReceiptBtn.textContent = '🚪 방 나가기';
      el.receiptGuestHint.classList.toggle('hidden', amHost);
    } else {
      el.restartSameBtn.disabled = false;
      el.restartSameBtn.textContent = '🔄 다시 하기';
      el.goLobbyFromReceiptBtn.textContent = '🚪 나가기';
      el.receiptGuestHint.classList.add('hidden');
    }

    if (el.receiptModal.classList.contains('hidden')) {
      startConfetti();
      el.receiptModal.classList.remove('hidden');
      armReceiptIdleReset();
    }
  }

  function armReceiptIdleReset() {
    if (receiptIdleTimer) clearTimeout(receiptIdleTimer);
    receiptIdleTimer = setTimeout(() => {
      receiptIdleTimer = null;
      if (!el.receiptModal.classList.contains('hidden')) {
        returnToLobbyFromReceipt();
        showToast('⏰ 3분간 입력이 없어 초기 로비로 돌아왔습니다.');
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
    el.buildModal.classList.add('hidden');
    el.actionModal.classList.add('hidden');
    closeTileDetailSheet();
    showScreen('lobby');
  }

  async function handleRestartFromReceipt() {
    if (!state) return;
    playSfx('tap');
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

      const freshGameState = buildPlayingGameState(lobbyList, state.gameMode);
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
      showToast('🔄 같은 멤버로 새 게임이 시작되었습니다!');
    } catch (err) {
      console.error('Online restart error:', err);
      showToast('❌ 재시작 중 오류가 발생했습니다.');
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

    const colors = ['#ff7b68', '#f8c646', '#4ec49f', '#63abf9', '#9e82f7', '#ffa6b2'];
    const particles = Array.from({ length: 100 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height * 0.8 - 20,
      w: Math.random() * 9 + 5,
      h: Math.random() * 5 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 3.0,
      vy: Math.random() * 3.2 + 2.2,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.2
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

  // ================= 11. 이벤트 바인딩 =================
  function bindEvents() {
    el.modeSelector.addEventListener('click', (e) => {
      const btn = e.target.closest('.mode-switch-btn');
      if (!btn) return;
      playSfx('tap');
      switchLobbyMode(btn.dataset.mode);
    });

    // 단일 표준 모드 고정 (기존 DOM ID는 호환용으로만 유지)

    el.betSelector.addEventListener('click', (e) => {
      const btn = e.target.closest('.bet-btn');
      if (!btn) return;
      playSfx('tap');
      lobbyConfig.selectedBet = btn.dataset.bet;
      el.betSelector.querySelectorAll('.bet-btn').forEach((b) => b.classList.toggle('selected', b === btn));
    });

    el.playerCountSelector.addEventListener('click', (e) => {
      const btn = e.target.closest('.count-btn');
      if (!btn) return;
      playSfx('tap');
      lobbyConfig.playerCount = Number(btn.dataset.count);
      el.playerCountSelector.querySelectorAll('.count-btn').forEach((b) => b.classList.toggle('selected', b === btn));
      renderLobbyPlayerSetup();
    });

    el.startGameBtn.addEventListener('click', () => {
      playSfx('buy');
      startLocalGame();
    });

    el.subtabCreateBtn.addEventListener('click', () => {
      playSfx('tap');
      switchOnlineSubtab('create');
    });
    el.subtabJoinBtn.addEventListener('click', () => {
      playSfx('tap');
      switchOnlineSubtab('join');
    });
    el.fallbackToLocalBtn.addEventListener('click', () => switchLobbyMode('local'));

    el.onlineBetSelector.addEventListener('click', (e) => {
      const btn = e.target.closest('.bet-btn');
      if (!btn) return;
      playSfx('tap');
      lobbyConfig.onlineBet = btn.dataset.bet;
      el.onlineBetSelector.querySelectorAll('.bet-btn').forEach((b) => b.classList.toggle('selected', b === btn));
    });

    el.onlineMaxCountSelector.addEventListener('click', (e) => {
      const btn = e.target.closest('.count-btn');
      if (!btn) return;
      playSfx('tap');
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

    el.createRoomBtn.addEventListener('click', () => {
      playSfx('tap');
      handleCreateOnlineRoom();
    });
    el.joinRoomBtn.addEventListener('click', () => {
      playSfx('tap');
      handleJoinOnlineRoom(null, false);
    });

    el.reconnectRoomBtn.addEventListener('click', () => {
      const saved = getSavedOnlineSession();
      if (saved) handleJoinOnlineRoom(saved.roomCode, false);
    });
    el.dismissReconnectBtn.addEventListener('click', clearActiveOnlineSession);

    el.copyRoomCodeBtn.addEventListener('click', async () => {
      playSfx('tap');
      const code = el.waitingRoomCode.textContent.trim();
      try {
        await navigator.clipboard.writeText(code);
        showToast(`📋 방 코드 [${code}] 복사 완료!`);
      } catch (_) {
        showToast(`방 코드: ${code}`);
      }
    });

    el.hostStartOnlineBtn.addEventListener('click', () => {
      playSfx('buy');
      handleHostStartGame();
    });
    el.leaveWaitingBtn.addEventListener('click', handleLeaveWaitingRoom);

    // 상단 바 사운드 토글
    const openHelpModal = () => {
      playSfx('tap');
      if (el.helpModal) el.helpModal.classList.remove('hidden');
    };
    const closeHelpModal = () => {
      playSfx('tap');
      if (el.helpModal) el.helpModal.classList.add('hidden');
    };
    if (el.lobbyHelpBtn) el.lobbyHelpBtn.addEventListener('click', openHelpModal);
    if (el.gameHelpBtn) el.gameHelpBtn.addEventListener('click', openHelpModal);
    if (el.closeHelpModalBtn) el.closeHelpModalBtn.addEventListener('click', closeHelpModal);
    if (el.helpModal) {
      el.helpModal.addEventListener('click', (e) => {
        if (e.target === el.helpModal) closeHelpModal();
      });
    }

    el.soundToggleBtn.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      try {
        localStorage.setItem(SOUND_STORAGE_KEY, soundEnabled ? '1' : '0');
      } catch (_) {}
      updateSoundBtnUI();
      if (soundEnabled) playSfx('tap');
      showToast(soundEnabled ? '🔊 효과음 켜짐' : '🔇 효과음 꺼짐', 1400);
    });

    // 바텀시트 닫기
    el.closeTileSheetBtn.addEventListener('click', closeTileDetailSheet);
    el.tileSheetBackdrop.addEventListener('click', (e) => {
      if (e.target === el.tileSheetBackdrop) closeTileDetailSheet();
    });

    // DB 설정 모달
    el.openDbConfigBtn.addEventListener('click', () => {
      const creds = CFG.getEffectiveCredentials();
      el.dbUrlInput.value = creds.url || '';
      el.dbKeyInput.value = creds.anonKey || '';
      el.dbConfigModal.classList.remove('hidden');
    });
    el.closeDbConfigBtn.addEventListener('click', () => el.dbConfigModal.classList.add('hidden'));
    el.resetDbConfigBtn.addEventListener('click', () => {
      CFG.clearRuntimeCredentials();
      const creds = CFG.getEffectiveCredentials();
      el.dbUrlInput.value = creds.url || '';
      el.dbKeyInput.value = creds.anonKey || '';
      initSupabaseClient();
      refreshReconnectBanner();
      showToast('기본 서버 설정으로 복원되었습니다.');
    });
    el.saveDbConfigBtn.addEventListener('click', () => {
      const saved = CFG.saveRuntimeCredentials(el.dbUrlInput.value, el.dbKeyInput.value);
      if (!saved) {
        showToast('⚠️ 올바른 URL과 Key를 입력해 주세요.');
        return;
      }
      const ok = initSupabaseClient();
      refreshReconnectBanner();
      el.dbConfigModal.classList.add('hidden');
      if (ok) showToast('✅ 서버 연결이 저장되었습니다!');
    });

    // 주사위 게이지 멈추기
    const onGaugeStopTrigger = (e) => {
      if (state && state.phase === 'READY_ROLL' && isMyTurn()) {
        e.preventDefault();
        closeTileDetailSheet();
        handleStopAndRoll();
      }
    };

    el.rollActionBtn.addEventListener('pointerdown', onGaugeStopTrigger);
    el.gaugeTrack.addEventListener('pointerdown', onGaugeStopTrigger);

    window.addEventListener('keydown', (e) => {
      if ((e.code === 'Space' || e.code === 'Enter') && state && state.phase === 'READY_ROLL' && isMyTurn()) {
        e.preventDefault();
        closeTileDetailSheet();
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
      playSfx('tap');
      if (isOnlineMode()) {
        el.modalTitleConfirm.textContent = '온라인 방에서 나가실까요?';
        el.modalDescConfirm.textContent = '방 코드를 알고 있으면 언제든 다시 들어올 수 있어요.';
      } else {
        el.modalTitleConfirm.textContent = '게임을 나가실까요?';
        el.modalDescConfirm.textContent = '진행 중인 판을 종료하고 로비로 돌아갑니다.';
      }
      el.confirmModal.classList.remove('hidden');
    });

    el.cancelLeaveBtn.addEventListener('click', () => el.confirmModal.classList.add('hidden'));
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
      el.buildModal.classList.add('hidden');
      el.actionModal.classList.add('hidden');
      el.receiptModal.classList.add('hidden');
      closeTileDetailSheet();
      showScreen('lobby');
    });

    el.restartSameBtn.addEventListener('click', handleRestartFromReceipt);
    el.receiptShareBtn.addEventListener('click', () => { playSfx('tap'); shareReceiptResult(); });
    el.goLobbyFromReceiptBtn.addEventListener('click', returnToLobbyFromReceipt);

    ['pointerdown', 'keydown'].forEach((evtName) => {
      document.addEventListener(evtName, () => {
        if (!el.receiptModal.classList.contains('hidden')) armReceiptIdleReset();
      }, { passive: true });
    });
  }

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
    updateSoundBtnUI();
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
