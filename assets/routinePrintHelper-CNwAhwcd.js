import{k as B,r as y,j as o,X as I,F as j}from"./index-D7EhA04N.js";import{P as z}from"./printer-CIEU1r6x.js";import{g as H,a as L}from"./madrasahPrintUtils-Jjq-64Kz.js";import{t as w,f as R}from"./helpers-CljGnr5z.js";/**
 * @license lucide-react v0.447.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T=B("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]),k="annur_routine_print_prefs_v1";function b(){try{const i=localStorage.getItem(k);if(i){const n=JSON.parse(i);return{orientation:n.orientation==="landscape"?"landscape":"portrait",copies:[1,2,3].includes(Number(n.copies))?Number(n.copies):1,includeHeader:n.includeHeader!==!1}}}catch{}return{orientation:"portrait",copies:1,includeHeader:!0}}function Y({isOpen:i,onClose:n,onConfirmPrint:t,modalTitle:c="রুটিন প্রিন্ট সেটিংস"}){const[s,e]=y.useState(()=>b().orientation),[l,m]=y.useState(()=>b().copies),[g,f]=y.useState(()=>b().includeHeader);if(y.useEffect(()=>{if(i){const a=b();e(a.orientation),m(a.copies),f(a.includeHeader)}},[i]),!i)return null;const p=()=>{const a={orientation:s,copies:l,includeHeader:g};try{localStorage.setItem(k,JSON.stringify(a))}catch{}n(),t(a)};return o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(15, 23, 42, 0.58)",backdropFilter:"blur(4px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1100,padding:"16px"},onClick:a=>{a.target===a.currentTarget&&n()},children:o.jsxs("div",{className:"card animate-scale-up",style:{width:"100%",maxWidth:"490px",padding:"22px 24px",borderRadius:"14px"},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"18px",paddingBottom:"12px",borderBottom:"1px solid var(--border-color)"},children:[o.jsxs("h3",{style:{margin:0,fontSize:"1.12rem",fontWeight:700,display:"flex",alignItems:"center",gap:"8px"},children:[o.jsx(z,{size:20,style:{color:"var(--primary)"}}),o.jsx("span",{children:c})]}),o.jsx("button",{type:"button",className:"btn-icon",onClick:n,title:"বন্ধ করুন",children:o.jsx(I,{size:18})})]}),o.jsxs("div",{style:{marginBottom:"18px"},children:[o.jsx("label",{className:"form-label",style:{fontWeight:700,fontSize:"0.88rem",marginBottom:"8px",display:"block"},children:"১. পৃষ্ঠা বিন্যাস (Page Orientation):"}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px"},children:[o.jsxs("button",{type:"button",onClick:()=>e("portrait"),style:{padding:"11px 12px",borderRadius:"10px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",fontWeight:s==="portrait"?700:500,background:s==="portrait"?"rgba(15, 118, 110, 0.1)":"var(--bg-secondary, #f8fafc)",border:s==="portrait"?"2px solid #0f766e":"1px solid var(--border-color)",color:s==="portrait"?"#0f766e":"var(--text-primary)"},children:[o.jsx(j,{size:20}),o.jsx("span",{style:{fontSize:"0.92rem"},children:"পোর্ট্রেট (Portrait)"}),o.jsx("span",{style:{fontSize:"0.73rem",opacity:.8},children:"খাড়া A4 (সুপারিশকৃত)"})]}),o.jsxs("button",{type:"button",onClick:()=>e("landscape"),style:{padding:"11px 12px",borderRadius:"10px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",fontWeight:s==="landscape"?700:500,background:s==="landscape"?"rgba(15, 118, 110, 0.1)":"var(--bg-secondary, #f8fafc)",border:s==="landscape"?"2px solid #0f766e":"1px solid var(--border-color)",color:s==="landscape"?"#0f766e":"var(--text-primary)"},children:[o.jsx(j,{size:20,style:{transform:"rotate(90deg)"}}),o.jsx("span",{style:{fontSize:"0.92rem"},children:"ল্যান্ডস্কেপ (Landscape)"}),o.jsx("span",{style:{fontSize:"0.73rem",opacity:.8},children:"আড়াআড়ি চওড়া পাতা"})]})]})]}),o.jsxs("div",{style:{marginBottom:"18px"},children:[o.jsx("label",{className:"form-label",style:{fontWeight:700,fontSize:"0.88rem",marginBottom:"8px",display:"block"},children:"২. প্রতি পাতায় কপি সংখ্যা:"}),o.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"10px"},children:[{val:1,title:"১ কপি",desc:"সম্পূর্ণ ১ পাতা"},{val:2,title:"২ কপি",desc:"১ পাতায় ২টি"},{val:3,title:"৩ কপি",desc:"১ পাতায় ৩টি"}].map(a=>{const d=l===a.val;return o.jsxs("button",{type:"button",onClick:()=>m(a.val),style:{padding:"10px 8px",borderRadius:"10px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",fontWeight:d?700:500,background:d?"rgba(5, 150, 105, 0.1)":"var(--bg-secondary, #f8fafc)",border:d?"2px solid #059669":"1px solid var(--border-color)",color:d?"#047857":"var(--text-primary)"},children:[o.jsx(T,{size:17}),o.jsx("span",{style:{fontSize:"0.92rem"},children:a.title}),o.jsx("span",{style:{fontSize:"0.72rem",opacity:.8},children:a.desc})]},a.val)})}),l>1&&o.jsx("div",{style:{marginTop:"7px",fontSize:"0.76rem",color:"#047857",fontWeight:600},children:"* প্রতিটি কপিতে মাদরাসা হেডার ও মাঝে কাটার দাগ (✂) যুক্ত থাকবে এবং পাতায় অটো-ফিট হবে।"})]}),o.jsxs("div",{style:{marginBottom:"20px",padding:"10px 14px",borderRadius:"10px",background:"var(--bg-secondary, #f8fafc)",border:"1px solid var(--border-color)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:"12px"},children:[o.jsxs("div",{children:[o.jsx("div",{style:{fontWeight:700,fontSize:"0.86rem"},children:"মাদরাসার অফিশিয়াল হেডার"}),o.jsx("div",{style:{fontSize:"0.75rem",color:"var(--text-muted)"},children:"আন্-নূর ইসলামিক একাডেমির লোগো, আরবি নাম ও ঠিকানাসহ"})]}),o.jsx("input",{type:"checkbox",checked:g,onChange:a=>f(a.target.checked),style:{width:"18px",height:"18px",accentColor:"#059669",cursor:"pointer"}})]}),o.jsxs("div",{style:{display:"flex",gap:"10px",justifyContent:"flex-end"},children:[o.jsx("button",{type:"button",className:"btn btn-secondary",onClick:n,style:{flex:1},children:"বাতিল"}),o.jsxs("button",{type:"button",className:"btn btn-primary",onClick:p,style:{flex:2,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"6px"},children:[o.jsx(z,{size:16})," প্রিন্ট প্রিভিউ শুরু করুন"]})]})]})})}const M=["রবিবার","সোমবার","মঙ্গলবার","বুধবার","বৃহস্পতিবার","শুক্রবার","শনিবার"],$={প্লে:1,play:1,"প্লে গ্রুপ":1,নার্সারি:2,nursery:2,কেজি:3,kg:3,প্রথম:4,"১ম":4,"প্রথম শ্রেণি":4,"class 1":4,দ্বিতিয়:5,"২য়":5,"দ্বিতিয় শ্রেণি":5,"class 2":5,তৃতিয়:6,"৩য়":6,"তৃতিয় শ্রেণি":6,"class 3":6,চতুর্থ:7,"৪র্থ":7,"চতুর্থ শ্রেণি":7,"class 4":7,পঞ্চম:8,"৫ম":8,"পঞ্চম শ্রেণি":8,"class 5":8,ষষ্ঠ:9,"৬ষ্ঠ":9,"ষষ্ঠ শ্রেণি":9,"class 6":9,সপ্তম:10,"৭ম":10,"সপ্তম শ্রেণি":10,"class 7":10,অষ্টম:11,"৮ম":11,"অষ্টম শ্রেণি":11,"class 8":11,নবম:12,"৯ম":12,"নবম শ্রেণি":12,"class 9":12,দশম:13,"১০ম":13,"দশম শ্রেণি":13,"class 10":13,নুরানি:14,"নুরানি বিভাগ":14,noorani:14,মক্তব:15,"মক্তব বিভাগ":15,maktab:15,নাজেরা:16,"নাজেরা বিভাগ":16,nazera:16,হিফজ:17,হেফজ:17,"হিফজ বিভাগ":17,"হেফজ বিভাগ":17,hifz:17,উর্দু:18,"উর্দু জামাত":18,urdu:18,তাইসির:19,"তাইসির জামাত":19,taisir:19,মিযান:20,"মিযান মুনশায়িব":20,"মিযান মুনশায়িব জামাত":20,"মিযান মুনশায়েব জামাত":20,mizan:20};function _(i){return String(i||"").normalize("NFC").trim().toLowerCase().replace(/য়/g,"য়").replace(/ী/g,"ি").replace(/ূ/g,"ু").replace(/\s+/g," ")}function v(i){const n=_(i);if(!n)return 999;if($[n]!==void 0)return $[n];for(const[t,c]of Object.entries($))if(n.startsWith(`${t} `)||n.includes(t))return c;return 999}function U(i=[]){return[...i||[]].sort((n,t)=>{const c=v((n==null?void 0:n.name)||(n==null?void 0:n.className)),s=v((t==null?void 0:t.name)||(t==null?void 0:t.className));if(c!==s)return c-s;const e=Number(n==null?void 0:n.order),l=Number(t==null?void 0:t.order);return Number.isFinite(e)&&Number.isFinite(l)&&e!==l?e-l:String((n==null?void 0:n.name)||(n==null?void 0:n.className)||"").localeCompare(String((t==null?void 0:t.name)||(t==null?void 0:t.className)||""),"bn")})}function N(i=[]){return[...i||[]].sort((n,t)=>{const c=v((n==null?void 0:n.className)||(n==null?void 0:n.name)),s=v((t==null?void 0:t.className)||(t==null?void 0:t.name));return c-s})}function r(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function C(i){if(!i)return"";const n=new Date(`${i}T00:00:00`);return Number.isNaN(n.getTime())?"":M[n.getDay()]}function O(i){if(!i)return"";const n=String(i).split("-");if(n.length!==3)return i;const[t,c,s]=n;return w(`${s}/${c}/${t.slice(-2)}`)}function X(i,n="আন্-নূর ইসলামিক একাডেমি"){const t=i.title||"সম্মিলিত ক্লাস রুটিন",c=i.startTime||"ক্লাস শুরু : সকাল ৮:৩০ টা।",s=i.footerNote||"",e=i.signatureRole||"প্রধান শিক্ষক,",l=i.signatureName||"",m=i.signatureOrg||n,g=(i.columns||[]).map(p=>{const a=p.label||"পিরিয়ড",d=p.subLabel||"";return`<th><div>${r(a)}</div>${d?`<div class="sub-col">${r(d)}</div>`:""}</th>`}).join(""),f=N(i.rows||[]).map((p,a)=>{const d=(i.columns||[]).map(x=>{const u=(p.cells&&p.cells[x.id]?String(p.cells[x.id]).trim():"")||"-";return`<td>${r(u).replace(/\n/g,"<br/>")}</td>`}).join("");return`<tr class="${a%2===1?"zebra":""}">
        <td class="class-col">${r(p.className)}</td>
        ${d}
      </tr>`}).join("");return{docTitle:t,bodyHtml:`
      <h1 class="routine-title">${r(t)}</h1>
      ${`<div class="routine-sub-time">${r(c)}</div>`}
      <table class="routine-matrix-table">
        <thead>
          <tr>
            <th class="class-head">শ্রেণি / সময়</th>
            ${g}
          </tr>
        </thead>
        <tbody>
          ${f}
        </tbody>
      </table>
      <div class="routine-footer-wrap">
        ${s?`<div class="routine-note-box">${r(s).replace(/\n/g,"<br/>")}</div>`:"<div></div>"}
        <div class="routine-sig-box">
          ${`<div>${r(e)}</div>`}
          ${l?`<div>${r(l)}</div>`:""}
          ${m?`<div>${r(m)}</div>`:""}
        </div>
      </div>
    `}}function K(i,n="আন্-নূর ইসলামিক একাডেমি"){var a;const t=((a=i==null?void 0:i.schedule)==null?void 0:a.kind)==="matrix"?i.schedule:i,c=(i==null?void 0:i.title)||(t==null?void 0:t.title)||"পরীক্ষার রুটিন",s=(t==null?void 0:t.startTime)||"পরীক্ষা শুরু : সকাল ৯ টা।",e=(t==null?void 0:t.footerNote)||"",l=(t==null?void 0:t.signatureRole)||"প্রধান শিক্ষক,",m=(t==null?void 0:t.signatureName)||"",g=(t==null?void 0:t.signatureOrg)||n,f=((t==null?void 0:t.dates)||[]).map(d=>{const x=d.dateLabel||O(d.date)||"তারিখ",u=d.dayLabel||C(d.date)||"";return`<th><div>${r(x)}</div>${u?`<div class="sub-col">${r(u)}</div>`:""}</th>`}).join(""),p=N((t==null?void 0:t.rows)||[]).map((d,x)=>{const u=((t==null?void 0:t.dates)||[]).map(h=>{const S=(d.cells&&d.cells[h.id]?String(d.cells[h.id]).trim():"")||"-";return`<td>${r(S).replace(/\n/g,"<br/>")}</td>`}).join("");return`<tr class="${x%2===1?"zebra":""}">
        <td class="class-col">${r(d.className)}</td>
        ${u}
      </tr>`}).join("");return{docTitle:c,bodyHtml:`
      <h1 class="routine-title">${r(c)}</h1>
      ${`<div class="routine-sub-time">${r(s)}</div>`}
      <table class="routine-matrix-table">
        <thead>
          <tr>
            <th class="class-head">তারিখ</th>
            ${f}
          </tr>
        </thead>
        <tbody>
          ${p}
        </tbody>
      </table>
      <div class="routine-footer-wrap">
        ${e?`<div class="routine-note-box">${r(e).replace(/\n/g,"<br/>")}</div>`:"<div></div>"}
        <div class="routine-sig-box">
          ${`<div>${r(l)}</div>`}
          ${m?`<div>${r(m)}</div>`:""}
          ${g?`<div>${r(g)}</div>`:""}
        </div>
      </div>
    `}}function q(i,n="আন্-নূর ইসলামিক একাডেমি"){const t=(i==null?void 0:i.title)||"পরীক্ষার রুটিন ও সময়সূচি",c=i.stream==="hifz"?"হিফজ বিভাগ":i.stream==="noorani"?"নূরানী বিভাগ":i.stream==="kitab"?"কিতাব বিভাগ":"সাধারণ বিভাগ",s=(Array.isArray(i.schedule)?i.schedule:[]).map((e,l)=>`
      <tr class="${l%2===1?"zebra":""}">
        <td>${w(l+1)}</td>
        <td>
          <div style="font-weight:700;">${r(R(e.date))}</div>
          <div style="font-size:0.85em; color:#475569;">${r(e.day||C(e.date))}</div>
        </td>
        <td style="text-align:left; font-weight:700;">${r(e.subjectName||e.subject||"—")}</td>
        <td>${w(e.totalMarks||100)}</td>
        <td>${r(e.startTime||"—")} থেকে ${r(e.endTime||"—")}</td>
        <td>${r(e.roomNo||"১০১")}</td>
      </tr>
    `).join("");return{docTitle:t,bodyHtml:`
      <h1 class="routine-title">${r(t)}</h1>
      <div class="routine-sub-time" style="text-align:center;">
        বিভাগ: ${r(c)}${i.className?` • শ্রেণি: ${r(i.className)}`:""}${i.examName?` • পরীক্ষা: ${r(i.examName)}`:""}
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
        <tbody>${s}</tbody>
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
    `}}function J({docTitle:i="রুটিন",bodyHtml:n="",orientation:t="portrait",copies:c=1,includeHeader:s=!0}){var h;const e=[1,2,3].includes(Number(c))?Number(c):1,l=t==="landscape"?"landscape":"portrait",m=typeof window<"u"&&((h=window.location)!=null&&h.origin)?window.location.origin:"",g=l==="portrait"?285:198,f=e>1?(e-1)*4:0,p=Math.floor((g-f)/e*10)/10,a=s?L({title:"",orientation:l,showWatermark:!1}):"",d=Array.from({length:e}).map((S,E)=>{const A=E<e-1?'<div class="copy-cut-divider"><span>✂ কাটার দাগ</span></div>':"";return`
        <div class="routine-copy-slot ${e>1?`copies-${e}`:"copies-1"}">
          <div class="routine-copy-inner">
            ${a}
            ${n}
          </div>
        </div>
        ${A}
      `}).join(""),x=`<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  ${m?`<base href="${r(m)}/" />`:""}
  <title>${r(i)}</title>
  ${H(l,{wrap:!0})}
  <style>
    @page {
      size: A4 ${l};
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
      ${e>1?`height: ${p}mm; max-height: ${p}mm;`:""}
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
      margin-bottom: ${e===3?"3px":e===2?"5px":"7px"} !important;
    }
    .routine-copy-slot .header-double-divider {
      margin-top: ${e>1?"2px":"4px"} !important;
      margin-bottom: ${e>1?"4px":"7px"} !important;
    }
    ${e>=2?`
      .routine-copy-slot .header-arabic-img {
        height: ${e===3?"20px":"24px"} !important;
      }
      .routine-copy-slot .col-center .header-logo-center {
        width: ${e===3?"30px":"38px"} !important;
        height: ${e===3?"30px":"38px"} !important;
        margin-bottom: 2px !important;
      }
      .routine-copy-slot .col-left .inst-title,
      .routine-copy-slot .col-right .inst-title-en {
        font-size: ${e===3?"11.5px":"12.5px"} !important;
        height: auto !important;
        line-height: 1.2 !important;
      }
      .routine-copy-slot .col-left .inst-sub,
      .routine-copy-slot .col-left .inst-city,
      .routine-copy-slot .col-right .inst-sub-en,
      .routine-copy-slot .col-right .inst-city-en,
      .routine-copy-slot .inst-board-line {
        font-size: ${e===3?"7.5px":"8px"} !important;
        height: auto !important;
        line-height: 1.25 !important;
      }
      .routine-copy-slot .phone-badge-single {
        font-size: ${e===3?"7px":"7.5px"} !important;
        padding: 1px 5px !important;
      }
      .routine-copy-slot .slogan-text-line {
        font-size: ${e===3?"7px":"7.5px"} !important;
      }
    `:""}

    /* Routine Content Styles */
    .routine-title {
      text-align: center;
      font-size: ${e===3?"14px":e===2?"16px":"19px"};
      font-weight: 800;
      margin: 0 0 ${e>1?"3px":"6px"} 0;
      color: #0f172a;
    }
    .routine-sub-time {
      font-size: ${e===3?"10.5px":e===2?"11.5px":"13px"};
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
      font-size: ${e===3?"10px":e===2?"11px":"12.5px"};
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
      width: ${l==="portrait"?"74px":"95px"};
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
      font-size: ${e===3?"9.5px":e===2?"10.5px":"12px"};
      line-height: 1.35;
      max-width: 65%;
      font-weight: 600;
    }
    .routine-sig-box {
      text-align: center;
      font-size: ${e===3?"10px":e===2?"11px":"12.5px"};
      line-height: 1.35;
      font-weight: 700;
      min-width: ${e>1?"165px":"200px"};
      margin-left: auto;
    }
    @media screen {
      body {
        background: #f1f5f9 !important;
        padding: 16px !important;
        padding-top: 62px !important;
      }
      .a4-routine-page {
        width: ${l==="portrait"?"210mm":"297mm"};
        margin: 0 auto;
        background: #ffffff;
        padding: ${e>1?"5mm 8mm":"8mm 10mm"};
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
        transform-origin: top center;
      }
    }
    @media print {
      #zoom-toolbar { display: none !important; }
      body { padding: 0 !important; background: #ffffff !important; }
      .a4-routine-page { width: 100% !important; box-shadow: none !important; padding: 0 !important; transform: none !important; }
    }
  </style>
</head>
<body>
  <div id="zoom-toolbar" style="position:fixed;top:0;left:0;right:0;z-index:9999;background:#1e293b;color:#fff;display:flex;align-items:center;justify-content:center;gap:10px;padding:10px 16px;box-shadow:0 2px 8px rgba(0,0,0,0.35);font-family:'Noto Sans Bengali',Arial,sans-serif;font-size:14px;">
    <button id="zoom-out" title="ছোট করুন" style="width:36px;height:36px;border-radius:8px;border:none;background:#334155;color:#fff;font-size:20px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;line-height:1;">−</button>
    <span id="zoom-label" style="min-width:52px;text-align:center;font-size:15px;font-weight:700;">৮০%</span>
    <button id="zoom-in" title="বড় করুন" style="width:36px;height:36px;border-radius:8px;border:none;background:#334155;color:#fff;font-size:20px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;line-height:1;">+</button>
    <div style="width:1px;height:28px;background:#475569;margin:0 4px;"></div>
    <button id="do-print" style="padding:8px 18px;border-radius:8px;border:none;background:#0f766e;color:#fff;font-size:14px;font-weight:700;cursor:pointer;display:flex;align-items:center;gap:6px;">🖨️ প্রিন্ট করুন</button>
    <span style="font-size:11px;opacity:0.6;margin-left:4px;">(এই বার প্রিন্টে দেখাবে না)</span>
  </div>
  <div class="a4-routine-page">
    ${d}
  </div>
  <script>
    (function initZoomControls() {
      var DEFAULT_SCALE = 0.80;
      var MIN_SCALE = 0.50;
      var MAX_SCALE = 1.80;
      var STEP = 0.10;
      var currentScale = DEFAULT_SCALE;

      function toBnDigits(num) {
        var bnNums = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
        return String(num).replace(/[0-9]/g, function(d) { return bnNums[+d]; });
      }

      function applyScale(scale) {
        currentScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, Math.round(scale * 100) / 100));
        var page = document.querySelector('.a4-routine-page');
        if (page) {
          page.style.transform = 'scale(' + currentScale.toFixed(2) + ')';
          page.style.transformOrigin = 'top center';
        }
        var pct = Math.round(currentScale * 100);
        var label = document.getElementById('zoom-label');
        if (label) label.textContent = toBnDigits(pct) + '%';
        var btnOut = document.getElementById('zoom-out');
        var btnIn  = document.getElementById('zoom-in');
        if (btnOut) btnOut.disabled = currentScale <= MIN_SCALE;
        if (btnIn)  btnIn.disabled  = currentScale >= MAX_SCALE;
      }

      window.addEventListener('DOMContentLoaded', function() {
        applyScale(DEFAULT_SCALE);
        document.getElementById('zoom-in').addEventListener('click', function() {
          applyScale(currentScale + STEP);
        });
        document.getElementById('zoom-out').addEventListener('click', function() {
          applyScale(currentScale - STEP);
        });
        document.getElementById('do-print').addEventListener('click', function() {
          window.print();
        });
      });
    })();
  <\/script>
</body>
</html>`,u=window.open("","_blank","width=1050,height=800");if(!u){alert("পপআপ ব্লক করা আছে! প্রিন্ট উইন্ডো ওপেন করতে ব্রাউজার পারমিশন দিন।");return}u.document.open(),u.document.write(x),u.document.close()}export{Y as R,N as a,K as b,q as c,X as d,J as o,U as s};
