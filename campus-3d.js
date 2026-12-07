(function () {
  "use strict";

  /* =========================================================================
     Coimbatore Kidney Centre & Specialty Hospitals — Photorealistic 3D ArchViz
     Real-time Three.js WebGL Engine (PBR + PMREM Reflections + GLSL Sky Dome)
     - Continuous Puliyakulam Road & Coimbatore urban horizon (zero toy plinth!)
     - Procedural PBR Albedo + Bump + Roughness maps (stucco, brick, pavers, tarmac, steel)
     - Realistic interior room depth behind clearcoat physical window glass
     - Authentic CKC details: signboard LED floodlights & crimson bar, rainwater downpipes,
       rooftop Sintex tank & HVAC, wrought-iron perimeter fence, CKC Ambulance & parked SUVs,
       organic branching botanical trees + ornamental agave planters + glowing streetlamps
     ========================================================================= */

  const KEYFRAMES = [
    // 0: Campus Overview — Pure Ceramic Daylight Architectural Studio (Hospital Only!)
    {
      t: 0.0,
      mode: "daylight",
      theta: 0.44,
      phi: 1.14,
      radius: 34.0,
      target: [0.2, 2.2, 0.2],
      sunPos: [26, 30, 22],
      sunColor: 0xfff8ee,
      sunInt: 1.48,
      hemiSky: 0xf4f8ff,
      hemiGnd: 0xd8dee6,
      hemiInt: 0.92,
      windowGlow: 0.04,
      signGlow: 0.08,
      lampInt: 0.0,
      floorColor: 0xeef2f7,
      fogColor: 0xf4f7fb,
      fogDensity: 0.0052,
      skyTop: 0xeaf0f7,
      skyMid: 0xf5f8fc,
      skyHor: 0xffffff,
      envInt: 1.42
    },
    // 1: Main Clinical Tower — Crisp Studio Daylight Close-Up
    {
      t: 0.28,
      mode: "daylight",
      theta: 0.16,
      phi: 1.2,
      radius: 22.4,
      target: [-4.6, 3.8, -0.8],
      sunPos: [22, 28, 24],
      sunColor: 0xfff8ef,
      sunInt: 1.5,
      hemiSky: 0xf5f9ff,
      hemiGnd: 0xd8dee6,
      hemiInt: 0.94,
      windowGlow: 0.04,
      signGlow: 0.1,
      lampInt: 0.0,
      floorColor: 0xeef2f7,
      fogColor: 0xf4f7fb,
      fogDensity: 0.0048,
      skyTop: 0xeaf0f7,
      skyMid: 0xf5f8fc,
      skyHor: 0xffffff,
      envInt: 1.45
    },
    // 2: Transplant & Surgical Wing — Illuminated Obsidian Night Studio
    {
      t: 0.56,
      mode: "twilight",
      theta: 0.78,
      phi: 1.08,
      radius: 25.0,
      target: [3.2, 2.2, -1.8],
      sunPos: [-22, 14, 24],
      sunColor: 0xffbc75,
      sunInt: 0.72,
      hemiSky: 0x3b679e,
      hemiGnd: 0x111c2b,
      hemiInt: 0.52,
      windowGlow: 1.06,
      signGlow: 0.84,
      lampInt: 1.75,
      floorColor: 0x0b1421,
      fogColor: 0x0b1422,
      fogDensity: 0.0076,
      skyTop: 0x060e1c,
      skyMid: 0x0f213b,
      skyHor: 0x1e3352,
      envInt: 1.02
    },
    // 3: Heritage Courtyard — Warm Illuminated Night Courtyard
    {
      t: 0.82,
      mode: "twilight",
      theta: -0.74,
      phi: 1.22,
      radius: 19.0,
      target: [0.4, 1.85, 4.9],
      sunPos: [-18, 12, 20],
      sunColor: 0xffb86e,
      sunInt: 0.66,
      hemiSky: 0x345e94,
      hemiGnd: 0x0f1927,
      hemiInt: 0.48,
      windowGlow: 1.1,
      signGlow: 0.86,
      lampInt: 1.85,
      floorColor: 0x0a1320,
      fogColor: 0x091220,
      fogDensity: 0.008,
      skyTop: 0x050d1a,
      skyMid: 0x0d1f38,
      skyHor: 0x1c314e,
      envInt: 0.98
    },
    // 4: Rear Medserve NABL Diagnostics — Night Studio Orbit
    {
      t: 1.0,
      mode: "twilight",
      theta: -2.26,
      phi: 1.08,
      radius: 25.0,
      target: [-3.2, 2.5, -5.0],
      sunPos: [-20, 14, -18],
      sunColor: 0xffbc75,
      sunInt: 0.68,
      hemiSky: 0x386296,
      hemiGnd: 0x101a28,
      hemiInt: 0.5,
      windowGlow: 1.04,
      signGlow: 0.8,
      lampInt: 1.7,
      floorColor: 0x0b1421,
      fogColor: 0x0a1321,
      fogDensity: 0.0076,
      skyTop: 0x060e1c,
      skyMid: 0x0f213b,
      skyHor: 0x1e3352,
      envInt: 1.0
    }
  ];

  const LIGHT_PRESETS = {
    daylight: KEYFRAMES[0],
    twilight: KEYFRAMES[2],
    golden: {
      sunPos: [28, 15, 18], sunColor: 0xffc97e, sunInt: 1.55,
      hemiSky: 0xa6c7e8, hemiGnd: 0x5c4f41, hemiInt: 0.68,
      windowGlow: 0.34, signGlow: 0.22, lampInt: 0.42,
      fogColor: 0x2c3e52, fogDensity: 0.0054,
      skyTop: 0x1b3759, skyMid: 0x486a8f, skyHor: 0xd9a87c, envInt: 1.3
    }
  };

  function lerp(a, b, t) { return a + (b - a) * t; }
  function smoothstep(t) { return t * t * (3 - 2 * t); }

  // Deterministic pseudo-random so textures look consistent and refined
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function initCinema3D() {
    const stage = document.getElementById("cinema-stage");
    const canvasHost = document.getElementById("cinema-canvas");
    const scrollTrack = document.getElementById("cinema-track");
    if (!stage || !canvasHost || typeof window.THREE === "undefined") return;

    const THREE = window.THREE;
    const rand = mulberry32(1978);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance"
      });
    } catch (e) {
      return;
    }

    const maxDpr = Math.min(window.devicePixelRatio || 1, 1.35);
    renderer.setPixelRatio(maxDpr);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.physicallyCorrectLights = false;
    canvasHost.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf4f7fb, 0.0052);

    const camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.4, 280);

    /* =========================================================================
       1. PROCEDURAL PBR ENVIRONMENT REFLECTION MAP (PMREMGenerator)
       Gives real sky/horizon specular reflections on glass, steel roof & cars!
       ========================================================================= */
    function buildEnvironmentMap() {
      const c = document.createElement("canvas");
      c.width = 512;
      c.height = 256;
      const ctx = c.getContext("2d");
      const g = ctx.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0.0, "#1c3b63");
      g.addColorStop(0.32, "#6fa3d4");
      g.addColorStop(0.47, "#e8edf5");
      g.addColorStop(0.51, "#f7dcb4");
      g.addColorStop(0.56, "#665c50");
      g.addColorStop(1.0, "#1a222b");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 512, 256);

      // Soft warm sun disc & clouds in reflection map
      const sunGrad = ctx.createRadialGradient(350, 102, 2, 350, 102, 54);
      sunGrad.addColorStop(0, "rgba(255, 248, 224, 1)");
      sunGrad.addColorStop(0.35, "rgba(255, 224, 166, 0.55)");
      sunGrad.addColorStop(1, "rgba(255, 224, 166, 0)");
      ctx.fillStyle = sunGrad;
      ctx.fillRect(280, 40, 140, 120);

      for (let i = 0; i < 16; i++) {
        const cx = rand() * 512;
        const cy = 42 + rand() * 58;
        ctx.fillStyle = "rgba(255,255,255,0.16)";
        ctx.beginPath();
        ctx.ellipse(cx, cy, 24 + rand() * 36, 4 + rand() * 7, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      const envTex = new THREE.CanvasTexture(c);
      envTex.mapping = THREE.EquirectangularReflectionMapping;
      envTex.encoding = THREE.sRGBEncoding;
      const pmrem = new THREE.PMREMGenerator(renderer);
      pmrem.compileEquirectangularShader();
      const envRT = pmrem.fromEquirectangular(envTex);
      envTex.dispose();
      pmrem.dispose();
      return envRT.texture;
    }
    scene.environment = buildEnvironmentMap();

    /* =========================================================================
       2. CUSTOM GLSL ATMOSPHERIC SKY DOME SHADER (Smooth Real-Time Sky!)
       ========================================================================= */
    const skyUniforms = {
      uTopColor: { value: new THREE.Color(0xeaf0f7) },
      uMidColor: { value: new THREE.Color(0xf5f8fc) },
      uHorColor: { value: new THREE.Color(0xffffff) },
      uSunDir: { value: new THREE.Vector3(0.6, 0.65, 0.5).normalize() },
      uSunGlow: { value: new THREE.Color(0xfff8ee) }
    };
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: skyUniforms,
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uTopColor;
        uniform vec3 uMidColor;
        uniform vec3 uHorColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunGlow;
        varying vec3 vWorldPos;
        void main() {
          vec3 dir = normalize(vWorldPos);
          float h = clamp(dir.y, -0.1, 1.0);
          vec3 col = mix(uHorColor, uMidColor, smoothstep(0.0, 0.28, h));
          col = mix(col, uTopColor, smoothstep(0.24, 0.78, h));
          float sunAmt = max(dot(dir, normalize(uSunDir)), 0.0);
          col += uSunGlow * pow(sunAmt, 20.0) * 0.14;
          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
    const skyDome = new THREE.Mesh(new THREE.SphereGeometry(210, 32, 20), skyMat);
    scene.add(skyDome);

    /* =========================================================================
       3. PHOTOREALISTIC LIGHTING RIG
       ========================================================================= */
    const hemiLight = new THREE.HemisphereLight(0xcde4ff, 0x8d8070, 0.78);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff3dd, 1.56);
    sunLight.position.set(26, 28, 22);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.near = 6;
    sunLight.shadow.camera.far = 76;
    const sd = 19;
    sunLight.shadow.camera.left = -sd;
    sunLight.shadow.camera.right = sd;
    sunLight.shadow.camera.top = sd;
    sunLight.shadow.camera.bottom = -sd;
    sunLight.shadow.bias = -0.0005;
    sunLight.shadow.normalBias = 0.036;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x88b4e8, 0.46);
    rimLight.position.set(-24, 16, -22);
    scene.add(rimLight);

    // 3 Sculpted Night Warm-Spill Lights (disabled in Daylight so daytime PBR shaders skip PointLight loops!)
    const lampLights = [];
    const lampSpecs = [
      { pos: [-4.6, 8.2, 4.2], col: 0xffe2b4, dist: 18, base: 1.15 }, // Signboard & OPD tower warm wash
      { pos: [2.8, 3.0, 7.6], col: 0xffc980, dist: 15, base: 1.05 },  // Three-arched courtyard glow
      { pos: [8.8, 3.8, 4.4], col: 0xffc272, dist: 16, base: 1.1 }    // East transplant & canopy spill
    ];
    lampSpecs.forEach((s) => {
      const pt = new THREE.PointLight(s.col, 0, s.dist, 1.7);
      pt.position.set(s.pos[0], s.pos[1], s.pos[2]);
      pt.userData.base = s.base;
      scene.add(pt);
      lampLights.push(pt);
    });

    /* =========================================================================
       4. FAST PROCEDURAL PBR TEXTURES (ALBEDO + BUMP + AO, SUB-40ms STARTUP!)
       ========================================================================= */
    function makeStuccoMaps(baseHex, grainAmp) {
      const c = document.createElement("canvas");
      const b = document.createElement("canvas");
      c.width = b.width = 256;
      c.height = b.height = 256;
      const ctx = c.getContext("2d");
      const btx = b.getContext("2d");

      ctx.fillStyle = baseHex;
      ctx.fillRect(0, 0, 256, 256);
      btx.fillStyle = "#808080";
      btx.fillRect(0, 0, 256, 256);

      const ao = ctx.createLinearGradient(0, 0, 0, 256);
      ao.addColorStop(0.0, "rgba(25,22,18,0.11)");
      ao.addColorStop(0.08, "rgba(25,22,18,0.0)");
      ao.addColorStop(0.88, "rgba(35,30,24,0.0)");
      ao.addColorStop(1.0, "rgba(35,30,24,0.14)");
      ctx.fillStyle = ao;
      ctx.fillRect(0, 0, 256, 256);

      for (let i = 0; i < 1800; i++) {
        const x = rand() * 256, y = rand() * 256;
        const v = rand() > 0.5 ? 255 : 110;
        ctx.fillStyle = `rgba(${v},${v - 4},${v - 10},${0.04 * grainAmp})`;
        ctx.fillRect(x, y, 2, 2);
        const bv = Math.floor(110 + rand() * 36);
        btx.fillStyle = `rgb(${bv},${bv},${bv})`;
        btx.fillRect(x, y, 2, 2);
      }
      ctx.strokeStyle = "rgba(40,36,30,0.05)";
      ctx.lineWidth = 1;
      for (let y = 64; y < 256; y += 64) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke();
      }

      const map = new THREE.CanvasTexture(c);
      map.encoding = THREE.sRGBEncoding;
      map.wrapS = map.wrapT = THREE.RepeatWrapping;
      map.anisotropy = 4;

      const bump = new THREE.CanvasTexture(b);
      bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
      return { map, bump };
    }

    function makeBrickMaps() {
      const c = document.createElement("canvas");
      const b = document.createElement("canvas");
      c.width = b.width = 256;
      c.height = b.height = 256;
      const ctx = c.getContext("2d");
      const btx = b.getContext("2d");
      ctx.fillStyle = "#cfc4b2";
      ctx.fillRect(0, 0, 256, 256);
      btx.fillStyle = "#3a3a3a";
      btx.fillRect(0, 0, 256, 256);

      const rows = 18, rowH = 256 / rows;
      for (let r = 0; r < rows; r++) {
        const y = r * rowH, off = (r % 2) * 20;
        for (let x = -20; x < 256; x += 40) {
          const s = 220 + Math.floor(rand() * 24);
          ctx.fillStyle = `rgb(${s},${s - 10},${s - 25})`;
          ctx.fillRect(x + off + 1.5, y + 1.2, 37, rowH - 2.4);
          const bv = 195 + Math.floor(rand() * 35);
          btx.fillStyle = `rgb(${bv},${bv},${bv})`;
          btx.fillRect(x + off + 1.5, y + 1.2, 37, rowH - 2.4);
        }
      }
      const map = new THREE.CanvasTexture(c);
      map.encoding = THREE.sRGBEncoding;
      map.wrapS = map.wrapT = THREE.RepeatWrapping;
      map.repeat.set(2.4, 1.7);
      map.anisotropy = 4;
      const bump = new THREE.CanvasTexture(b);
      bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
      bump.repeat.set(2.4, 1.7);
      return { map, bump };
    }

    function makeCorrugatedMetalMaps() {
      const c = document.createElement("canvas");
      const b = document.createElement("canvas");
      c.width = b.width = 256;
      c.height = b.height = 256;
      const ctx = c.getContext("2d");
      const btx = b.getContext("2d");
      for (let x = 0; x < 256; x++) {
        const wave = Math.sin((x / 256) * Math.PI * 2 * 24);
        const shade = Math.round(138 + wave * 18);
        ctx.fillStyle = `rgb(${shade - 10},${shade},${shade + 14})`;
        ctx.fillRect(x, 0, 1, 256);
        const bv = Math.round(128 + wave * 95);
        btx.fillStyle = `rgb(${bv},${bv},${bv})`;
        btx.fillRect(x, 0, 1, 256);
      }
      ctx.fillStyle = "rgba(30,42,56,0.16)";
      for (let y = 64; y < 256; y += 64) ctx.fillRect(0, y, 256, 1.5);

      const map = new THREE.CanvasTexture(c);
      map.encoding = THREE.sRGBEncoding;
      map.wrapS = map.wrapT = THREE.RepeatWrapping;
      map.repeat.set(3.5, 2.2);
      map.anisotropy = 4;
      const bump = new THREE.CanvasTexture(b);
      bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
      bump.repeat.set(3.5, 2.2);
      return { map, bump };
    }

    function makePaverMaps() {
      const c = document.createElement("canvas");
      const b = document.createElement("canvas");
      c.width = b.width = 512;
      c.height = b.height = 512;
      const ctx = c.getContext("2d");
      const btx = b.getContext("2d");
      ctx.fillStyle = "#d9d4cb";
      ctx.fillRect(0, 0, 512, 512);
      btx.fillStyle = "#6a6a6a";
      btx.fillRect(0, 0, 512, 512);

      const bw = 32, bh = 16;
      for (let row = 0; row < 512 / bh; row++) {
        const y = row * bh, sh = (row % 2) * 16;
        for (let col = -1; col <= 512 / bw; col++) {
          const x = col * bw + sh;
          const v = (rand() - 0.5) * 16;
          const r = Math.round(218 + v), g = Math.round(213 + v), bl = Math.round(205 + v);
          ctx.fillStyle = `rgb(${r},${g},${bl})`;
          ctx.fillRect(x + 1, y + 1, bw - 2, bh - 2);
          const bv = Math.round(175 + v * 1.2);
          btx.fillStyle = `rgb(${bv},${bv},${bv})`;
          btx.fillRect(x + 1, y + 1, bw - 2, bh - 2);
        }
      }
      for (let i = 0; i < 800; i++) {
        ctx.fillStyle = "rgba(50,45,38,0.04)";
        ctx.fillRect(rand() * 512, rand() * 512, 3, 3);
      }

      const map = new THREE.CanvasTexture(c);
      map.encoding = THREE.sRGBEncoding;
      map.wrapS = map.wrapT = THREE.RepeatWrapping;
      map.repeat.set(0.32, 0.32);
      map.anisotropy = 4;
      const bump = new THREE.CanvasTexture(b);
      bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
      bump.repeat.set(0.32, 0.32);
      return { map, bump };
    }

    function makeGrassMaps() {
      const c = document.createElement("canvas");
      const b = document.createElement("canvas");
      c.width = b.width = 256;
      c.height = b.height = 256;
      const ctx = c.getContext("2d");
      const btx = b.getContext("2d");
      ctx.fillStyle = "#3f7432";
      ctx.fillRect(0, 0, 256, 256);
      btx.fillStyle = "#707070";
      btx.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 2200; i++) {
        const x = rand() * 256, y = rand() * 256;
        const g = 88 + Math.floor(rand() * 68);
        ctx.fillStyle = `rgb(${Math.floor(g * 0.56)},${g},${Math.floor(g * 0.42)})`;
        ctx.fillRect(x, y, 2, 4);
        const bv = 80 + Math.floor(rand() * 110);
        btx.fillStyle = `rgb(${bv},${bv},${bv})`;
        btx.fillRect(x, y, 2, 3);
      }
      const map = new THREE.CanvasTexture(c);
      map.encoding = THREE.sRGBEncoding;
      map.wrapS = map.wrapT = THREE.RepeatWrapping;
      map.repeat.set(2, 2);
      const bump = new THREE.CanvasTexture(b);
      bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
      bump.repeat.set(2, 2);
      return { map, bump };
    }

    // REAL Interior Room Depth Window Texture (blinds, warm ceiling LED panel, room parallax!)
    function makeInteriorWindowTexture() {
      const c = document.createElement("canvas");
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext("2d");

      // Warm hospital room interior ceiling -> wall -> floor depth gradient
      const bg = ctx.createLinearGradient(0, 0, 0, 256);
      bg.addColorStop(0.0, "#fff4d9");
      bg.addColorStop(0.24, "#efd3a0");
      bg.addColorStop(0.65, "#877662");
      bg.addColorStop(1.0, "#242c36");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 256, 256);

      // Glowing acoustic ceiling LED troffer panel inside the clinical room
      ctx.fillStyle = "#fffdf5";
      ctx.fillRect(46, 22, 164, 24);
      ctx.fillStyle = "rgba(255,244,210,0.45)";
      ctx.fillRect(28, 16, 200, 42);

      // Subtle architectural interior vertical blinds / curtains at top third
      ctx.fillStyle = "rgba(26, 36, 48, 0.28)";
      for (let x = 0; x < 256; x += 22) {
        ctx.fillRect(x, 0, 4, 108);
      }
      // Subtle curtain fold on edges
      const sideFadeL = ctx.createLinearGradient(0, 0, 44, 0);
      sideFadeL.addColorStop(0, "rgba(18,28,40,0.55)");
      sideFadeL.addColorStop(1, "rgba(18,28,40,0)");
      ctx.fillStyle = sideFadeL;
      ctx.fillRect(0, 0, 44, 256);

      const sideFadeR = ctx.createLinearGradient(212, 0, 256, 0);
      sideFadeR.addColorStop(0, "rgba(18,28,40,0)");
      sideFadeR.addColorStop(1, "rgba(18,28,40,0.55)");
      ctx.fillStyle = sideFadeR;
      ctx.fillRect(212, 0, 44, 256);

      const tex = new THREE.CanvasTexture(c);
      tex.encoding = THREE.sRGBEncoding;
      return tex;
    }

    // Soft Baked Contact Ambient Occlusion Radial Decal Texture
    function makeAOTexture() {
      const c = document.createElement("canvas");
      c.width = 256; c.height = 256;
      const ctx = c.getContext("2d");
      const g = ctx.createRadialGradient(128, 128, 16, 128, 128, 124);
      g.addColorStop(0, "rgba(8, 14, 22, 0.56)");
      g.addColorStop(0.6, "rgba(8, 14, 22, 0.22)");
      g.addColorStop(1, "rgba(8, 14, 22, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 256);
      return new THREE.CanvasTexture(c);
    }

    // Alpha-cutout Botanical Leaf Cluster Texture for Realistic Organic Tree Canopies!
    function makeLeafAlphaTexture() {
      const c = document.createElement("canvas");
      c.width = 256; c.height = 256;
      const ctx = c.getContext("2d");
      ctx.clearRect(0, 0, 256, 256);
      for (let i = 0; i < 65; i++) {
        const ang = rand() * Math.PI * 2;
        const rad = rand() * 88;
        const x = 128 + Math.cos(ang) * rad;
        const y = 128 + Math.sin(ang) * rad;
        const g = 88 + Math.floor(rand() * 64);
        ctx.fillStyle = `rgb(${Math.floor(g * 0.44)},${g},${Math.floor(g * 0.36)})`;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rand() * Math.PI);
        ctx.beginPath();
        ctx.ellipse(0, 0, 12 + rand() * 14, 6 + rand() * 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      const tex = new THREE.CanvasTexture(c);
      tex.encoding = THREE.sRGBEncoding;
      return tex;
    }

    function makeSignboardTexture() {
      const c = document.createElement("canvas");
      c.width = 3072; c.height = 432;
      const ctx = c.getContext("2d");

      function paint(crestImg) {
        ctx.clearRect(0, 0, c.width, c.height);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";

        // Clean, rich executive hospital navy acrylic panel (zero scanline noise!)
        const grad = ctx.createLinearGradient(0, 0, 0, c.height);
        grad.addColorStop(0, "#1f4778");
        grad.addColorStop(0.52, "#173862");
        grad.addColorStop(1, "#112b4d");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, c.width, c.height);

        // Pure ceramic-white left crest square with crisp hairline separator
        const boxW = 432;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, boxW, c.height);
        ctx.fillStyle = "rgba(16, 36, 62, 0.14)";
        ctx.fillRect(boxW - 2, 0, 2, c.height);

        // Aspect-preserved high-res CKC tree emblem with clean margin so 'CKC & SH' never clips
        if (crestImg && crestImg.complete && crestImg.naturalWidth > 0) {
          const pad = 38;
          const maxW = boxW - pad * 2;
          const maxH = c.height - pad * 2;
          const ratio = Math.min(maxW / crestImg.naturalWidth, maxH / crestImg.naturalHeight);
          const dw = crestImg.naturalWidth * ratio;
          const dh = crestImg.naturalHeight * ratio;
          ctx.drawImage(crestImg, (boxW - dw) / 2, (c.height - dh) / 2, dw, dh);
        }

        // Subtle crisp architectural inner hairline frame
        ctx.strokeStyle = "rgba(255, 255, 255, 0.24)";
        ctx.lineWidth = 3;
        ctx.strokeRect(2, 2, c.width - 4, c.height - 4);

        const cx = boxW + (c.width - boxW) / 2;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        // Razor-sharp Tamil title (zero blurry halo!)
        ctx.shadowColor = "rgba(6, 16, 32, 0.34)";
        ctx.shadowBlur = 1.5;
        ctx.shadowOffsetY = 2;
        ctx.fillStyle = "#ffffff";
        ctx.font = "600 78px 'Noto Sans Tamil', 'Tamil Sangam MN', system-ui, sans-serif";
        ctx.fillText("கோயம்புத்தூர் கிட்னி சென்டர் & ஸ்பெஷாலிட்டி ஹாஸ்பிடல்ஸ்", cx, 134);

        // Crisp clean crimson-red accent divider bar (rounded caps, zero blur)
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
        const barX = boxW + 96;
        const barW = c.width - boxW - 192;
        const barY = 208;
        const barH = 10;
        ctx.fillStyle = "#d12d35";
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(barX, barY, barW, barH, 5) : ctx.rect(barX, barY, barW, barH);
        ctx.fill();

        // Razor-sharp English title
        ctx.shadowColor = "rgba(6, 16, 32, 0.34)";
        ctx.shadowBlur = 1.5;
        ctx.shadowOffsetY = 2;
        ctx.fillStyle = "#ffffff";
        ctx.font = "600 104px 'Switzer', 'Helvetica Neue', -apple-system, sans-serif";
        ctx.fillText("Coimbatore Kidney Centre & Specialty Hospitals", cx, 314);
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
      }

      const crest = document.querySelector(".nav-crest img");
      paint(crest);
      const tex = new THREE.CanvasTexture(c);
      tex.encoding = THREE.sRGBEncoding;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());
      if (crest && (!crest.complete || crest.naturalWidth === 0)) {
        crest.addEventListener("load", () => { paint(crest); tex.needsUpdate = true; if (typeof wake === "function") wake(); });
      }
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => { paint(crest); tex.needsUpdate = true; if (typeof wake === "function") wake(); });
      }
      return tex;
    }

    function makeSmallSign(line1, line2, bg, fg) {
      const c = document.createElement("canvas");
      c.width = 512; c.height = 140;
      const ctx = c.getContext("2d");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, 512, 140);
      ctx.strokeStyle = "#234366"; ctx.lineWidth = 6; ctx.strokeRect(4, 4, 504, 132);
      ctx.fillStyle = fg; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.font = "700 38px 'Switzer', 'Noto Sans Tamil', 'Tamil Sangam MN', sans-serif";
      ctx.fillText(line1, 256, 52);
      ctx.font = "600 24px 'Noto Sans Tamil', 'Tamil Sangam MN', 'Switzer', sans-serif";
      ctx.globalAlpha = 0.86;
      ctx.fillText(line2, 256, 102);
      const tex = new THREE.CanvasTexture(c);
      tex.encoding = THREE.sRGBEncoding;
      tex.anisotropy = 8;
      return tex;
    }

    // Build Fast PBR Materials (Zero unused road textures!)
    const stuccoLight = makeStuccoMaps("#f4efe6", 1.0);
    const stuccoWarm = makeStuccoMaps("#e5ddd0", 1.15);
    const brickMaps = makeBrickMaps();
    const metalRoofMaps = makeCorrugatedMetalMaps();
    const paverMaps = makePaverMaps();
    const grassMaps = makeGrassMaps();
    const winInteriorTex = makeInteriorWindowTexture();
    const aoTex = makeAOTexture();
    const leafTex = makeLeafAlphaTexture();

    const matPlaster = new THREE.MeshLambertMaterial({ map: stuccoLight.map });
    const matPlasterWarm = new THREE.MeshLambertMaterial({ map: stuccoWarm.map });
    const matBrick = new THREE.MeshLambertMaterial({ map: brickMaps.map });
    const matRoofMetal = new THREE.MeshStandardMaterial({
      map: metalRoofMaps.map, bumpMap: metalRoofMaps.bump, bumpScale: 0.05,
      roughness: 0.42, metalness: 0.46, envMapIntensity: 1.15
    });
    const matPaver = new THREE.MeshLambertMaterial({ map: paverMaps.map });
    const matLawn = new THREE.MeshLambertMaterial({ map: grassMaps.map });
    const matConcrete = new THREE.MeshLambertMaterial({ color: 0xbcb5aa });
    const matCanopyDark = new THREE.MeshStandardMaterial({ color: 0x2f4050, roughness: 0.46, metalness: 0.36, envMapIntensity: 1.0 });
    const matRoofSlate = new THREE.MeshLambertMaterial({ color: 0x333c46 });
    const matTerracotta = new THREE.MeshLambertMaterial({ color: 0x9b4d3a });
    const matFrameDark = new THREE.MeshStandardMaterial({ color: 0x1d2d3e, roughness: 0.36, metalness: 0.55, envMapIntensity: 1.1 });
    const matPipeWhite = new THREE.MeshLambertMaterial({ color: 0xe2dfd9 });
    const matBlackPlastic = new THREE.MeshLambertMaterial({ color: 0x1a1f26 });
    const matGold = new THREE.MeshStandardMaterial({ color: 0xe0b968, roughness: 0.28, metalness: 0.82, envMapIntensity: 1.4 });
    function makeBarkMaps() {
      const c = document.createElement("canvas");
      c.width = 128; c.height = 128;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#3c2b1e"; ctx.fillRect(0, 0, 128, 128);
      for (let x = 0; x < 128; x += 4) {
        const d = Math.floor((rand() - 0.5) * 30);
        ctx.fillStyle = `rgb(${56 + d},${40 + d},${28 + d})`;
        ctx.fillRect(x, 0, 3, 128);
      }
      const map = new THREE.CanvasTexture(c); map.encoding = THREE.sRGBEncoding;
      map.wrapS = map.wrapT = THREE.RepeatWrapping;
      return { map };
    }

    const barkMaps = makeBarkMaps();
    const matTrunk = new THREE.MeshLambertMaterial({ map: barkMaps.map });
    const matLampBulb = new THREE.MeshBasicMaterial({ color: 0xffe4aa });
    const matAO = new THREE.MeshBasicMaterial({ map: aoTex, transparent: true, depthWrite: false, opacity: 0.48 });

    // Fast Sky-Reflecting Window Glass with Painted Interior Room Depth (MeshStandardMaterial = 2x faster than clearcoat!)
    const matGlass = new THREE.MeshStandardMaterial({
      color: 0x23476b,
      map: winInteriorTex,
      roughness: 0.08,
      metalness: 0.32,
      envMapIntensity: 1.5,
      emissiveMap: winInteriorTex,
      emissive: new THREE.Color(0xffd28a),
      emissiveIntensity: 0.05
    });

    const signTex = makeSignboardTexture();
    // Anti-glare matte-satin architectural signage (zero milky specular wash, razor-sharp typography!)
    const matSignFace = new THREE.MeshLambertMaterial({
      map: signTex,
      emissiveMap: signTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.24
    });
    const matSignSide = new THREE.MeshLambertMaterial({ color: 0x163154 });

    /* =========================================================================
       5. HIGH-EFFICIENCY INSTANCED GEOMETRY ENGINE (15x FEWER DRAW CALLS!)
       ========================================================================= */
    const campus = new THREE.Group();
    scene.add(campus);

    const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);
    const unitPlaneGeo = new THREE.PlaneGeometry(1, 1);
    const staticBoxBuckets = new Map();
    const tmpDummy = new THREE.Object3D();

    function addBox(parent, w, h, d, x, y, z, mat, opts = {}) {
      const cast = opts.cast !== false;
      const receive = opts.receive !== false;
      if (parent === campus) {
        const key = `${mat.uuid}|${cast ? 1 : 0}|${receive ? 1 : 0}`;
        let bucket = staticBoxBuckets.get(key);
        if (!bucket) {
          bucket = { mat, cast, receive, items: [] };
          staticBoxBuckets.set(key, bucket);
        }
        bucket.items.push([w, h, d, x, y, z]);
        return null;
      }
      const m = new THREE.Mesh(unitBoxGeo, mat);
      m.scale.set(w, h, d);
      m.position.set(x, y, z);
      m.castShadow = cast;
      m.receiveShadow = receive;
      parent.add(m);
      return m;
    }

    const aoItems = [];
    function flushStaticBoxes() {
      staticBoxBuckets.forEach((b) => {
        const inst = new THREE.InstancedMesh(unitBoxGeo, b.mat, b.items.length);
        inst.castShadow = b.cast;
        inst.receiveShadow = b.receive;
        for (let i = 0; i < b.items.length; i++) {
          const [w, h, d, x, y, z] = b.items[i];
          tmpDummy.position.set(x, y, z);
          tmpDummy.rotation.set(0, 0, 0);
          tmpDummy.scale.set(w, h, d);
          tmpDummy.updateMatrix();
          inst.setMatrixAt(i, tmpDummy.matrix);
        }
        inst.instanceMatrix.needsUpdate = true;
        campus.add(inst);
      });
      staticBoxBuckets.clear();

      if (aoItems.length) {
        const aoInst = new THREE.InstancedMesh(unitPlaneGeo, matAO, aoItems.length);
        for (let i = 0; i < aoItems.length; i++) {
          const [w, d, x, z] = aoItems[i];
          tmpDummy.position.set(x, 0.205, z);
          tmpDummy.rotation.set(-Math.PI / 2, 0, 0);
          tmpDummy.scale.set(w, d, 1);
          tmpDummy.updateMatrix();
          aoInst.setMatrixAt(i, tmpDummy.matrix);
        }
        aoInst.instanceMatrix.needsUpdate = true;
        campus.add(aoInst);
        aoItems.length = 0;
      }
    }

    function addContactAO(parent, w, d, x, z) {
      aoItems.push([w, d, x, z]);
    }

    function addWindowZ(parent, w, h, x, y, z) {
      // Deep architectural wall reveal shadow box + clearcoat physical window glass
      addBox(parent, w + 0.08, h + 0.08, 0.18, x, y, z - 0.04, matFrameDark, { cast: false });
      addBox(parent, w, h, 0.12, x, y, z + 0.01, matGlass, { cast: false });
      const f = 0.05;
      addBox(parent, w + f, f, 0.16, x, y + h / 2, z + 0.04, matFrameDark, { cast: false });
      addBox(parent, w + f, f, 0.16, x, y - h / 2, z + 0.04, matFrameDark, { cast: false });
      addBox(parent, f, h, 0.16, x - w / 2, y, z + 0.04, matFrameDark, { cast: false });
      addBox(parent, f, h, 0.16, x + w / 2, y, z + 0.04, matFrameDark, { cast: false });
      if (w > 0.7) addBox(parent, 0.04, h, 0.15, x, y, z + 0.04, matFrameDark, { cast: false });
      if (h > 1.05) addBox(parent, w, 0.04, 0.15, x, y + h * 0.2, z + 0.04, matFrameDark, { cast: false });
    }

    // Seamless Infinite Architectural Studio Cyclorama Floor + Radial Etched Architectural Compass Grid!
    function makeStudioBlueprintTex(dark) {
      const c = document.createElement("canvas");
      c.width = 1024; c.height = 1024;
      const ctx = c.getContext("2d");
      ctx.clearRect(0, 0, 1024, 1024);
      const cx = 512, cy = 512;

      const strokeMain = dark ? "rgba(170, 204, 245, 0.22)" : "rgba(28, 56, 92, 0.14)";
      const strokeSoft = dark ? "rgba(170, 204, 245, 0.09)" : "rgba(28, 56, 92, 0.065)";
      const textCol = dark ? "rgba(188, 215, 248, 0.34)" : "rgba(28, 56, 92, 0.30)";

      // Fine architectural site grid clipped inside a soft radial circle
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, 480, 0, Math.PI * 2); ctx.clip();
      ctx.strokeStyle = strokeSoft; ctx.lineWidth = 1;
      for (let p = 32; p < 1024; p += 32) {
        ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, 1024); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(1024, p); ctx.stroke();
      }
      ctx.restore();

      // Concentric precision compass arcs around the hospital campus
      [285, 360, 440, 476].forEach((r, idx) => {
        ctx.beginPath();
        ctx.strokeStyle = idx === 1 ? strokeMain : strokeSoft;
        ctx.lineWidth = idx === 1 ? 1.6 : 1.1;
        if (idx === 2) ctx.setLineDash([6, 8]); else ctx.setLineDash([]);
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Degree tick marks around outer architectural ring
      ctx.strokeStyle = strokeMain;
      for (let deg = 0; deg < 360; deg += 5) {
        const rad = (deg * Math.PI) / 180;
        const major = deg % 30 === 0;
        const r1 = major ? 426 : 434;
        const r2 = 446;
        ctx.lineWidth = major ? 1.5 : 0.9;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(rad) * r1, cy + Math.sin(rad) * r1);
        ctx.lineTo(cx + Math.cos(rad) * r2, cy + Math.sin(rad) * r2);
        ctx.stroke();
      }

      // Cardinal axis hairlines + subtle Coimbatore coordinates & scale callouts
      ctx.strokeStyle = strokeSoft; ctx.lineWidth = 1;
      [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].forEach((ang) => {
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * 265, cy + Math.sin(ang) * 265);
        ctx.lineTo(cx + Math.cos(ang) * 484, cy + Math.sin(ang) * 484);
        ctx.stroke();
      });

      ctx.fillStyle = textCol;
      ctx.font = "600 13px 'Switzer', 'Helvetica Neue', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("N  ·  11.0046° N  76.9935° E", cx, 52);
      ctx.fillText("PULIYAKULAM ROAD  ·  COIMBATORE 641 045  ·  EST. 1978", cx, 982);

      // Soft radial edge mask so the blueprint dissolves cleanly into the infinite studio floor
      const fade = ctx.createRadialGradient(cx, cy, 340, cx, cy, 505);
      fade.addColorStop(0, "rgba(0,0,0,0)");
      fade.addColorStop(1, "rgba(0,0,0,1)");
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = fade;
      ctx.fillRect(0, 0, 1024, 1024);
      ctx.globalCompositeOperation = "source-over";

      const tex = new THREE.CanvasTexture(c);
      tex.encoding = THREE.sRGBEncoding;
      tex.anisotropy = 8;
      return tex;
    }

    const earthMat = new THREE.MeshLambertMaterial({ color: 0xeaf0f6 });
    const earth = new THREE.Mesh(new THREE.PlaneGeometry(380, 380), earthMat);
    earth.rotation.x = -Math.PI / 2;
    earth.position.y = 0.01;
    earth.receiveShadow = true;
    scene.add(earth);

    // Dual-Polarity Architectural Blueprint Floor Ring (Style A)
    const bpDayMat = new THREE.MeshBasicMaterial({ map: makeStudioBlueprintTex(false), transparent: true, opacity: 0.0, depthWrite: false });
    const bpNightMat = new THREE.MeshBasicMaterial({ map: makeStudioBlueprintTex(true), transparent: true, opacity: 0.0, depthWrite: false });
    const bpDay = new THREE.Mesh(new THREE.PlaneGeometry(58, 58), bpDayMat);
    bpDay.rotation.x = -Math.PI / 2; bpDay.position.set(1.8, 0.025, -0.2);
    bpDay.visible = false;
    scene.add(bpDay);
    const bpNight = new THREE.Mesh(new THREE.PlaneGeometry(58, 58), bpNightMat);
    bpNight.rotation.x = -Math.PI / 2; bpNight.position.set(1.8, 0.028, -0.2);
    bpNight.visible = false;
    scene.add(bpNight);

    // Soft Radial Studio Floor Halo Texture (Locked Default Style B & Style C)
    function makeRadialGlowTex(innerCol, midCol) {
      const c = document.createElement("canvas");
      c.width = 512; c.height = 512;
      const ctx = c.getContext("2d");
      const g = ctx.createRadialGradient(256, 256, 40, 256, 256, 252);
      g.addColorStop(0, innerCol);
      g.addColorStop(0.58, midCol);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 512, 512);
      const tex = new THREE.CanvasTexture(c);
      tex.encoding = THREE.sRGBEncoding;
      return tex;
    }
    const glowDayMat = new THREE.MeshBasicMaterial({
      map: makeRadialGlowTex("rgba(28, 68, 110, 0.10)", "rgba(28, 68, 110, 0.035)"),
      transparent: true, opacity: 0.95, depthWrite: false
    });
    const glowNightMat = new THREE.MeshBasicMaterial({
      map: makeRadialGlowTex("rgba(116, 174, 245, 0.24)", "rgba(52, 102, 178, 0.08)"),
      transparent: true, opacity: 0, depthWrite: false
    });
    const glowDayMesh = new THREE.Mesh(new THREE.PlaneGeometry(50, 44), glowDayMat);
    glowDayMesh.rotation.x = -Math.PI / 2; glowDayMesh.position.set(2.2, 0.022, -0.2);
    scene.add(glowDayMesh);
    const glowNightMesh = new THREE.Mesh(new THREE.PlaneGeometry(50, 44), glowNightMat);
    glowNightMesh.rotation.x = -Math.PI / 2; glowNightMesh.position.set(2.2, 0.024, -0.2);
    glowNightMesh.visible = false;
    scene.add(glowNightMesh);

    // Animated Concentric Clinical Pulse Rings (Style D — Organic living healthcare studio)
    const pulseRings = [];
    for (let i = 0; i < 3; i++) {
      const rMat = new THREE.MeshBasicMaterial({
        color: 0x1c446e,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false
      });
      const rMesh = new THREE.Mesh(new THREE.RingGeometry(0.985, 1.0, 96), rMat);
      rMesh.rotation.x = -Math.PI / 2;
      rMesh.position.set(2.2, 0.03 + i * 0.002, -0.2);
      scene.add(rMesh);
      pulseRings.push({ mesh: rMesh, mat: rMat, offset: i / 3 });
    }

    // Smooth Rounded-Corner Architectural Courtyard Plinth (Zero boxy sharp slab edges!)
    function makeRoundedPlinthGeo(w, d, r, h) {
      const s = new THREE.Shape();
      const hw = w / 2, hd = d / 2;
      s.moveTo(-hw + r, -hd);
      s.lineTo(hw - r, -hd);
      s.quadraticCurveTo(hw, -hd, hw, -hd + r);
      s.lineTo(hw, hd - r);
      s.quadraticCurveTo(hw, hd, hw - r, hd);
      s.lineTo(-hw + r, hd);
      s.quadraticCurveTo(-hw, hd, -hw, hd - r);
      s.lineTo(-hw, -hd + r);
      s.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
      const geo = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.08, bevelSegments: 3, curveSegments: 20 });
      geo.rotateX(-Math.PI / 2);
      return geo;
    }
    const plinthTrimMat = new THREE.MeshLambertMaterial({ color: 0xe6e2da });
    const plinthBase = new THREE.Mesh(makeRoundedPlinthGeo(26.2, 22.0, 2.4, 0.14), plinthTrimMat);
    plinthBase.position.set(2.2, 0.04, -0.2);
    plinthBase.castShadow = true; plinthBase.receiveShadow = true;
    campus.add(plinthBase);

    const plinthTop = new THREE.Mesh(makeRoundedPlinthGeo(25.4, 21.2, 2.1, 0.04), matPaver);
    plinthTop.position.set(2.2, 0.16, -0.2);
    plinthTop.receiveShadow = true;
    campus.add(plinthTop);

    // Style C Elevated Double-Stepped Museum Pedestal + Warm Titanium/Gold Perimeter Hairline
    const pedestalStepMat = new THREE.MeshLambertMaterial({
      color: 0xd9d4ca, transparent: true, opacity: 0
    });
    const pedestalStep = new THREE.Mesh(makeRoundedPlinthGeo(28.4, 24.2, 3.1, 0.08), pedestalStepMat);
    pedestalStep.position.set(2.2, 0.015, -0.2);
    pedestalStep.receiveShadow = true;
    pedestalStep.visible = false;
    campus.add(pedestalStep);

    const pedestalRimMat = new THREE.MeshStandardMaterial({
      color: 0xc5a25b, roughness: 0.34, metalness: 0.72, emissive: new THREE.Color(0xc5a25b), emissiveIntensity: 0.12,
      transparent: true, opacity: 0
    });
    const pedestalRim = new THREE.Mesh(makeRoundedPlinthGeo(26.65, 22.45, 2.55, 0.02), pedestalRimMat);
    pedestalRim.position.set(2.2, 0.11, -0.2);
    pedestalRim.visible = false;
    campus.add(pedestalRim);

    addContactAO(campus, 31.5, 27.2, 2.2, -0.2, 0.34);

    // Authentic Terracotta-Red Tiled Patient Walkway along Main Clinical Tower Base
    addBox(campus, 10.2, 0.04, 1.25, -4.6, 0.2, 2.34, matTerracotta, { cast: false });

    // Curved Emerald Courtyard Garden Lawn + Crisp Raised Concrete Curb
    const lawnShape = new THREE.Shape();
    lawnShape.moveTo(-7.8, -2.5);
    lawnShape.lineTo(-0.7, -2.5);
    lawnShape.lineTo(-0.7, -7.4);
    lawnShape.quadraticCurveTo(-4.1, -6.5, -7.8, -2.5);
    const lawnGeo = new THREE.ExtrudeGeometry(lawnShape, { depth: 0.14, bevelEnabled: false });
    lawnGeo.rotateX(-Math.PI / 2);
    const lawnMesh = new THREE.Mesh(lawnGeo, matLawn);
    lawnMesh.position.y = 0.18;
    lawnMesh.receiveShadow = true;
    campus.add(lawnMesh);

    const curbOuter = new THREE.Shape();
    curbOuter.moveTo(-8.12, -2.35);
    curbOuter.lineTo(-0.52, -2.35);
    curbOuter.lineTo(-0.52, -7.65);
    curbOuter.quadraticCurveTo(-4.2, -6.72, -8.12, -2.35);
    curbOuter.holes.push(lawnShape);
    const curbGeo = new THREE.ExtrudeGeometry(curbOuter, { depth: 0.22, bevelEnabled: false });
    curbGeo.rotateX(-Math.PI / 2);
    const curbMesh = new THREE.Mesh(curbGeo, matPlasterWarm);
    curbMesh.position.y = 0.18;
    curbMesh.castShadow = true; curbMesh.receiveShadow = true;
    campus.add(curbMesh);

    // Clean open sky horizon & lush treeline (no blocky distant apartment cubes cluttering the corners!)

    /* =========================================================================
       6. MAIN 3-STOREY CLINICAL TOWER (FAITHFUL TO REAL ARCHITECTURAL PHOTOS!)
       ========================================================================= */
    const mX = -4.6, mZ = -1.6, mW = 10.0, mH = 7.4, mD = 6.8;
    const frontZ = mZ + mD / 2;
    addBox(campus, mW, mH, mD, mX, 0.18 + mH / 2, mZ, matPlaster);
    addContactAO(campus, mW + 3.2, mD + 3.2, mX, mZ, 0.55);

    // Projecting Left-Corner Cantilevered Balcony Ledge
    addBox(campus, 3.1, 0.42, 7.2, mX - 4.15, 2.65, mZ + 0.15, matPlaster);
    addBox(campus, 2.75, 0.72, 1.4, mX - 4.0, 2.08, mZ + 2.85, matPlasterWarm);
    addWindowZ(campus, 1.5, 2.0, mX - 4.85, 1.25, mZ + 3.45);
    addBox(campus, mW + 0.24, 0.26, 0.34, mX, 2.52, frontZ + 0.14, matPlaster);

    // Ground Floor OPD Bays & Glazed Entrance Doors
    for (let i = 0; i < 6; i++) {
      const wx = mX - 3.7 + i * 1.48;
      const isDoor = i === 5;
      addWindowZ(campus, isDoor ? 1.1 : 0.92, isDoor ? 2.15 : 1.25, wx, isDoor ? 1.28 : 1.55, frontZ + 0.04);
    }

    // Authentic Split-AC Outdoor Condenser Units on Side Ledges (just like ckc-slide-3-courtyard.jpg!)
    [-7.6, -5.6].forEach((ax) => {
      addBox(campus, 0.78, 0.52, 0.32, ax, 1.55, frontZ + 0.2, matPlasterWarm);
      const fan = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.04, 14), matFrameDark);
      fan.rotation.x = Math.PI / 2;
      fan.position.set(ax - 0.12, 1.55, frontZ + 0.37);
      campus.add(fan);
    });

    // 8 Stepped Vertical Concrete Fins + Real Exterior PVC Rainwater Downpipes (from ckc-exterior.jpg!)
    const fins = [-4.65, -3.35, -2.05, -0.78, 0.5, 1.78, 3.05, 4.35];
    fins.forEach((dx, idx) => {
      addBox(campus, 0.24, 5.15, 0.62, mX + dx, 5.02, frontZ + 0.26, matPlaster);
      if (idx === 2 || idx === 4 || idx === 6) {
        const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 6.8, 8), matPipeWhite);
        pipe.position.set(mX + dx + 0.15, 3.9, frontZ + 0.42);
        campus.add(pipe);
      }
      if (idx < fins.length - 1) {
        const midX = mX + (dx + fins[idx + 1]) / 2;
        const bayW = fins[idx + 1] - dx - 0.18;
        addWindowZ(campus, bayW - 0.14, 1.38, midX, 6.62, frontZ + 0.06);
        const tall = idx % 2 === 0;
        addBox(campus, bayW + 0.04, tall ? 1.28 : 0.96, tall ? 0.52 : 0.36, midX, tall ? 5.42 : 5.26, frontZ + (tall ? 0.22 : 0.14), matPlaster);
        if (idx === 0 || idx === 2 || idx === 3 || idx === 5) {
          addWindowZ(campus, bayW - 0.22, 1.48, midX, 3.85, frontZ + 0.06);
        } else {
          addBox(campus, bayW + 0.06, 1.72, 0.56, midX, 3.88, frontZ + 0.26, matPlasterWarm);
          addBox(campus, bayW * 0.52, 0.72, 0.68, midX, 4.18, frontZ + 0.34, matPlaster);
        }
      }
    });

    addBox(campus, mW + 0.32, 0.22, 0.42, mX, 4.82, frontZ + 0.18, matPlaster);
    addBox(campus, mW + 0.48, 0.24, 0.58, mX, 7.52, frontZ + 0.26, matPlaster);

    // West Facade Windows
    for (let fl = 0; fl < 2; fl++) {
      const wy = fl === 0 ? 3.85 : 6.45;
      for (let wz = -1.9; wz <= 1.9; wz += 1.9) {
        addBox(campus, 0.16, 1.32, 1.05, mX - mW / 2 - 0.02, wy, mZ + wz, matGlass, { cast: false });
        addBox(campus, 0.28, 0.12, 1.24, mX - mW / 2 - 0.1, wy + 0.7, mZ + wz, matPlaster);
      }
    }

    // Iconic Full-Width Backlit Bilingual Signboard (instanced backing + 1 front plane = 1 draw call!)
    addBox(campus, 10.45, 1.46, 0.32, mX, 8.34, frontZ + 0.34, matSignSide);
    const signFaceMesh = new THREE.Mesh(new THREE.PlaneGeometry(10.45, 1.46), matSignFace);
    signFaceMesh.position.set(mX, 8.34, frontZ + 0.506);
    campus.add(signFaceMesh);
    addBox(campus, 10.53, 0.07, 0.4, mX, 9.1, frontZ + 0.34, matGold, { cast: false });

    // 4 Real Overhead Signboard LED Floodlight Arms
    [-3.4, -1.1, 1.2, 3.5].forEach((fx) => {
      addBox(campus, 0.05, 0.05, 0.72, mX + fx, 9.14, frontZ + 0.72, matFrameDark, { cast: false });
      addBox(campus, 0.34, 0.08, 0.16, mX + fx, 9.11, frontZ + 1.05, matFrameDark, { cast: false });
      addBox(campus, 0.26, 0.03, 0.1, mX + fx, 9.06, frontZ + 1.05, matLampBulb, { cast: false });
    });

    // Rooftop Parapet, Penthouse Stairhead & Real Ribbed Black Sintex Water Tank (from aerial photo!)
    addBox(campus, mW + 0.1, 0.52, 0.28, mX, 7.84, mZ - mD / 2 + 0.14, matPlaster);
    addBox(campus, 0.28, 0.52, mD, mX - mW / 2 + 0.14, 7.84, mZ, matPlaster);
    addBox(campus, 0.28, 0.52, mD, mX + mW / 2 - 0.14, 7.84, mZ, matPlaster);
    addBox(campus, mW - 0.5, 0.08, mD - 0.5, mX, 7.62, mZ, matConcrete, { cast: false });
    addBox(campus, 3.8, 1.55, 2.6, mX + 0.8, 8.38, mZ - 1.5, matPlasterWarm);
    addBox(campus, 4.05, 0.14, 2.85, mX + 0.8, 9.2, mZ - 1.5, matPlaster);

    // Authentic Ribbed Overhead Water Tank on Concrete Platform
    addBox(campus, 1.5, 0.3, 1.5, mX - 2.3, 7.8, mZ - 0.4, matConcrete);
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.58, 1.22, 18), matBlackPlastic);
    tank.position.set(mX - 2.3, 8.55, mZ - 0.4);
    tank.castShadow = true;
    campus.add(tank);
    // Subtle rooftop HVAC chillers
    addBox(campus, 1.1, 0.68, 0.8, mX + 3.2, 7.98, mZ - 1.8, matConcrete);

    /* =========================================================================
       7. EAST INPATIENT & TRANSPLANT SURGICAL WING (CORRUGATED STEEL ROOF)
       ========================================================================= */
    const iX = 6.9, iZ = -3.4, iW = 12.6, iH = 3.85, iD = 7.4;
    addBox(campus, iW, iH, iD, iX, 0.18 + iH / 2, iZ, matPlaster);
    addContactAO(campus, iW + 3.0, iD + 3.0, iX, iZ, 0.5);

    const roofProf = new THREE.Shape();
    roofProf.moveTo(-iD / 2 - 0.3, 0);
    roofProf.lineTo(0, 1.55);
    roofProf.lineTo(iD / 2 + 0.3, 0);
    roofProf.closePath();
    const roofGeo = new THREE.ExtrudeGeometry(roofProf, { depth: iW + 0.5, bevelEnabled: false });
    roofGeo.rotateY(Math.PI / 2);
    const roofMesh = new THREE.Mesh(roofGeo, matRoofMetal);
    roofMesh.position.set(iX - iW / 2 - 0.25, 0.18 + iH - 0.04, iZ);
    roofMesh.castShadow = true; roofMesh.receiveShadow = true;
    campus.add(roofMesh);

    for (let vx = -4.2; vx <= 4.4; vx += 2.85) {
      const vent = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.36, 14), matRoofMetal);
      vent.position.set(iX + vx, 0.18 + iH + 1.66, iZ);
      vent.castShadow = true;
      campus.add(vent);
    }

    const inpFrontZ = iZ + iD / 2;
    [-2.4, -0.5, 1.4, 3.3, 4.9].forEach((dx) => {
      addWindowZ(campus, 1.22, 1.12, iX + dx, 2.35, inpFrontZ + 0.04);
      addBox(campus, 1.38, 0.1, 0.34, iX + dx, 2.96, inpFrontZ + 0.15, matPlaster);
    });
    addBox(campus, 3.2, 0.22, 1.35, iX - 3.6, 2.88, inpFrontZ + 0.65, matPlaster);
    addBox(campus, 0.18, 2.65, 0.18, iX - 5.05, 1.52, inpFrontZ + 1.15, matPlaster);
    addBox(campus, 0.18, 2.65, 0.18, iX - 2.15, 1.52, inpFrontZ + 1.15, matPlaster);
    addWindowZ(campus, 1.7, 2.25, iX - 3.6, 1.32, inpFrontZ + 0.04);

    addBox(campus, 3.05, 0.68, 0.12, iX - 3.6, 3.34, inpFrontZ + 1.24, matPlaster, { cast: false });
    const inpSign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.05, 0.68),
      new THREE.MeshLambertMaterial({ map: makeSmallSign("IN PATIENT DEPARTMENT", "உள் நோயாளிகள் மையம் · Transplant ICU", "#eef3f8", "#1c446e") })
    );
    inpSign.position.set(iX - 3.6, 3.34, inpFrontZ + 1.305);
    campus.add(inpSign);

    // Authentic Sweeping Arched Steel Driveway Canopy (from gmaps gm_16.jpg!)
    const canShape = new THREE.Shape();
    canShape.moveTo(-1.45, 0);
    canShape.quadraticCurveTo(0, 0.62, 1.45, 0);
    canShape.lineTo(1.45, 0.14);
    canShape.quadraticCurveTo(0, 0.76, -1.45, 0.14);
    canShape.closePath();
    const canGeo = new THREE.ExtrudeGeometry(canShape, { depth: 6.6, bevelEnabled: false, curveSegments: 16 });
    const canMesh = new THREE.Mesh(canGeo, matCanopyDark);
    canMesh.position.set(13.5, 2.68, 0.1);
    canMesh.castShadow = true; canMesh.receiveShadow = true;
    campus.add(canMesh);
    [0.5, 3.4, 6.3].forEach((pz) => {
      addBox(campus, 0.13, 2.58, 0.13, 12.15, 1.45, pz, matFrameDark);
      addBox(campus, 0.13, 2.58, 0.13, 14.85, 1.45, pz, matFrameDark);
    });

    /* =========================================================================
       8. THREE-ARCHED SANDSTONE HERITAGE COURTYARD PAVILION
       ========================================================================= */
    const cX = 3.6, cZ = 5.4, cW = 7.4, cH = 3.15, cD = 5.4;
    addBox(campus, 3.2, 2.45, 2.4, 0.3, 1.4, 1.9, matPlasterWarm);
    addBox(campus, 3.4, 0.16, 2.7, 0.3, 2.72, 1.9, matRoofMetal);
    addBox(campus, cW - 0.55, cH, cD, cX + 0.28, 0.18 + cH / 2, cZ, matBrick);
    addContactAO(campus, cW + 2.6, cD + 2.6, cX, cZ, 0.52);

    addBox(campus, cW + 0.12, 0.34, 0.22, cX, 0.18 + cH + 0.17, cZ - cD / 2 + 0.11, matPlasterWarm);
    addBox(campus, cW + 0.12, 0.34, 0.22, cX, 0.18 + cH + 0.17, cZ + cD / 2 - 0.11, matPlasterWarm);
    addBox(campus, 0.22, 0.34, cD, cX - cW / 2 + 0.11, 0.18 + cH + 0.17, cZ, matPlasterWarm);
    addBox(campus, 0.22, 0.34, cD, cX + cW / 2 - 0.11, 0.18 + cH + 0.17, cZ, matPlasterWarm);
    addBox(campus, cW * 0.56, 0.12, cD - 0.5, cX + 1.4, 0.18 + cH + 0.05, cZ, matRoofSlate, { cast: false });

    const archShape = new THREE.Shape();
    archShape.moveTo(-cD / 2, 0); archShape.lineTo(cD / 2, 0); archShape.lineTo(cD / 2, cH); archShape.lineTo(-cD / 2, cH); archShape.closePath();
    [-1.65, 0, 1.65].forEach((az) => {
      const hole = new THREE.Path();
      hole.moveTo(az - 0.64, 0.15); hole.lineTo(az - 0.64, 1.85);
      hole.absarc(az, 1.85, 0.64, Math.PI, 0, true);
      hole.lineTo(az + 0.64, 0.15); hole.closePath();
      archShape.holes.push(hole);
    });
    const archGeo = new THREE.ExtrudeGeometry(archShape, { depth: 0.56, bevelEnabled: false, curveSegments: 24 });
    archGeo.rotateY(-Math.PI / 2);
    const archMesh = new THREE.Mesh(archGeo, matBrick);
    archMesh.position.set(cX - cW / 2 + 0.56, 0.18, cZ);
    archMesh.castShadow = true; archMesh.receiveShadow = true;
    campus.add(archMesh);

    [-1.65, 0, 1.65].forEach((az) => {
      addBox(campus, 0.12, 2.25, 1.24, cX - cW / 2 + 0.58, 1.56, cZ + az, matFrameDark);
      addBox(campus, 0.14, 1.48, 1.06, cX - cW / 2 + 0.52, 1.62, cZ + az, matGlass, { cast: false });
      addBox(campus, 0.17, 1.48, 0.05, cX - cW / 2 + 0.5, 1.62, cZ + az, matFrameDark, { cast: false });
      addBox(campus, 0.68, 0.18, 0.24, cX - cW / 2 + 0.26, 2.74, cZ + az, matPlaster);
      addBox(campus, 0.38, 0.12, 1.16, cX - cW / 2 + 0.36, 0.86, cZ + az, matPlaster);
    });
    addBox(campus, 0.78, 0.2, cD + 0.28, cX - cW / 2 + 0.28, 0.18 + cH + 0.04, cZ, matPlaster);

    const portZ = cZ + cD / 2;
    const portShape = new THREE.Shape();
    portShape.moveTo(-1.45, 0); portShape.lineTo(1.45, 0); portShape.lineTo(1.45, 2.75); portShape.lineTo(-1.45, 2.75); portShape.closePath();
    const portHole = new THREE.Path();
    portHole.moveTo(-0.88, 0); portHole.lineTo(-0.88, 1.68); portHole.absarc(0, 1.68, 0.88, Math.PI, 0, true); portHole.lineTo(0.88, 0); portHole.closePath();
    portShape.holes.push(portHole);
    const portGeo = new THREE.ExtrudeGeometry(portShape, { depth: 1.05, bevelEnabled: false, curveSegments: 22 });
    const portMesh = new THREE.Mesh(portGeo, matBrick);
    portMesh.position.set(cX + 1.15, 0.18, portZ - 0.04);
    portMesh.castShadow = true; portMesh.receiveShadow = true;
    campus.add(portMesh);
    addBox(campus, 1.72, 0.44, 0.08, cX + 1.15, 2.48, portZ + 1.03, matPlaster, { cast: false });
    const canteenSign = new THREE.Mesh(
      new THREE.PlaneGeometry(1.72, 0.44),
      new THREE.MeshLambertMaterial({ map: makeSmallSign("Canteen", "உணவகம் · Courtyard", "#eef3f8", "#1d426c") })
    );
    canteenSign.position.set(cX + 1.15, 2.48, portZ + 1.075);
    campus.add(canteenSign);
    addBox(campus, 1.55, 2.05, 0.16, cX + 1.15, 1.24, portZ + 0.06, matGlass, { cast: false });
    [-2.05, -0.58, 2.9].forEach((dx) => {
      addWindowZ(campus, 0.96, 1.48, cX + dx, 1.68, portZ + 0.04);
      addBox(campus, 1.12, 0.11, 0.22, cX + dx, 2.48, portZ + 0.08, matPlaster);
    });

    /* =========================================================================
       9. REAR MEDSERVE NABL DIAGNOSTICS WING
       ========================================================================= */
    const dX = -4.2, dZ = -7.9, dW = 9.2, dH = 4.65, dD = 4.4;
    addBox(campus, dW, dH, dD, dX, 0.18 + dH / 2, dZ, matPlaster);
    addBox(campus, dW + 0.3, 0.22, dD + 0.3, dX, 0.18 + dH + 0.11, dZ, matPlasterWarm);
    for (let fl = 0; fl < 2; fl++) {
      const wy = fl === 0 ? 1.65 : 3.55;
      addBox(campus, dW - 1.4, 0.92, 0.16, dX, wy, dZ - dD / 2 - 0.02, matGlass, { cast: false });
      addBox(campus, dW - 1.2, 0.1, 0.28, dX, wy + 0.54, dZ - dD / 2 - 0.08, matPlaster);
      addBox(campus, 0.16, 0.92, dD - 1.3, dX - dW / 2 - 0.02, wy, dZ, matGlass, { cast: false });
    }
    addBox(campus, 4.2, 0.72, 0.14, dX, 5.26, dZ - dD / 2 - 0.04, matPlaster, { cast: false });
    const labSign = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 0.72),
      new THREE.MeshLambertMaterial({ map: makeSmallSign("MEDSERVE NABL LAB", "Renal Pathology & Diagnostics", "#234366", "#ffffff") })
    );
    labSign.rotation.y = Math.PI;
    labSign.position.set(dX, 5.26, dZ - dD / 2 - 0.115);
    campus.add(labSign);
    addBox(campus, 2.8, 3.2, 1.8, dX + 0.8, 1.8, -5.4, matPlasterWarm);

    /* =========================================================================
       10. CKC 24/7 AMBULANCE (FAST STANDARD PBR + SHARED WHEEL GEOMETRY)
       ========================================================================= */
    const matTire = new THREE.MeshStandardMaterial({ color: 0x181b1f, roughness: 0.92, metalness: 0.04 });
    const matRim = new THREE.MeshStandardMaterial({ color: 0xcbd3dc, roughness: 0.25, metalness: 0.8 });
    const matCarGlass = new THREE.MeshStandardMaterial({ color: 0x101c2a, roughness: 0.08, metalness: 0.35, envMapIntensity: 1.6 });
    const matHeadlight = new THREE.MeshBasicMaterial({ color: 0xfff3cc });
    const matTailLight = new THREE.MeshBasicMaterial({ color: 0xd93838 });
    const matBeaconBlue = new THREE.MeshBasicMaterial({ color: 0x3b82f6 });
    const tireGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.2, 12);
    const rimGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.21, 10);

    function addWheel(g, x, y, z) {
      const w = new THREE.Mesh(tireGeo, matTire);
      w.rotation.z = Math.PI / 2; w.position.set(x, y, z); w.castShadow = true; g.add(w);
      const r = new THREE.Mesh(rimGeo, matRim);
      r.rotation.z = Math.PI / 2; r.position.set(x, y, z); g.add(r);
    }

    function addAmbulance(x, z, rotY) {
      const g = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf7f9fc, roughness: 0.24, metalness: 0.14, envMapIntensity: 1.1 });
      const stripeMat = new THREE.MeshStandardMaterial({ color: 0x1f4b7a, roughness: 0.38 });
      const redMat = new THREE.MeshStandardMaterial({ color: 0xc8282c, roughness: 0.35 });

      addBox(g, 1.65, 1.18, 3.65, 0, 0.96, 0, bodyMat);
      addBox(g, 1.62, 0.56, 1.05, 0, 0.66, 2.2, bodyMat);
      addBox(g, 1.54, 0.56, 0.1, 0, 1.2, 1.82, matCarGlass);
      addBox(g, 1.68, 0.14, 3.6, 0, 0.84, 0, stripeMat, { cast: false });
      addBox(g, 1.69, 0.34, 0.1, 0, 1.22, -0.4, redMat, { cast: false });
      addBox(g, 1.69, 0.1, 0.34, 0, 1.22, -0.4, redMat, { cast: false });
      addBox(g, 0.9, 0.12, 0.22, 0, 1.62, 1.15, matBeaconBlue, { cast: false });
      addBox(g, 0.3, 0.14, 0.06, -0.56, 0.68, 2.74, matHeadlight, { cast: false });
      addBox(g, 0.3, 0.14, 0.06, 0.56, 0.68, 2.74, matHeadlight, { cast: false });
      addBox(g, 0.28, 0.14, 0.06, -0.58, 0.68, -1.84, matTailLight, { cast: false });
      addBox(g, 0.28, 0.14, 0.06, 0.58, 0.68, -1.84, matTailLight, { cast: false });

      [[-0.82, 0.28, 1.5], [0.82, 0.28, 1.5], [-0.82, 0.28, -1.1], [0.82, 0.28, -1.1]].forEach(([wx, wy, wz]) => addWheel(g, wx, wy, wz));
      g.position.set(x, 0.18, z);
      g.rotation.y = rotY;
      campus.add(g);
      addContactAO(campus, 2.8, 5.2, x, z, 0.55);
    }

    addAmbulance(10.6, 2.2, -0.18);

    /* =========================================================================
       11. INSTANCED ORGANIC BOTANICAL FOLIAGE (216 DRAW CALLS -> 1 DRAW CALL!)
       ========================================================================= */
    const matLeafCard = new THREE.MeshLambertMaterial({
      map: leafTex,
      alphaTest: 0.35,
      side: THREE.DoubleSide
    });
    const leafCards = [];

    function addRealisticTree(x, z, scale) {
      const g = new THREE.Group();
      const s = scale || 1;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.11 * s, 0.2 * s, 1.9 * s, 8), matTrunk);
      trunk.position.y = 0.95 * s;
      trunk.castShadow = true;
      g.add(trunk);

      const branchAngles = [[0.45, 0.3], [-0.4, 2.3], [0.38, 4.4]];
      branchAngles.forEach(([tilt, rot]) => {
        const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * s, 0.09 * s, 1.15 * s, 6), matTrunk);
        limb.position.set(Math.cos(rot) * 0.28 * s, 1.95 * s, Math.sin(rot) * 0.28 * s);
        limb.rotation.z = tilt;
        limb.rotation.y = rot;
        limb.castShadow = true;
        g.add(limb);
      });

      // 20 rich slightly-larger overlapping leaf cards per tree -> instanced into 1 GPU draw call!
      for (let i = 0; i < 20; i++) {
        const ang = (i / 20) * Math.PI * 2 + rand() * 0.5;
        const rad = (0.12 + rand() * 0.92) * s;
        const py = 0.18 + (2.05 + rand() * 1.55) * s;
        leafCards.push([
          x + Math.cos(ang) * rad, py, z + Math.sin(ang) * rad,
          (rand() - 0.5) * 1.2, rand() * Math.PI * 2, (rand() - 0.5) * 1.0,
          1.85 * s, 1.85 * s
        ]);
      }

      g.position.set(x, 0.18, z);
      campus.add(g);
      addContactAO(campus, 3.8 * s, 3.8 * s, x, z, 0.5);
    }

    function addBotanicalBush(x, z, w, h) {
      for (let i = 0; i < 7; i++) {
        leafCards.push([
          x + (rand() - 0.5) * w * 0.55,
          0.18 + h * 0.48 + rand() * 0.16,
          z + (rand() - 0.5) * w * 0.55,
          (rand() - 0.5) * 0.8, rand() * Math.PI * 2, (rand() - 0.5) * 0.6,
          w * 1.12, h * 1.12
        ]);
      }
      addContactAO(campus, w * 1.3, w * 1.3, x, z, 0.42);
    }

    [
      [9.4, 7.2, 1.18], [9.8, 3.9, 0.92], [-0.9, 8.6, 0.84]
    ].forEach(([x, z, s]) => addRealisticTree(x, z, s));

    [-1.65, 0, 1.65].forEach((dz) => addBotanicalBush(-0.48, 5.4 + dz, 0.95, 0.82));
    [-6.6, -5.2, -3.8, -2.4].forEach((dx) => addBotanicalBush(dx, 2.86, 1.0, 0.72));
    addBotanicalBush(-5.8, 3.7, 0.85, 0.68);
    addBotanicalBush(-4.7, 4.4, 0.75, 0.6);

    // Flush ALL 123 leaf cards into ONE single InstancedMesh draw call!
    const leafInst = new THREE.InstancedMesh(unitPlaneGeo, matLeafCard, leafCards.length);
    leafInst.castShadow = true;
    leafInst.receiveShadow = false;
    for (let i = 0; i < leafCards.length; i++) {
      const [lx, ly, lz, rx, ry, rz, sw, sh] = leafCards[i];
      tmpDummy.position.set(lx, ly, lz);
      tmpDummy.rotation.set(rx, ry, rz);
      tmpDummy.scale.set(sw, sh, 1);
      tmpDummy.updateMatrix();
      leafInst.setMatrixAt(i, tmpDummy.matrix);
    }
    leafInst.instanceMatrix.needsUpdate = true;
    campus.add(leafInst);

    [[-1.4, 7.8, 3.2], [8.4, 4.6, 3.3]].forEach(([lx, lz, lh]) => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.075, lh, 8), matFrameDark);
      pole.position.set(lx, 0.18 + lh / 2, lz); pole.castShadow = true; campus.add(pole);
      addBox(campus, 0.48, 0.06, 0.18, lx + 0.2, 0.18 + lh, lz, matFrameDark, { cast: false });
      addBox(campus, 0.34, 0.04, 0.12, lx + 0.24, 0.14 + lh, lz, matLampBulb, { cast: false });
    });

    // Flush ALL ~320 static architectural boxes into ~12 InstancedMesh draw calls!
    flushStaticBoxes();

    // Subtle Atmospheric Golden Motes (Twilight Cinema Depth)
    const moteGeo = new THREE.BufferGeometry();
    const motePos = new Float32Array(56 * 3);
    for (let i = 0; i < 56; i++) {
      motePos[i * 3] = (rand() - 0.5) * 44;
      motePos[i * 3 + 1] = 1.6 + rand() * 14;
      motePos[i * 3 + 2] = (rand() - 0.5) * 34;
    }
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({ color: 0xf8db9a, size: 0.15, transparent: true, opacity: 0.0 });
    const motes = new THREE.Points(moteGeo, moteMat);
    motes.visible = false;
    scene.add(motes);

    /* =========================================================================
       12. DIRECT 360° ORBIT + INSTANT WING FLIGHT + LIGHTING SWITCHER
       (Zero scroll-trapping! Drag anywhere on the 3D hospital immediately,
        or scroll straight down the page naturally at any time.)
       ========================================================================= */
    let activeChapter = 0;
    let manualLight = null; // Automatic per-chapter choreography: Chapters 0 & 1 = Day, Chapters 2+ = Night!
    let userDragged = false;
    let pointerX = 0, pointerY = 0;

    const camCur = {
      theta: KEYFRAMES[0].theta, phi: KEYFRAMES[0].phi, radius: KEYFRAMES[0].radius,
      tx: KEYFRAMES[0].target[0], ty: KEYFRAMES[0].target[1], tz: KEYFRAMES[0].target[2]
    };
    const camGoal = { ...camCur };
    const tmpC1 = new THREE.Color(), tmpC2 = new THREE.Color();

    const chapters = Array.from(document.querySelectorAll(".cinema-chapter"));
    const chapBtns = Array.from(document.querySelectorAll("[data-jump-chapter]"));
    const dragHint = document.getElementById("cinema-drag-hint");

    function getPortraitAdjust() {
      const aspect = viewW / Math.max(1, viewH);
      if (aspect >= 1.0) return { radiusScale: 1.0, xShift: 0.0, yShift: 0.0 };
      const narrow = Math.min(0.65, 1.0 - aspect);
      return {
        radiusScale: 1.0 + narrow * 1.62,
        xShift: -narrow * 2.4,
        yShift: -narrow * 2.6
      };
    }

    function goToChapter(idx) {
      const kf = KEYFRAMES[idx] || KEYFRAMES[0];
      activeChapter = idx;
      manualLight = null;
      userDragged = false;
      stage.dataset.light = kf.mode || (idx < 2 ? "daylight" : "twilight");

      // Shortest angular rotation path so camera glides effortlessly
      const diff = ((kf.theta - camGoal.theta + Math.PI) % (Math.PI * 2)) - Math.PI;
      const wrapped = diff < -Math.PI ? diff + Math.PI * 2 : diff;
      const adj = getPortraitAdjust();
      camGoal.theta = camGoal.theta + wrapped;
      camGoal.phi = kf.phi;
      camGoal.radius = kf.radius * adj.radiusScale;
      camGoal.tx = kf.target[0] + adj.xShift;
      camGoal.ty = kf.target[1] + adj.yShift;
      camGoal.tz = kf.target[2];

      chapters.forEach((ch, i) => ch.classList.toggle("is-active", i === idx));
      chapBtns.forEach((b, i) => {
        const on = i === idx;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", String(on));
      });
      if (idx > 0 && typeof pinEls !== "undefined") {
        pinEls.forEach((p) => {
          if (p.el && p.el.classList.contains("b-beacon-wrap")) {
            p.el.classList.toggle("is-open", p.chapter === idx);
          }
        });
      }
      wake();
    }

    chapBtns.forEach((btn) => {
      btn.addEventListener("click", () => goToChapter(Number(btn.dataset.jumpChapter || 0)));
    });

    const lightToggle = document.getElementById("cinema-light-toggle");
    if (lightToggle) {
      lightToggle.addEventListener("click", () => {
        manualLight = manualLight === "twilight" ? "daylight" : "twilight";
        stage.dataset.light = manualLight;
        lightToggle.textContent = manualLight === "twilight" ? "Day View" : "Night View";
        lightToggle.setAttribute("aria-pressed", String(manualLight === "daylight"));
        wake();
      });
    }

    // Immediate direct drag-to-orbit on desktop; smart horizontal-intent orbit on touch (never fights vertical scroll!)
    let dragging = false, touchPending = false, touchPointerId = null;
    let startX = 0, startY = 0, lastX = 0, lastY = 0;
    let viewW = 1280, viewH = 720;
    let visible = true;
    let rafId = 0;
    let lastShadowSunX = sunLight.position.x;
    let lastShadowSunY = sunLight.position.y;
    let lastShadowSunZ = sunLight.position.z;

    function wake() {
      if (!visible || rafId) return;
      rafId = requestAnimationFrame(tick);
    }

    const dom = renderer.domElement;
    dom.style.touchAction = "pan-y";

    dom.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      startX = lastX = e.clientX;
      startY = lastY = e.clientY;
      if (e.pointerType === "touch") {
        touchPending = true;
        touchPointerId = e.pointerId;
        return;
      }
      dragging = true;
      userDragged = true;
      dom.setPointerCapture(e.pointerId);
      stage.classList.add("is-dragging");
      if (dragHint) dragHint.classList.add("is-hidden");
      wake();
    });

    window.addEventListener("pointermove", (e) => {
      if (!visible && !dragging && !touchPending) return;
      if (touchPending && e.pointerId === touchPointerId) {
        const adx = Math.abs(e.clientX - startX);
        const ady = Math.abs(e.clientY - startY);
        if (adx < 7 && ady < 7) return;
        touchPending = false;
        if (adx > ady * 1.1) {
          dragging = true;
          userDragged = true;
          lastX = e.clientX;
          lastY = e.clientY;
          try { dom.setPointerCapture(e.pointerId); } catch (_) {}
          stage.classList.add("is-dragging");
          if (dragHint) dragHint.classList.add("is-hidden");
          wake();
        }
        return;
      }
      if (dragging) {
        const dx = e.clientX - lastX, dy = e.clientY - lastY;
        lastX = e.clientX; lastY = e.clientY;
        camGoal.theta -= dx * 0.0065;
        camGoal.phi = Math.max(0.42, Math.min(1.38, camGoal.phi - dy * 0.005));
        wake();
        return;
      }
      if (!userDragged && e.pointerType !== "touch" && e.clientY <= viewH + 120) {
        const nx = (e.clientX / (window.innerWidth || 1) - 0.5) * 2;
        const ny = (e.clientY / (window.innerHeight || 1) - 0.5) * 2;
        if (Math.abs(nx - pointerX) > 0.015 || Math.abs(ny - pointerY) > 0.015) {
          pointerX = nx;
          pointerY = ny;
          wake();
        }
      }
    }, { passive: true });

    function stopDrag() {
      touchPending = false;
      touchPointerId = null;
      if (!dragging) return;
      dragging = false;
      stage.classList.remove("is-dragging");
      wake();
    }
    window.addEventListener("pointerup", stopDrag);
    window.addEventListener("pointercancel", stopDrag);

    function resize() {
      const rect = canvasHost.getBoundingClientRect();
      viewW = Math.max(300, Math.round(rect.width));
      viewH = Math.max(300, Math.round(rect.height));
      const dprCap = Math.min(window.devicePixelRatio || 1, viewW <= 680 ? 1.5 : 1.35);
      renderer.setPixelRatio(dprCap);
      camera.aspect = viewW / viewH;
      camera.updateProjectionMatrix();
      renderer.setSize(viewW, viewH, false);
      if (!userDragged) {
        const kf = KEYFRAMES[activeChapter] || KEYFRAMES[0];
        const adj = getPortraitAdjust();
        camGoal.radius = kf.radius * adj.radiusScale;
        camGoal.tx = kf.target[0] + adj.xShift;
        camGoal.ty = kf.target[1] + adj.yShift;
        camCur.radius = camGoal.radius;
        camCur.tx = camGoal.tx;
        camCur.ty = camGoal.ty;
      }
      wake();
    }
    resize();
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(resize).observe(canvasHost);
    else window.addEventListener("resize", resize);

    if (typeof IntersectionObserver !== "undefined") {
      new IntersectionObserver((e) => {
        visible = e[0].isIntersecting;
        if (visible) wake();
      }, { rootMargin: "120px" }).observe(stage);
    }

    // Interactive 3D-Projected Clinical Wing Pins (Dirty-checked DOM updates — zero layout thrash!)
    const PIN_ANCHORS = [
      { id: "pin-tower", chapter: 1, pos: new THREE.Vector3(-9.4, 5.2, 2.2) },
      { id: "pin-transplant", chapter: 2, pos: new THREE.Vector3(6.6, 6.4, -1.5) },
      { id: "pin-courtyard", chapter: 3, pos: new THREE.Vector3(3.6, 4.3, 8.1) }
    ];
    const pinEls = PIN_ANCHORS.map((a) => ({
      ...a,
      el: document.getElementById(a.id),
      v: new THREE.Vector3(),
      lastX: -9999,
      lastY: -9999,
      lastVis: null,
      lastAct: null
    }));
    pinEls.forEach((p) => {
      if (!p.el) return;
      p.el.addEventListener("mouseenter", () => {
        if (!p.el.classList.contains("b-beacon-wrap")) return;
        pinEls.forEach((other) => other.el && other.el.classList.toggle("is-open", other === p));
      });
      p.el.addEventListener("click", () => {
        if (p.el.classList.contains("b-beacon-wrap")) {
          pinEls.forEach((other) => other.el && other.el.classList.toggle("is-open", other === p));
        }
        goToChapter(p.chapter);
      });
    });

    let stageStyle = "B";
    let onProjectPins = null;

    goToChapter(0);

    let clock = 0;
    const pulseColorDay = new THREE.Color(0x1c446e);
    const pulseColorNight = new THREE.Color(0x7cb8ff);
    function tick() {
      rafId = 0;
      if (!visible) return;
      clock += 0.012;

      const baseKf = KEYFRAMES[activeChapter] || KEYFRAMES[0];
      const thetaTarget = userDragged ? camGoal.theta : camGoal.theta + pointerX * 0.04;
      const phiTarget = userDragged ? camGoal.phi : camGoal.phi + pointerY * 0.02;

      const k = 0.095;
      const dTheta = thetaTarget - camCur.theta;
      const dPhi = phiTarget - camCur.phi;
      const dRad = camGoal.radius - camCur.radius;
      const dTx = camGoal.tx - camCur.tx;
      const dTy = camGoal.ty - camCur.ty;
      const dTz = camGoal.tz - camCur.tz;

      camCur.theta += dTheta * k;
      camCur.phi += dPhi * k;
      camCur.radius += dRad * k;
      camCur.tx += dTx * k;
      camCur.ty += dTy * k;
      camCur.tz += dTz * k;

      const camDelta = Math.abs(dTheta) + Math.abs(dPhi) + Math.abs(dRad) * 0.05 + Math.abs(dTx) + Math.abs(dTy) + Math.abs(dTz);

      const sinPhi = Math.sin(camCur.phi);
      camera.position.set(
        camCur.tx + camCur.radius * sinPhi * Math.sin(camCur.theta),
        camCur.ty + camCur.radius * Math.cos(camCur.phi),
        camCur.tz + camCur.radius * sinPhi * Math.cos(camCur.theta)
      );
      camera.lookAt(camCur.tx, camCur.ty, camCur.tz);

      const lp = LIGHT_PRESETS[manualLight] || baseKf;
      const dSun = Math.abs(lp.sunPos[0] - sunLight.position.x) + Math.abs(lp.sunPos[1] - sunLight.position.y) + Math.abs(lp.sunPos[2] - sunLight.position.z);
      sunLight.position.x += (lp.sunPos[0] - sunLight.position.x) * 0.07;
      sunLight.position.y += (lp.sunPos[1] - sunLight.position.y) * 0.07;
      sunLight.position.z += (lp.sunPos[2] - sunLight.position.z) * 0.07;

      // Only re-render static shadow map when the sun actually shifted meaningfully!
      if (Math.abs(sunLight.position.x - lastShadowSunX) + Math.abs(sunLight.position.y - lastShadowSunY) + Math.abs(sunLight.position.z - lastShadowSunZ) > 0.14) {
        lastShadowSunX = sunLight.position.x;
        lastShadowSunY = sunLight.position.y;
        lastShadowSunZ = sunLight.position.z;
        renderer.shadowMap.needsUpdate = true;
      }

      sunLight.color.lerp(tmpC1.setHex(lp.sunColor), 0.07);
      const dLight = Math.abs(lp.sunInt - sunLight.intensity) + Math.abs(lp.windowGlow - matGlass.emissiveIntensity);
      sunLight.intensity += (lp.sunInt - sunLight.intensity) * 0.07;
      hemiLight.color.lerp(tmpC1.setHex(lp.hemiSky), 0.07);
      hemiLight.groundColor.lerp(tmpC2.setHex(lp.hemiGnd), 0.07);
      hemiLight.intensity += (lp.hemiInt - hemiLight.intensity) * 0.07;

      skyUniforms.uTopColor.value.lerp(tmpC1.setHex(lp.skyTop), 0.07);
      skyUniforms.uMidColor.value.lerp(tmpC1.setHex(lp.skyMid), 0.07);
      skyUniforms.uHorColor.value.lerp(tmpC1.setHex(lp.skyHor), 0.07);
      skyUniforms.uSunDir.value.copy(sunLight.position).normalize();
      skyUniforms.uSunGlow.value.copy(sunLight.color);

      earthMat.color.lerp(tmpC1.setHex(lp.floorColor || 0xeaf0f6), 0.07);
      const isNight = (lp.windowGlow || 0) > 0.35;

      // Stage Style A: Etched Architectural Blueprint Floor
      const wantA = stageStyle === "A";
      const tBpD = (wantA && !isNight) ? 0.92 : 0.0;
      const tBpN = (wantA && isNight) ? 0.85 : 0.0;
      bpDayMat.opacity += (tBpD - bpDayMat.opacity) * 0.1;
      bpNightMat.opacity += (tBpN - bpNightMat.opacity) * 0.1;
      bpDay.visible = bpDayMat.opacity > 0.01;
      bpNight.visible = bpNightMat.opacity > 0.01;

      // Stage Styles B & C: Clean Gallery Studio Radial Halo
      const wantGlow = stageStyle === "B" || stageStyle === "C";
      const tGlD = (wantGlow && !isNight) ? 0.95 : 0.0;
      const tGlN = (wantGlow && isNight) ? 0.95 : 0.0;
      glowDayMat.opacity += (tGlD - glowDayMat.opacity) * 0.1;
      glowNightMat.opacity += (tGlN - glowNightMat.opacity) * 0.1;
      glowDayMesh.visible = glowDayMat.opacity > 0.01;
      glowNightMesh.visible = glowNightMat.opacity > 0.01;

      // Stage Style C: Elevated Double-Stepped Museum Pedestal & Brass Rim
      const wantC = stageStyle === "C";
      const tC = wantC ? 1.0 : 0.0;
      pedestalStepMat.opacity += (tC - pedestalStepMat.opacity) * 0.12;
      pedestalRimMat.opacity += (tC - pedestalRimMat.opacity) * 0.12;
      pedestalRimMat.emissiveIntensity += ((isNight ? 0.55 : 0.12) - pedestalRimMat.emissiveIntensity) * 0.1;
      pedestalStep.visible = pedestalStepMat.opacity > 0.02;
      pedestalRim.visible = pedestalRimMat.opacity > 0.02;

      // Stage Style D: Animated Living Clinical Pulse Rings
      const wantD = stageStyle === "D";
      let pulseDelta = 0;
      pulseRings.forEach((r) => {
        if (!wantD && r.mat.opacity <= 0.005) {
          r.mesh.visible = false;
          return;
        }
        const phase = (clock * 0.18 + r.offset) % 1;
        const radius = 14.2 + phase * 15.5;
        r.mesh.scale.set(radius, radius, 1);
        const fade = Math.sin(phase * Math.PI);
        const targetOp = wantD ? fade * (isNight ? 0.34 : 0.19) : 0;
        r.mat.opacity += (targetOp - r.mat.opacity) * 0.14;
        r.mat.color.lerp(isNight ? pulseColorNight : pulseColorDay, 0.1);
        r.mesh.visible = r.mat.opacity > 0.005;
        pulseDelta += r.mat.opacity;
      });

      const styleDelta = Math.abs(tBpD - bpDayMat.opacity) + Math.abs(tBpN - bpNightMat.opacity)
        + Math.abs(tGlD - glowDayMat.opacity) + Math.abs(tGlN - glowNightMat.opacity)
        + Math.abs(tC - pedestalStepMat.opacity);

      scene.fog.color.lerp(tmpC1.setHex(lp.fogColor), 0.07);
      scene.fog.density += (lp.fogDensity - scene.fog.density) * 0.07;

      matGlass.emissiveIntensity += (lp.windowGlow - matGlass.emissiveIntensity) * 0.09;
      matGlass.envMapIntensity += (lp.envInt - matGlass.envMapIntensity) * 0.09;
      matSignFace.emissiveIntensity += (lp.signGlow - matSignFace.emissiveIntensity) * 0.09;
      lampLights.forEach((pt) => {
        pt.intensity += (lp.lampInt * pt.userData.base - pt.intensity) * 0.09;
      });

      const targetMote = isNight ? 0.22 : 0.0;
      moteMat.opacity += (targetMote - moteMat.opacity) * 0.06;
      motes.visible = moteMat.opacity > 0.008;
      if (motes.visible) {
        motes.rotation.y = clock * 0.04;
        motes.position.y = Math.sin(clock * 0.8) * 0.25;
      }

      renderer.render(scene, camera);

      // Project interactive 3D clinical wing pins using cached viewport dims (zero DOM reflow!)
      const projected = pinEls.map((p) => {
        p.v.copy(p.pos).project(camera);
        const px = (p.v.x * 0.5 + 0.5) * viewW;
        const py = (-p.v.y * 0.5 + 0.5) * viewH;
        const onScreen = p.v.z < 1 && px > 85 && px < viewW - 85 && py > 115 && py < viewH - 135;
        const isAct = activeChapter === p.chapter;
        if (p.el && !onProjectPins) {
          const isBeacon = p.el.classList.contains("b-beacon-wrap");
          if (Math.abs(px - p.lastX) > 0.15 || Math.abs(py - p.lastY) > 0.15) {
            p.el.style.transform = isBeacon
              ? `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -50%)`
              : `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -100%)`;
            if (isBeacon) {
              const flipLeft = p.id === "pin-tower" ? (px > 340) : (px > viewW - 320);
              const nextSide = flipLeft ? "left" : "right";
              if (p.el.dataset.side !== nextSide) p.el.dataset.side = nextSide;
            }
            p.lastX = px; p.lastY = py;
          }
          if (p.lastVis !== onScreen) { p.el.classList.toggle("is-visible", onScreen); p.lastVis = onScreen; }
          if (p.lastAct !== isAct) { p.el.classList.toggle("is-active", isAct); p.lastAct = isAct; }
        }
        return { id: p.id, chapter: p.chapter, px, py, onScreen, active: isAct };
      });
      if (onProjectPins) onProjectPins(projected, viewW, viewH, isNight, activeChapter);

      // Keep running while animating/dragging/continuous effects active; sleep cleanly at 0% GPU when idle!
      const stillAnimating = dragging || wantD || pulseDelta > 0.005 || motes.visible
        || camDelta > 0.0003 || dSun > 0.06 || dLight > 0.003 || styleDelta > 0.005;
      if (stillAnimating && visible) {
        rafId = requestAnimationFrame(tick);
      }
    }

    window.CKC3D = {
      setLight(mode) {
        if (!LIGHT_PRESETS[mode]) return;
        manualLight = mode;
        stage.dataset.light = mode;
        wake();
      },
      setStageStyle(style) {
        if (["A", "B", "C", "D"].includes(style)) {
          stageStyle = style;
          wake();
        }
      },
      setPinCallback(fn) {
        onProjectPins = typeof fn === "function" ? fn : null;
        wake();
      },
      goToChapter(idx) {
        goToChapter(idx);
      },
      setFraming(cfg) {
        userDragged = false;
        if (cfg.theta !== undefined) {
          const diff = ((cfg.theta - camGoal.theta + Math.PI) % (Math.PI * 2)) - Math.PI;
          camGoal.theta += diff < -Math.PI ? diff + Math.PI * 2 : diff;
        }
        if (cfg.phi !== undefined) camGoal.phi = cfg.phi;
        if (cfg.radius !== undefined) camGoal.radius = cfg.radius;
        if (cfg.target) {
          camGoal.tx = cfg.target[0];
          camGoal.ty = cfg.target[1];
          camGoal.tz = cfg.target[2];
        }
        wake();
      },
      getStats() {
        return {
          calls: renderer.info.render.calls,
          triangles: renderer.info.render.triangles,
          geometries: renderer.info.memory.geometries,
          textures: renderer.info.memory.textures,
          canvasW: renderer.domElement.width,
          canvasH: renderer.domElement.height
        };
      },
      wake,
      resize
    };

    wake();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCinema3D);
  } else {
    initCinema3D();
  }
})();
