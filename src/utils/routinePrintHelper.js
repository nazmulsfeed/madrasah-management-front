import { getMadrasahPrintStyles, getMadrasahHeaderHtml } from './madrasahPrintUtils.js';
import { formatDateDDMMYYYY, toBnNumber } from './helpers.js';

const BN_DAYS = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];

const CLASS_HIERARCHY_ORDER = {
  'প্লে': 1,
  'play': 1,
  'প্লে গ্রুপ': 1,
  'নার্সারি': 2,
  'nursery': 2,
  'কেজি': 3,
  'kg': 3,
  'প্রথম': 4,
  '১ম': 4,
  'প্রথম শ্রেণি': 4,
  'class 1': 4,
  'দ্বিতিয়': 5,
  '২য়': 5,
  'দ্বিতিয় শ্রেণি': 5,
  'class 2': 5,
  'তৃতিয়': 6,
  '৩য়': 6,
  'তৃতিয় শ্রেণি': 6,
  'class 3': 6,
  'চতুর্থ': 7,
  '৪র্থ': 7,
  'চতুর্থ শ্রেণি': 7,
  'class 4': 7,
  'পঞ্চম': 8,
  '৫ম': 8,
  'পঞ্চম শ্রেণি': 8,
  'class 5': 8,
  'ষষ্ঠ': 9,
  '৬ষ্ঠ': 9,
  'ষষ্ঠ শ্রেণি': 9,
  'class 6': 9,
  'সপ্তম': 10,
  '৭ম': 10,
  'সপ্তম শ্রেণি': 10,
  'class 7': 10,
  'অষ্টম': 11,
  '৮ম': 11,
  'অষ্টম শ্রেণি': 11,
  'class 8': 11,
  'নবম': 12,
  '৯ম': 12,
  'নবম শ্রেণি': 12,
  'class 9': 12,
  'দশম': 13,
  '১০ম': 13,
  'দশম শ্রেণি': 13,
  'class 10': 13,
  'নুরানি': 14,
  'নুরানি বিভাগ': 14,
  'noorani': 14,
  'মক্তব': 15,
  'মক্তব বিভাগ': 15,
  'maktab': 15,
  'নাজেরা': 16,
  'নাজেরা বিভাগ': 16,
  'nazera': 16,
  'হিফজ': 17,
  'হেফজ': 17,
  'হিফজ বিভাগ': 17,
  'হেফজ বিভাগ': 17,
  'hifz': 17,
  'উর্দু': 18,
  'উর্দু জামাত': 18,
  'urdu': 18,
  'খুসুসি': 19,
  'খুসুসি জামাত': 19,
  'khususi': 19,
  'তাইসির': 20,
  'তাইসির জামাত': 20,
  'তাইসীর জামাত': 20,
  'taisir': 20,
  'মিযান': 21,
  'মিযান মুনশায়িব': 21,
  'মিযান মুনশায়িব জামাত': 21,
  'মিযান মুনশায়েব জামাত': 21,
  'মীযান জামাত': 21,
  'mizan': 21,
  'নাহবেমীর': 22,
  'নাহবেমীর জামাত': 22,
  'হেদায়াতুন্নাহু': 23,
  'হেদায়াতুন্নাহু জামাত': 23,
  'কাফিয়া': 24,
  'কাফিয়া জামাত': 24,
  'শরহে জামি': 25,
  'শরহে জামি জামাত': 25,
  'শরহে বেকায়া': 26,
  'শরহে বেকায়া জামাত': 26,
  'জালালাইন': 27,
  'জালালাইন জামাত': 27,
  'মিশকাত': 28,
  'মিশকাত জামাত': 28,
  'দাওরায়ে হাদিস': 29,
  'দাওরায়ে হাদিস জামাত (তাকমিল)': 29,
  'ইফতা': 30,
  'ইফতা জামাত': 30,
};

function normalizeClassKey(name) {
  return String(name || '')
    .normalize('NFC')
    .trim()
    .toLowerCase()
    .replace(/য়/g, 'য়')
    .replace(/ী/g, 'ি')
    .replace(/ূ/g, 'ু')
    .replace(/\s+/g, ' ');
}

export function getClassHierarchyOrder(name) {
  const key = normalizeClassKey(name);
  if (!key) return 999;
  if (CLASS_HIERARCHY_ORDER[key] !== undefined) return CLASS_HIERARCHY_ORDER[key];
  for (const [pattern, rank] of Object.entries(CLASS_HIERARCHY_ORDER)) {
    if (key.startsWith(`${pattern} `) || key.includes(pattern)) {
      return rank;
    }
  }
  return 999;
}

export function sortClassesByHierarchy(classes = []) {
  return [...(classes || [])].sort((a, b) => {
    const rankA = getClassHierarchyOrder(a?.name || a?.className);
    const rankB = getClassHierarchyOrder(b?.name || b?.className);
    if (rankA !== rankB) return rankA - rankB;
    const explicitA = Number(a?.order);
    const explicitB = Number(b?.order);
    if (Number.isFinite(explicitA) && Number.isFinite(explicitB) && explicitA !== explicitB) {
      return explicitA - explicitB;
    }
    return String(a?.name || a?.className || '').localeCompare(String(b?.name || b?.className || ''), 'bn');
  });
}

export function sortMatrixRowsByClassOrder(rows = []) {
  return [...(rows || [])].sort((a, b) => {
    const rankA = getClassHierarchyOrder(a?.className || a?.name);
    const rankB = getClassHierarchyOrder(b?.className || b?.name);
    return rankA - rankB;
  });
}

export function scaleRem(base, scale = 1) {
  const safe = typeof scale === 'number' && scale > 0 ? scale : 1;
  return `${(parseFloat(base) * safe).toFixed(3)}rem`;
}

export function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getBnDayFromIso(isoDate) {
  if (!isoDate) return '';
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return '';
  return BN_DAYS[d.getDay()];
}

function formatBnShortDate(isoDate) {
  if (!isoDate) return '';
  const parts = String(isoDate).split('-');
  if (parts.length !== 3) return isoDate;
  const [yyyy, mm, dd] = parts;
  return toBnNumber(`${dd}/${mm}/${yyyy.slice(-2)}`);
}

/**
 * Generates clean HTML for Class Routine (Matrix)
 */
export function buildClassRoutineBodyHtml(matrix, defaultOrgName = 'আন্-নূর ইসলামিক একাডেমি') {
  const title = matrix.title || 'সম্মিলিত ক্লাস রুটিন';
  const startTime = matrix.startTime || 'ক্লাস শুরু : সকাল ৮:৩০ টা।';
  const footerNote = matrix.footerNote || '';
  const sigRole = matrix.signatureRole || 'প্রধান শিক্ষক,';
  const sigName = matrix.signatureName || '';
  const sigOrg = matrix.signatureOrg || defaultOrgName;

  const headerCols = (matrix.columns || [])
    .map((col) => {
      const top = col.label || 'পিরিয়ড';
      const sub = col.subLabel || '';
      return `<th><div>${escapeHtml(top)}</div>${sub ? `<div class="sub-col">${escapeHtml(sub)}</div>` : ''}</th>`;
    })
    .join('');

  const bodyRows = sortMatrixRowsByClassOrder(matrix.rows || [])
    .map((row, idx) => {
      const cells = (matrix.columns || [])
        .map((col) => {
          const val = (row.cells && row.cells[col.id] ? String(row.cells[col.id]).trim() : '') || '-';
          return `<td>${escapeHtml(val).replace(/\n/g, '<br/>')}</td>`;
        })
        .join('');
      return `<tr class="${idx % 2 === 1 ? 'zebra' : ''}">
        <td class="class-col">${escapeHtml(row.className)}</td>
        ${cells}
      </tr>`;
    })
    .join('');

  return {
    docTitle: title,
    bodyHtml: `
      <h1 class="routine-title">${escapeHtml(title)}</h1>
      ${startTime ? `<div class="routine-sub-time">${escapeHtml(startTime)}</div>` : ''}
      <table class="routine-matrix-table">
        <thead>
          <tr>
            <th class="class-head">শ্রেণি / সময়</th>
            ${headerCols}
          </tr>
        </thead>
        <tbody>
          ${bodyRows}
        </tbody>
      </table>
      <div class="routine-footer-wrap">
        ${footerNote ? `<div class="routine-note-box">${escapeHtml(footerNote).replace(/\n/g, '<br/>')}</div>` : '<div></div>'}
        <div class="routine-sig-box">
          ${sigRole ? `<div>${escapeHtml(sigRole)}</div>` : ''}
          ${sigName ? `<div>${escapeHtml(sigName)}</div>` : ''}
          ${sigOrg ? `<div>${escapeHtml(sigOrg)}</div>` : ''}
        </div>
      </div>
    `,
  };
}

/**
 * Generates clean HTML for Exam Routine (Matrix)
 */
export function buildExamMatrixRoutineBodyHtml(routine, defaultOrgName = 'আন্-নূর ইসলামিক একাডেমি') {
  const matrix = routine?.schedule?.kind === 'matrix' ? routine.schedule : routine;
  const title = routine?.title || matrix?.title || 'পরীক্ষার রুটিন';
  const startTime = matrix?.startTime || 'পরীক্ষা শুরু : সকাল ৯ টা।';
  const footerNote = matrix?.footerNote || '';
  const sigRole = matrix?.signatureRole || 'প্রধান শিক্ষক,';
  const sigName = matrix?.signatureName || '';
  const sigOrg = matrix?.signatureOrg || defaultOrgName;

  const headerCols = (matrix?.dates || [])
    .map((d) => {
      const dateStr = d.dateLabel || formatBnShortDate(d.date) || 'তারিখ';
      const dayStr = d.dayLabel || getBnDayFromIso(d.date) || '';
      return `<th><div>${escapeHtml(dateStr)}</div>${dayStr ? `<div class="sub-col">${escapeHtml(dayStr)}</div>` : ''}</th>`;
    })
    .join('');

  const bodyRows = sortMatrixRowsByClassOrder(matrix?.rows || [])
    .map((row, idx) => {
      const cells = (matrix?.dates || [])
        .map((d) => {
          const val = (row.cells && row.cells[d.id] ? String(row.cells[d.id]).trim() : '') || '-';
          return `<td>${escapeHtml(val).replace(/\n/g, '<br/>')}</td>`;
        })
        .join('');
      return `<tr class="${idx % 2 === 1 ? 'zebra' : ''}">
        <td class="class-col">${escapeHtml(row.className)}</td>
        ${cells}
      </tr>`;
    })
    .join('');

  return {
    docTitle: title,
    bodyHtml: `
      <h1 class="routine-title">${escapeHtml(title)}</h1>
      ${startTime ? `<div class="routine-sub-time">${escapeHtml(startTime)}</div>` : ''}
      <table class="routine-matrix-table">
        <thead>
          <tr>
            <th class="class-head">তারিখ</th>
            ${headerCols}
          </tr>
        </thead>
        <tbody>
          ${bodyRows}
        </tbody>
      </table>
      <div class="routine-footer-wrap">
        ${footerNote ? `<div class="routine-note-box">${escapeHtml(footerNote).replace(/\n/g, '<br/>')}</div>` : '<div></div>'}
        <div class="routine-sig-box">
          ${sigRole ? `<div>${escapeHtml(sigRole)}</div>` : ''}
          ${sigName ? `<div>${escapeHtml(sigName)}</div>` : ''}
          ${sigOrg ? `<div>${escapeHtml(sigOrg)}</div>` : ''}
        </div>
      </div>
    `,
  };
}

/**
 * Generates clean HTML for Legacy List Exam Routine
 */
export function buildLegacyExamRoutineBodyHtml(routine, defaultOrgName = 'আন্-নূর ইসলামিক একাডেমি') {
  const title = routine?.title || 'পরীক্ষার রুটিন ও সময়সূচি';
  const streamLabel = routine.stream === 'hifz'
    ? 'হিফজ বিভাগ'
    : (routine.stream === 'noorani' ? 'নূরানী বিভাগ' : (routine.stream === 'kitab' ? 'কিতাব বিভাগ' : 'সাধারণ বিভাগ'));

  const rowsHtml = (Array.isArray(routine.schedule) ? routine.schedule : [])
    .map((item, idx) => `
      <tr class="${idx % 2 === 1 ? 'zebra' : ''}">
        <td>${toBnNumber(idx + 1)}</td>
        <td>
          <div style="font-weight:700;">${escapeHtml(formatDateDDMMYYYY(item.date))}</div>
          <div style="font-size:0.85em; color:#475569;">${escapeHtml(item.day || getBnDayFromIso(item.date))}</div>
        </td>
        <td style="text-align:left; font-weight:700;">${escapeHtml(item.subjectName || item.subject || '—')}</td>
        <td>${toBnNumber(item.totalMarks || 100)}</td>
        <td>${escapeHtml(item.startTime || '—')} থেকে ${escapeHtml(item.endTime || '—')}</td>
        <td>${escapeHtml(item.roomNo || '১০১')}</td>
      </tr>
    `)
    .join('');

  return {
    docTitle: title,
    bodyHtml: `
      <h1 class="routine-title">${escapeHtml(title)}</h1>
      <div class="routine-sub-time" style="text-align:center;">
        বিভাগ: ${escapeHtml(streamLabel)}${routine.className ? ` • শ্রেণি: ${escapeHtml(routine.className)}` : ''}${routine.examName ? ` • পরীক্ষা: ${escapeHtml(routine.examName)}` : ''}
      </div>
      <table class="routine-matrix-table">
        <thead>
          <tr>
            <th style="width:42px;">ক্রম</th>
            <th style="width:120px;">তারিখ ও বার</th>
            <th style="text-align:left; padding-left:10px;">পরীক্ষার বিষয়</th>
            <th style="width:65px;">পূর্ণমান</th>
            <th style="width:140px;">সময়সূচি</th>
            <th style="width:72px;">কক্ষ</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <div class="routine-footer-wrap">
        <div class="routine-note-box">
          ${routine.instructions ? `<strong>বিশেষ নির্দেশ:</strong> ${escapeHtml(routine.instructions)}<br/>` : ''}
          পরীক্ষা শুরুর ১৫ মিনিট পূর্বে নির্ধারিত আসনে উপস্থিত থাকতে হবে এবং প্রবেশপত্র সাথে আনতে হবে।
        </div>
        <div class="routine-sig-box">
          <div>প্রতিষ্ঠান প্রধান / পরিচালক</div>
          <div>${escapeHtml(defaultOrgName)}</div>
        </div>
      </div>
    `,
  };
}

/**
 * Wraps routine body into a printable A4 document with 1, 2, or 3 copies per page,
 * Portrait/Landscape support, compact official Madrasah header per copy, cut lines, and auto-fit scaling.
 */
export function openRoutinePrintWindow({
  docTitle = 'রুটিন',
  bodyHtml = '',
  orientation = 'portrait',
  copies = 1,
  includeHeader = true,
  fontScale = 1,
}) {
  const safeCopies = [1, 2, 3].includes(Number(copies)) ? Number(copies) : 1;
  const safeOrientation = orientation === 'landscape' ? 'landscape' : 'portrait';
  const initialScale = (typeof fontScale === 'number' && fontScale >= 0.7 && fontScale <= 1.8) ? fontScale : 1;
  const sc = (base) => `calc(${base}px * var(--rs, 1))`;
  const origin = typeof window !== 'undefined' && window.location?.origin ? window.location.origin : '';

  // Available A4 height minus @page vertical margins (portrait 297 - 10 = 287mm, landscape 210 - 10 = 200mm)
  const pageHeightMm = safeOrientation === 'portrait' ? 285 : 198;
  const dividerHeightMm = safeCopies > 1 ? (safeCopies - 1) * 4 : 0;
  const slotHeightMm = Math.floor(((pageHeightMm - dividerHeightMm) / safeCopies) * 10) / 10;

  const headerHtml = includeHeader
    ? getMadrasahHeaderHtml({
        title: '',
        orientation: safeOrientation,
        showWatermark: false,
      })
    : '';

  const copySlotsHtml = Array.from({ length: safeCopies })
    .map((_, idx) => {
      const divider = idx < safeCopies - 1
        ? `<div class="copy-cut-divider"><span>✂ কাটার দাগ</span></div>`
        : '';
      return `
        <div class="routine-copy-slot ${safeCopies > 1 ? `copies-${safeCopies}` : 'copies-1'}">
          <div class="routine-copy-inner">
            ${headerHtml}
            ${bodyHtml}
          </div>
        </div>
        ${divider}
      `;
    })
    .join('');

  const html = `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  ${origin ? `<base href="${escapeHtml(origin)}/" />` : ''}
  <title>${escapeHtml(docTitle)}</title>
  ${getMadrasahPrintStyles(safeOrientation, { wrap: true })}
  <style>
    @page {
      size: A4 ${safeOrientation};
      margin: ${safeCopies > 1 ? '5mm 8mm' : '8mm 10mm'} !important;
    }
    html, body {
      height: auto !important;
      min-height: 0 !important;
      margin: 0 !important;
      padding: 0 !important;
      background: #ffffff !important;
      font-family: 'Noto Sans Bengali', 'SolaimanLipi', 'Kalpurush', 'Inter', Arial, sans-serif;
    }
    .a4-routine-page {
      --rs: ${initialScale.toFixed(2)};
      width: 100%;
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
    }
    .routine-copy-slot {
      width: 100%;
      position: relative;
      overflow: ${safeCopies > 1 ? 'hidden' : 'visible'};
      page-break-inside: avoid;
      break-inside: avoid;
      ${safeCopies > 1 ? `height: ${slotHeightMm}mm; max-height: ${slotHeightMm}mm;` : ''}
    }
    .routine-copy-inner {
      width: 100%;
      transform-origin: top left;
    }
    .copy-cut-divider {
      width: 100%;
      height: 4mm;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }
    .copy-cut-divider::before {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      top: 50%;
      border-top: 1.5px dashed #64748b;
    }
    .copy-cut-divider span {
      position: relative;
      z-index: 1;
      background: #ffffff;
      padding: 0 8px;
      font-size: 9px;
      font-weight: 700;
      color: #475569;
    }

    /* Header & Logo Scaling (scales proportionally with --rs, wraps cleanly without horizontal clipping) */
    .routine-copy-slot .official-header {
      margin-bottom: ${sc(safeCopies === 3 ? 3 : safeCopies === 2 ? 5 : 7)} !important;
      width: 100%;
    }
    .routine-copy-slot .official-header .col-left,
    .routine-copy-slot .official-header .col-center,
    .routine-copy-slot .official-header .col-right {
      min-width: 0 !important;
    }
    .routine-copy-slot .official-header * {
      white-space: normal !important;
      word-break: break-word !important;
      max-width: 100%;
      box-sizing: border-box;
    }
    .routine-copy-slot .header-double-divider {
      margin-top: ${sc(safeCopies > 1 ? 2 : 4)} !important;
      margin-bottom: ${sc(safeCopies > 1 ? 4 : 7)} !important;
    }
    .routine-copy-slot .header-arabic-img {
      height: ${sc(safeCopies === 3 ? 20 : safeCopies === 2 ? 24 : 30)} !important;
      width: auto !important;
      max-width: 100% !important;
      object-fit: contain;
    }
    .routine-copy-slot .col-center .header-logo-center {
      width: ${sc(safeCopies === 3 ? 30 : safeCopies === 2 ? 38 : 52)} !important;
      height: ${sc(safeCopies === 3 ? 30 : safeCopies === 2 ? 38 : 52)} !important;
      margin-bottom: ${sc(2)} !important;
    }
    .routine-copy-slot .col-left .inst-title,
    .routine-copy-slot .col-right .inst-title-en {
      font-size: ${sc(safeCopies === 3 ? 11.5 : safeCopies === 2 ? 12.5 : 15.5)} !important;
      height: auto !important;
      line-height: 1.2 !important;
    }
    .routine-copy-slot .col-left .inst-sub,
    .routine-copy-slot .col-left .inst-city,
    .routine-copy-slot .col-right .inst-sub-en,
    .routine-copy-slot .col-right .inst-city-en,
    .routine-copy-slot .inst-board-line {
      font-size: ${sc(safeCopies === 3 ? 7.5 : safeCopies === 2 ? 8 : 10)} !important;
      height: auto !important;
      line-height: 1.25 !important;
    }
    .routine-copy-slot .phone-badge-single {
      font-size: ${sc(safeCopies === 3 ? 7 : safeCopies === 2 ? 7.5 : 9)} !important;
      padding: ${sc(1.5)} ${sc(6)} !important;
    }
    .routine-copy-slot .slogan-text-line {
      font-size: ${sc(safeCopies === 3 ? 7 : safeCopies === 2 ? 7.5 : 9)} !important;
    }

    /* Routine Content Styles */
    .routine-title {
      text-align: center;
      font-size: ${sc(safeCopies === 3 ? 14 : safeCopies === 2 ? 16 : 19)};
      font-weight: 800;
      margin: 0 0 ${sc(safeCopies > 1 ? 3 : 6)} 0;
      color: #0f172a;
    }
    .routine-sub-time {
      font-size: ${sc(safeCopies === 3 ? 10.5 : safeCopies === 2 ? 11.5 : 13)};
      font-weight: 700;
      margin: 0 0 ${sc(safeCopies > 1 ? 4 : 6)} 0;
      color: #1e293b;
    }
    table.routine-matrix-table {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
      margin-bottom: ${sc(safeCopies === 3 ? 5 : safeCopies === 2 ? 7 : 12)};
    }
    table.routine-matrix-table th,
    table.routine-matrix-table td {
      border: 1.3px solid #1f2937;
      padding: ${sc(safeCopies === 3 ? 3 : safeCopies === 2 ? 4 : 6)} ${sc(safeCopies === 3 ? 3 : safeCopies === 2 ? 4 : 5)};
      text-align: center;
      vertical-align: middle;
      font-size: ${sc(safeCopies === 3 ? 10 : safeCopies === 2 ? 11 : 12.5)};
      line-height: 1.25;
      word-break: break-word;
      overflow-wrap: anywhere;
    }
    table.routine-matrix-table thead th {
      background-color: #b8b5b2;
      font-weight: 800;
    }
    table.routine-matrix-table thead th .sub-col {
      font-weight: 600;
      margin-top: 1px;
      font-size: 0.9em;
    }
    table.routine-matrix-table tbody tr.zebra td {
      background-color: #e7e5e4;
    }
    table.routine-matrix-table th.class-head,
    table.routine-matrix-table td.class-col {
      font-weight: 700;
      width: ${safeOrientation === 'portrait' ? '15%' : '12%'};
    }
    .routine-footer-wrap {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 14px;
      margin-top: ${sc(safeCopies > 1 ? 3 : 6)};
    }
    .routine-note-box {
      border: 1.2px solid #1f2937;
      padding: ${sc(safeCopies > 1 ? 4 : 7)} ${sc(safeCopies > 1 ? 7 : 10)};
      font-size: ${sc(safeCopies === 3 ? 9.5 : safeCopies === 2 ? 10.5 : 12)};
      line-height: 1.35;
      max-width: 65%;
      font-weight: 600;
      word-break: break-word;
    }
    .routine-sig-box {
      text-align: center;
      font-size: ${sc(safeCopies === 3 ? 10 : safeCopies === 2 ? 11 : 12.5)};
      line-height: 1.35;
      font-weight: 700;
      min-width: ${safeCopies > 1 ? '165px' : '200px'};
      margin-left: auto;
    }
    @media screen {
      body {
        background: #f1f5f9 !important;
        padding: 16px !important;
        padding-top: 66px !important;
      }
      .a4-routine-page {
        width: ${safeOrientation === 'portrait' ? '210mm' : '297mm'};
        margin: 0 auto;
        background: #ffffff;
        padding: ${safeCopies > 1 ? '5mm 8mm' : '8mm 10mm'};
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
      }
    }
    @media print {
      #routine-scale-toolbar { display: none !important; }
      body { padding: 0 !important; background: #ffffff !important; }
      .a4-routine-page { width: 100% !important; box-shadow: none !important; padding: 0 !important; }
    }
  </style>
</head>
<body>
  <div id="routine-scale-toolbar" style="position:fixed;top:0;left:0;right:0;z-index:9999;background:#0f172a;color:#fff;display:flex;align-items:center;justify-content:center;gap:10px;padding:10px 16px;box-shadow:0 2px 10px rgba(0,0,0,0.3);font-family:'Noto Sans Bengali',Arial,sans-serif;font-size:14px;">
    <span style="font-size:13px;font-weight:600;color:#cbd5e1;">ফন্ট ও লোগো সাইজ:</span>
    <button id="rs-dec" type="button" title="ছোট করুন (৫%)" style="width:34px;height:34px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#fff;font-size:18px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;line-height:1;">−</button>
    <span id="rs-label" style="min-width:52px;text-align:center;font-size:15px;font-weight:700;">১০০%</span>
    <button id="rs-inc" type="button" title="বড় করুন (৫%)" style="width:34px;height:34px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#fff;font-size:18px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;line-height:1;">+</button>
    <button id="rs-reset" type="button" title="ডিফল্ট ১০০% এ ফিরুন" style="padding:6px 10px;border-radius:6px;border:1px solid #475569;background:transparent;color:#cbd5e1;font-size:12px;font-weight:600;cursor:pointer;">রিসেট</button>
    <div style="width:1px;height:24px;background:#334155;margin:0 4px;"></div>
    <button id="rs-print" type="button" style="padding:8px 18px;border-radius:8px;border:none;background:#059669;color:#fff;font-size:14px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">🖨️ প্রিন্ট করুন</button>
    <span style="font-size:11px;color:#94a3b8;">(প্রিন্টে এই বার দেখাবে না)</span>
  </div>
  <div class="a4-routine-page">
    ${copySlotsHtml}
  </div>
  <script>
    (function () {
      var MIN = 0.70, MAX = 1.80, STEP = 0.05;
      var scale = ${initialScale.toFixed(2)};
      var bn = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
      function toBn(n) { return String(n).replace(/[0-9]/g, function(d) { return bn[+d]; }); }
      function update(next) {
        scale = Math.min(MAX, Math.max(MIN, Math.round(next * 100) / 100));
        var page = document.querySelector('.a4-routine-page');
        if (page) page.style.setProperty('--rs', scale.toFixed(2));
        var lbl = document.getElementById('rs-label');
        if (lbl) lbl.textContent = toBn(Math.round(scale * 100)) + '%';
        var dec = document.getElementById('rs-dec');
        var inc = document.getElementById('rs-inc');
        if (dec) dec.disabled = scale <= MIN + 0.001;
        if (inc) inc.disabled = scale >= MAX - 0.001;
      }
      window.addEventListener('DOMContentLoaded', function() {
        update(scale);
        document.getElementById('rs-dec').addEventListener('click', function() { update(scale - STEP); });
        document.getElementById('rs-inc').addEventListener('click', function() { update(scale + STEP); });
        document.getElementById('rs-reset').addEventListener('click', function() { update(1.00); });
        document.getElementById('rs-print').addEventListener('click', function() { window.print(); });
      });
    })();
  </script>
</body>
</html>`;

  const w = window.open('', '_blank', 'width=1050,height=800');
  if (!w) {
    alert('পপআপ ব্লক করা আছে! প্রিন্ট উইন্ডো ওপেন করতে ব্রাউজার পারমিশন দিন।');
    return;
  }
  w.document.open();
  w.document.write(html);
  w.document.close();
}
