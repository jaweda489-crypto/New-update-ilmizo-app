/**
 * High-DPI Offline Emerald & Gold Islamic Status Card Generator (1080 x 1350 · 4:5)
 * Designed for 1-tap sharing to WhatsApp Status, Instagram Stories, and family chats.
 */

export interface IslamicStatusCardStat {
  label: string;
  value: string;
}

export interface IslamicStatusCardPayload {
  badge: string;
  title: string;
  arabic?: string;
  translit?: string;
  body: string;
  source: string;
  stats?: IslamicStatusCardStat[];
  fileNameSlug?: string;
}

export interface RenderedStatusCardResult {
  dataUrl: string;
  blob: Blob | null;
  fileName: string;
}

export function buildStatusCardShareText(payload: IslamicStatusCardPayload): string {
  const parts: string[] = [];
  parts.push(`✦ ${payload.title}`);
  if (payload.arabic) {
    parts.push('', payload.arabic);
  }
  if (payload.translit) {
    parts.push(payload.translit);
  }
  if (payload.body) {
    parts.push('', payload.body);
  }
  if (payload.stats && payload.stats.length > 0) {
    parts.push(
      '',
      payload.stats.map((s) => `${s.label}: ${s.value}`).join(' · ')
    );
  }
  if (payload.source) {
    parts.push('', `— ${payload.source}`);
  }
  parts.push('Shared via Ilmizo · Daily Quran, Salah & Kids Tarbiyah');
  return parts.join('\n');
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = words[0];

  for (let i = 1; i < words.length; i++) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
      if (lines.length >= maxLines - 1) {
        const remaining = [current, ...words.slice(i + 1)].join(' ');
        let clipped = remaining;
        while (clipped.length > 4 && ctx.measureText(`${clipped}…`).width > maxWidth) {
          clipped = clipped.slice(0, -1).trimEnd();
        }
        lines.push(clipped === remaining ? clipped : `${clipped}…`);
        return lines;
      }
    }
  }
  lines.push(current);
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawEightPointStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number
): void {
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const angle = (Math.PI / 8) * i - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

export async function renderIslamicStatusCardPng(
  payload: IslamicStatusCardPayload
): Promise<RenderedStatusCardResult> {
  const slug = (payload.fileNameSlug || payload.title || 'ilmizo-card')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 42);
  const fileName = `ilmizo-${slug || 'status-card'}.png`;

  if (typeof document === 'undefined') {
    return { dataUrl: '', blob: null, fileName };
  }

  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return { dataUrl: '', blob: null, fileName };
  }

  // 1. Deep Emerald Royal Background Gradient
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, '#051F12');
  bgGrad.addColorStop(0.48, '#0F4327');
  bgGrad.addColorStop(1, '#072214');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle top golden radial aura
  const glowGrad = ctx.createRadialGradient(width / 2, 260, 40, width / 2, 260, 560);
  glowGrad.addColorStop(0, 'rgba(245, 185, 53, 0.22)');
  glowGrad.addColorStop(1, 'rgba(245, 185, 53, 0)');
  ctx.fillStyle = glowGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle corner Islamic geometric stars
  ctx.save();
  ctx.strokeStyle = 'rgba(223, 185, 88, 0.16)';
  ctx.lineWidth = 2;
  const corners = [
    [110, 110],
    [width - 110, 110],
    [110, height - 110],
    [width - 110, height - 110],
  ];
  for (const [cx, cy] of corners) {
    drawEightPointStar(ctx, cx, cy, 46, 20);
    ctx.stroke();
  }
  ctx.restore();

  // Outer & Inner Gold Hairline Frames
  ctx.save();
  drawRoundedRect(ctx, 44, 44, width - 88, height - 88, 44);
  ctx.strokeStyle = 'rgba(223, 185, 88, 0.58)';
  ctx.lineWidth = 3;
  ctx.stroke();

  drawRoundedRect(ctx, 62, 62, width - 124, height - 124, 34);
  ctx.strokeStyle = 'rgba(223, 185, 88, 0.24)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  let y = 148;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Top Badge Pill
  const badgeText = payload.badge.toUpperCase();
  ctx.font = '700 26px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const badgeW = Math.min(width - 200, ctx.measureText(badgeText).width + 68);
  drawRoundedRect(ctx, (width - badgeW) / 2, y - 30, badgeW, 60, 30);
  ctx.fillStyle = 'rgba(245, 185, 53, 0.16)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(253, 230, 138, 0.58)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#FDE68A';
  ctx.fillText(badgeText, width / 2, y + 1);
  y += 96;

  // Title
  ctx.font = '800 44px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillStyle = '#FFFFFF';
  const titleLines = wrapLines(ctx, payload.title, width - 200, 2);
  for (const line of titleLines) {
    ctx.fillText(line, width / 2, y);
    y += 56;
  }

  // Decorative Gold Divider
  y += 14;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 110, y);
  ctx.lineTo(width / 2 + 110, y);
  ctx.strokeStyle = 'rgba(245, 185, 53, 0.65)';
  ctx.lineWidth = 3;
  ctx.stroke();
  y += 54;

  // Center Elevated Glass Panel for Arabic / Meaning / Stats
  const panelX = 96;
  const panelW = width - 192;
  const panelTop = y;
  const panelBottom = height - 210;
  const panelH = Math.max(460, panelBottom - panelTop);

  drawRoundedRect(ctx, panelX, panelTop, panelW, panelH, 36);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.065)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(223, 185, 88, 0.32)';
  ctx.lineWidth = 2;
  ctx.stroke();

  let innerY = panelTop + 78;

  // Arabic Script Block
  if (payload.arabic) {
    ctx.save();
    ctx.direction = 'rtl';
    ctx.font = '700 54px "Amiri", "Scheherazade New", "Traditional Arabic", serif';
    ctx.fillStyle = '#FFFFFF';
    const arabicLines = wrapLines(ctx, payload.arabic, panelW - 92, 4);
    for (const line of arabicLines) {
      ctx.fillText(line, width / 2, innerY);
      innerY += 84;
    }
    ctx.restore();
    innerY += 12;
  }

  // Transliteration
  if (payload.translit) {
    ctx.font = 'italic 600 28px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillStyle = '#FDE68A';
    const translitLines = wrapLines(ctx, payload.translit, panelW - 96, 3);
    for (const line of translitLines) {
      ctx.fillText(line, width / 2, innerY);
      innerY += 40;
    }
    innerY += 18;
  }

  // Translation / Practical Takeaway / Spiritual Tip
  ctx.font = '600 32px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillStyle = '#ECFDF5';
  const bodyLines = wrapLines(ctx, payload.body, panelW - 96, 5);
  for (const line of bodyLines) {
    ctx.fillText(line, width / 2, innerY);
    innerY += 46;
  }

  // Optional 3-Metric Strip (e.g., Salah Focus Streak Stats)
  if (payload.stats && payload.stats.length > 0) {
    const count = Math.min(3, payload.stats.length);
    const gap = 20;
    const boxW = (panelW - 88 - gap * (count - 1)) / count;
    const boxH = 114;
    const boxY = Math.min(panelBottom - 196, innerY + 28);
    const startX = panelX + 44;

    for (let i = 0; i < count; i++) {
      const stat = payload.stats[i];
      const bx = startX + i * (boxW + gap);
      drawRoundedRect(ctx, bx, boxY, boxW, boxH, 22);
      ctx.fillStyle = 'rgba(6, 35, 20, 0.72)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(245, 185, 53, 0.45)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.font = '900 40px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillStyle = '#FDE68A';
      ctx.fillText(stat.value, bx + boxW / 2, boxY + 44);

      ctx.font = '700 22px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillStyle = '#A7F3D0';
      ctx.fillText(stat.label, bx + boxW / 2, boxY + 84);
    }
  }

  // Source Citation Pill near bottom of center card
  if (payload.source) {
    ctx.font = '700 24px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillStyle = '#BBF7D0';
    const sourceLines = wrapLines(ctx, payload.source, panelW - 88, 1);
    if (sourceLines[0]) {
      ctx.fillText(sourceLines[0], width / 2, panelBottom - 44);
    }
  }

  // Bottom Brand Attribution Watermark
  ctx.font = '800 30px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillStyle = '#FDE68A';
  ctx.fillText('✦  ILMIZO  ✦', width / 2, height - 134);

  ctx.font = '600 23px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillStyle = 'rgba(209, 250, 229, 0.85)';
  ctx.fillText('Daily Quran, Salah Khushu & Kids Tarbiyah', width / 2, height - 92);

  const dataUrl = canvas.toDataURL('image/png');
  const blob = await new Promise<Blob | null>((resolve) => {
    try {
      canvas.toBlob((b) => resolve(b), 'image/png', 1);
    } catch {
      resolve(null);
    }
  });

  return { dataUrl, blob, fileName };
}

export function downloadStatusCardPng(dataUrl: string, fileName: string): boolean {
  if (typeof document === 'undefined' || !dataUrl) return false;
  try {
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch {
    return false;
  }
}

export async function shareStatusCardNativeOrDownload(
  payload: IslamicStatusCardPayload,
  rendered: RenderedStatusCardResult
): Promise<'shared_image' | 'shared_text' | 'downloaded' | 'copied'> {
  const shareText = buildStatusCardShareText(payload);

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    if (rendered.blob && typeof File !== 'undefined') {
      try {
        const file = new File([rendered.blob], rendered.fileName, { type: 'image/png' });
        const nav = navigator as Navigator & {
          canShare?: (data: { files?: File[]; title?: string; text?: string }) => boolean;
        };
        if (!nav.canShare || nav.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: payload.title,
            text: shareText,
          });
          return 'shared_image';
        }
      } catch (err) {
        if ((err as { name?: string })?.name === 'AbortError') {
          return 'shared_image';
        }
      }
    }

    try {
      await navigator.share({
        title: payload.title,
        text: shareText,
      });
      return 'shared_text';
    } catch (err) {
      if ((err as { name?: string })?.name === 'AbortError') {
        return 'shared_text';
      }
    }
  }

  if (downloadStatusCardPng(rendered.dataUrl, rendered.fileName)) {
    return 'downloaded';
  }

  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(shareText);
  }
  return 'copied';
}
