import { getPresetById } from '../data/geometryPresets';

/**
 * Exports the JSXGraph SVG inside `containerEl` to a crisp 2x PNG download.
 */
export async function exportBoardToPng(containerEl, isDark, filename = 'xuong-hinh-hoc.png') {
  if (!containerEl) return false;
  const svg = containerEl.querySelector('svg');
  if (!svg) return false;

  const rect = svg.getBoundingClientRect();
  const width = Math.max(800, Math.round(rect.width));
  const height = Math.max(540, Math.round(rect.height));

  const cloned = svg.cloneNode(true);
  cloned.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  cloned.setAttribute('width', String(width));
  cloned.setAttribute('height', String(height));

  const svgData = new XMLSerializer().serializeToString(cloned);
  const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = url;
    });

    const scale = 2;
    const canvas = document.createElement('canvas');
    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    ctx.scale(scale, scale);
    ctx.fillStyle = isDark ? '#0D1512' : '#FDFCF8';
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);

    // Subtle watermark
    ctx.font = '600 11px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillStyle = isDark ? 'rgba(148, 163, 184, 0.55)' : 'rgba(71, 85, 105, 0.55)';
    ctx.fillText('Vào 10 Chuyên Toán Hub — Xưởng Hình học', 14, height - 12);

    const pngUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = pngUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    return true;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function buildGeoGebraScript(activePresetId, userGgbLines = []) {
  const lines = [];
  if (activePresetId) {
    const preset = getPresetById(activePresetId);
    if (preset?.geogebraCommands?.length) {
      lines.push(`// ${preset.title}`);
      lines.push(...preset.geogebraCommands);
    }
  }
  if (userGgbLines.length > 0) {
    if (lines.length > 0) lines.push('');
    lines.push('// Đối tượng tự dựng thêm');
    lines.push(...userGgbLines);
  }
  return lines.join('\n');
}
