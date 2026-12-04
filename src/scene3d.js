import * as THREE from 'three';

function makeSecondEngineTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const g = c.getContext('2d');

  const grad = g.createLinearGradient(0, 0, 512, 256);
  grad.addColorStop(0, '#07121e');
  grad.addColorStop(0.7, '#0d2032');
  grad.addColorStop(1, '#0b2a2f');
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 256);

  g.strokeStyle = '#1f4959';
  g.lineWidth = 4;
  g.strokeRect(8, 8, 496, 240);

  // Header
  g.fillStyle = '#2ee6a6';
  g.font = 'bold 16px monospace';
  g.fillText('ANOTHER SOLUTION / 另一种解', 32, 46);

  // Dual-star orbit icon
  g.save();
  g.translate(450, 44);
  g.rotate(-0.48);
  g.strokeStyle = '#2ee6a6';
  g.lineWidth = 3;
  g.beginPath();
  g.ellipse(0, 0, 26, 11, 0, 0, Math.PI * 2);
  g.stroke();
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.arc(-10, 4, 5, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#2ee6a6';
  g.beginPath();
  g.arc(12, -4, 4, 0, Math.PI * 2);
  g.fill();
  g.restore();

  // Brand
  g.fillStyle = '#ffffff';
  g.font = 'bold 42px "PingFang SC", "Microsoft YaHei", sans-serif';
  g.fillText('第二引擎', 32, 108);

  g.fillStyle = '#8ba3b8';
  g.font = 'bold 18px monospace';
  g.fillText('SECOND ENGINE', 216, 106);

  g.fillStyle = '#2ee6a6';
  g.fillRect(32, 126, 56, 5);

  g.fillStyle = '#ffffff';
  g.font = 'bold 23px "PingFang SC", sans-serif';
  g.fillText('让好产品被发现，', 32, 166);
  g.fillStyle = '#2ee6a6';
  g.fillText('让好生意主动发生。', 216, 166);

  g.fillStyle = '#9cb3c9';
  g.font = '16px "PingFang SC", sans-serif';
  g.fillText('专为科技与工业企业打造的 24 小时 AI 数字市场部', 32, 208);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCorkboardTexture() {
  const c = document.createElement('canvas');
  c.width = 384;
  c.height = 256;
  const g = c.getContext('2d');

  // Cork base
  g.fillStyle = '#b9895a';
  g.fillRect(0, 0, 384, 256);
  for (let i = 0; i < 650; i++) {
    g.fillStyle = i % 2 === 0 ? 'rgba(92,58,28,0.18)' : 'rgba(235,198,154,0.18)';
    g.fillRect((i * 73) % 384, (i * 41) % 256, 3, 3);
  }

  const badges = [
    { x: 26, y: 36, w: 76, h: 98, c: '#0c4a6e', strap: '#0284c7', t1: '张江具身', t2: '2026' },
    { x: 118, y: 28, w: 76, h: 98, c: '#1c1917', strap: '#ea580c', t1: 'CIIF', t2: '工博会' },
    { x: 210, y: 40, w: 76, h: 98, c: '#e2d9f3', strap: '#7c3aed', t1: 'AGIBOT', t2: '智元' },
    { x: 296, y: 30, w: 68, h: 96, c: '#111827', strap: '#10b981', t1: 'AMD AI', t2: 'GUEST' },
    { x: 64, y: 146, w: 94, h: 86, c: '#fef3c7', strap: '#d97706', t1: 'ROSCon', t2: '10+ 峰会' },
    { x: 184, y: 148, w: 156, h: 82, c: '#fffdf8', strap: '#ef4444', t1: 'LensNote', t2: '逛展照片→研报' }
  ];

  badges.forEach(b => {
    // Lanyard pin
    g.strokeStyle = b.strap;
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(b.x + b.w / 2 - 10, b.y - 14);
    g.lineTo(b.x + b.w / 2, b.y + 4);
    g.lineTo(b.x + b.w / 2 + 10, b.y - 14);
    g.stroke();

    // Card
    g.fillStyle = 'rgba(0,0,0,0.2)';
    g.fillRect(b.x + 3, b.y + 4, b.w, b.h);
    g.fillStyle = b.c;
    g.fillRect(b.x, b.y, b.w, b.h);

    const darkBg = ['#0c4a6e', '#1c1917', '#111827'].includes(b.c);
    g.fillStyle = darkBg ? '#ffffff' : '#1f2937';
    g.font = 'bold 14px "PingFang SC", sans-serif';
    g.fillText(b.t1, b.x + 8, b.y + 38);
    g.fillStyle = darkBg ? '#93c5fd' : '#b45309';
    g.font = '12px "PingFang SC", monospace';
    g.fillText(b.t2, b.x + 8, b.y + 62);

    // Pin dot
    g.fillStyle = '#ef4444';
    g.beginPath();
    g.arc(b.x + b.w / 2, b.y - 12, 5, 0, Math.PI * 2);
    g.fill();
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makePortraitTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 192;
  const g = c.getContext('2d');
  // Warm Ghibli café stylized card
  const grad = g.createLinearGradient(0, 0, 0, 192);
  grad.addColorStop(0, '#e3a857');
  grad.addColorStop(1, '#8c5830');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 192);

  g.fillStyle = '#295969';
  g.fillRect(18, 16, 220, 160);
  g.fillStyle = '#f5deb3';
  g.beginPath();
  g.arc(128, 78, 30, 0, Math.PI * 2);
  g.fill();
  // Hair & glasses
  g.fillStyle = '#2b2119';
  g.beginPath();
  g.arc(128, 68, 31, Math.PI, Math.PI * 2);
  g.fill();
  g.strokeStyle = '#4a321f';
  g.lineWidth = 3;
  g.strokeRect(108, 72, 16, 13);
  g.strokeRect(132, 72, 16, 13);
  // Tweed coat shoulders
  g.fillStyle = '#7a4f2b';
  g.beginPath();
  g.roundRect(82, 110, 92, 62, 18);
  g.fill();

  g.fillStyle = '#fffdf8';
  g.font = 'bold 15px "PingFang SC", sans-serif';
  g.fillText('Gary · 上海', 86, 164);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createMakerStudioScene({ container, hotspotLayer, ledSourceCanvas, swarmSourceCanvas, onSelectStation }) {
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  container.appendChild(renderer.domElement);

  const root = new THREE.Group();
  scene.add(root);

  // ---------- MATERIALS ----------
  const matFloor = new THREE.MeshStandardMaterial({ color: 0xd6b588, roughness: 0.78 });
  const matBaseTrim = new THREE.MeshStandardMaterial({ color: 0x4b3624, roughness: 0.65 });
  const matWall = new THREE.MeshStandardMaterial({ color: 0xf4ead8, roughness: 0.9 });
  const matTealFrame = new THREE.MeshStandardMaterial({ color: 0x295969, roughness: 0.55, metalness: 0.1 });
  const matDeskWood = new THREE.MeshStandardMaterial({ color: 0x8b5a33, roughness: 0.62 });
  const matDeskLeg = new THREE.MeshStandardMaterial({ color: 0x2a2421, roughness: 0.5, metalness: 0.35 });
  const matMattePad = new THREE.MeshStandardMaterial({ color: 0x23272e, roughness: 0.85 });

  // ---------- DIORAMA SHELL ----------
  // Platform base
  const baseSlab = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.32, 6.4), matBaseTrim);
  baseSlab.position.set(0, -0.18, 0);
  baseSlab.receiveShadow = true;
  root.add(baseSlab);

  const floor = new THREE.Mesh(new THREE.BoxGeometry(8.3, 0.12, 6.1), matFloor);
  floor.position.set(0, 0.02, 0);
  floor.receiveShadow = true;
  root.add(floor);

  // Back wall
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(8.3, 4.5, 0.22), matWall);
  backWall.position.set(0, 2.28, -2.95);
  backWall.receiveShadow = true;
  root.add(backWall);

  // Left wall with Café Teal Window
  const leftWallBottom = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.35, 6.1), matWall);
  leftWallBottom.position.set(-4.05, 0.72, 0);
  leftWallBottom.receiveShadow = true;
  root.add(leftWallBottom);

  const leftWallTop = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.75, 6.1), matWall);
  leftWallTop.position.set(-4.05, 4.15, 0);
  root.add(leftWallTop);

  const leftWallBackPillar = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.45, 1.3), matWall);
  leftWallBackPillar.position.set(-4.05, 2.6, -2.4);
  root.add(leftWallBackPillar);

  const leftWallFrontPillar = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.45, 1.1), matWall);
  leftWallFrontPillar.position.set(-4.05, 2.6, 2.5);
  root.add(leftWallFrontPillar);

  // Window sky backdrop + teal mullions
  const matSkyGlass = new THREE.MeshBasicMaterial({ color: 0xffdfa8 });
  const windowGlass = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 2.42), matSkyGlass);
  windowGlass.rotation.y = Math.PI / 2;
  windowGlass.position.set(-3.98, 2.6, 0.1);
  root.add(windowGlass);

  // Window frames
  const frameOuterTop = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.1, 3.82), matTealFrame);
  frameOuterTop.position.set(-4.02, 3.78, 0.1);
  const frameOuterBot = frameOuterTop.clone();
  frameOuterBot.position.set(-4.02, 1.42, 0.1);
  const frameMidV = new THREE.Mesh(new THREE.BoxGeometry(0.26, 2.42, 0.09), matTealFrame);
  frameMidV.position.set(-4.02, 2.6, 0.1);
  const frameMidH = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.08, 3.74), matTealFrame);
  frameMidH.position.set(-4.02, 2.6, 0.1);
  root.add(frameOuterTop, frameOuterBot, frameMidV, frameMidH);

  // Rain streaks outside window (visible in rain mode)
  const rainGroup = new THREE.Group();
  const matRain = new THREE.MeshBasicMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.65 });
  const rainDrops = [];
  for (let i = 0; i < 28; i++) {
    const drop = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.24, 0.015), matRain);
    drop.position.set(-3.93, 1.5 + Math.random() * 2.2, -1.5 + Math.random() * 3.2);
    rainGroup.add(drop);
    rainDrops.push(drop);
  }
  rainGroup.visible = false;
  root.add(rainGroup);

  // ---------- MAIN OAK DESK ----------
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.16, 2.65), matDeskWood);
  deskTop.position.set(0.15, 1.48, -1.25);
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  root.add(deskTop);

  const legPositions = [
    [-2.55, 0.74, -2.4],
    [2.85, 0.74, -2.4],
    [-2.55, 0.74, -0.1],
    [2.85, 0.74, -0.1]
  ];
  legPositions.forEach(([lx, ly, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.13, 1.46, 0.13), matDeskLeg);
    leg.position.set(lx, ly, lz);
    leg.castShadow = true;
    root.add(leg);
  });

  // Warm rug under chair area
  const rug = new THREE.Mesh(
    new THREE.CylinderGeometry(1.95, 1.95, 0.03, 36),
    new THREE.MeshStandardMaterial({ color: 0xc89f72, roughness: 0.92 })
  );
  rug.position.set(0.2, 0.09, 0.95);
  rug.receiveShadow = true;
  root.add(rug);

  // Cozy swivel studio chair
  const chairGroup = new THREE.Group();
  chairGroup.position.set(0.35, 0, 1.05);
  chairGroup.rotation.y = -0.35;
  const chairSeat = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.14, 0.92),
    new THREE.MeshStandardMaterial({ color: 0x6f4729, roughness: 0.7 })
  );
  chairSeat.position.y = 0.88;
  chairSeat.castShadow = true;
  const chairBack = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.82, 0.13),
    new THREE.MeshStandardMaterial({ color: 0x6f4729, roughness: 0.7 })
  );
  chairBack.position.set(0, 1.32, 0.42);
  chairBack.castShadow = true;
  const chairStem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.72, 12), matDeskLeg);
  chairStem.position.y = 0.48;
  const chairBase = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.05, 5), matDeskLeg);
  chairBase.position.y = 0.12;
  chairGroup.add(chairSeat, chairBack, chairStem, chairBase);
  root.add(chairGroup);

  // Potted Monstera plant (right floor corner)
  const plantGroup = new THREE.Group();
  plantGroup.position.set(3.45, 0.08, -1.85);
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.28, 0.62, 16),
    new THREE.MeshStandardMaterial({ color: 0xc26d43, roughness: 0.75 })
  );
  pot.position.y = 0.31;
  pot.castShadow = true;
  plantGroup.add(pot);
  const matLeaf = new THREE.MeshStandardMaterial({ color: 0x2f6f4e, roughness: 0.6 });
  for (let i = 0; i < 6; i++) {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), matLeaf);
    leaf.scale.set(1.2, 0.22, 0.8);
    const ang = (i / 6) * Math.PI * 2;
    leaf.position.set(Math.cos(ang) * 0.26, 0.75 + (i % 2) * 0.18, Math.sin(ang) * 0.26);
    leaf.rotation.z = Math.cos(ang) * 0.35;
    leaf.castShadow = true;
    plantGroup.add(leaf);
  }
  root.add(plantGroup);

  // ==================== INTERACTIVE STATIONS ====================
  const interactables = [];

  // ---------- STATION 1: ARM + RISC-V EDGE BOARD (主业) ----------
  const armStation = new THREE.Group();
  armStation.position.set(-1.55, 1.56, -1.22);
  root.add(armStation);

  const workMat = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.02, 1.45), matMattePad);
  workMat.receiveShadow = true;
  armStation.add(workMat);

  // RISC-V Edge AI SoC Board (green/teal PCB + silver heatsink + LEDs)
  const pcb = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.04, 0.44),
    new THREE.MeshStandardMaterial({ color: 0x0f5132, roughness: 0.45, metalness: 0.2 })
  );
  pcb.position.set(-0.55, 0.03, -0.36);
  pcb.castShadow = true;
  const heatsink = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.06, 0.24),
    new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.3, metalness: 0.8 })
  );
  heatsink.position.set(-0.55, 0.07, -0.36);
  const pcbLed = new THREE.Mesh(
    new THREE.SphereGeometry(0.025, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0x2ee6a6 })
  );
  pcbLed.position.set(-0.34, 0.06, -0.2);
  armStation.add(pcb, heatsink, pcbLed);

  // Cardboard target box
  const cardBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.22, 0.38),
    new THREE.MeshStandardMaterial({ color: 0xc6935b, roughness: 0.85 })
  );
  cardBox.position.set(-0.48, 0.12, 0.36);
  cardBox.castShadow = true;
  armStation.add(cardBox);

  // Articulated White 3D-Printed SO101 Robot Arm
  const matArmWhite = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.42 });
  const matServo = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 });

  const armBase = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.21, 0.1, 20), matArmWhite);
  armBase.position.set(0.22, 0.06, -0.05);
  armBase.castShadow = true;
  armStation.add(armBase);

  const armTurret = new THREE.Group();
  armTurret.position.set(0.22, 0.11, -0.05);
  armStation.add(armTurret);

  const shoulderServo = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.16), matServo);
  shoulderServo.position.y = 0.08;
  armTurret.add(shoulderServo);

  const upperArmPivot = new THREE.Group();
  upperArmPivot.position.y = 0.14;
  armTurret.add(upperArmPivot);

  const upperArm = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.48, 0.11), matArmWhite);
  upperArm.position.y = 0.24;
  upperArm.castShadow = true;
  upperArmPivot.add(upperArm);

  const forearmPivot = new THREE.Group();
  forearmPivot.position.y = 0.46;
  upperArmPivot.add(forearmPivot);

  const forearm = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.42, 0.095), matArmWhite);
  forearm.position.y = 0.21;
  forearm.castShadow = true;
  forearmPivot.add(forearm);

  // Wrist camera + gripper + red cube
  const wristGroup = new THREE.Group();
  wristGroup.position.y = 0.42;
  forearmPivot.add(wristGroup);

  const wristCam = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 0.1), matServo);
  wristCam.position.set(0, 0.02, 0.06);
  const fingerL = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.13, 0.04), matArmWhite);
  fingerL.position.set(-0.05, -0.06, 0);
  const fingerR = fingerL.clone();
  fingerR.position.set(0.05, -0.06, 0);
  wristGroup.add(wristCam, fingerL, fingerR);

  const matRedBlock = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 });
  const redCubeOnTable = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.11), matRedBlock);
  redCubeOnTable.position.set(0.42, 0.07, 0.28);
  redCubeOnTable.castShadow = true;
  armStation.add(redCubeOnTable);

  const redCubeHeld = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.1), matRedBlock);
  redCubeHeld.position.set(0, -0.1, 0);
  redCubeHeld.visible = false;
  wristGroup.add(redCubeHeld);

  // Invisible hit box for easy clicking
  const armHit = new THREE.Mesh(
    new THREE.BoxGeometry(1.85, 0.95, 1.45),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  armHit.position.set(-1.55, 2.0, -1.22);
  armHit.userData.station = 'arm';
  root.add(armHit);
  interactables.push(armHit);

  // ---------- STATION 2: 32x32 LIVE LED MATRIX ----------
  const ledGroup = new THREE.Group();
  ledGroup.position.set(0.22, 1.94, -2.02);
  root.add(ledGroup);

  const ledHousingMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.86, 0.86, 0.16),
    new THREE.MeshStandardMaterial({ color: 0x181512, roughness: 0.4, metalness: 0.25 })
  );
  ledHousingMesh.castShadow = true;
  ledGroup.add(ledHousingMesh);

  const ledStand = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.28), matDeskLeg);
  ledStand.position.set(0, -0.42, -0.04);
  ledGroup.add(ledStand);

  const ledTexture = new THREE.CanvasTexture(ledSourceCanvas);
  ledTexture.colorSpace = THREE.SRGBColorSpace;
  const ledScreenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.74, 0.74),
    new THREE.MeshBasicMaterial({ map: ledTexture })
  );
  ledScreenMesh.position.z = 0.085;
  ledGroup.add(ledScreenMesh);

  const ledHit = new THREE.Mesh(
    new THREE.BoxGeometry(1.0, 1.0, 0.4),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  ledHit.position.copy(ledGroup.position);
  ledHit.userData.station = 'led';
  root.add(ledHit);
  interactables.push(ledHit);

  // ---------- STATION 3: MINI ARCADE CABINET (1.1MB GAME & TINY DESK) ----------
  const arcadeGroup = new THREE.Group();
  arcadeGroup.position.set(2.05, 1.56, -1.55);
  arcadeGroup.rotation.y = -0.32;
  root.add(arcadeGroup);

  const matArcadeBody = new THREE.MeshStandardMaterial({ color: 0x222938, roughness: 0.45 });
  const matArcadeTrim = new THREE.MeshStandardMaterial({ color: 0xd9822b, roughness: 0.4 });

  const cabBase = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.92, 0.64), matArcadeBody);
  cabBase.position.y = 0.46;
  cabBase.castShadow = true;
  const cabTop = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.18, 0.68), matArcadeTrim);
  cabTop.position.set(0, 0.96, 0.02);
  cabTop.castShadow = true;
  arcadeGroup.add(cabBase, cabTop);

  // Animated Arcade CRT Canvas
  const arcCanvas = document.createElement('canvas');
  arcCanvas.width = 128;
  arcCanvas.height = 96;
  const arcCtx = arcCanvas.getContext('2d');
  const arcTex = new THREE.CanvasTexture(arcCanvas);
  arcTex.colorSpace = THREE.SRGBColorSpace;

  const arcScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.58, 0.44),
    new THREE.MeshBasicMaterial({ map: arcTex })
  );
  arcScreen.position.set(0, 0.62, 0.325);
  arcadeGroup.add(arcScreen);

  // Joystick
  const joyStick = new THREE.Mesh(
    new THREE.SphereGeometry(0.038, 10, 10),
    new THREE.MeshStandardMaterial({ color: 0xef4444 })
  );
  joyStick.position.set(-0.16, 0.36, 0.36);
  arcadeGroup.add(joyStick);

  const arcadeHit = new THREE.Mesh(
    new THREE.BoxGeometry(1.0, 1.2, 0.9),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  arcadeHit.position.set(2.05, 2.08, -1.55);
  arcadeHit.userData.station = 'arcade';
  root.add(arcadeHit);
  interactables.push(arcadeHit);

  // ---------- STATION 4: NOTEBOOK + ICED AMERICANO + GHIBLI FRAME + BRASS LAMP ----------
  const noteGroup = new THREE.Group();
  noteGroup.position.set(0.82, 1.56, -0.78);
  root.add(noteGroup);

  // Leather Notebook
  const notebook = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.06, 0.8),
    new THREE.MeshStandardMaterial({ color: 0x6e4225, roughness: 0.72 })
  );
  notebook.position.set(0, 0.03, 0);
  notebook.rotation.y = 0.16;
  notebook.castShadow = true;
  const pages = new THREE.Mesh(
    new THREE.BoxGeometry(0.58, 0.045, 0.76),
    new THREE.MeshStandardMaterial({ color: 0xfff8eb, roughness: 0.85 })
  );
  pages.position.set(0.01, 0.032, 0);
  pages.rotation.y = 0.16;
  noteGroup.add(notebook, pages);

  // Iced Americano Glass
  const cupGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.095, 0.3, 18),
    new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.2, metalness: 0.1 })
  );
  cupGlass.position.set(0.56, 0.15, 0.08);
  cupGlass.castShadow = true;
  const straw = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.012, 0.22, 8),
    new THREE.MeshStandardMaterial({ color: 0xd9822b })
  );
  straw.position.set(0.59, 0.32, 0.08);
  straw.rotation.z = -0.22;
  noteGroup.add(cupGlass, straw);

  // Framed Portrait on desk
  const portraitFrame = new THREE.Group();
  portraitFrame.position.set(0.66, 0.24, -0.58);
  portraitFrame.rotation.y = -0.26;
  portraitFrame.rotation.x = -0.15;
  const pBack = new THREE.Mesh(
    new THREE.BoxGeometry(0.52, 0.4, 0.04),
    new THREE.MeshStandardMaterial({ color: 0x5c3b21, roughness: 0.65 })
  );
  pBack.castShadow = true;
  const pPic = new THREE.Mesh(
    new THREE.PlaneGeometry(0.45, 0.33),
    new THREE.MeshBasicMaterial({ map: makePortraitTexture() })
  );
  pPic.position.z = 0.022;
  portraitFrame.add(pBack, pPic);
  noteGroup.add(portraitFrame);

  // Warm Café Brass Lamp (back-right of center)
  const lampGroup = new THREE.Group();
  lampGroup.position.set(1.25, 1.56, -2.15);
  const matBrass = new THREE.MeshStandardMaterial({ color: 0xc58b3c, roughness: 0.32, metalness: 0.72 });
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.05, 18), matBrass);
  lampBase.position.y = 0.025;
  const lampNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.72, 10), matBrass);
  lampNeck.position.set(0, 0.38, 0);
  const lampShade = new THREE.Mesh(
    new THREE.ConeGeometry(0.28, 0.26, 20, 1, true),
    new THREE.MeshStandardMaterial({ color: 0x295969, roughness: 0.45, side: THREE.DoubleSide })
  );
  lampShade.position.set(-0.08, 0.72, 0.08);
  lampShade.rotation.z = 0.25;
  const lampBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.07, 10, 10),
    new THREE.MeshBasicMaterial({ color: 0xffe0a3 })
  );
  lampBulb.position.set(-0.08, 0.64, 0.08);
  lampGroup.add(lampBase, lampNeck, lampShade, lampBulb);
  root.add(lampGroup);

  const noteHit = new THREE.Mesh(
    new THREE.BoxGeometry(1.25, 0.6, 1.05),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  noteHit.position.set(1.02, 1.78, -0.92);
  noteHit.userData.station = 'notebook';
  root.add(noteHit);
  interactables.push(noteHit);

  // ---------- STATION 7: CIRCULAR SWARM EMERGENCE DISH (自组织涌现沙盘) ----------
  const swarmGroup = new THREE.Group();
  swarmGroup.position.set(-0.18, 1.56, -0.58);
  root.add(swarmGroup);

  const dishOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.41, 0.43, 0.08, 36),
    new THREE.MeshStandardMaterial({ color: 0x26211d, roughness: 0.4, metalness: 0.5 })
  );
  dishOuter.position.y = 0.04;
  dishOuter.castShadow = true;
  swarmGroup.add(dishOuter);

  const dishRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.39, 0.014, 12, 42),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  dishRim.rotation.x = Math.PI / 2;
  dishRim.position.y = 0.082;
  swarmGroup.add(dishRim);

  const swarmTexture = new THREE.CanvasTexture(swarmSourceCanvas);
  swarmTexture.colorSpace = THREE.SRGBColorSpace;
  const dishArena = new THREE.Mesh(
    new THREE.CircleGeometry(0.375, 36),
    new THREE.MeshBasicMaterial({ map: swarmTexture })
  );
  dishArena.rotation.x = -Math.PI / 2;
  dishArena.position.y = 0.085;
  swarmGroup.add(dishArena);

  const swarmHit = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.46, 0.32, 20),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  swarmHit.position.set(-0.18, 1.72, -0.58);
  swarmHit.userData.station = 'swarm';
  root.add(swarmHit);
  interactables.push(swarmHit);

  // ---------- STATION 5: WALL PLAQUE — SECOND ENGINE ----------
  const engineGroup = new THREE.Group();
  engineGroup.position.set(1.48, 3.22, -2.81);
  root.add(engineGroup);

  const engineFrame = new THREE.Mesh(
    new THREE.BoxGeometry(2.38, 1.22, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x0b1622, roughness: 0.35, metalness: 0.4 })
  );
  engineFrame.castShadow = true;
  const engineFace = new THREE.Mesh(
    new THREE.PlaneGeometry(2.26, 1.12),
    new THREE.MeshBasicMaterial({ map: makeSecondEngineTexture() })
  );
  engineFace.position.z = 0.043;
  engineGroup.add(engineFrame, engineFace);

  const engineHit = new THREE.Mesh(
    new THREE.BoxGeometry(2.45, 1.3, 0.3),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  engineHit.position.copy(engineGroup.position);
  engineHit.userData.station = 'engine';
  root.add(engineHit);
  interactables.push(engineHit);

  // ---------- STATION 6: WALL CORKBOARD — CONFERENCE BADGES & LENSNOTE ----------
  const corkGroup = new THREE.Group();
  corkGroup.position.set(-1.55, 3.22, -2.81);
  root.add(corkGroup);

  const corkFrame = new THREE.Mesh(
    new THREE.BoxGeometry(1.92, 1.26, 0.07),
    new THREE.MeshStandardMaterial({ color: 0x6f4729, roughness: 0.7 })
  );
  corkFrame.castShadow = true;
  const corkFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.78, 1.14),
    new THREE.MeshBasicMaterial({ map: makeCorkboardTexture() })
  );
  corkFace.position.z = 0.038;
  corkGroup.add(corkFrame, corkFace);

  const badgesHit = new THREE.Mesh(
    new THREE.BoxGeometry(2.0, 1.35, 0.3),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  badgesHit.position.copy(corkGroup.position);
  badgesHit.userData.station = 'badges';
  root.add(badgesHit);
  interactables.push(badgesHit);

  // ---------- STATION 8: B-SIDE CORNER — MARS VINYL TURNTABLE + ONE PIECE STRAW HAT ----------
  const bsideGroup = new THREE.Group();
  bsideGroup.position.set(-1.62, 0.08, 0.92);
  bsideGroup.rotation.y = 0.42;
  root.add(bsideGroup);

  // Mid-century warm walnut record stand
  const matWalnut = new THREE.MeshStandardMaterial({ color: 0x6b4226, roughness: 0.65 });
  const standTop = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.08, 0.72), matWalnut);
  standTop.position.y = 0.92;
  standTop.castShadow = true;
  standTop.receiveShadow = true;
  const standShelf = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.05, 0.64), matWalnut);
  standShelf.position.y = 0.42;
  standShelf.receiveShadow = true;
  bsideGroup.add(standTop, standShelf);

  [[-0.5, -0.28], [0.5, -0.28], [-0.5, 0.28], [0.5, 0.28]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.022, 0.9, 10), matDeskLeg);
    leg.position.set(lx, 0.45, lz);
    leg.castShadow = true;
    bsideGroup.add(leg);
  });

  // Leaning Mars vinyl sleeves on lower shelf
  const sleeveColors = [0xe11d48, 0x0284c7, 0xf59e0b, 0x1e293b];
  sleeveColors.forEach((col, i) => {
    const sleeve = new THREE.Mesh(
      new THREE.BoxGeometry(0.035, 0.38, 0.38),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.6 })
    );
    sleeve.position.set(-0.34 + i * 0.065, 0.64, -0.04);
    sleeve.rotation.z = -0.14;
    sleeve.castShadow = true;
    bsideGroup.add(sleeve);
  });

  // Spinning Mars-Red Vinyl Turntable (left side of stand top)
  const deckBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.08, 0.48),
    new THREE.MeshStandardMaterial({ color: 0x1e1a17, roughness: 0.45, metalness: 0.2 })
  );
  deckBase.position.set(-0.22, 1.0, 0);
  deckBase.castShadow = true;
  bsideGroup.add(deckBase);

  const vinylPlatter = new THREE.Group();
  vinylPlatter.position.set(-0.26, 1.052, 0);
  bsideGroup.add(vinylPlatter);

  const vinylDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.205, 0.205, 0.016, 32),
    new THREE.MeshStandardMaterial({ color: 0x111318, roughness: 0.25, metalness: 0.45 })
  );
  const vinylGroove = new THREE.Mesh(
    new THREE.TorusGeometry(0.145, 0.004, 8, 32),
    new THREE.MeshBasicMaterial({ color: 0x475569 })
  );
  vinylGroove.rotation.x = Math.PI / 2;
  vinylGroove.position.y = 0.009;
  const marsLabel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.072, 0.072, 0.019, 24),
    new THREE.MeshBasicMaterial({ color: 0xe11d48 })
  );
  const labelDot = new THREE.Mesh(
    new THREE.BoxGeometry(0.045, 0.005, 0.014),
    new THREE.MeshBasicMaterial({ color: 0xfef08a })
  );
  labelDot.position.set(0.032, 0.011, 0);
  const spindle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.01, 0.01, 0.035, 10),
    matBrass
  );
  spindle.position.y = 0.012;
  vinylPlatter.add(vinylDisc, vinylGroove, marsLabel, labelDot, spindle);

  // Turntable tonearm + power LED
  const tonePivot = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.03, 0.04, 12), matBrass);
  tonePivot.position.set(-0.02, 1.06, -0.15);
  const toneRod = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.24, 8), matBrass);
  toneRod.position.set(-0.07, 1.075, -0.05);
  toneRod.rotation.x = Math.PI / 2;
  toneRod.rotation.z = 0.44;
  const deckLed = new THREE.Mesh(
    new THREE.SphereGeometry(0.014, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xf43f5e })
  );
  deckLed.position.set(-0.44, 1.045, 0.19);
  bsideGroup.add(tonePivot, toneRod, deckLed);

  // Iconic One Piece Straw Hat (right side of stand top)
  const strawHatGroup = new THREE.Group();
  strawHatGroup.position.set(0.32, 0.97, 0.03);
  strawHatGroup.rotation.z = -0.08;
  strawHatGroup.rotation.y = 0.25;
  const matStraw = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.78 });
  const matStrawDeep = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.75 });
  const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.255, 0.024, 28), matStraw);
  hatBrim.castShadow = true;
  const hatDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.145, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.54),
    matStrawDeep
  );
  hatDome.position.y = 0.008;
  hatDome.castShadow = true;
  const hatBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.147, 0.151, 0.044, 24),
    new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.55 })
  );
  hatBand.position.y = 0.032;
  strawHatGroup.add(hatBrim, hatDome, hatBand);
  bsideGroup.add(strawHatGroup);

  // JOJO Golden Spirit 5-Point Joestar Star Figurine (back-right corner of stand)
  const jojoGroup = new THREE.Group();
  jojoGroup.position.set(0.38, 0.96, -0.23);
  const jojoBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.105, 0.12, 0.05, 18),
    new THREE.MeshStandardMaterial({ color: 0x3b0764, roughness: 0.35, metalness: 0.45 })
  );
  jojoBase.position.y = 0.025;
  jojoBase.castShadow = true;
  const jojoHalo = new THREE.Mesh(
    new THREE.TorusGeometry(0.112, 0.01, 10, 28),
    new THREE.MeshBasicMaterial({ color: 0xc084fc })
  );
  jojoHalo.rotation.x = Math.PI / 2;
  jojoHalo.position.y = 0.052;

  const starShape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 0.115 : 0.048;
    const ang = (i * Math.PI) / 5 + Math.PI / 2;
    const sx = Math.cos(ang) * r;
    const sy = Math.sin(ang) * r;
    if (i === 0) starShape.moveTo(sx, sy);
    else starShape.lineTo(sx, sy);
  }
  starShape.closePath();
  const starGeo = new THREE.ExtrudeGeometry(starShape, {
    depth: 0.028,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2
  });
  starGeo.center();
  const jojoStar = new THREE.Mesh(
    starGeo,
    new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0x78350f,
      emissiveIntensity: 0.35,
      roughness: 0.22,
      metalness: 0.78
    })
  );
  jojoStar.position.y = 0.21;
  jojoStar.castShadow = true;
  jojoGroup.add(jojoBase, jojoHalo, jojoStar);
  bsideGroup.add(jojoGroup);

  const bsideHit = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 1.35, 0.95),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  bsideHit.position.set(-1.62, 0.78, 0.92);
  bsideHit.userData.station = 'bside';
  root.add(bsideHit);
  interactables.push(bsideHit);

  // ==================== LIGHTING & WEATHER MODES ====================
  const hemiLight = new THREE.HemisphereLight(0xfff5e4, 0x6b4f38, 1.15);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff0d4, 1.85);
  sunLight.position.set(-6.5, 7.5, 4.5);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(1024, 1024);
  sunLight.shadow.camera.near = 1;
  sunLight.shadow.camera.far = 22;
  const d = 5.5;
  sunLight.shadow.camera.left = -d;
  sunLight.shadow.camera.right = d;
  sunLight.shadow.camera.top = d;
  sunLight.shadow.camera.bottom = -d;
  sunLight.shadow.bias = -0.0008;
  scene.add(sunLight);

  const deskLampLight = new THREE.PointLight(0xffa94d, 0.5, 6.5, 1.6);
  deskLampLight.position.set(1.15, 2.12, -2.02);
  deskLampLight.castShadow = true;
  scene.add(deskLampLight);

  const screenGlowLight = new THREE.PointLight(0x2ee6a6, 0.35, 4.2);
  screenGlowLight.position.set(1.4, 3.0, -2.3);
  scene.add(screenGlowLight);

  function setMood(mode) {
    rainGroup.visible = mode === 'rain';
    if (mode === 'night') {
      hemiLight.intensity = 0.42;
      hemiLight.color.setHex(0x8fa8c8);
      sunLight.intensity = 0.28;
      sunLight.color.setHex(0x64748b);
      deskLampLight.intensity = 2.8;
      screenGlowLight.intensity = 0.85;
      matSkyGlass.color.setHex(0x0f172a);
    } else if (mode === 'rain') {
      hemiLight.intensity = 0.62;
      hemiLight.color.setHex(0xa5b4fc);
      sunLight.intensity = 0.52;
      sunLight.color.setHex(0x93c5fd);
      deskLampLight.intensity = 2.4;
      screenGlowLight.intensity = 0.75;
      matSkyGlass.color.setHex(0x1e3a5f);
    } else {
      // Sunny afternoon cafe
      hemiLight.intensity = 1.22;
      hemiLight.color.setHex(0xfff6e5);
      sunLight.intensity = 1.9;
      sunLight.color.setHex(0xffedd0);
      deskLampLight.intensity = 0.65;
      screenGlowLight.intensity = 0.25;
      matSkyGlass.color.setHex(0xffdfa8);
    }
  }

  // ==================== CAMERA PRESETS & ORBIT ====================
  const STATIONS = {
    overview: {
      target: new THREE.Vector3(0.05, 1.82, -1.08),
      radius: 10.65,
      azimuth: 0.36,
      polar: 1.08
    },
    arm: {
      label: '🦾 主业 · 芯片与具身',
      anchor: new THREE.Vector3(-1.45, 2.34, -1.15),
      target: new THREE.Vector3(-1.45, 1.82, -1.18),
      radius: 4.5,
      azimuth: 0.32,
      polar: 1.05
    },
    engine: {
      label: '🚀 第二引擎',
      anchor: new THREE.Vector3(1.48, 3.32, -2.65),
      target: new THREE.Vector3(1.35, 3.15, -2.5),
      radius: 4.4,
      azimuth: 0.14,
      polar: 1.32
    },
    led: {
      label: '📟 32×32 像素屏',
      anchor: new THREE.Vector3(0.22, 2.48, -1.95),
      target: new THREE.Vector3(0.22, 1.95, -1.9),
      radius: 3.6,
      azimuth: 0.12,
      polar: 1.25
    },
    arcade: {
      label: '🕹️ 1.1MB 游戏厅',
      anchor: new THREE.Vector3(1.98, 2.66, -1.5),
      target: new THREE.Vector3(1.95, 2.02, -1.45),
      radius: 3.9,
      azimuth: 0.36,
      polar: 1.18
    },
    notebook: {
      label: '📓 手记 & 成长',
      anchor: new THREE.Vector3(0.95, 2.02, -0.75),
      target: new THREE.Vector3(0.86, 1.66, -0.82),
      radius: 3.6,
      azimuth: 0.24,
      polar: 0.96
    },
    swarm: {
      label: '🌀 自组织涌现',
      anchor: new THREE.Vector3(-0.18, 2.05, -0.45),
      target: new THREE.Vector3(-0.18, 1.64, -0.58),
      radius: 3.1,
      azimuth: 0.20,
      polar: 0.84
    },
    badges: {
      label: '🪪 10+ 跑展 & 工具',
      anchor: new THREE.Vector3(-1.55, 3.28, -2.65),
      target: new THREE.Vector3(-1.48, 3.18, -2.5),
      radius: 4.3,
      azimuth: 0.18,
      polar: 1.32
    },
    bside: {
      label: '🎵 火星 · 海贼 · JOJO',
      anchor: new THREE.Vector3(-1.32, 1.56, 0.88),
      target: new THREE.Vector3(-1.58, 1.04, 0.90),
      radius: 3.3,
      azimuth: 0.38,
      polar: 1.02
    }
  };

  const camState = {
    curTarget: STATIONS.overview.target.clone(),
    goalTarget: STATIONS.overview.target.clone(),
    curRadius: STATIONS.overview.radius,
    goalRadius: STATIONS.overview.radius,
    curAzimuth: STATIONS.overview.azimuth,
    goalAzimuth: STATIONS.overview.azimuth,
    curPolar: STATIONS.overview.polar,
    goalPolar: STATIONS.overview.polar
  };

  let activeStationKey = 'overview';

  // Build crisp 2D projected HTML Hotspot Pins
  const pinEls = {};
  Object.entries(STATIONS).forEach(([key, cfg]) => {
    if (!cfg.label) return;
    const btn = document.createElement('button');
    btn.className = 'hotspot-pin';
    btn.dataset.station = key;
    btn.innerHTML = `<span>${cfg.label}</span>`;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      focusStation(key);
      if (onSelectStation) onSelectStation(key);
    });
    hotspotLayer.appendChild(btn);
    pinEls[key] = btn;
  });

  function focusStation(key) {
    const preset = STATIONS[key] || STATIONS.overview;
    activeStationKey = STATIONS[key] ? key : 'overview';
    camState.goalTarget.copy(preset.target);
    camState.goalRadius = preset.radius;
    camState.goalAzimuth = preset.azimuth;
    camState.goalPolar = preset.polar;

    Object.entries(pinEls).forEach(([k, el]) => {
      el.classList.toggle('active', k === activeStationKey);
    });
  }

  // ---------- POINTER ORBIT + CLICK RAYCAST ----------
  let isDragging = false;
  let dragMoved = false;
  let downX = 0;
  let downY = 0;
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  renderer.domElement.addEventListener('pointerdown', (e) => {
    isDragging = true;
    dragMoved = false;
    downX = e.clientX;
    downY = e.clientY;
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - downX;
    const dy = e.clientY - downY;
    if (Math.abs(dx) + Math.abs(dy) > 4) dragMoved = true;
    downX = e.clientX;
    downY = e.clientY;

    camState.goalAzimuth = THREE.MathUtils.clamp(camState.goalAzimuth - dx * 0.0065, -0.35, 0.92);
    camState.goalPolar = THREE.MathUtils.clamp(camState.goalPolar - dy * 0.0055, 0.72, 1.38);
  });

  window.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    if (!dragMoved && e.target === renderer.domElement) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactables, false);
      if (hits.length > 0) {
        const st = hits[0].object.userData.station;
        focusStation(st);
        if (onSelectStation) onSelectStation(st);
      }
    }
  });

  renderer.domElement.addEventListener('wheel', (e) => {
    e.preventDefault();
    camState.goalRadius = THREE.MathUtils.clamp(camState.goalRadius + e.deltaY * 0.004, 3.1, 10.6);
  }, { passive: false });

  // ---------- RESIZE ----------
  function resize() {
    const w = container.clientWidth || 600;
    const h = container.clientHeight || 460;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener('resize', resize);
  resize();

  // ---------- ANIMATION LOOP ----------
  const clock = new THREE.Clock();
  const projVec = new THREE.Vector3();

  function updateArcadeScreen(t) {
    arcCtx.fillStyle = '#09111f';
    arcCtx.fillRect(0, 0, 128, 96);

    // Grid
    arcCtx.strokeStyle = 'rgba(56,189,248,0.18)';
    arcCtx.lineWidth = 1;
    for (let x = 0; x < 128; x += 16) {
      arcCtx.beginPath(); arcCtx.moveTo(x, 0); arcCtx.lineTo(x, 96); arcCtx.stroke();
    }
    for (let y = 0; y < 96; y += 16) {
      arcCtx.beginPath(); arcCtx.moveTo(0, y); arcCtx.lineTo(128, y); arcCtx.stroke();
    }

    // Orbital laser beam
    const bx = 64 + Math.sin(t * 2.1) * 34;
    arcCtx.fillStyle = 'rgba(0, 240, 255, 0.75)';
    arcCtx.fillRect(bx - 3, 0, 6, 68);
    arcCtx.beginPath();
    arcCtx.arc(bx, 68, 9 + Math.sin(t * 9) * 3, 0, Math.PI * 2);
    arcCtx.fill();

    // Player mech dot
    arcCtx.fillStyle = '#f59e0b';
    arcCtx.fillRect(58, 54, 10, 10);

    arcCtx.fillStyle = '#e2e8f0';
    arcCtx.font = 'bold 10px monospace';
    arcCtx.fillText('SALTFALL 1.1M', 8, 14);
    arcTex.needsUpdate = true;
  }

  function animateArm(t) {
    // Smooth 6-second pick-and-place kinematic cycle
    const phase = (t % 6.0) / 6.0;
    let yaw = 0;
    let sh = 0.35;
    let el = 0.85;
    let holding = false;

    if (phase < 0.25) {
      // Reach to red cube on desk (+0.55 rad)
      const k = THREE.MathUtils.smoothstep(phase / 0.25, 0, 1);
      yaw = THREE.MathUtils.lerp(-0.9, 0.55, k);
      sh = THREE.MathUtils.lerp(0.25, 0.62, k);
      el = THREE.MathUtils.lerp(0.7, 1.05, k);
    } else if (phase < 0.5) {
      // Lift with red cube
      holding = true;
      const k = THREE.MathUtils.smoothstep((phase - 0.25) / 0.25, 0, 1);
      yaw = THREE.MathUtils.lerp(0.55, -1.05, k);
      sh = THREE.MathUtils.lerp(0.62, 0.22, Math.sin(k * Math.PI));
      el = THREE.MathUtils.lerp(1.05, 0.78, k);
    } else if (phase < 0.75) {
      // Drop into cardboard box (-1.05 rad)
      holding = phase < 0.64;
      const k = THREE.MathUtils.smoothstep((phase - 0.5) / 0.25, 0, 1);
      yaw = -1.05;
      sh = THREE.MathUtils.lerp(0.28, 0.52, Math.sin(k * Math.PI));
      el = 0.88;
    } else {
      // Return idle
      const k = THREE.MathUtils.smoothstep((phase - 0.75) / 0.25, 0, 1);
      yaw = THREE.MathUtils.lerp(-1.05, -0.9, k);
      sh = 0.25;
      el = 0.7;
    }

    armTurret.rotation.y = yaw;
    upperArmPivot.rotation.x = sh;
    forearmPivot.rotation.x = el;
    wristGroup.rotation.x = -(sh + el) + Math.PI * 0.5;

    redCubeHeld.visible = holding;
    redCubeOnTable.visible = !holding && (phase < 0.25 || phase > 0.72);
  }

  let frameCount = 0;
  function tick() {
    requestAnimationFrame(tick);
    const t = clock.getElapsedTime();
    frameCount++;

    animateArm(t);
    vinylPlatter.rotation.y -= 0.024;
    jojoStar.rotation.y += 0.018;
    jojoStar.position.y = 0.21 + Math.sin(t * 2.4) * 0.016;
    if (frameCount % 3 === 0) updateArcadeScreen(t);

    if (rainGroup.visible) {
      rainDrops.forEach(d => {
        d.position.y -= 0.065;
        if (d.position.y < 1.48) d.position.y = 3.72;
      });
    }

    // Smooth camera damping
    camState.curTarget.lerp(camState.goalTarget, 0.085);
    camState.curRadius = THREE.MathUtils.lerp(camState.curRadius, camState.goalRadius, 0.085);
    camState.curAzimuth = THREE.MathUtils.lerp(camState.curAzimuth, camState.goalAzimuth, 0.085);
    camState.curPolar = THREE.MathUtils.lerp(camState.curPolar, camState.goalPolar, 0.085);

    const sinP = Math.sin(camState.curPolar);
    camera.position.set(
      camState.curTarget.x + camState.curRadius * sinP * Math.sin(camState.curAzimuth),
      camState.curTarget.y + camState.curRadius * Math.cos(camState.curPolar),
      camState.curTarget.z + camState.curRadius * sinP * Math.cos(camState.curAzimuth)
    );
    camera.lookAt(camState.curTarget);

    renderer.render(scene, camera);

    // Update 2D projected hotspot pins
    const w = container.clientWidth;
    const h = container.clientHeight;
    Object.entries(pinEls).forEach(([key, el]) => {
      projVec.copy(STATIONS[key].anchor).project(camera);
      if (projVec.z > 1) {
        el.style.opacity = '0';
        return;
      }
      const sx = (projVec.x * 0.5 + 0.5) * w;
      const sy = (-projVec.y * 0.5 + 0.5) * h;
      el.style.opacity = '1';
      el.style.transform = `translate(-50%, -50%) translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`;
    });
  }

  tick();

  return {
    focusStation,
    setMood,
    refreshLedTexture: () => { ledTexture.needsUpdate = true; },
    refreshSwarmTexture: () => { swarmTexture.needsUpdate = true; },
    resize
  };
}
