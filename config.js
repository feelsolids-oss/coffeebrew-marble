// ============================================================================
// config.js — ☕ 커피브루마블 Supabase 온라인 대전 연결 설정 파일
// ----------------------------------------------------------------------------
// [Supabase 키 입력 방법]
// 1. 먼저 Supabase SQL Editor에서 `supabase_online_rooms.sql` 쿼리를 실행해 주세요.
// 2. Supabase Dashboard > Project Settings > API (또는 API Keys) 메뉴에서:
//    - SUPABASE_URL: 'https://xxxx.supabase.co' (또는 프로젝트 ID 'xxxx') 입력
//    - SUPABASE_ANON_KEY: Publishable Key ('sb_publishable_...') 또는 anon public Key 입력
//    ⚠️ 주의: service_role(secret) 키는 절대 프론트엔드에 넣지 마세요!
// 3. 아래 값이 비어 있거나 'YOUR_...' 상태여도 [로컬 대전(한 기기)] 모드는 100% 정상 작동하며,
//    게임 내 [온라인 대전 > ⚙️ DB 연결 설정] 버튼으로 브라우저에서 임시 테스트 키를 넣을 수도 있습니다.
// ============================================================================

(function (global) {
  'use strict';

  // ▼▼▼ Supabase 'GOWON' 프로젝트 실시간 온라인 대전 연결 완료 ▼▼▼
  const SUPABASE_URL = 'https://jlxsngavjjsflsmuzryk.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_ngK_Vk-kiXooV5eCx5HPwQ_0Ftj6UcK';
  // ▲▲▲ 프론트엔드 안전 공개 키(Publishable Key) 및 RLS 적용됨 ▲▲▲

  const STORAGE_KEYS = {
    clientId: 'coffeebrew_marble_client_id_v1',
    activeSession: 'coffeebrew_marble_online_session_v1',
    runtimeSupabase: 'coffeebrew_marble_supabase_override_v1'
  };

  function normalizeSupabaseUrl(rawUrl) {
    const trimmed = String(rawUrl || '').trim();
    if (!trimmed || trimmed.startsWith('YOUR_')) return '';
    if (/^https?:\/\//i.test(trimmed)) return trimmed.replace(/\/+$/, '');
    // 프로젝트 Ref ID만 입력한 경우 자동 변환
    if (/^[a-z0-9]{15,30}$/i.test(trimmed)) {
      return `https://${trimmed}.supabase.co`;
    }
    return trimmed;
  }

  function normalizeSupabaseKey(rawKey) {
    const trimmed = String(rawKey || '').trim();
    if (!trimmed || trimmed.startsWith('YOUR_')) return '';
    return trimmed;
  }

  function getEffectiveCredentials() {
    // 1순위: 환경변수 주입 객체(window.__ENV__) 지원
    const envObj = global.__ENV__ || {};
    // 2순위: 브라우저 UI에서 임시 저장한 테스트 키 (localStorage)
    let savedOverride = null;
    try {
      const raw = global.localStorage.getItem(STORAGE_KEYS.runtimeSupabase);
      if (raw) savedOverride = JSON.parse(raw);
    } catch (_) {
      savedOverride = null;
    }

    const url = normalizeSupabaseUrl(
      (savedOverride && savedOverride.url) || envObj.SUPABASE_URL || SUPABASE_URL
    );
    const anonKey = normalizeSupabaseKey(
      (savedOverride && savedOverride.anonKey) || envObj.SUPABASE_ANON_KEY || SUPABASE_ANON_KEY
    );

    return {
      url,
      anonKey,
      isConfigured: Boolean(url && anonKey),
      hasRuntimeOverride: Boolean(savedOverride && (savedOverride.url || savedOverride.anonKey))
    };
  }

  function saveRuntimeCredentials(url, anonKey) {
    const cleanUrl = normalizeSupabaseUrl(url);
    const cleanKey = normalizeSupabaseKey(anonKey);
    if (!cleanUrl || !cleanKey) {
      global.localStorage.removeItem(STORAGE_KEYS.runtimeSupabase);
      return false;
    }
    global.localStorage.setItem(
      STORAGE_KEYS.runtimeSupabase,
      JSON.stringify({ url: cleanUrl, anonKey: cleanKey })
    );
    return true;
  }

  function clearRuntimeCredentials() {
    global.localStorage.removeItem(STORAGE_KEYS.runtimeSupabase);
  }

  global.COFFEEBREW_CONFIG = {
    tableName: 'coffeebrew_rooms',
    storageKeys: STORAGE_KEYS,
    getEffectiveCredentials,
    saveRuntimeCredentials,
    clearRuntimeCredentials
  };
})(window);
