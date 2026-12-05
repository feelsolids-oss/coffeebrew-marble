# ☕ 커피브루마블 (Coffee Brew Marble)

> **오늘의 커피 & 저녁 내기 한판!**  
> 카페(커피브루) 테이블 태블릿과 손님들의 스마트폰으로 커피 쏘기, 디저트·저녁 내기를 **5분 안에 스피디하게** 즐길 수 있는 전북 진안군 테마 웹 보드게임입니다.

🔗 **바로 플레이 (GitHub Pages)**: https://feelsolids-oss.github.io/coffeebrew-marble/

---

## 🎮 지원 플레이 모드

1. **📱 로컬 대전 (한 기기 패스앤플레이)**
   - 네트워크나 DB 설정 없이 태블릿/스마트폰 한 대로 2~4명이 번갈아 가며 즉시 플레이
2. **🌐 온라인 대전 (4자리 방 코드 실시간 멀티플레이)**
   - **방 만들기**: 내기 종목, 최대 인원(2~4인), 방장 캐릭터 선택 후 **4자리 숫자 방 코드**(예: `5821`) 생성
   - **방 참가하기**: 4자리 방 코드 입력 후 캐릭터·닉네임 선택 입장 (인원이 모두 차거나 방장이 `[게임 시작]` 클릭 시 전원 동시 시작)
   - **실시간 동기화 & 턴 잠금**: 주사위 굴림, 말 바운스 이동, 땅 구매/인수, 랜드마크, 찬스 카드, 파산 영수증이 전 기기에 실시간 동기화되며, 자기 턴인 기기에서만 조작 활성화
   - **자동 재접속 복구**: 새로고침(`F5`)이나 화면 꺼짐 후 재접속 시에도 방 코드와 내 플레이어 슬롯을 기억해 현재 판에 즉시 복귀

---

## 🛠️ 온라인 대전(Supabase) 설정 방법

### 1단계: SQL 테이블 & Realtime 생성
1. [Supabase Dashboard](https://supabase.com/dashboard) 접속 후 프로젝트 선택
2. 좌측 메뉴 **SQL Editor** → **New query** 클릭
3. 프로젝트 루트의 [`supabase_online_rooms.sql`](./supabase_online_rooms.sql) 파일 내용을 전체 복사해 붙여넣고 **Run** 실행  
   *(테이블 생성, 제약 조건, RLS 보안 정책, `supabase_realtime` 실시간 구독 등록이 한 번에 완료됩니다.)*

### 2단계: Supabase URL & Key 입력
[`config.js`](./config.js) 파일 상단(18~19번째 줄)에 프로젝트의 URL과 Publishable(또는 `anon` public) Key를 입력합니다.

```js
// config.js 상단
const SUPABASE_URL = 'https://xxxx.supabase.co'; // 또는 프로젝트 ID 'xxxx'
const SUPABASE_ANON_KEY = 'sb_publishable_...';  // 또는 anon public key
```

> 💡 **키 미입력 시 폴백(Fallback) 지원**:  
> 아직 `config.js`에 키를 넣지 않아도 **[로컬 대전]** 모드는 아무 제약 없이 작동하며, 게임 내 **[온라인 대전 → ⚙️ DB 키 설정 / 안내]** 버튼에서 브라우저에 임시 테스트 키를 바로 입력해 볼 수도 있습니다.

---

## 📂 파일 구조

```text
├── index.html                  # 로컬/온라인 로비, 대기실, 5x5 보드판, 황금열쇠 및 카페 영수증 모달 UI
├── style.css                   # 따뜻한 카페 감성 테마, 태블릿 가로/세로 반응형 레이아웃 및 애니메이션
├── config.js                   # Supabase URL / Anon Key 분리 설정 및 런타임 폴백 관리
├── game.js                     # 로컬 + 온라인(Supabase Realtime) 통합 게임 엔진 및 재접속 복구 로직
├── supabase_online_rooms.sql   # Supabase SQL Editor 실행용 테이블·RLS·Realtime 생성 쿼리
└── README.md                   # 프로젝트 소개 및 온라인 연동 가이드
```

---

## 🗺️ 발전 로드맵

- [x] **Step 1**: 로컬 멀티플레이(2~4인) 핵심 룰 & 시각 타격감 & 카페 영수증 프로토타입
- [x] **Step 2**: Supabase 기반 4자리 방 코드 실시간 온라인 멀티플레이 & 재접속 복구
- [ ] **Step 3**: 사운드 이펙트(BGM/효과음 ON·OFF 토글) 및 커스텀 내기 종목 직접 입력
- [ ] **Step 4**: 결과 영수증 이미지 저장/공유 및 카페 매장 이벤트 연동
