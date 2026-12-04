import {DEFAULT_POSITIONS} from '../shared/caption-position.js';

const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

function wrapText(ctx, text, width) {
  const lines = [];
  for (const paragraph of text.split('\n')) {
    let line = '';
    for (const word of paragraph.trim().split(/\s+/)) {
      const candidate = line ? `${line} ${word}` : word;
      if (ctx.measureText(candidate).width <= width) { line = candidate; continue; }
      if (line) { lines.push(line); line = ''; }
      for (const char of word) {
        if (line && ctx.measureText(line + char).width > width) { lines.push(line); line = ''; }
        line += char;
      }
    }
    lines.push(line);
  }
  return lines;
}

// Draw exactly the same image in the editor, voting, results and PNG export.
export function drawMeme(canvas, image, meme) {
  canvas.width = image.naturalWidth || image.width;
  canvas.height = image.naturalHeight || image.height;
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  ctx.drawImage(image, 0, 0, w, h);
  for (const slot of ['top', 'bottom', 'third', 'fourth'].slice(0,meme.slots ?? 4)) {
    const text = meme[slot];
    if (!text || !text.trim()) continue;
    const position = meme[`${slot}Position`] || DEFAULT_POSITIONS[slot];
    let size = Math.min(w * .085, h * .12, w * 1.1 / Math.sqrt(Math.max(1, text.length) * 9));
    const padding = Math.min(w, h) * .035;
    const maxWidth = w - 2 * padding;
    let lines;
    do {
      ctx.font = `900 ${size}px Arial, sans-serif`;
      lines = wrapText(ctx, text, maxWidth);
      if (lines.length * size * 1.12 <= h * .45 || size <= 1) break;
      size *= .85;
    } while (true);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = size * .15;
    ctx.strokeStyle = '#111';
    ctx.fillStyle = '#fff';
    // Keep the entire text block within the image, even at extreme positions.
    const blockWidth = Math.min(maxWidth, Math.max(...lines.map(line => ctx.measureText(line).width)));
    const lineHeight = size * 1.12;
    const blockHeight = lines.length * lineHeight;
    const x = clamp(w * position.x / 100, padding + blockWidth / 2, w - padding - blockWidth / 2);
    const y = clamp(h * position.y / 100, padding + blockHeight / 2, h - padding - blockHeight / 2);
    lines.forEach((line, i) => {
      const firstStrong = line.match(/[\p{L}]/u)?.[0] || '';
      ctx.direction = /[\p{Script=Hebrew}\p{Script=Arabic}]/u.test(firstStrong) ? 'rtl' : 'ltr';
      const lineY = y + (i - (lines.length - 1) / 2) * lineHeight;
      ctx.strokeText(line, x, lineY, maxWidth);
      ctx.fillText(line, x, lineY, maxWidth);
    });
  }
}

export async function loadMemeImage(src) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}
