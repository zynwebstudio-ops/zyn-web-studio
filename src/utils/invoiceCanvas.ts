import { STUDIO_INFO, SavedInvoice, getDisplayInvoiceStatus } from '../data/studioData';

export function calculateRemaining(invoice: SavedInvoice): number {
  const total = Number(invoice.totalAmount) || 0;
  const discount = Number(invoice.discount) || 0;
  const advance = Number(invoice.advancePaid) || 0;
  return Math.max(0, total - discount - advance);
}

export function formatRs(amount: number): string {
  const num = Number(amount) || 0;
  return num.toLocaleString('en-PK');
}

export function buildInvoiceWhatsAppMessage(invoice: SavedInvoice): string {
  const remaining = calculateRemaining(invoice);
  const displayStatus = getDisplayInvoiceStatus(invoice.status);
  const lines = [
    `*ZYN WEB STUDIO — INVOICE*`,
    `Status: ${displayStatus}`,
    `Invoice #: ${invoice.invoiceNumber || '—'}`,
    `Date: ${invoice.date || '—'}`,
    ``,
    `*CLIENT DETAILS*`,
    `Client Name: ${invoice.clientName || '—'}`,
    invoice.businessName ? `Business Name: ${invoice.businessName}` : null,
    invoice.phone ? `Phone / WhatsApp: ${invoice.phone}` : null,
    invoice.address ? `Address: ${invoice.address}` : null,
    ``,
    `*ORDER DETAILS*`,
    `Website Package: ${invoice.websitePackage || '—'}`,
    invoice.extraServices ? `Extra Services: ${invoice.extraServices}` : null,
    invoice.domain ? `Domain: ${invoice.domain}` : null,
    invoice.deliveryDate ? `Delivery Date: ${invoice.deliveryDate}` : null,
    ``,
    `*PAYMENT SUMMARY*`,
    `Total Amount: Rs. ${formatRs(invoice.totalAmount)}`,
    `Discount: Rs. ${formatRs(invoice.discount)}`,
    `Advance Paid: Rs. ${formatRs(invoice.advancePaid)}`,
    `*Remaining Balance: Rs. ${formatRs(remaining)}*`,
    invoice.notes ? `Notes: ${invoice.notes}` : null,
    ``,
    `*PAYMENT METHOD*`,
    `JazzCash: ${invoice.jazzCash}`,
    `Easypaisa: ${invoice.easypaisa}`,
    `WhatsApp: ${invoice.whatsappContact}`,
    ``,
    `Thank you for choosing ZYN WEB STUDIO. We appreciate your business.`,
  ];

  return lines.filter((line): line is string => line !== null).join('\n');
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number
) {
  const words = text.replace(/\r/g, '').split(/\s+/);
  let line = '';
  let linesDrawn = 0;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && line) {
      ctx.fillText(line, x, y + linesDrawn * lineHeight);
      linesDrawn += 1;
      line = words[i];
      if (linesDrawn >= maxLines - 1) break;
    } else {
      line = testLine;
    }
  }
  if (line && linesDrawn < maxLines) {
    ctx.fillText(line, x, y + linesDrawn * lineHeight);
  }
}

function drawDottedLine(
  ctx: CanvasRenderingContext2D,
  x1: number,
  x2: number,
  y: number,
  color = '#CBD5E1'
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.setLineDash([3, 5]);
  ctx.beginPath();
  ctx.moveTo(x1, y);
  ctx.lineTo(x2, y);
  ctx.stroke();
  ctx.restore();
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawSectionHeading(
  ctx: CanvasRenderingContext2D,
  label: string,
  x: number,
  y: number,
  rightEdge: number
) {
  ctx.fillStyle = '#0077E6';
  ctx.fillRect(x, y, 8, 34);
  ctx.font = 'bold 28px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillStyle = '#0077E6';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 22, y + 18);

  const textWidth = ctx.measureText(label).width;
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 42 + textWidth, y + 18);
  ctx.lineTo(rightEdge, y + 18);
  ctx.stroke();
}

function drawLabeledField(
  ctx: CanvasRenderingContext2D,
  label: string,
  value: string,
  x: number,
  y: number,
  width: number
) {
  ctx.font = '600 22px "DM Sans", Arial, sans-serif';
  ctx.fillStyle = '#0F172A';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(label, x, y);
  const labelW = ctx.measureText(label).width;
  const lineStart = x + labelW + 14;
  const lineEnd = x + width;
  drawDottedLine(ctx, lineStart, lineEnd, y + 6, '#CBD5E1');
  if (value) {
    ctx.font = '600 22px "DM Sans", Arial, sans-serif';
    ctx.fillStyle = '#1E293B';
    const maxValW = lineEnd - lineStart - 4;
    let display = value;
    while (ctx.measureText(display).width > maxValW && display.length > 3) {
      display = `${display.slice(0, -4)}…`;
    }
    ctx.fillText(display, lineStart + 6, y);
  }
}

export async function renderInvoiceCanvas(invoice: SavedInvoice): Promise<HTMLCanvasElement> {
  const W = 1080;
  const H = 1920;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  // Background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, H);

  // Subtle top blue gradient header matching attached invoice
  const headerH = 260;
  const headerGrad = ctx.createLinearGradient(0, 0, W, headerH);
  headerGrad.addColorStop(0, '#0071E3');
  headerGrad.addColorStop(1, '#0084F8');
  ctx.fillStyle = headerGrad;
  ctx.fillRect(0, 0, W, headerH);

  // Studio circular logo
  const logoImg = await loadImage(STUDIO_INFO.logoPath);
  const logoX = 48;
  const logoY = 58;
  const logoSize = 144;
  ctx.save();
  ctx.beginPath();
  ctx.arc(logoX + logoSize / 2, logoY + logoSize / 2, logoSize / 2, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(logoX, logoY, logoSize, logoSize);
  if (logoImg) {
    ctx.drawImage(logoImg, logoX, logoY, logoSize, logoSize);
  }
  ctx.restore();

  // Subtle blue ring around logo
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(logoX + logoSize / 2, logoY + logoSize / 2, logoSize / 2 + 2, 0, Math.PI * 2);
  ctx.stroke();

  // Brand name & subtitle
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 46px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText('ZYN WEB STUDIO', 222, 118);

  ctx.font = '400 22px "DM Sans", Arial, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.fillText(invoice.studioSubtitle || 'Professional Website Services - Jhelum', 222, 158);

  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fillRect(222, 180, 76, 3);

  // Right side INVOICE title, status badge, # and DATE
  const displayStatus = getDisplayInvoiceStatus(invoice.status);
  const isFullyPaid = displayStatus === 'FULLY PAID';
  ctx.textAlign = 'right';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 66px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText('INVOICE', W - 48, 92);

  // Crisp Status pill badge
  const statusText = `Status: ${displayStatus}`;
  ctx.font = '700 20px "DM Sans", Arial, sans-serif';
  const stWidth = ctx.measureText(statusText).width + 34;
  const stX = W - 48 - stWidth;
  const stY = 108;
  const stH = 38;
  drawRoundedRect(ctx, stX, stY, stWidth, stH, 19);
  ctx.fillStyle = isFullyPaid ? '#16A34A' : '#D97706';
  ctx.fill();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(statusText, stX + stWidth / 2, stY + stH / 2 + 1);

  ctx.textAlign = 'right';
  ctx.textBaseline = 'alphabetic';
  ctx.font = '600 23px "DM Sans", Arial, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.fillText(`INVOICE #  ${invoice.invoiceNumber || '_________'}`, W - 48, 184);
  ctx.fillText(`DATE:  ${invoice.date || '___ / ___ / _____'}`, W - 48, 222);
  ctx.textAlign = 'left';

  const padX = 48;
  const contentW = W - padX * 2;
  const rightEdge = W - padX;

  // SECTION 1: CLIENT DETAILS
  let y = 318;
  drawSectionHeading(ctx, 'CLIENT DETAILS', padX, y, rightEdge);

  const box1Y = y + 60;
  const box1H = 224;
  drawRoundedRect(ctx, padX, box1Y, contentW, box1H, 18);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.stroke();

  const colW = (contentW - 108) / 2;
  const col1X = padX + 34;
  const col2X = col1X + colW + 40;
  drawLabeledField(ctx, 'Client Name:', invoice.clientName, col1X, box1Y + 82, colW);
  drawLabeledField(ctx, 'Business Name:', invoice.businessName, col2X, box1Y + 82, colW);
  drawLabeledField(ctx, 'Phone / WhatsApp:', invoice.phone, col1X, box1Y + 162, colW);
  drawLabeledField(ctx, 'Address:', invoice.address, col2X, box1Y + 162, colW);

  // SECTION 2: ORDER DETAILS
  y = box1Y + box1H + 54;
  drawSectionHeading(ctx, 'ORDER DETAILS', padX, y, rightEdge);

  const box2Y = y + 60;
  const box2H = 224;
  drawRoundedRect(ctx, padX, box2Y, contentW, box2H, 18);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.stroke();

  drawLabeledField(ctx, 'Website Package:', invoice.websitePackage, col1X, box2Y + 82, colW);
  drawLabeledField(ctx, 'Extra Services:', invoice.extraServices, col2X, box2Y + 82, colW);
  drawLabeledField(ctx, 'Domain:', invoice.domain, col1X, box2Y + 162, colW);
  drawLabeledField(ctx, 'Delivery Date:', invoice.deliveryDate, col2X, box2Y + 162, colW);

  // SECTION 3: PAYMENT SUMMARY
  y = box2Y + box2H + 54;
  drawSectionHeading(ctx, 'PAYMENT SUMMARY', padX, y, rightEdge);

  const box3Y = y + 60;
  const box3H = 330;
  drawRoundedRect(ctx, padX, box3Y, contentW, box3H, 18);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.stroke();

  const splitX = padX + 566;
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(splitX, box3Y + 24);
  ctx.lineTo(splitX, box3Y + box3H - 24);
  ctx.stroke();

  const remaining = calculateRemaining(invoice);
  const sumRows = [
    { label: 'Total Amount:', value: formatRs(invoice.totalAmount), highlight: false },
    { label: 'Discount:', value: formatRs(invoice.discount), highlight: false },
    { label: 'Advance Paid:', value: formatRs(invoice.advancePaid), highlight: false },
    { label: 'Remaining Balance:', value: formatRs(remaining), highlight: true },
  ];

  sumRows.forEach((row, idx) => {
    const ry = box3Y + 72 + idx * 72;
    if (row.highlight) {
      drawRoundedRect(ctx, padX + 20, ry - 40, splitX - padX - 42, 62, 12);
      ctx.fillStyle = '#EAF2FB';
      ctx.fill();
    }
    ctx.font = row.highlight
      ? 'bold 23px "DM Sans", Arial, sans-serif'
      : '600 23px "DM Sans", Arial, sans-serif';
    ctx.fillStyle = '#0F172A';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(row.label, padX + 34, ry);

    ctx.font = row.highlight
      ? 'bold 23px "DM Sans", Arial, sans-serif'
      : '600 23px "DM Sans", Arial, sans-serif';
    ctx.fillText('Rs.', padX + 292, ry);

    drawDottedLine(ctx, padX + 342, splitX - 36, ry + 6, row.highlight ? '#94A3B8' : '#CBD5E1');
    ctx.textAlign = 'right';
    ctx.fillStyle = row.highlight ? '#0056B3' : '#0F172A';
    ctx.fillText(row.value, splitX - 40, ry);
    ctx.textAlign = 'left';
  });

  // Notes dashed box
  const notesX = splitX + 24;
  const notesY = box3Y + 26;
  const notesW = rightEdge - notesX - 24;
  const notesH = box3H - 52;
  ctx.save();
  drawRoundedRect(ctx, notesX, notesY, notesW, notesH, 12);
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 6]);
  ctx.stroke();
  ctx.restore();

  ctx.font = '600 20px "DM Sans", Arial, sans-serif';
  ctx.fillStyle = '#64748B';
  ctx.fillText('Notes:', notesX + 18, notesY + 36);
  if (invoice.notes.trim()) {
    ctx.font = '400 18px "DM Sans", Arial, sans-serif';
    ctx.fillStyle = '#334155';
    wrapText(ctx, invoice.notes.trim(), notesX + 18, notesY + 68, notesW - 36, 25, 8);
  }

  // SECTION 4: PAYMENT METHOD
  const pmY = box3Y + box3H + 46;
  const pmH = 332;
  drawRoundedRect(ctx, padX, pmY, contentW, pmH, 18);
  ctx.fillStyle = '#EAF2FB';
  ctx.fill();

  const drawBadgeIcon = (cx: number, cy: number, kind: 'wallet' | 'phone' | 'wa') => {
    ctx.fillStyle = '#0077E6';
    ctx.beginPath();
    ctx.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.fillStyle = '#FFFFFF';
    ctx.lineWidth = 2.6;
    if (kind === 'wallet') {
      drawRoundedRect(ctx, cx - 11, cy - 8, 22, 16, 3);
      ctx.stroke();
      ctx.fillRect(cx + 2, cy - 2, 7, 4);
    } else if (kind === 'phone') {
      drawRoundedRect(ctx, cx - 7, cy - 11, 14, 22, 3);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy + 7, 1.4, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(cx, cy - 1, 10, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 5, cy + 8);
      ctx.lineTo(cx - 10, cy + 12);
      ctx.lineTo(cx - 1, cy + 9);
      ctx.stroke();
    }
  };

  drawBadgeIcon(padX + 46, pmY + 50, 'wallet');
  ctx.font = 'bold 28px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillStyle = '#0F172A';
  ctx.textBaseline = 'middle';
  ctx.fillText('PAYMENT METHOD', padX + 86, pmY + 51);

  const pmRows: Array<{ label: string; value: string; icon: 'phone' | 'wa' }> = [
    { label: 'JazzCash:', value: invoice.jazzCash, icon: 'phone' },
    { label: 'Easypaisa:', value: invoice.easypaisa, icon: 'phone' },
    { label: 'WhatsApp:', value: invoice.whatsappContact, icon: 'wa' },
  ];

  pmRows.forEach((row, idx) => {
    const ry = pmY + 126 + idx * 78;
    ctx.strokeStyle = 'rgba(15,23,42,0.08)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padX + 26, ry - 40);
    ctx.lineTo(rightEdge - 26, ry - 40);
    ctx.stroke();

    drawBadgeIcon(padX + 46, ry, row.icon);
    ctx.font = 'bold 24px "DM Sans", Arial, sans-serif';
    ctx.fillStyle = '#0F172A';
    ctx.fillText(row.label, padX + 88, ry + 1);

    const lw = ctx.measureText(row.label).width;
    ctx.font = '500 24px "DM Sans", Arial, sans-serif';
    ctx.fillStyle = '#1E293B';
    ctx.fillText(row.value, padX + 104 + lw, ry + 1);
  });

  // Footer Blue Bar
  const footH = 92;
  const footY = H - footH;
  ctx.fillStyle = '#0077E6';
  ctx.fillRect(0, footY, W, footH);

  ctx.textBaseline = 'middle';
  const part1 = 'Thank you for choosing ';
  const part2 = 'ZYN WEB STUDIO';
  const part3 = '. We appreciate your business.';
  ctx.font = '500 24px "Plus Jakarta Sans", Arial, sans-serif';
  const w1 = ctx.measureText(part1).width;
  const w3 = ctx.measureText(part3).width;
  ctx.font = '800 24px "Plus Jakarta Sans", Arial, sans-serif';
  const w2 = ctx.measureText(part2).width;
  const totalTW = w1 + w2 + w3;
  const startTX = (W - totalTW) / 2;

  ctx.textAlign = 'left';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '500 24px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText(part1, startTX, footY + footH / 2);
  ctx.font = '800 24px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText(part2, startTX + w1, footY + footH / 2);
  ctx.font = '500 24px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText(part3, startTX + w1 + w2, footY + footH / 2);

  return canvas;
}

export async function downloadInvoicePng(invoice: SavedInvoice): Promise<void> {
  const canvas = await renderInvoiceCanvas(invoice);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) return;
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeNum = (invoice.invoiceNumber || 'Invoice').replace(/[^a-zA-Z0-9-_]/g, '');
  link.href = url;
  link.download = `ZYN-Invoice-${safeNum}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function shareInvoiceImage(invoice: SavedInvoice): Promise<'shared' | 'downloaded'> {
  const canvas = await renderInvoiceCanvas(invoice);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) {
    return 'downloaded';
  }
  const safeNum = (invoice.invoiceNumber || 'Invoice').replace(/[^a-zA-Z0-9-_]/g, '');
  const file = new File([blob], `ZYN-Invoice-${safeNum}.png`, { type: 'image/png' });

  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({
        title: `ZYN WEB STUDIO Invoice ${invoice.invoiceNumber}`,
        text: buildInvoiceWhatsAppMessage(invoice),
        files: [file],
      });
      return 'shared';
    } catch {
      // User cancelled or share failed; fall back to download
    }
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `ZYN-Invoice-${safeNum}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  return 'downloaded';
}
