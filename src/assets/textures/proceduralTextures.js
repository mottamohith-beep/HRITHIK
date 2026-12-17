import * as THREE from 'three';

const textureCache = new Map();

/**
 * Generates a tileable procedural normal map for shimmering lake water ripples.
 */
export function getWaterNormalTexture() {
  if (textureCache.has('waterNormal')) return textureCache.get('waterNormal');

  const size = 256;
  const data = new Uint8Array(size * size * 4);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;

      const dx =
        Math.cos(u * 3 + Math.sin(v * 2)) * 0.45 +
        Math.cos(u * 7 - v * 5) * 0.25 +
        Math.sin(u * 11 + v * 9) * 0.12;
      const dy =
        Math.sin(v * 4 + Math.cos(u * 3)) * 0.45 +
        Math.sin(v * 6 + u * 5) * 0.25 +
        Math.cos(v * 13 - u * 7) * 0.12;

      const nx = THREE.MathUtils.clamp(dx * 0.32 + 0.5, 0, 1);
      const ny = THREE.MathUtils.clamp(dy * 0.32 + 0.5, 0, 1);

      const idx = (y * size + x) * 4;
      data[idx] = Math.floor(nx * 255);
      data[idx + 1] = Math.floor(ny * 255);
      data[idx + 2] = 240;
      data[idx + 3] = 255;
    }
  }

  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(14, 14);
  texture.needsUpdate = true;

  textureCache.set('waterNormal', texture);
  return texture;
}

/**
 * Generates a soft radial alpha sprite texture for procedural volumetric clouds.
 */
export function getSoftCloudTexture() {
  if (textureCache.has('softCloud')) return textureCache.get('softCloud');

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, size, size);

  const puffs = [
    { x: 0.5, y: 0.52, r: 0.42, a: 0.75 },
    { x: 0.36, y: 0.56, r: 0.3, a: 0.6 },
    { x: 0.65, y: 0.55, r: 0.31, a: 0.6 },
    { x: 0.48, y: 0.39, r: 0.28, a: 0.55 },
  ];

  for (const puff of puffs) {
    const cx = puff.x * size;
    const cy = puff.y * size;
    const radius = puff.r * size;
    const grad = ctx.createRadialGradient(cx, cy, radius * 0.08, cx, cy, radius);
    grad.addColorStop(0, `rgba(255, 252, 246, ${puff.a})`);
    grad.addColorStop(0.55, `rgba(255, 248, 238, ${puff.a * 0.45})`);
    grad.addColorStop(1, 'rgba(255, 248, 238, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;

  textureCache.set('softCloud', texture);
  return texture;
}

/**
 * Generates a subtle veined ivory/cream marble texture for palaces and platforms.
 */
export function getMarbleTexture(key = 'creamMarble', baseHex = '#F7EFE2', veinHex = '#DFC9A4') {
  if (textureCache.has(key)) return textureCache.get(key);

  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = veinHex;
  ctx.globalAlpha = 0.24;
  for (let i = 0; i < 24; i++) {
    ctx.lineWidth = 0.6 + (i % 3) * 0.65;
    ctx.beginPath();
    let x = (i * 47) % size;
    let y = 0;
    ctx.moveTo(x, y);
    while (y < size) {
      y += 24;
      x += Math.sin(y * 0.025 + i * 1.4) * 14;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;

  textureCache.set(key, texture);
  return texture;
}

/**
 * Generates ornate 3D signboard textures for MEHENDI, HALDI, and WEDDING stages.
 */
export function getSignboardTexture({
  title,
  subtitle,
  bgHex = '#F9F1E4',
  borderHex = '#C9A24D',
  accentHex = '#9E4B63',
  textHex = '#3B2316',
}) {
  const cacheKey = `sign_${title}_${bgHex}`;
  if (textureCache.has(cacheKey)) return textureCache.get(cacheKey);

  const w = 1024;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Rich background gradient
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, bgHex);
  grad.addColorStop(1, '#EFE1C9');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Outer & inner ornate borders
  ctx.strokeStyle = borderHex;
  ctx.lineWidth = 14;
  ctx.strokeRect(24, 24, w - 48, h - 48);

  ctx.lineWidth = 4;
  ctx.strokeRect(46, 46, w - 92, h - 92);

  // Corner lotus medallions
  const corners = [
    [68, 68],
    [w - 68, 68],
    [68, h - 68],
    [w - 68, h - 68],
  ];
  ctx.fillStyle = accentHex;
  for (const [cx, cy] of corners) {
    ctx.beginPath();
    ctx.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = borderHex;
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  // Top ornamental arch line
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(w * 0.28, 128);
  ctx.quadraticCurveTo(w * 0.5, 86, w * 0.72, 128);
  ctx.stroke();

  // Main title
  ctx.fillStyle = textHex;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '600 108px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(title, w / 2, h * 0.46);

  // Subtitle
  ctx.fillStyle = accentHex;
  ctx.font = '500 32px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(subtitle.toUpperCase(), w / 2, h * 0.69);

  // Bottom filigree divider
  ctx.strokeStyle = borderHex;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(w * 0.25, h * 0.8);
  ctx.lineTo(w * 0.75, h * 0.8);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;

  textureCache.set(cacheKey, texture);
  return texture;
}

/**
 * Generates the royal maroon & gold invitation card face texture.
 */
export function getInvitationCardTexture({
  coupleNames = 'Hrithik Shankar & Illa',
  dateText = 'December 18 – 20, 2026',
  venueText = 'The Floating Palace Pavilion, Lake Pichola, Udaipur',
} = {}) {
  const cacheKey = `invite_${coupleNames}_${dateText}`;
  if (textureCache.has(cacheKey)) return textureCache.get(cacheKey);

  const w = 1024;
  const h = 1440;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Deep royal maroon velvet gradient
  const bg = ctx.createRadialGradient(w / 2, h * 0.45, 90, w / 2, h / 2, h * 0.72);
  bg.addColorStop(0, '#6F1826');
  bg.addColorStop(0.55, '#530F1A');
  bg.addColorStop(1, '#31070E');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Gold foil border frames
  ctx.strokeStyle = '#DFBA67';
  ctx.lineWidth = 14;
  ctx.strokeRect(36, 36, w - 72, h - 72);

  ctx.strokeStyle = '#B88D38';
  ctx.lineWidth = 4;
  ctx.strokeRect(62, 62, w - 124, h - 124);

  // Ornate Mughal/Rajasthani scalloped top arch
  ctx.strokeStyle = '#E8CA7E';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(130, 310);
  ctx.quadraticCurveTo(150, 140, w / 2, 118);
  ctx.quadraticCurveTo(w - 150, 140, w - 130, 310);
  ctx.stroke();

  // Lotus crest mandala at top center
  ctx.save();
  ctx.translate(w / 2, 238);
  for (let i = 0; i < 12; i++) {
    ctx.rotate((Math.PI * 2) / 12);
    ctx.beginPath();
    ctx.ellipse(0, -34, 9, 26, 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#E8CA7E';
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(0, 0, 13, 0, Math.PI * 2);
  ctx.fillStyle = '#F5DF9D';
  ctx.fill();
  ctx.restore();

  // Typography
  ctx.textAlign = 'center';
  ctx.fillStyle = '#E8CA7E';
  ctx.font = '500 28px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('SHUBH VIVAH · ROYAL WEDDING INVITATION', w / 2, 365);

  ctx.fillStyle = '#F7EAD2';
  ctx.font = '400 34px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Together with their families, request the honour of your presence', w / 2, 455);

  // Couple Names
  ctx.fillStyle = '#F7DF9C';
  ctx.font = '600 94px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(coupleNames, w / 2, 610);

  // Ornamental Divider
  ctx.strokeStyle = '#DFBA67';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(w * 0.24, 690);
  ctx.lineTo(w * 0.76, 690);
  ctx.stroke();

  // Date & Time
  ctx.fillStyle = '#E8CA7E';
  ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('SAVE THE DATES', w / 2, 780);

  ctx.fillStyle = '#FFF7EA';
  ctx.font = '600 50px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(dateText, w / 2, 845);

  // Ceremonies summary
  ctx.fillStyle = '#ECD9B6';
  ctx.font = '400 30px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Mehendi · Haldi · Sangeet · Sacred Wedding Pheras', w / 2, 945);

  // Venue
  ctx.fillStyle = '#E8CA7E';
  ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('VENUE', w / 2, 1055);

  ctx.fillStyle = '#FFF7EA';
  ctx.font = '500 38px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(venueText, w / 2, 1115);

  // Bottom lotus & blessing
  ctx.fillStyle = '#DFBA67';
  ctx.font = 'italic 34px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('With blessings, love & eternal joy', w / 2, 1265);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;

  textureCache.set(cacheKey, texture);
  return texture;
}
