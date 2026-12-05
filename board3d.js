/**
 * ☕ 커피브루마블 — Three.js 3D 쿼터뷰 보드 렌더러
 * - 기존 DOM 타일(.board-tile)은 투명한 '프록시'로 유지하고, 3D 타일의 화면 투영 위치에 맞춰 배치한다.
 *   → 클릭/칸 선택/말(토큰) 위치/플로팅 텍스트 등 기존 게임 로직은 수정 없이 그대로 동작.
 * - WebGL/Three.js를 쓸 수 없으면 isSupported() = false → 기존 2D 보드 그대로 사용.
 */
(function () {
  'use strict';

  const T = window.THREE;
  const STORAGE_KEY = 'coffeebrew_marble_view_mode_v1';

  function webglAvailable() {
    try {
      const c = document.createElement('canvas');
      return Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
    } catch (_) {
      return false;
    }
  }

  const SUPPORTED = Boolean(T) && webglAvailable();

  if (!SUPPORTED) {
    window.CoffeeBoard3D = {
      isSupported: () => false,
      isEnabled: () => false,
      init: () => false,
      attach: () => {},
      sync: () => {},
      setEnabled: () => {},
      resetView: () => {}
    };
    return;
  }

  // ================= 상수 =================
  const TILE_W = 0.92;
  const TILE_H = 0.2;
  const HALF = TILE_W / 2;
  const LINE_COLORS = { 1: '#52c88c', 2: '#4f9bee', 3: '#8f6ef0', 4: '#ff7d66' };
  const TOP_BG = {
    start: '#ffe9a8', island: '#e2f2ff', festival: '#ffdcee', chance: '#ffe48a',
    shuttle: '#c4e2ff', rest: '#ffe4cc', land: '#fffaf0', tourist: '#c9f3e2'
  };
  const SIDE_BG = {
    start: '#f0be3c', island: '#8fc3ee', festival: '#f19ac4', chance: '#e8bc2e',
    shuttle: '#6fa9e6', rest: '#f0b07a', land: '#e2c393', tourist: '#5fcfaa'
  };
  // 쿼터뷰/아이소메트릭 기본 각도: 출발(0번, 좌하단 코너)이 화면 정면 아래 꼭짓점에 오도록 -45° 배치
  const DEFAULT_VIEW = { az: -Math.PI / 4, polar: 0.86, zoom: 1.04 };

  // ================= 런타임 =================
  let renderer = null;
  let scene = null;
  let camera = null;
  let canvas = null;
  let container = null;
  let grid = null;
  let controlsEl = null;
  let opts = {};
  let ready = false;
  let enabled = false;
  let layoutDirty = true;
  let lastFrame = performance.now();
  const startTime = performance.now();

  const orbit = { az: DEFAULT_VIEW.az, polar: DEFAULT_VIEW.polar, zoom: DEFAULT_VIEW.zoom, fitR: 16 };
  const tilesById = {};
  const pickables = [];
  const anims = [];
  const particles = [];
  const geoCache = {};
  const matCache = {};
  let sparkTexture = null;
  const raycaster = new T.Raycaster();
  const ndc = new T.Vector2();
  const tmpV = new T.Vector3();

  // ================= 유틸 =================
  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function easeOutBack(x) {
    const c1 = 2.1;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  }

  function roundRect(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.lineTo(x + w - r, y);
    g.quadraticCurveTo(x + w, y, x + w, y + r);
    g.lineTo(x + w, y + h - r);
    g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    g.lineTo(x + r, y + h);
    g.quadraticCurveTo(x, y + h, x, y + h - r);
    g.lineTo(x, y + r);
    g.quadraticCurveTo(x, y, x + r, y);
    g.closePath();
  }

  function canvasTexture(c) {
    const tex = new T.CanvasTexture(c);
    tex.encoding = T.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  function boxGeo(w, h, d) {
    const k = `b${w}|${h}|${d}`;
    if (!geoCache[k]) geoCache[k] = new T.BoxGeometry(w, h, d);
    return geoCache[k];
  }

  function cylGeo(rt, rb, h, seg = 14, open = false) {
    const k = `c${rt}|${rb}|${h}|${seg}|${open}`;
    if (!geoCache[k]) geoCache[k] = new T.CylinderGeometry(rt, rb, h, seg, 1, open);
    return geoCache[k];
  }

  function coneGeo(r, h, seg) {
    const k = `k${r}|${h}|${seg}`;
    if (!geoCache[k]) geoCache[k] = new T.ConeGeometry(r, h, seg);
    return geoCache[k];
  }

  function mat(color, o = {}) {
    const k = `${color}|${o.emissive || ''}|${o.ei || 0}|${o.metal || 0}|${o.rough || 0.62}`;
    if (!matCache[k]) {
      matCache[k] = new T.MeshStandardMaterial({
        color,
        emissive: o.emissive || '#000000',
        emissiveIntensity: o.ei || 0,
        metalness: o.metal || 0,
        roughness: o.rough !== undefined ? o.rough : 0.62
      });
    }
    return matCache[k];
  }

  function addMesh(group, geo, material, x, y, z) {
    const m = new T.Mesh(geo, material);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
    return m;
  }

  // 바닥(y)에서부터 쌓는 박스
  function addBox(group, w, h, d, color, x, y, z, o) {
    return addMesh(group, boxGeo(w, h, d), mat(color, o), x, y + h / 2, z);
  }

  function getSparkTexture() {
    if (sparkTexture) return sparkTexture;
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,255,255,1)');
    grd.addColorStop(0.35, 'rgba(255,255,255,0.85)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    sparkTexture = canvasTexture(c);
    return sparkTexture;
  }

  // ================= 텍스처 (타일 윗면 / 라벨) =================
  function makeTopTexture(tile) {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d');
    const draw = () => {
      g.clearRect(0, 0, 256, 256);
      const isLand = tile.type === 'land';
      const bg = isLand ? (tile.isTourist ? TOP_BG.tourist : TOP_BG.land) : (TOP_BG[tile.type] || TOP_BG.land);
      roundRect(g, 4, 4, 248, 248, 34);
      g.fillStyle = bg;
      g.fill();
      g.lineWidth = 8;
      g.strokeStyle = 'rgba(120, 80, 40, 0.4)';
      g.stroke();

      const band = isLand ? (tile.isTourist ? '#34c49b' : (LINE_COLORS[tile.line] || '#d6b98f')) : null;
      if (band) {
        roundRect(g, 22, 16, 212, 30, 15);
        g.fillStyle = band;
        g.fill();
      }

      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '104px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
      g.fillText(tile.emoji || '', 128, 120);

      g.font = 'bold 46px Jua, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif';
      g.lineWidth = 9;
      g.strokeStyle = 'rgba(255,255,255,0.95)';
      g.strokeText(tile.shortName || '', 128, 212);
      g.fillStyle = '#3d281d';
      g.fillText(tile.shortName || '', 128, 212);
    };
    draw();
    const tex = canvasTexture(c);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        draw();
        tex.needsUpdate = true;
      }).catch(() => {});
    }
    return tex;
  }

  function makeLabelTexture(text, bg, fg) {
    const c = document.createElement('canvas');
    c.width = 360;
    c.height = 120;
    const g = c.getContext('2d');
    roundRect(g, 8, 8, 344, 104, 52);
    g.fillStyle = bg;
    g.fill();
    g.lineWidth = 9;
    g.strokeStyle = '#6a3f26';
    g.stroke();
    g.font = 'bold 60px Jua, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineWidth = 8;
    g.strokeStyle = 'rgba(106,63,38,0.9)';
    g.strokeText(text, 180, 64);
    g.fillStyle = fg;
    g.fillText(text, 180, 64);
    return canvasTexture(c);
  }

  function makeLogoTexture() {
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    const g = c.getContext('2d');
    const draw = () => {
      g.clearRect(0, 0, 512, 512);
      roundRect(g, 10, 10, 492, 492, 60);
      g.fillStyle = '#fff6e4';
      g.fill();
      g.lineWidth = 10;
      g.strokeStyle = 'rgba(160, 110, 60, 0.35)';
      g.stroke();
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = 'bold 82px Jua, "Malgun Gothic", sans-serif';
      g.lineWidth = 16;
      g.strokeStyle = '#6a3f26';
      g.strokeText('커피브루마블', 256, 230);
      g.fillStyle = '#ff8a3d';
      g.fillText('커피브루마블', 256, 230);
      g.font = 'bold 34px Jua, "Malgun Gothic", sans-serif';
      g.fillStyle = '#6a3f26';
      g.fillText("Let's Brew! Jinan County", 256, 310);
    };
    draw();
    const tex = canvasTexture(c);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        draw();
        tex.needsUpdate = true;
      }).catch(() => {});
    }
    return tex;
  }

  // ================= 씬 구성 =================
  function buildScene(templateTiles) {
    scene = new T.Scene();

    const hemi = new T.HemisphereLight(0xfff4dc, 0xa9d48a, 0.78);
    scene.add(hemi);

    const sun = new T.DirectionalLight(0xffe4bd, 0.95);
    sun.position.set(5, 11, 7);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -7;
    sun.shadow.camera.right = 7;
    sun.shadow.camera.top = 7;
    sun.shadow.camera.bottom = -7;
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 30;
    sun.shadow.bias = -0.0006;
    scene.add(sun);
    scene.add(new T.AmbientLight(0xffffff, 0.16));

    // 잔디 바닥
    const ground = new T.Mesh(new T.CircleGeometry(13, 48), mat('#a6d98a', { rough: 0.95 }));
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.44;
    ground.receiveShadow = true;
    scene.add(ground);

    // 우드 테이블 보드 + 테두리
    const slab = new T.Mesh(boxGeo(7.8, 0.4, 7.8), mat('#e6c48f', { rough: 0.7 }));
    slab.position.y = -0.2;
    slab.receiveShadow = true;
    slab.castShadow = true;
    scene.add(slab);
    const rim = new T.Mesh(boxGeo(8.05, 0.2, 8.05), mat('#b88a5c', { rough: 0.7 }));
    rim.position.y = -0.34;
    rim.receiveShadow = true;
    scene.add(rim);

    // 중앙 로고 (아이소메트릭 정면 각도에 맞춰 수평 정렬)
    const logo = new T.Mesh(
      new T.PlaneGeometry(4.5, 4.5),
      new T.MeshStandardMaterial({ map: makeLogoTexture(), roughness: 0.8 })
    );
    logo.rotation.x = -Math.PI / 2;
    logo.rotation.z = -Math.PI / 4;
    logo.position.y = 0.006;
    logo.receiveShadow = true;
    scene.add(logo);

    // 장식용 나무
    [[-5.4, -1.8], [-5.5, 1.6], [5.3, -1.1], [5.5, 2.3], [-1.6, -5.4], [2.3, -5.5], [-2.5, 5.4], [1.4, 5.5], [-5.6, -5.0], [5.4, 5.2]]
      .forEach(([x, z], i) => {
        const tree = new T.Group();
        addMesh(tree, cylGeo(0.08, 0.1, 0.4, 6), mat('#9a6a43'), 0, -0.24, 0);
        addMesh(tree, coneGeo(0.42, 0.8, 7), mat(i % 2 ? '#5fbf6a' : '#4fae62', { rough: 0.85 }), 0, 0.32, 0);
        addMesh(tree, coneGeo(0.32, 0.6, 7), mat(i % 2 ? '#74cf7a' : '#63c272', { rough: 0.85 }), 0, 0.68, 0);
        tree.position.set(x, 0, z);
        scene.add(tree);
      });

    templateTiles.forEach(buildTile);
  }

  function buildTile(tile) {
    const grp = new T.Group();
    grp.position.set(tile.col - 4, 0, tile.row - 4);
    grp.userData.tileId = tile.id;

    const kindKey = tile.type === 'land' ? (tile.isTourist ? 'tourist' : 'land') : tile.type;
    const baseSide = SIDE_BG[kindKey] || SIDE_BG.land;
    const sideMat = new T.MeshStandardMaterial({ color: baseSide, roughness: 0.7 });
    const topMat = new T.MeshStandardMaterial({ map: makeTopTexture(tile), roughness: 0.6, emissive: 0x000000 });
    const box = new T.Mesh(boxGeo(TILE_W, TILE_H, TILE_W), [sideMat, sideMat, topMat, sideMat, sideMat, sideMat]);
    box.position.y = TILE_H / 2;
    box.receiveShadow = true;
    grp.add(box);

    // 소유자 네온 링
    const ringMat = new T.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.8, roughness: 0.35 });
    const ring = new T.Group();
    const L = 0.98;
    const th = 0.075;
    const hh = 0.07;
    [[0, -L / 2, L + th, th], [0, L / 2, L + th, th], [-L / 2, 0, th, L], [L / 2, 0, th, L]].forEach(([bx, bz, w, d]) => {
      const m = new T.Mesh(boxGeo(w, hh, d), ringMat);
      m.position.set(bx, TILE_H + hh / 2, bz);
      ring.add(m);
    });
    ring.visible = false;
    grp.add(ring);

    // 소유자 깃발
    const flag = new T.Group();
    const flagMat = new T.MeshStandardMaterial({ color: 0xff7b68, side: T.DoubleSide, roughness: 0.55 });
    addMesh(flag, cylGeo(0.018, 0.018, 0.66, 6), mat('#f4f4f4', { metal: 0.3 }), 0, TILE_H + 0.33, 0);
    const cloth = new T.Mesh(new T.PlaneGeometry(0.28, 0.18), flagMat);
    cloth.position.set(0.145, TILE_H + 0.56, 0);
    cloth.castShadow = true;
    flag.add(cloth);
    addMesh(flag, new T.SphereGeometry(0.035, 8, 6), mat('#ffd84a', { metal: 0.5, rough: 0.3 }), 0, TILE_H + 0.67, 0);
    flag.position.set(-0.35, 0, -0.33);
    flag.visible = false;
    grp.add(flag);

    scene.add(grp);
    pickables.push(grp);

    tilesById[tile.id] = {
      tile, grp, box, topMat, sideMat, baseSide, ring, ringMat, flag, flagMat, cloth,
      building: null, kind: null, owner: null, ownerColor: null, synced: false,
      tickers: [], disposables: [], flash: 0, festSprite: null
    };
  }

  // ================= 건물 (단계별 크기 차이 뚜렷하게) =================
  function buildBuilding(kind, color, rec) {
    const g = new T.Group();
    g.position.y = TILE_H;
    g.rotation.y = -Math.PI / 4;
    const ticks = rec.tickers;

    if (kind === 1) {
      // 1단계: 아담한 테이크아웃 부스 (높이 ~0.42)
      addBox(g, 0.36, 0.24, 0.28, '#fff3df', 0.06, 0, 0.04);
      addBox(g, 0.28, 0.08, 0.012, '#7a4b2c', 0.06, 0.1, 0.186);
      const awn = addBox(g, 0.44, 0.05, 0.22, color, 0.06, 0.27, 0.1);
      awn.rotation.x = -0.32;
      addMesh(g, cylGeo(0.055, 0.045, 0.1, 10), mat('#ffffff'), 0.06, 0.37, -0.02);
      addMesh(g, cylGeo(0.058, 0.058, 0.02, 10), mat('#8b5a3c'), 0.06, 0.43, -0.02);
    } else if (kind === 2) {
      // 2단계: 단층 카페 (높이 ~0.76)
      addBox(g, 0.58, 0.44, 0.5, '#f1b48a', 0.04, 0, 0.02);
      addBox(g, 0.13, 0.22, 0.012, '#7a4b2c', 0.18, 0, 0.276);
      addBox(g, 0.16, 0.13, 0.012, '#fff3a0', -0.1, 0.18, 0.276, { emissive: '#ffd75e', ei: 0.7 });
      addBox(g, 0.34, 0.08, 0.02, '#ffffff', 0.04, 0.34, 0.282);
      const roof = addMesh(g, coneGeo(0.46, 0.28, 4), mat(color), 0.04, 0.44 + 0.14, 0.02);
      roof.rotation.y = Math.PI / 4;
    } else if (kind === 3) {
      // 3단계: 복층 플래그십 (높이 ~1.25)
      addBox(g, 0.76, 0.46, 0.66, '#f4c9a0', 0, 0, 0.02);
      addBox(g, 0.82, 0.04, 0.72, '#ffffff', 0, 0.46, 0.02);
      addBox(g, 0.6, 0.42, 0.52, '#ffe2bd', 0, 0.5, 0);
      [-0.22, 0, 0.22].forEach((wx) => {
        addBox(g, 0.13, 0.12, 0.012, '#fff3a0', wx, 0.18, 0.356, { emissive: '#ffd75e', ei: 0.7 });
        addBox(g, 0.11, 0.11, 0.012, '#bfe8ff', wx * 0.85, 0.64, 0.266, { emissive: '#9fd8ff', ei: 0.35 });
      });
      addBox(g, 0.05, 0.34, 0.22, color, -0.4, 0.5, 0.14);
      const roof = addMesh(g, coneGeo(0.52, 0.32, 4), mat(color), 0, 0.92 + 0.16, 0);
      roof.rotation.y = Math.PI / 4;
      addMesh(g, cylGeo(0.05, 0.06, 0.32, 8), mat('#b86a4a'), 0.2, 1.02, -0.12);
      for (let i = 0; i < 3; i++) {
        const sm = new T.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.8, roughness: 1 });
        rec.disposables.push(sm);
        const puff = new T.Mesh(new T.SphereGeometry(0.055, 8, 6), sm);
        rec.disposables.push(puff.geometry);
        g.add(puff);
        const phase = i / 3;
        ticks.push((t) => {
          const k = ((t * 0.45) + phase) % 1;
          puff.position.set(0.2 + k * 0.08, 1.22 + k * 0.5, -0.12);
          puff.scale.setScalar(0.6 + k * 1.3);
          sm.opacity = 0.8 * (1 - k);
        });
      }
    } else if (kind === 4) {
      // 4단계: 압도적인 시그니처 랜드마크 타워 (높이 ~2.4) + 회전 심볼
      addBox(g, 0.86, 0.12, 0.86, '#ffd84a', 0, 0, 0, { metal: 0.45, rough: 0.35 });
      addMesh(g, cylGeo(0.24, 0.34, 1.5, 14), mat(color, { rough: 0.45 }), 0, 0.12 + 0.75, 0);
      [0.45, 0.85, 1.25].forEach((by) => {
        addMesh(g, cylGeo(0.31 - by * 0.05, 0.32 - by * 0.05, 0.07, 14), mat('#ffffff', { rough: 0.4 }), 0, 0.12 + by, 0);
      });
      addMesh(g, cylGeo(0.255, 0.26, 0.16, 14), mat('#fff3a0', { emissive: '#ffd75e', ei: 0.8 }), 0, 1.15, 0);
      addMesh(g, cylGeo(0.3, 0.24, 0.16, 10), mat('#ffd84a', { metal: 0.55, rough: 0.3 }), 0, 1.7, 0);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        addMesh(g, coneGeo(0.05, 0.16, 5), mat('#ffd84a', { metal: 0.55, rough: 0.3 }), Math.cos(a) * 0.25, 1.86, Math.sin(a) * 0.25);
      }
      const gem = addMesh(g, new T.OctahedronGeometry(0.17, 0), mat('#ffe066', { emissive: '#ffb800', ei: 0.9, metal: 0.6, rough: 0.25 }), 0, 2.15, 0);
      const halo = new T.Mesh(new T.TorusGeometry(0.62, 0.03, 8, 40), mat('#ffe066', { emissive: '#ffcc33', ei: 1.1 }));
      halo.rotation.x = Math.PI / 2;
      halo.position.y = 0.16;
      g.add(halo);
      const halo2 = new T.Mesh(new T.TorusGeometry(0.3, 0.018, 6, 30), mat('#ffffff', { emissive: '#fff4b0', ei: 1.0 }));
      halo2.position.y = 2.15;
      g.add(halo2);
      rec.disposables.push(gem.geometry, halo.geometry, halo2.geometry);
      ticks.push((t) => {
        gem.rotation.y = t * 1.8;
        gem.position.y = 2.15 + Math.sin(t * 2.2) * 0.06;
        halo2.position.y = gem.position.y;
        halo2.rotation.x = Math.PI / 2 + Math.sin(t * 1.3) * 0.5;
        halo2.rotation.y = t * 1.1;
        const s = 1 + Math.sin(t * 3) * 0.08;
        halo.scale.set(s, s, s);
        halo.rotation.z = t * 0.8;
      });
    } else if (kind === 'T') {
      // 관광지 거점: 육각 정자
      addMesh(g, cylGeo(0.36, 0.4, 0.1, 6), mat('#7fe3c3'), 0, 0.05, 0);
      addMesh(g, cylGeo(0.26, 0.28, 0.34, 6), mat('#ffffff'), 0, 0.1 + 0.17, 0);
      addMesh(g, cylGeo(0.2, 0.2, 0.12, 6), mat('#bfe8ff', { emissive: '#9fd8ff', ei: 0.35 }), 0, 0.27, 0.01);
      addMesh(g, coneGeo(0.42, 0.34, 6), mat(color), 0, 0.44 + 0.17, 0);
      addMesh(g, new T.SphereGeometry(0.05, 8, 6), mat('#ffd84a', { metal: 0.5, rough: 0.3 }), 0, 0.82, 0);
    }

    return g;
  }

  function disposeBuilding(rec) {
    if (rec.building) {
      rec.grp.remove(rec.building);
      rec.building = null;
    }
    rec.disposables.forEach((d) => {
      try { d.dispose(); } catch (_) {}
    });
    rec.disposables = [];
    rec.tickers = [];
  }

  // ================= 연출: 바운스 / 파티클 / +Lv 라벨 =================
  function popIn(obj, dur = 700, delay = 0) {
    obj.scale.setScalar(0.001);
    anims.push({
      t0: performance.now() + delay,
      dur,
      update: (k) => {
        const s = Math.max(0.001, easeOutBack(k));
        obj.scale.set(s, s, s);
      }
    });
  }

  function burst(x, y, z, colorHex) {
    const n = 40;
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    const vel = [];
    const palette = [new T.Color(colorHex || '#ffd84a'), new T.Color('#ffffff'), new T.Color('#ffe066'), new T.Color('#ff9fd0')];
    for (let i = 0; i < n; i++) {
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
      const a = Math.random() * Math.PI * 2;
      const sp = 0.9 + Math.random() * 1.6;
      vel.push([Math.cos(a) * sp, 2.2 + Math.random() * 2.2, Math.sin(a) * sp]);
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    geo.setAttribute('color', new T.BufferAttribute(col, 3));
    const material = new T.PointsMaterial({
      size: 0.17,
      map: getSparkTexture(),
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending
    });
    const pts = new T.Points(geo, material);
    scene.add(pts);
    particles.push({ pts, vel, t0: performance.now(), dur: 1100 });
  }

  function floatLabel(text, x, y, z, bg = '#ffd84a', fg = '#ffffff') {
    const tex = makeLabelTexture(text, bg, fg);
    const sm = new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sp = new T.Sprite(sm);
    sp.renderOrder = 999;
    sp.position.set(x, y, z);
    sp.scale.set(1.35, 0.45, 1);
    scene.add(sp);
    anims.push({
      t0: performance.now(),
      dur: 1500,
      update: (k) => {
        sp.position.y = y + k * 1.1;
        const s = k < 0.18 ? easeOutBack(k / 0.18) : 1;
        sp.scale.set(1.35 * s, 0.45 * s, 1);
        sm.opacity = k > 0.65 ? 1 - (k - 0.65) / 0.35 : 1;
      },
      done: () => {
        scene.remove(sp);
        tex.dispose();
        sm.dispose();
      }
    });
  }

  function rankOf(kind) {
    if (kind === null || kind === undefined) return -1;
    if (kind === 'T') return 1;
    return Number(kind);
  }

  function heightOf(kind) {
    return { 0: 0.5, 1: 0.7, 2: 1.0, 3: 1.5, 4: 2.7, T: 1.1 }[kind] || 0.6;
  }

  // ================= 동기화 =================
  function applyOwner(rec, color, animate) {
    if (color) {
      rec.ring.visible = true;
      rec.ringMat.color.set(color);
      rec.ringMat.emissive.set(color);
      rec.flagMat.color.set(color);
      rec.flag.visible = true;
      rec.sideMat.color.set(color);
      if (animate) {
        rec.flash = 1;
        popIn(rec.flag, 600);
      }
    } else {
      rec.ring.visible = false;
      rec.flag.visible = false;
      rec.sideMat.color.set(rec.baseSide);
    }
  }

  function setFestival(rec, on) {
    if (on && !rec.festSprite) {
      const tex = makeLabelTexture('🎉 x2', '#ff7ab8', '#ffffff');
      const sm = new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
      const sp = new T.Sprite(sm);
      sp.renderOrder = 900;
      sp.scale.set(0.8, 0.27, 1);
      rec.grp.add(sp);
      rec.festSprite = sp;
    } else if (!on && rec.festSprite) {
      rec.grp.remove(rec.festSprite);
      rec.festSprite.material.map.dispose();
      rec.festSprite.material.dispose();
      rec.festSprite = null;
    }
  }

  function sync(tiles, players, o = {}) {
    if (!ready || !Array.isArray(tiles)) return;
    const animate = Boolean(o.animate);
    const list = Array.isArray(players) ? players : [];

    tiles.forEach((t) => {
      const rec = tilesById[t.id];
      if (!rec) return;
      const ownerP = t.type === 'land' && t.owner !== null && t.owner !== undefined ? list[t.owner] : null;
      const color = ownerP ? ownerP.color : null;
      let kind = null;
      if (ownerP) {
        if (t.isLandmark || t.buildLevel === 4) kind = 4;
        else if (t.isTourist) kind = 'T';
        else kind = Math.max(0, Math.min(3, Number(t.buildLevel) || 0));
      }

      const canAnim = animate && rec.synced;
      const ownerChanged = rec.ownerColor !== color;
      const kindChanged = rec.kind !== kind;

      if (ownerChanged) applyOwner(rec, color, canAnim);

      if (kindChanged || (ownerChanged && kind !== null && kind !== 0)) {
        disposeBuilding(rec);
        if (kind !== null && kind !== 0) {
          rec.building = buildBuilding(kind, color, rec);
          rec.grp.add(rec.building);
        }
        const rankedUp = rankOf(kind) > rankOf(rec.kind);
        if (canAnim && (rankedUp || ownerChanged) && kind !== null) {
          const p = rec.grp.position;
          if (rec.building) popIn(rec.building, kind === 4 ? 900 : 720);
          burst(p.x, TILE_H + 0.4, p.z, color);
          let label = '🚩 매입!';
          if (kind === 'T') label = '🏝️ 관광지!';
          else if (kind === 4) label = '👑 +Lv.4';
          else if (kind >= 1) label = `+Lv.${kind}`;
          if (ownerChanged && !rankedUp) label = '⚔️ 인수!';
          floatLabel(label, p.x, heightOf(kind) + 0.3, p.z, kind === 4 ? '#ffb800' : '#ffd84a');
          if (kind === 4) {
            burst(p.x, 1.4, p.z, '#ffe066');
            rec.flash = 1.5;
          }
        }
      }

      setFestival(rec, Boolean(t.isFestival));
      rec.owner = ownerP ? t.owner : null;
      rec.ownerColor = color;
      rec.kind = kind;
      rec.synced = true;
    });
  }

  // ================= 카메라 / 투영 =================
  const fitPoints = [];
  [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => [-0.4, 1.3].forEach((y) => {
    fitPoints.push(new T.Vector3(sx * 4.05, y, sz * 4.05));
  })));

  function placeCamera(R) {
    const sp = Math.sin(orbit.polar);
    camera.position.set(R * sp * Math.sin(orbit.az), R * Math.cos(orbit.polar), R * sp * Math.cos(orbit.az));
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();
  }

  function computeFit() {
    let lo = 4;
    let hi = 80;
    for (let i = 0; i < 22; i++) {
      const mid = (lo + hi) / 2;
      placeCamera(mid);
      let fits = true;
      for (const p of fitPoints) {
        tmpV.copy(p).project(camera);
        if (Math.abs(tmpV.x) > 0.95 || Math.abs(tmpV.y) > 0.95 || tmpV.z > 1) {
          fits = false;
          break;
        }
      }
      if (fits) hi = mid;
      else lo = mid;
    }
    orbit.fitR = hi;
  }

  function updateCamera() {
    if (!camera) return;
    computeFit();
    placeCamera(orbit.fitR / orbit.zoom);
    layoutDirty = true;
  }

  function resize() {
    if (!renderer || !container) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    updateCamera();
  }

  function clearProxyStyles() {
    Object.keys(tilesById).forEach((id) => {
      const el = opts.getTileEl && opts.getTileEl(Number(id));
      if (!el) return;
      el.style.left = '';
      el.style.top = '';
      el.style.width = '';
      el.style.height = '';
    });
  }

  function projectProxies() {
    if (!enabled || !canvas) return false;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return false;
    camera.updateMatrixWorld();
    Object.keys(tilesById).forEach((id) => {
      const rec = tilesById[id];
      const el = opts.getTileEl && opts.getTileEl(Number(id));
      if (!el) return;
      const gp = rec.grp.position;
      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;
      for (const cx of [-HALF, HALF]) {
        for (const cz of [-HALF, HALF]) {
          tmpV.set(gp.x + cx, TILE_H, gp.z + cz).project(camera);
          const sx = (tmpV.x + 1) / 2 * w;
          const sy = (1 - tmpV.y) / 2 * h;
          minX = Math.min(minX, sx);
          maxX = Math.max(maxX, sx);
          minY = Math.min(minY, sy);
          maxY = Math.max(maxY, sy);
        }
      }
      // 겹침을 줄이기 위해 투영 사각형을 살짝 안쪽으로
      const padX = (maxX - minX) * 0.08;
      const padY = (maxY - minY) * 0.08;
      el.style.left = `${(minX + padX).toFixed(1)}px`;
      el.style.top = `${(minY + padY).toFixed(1)}px`;
      el.style.width = `${Math.max(4, maxX - minX - padX * 2).toFixed(1)}px`;
      el.style.height = `${Math.max(4, maxY - minY - padY * 2).toFixed(1)}px`;
    });
    return true;
  }

  // ================= 입력 (회전 / 줌 / 클릭) =================
  const pointers = new Map();
  let dragStart = null;
  let dragMoved = false;
  let pinchStart = null;
  let suppressClickUntil = 0;

  function pinchDist() {
    const pts = Array.from(pointers.values());
    if (pts.length < 2) return 1;
    return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
  }

  function isControlTarget(e) {
    return Boolean(e.target && e.target.closest && e.target.closest('.view3d-controls'));
  }

  function bindInput() {
    container.addEventListener('pointerdown', (e) => {
      if (!enabled || isControlTarget(e)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) {
        dragStart = { x: e.clientX, y: e.clientY, az: orbit.az, polar: orbit.polar };
        dragMoved = false;
      } else if (pointers.size === 2) {
        pinchStart = { d: pinchDist(), zoom: orbit.zoom };
        dragMoved = true;
      }
    });

    window.addEventListener('pointermove', (e) => {
      if (!enabled || !pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1 && dragStart) {
        const dx = e.clientX - dragStart.x;
        const dy = e.clientY - dragStart.y;
        if (!dragMoved && Math.hypot(dx, dy) > 9) dragMoved = true;
        if (dragMoved) {
          orbit.az = dragStart.az - dx * 0.0085;
          orbit.polar = clamp(dragStart.polar - dy * 0.006, 0.32, 1.18);
          updateCamera();
        }
      } else if (pointers.size >= 2 && pinchStart) {
        orbit.zoom = clamp(pinchStart.zoom * (pinchDist() / pinchStart.d), 0.8, 2.4);
        updateCamera();
      }
    });

    const endPointer = (e) => {
      if (!pointers.has(e.pointerId)) return;
      pointers.delete(e.pointerId);
      if (pointers.size === 0) {
        if (dragMoved) suppressClickUntil = performance.now() + 280;
        dragStart = null;
        pinchStart = null;
      } else if (pointers.size === 1) {
        const p = Array.from(pointers.values())[0];
        dragStart = { x: p.x, y: p.y, az: orbit.az, polar: orbit.polar };
        pinchStart = null;
      }
    };
    window.addEventListener('pointerup', endPointer);
    window.addEventListener('pointercancel', endPointer);

    container.addEventListener('wheel', (e) => {
      if (!enabled) return;
      e.preventDefault();
      orbit.zoom = clamp(orbit.zoom * Math.exp(-e.deltaY * 0.0015), 0.8, 2.4);
      updateCamera();
    }, { passive: false });

    container.addEventListener('click', (e) => {
      if (!enabled || !e.isTrusted || isControlTarget(e)) return;
      if (performance.now() < suppressClickUntil) {
        e.stopPropagation();
        return;
      }
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      ndc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(pickables, true);
      for (const h of hits) {
        let obj = h.object;
        while (obj && obj.userData.tileId === undefined) obj = obj.parent;
        if (obj) {
          const el = opts.getTileEl && opts.getTileEl(obj.userData.tileId);
          if (el) el.click();
          return;
        }
      }
    });
  }

  function buildControls() {
    controlsEl = document.createElement('div');
    controlsEl.className = 'view3d-controls';
    controlsEl.innerHTML = `
      <button type="button" data-act="zin" class="v3d-btn only-3d" aria-label="확대" title="확대">＋</button>
      <button type="button" data-act="zout" class="v3d-btn only-3d" aria-label="축소" title="축소">－</button>
      <button type="button" data-act="reset" class="v3d-btn only-3d" aria-label="기본 시점으로" title="기본 시점">🎯</button>
      <button type="button" data-act="toggle" class="v3d-btn v3d-toggle" aria-label="2D/3D 전환" title="2D/3D 전환">2D</button>
    `;
    controlsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-act]');
      if (!btn) return;
      e.stopPropagation();
      const act = btn.dataset.act;
      if (act === 'toggle') setEnabled(!enabled, true);
      else if (act === 'reset') resetView();
      else if (act === 'zin') { orbit.zoom = clamp(orbit.zoom * 1.2, 0.8, 2.4); updateCamera(); }
      else if (act === 'zout') { orbit.zoom = clamp(orbit.zoom / 1.2, 0.8, 2.4); updateCamera(); }
    });
    container.appendChild(controlsEl);
  }

  function refreshControls() {
    if (!controlsEl) return;
    controlsEl.classList.toggle('is-3d', enabled);
    const toggle = controlsEl.querySelector('.v3d-toggle');
    if (toggle) toggle.textContent = enabled ? '2D' : '3D';
  }

  // ================= 렌더 루프 =================
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    if (!enabled || !ready || document.hidden || !container.isConnected || container.offsetWidth === 0) return;

    const t = (now - startTime) / 1000;

    // 애니메이션
    for (let i = anims.length - 1; i >= 0; i--) {
      const a = anims[i];
      const k = clamp((now - a.t0) / a.dur, 0, 1);
      if (now >= a.t0) a.update(k);
      if (k >= 1) {
        if (a.done) a.done();
        anims.splice(i, 1);
      }
    }

    // 파티클
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      const k = (now - p.t0) / p.dur;
      if (k >= 1) {
        scene.remove(p.pts);
        p.pts.geometry.dispose();
        p.pts.material.dispose();
        particles.splice(i, 1);
        continue;
      }
      const arr = p.pts.geometry.attributes.position.array;
      for (let j = 0; j < p.vel.length; j++) {
        const v = p.vel[j];
        v[1] -= 6.5 * dt;
        arr[j * 3] += v[0] * dt;
        arr[j * 3 + 1] += v[1] * dt;
        arr[j * 3 + 2] += v[2] * dt;
      }
      p.pts.geometry.attributes.position.needsUpdate = true;
      p.pts.material.opacity = 1 - k;
    }

    // 타일 상태 (선택 가능 / 흐림 / 현재 도착) + 네온 링 펄스
    Object.keys(tilesById).forEach((id) => {
      const rec = tilesById[id];
      const el = opts.getTileEl && opts.getTileEl(Number(id));
      const selectable = el && el.classList.contains('tile-selectable');
      const dimmed = el && el.classList.contains('tile-dimmed');
      const active = el && el.classList.contains('active-landing');

      rec.topMat.color.setHex(dimmed ? 0x8a8a8a : 0xffffff);
      if (selectable) {
        rec.topMat.emissive.setHex(0x2fd3a0);
        rec.topMat.emissiveIntensity = 0.28 + 0.22 * Math.sin(t * 6);
        rec.grp.position.y = 0.05 + 0.04 * Math.sin(t * 6);
      } else {
        rec.grp.position.y = 0;
        if (active) {
          rec.topMat.emissive.setHex(0xff7b68);
          rec.topMat.emissiveIntensity = 0.22;
        } else {
          rec.topMat.emissiveIntensity = 0;
        }
      }

      if (rec.ring.visible) {
        rec.ringMat.emissiveIntensity = 0.65 + 0.35 * Math.sin(t * 3 + Number(id)) + rec.flash * 2;
      }
      rec.flash = Math.max(0, rec.flash - dt * 1.1);
      if (rec.cloth && rec.flag.visible) rec.cloth.rotation.y = Math.sin(t * 3 + Number(id)) * 0.25;
      if (rec.festSprite) rec.festSprite.position.y = heightOf(rec.kind) + 0.35 + Math.sin(t * 3) * 0.05;
      rec.tickers.forEach((fn) => fn(t, dt));
    });

    if (layoutDirty && projectProxies()) {
      layoutDirty = false;
      if (opts.onLayout) opts.onLayout();
    }

    renderer.render(scene, camera);
  }

  // ================= 공개 API =================
  function setEnabled(on, persist = false) {
    const next = Boolean(on) && ready;
    enabled = next;
    if (canvas) canvas.style.display = next ? 'block' : 'none';
    if (grid) grid.classList.toggle('mode-3d', next);
    if (container) container.classList.toggle('view-3d', next);
    refreshControls();
    if (next) {
      resize();
      updateCamera();
      projectProxies();
      layoutDirty = true;
    } else {
      clearProxyStyles();
    }
    if (opts.onLayout) opts.onLayout();
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, next ? '3d' : '2d'); } catch (_) {}
    }
  }

  function resetView() {
    orbit.az = DEFAULT_VIEW.az;
    orbit.polar = DEFAULT_VIEW.polar;
    orbit.zoom = DEFAULT_VIEW.zoom;
    updateCamera();
  }

  function init(o) {
    if (ready) return true;
    opts = o || {};
    container = opts.container;
    grid = opts.grid;
    if (!container || !grid || !Array.isArray(opts.tiles)) return false;

    try {
      renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (err) {
      console.warn('[3D] WebGL 초기화 실패, 2D 보드로 표시합니다.', err);
      return false;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = T.sRGBEncoding;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    canvas = renderer.domElement;
    canvas.className = 'board3d-canvas';
    canvas.style.display = 'none';
    container.insertBefore(canvas, container.firstChild);

    camera = new T.PerspectiveCamera(30, 1, 0.1, 200);
    buildScene(opts.tiles);
    buildControls();
    bindInput();

    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      console.warn('[3D] WebGL 컨텍스트 손실 → 2D 보드로 전환');
      ready = false;
      setEnabled(false);
      if (controlsEl) controlsEl.style.display = 'none';
    });

    if (window.ResizeObserver) {
      new ResizeObserver(() => resize()).observe(container);
    } else {
      window.addEventListener('resize', resize);
    }

    ready = true;
    let pref = '3d';
    try { pref = localStorage.getItem(STORAGE_KEY) || '3d'; } catch (_) {}
    setEnabled(pref !== '2d');
    requestAnimationFrame(frame);
    return true;
  }

  // 게임이 DOM 타일을 새로 만들었을 때: 즉시 투영 + 애니메이션 없이 현재 상태 반영
  function attach(tiles, players) {
    if (!ready) return;
    sync(tiles, players, { animate: false });
    layoutDirty = true;
    if (enabled) projectProxies();
  }

  window.CoffeeBoard3D = {
    isSupported: () => true,
    isEnabled: () => enabled,
    init,
    attach,
    sync,
    setEnabled,
    resetView
  };
})();
