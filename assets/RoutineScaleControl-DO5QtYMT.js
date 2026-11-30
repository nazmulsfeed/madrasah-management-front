import{k as L,r as b,j as o,X as O,F as z}from"./index-tQ3hCwup.js";import{P as C}from"./printer-CXT2rlEC.js";import{g as _,a as D}from"./madrasahPrintUtils-Jjq-64Kz.js";import{t as $,f as W}from"./helpers-CljGnr5z.js";/**
 * @license lucide-react v0.447.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F=L("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]),I="annur_routine_print_prefs_v1";function v(){try{const i=localStorage.getItem(I);if(i){const n=JSON.parse(i);return{orientation:n.orientation==="landscape"?"landscape":"portrait",copies:[1,2,3].includes(Number(n.copies))?Number(n.copies):1,includeHeader:n.includeHeader!==!1}}}catch{}return{orientation:"portrait",copies:1,includeHeader:!0}}function V({isOpen:i,onClose:n,onConfirmPrint:t,modalTitle:p="রুটিন প্রিন্ট সেটিংস"}){const[d,a]=b.useState(()=>v().orientation),[e,m]=b.useState(()=>v().copies),[f,s]=b.useState(()=>v().includeHeader);if(b.useEffect(()=>{if(i){const c=v();a(c.orientation),m(c.copies),s(c.includeHeader)}},[i]),!i)return null;const u=()=>{const c={orientation:d,copies:e,includeHeader:f};try{localStorage.setItem(I,JSON.stringify(c))}catch{}n(),t(c)};return o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(15, 23, 42, 0.58)",backdropFilter:"blur(4px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1100,padding:"16px"},onClick:c=>{c.target===c.currentTarget&&n()},children:o.jsxs("div",{className:"card animate-scale-up",style:{width:"100%",maxWidth:"490px",padding:"22px 24px",borderRadius:"14px"},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"18px",paddingBottom:"12px",borderBottom:"1px solid var(--border-color)"},children:[o.jsxs("h3",{style:{margin:0,fontSize:"1.12rem",fontWeight:700,display:"flex",alignItems:"center",gap:"8px"},children:[o.jsx(C,{size:20,style:{color:"var(--primary)"}}),o.jsx("span",{children:p})]}),o.jsx("button",{type:"button",className:"btn-icon",onClick:n,title:"বন্ধ করুন",children:o.jsx(O,{size:18})})]}),o.jsxs("div",{style:{marginBottom:"18px"},children:[o.jsx("label",{className:"form-label",style:{fontWeight:700,fontSize:"0.88rem",marginBottom:"8px",display:"block"},children:"১. পৃষ্ঠা বিন্যাস (Page Orientation):"}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px"},children:[o.jsxs("button",{type:"button",onClick:()=>a("portrait"),style:{padding:"11px 12px",borderRadius:"10px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",fontWeight:d==="portrait"?700:500,background:d==="portrait"?"rgba(15, 118, 110, 0.1)":"var(--bg-secondary, #f8fafc)",border:d==="portrait"?"2px solid #0f766e":"1px solid var(--border-color)",color:d==="portrait"?"#0f766e":"var(--text-primary)"},children:[o.jsx(z,{size:20}),o.jsx("span",{style:{fontSize:"0.92rem"},children:"পোর্ট্রেট (Portrait)"}),o.jsx("span",{style:{fontSize:"0.73rem",opacity:.8},children:"খাড়া A4 (সুপারিশকৃত)"})]}),o.jsxs("button",{type:"button",onClick:()=>a("landscape"),style:{padding:"11px 12px",borderRadius:"10px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",fontWeight:d==="landscape"?700:500,background:d==="landscape"?"rgba(15, 118, 110, 0.1)":"var(--bg-secondary, #f8fafc)",border:d==="landscape"?"2px solid #0f766e":"1px solid var(--border-color)",color:d==="landscape"?"#0f766e":"var(--text-primary)"},children:[o.jsx(z,{size:20,style:{transform:"rotate(90deg)"}}),o.jsx("span",{style:{fontSize:"0.92rem"},children:"ল্যান্ডস্কেপ (Landscape)"}),o.jsx("span",{style:{fontSize:"0.73rem",opacity:.8},children:"আড়াআড়ি চওড়া পাতা"})]})]})]}),o.jsxs("div",{style:{marginBottom:"18px"},children:[o.jsx("label",{className:"form-label",style:{fontWeight:700,fontSize:"0.88rem",marginBottom:"8px",display:"block"},children:"২. প্রতি পাতায় কপি সংখ্যা:"}),o.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"10px"},children:[{val:1,title:"১ কপি",desc:"সম্পূর্ণ ১ পাতা"},{val:2,title:"২ কপি",desc:"১ পাতায় ২টি"},{val:3,title:"৩ কপি",desc:"১ পাতায় ৩টি"}].map(c=>{const l=e===c.val;return o.jsxs("button",{type:"button",onClick:()=>m(c.val),style:{padding:"10px 8px",borderRadius:"10px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",fontWeight:l?700:500,background:l?"rgba(5, 150, 105, 0.1)":"var(--bg-secondary, #f8fafc)",border:l?"2px solid #059669":"1px solid var(--border-color)",color:l?"#047857":"var(--text-primary)"},children:[o.jsx(F,{size:17}),o.jsx("span",{style:{fontSize:"0.92rem"},children:c.title}),o.jsx("span",{style:{fontSize:"0.72rem",opacity:.8},children:c.desc})]},c.val)})}),e>1&&o.jsx("div",{style:{marginTop:"7px",fontSize:"0.76rem",color:"#047857",fontWeight:600},children:"* প্রতিটি কপিতে মাদরাসা হেডার ও মাঝে কাটার দাগ (✂) যুক্ত থাকবে এবং পাতায় অটো-ফিট হবে।"})]}),o.jsxs("div",{style:{marginBottom:"20px",padding:"10px 14px",borderRadius:"10px",background:"var(--bg-secondary, #f8fafc)",border:"1px solid var(--border-color)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:"12px"},children:[o.jsxs("div",{children:[o.jsx("div",{style:{fontWeight:700,fontSize:"0.86rem"},children:"মাদরাসার অফিশিয়াল হেডার"}),o.jsx("div",{style:{fontSize:"0.75rem",color:"var(--text-muted)"},children:"আন্-নূর ইসলামিক একাডেমির লোগো, আরবি নাম ও ঠিকানাসহ"})]}),o.jsx("input",{type:"checkbox",checked:f,onChange:c=>s(c.target.checked),style:{width:"18px",height:"18px",accentColor:"#059669",cursor:"pointer"}})]}),o.jsxs("div",{style:{display:"flex",gap:"10px",justifyContent:"flex-end"},children:[o.jsx("button",{type:"button",className:"btn btn-secondary",onClick:n,style:{flex:1},children:"বাতিল"}),o.jsxs("button",{type:"button",className:"btn btn-primary",onClick:u,style:{flex:2,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"6px"},children:[o.jsx(C,{size:16})," প্রিন্ট প্রিভিউ শুরু করুন"]})]})]})})}const P=["রবিবার","সোমবার","মঙ্গলবার","বুধবার","বৃহস্পতিবার","শুক্রবার","শনিবার"],k={প্লে:1,play:1,"প্লে গ্রুপ":1,নার্সারি:2,nursery:2,কেজি:3,kg:3,প্রথম:4,"১ম":4,"প্রথম শ্রেণি":4,"class 1":4,দ্বিতিয়:5,"২য়":5,"দ্বিতিয় শ্রেণি":5,"class 2":5,তৃতিয়:6,"৩য়":6,"তৃতিয় শ্রেণি":6,"class 3":6,চতুর্থ:7,"৪র্থ":7,"চতুর্থ শ্রেণি":7,"class 4":7,পঞ্চম:8,"৫ম":8,"পঞ্চম শ্রেণি":8,"class 5":8,ষষ্ঠ:9,"৬ষ্ঠ":9,"ষষ্ঠ শ্রেণি":9,"class 6":9,সপ্তম:10,"৭ম":10,"সপ্তম শ্রেণি":10,"class 7":10,অষ্টম:11,"৮ম":11,"অষ্টম শ্রেণি":11,"class 8":11,নবম:12,"৯ম":12,"নবম শ্রেণি":12,"class 9":12,দশম:13,"১০ম":13,"দশম শ্রেণি":13,"class 10":13,নুরানি:14,"নুরানি বিভাগ":14,noorani:14,মক্তব:15,"মক্তব বিভাগ":15,maktab:15,নাজেরা:16,"নাজেরা বিভাগ":16,nazera:16,হিফজ:17,হেফজ:17,"হিফজ বিভাগ":17,"হেফজ বিভাগ":17,hifz:17,উর্দু:18,"উর্দু জামাত":18,urdu:18,তাইসির:19,"তাইসির জামাত":19,taisir:19,মিযান:20,"মিযান মুনশায়িব":20,"মিযান মুনশায়িব জামাত":20,"মিযান মুনশায়েব জামাত":20,mizan:20};function Y(i){return String(i||"").normalize("NFC").trim().toLowerCase().replace(/য়/g,"য়").replace(/ী/g,"ি").replace(/ূ/g,"ু").replace(/\s+/g," ")}function w(i){const n=Y(i);if(!n)return 999;if(k[n]!==void 0)return k[n];for(const[t,p]of Object.entries(k))if(n.startsWith(`${t} `)||n.includes(t))return p;return 999}function Q(i=[]){return[...i||[]].sort((n,t)=>{const p=w((n==null?void 0:n.name)||(n==null?void 0:n.className)),d=w((t==null?void 0:t.name)||(t==null?void 0:t.className));if(p!==d)return p-d;const a=Number(n==null?void 0:n.order),e=Number(t==null?void 0:t.order);return Number.isFinite(a)&&Number.isFinite(e)&&a!==e?a-e:String((n==null?void 0:n.name)||(n==null?void 0:n.className)||"").localeCompare(String((t==null?void 0:t.name)||(t==null?void 0:t.className)||""),"bn")})}function M(i=[]){return[...i||[]].sort((n,t)=>{const p=w((n==null?void 0:n.className)||(n==null?void 0:n.name)),d=w((t==null?void 0:t.className)||(t==null?void 0:t.name));return p-d})}function Z(i,n=1){const t=typeof n=="number"&&n>0?n:1;return`${(parseFloat(i)*t).toFixed(3)}rem`}function r(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function B(i){if(!i)return"";const n=new Date(`${i}T00:00:00`);return Number.isNaN(n.getTime())?"":P[n.getDay()]}function U(i){if(!i)return"";const n=String(i).split("-");if(n.length!==3)return i;const[t,p,d]=n;return $(`${d}/${p}/${t.slice(-2)}`)}function tt(i,n="আন্-নূর ইসলামিক একাডেমি"){const t=i.title||"সম্মিলিত ক্লাস রুটিন",p=i.startTime||"ক্লাস শুরু : সকাল ৮:৩০ টা।",d=i.footerNote||"",a=i.signatureRole||"প্রধান শিক্ষক,",e=i.signatureName||"",m=i.signatureOrg||n,f=(i.columns||[]).map(u=>{const c=u.label||"পিরিয়ড",l=u.subLabel||"";return`<th><div>${r(c)}</div>${l?`<div class="sub-col">${r(l)}</div>`:""}</th>`}).join(""),s=M(i.rows||[]).map((u,c)=>{const l=(i.columns||[]).map(g=>{const h=(u.cells&&u.cells[g.id]?String(u.cells[g.id]).trim():"")||"-";return`<td>${r(h).replace(/\n/g,"<br/>")}</td>`}).join("");return`<tr class="${c%2===1?"zebra":""}">
        <td class="class-col">${r(u.className)}</td>
        ${l}
      </tr>`}).join("");return{docTitle:t,bodyHtml:`
      <h1 class="routine-title">${r(t)}</h1>
      ${`<div class="routine-sub-time">${r(p)}</div>`}
      <table class="routine-matrix-table">
        <thead>
          <tr>
            <th class="class-head">শ্রেণি / সময়</th>
            ${f}
          </tr>
        </thead>
        <tbody>
          ${s}
        </tbody>
      </table>
      <div class="routine-footer-wrap">
        ${d?`<div class="routine-note-box">${r(d).replace(/\n/g,"<br/>")}</div>`:"<div></div>"}
        <div class="routine-sig-box">
          ${`<div>${r(a)}</div>`}
          ${e?`<div>${r(e)}</div>`:""}
          ${m?`<div>${r(m)}</div>`:""}
        </div>
      </div>
    `}}function et(i,n="আন্-নূর ইসলামিক একাডেমি"){var c;const t=((c=i==null?void 0:i.schedule)==null?void 0:c.kind)==="matrix"?i.schedule:i,p=(i==null?void 0:i.title)||(t==null?void 0:t.title)||"পরীক্ষার রুটিন",d=(t==null?void 0:t.startTime)||"পরীক্ষা শুরু : সকাল ৯ টা।",a=(t==null?void 0:t.footerNote)||"",e=(t==null?void 0:t.signatureRole)||"প্রধান শিক্ষক,",m=(t==null?void 0:t.signatureName)||"",f=(t==null?void 0:t.signatureOrg)||n,s=((t==null?void 0:t.dates)||[]).map(l=>{const g=l.dateLabel||U(l.date)||"তারিখ",h=l.dayLabel||B(l.date)||"";return`<th><div>${r(g)}</div>${h?`<div class="sub-col">${r(h)}</div>`:""}</th>`}).join(""),u=M((t==null?void 0:t.rows)||[]).map((l,g)=>{const h=((t==null?void 0:t.dates)||[]).map(x=>{const j=(l.cells&&l.cells[x.id]?String(l.cells[x.id]).trim():"")||"-";return`<td>${r(j).replace(/\n/g,"<br/>")}</td>`}).join("");return`<tr class="${g%2===1?"zebra":""}">
        <td class="class-col">${r(l.className)}</td>
        ${h}
      </tr>`}).join("");return{docTitle:p,bodyHtml:`
      <h1 class="routine-title">${r(p)}</h1>
      ${`<div class="routine-sub-time">${r(d)}</div>`}
      <table class="routine-matrix-table">
        <thead>
          <tr>
            <th class="class-head">তারিখ</th>
            ${s}
          </tr>
        </thead>
        <tbody>
          ${u}
        </tbody>
      </table>
      <div class="routine-footer-wrap">
        ${a?`<div class="routine-note-box">${r(a).replace(/\n/g,"<br/>")}</div>`:"<div></div>"}
        <div class="routine-sig-box">
          ${`<div>${r(e)}</div>`}
          ${m?`<div>${r(m)}</div>`:""}
          ${f?`<div>${r(f)}</div>`:""}
        </div>
      </div>
    `}}function it(i,n="আন্-নূর ইসলামিক একাডেমি"){const t=(i==null?void 0:i.title)||"পরীক্ষার রুটিন ও সময়সূচি",p=i.stream==="hifz"?"হিফজ বিভাগ":i.stream==="noorani"?"নূরানী বিভাগ":i.stream==="kitab"?"কিতাব বিভাগ":"সাধারণ বিভাগ",d=(Array.isArray(i.schedule)?i.schedule:[]).map((a,e)=>`
      <tr class="${e%2===1?"zebra":""}">
        <td>${$(e+1)}</td>
        <td>
          <div style="font-weight:700;">${r(W(a.date))}</div>
          <div style="font-size:0.85em; color:#475569;">${r(a.day||B(a.date))}</div>
        </td>
        <td style="text-align:left; font-weight:700;">${r(a.subjectName||a.subject||"—")}</td>
        <td>${$(a.totalMarks||100)}</td>
        <td>${r(a.startTime||"—")} থেকে ${r(a.endTime||"—")}</td>
        <td>${r(a.roomNo||"১০১")}</td>
      </tr>
    `).join("");return{docTitle:t,bodyHtml:`
      <h1 class="routine-title">${r(t)}</h1>
      <div class="routine-sub-time" style="text-align:center;">
        বিভাগ: ${r(p)}${i.className?` • শ্রেণি: ${r(i.className)}`:""}${i.examName?` • পরীক্ষা: ${r(i.examName)}`:""}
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
        <tbody>${d}</tbody>
      </table>
      <div class="routine-footer-wrap">
        <div class="routine-note-box">
          ${i.instructions?`<strong>বিশেষ নির্দেশ:</strong> ${r(i.instructions)}<br/>`:""}
          পরীক্ষা শুরুর ১৫ মিনিট পূর্বে নির্ধারিত আসনে উপস্থিত থাকতে হবে এবং প্রবেশপত্র সাথে আনতে হবে।
        </div>
        <div class="routine-sig-box">
          <div>প্রতিষ্ঠান প্রধান / পরিচালক</div>
          <div>${r(n)}</div>
        </div>
      </div>
    `}}function nt({docTitle:i="রুটিন",bodyHtml:n="",orientation:t="portrait",copies:p=1,includeHeader:d=!0,fontScale:a=1}){var S;const e=[1,2,3].includes(Number(p))?Number(p):1,m=t==="landscape"?"landscape":"portrait",f=typeof a=="number"&&a>0?a:1,s=N=>`${(N*f).toFixed(2)}px`,u=typeof window<"u"&&((S=window.location)!=null&&S.origin)?window.location.origin:"",c=m==="portrait"?285:198,l=e>1?(e-1)*4:0,g=Math.floor((c-l)/e*10)/10,h=d?D({title:"",orientation:m,showWatermark:!1}):"",x=Array.from({length:e}).map((N,E)=>{const A=E<e-1?'<div class="copy-cut-divider"><span>✂ কাটার দাগ</span></div>':"";return`
        <div class="routine-copy-slot ${e>1?`copies-${e}`:"copies-1"}">
          <div class="routine-copy-inner">
            ${h}
            ${n}
          </div>
        </div>
        ${A}
      `}).join(""),j=`<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  ${u?`<base href="${r(u)}/" />`:""}
  <title>${r(i)}</title>
  ${_(m,{wrap:!0})}
  <style>
    @page {
      size: A4 ${m};
      margin: ${e>1?"5mm 8mm":"8mm 10mm"} !important;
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
      ${e>1?`height: ${g}mm; max-height: ${g}mm;`:""}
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

    /* Header & Logo Scaling (scales proportionally with fontScale for 1, 2, or 3 copies) */
    .routine-copy-slot .official-header {
      margin-bottom: ${e===3?"3px":e===2?"5px":"7px"} !important;
    }
    .routine-copy-slot .header-double-divider {
      margin-top: ${e>1?"2px":"4px"} !important;
      margin-bottom: ${e>1?"4px":"7px"} !important;
    }
    .routine-copy-slot .header-arabic-img {
      height: ${s(e===3?20:e===2?24:30)} !important;
    }
    .routine-copy-slot .col-center .header-logo-center {
      width: ${s(e===3?30:e===2?38:52)} !important;
      height: ${s(e===3?30:e===2?38:52)} !important;
      margin-bottom: 2px !important;
    }
    .routine-copy-slot .col-left .inst-title,
    .routine-copy-slot .col-right .inst-title-en {
      font-size: ${s(e===3?11.5:e===2?12.5:15.5)} !important;
      height: auto !important;
      line-height: 1.2 !important;
    }
    .routine-copy-slot .col-left .inst-sub,
    .routine-copy-slot .col-left .inst-city,
    .routine-copy-slot .col-right .inst-sub-en,
    .routine-copy-slot .col-right .inst-city-en,
    .routine-copy-slot .inst-board-line {
      font-size: ${s(e===3?7.5:e===2?8:10)} !important;
      height: auto !important;
      line-height: 1.25 !important;
    }
    .routine-copy-slot .phone-badge-single {
      font-size: ${s(e===3?7:e===2?7.5:9)} !important;
      padding: ${s(1)} ${s(5)} !important;
    }
    .routine-copy-slot .slogan-text-line {
      font-size: ${s(e===3?7:e===2?7.5:9)} !important;
    }

    /* Routine Content Styles */
    .routine-title {
      text-align: center;
      font-size: ${s(e===3?14:e===2?16:19)};
      font-weight: 800;
      margin: 0 0 ${e>1?"3px":"6px"} 0;
      color: #0f172a;
    }
    .routine-sub-time {
      font-size: ${s(e===3?10.5:e===2?11.5:13)};
      font-weight: 700;
      margin: 0 0 ${e>1?"4px":"6px"} 0;
      color: #1e293b;
    }
    table.routine-matrix-table {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
      margin-bottom: ${e===3?"5px":e===2?"7px":"12px"};
    }
    table.routine-matrix-table th,
    table.routine-matrix-table td {
      border: 1.3px solid #1f2937;
      padding: ${e===3?"3px 3px":e===2?"4px 4px":"6px 5px"};
      text-align: center;
      vertical-align: middle;
      font-size: ${s(e===3?10:e===2?11:12.5)};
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
      width: ${m==="portrait"?"74px":"95px"};
    }
    .routine-footer-wrap {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 14px;
      margin-top: ${e>1?"3px":"6px"};
    }
    .routine-note-box {
      border: 1.2px solid #1f2937;
      padding: ${e>1?"4px 7px":"7px 10px"};
      font-size: ${s(e===3?9.5:e===2?10.5:12)};
      line-height: 1.35;
      max-width: 65%;
      font-weight: 600;
    }
    .routine-sig-box {
      text-align: center;
      font-size: ${s(e===3?10:e===2?11:12.5)};
      line-height: 1.35;
      font-weight: 700;
      min-width: ${e>1?"165px":"200px"};
      margin-left: auto;
    }
    @media screen {
      body {
        background: #f1f5f9 !important;
        padding: 16px !important;
      }
      .a4-routine-page {
        width: ${m==="portrait"?"210mm":"297mm"};
        margin: 0 auto;
        background: #ffffff;
        padding: ${e>1?"5mm 8mm":"8mm 10mm"};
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
    ${x}
  </div>
  <script>
    window.addEventListener('DOMContentLoaded', function() {
      setTimeout(function() {
        window.print();
      }, 300);
    });
  <\/script>
</body>
</html>`,y=window.open("","_blank","width=1050,height=800");if(!y){alert("পপআপ ব্লক করা আছে! প্রিন্ট উইন্ডো ওপেন করতে ব্রাউজার পারমিশন দিন।");return}y.document.open(),y.document.write(j),y.document.close()}const R=.7,H=1.6,T=.05,K=1;function ot({scale:i=K,onChange:n,variant:t="light"}){const p=Math.round(i*100),d=i<=R+.001,a=i>=H-.001,e=t==="dark",m=()=>{const l=Math.max(R,Math.round((i-T)*100)/100);n(l)},f=()=>{const l=Math.min(H,Math.round((i+T)*100)/100);n(l)},s=e?{display:"inline-flex",alignItems:"center",background:"rgba(0,0,0,0.25)",padding:"3px",borderRadius:"6px",gap:"2px"}:{display:"inline-flex",alignItems:"center",background:"#f1f5f9",border:"1px solid var(--border-color, #cbd5e1)",padding:"2px",borderRadius:"6px",gap:"2px"},u=l=>({padding:e?"4px 9px":"3px 8px",borderRadius:"4px",border:"none",fontSize:"15px",fontWeight:700,lineHeight:1,cursor:l?"not-allowed":"pointer",background:"transparent",color:e?l?"rgba(255,255,255,0.35)":"#ffffff":l?"#94a3b8":"#0f172a"}),c={fontSize:"12px",fontWeight:700,minWidth:"40px",textAlign:"center",color:e?"#ffffff":"#0f172a",userSelect:"none"};return o.jsxs("div",{style:s,title:"ফন্ট ও লোগোর সাইজ ছোট-বড় করুন",children:[o.jsx("button",{type:"button",onClick:m,disabled:d,title:"ছোট করুন (৫%)",style:u(d),children:"−"}),o.jsxs("span",{style:c,children:[$(p),"%"]}),o.jsx("button",{type:"button",onClick:f,disabled:a,title:"বড় করুন (৫%)",style:u(a),children:"+"})]})}export{K as D,ot as R,V as a,M as b,et as c,Z as d,it as e,tt as f,nt as o,Q as s};
