import * as THREE from 'three';

/** Draws a crisp business website interface onto an offscreen canvas used as the 3D laptop LCD texture. */
function createWebsiteScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Clean editorial white browser surface
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 1024, 640);

    // Browser top chrome bar
    ctx.fillStyle = '#F3F4F6';
    ctx.fillRect(0, 0, 1024, 38);
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.arc(24, 19, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(42, 19, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#10B981';
    ctx.beginPath();
    ctx.arc(60, 19, 5, 0, Math.PI * 2);
    ctx.fill();

    // Address pill
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(180, 8, 664, 22, 6);
    ctx.fill();
    ctx.fillStyle = '#6B7280';
    ctx.font = '500 12px Inter, Arial, sans-serif';
    ctx.fillText('https://www.lnkitinfra.in/portfolio/', 200, 23);

    // Site header inside screen
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 38, 1024, 62);
    ctx.fillStyle = '#E5E7EB';
    ctx.fillRect(0, 99, 1024, 1);

    ctx.fillStyle = '#101828';
    ctx.font = '800 18px sans-serif';
    ctx.fillText('SHINDE GROUPS', 54, 76);

    ctx.fillStyle = '#4B5563';
    ctx.font = '600 13px sans-serif';
    ctx.fillText('Panels', 640, 75);
    ctx.fillText('Manufacturing', 715, 75);
    ctx.fillText('Projects', 835, 75);

    ctx.fillStyle = '#2563EB';
    ctx.beginPath();
    ctx.roundRect(900, 56, 78, 28, 6);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 12px sans-serif';
    ctx.fillText('Enquire', 918, 74);

    // Editorial Hero inside screen
    ctx.fillStyle = '#EFF6FF';
    ctx.beginPath();
    ctx.roundRect(54, 126, 210, 24, 12);
    ctx.fill();
    ctx.fillStyle = '#2563EB';
    ctx.font = '700 11px sans-serif';
    ctx.fillText('CPRI APPROVED SWITCHGEAR', 72, 142);

    ctx.fillStyle = '#101828';
    ctx.font = '800 34px sans-serif';
    ctx.fillText('Industrial Control Panels', 54, 192);
    ctx.fillText('Engineered for Reliability.', 54, 232);

    ctx.fillStyle = '#4B5563';
    ctx.font = '400 15px sans-serif';
    ctx.fillText('PCC, MCC, APFC & VFD automation panels manufactured in Pune.', 54, 266);

    // Primary + Accent CTA
    ctx.fillStyle = '#2563EB';
    ctx.beginPath();
    ctx.roundRect(54, 292, 160, 40, 8);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 13px sans-serif';
    ctx.fillText('Explore Capabilities', 74, 317);

    ctx.fillStyle = '#F97316';
    ctx.beginPath();
    ctx.roundRect(228, 292, 146, 40, 8);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('Request Quote', 256, 317);

    // Right preview panel schematic on screen
    ctx.fillStyle = '#101828';
    ctx.beginPath();
    ctx.roundRect(560, 126, 410, 224, 14);
    ctx.fill();

    // Clean cabinet doors schematic inside dark box
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.roundRect(588 + i * 120, 152, 108, 172, 6);
      ctx.fill();
      ctx.stroke();

      // Status LEDs
      ctx.fillStyle = i === 1 ? '#F97316' : '#22C55E';
      ctx.beginPath();
      ctx.arc(612 + i * 120, 174, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(606 + i * 120, 192, 72, 34);
    }

    // Bottom 3 service columns on screen
    const cards = [
      { title: 'LT PCC & MCC Panels', sub: 'Modular busbar distribution up to 4000A' },
      { title: 'APFC Capacitor Banks', sub: 'Automated power factor correction systems' },
      { title: 'PLC & VFD Automation', sub: 'Industrial motor & process control enclosures' },
    ];
    cards.forEach((c, idx) => {
      const x = 54 + idx * 314;
      ctx.fillStyle = '#F9FAFB';
      ctx.beginPath();
      ctx.roundRect(x, 382, 292, 200, 12);
      ctx.fill();
      ctx.strokeStyle = '#E5E7EB';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#2563EB';
      ctx.fillRect(x + 22, 410, 36, 4);
      ctx.fillStyle = '#101828';
      ctx.font = '700 17px sans-serif';
      ctx.fillText(c.title, x + 22, 444);
      ctx.fillStyle = '#6B7280';
      ctx.font = '400 13px sans-serif';
      ctx.fillText(c.sub, x + 22, 474);
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/** Creates a subtle crisp canvas texture for a supporting floating browser / analytics card. */
function createAnalyticsCardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 420;
  canvas.height = 260;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 420, 260);
    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 416, 256);

    ctx.fillStyle = '#101828';
    ctx.font = '700 16px sans-serif';
    ctx.fillText('Architecture Readiness', 24, 38);

    ctx.fillStyle = '#F97316';
    ctx.font = '700 12px sans-serif';
    ctx.fillText('HTML-FIRST • STATIC BUILD', 24, 62);

    const rows = [
      { label: 'Semantic HTML5 & Clean URLs', val: 'Enabled' },
      { label: 'Schema.org JSON-LD', val: 'Configured' },
      { label: 'Mobile Responsive Viewport', val: 'Verified' },
    ];
    rows.forEach((r, idx) => {
      const y = 104 + idx * 46;
      ctx.fillStyle = '#F3F4F6';
      ctx.beginPath();
      ctx.roundRect(24, y - 22, 372, 36, 8);
      ctx.fill();

      ctx.fillStyle = '#1F2937';
      ctx.font = '600 13px sans-serif';
      ctx.fillText(r.label, 38, y);

      ctx.fillStyle = '#2563EB';
      ctx.font = '700 12px sans-serif';
      ctx.fillText(r.val, 316, y);
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Creates a crisp canvas UI wireframe texture for the supporting left browser module card. */
function createLeftCardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 340;
  canvas.height = 208;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#101828';
    ctx.fillRect(0, 0, 340, 208);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 336, 204);

    // Mini browser header bar
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(2, 2, 336, 32);
    ['#EF4444', '#F59E0B', '#10B981'].forEach((c, idx) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(20 + idx * 14, 18, 4, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 11px sans-serif';
    ctx.fillText('RESPONSIVE UI MODULE', 22, 62);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 16px sans-serif';
    ctx.fillText('Structured Layout Grid', 22, 88);

    // Wireframe block preview
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.roundRect(22, 108, 138, 72, 8);
    ctx.fill();
    ctx.fillStyle = '#2563EB';
    ctx.fillRect(34, 122, 54, 8);
    ctx.fillStyle = '#64748B';
    ctx.fillRect(34, 140, 104, 6);
    ctx.fillRect(34, 154, 82, 6);

    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.roundRect(172, 108, 146, 72, 8);
    ctx.fill();
    ctx.fillStyle = '#F97316';
    ctx.fillRect(184, 122, 42, 8);
    ctx.fillStyle = '#64748B';
    ctx.fillRect(184, 140, 114, 6);
    ctx.fillRect(184, 154, 92, 6);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function initWorkstationHero3D(container: HTMLElement): () => void {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return () => {};
  }

  const width = container.clientWidth || 560;
  const height = container.clientHeight || 420;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
  camera.position.set(0, 1.6, 5.55);
  camera.lookAt(0, 0.35, 0);

  // Studio Lighting
  const ambientLight = new THREE.AmbientLight('#ffffff', 1.35);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight('#ffffff', 1.85);
  keyLight.position.set(3.8, 5.2, 4.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight('#2563EB', 0.9);
  rimLight.position.set(-4, 2.5, -2.5);
  scene.add(rimLight);

  const warmAccentLight = new THREE.PointLight('#F97316', 0.65, 8);
  warmAccentLight.position.set(2.4, 1.2, 2.0);
  scene.add(warmAccentLight);

  // Main Workstation Group
  const workstation = new THREE.Group();
  workstation.position.set(0, 0.08, 0);
  scene.add(workstation);

  // Subtle shadow floor plane
  const shadowFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 10),
    new THREE.ShadowMaterial({ opacity: 0.14 })
  );
  shadowFloor.rotation.x = -Math.PI / 2;
  shadowFloor.position.y = -0.1;
  shadowFloor.receiveShadow = true;
  workstation.add(shadowFloor);

  // Laptop Aluminum Base Chassis
  const aluminumMat = new THREE.MeshStandardMaterial({
    color: '#1e293b',
    metalness: 0.72,
    roughness: 0.28,
  });

  const baseGeo = new THREE.BoxGeometry(2.75, 0.09, 1.85);
  const baseMesh = new THREE.Mesh(baseGeo, aluminumMat);
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  workstation.add(baseMesh);

  // Recessed Keyboard Deck
  const keyboardDeck = new THREE.Mesh(
    new THREE.BoxGeometry(2.38, 0.015, 0.88),
    new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.65, metalness: 0.2 })
  );
  keyboardDeck.position.set(0, 0.048, -0.22);
  workstation.add(keyboardDeck);

  // Individual Keyboard Keycaps (clean subtle rows)
  const keyMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.45 });
  const keyGeo = new THREE.BoxGeometry(0.14, 0.014, 0.13);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 12; col++) {
      const keyMesh = new THREE.Mesh(keyGeo, keyMat);
      keyMesh.position.set(-1.02 + col * 0.185, 0.056, -0.52 + row * 0.19);
      workstation.add(keyMesh);
    }
  }

  // Precision Trackpad
  const trackpad = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.01, 0.56),
    new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.5, roughness: 0.25 })
  );
  trackpad.position.set(0, 0.048, 0.52);
  workstation.add(trackpad);

  // Hinged Open Lid Group
  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, 0.04, -0.9);
  lidGroup.rotation.x = -0.34; // Slight natural ergonomic tilt backward
  workstation.add(lidGroup);

  const lidBack = new THREE.Mesh(
    new THREE.BoxGeometry(2.75, 1.72, 0.055),
    aluminumMat
  );
  lidBack.position.set(0, 0.86, 0);
  lidBack.castShadow = true;
  lidGroup.add(lidBack);

  const bezel = new THREE.Mesh(
    new THREE.BoxGeometry(2.64, 1.62, 0.015),
    new THREE.MeshStandardMaterial({ color: '#090d16', roughness: 0.35 })
  );
  bezel.position.set(0, 0.86, 0.03);
  lidGroup.add(bezel);

  // Glowing Crisp Business Website Screen
  const screenTex = createWebsiteScreenTexture();
  const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.5, 1.48),
    new THREE.MeshBasicMaterial({ map: screenTex })
  );
  screenMesh.position.set(0, 0.86, 0.039);
  lidGroup.add(screenMesh);

  // Subtle Supporting UI Card (Right Foreground)
  const analyticsTex = createAnalyticsCardTexture();
  const sideCard = new THREE.Mesh(
    new THREE.PlaneGeometry(1.12, 0.7),
    new THREE.MeshBasicMaterial({ map: analyticsTex })
  );
  sideCard.position.set(1.32, 0.54, 0.52);
  sideCard.rotation.y = -0.3;
  workstation.add(sideCard);

  // Subtle Supporting Left UI Component Card
  const leftCardTex = createLeftCardTexture();
  const leftCard = new THREE.Mesh(
    new THREE.PlaneGeometry(0.92, 0.56),
    new THREE.MeshBasicMaterial({ map: leftCardTex })
  );
  leftCard.position.set(-1.35, 0.88, 0.24);
  leftCard.rotation.y = 0.26;
  workstation.add(leftCard);

  let targetRotY = -0.22;
  let targetRotX = 0.04;
  let currentRotY = targetRotY;
  let currentRotX = targetRotX;

  const onPointerMove = (e: PointerEvent) => {
    if (reducedMotion) return;
    const rect = container.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    targetRotY = -0.2 + nx * 0.16;
    targetRotX = 0.04 + ny * 0.07;
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const onResize = () => {
    const w = container.clientWidth || 560;
    const h = container.clientHeight || 420;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  window.addEventListener('resize', onResize, { passive: true });

  let rafId = 0;
  let scrollProgress = 0;
  const onScroll = () => {
    scrollProgress = Math.min(1, window.scrollY / 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  const renderLoop = (now: number) => {
    const t = now * 0.001;
    currentRotY += (targetRotY + scrollProgress * 0.14 - currentRotY) * 0.06;
    currentRotX += (targetRotX - scrollProgress * 0.05 - currentRotX) * 0.06;

    workstation.rotation.y = currentRotY;
    workstation.rotation.x = currentRotX;

    if (!reducedMotion) {
      sideCard.position.y = 0.54 + Math.sin(t * 1.4) * 0.03;
      leftCard.position.y = 0.88 + Math.cos(t * 1.2) * 0.028;
    }

    renderer.render(scene, camera);
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(renderLoop);
    }
  };

  if (reducedMotion) {
    renderer.render(scene, camera);
  } else {
    rafId = window.requestAnimationFrame(renderLoop);
  }

  return () => {
    window.cancelAnimationFrame(rafId);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('scroll', onScroll);
    screenTex.dispose();
    analyticsTex.dispose();
    leftCardTex.dispose();
    renderer.dispose();
    if (renderer.domElement.parentNode === container) {
      container.removeChild(renderer.domElement);
    }
  };
}
