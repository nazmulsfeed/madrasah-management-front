import{k as N,r as b,j as o,X as C,F as w}from"./index-CpjF3EQe.js";import{P as j}from"./printer-D0EC13Gj.js";import{g as R,a as W}from"./madrasahPrintUtils-Jjq-64Kz.js";import{t as v,f as T}from"./helpers-CljGnr5z.js";/**
 * @license lucide-react v0.447.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=N("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]),z="annur_routine_print_prefs_v1";function y(){try{const e=localStorage.getItem(z);if(e){const r=JSON.parse(e);return{orientation:r.orientation==="landscape"?"landscape":"portrait",copies:[1,2,3].includes(Number(r.copies))?Number(r.copies):1,includeHeader:r.includeHeader!==!1}}}catch{}return{orientation:"portrait",copies:1,includeHeader:!0}}function E({isOpen:e,onClose:r,onConfirmPrint:i,modalTitle:p="রুটিন প্রিন্ট সেটিংস"}){const[l,t]=b.useState(()=>y().orientation),[d,m]=b.useState(()=>y().copies),[x,g]=b.useState(()=>y().includeHeader);if(b.useEffect(()=>{if(e){const a=y();t(a.orientation),m(a.copies),g(a.includeHeader)}},[e]),!e)return null;const c=()=>{const a={orientation:l,copies:d,includeHeader:x};try{localStorage.setItem(z,JSON.stringify(a))}catch{}r(),i(a)};return o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(15, 23, 42, 0.58)",backdropFilter:"blur(4px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1100,padding:"16px"},onClick:a=>{a.target===a.currentTarget&&r()},children:o.jsxs("div",{className:"card animate-scale-up",style:{width:"100%",maxWidth:"490px",padding:"22px 24px",borderRadius:"14px"},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"18px",paddingBottom:"12px",borderBottom:"1px solid var(--border-color)"},children:[o.jsxs("h3",{style:{margin:0,fontSize:"1.12rem",fontWeight:700,display:"flex",alignItems:"center",gap:"8px"},children:[o.jsx(j,{size:20,style:{color:"var(--primary)"}}),o.jsx("span",{children:p})]}),o.jsx("button",{type:"button",className:"btn-icon",onClick:r,title:"বন্ধ করুন",children:o.jsx(C,{size:18})})]}),o.jsxs("div",{style:{marginBottom:"18px"},children:[o.jsx("label",{className:"form-label",style:{fontWeight:700,fontSize:"0.88rem",marginBottom:"8px",display:"block"},children:"১. পৃষ্ঠা বিন্যাস (Page Orientation):"}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px"},children:[o.jsxs("button",{type:"button",onClick:()=>t("portrait"),style:{padding:"11px 12px",borderRadius:"10px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",fontWeight:l==="portrait"?700:500,background:l==="portrait"?"rgba(15, 118, 110, 0.1)":"var(--bg-secondary, #f8fafc)",border:l==="portrait"?"2px solid #0f766e":"1px solid var(--border-color)",color:l==="portrait"?"#0f766e":"var(--text-primary)"},children:[o.jsx(w,{size:20}),o.jsx("span",{style:{fontSize:"0.92rem"},children:"পোর্ট্রেট (Portrait)"}),o.jsx("span",{style:{fontSize:"0.73rem",opacity:.8},children:"খাড়া A4 (সুপারিশকৃত)"})]}),o.jsxs("button",{type:"button",onClick:()=>t("landscape"),style:{padding:"11px 12px",borderRadius:"10px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",fontWeight:l==="landscape"?700:500,background:l==="landscape"?"rgba(15, 118, 110, 0.1)":"var(--bg-secondary, #f8fafc)",border:l==="landscape"?"2px solid #0f766e":"1px solid var(--border-color)",color:l==="landscape"?"#0f766e":"var(--text-primary)"},children:[o.jsx(w,{size:20,style:{transform:"rotate(90deg)"}}),o.jsx("span",{style:{fontSize:"0.92rem"},children:"ল্যান্ডস্কেপ (Landscape)"}),o.jsx("span",{style:{fontSize:"0.73rem",opacity:.8},children:"আড়াআড়ি চওড়া পাতা"})]})]})]}),o.jsxs("div",{style:{marginBottom:"18px"},children:[o.jsx("label",{className:"form-label",style:{fontWeight:700,fontSize:"0.88rem",marginBottom:"8px",display:"block"},children:"২. প্রতি পাতায় কপি সংখ্যা:"}),o.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"10px"},children:[{val:1,title:"১ কপি",desc:"সম্পূর্ণ ১ পাতা"},{val:2,title:"২ কপি",desc:"১ পাতায় ২টি"},{val:3,title:"৩ কপি",desc:"১ পাতায় ৩টি"}].map(a=>{const s=d===a.val;return o.jsxs("button",{type:"button",onClick:()=>m(a.val),style:{padding:"10px 8px",borderRadius:"10px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",fontWeight:s?700:500,background:s?"rgba(5, 150, 105, 0.1)":"var(--bg-secondary, #f8fafc)",border:s?"2px solid #059669":"1px solid var(--border-color)",color:s?"#047857":"var(--text-primary)"},children:[o.jsx(B,{size:17}),o.jsx("span",{style:{fontSize:"0.92rem"},children:a.title}),o.jsx("span",{style:{fontSize:"0.72rem",opacity:.8},children:a.desc})]},a.val)})}),d>1&&o.jsx("div",{style:{marginTop:"7px",fontSize:"0.76rem",color:"#047857",fontWeight:600},children:"* প্রতিটি কপিতে মাদরাসা হেডার ও মাঝে কাটার দাগ (✂) যুক্ত থাকবে এবং পাতায় অটো-ফিট হবে।"})]}),o.jsxs("div",{style:{marginBottom:"20px",padding:"10px 14px",borderRadius:"10px",background:"var(--bg-secondary, #f8fafc)",border:"1px solid var(--border-color)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:"12px"},children:[o.jsxs("div",{children:[o.jsx("div",{style:{fontWeight:700,fontSize:"0.86rem"},children:"মাদরাসার অফিশিয়াল হেডার"}),o.jsx("div",{style:{fontSize:"0.75rem",color:"var(--text-muted)"},children:"আন্-নূর ইসলামিক একাডেমির লোগো, আরবি নাম ও ঠিকানাসহ"})]}),o.jsx("input",{type:"checkbox",checked:x,onChange:a=>g(a.target.checked),style:{width:"18px",height:"18px",accentColor:"#059669",cursor:"pointer"}})]}),o.jsxs("div",{style:{display:"flex",gap:"10px",justifyContent:"flex-end"},children:[o.jsx("button",{type:"button",className:"btn btn-secondary",onClick:r,style:{flex:1},children:"বাতিল"}),o.jsxs("button",{type:"button",className:"btn btn-primary",onClick:c,style:{flex:2,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"6px"},children:[o.jsx(j,{size:16})," প্রিন্ট প্রিভিউ শুরু করুন"]})]})]})})}const I=["রবিবার","সোমবার","মঙ্গলবার","বুধবার","বৃহস্পতিবার","শুক্রবার","শনিবার"];function n(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function S(e){if(!e)return"";const r=new Date(`${e}T00:00:00`);return Number.isNaN(r.getTime())?"":I[r.getDay()]}function M(e){if(!e)return"";const r=String(e).split("-");if(r.length!==3)return e;const[i,p,l]=r;return v(`${l}/${p}/${i.slice(-2)}`)}function L(e,r="আন্-নূর ইসলামিক একাডেমি"){const i=e.title||"সম্মিলিত ক্লাস রুটিন",p=e.startTime||"ক্লাস শুরু : সকাল ৮:৩০ টা।",l=e.footerNote||"",t=e.signatureRole||"প্রধান শিক্ষক,",d=e.signatureName||"",m=e.signatureOrg||r,x=(e.columns||[]).map(c=>{const a=c.label||"পিরিয়ড",s=c.subLabel||"";return`<th><div>${n(a)}</div>${s?`<div class="sub-col">${n(s)}</div>`:""}</th>`}).join(""),g=(e.rows||[]).map((c,a)=>{const s=(e.columns||[]).map(f=>{const u=(c.cells&&c.cells[f.id]?String(c.cells[f.id]).trim():"")||"-";return`<td>${n(u).replace(/\n/g,"<br/>")}</td>`}).join("");return`<tr class="${a%2===1?"zebra":""}">
        <td class="class-col">${n(c.className)}</td>
        ${s}
      </tr>`}).join("");return{docTitle:i,bodyHtml:`
      <h1 class="routine-title">${n(i)}</h1>
      ${`<div class="routine-sub-time">${n(p)}</div>`}
      <table class="routine-matrix-table">
        <thead>
          <tr>
            <th class="class-head">শ্রেণি / সময়</th>
            ${x}
          </tr>
        </thead>
        <tbody>
          ${g}
        </tbody>
      </table>
      <div class="routine-footer-wrap">
        ${l?`<div class="routine-note-box">${n(l).replace(/\n/g,"<br/>")}</div>`:"<div></div>"}
        <div class="routine-sig-box">
          ${`<div>${n(t)}</div>`}
          ${d?`<div>${n(d)}</div>`:""}
          ${m?`<div>${n(m)}</div>`:""}
        </div>
      </div>
    `}}function P(e,r="আন্-নূর ইসলামিক একাডেমি"){var a;const i=((a=e==null?void 0:e.schedule)==null?void 0:a.kind)==="matrix"?e.schedule:e,p=(e==null?void 0:e.title)||(i==null?void 0:i.title)||"পরীক্ষার রুটিন",l=(i==null?void 0:i.startTime)||"পরীক্ষা শুরু : সকাল ৯ টা।",t=(i==null?void 0:i.footerNote)||"",d=(i==null?void 0:i.signatureRole)||"প্রধান শিক্ষক,",m=(i==null?void 0:i.signatureName)||"",x=(i==null?void 0:i.signatureOrg)||r,g=((i==null?void 0:i.dates)||[]).map(s=>{const f=s.dateLabel||M(s.date)||"তারিখ",u=s.dayLabel||S(s.date)||"";return`<th><div>${n(f)}</div>${u?`<div class="sub-col">${n(u)}</div>`:""}</th>`}).join(""),c=((i==null?void 0:i.rows)||[]).map((s,f)=>{const u=((i==null?void 0:i.dates)||[]).map(h=>{const $=(s.cells&&s.cells[h.id]?String(s.cells[h.id]).trim():"")||"-";return`<td>${n($).replace(/\n/g,"<br/>")}</td>`}).join("");return`<tr class="${f%2===1?"zebra":""}">
        <td class="class-col">${n(s.className)}</td>
        ${u}
      </tr>`}).join("");return{docTitle:p,bodyHtml:`
      <h1 class="routine-title">${n(p)}</h1>
      ${`<div class="routine-sub-time">${n(l)}</div>`}
      <table class="routine-matrix-table">
        <thead>
          <tr>
            <th class="class-head">তারিখ</th>
            ${g}
          </tr>
        </thead>
        <tbody>
          ${c}
        </tbody>
      </table>
      <div class="routine-footer-wrap">
        ${t?`<div class="routine-note-box">${n(t).replace(/\n/g,"<br/>")}</div>`:"<div></div>"}
        <div class="routine-sig-box">
          ${`<div>${n(d)}</div>`}
          ${m?`<div>${n(m)}</div>`:""}
          ${x?`<div>${n(x)}</div>`:""}
        </div>
      </div>
    `}}function _(e,r="আন্-নূর ইসলামিক একাডেমি"){const i=(e==null?void 0:e.title)||"পরীক্ষার রুটিন ও সময়সূচি",p=e.stream==="hifz"?"হিফজ বিভাগ":e.stream==="noorani"?"নূরানী বিভাগ":e.stream==="kitab"?"কিতাব বিভাগ":"সাধারণ বিভাগ",l=(Array.isArray(e.schedule)?e.schedule:[]).map((t,d)=>`
      <tr class="${d%2===1?"zebra":""}">
        <td>${v(d+1)}</td>
        <td>
          <div style="font-weight:700;">${n(T(t.date))}</div>
          <div style="font-size:0.85em; color:#475569;">${n(t.day||S(t.date))}</div>
        </td>
        <td style="text-align:left; font-weight:700;">${n(t.subjectName||t.subject||"—")}</td>
        <td>${v(t.totalMarks||100)}</td>
        <td>${n(t.startTime||"—")} থেকে ${n(t.endTime||"—")}</td>
        <td>${n(t.roomNo||"১০১")}</td>
      </tr>
    `).join("");return{docTitle:i,bodyHtml:`
      <h1 class="routine-title">${n(i)}</h1>
      <div class="routine-sub-time" style="text-align:center;">
        বিভাগ: ${n(p)}${e.className?` • শ্রেণি: ${n(e.className)}`:""}${e.examName?` • পরীক্ষা: ${n(e.examName)}`:""}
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
        <tbody>${l}</tbody>
      </table>
      <div class="routine-footer-wrap">
        <div class="routine-note-box">
          ${e.instructions?`<strong>বিশেষ নির্দেশ:</strong> ${n(e.instructions)}<br/>`:""}
          পরীক্ষা শুরুর ১৫ মিনিট পূর্বে নির্ধারিত আসনে উপস্থিত থাকতে হবে এবং প্রবেশপত্র সাথে আনতে হবে।
        </div>
        <div class="routine-sig-box">
          <div>প্রতিষ্ঠান প্রধান / পরিচালক</div>
          <div>${n(r)}</div>
        </div>
      </div>
    `}}function Y({docTitle:e="রুটিন",bodyHtml:r="",orientation:i="portrait",copies:p=1,includeHeader:l=!0}){var h;const t=[1,2,3].includes(Number(p))?Number(p):1,d=i==="landscape"?"landscape":"portrait",m=typeof window<"u"&&((h=window.location)!=null&&h.origin)?window.location.origin:"",x=d==="portrait"?285:198,g=t>1?(t-1)*4:0,c=Math.floor((x-g)/t*10)/10,a=l?W({title:"",orientation:d,showWatermark:!1}):"",s=Array.from({length:t}).map(($,k)=>{const H=k<t-1?'<div class="copy-cut-divider"><span>✂ কাটার দাগ</span></div>':"";return`
        <div class="routine-copy-slot ${t>1?`copies-${t}`:"copies-1"}">
          <div class="routine-copy-inner">
            ${a}
            ${r}
          </div>
        </div>
        ${H}
      `}).join(""),f=`<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  ${m?`<base href="${n(m)}/" />`:""}
  <title>${n(e)}</title>
  ${R(d,{wrap:!0})}
  <style>
    @page {
      size: A4 ${d};
      margin: ${t>1?"5mm 8mm":"8mm 10mm"} !important;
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
      width: 100%;
      display: flex;
      flex-direction: column;
    }
    .routine-copy-slot {
      width: 100%;
      position: relative;
      overflow: hidden;
      page-break-inside: avoid;
      break-inside: avoid;
      ${t>1?`height: ${c}mm; max-height: ${c}mm;`:""}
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

    /* Compact Header Adjustments inside multi-copy or portrait routine */
    .routine-copy-slot .official-header {
      margin-bottom: ${t===3?"3px":t===2?"5px":"7px"} !important;
    }
    .routine-copy-slot .header-double-divider {
      margin-top: ${t>1?"2px":"4px"} !important;
      margin-bottom: ${t>1?"4px":"7px"} !important;
    }
    ${t>=2?`
      .routine-copy-slot .header-arabic-img {
        height: ${t===3?"20px":"24px"} !important;
      }
      .routine-copy-slot .col-center .header-logo-center {
        width: ${t===3?"30px":"38px"} !important;
        height: ${t===3?"30px":"38px"} !important;
        margin-bottom: 2px !important;
      }
      .routine-copy-slot .col-left .inst-title,
      .routine-copy-slot .col-right .inst-title-en {
        font-size: ${t===3?"11.5px":"12.5px"} !important;
        height: auto !important;
        line-height: 1.2 !important;
      }
      .routine-copy-slot .col-left .inst-sub,
      .routine-copy-slot .col-left .inst-city,
      .routine-copy-slot .col-right .inst-sub-en,
      .routine-copy-slot .col-right .inst-city-en,
      .routine-copy-slot .inst-board-line {
        font-size: ${t===3?"7.5px":"8px"} !important;
        height: auto !important;
        line-height: 1.25 !important;
      }
      .routine-copy-slot .phone-badge-single {
        font-size: ${t===3?"7px":"7.5px"} !important;
        padding: 1px 5px !important;
      }
      .routine-copy-slot .slogan-text-line {
        font-size: ${t===3?"7px":"7.5px"} !important;
      }
    `:""}

    /* Routine Content Styles */
    .routine-title {
      text-align: center;
      font-size: ${t===3?"14px":t===2?"16px":"19px"};
      font-weight: 800;
      margin: 0 0 ${t>1?"3px":"6px"} 0;
      color: #0f172a;
    }
    .routine-sub-time {
      font-size: ${t===3?"10.5px":t===2?"11.5px":"13px"};
      font-weight: 700;
      margin: 0 0 ${t>1?"4px":"6px"} 0;
      color: #1e293b;
    }
    table.routine-matrix-table {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
      margin-bottom: ${t===3?"5px":t===2?"7px":"12px"};
    }
    table.routine-matrix-table th,
    table.routine-matrix-table td {
      border: 1.3px solid #1f2937;
      padding: ${t===3?"3px 3px":t===2?"4px 4px":"6px 5px"};
      text-align: center;
      vertical-align: middle;
      font-size: ${t===3?"10px":t===2?"11px":"12.5px"};
      line-height: 1.25;
      word-break: break-word;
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
      width: ${d==="portrait"?"74px":"95px"};
    }
    .routine-footer-wrap {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 14px;
      margin-top: ${t>1?"3px":"6px"};
    }
    .routine-note-box {
      border: 1.2px solid #1f2937;
      padding: ${t>1?"4px 7px":"7px 10px"};
      font-size: ${t===3?"9.5px":t===2?"10.5px":"12px"};
      line-height: 1.35;
      max-width: 65%;
      font-weight: 600;
    }
    .routine-sig-box {
      text-align: center;
      font-size: ${t===3?"10px":t===2?"11px":"12.5px"};
      line-height: 1.35;
      font-weight: 700;
      min-width: ${t>1?"165px":"200px"};
      margin-left: auto;
    }
    @media screen {
      body {
        background: #f1f5f9 !important;
        padding: 16px !important;
      }
      .a4-routine-page {
        width: ${d==="portrait"?"210mm":"297mm"};
        margin: 0 auto;
        background: #ffffff;
        padding: ${t>1?"5mm 8mm":"8mm 10mm"};
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
      }
    }
    @media print {
      body { padding: 0 !important; background: #ffffff !important; }
      .a4-routine-page { width: 100% !important; box-shadow: none !important; padding: 0 !important; }
    }
  </style>
</head>
<body>
  <div class="a4-routine-page">
    ${s}
  </div>
  <script>
    function autoFitRoutineCopies() {
      try {
        var slots = document.querySelectorAll('.routine-copy-slot');
        var isSingle = ${t===1?"true":"false"};
        var maxSingleH = ${(x*3.7795).toFixed(0)};
        slots.forEach(function(slot) {
          var inner = slot.querySelector('.routine-copy-inner');
          if (!inner) return;
          var availW = slot.clientWidth;
          var availH = isSingle ? maxSingleH : slot.clientHeight;
          var contentW = inner.scrollWidth;
          var contentH = inner.scrollHeight;
          var scaleW = contentW > availW ? (availW / contentW) : 1;
          var scaleH = (availH > 0 && contentH > availH) ? (availH / contentH) : 1;
          var scale = Math.min(1, scaleW, scaleH);
          if (scale < 0.995) {
            inner.style.transform = 'scale(' + scale.toFixed(4) + ')';
            inner.style.transformOrigin = 'top left';
            inner.style.width = (100 / scale).toFixed(2) + '%';
          }
        });
      } catch (e) {
        console.warn('AutoFit error:', e);
      }
    }
    window.addEventListener('DOMContentLoaded', function() {
      autoFitRoutineCopies();
      setTimeout(function() {
        autoFitRoutineCopies();
        window.print();
      }, 300);
    });
  <\/script>
</body>
</html>`,u=window.open("","_blank","width=1050,height=800");if(!u){alert("পপআপ ব্লক করা আছে! প্রিন্ট উইন্ডো ওপেন করতে ব্রাউজার পারমিশন দিন।");return}u.document.open(),u.document.write(f),u.document.close()}export{E as R,_ as a,P as b,L as c,Y as o};
