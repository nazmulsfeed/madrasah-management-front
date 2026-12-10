import{i as M,r as y,j as o,X as T}from"./index-Bz3utVJa.js";import{P as S}from"./printer-52F4SgPo.js";import{F as C}from"./file-text-W7xyr1ef.js";import{g as A,a as L}from"./madrasahPrintUtils-Jjq-64Kz.js";import{t as k,f as O}from"./helpers-CljGnr5z.js";/**
 * @license lucide-react v0.447.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P=M("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]),B="annur_routine_print_prefs_v1";function v(){try{const i=localStorage.getItem(B);if(i){const n=JSON.parse(i);return{orientation:n.orientation==="landscape"?"landscape":"portrait",copies:[1,2,3].includes(Number(n.copies))?Number(n.copies):1,includeHeader:n.includeHeader!==!1}}}catch{}return{orientation:"portrait",copies:1,includeHeader:!0}}function J({isOpen:i,onClose:n,onConfirmPrint:t,modalTitle:p="রুটিন প্রিন্ট সেটিংস"}){const[d,s]=y.useState(()=>v().orientation),[e,u]=y.useState(()=>v().copies),[f,a]=y.useState(()=>v().includeHeader);if(y.useEffect(()=>{if(i){const l=v();s(l.orientation),u(l.copies),a(l.includeHeader)}},[i]),!i)return null;const m=()=>{const l={orientation:d,copies:e,includeHeader:f};try{localStorage.setItem(B,JSON.stringify(l))}catch{}n(),t(l)};return o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(15, 23, 42, 0.58)",backdropFilter:"blur(4px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1100,padding:"16px"},onClick:l=>{l.target===l.currentTarget&&n()},children:o.jsxs("div",{className:"card animate-scale-up",style:{width:"100%",maxWidth:"490px",padding:"22px 24px",borderRadius:"14px"},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"18px",paddingBottom:"12px",borderBottom:"1px solid var(--border-color)"},children:[o.jsxs("h3",{style:{margin:0,fontSize:"1.12rem",fontWeight:700,display:"flex",alignItems:"center",gap:"8px"},children:[o.jsx(S,{size:20,style:{color:"var(--primary)"}}),o.jsx("span",{children:p})]}),o.jsx("button",{type:"button",className:"btn-icon",onClick:n,title:"বন্ধ করুন",children:o.jsx(T,{size:18})})]}),o.jsxs("div",{style:{marginBottom:"18px"},children:[o.jsx("label",{className:"form-label",style:{fontWeight:700,fontSize:"0.88rem",marginBottom:"8px",display:"block"},children:"১. পৃষ্ঠা বিন্যাস (Page Orientation):"}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px"},children:[o.jsxs("button",{type:"button",onClick:()=>s("portrait"),style:{padding:"11px 12px",borderRadius:"10px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",fontWeight:d==="portrait"?700:500,background:d==="portrait"?"rgba(15, 118, 110, 0.1)":"var(--bg-secondary, #f8fafc)",border:d==="portrait"?"2px solid #0f766e":"1px solid var(--border-color)",color:d==="portrait"?"#0f766e":"var(--text-primary)"},children:[o.jsx(C,{size:20}),o.jsx("span",{style:{fontSize:"0.92rem"},children:"পোর্ট্রেট (Portrait)"}),o.jsx("span",{style:{fontSize:"0.73rem",opacity:.8},children:"খাড়া A4 (সুপারিশকৃত)"})]}),o.jsxs("button",{type:"button",onClick:()=>s("landscape"),style:{padding:"11px 12px",borderRadius:"10px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",fontWeight:d==="landscape"?700:500,background:d==="landscape"?"rgba(15, 118, 110, 0.1)":"var(--bg-secondary, #f8fafc)",border:d==="landscape"?"2px solid #0f766e":"1px solid var(--border-color)",color:d==="landscape"?"#0f766e":"var(--text-primary)"},children:[o.jsx(C,{size:20,style:{transform:"rotate(90deg)"}}),o.jsx("span",{style:{fontSize:"0.92rem"},children:"ল্যান্ডস্কেপ (Landscape)"}),o.jsx("span",{style:{fontSize:"0.73rem",opacity:.8},children:"আড়াআড়ি চওড়া পাতা"})]})]})]}),o.jsxs("div",{style:{marginBottom:"18px"},children:[o.jsx("label",{className:"form-label",style:{fontWeight:700,fontSize:"0.88rem",marginBottom:"8px",display:"block"},children:"২. প্রতি পাতায় কপি সংখ্যা:"}),o.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"10px"},children:[{val:1,title:"১ কপি",desc:"সম্পূর্ণ ১ পাতা"},{val:2,title:"২ কপি",desc:"১ পাতায় ২টি"},{val:3,title:"৩ কপি",desc:"১ পাতায় ৩টি"}].map(l=>{const c=e===l.val;return o.jsxs("button",{type:"button",onClick:()=>u(l.val),style:{padding:"10px 8px",borderRadius:"10px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",fontWeight:c?700:500,background:c?"rgba(5, 150, 105, 0.1)":"var(--bg-secondary, #f8fafc)",border:c?"2px solid #059669":"1px solid var(--border-color)",color:c?"#047857":"var(--text-primary)"},children:[o.jsx(P,{size:17}),o.jsx("span",{style:{fontSize:"0.92rem"},children:l.title}),o.jsx("span",{style:{fontSize:"0.72rem",opacity:.8},children:l.desc})]},l.val)})}),e>1&&o.jsx("div",{style:{marginTop:"7px",fontSize:"0.76rem",color:"#047857",fontWeight:600},children:"* প্রতিটি কপিতে মাদরাসা হেডার ও মাঝে কাটার দাগ (✂) যুক্ত থাকবে এবং পাতায় অটো-ফিট হবে।"})]}),o.jsxs("div",{style:{marginBottom:"20px",padding:"10px 14px",borderRadius:"10px",background:"var(--bg-secondary, #f8fafc)",border:"1px solid var(--border-color)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:"12px"},children:[o.jsxs("div",{children:[o.jsx("div",{style:{fontWeight:700,fontSize:"0.86rem"},children:"মাদরাসার অফিশিয়াল হেডার"}),o.jsx("div",{style:{fontSize:"0.75rem",color:"var(--text-muted)"},children:"আন্-নূর ইসলামিক একাডেমির লোগো, আরবি নাম ও ঠিকানাসহ"})]}),o.jsx("input",{type:"checkbox",checked:f,onChange:l=>a(l.target.checked),style:{width:"18px",height:"18px",accentColor:"#059669",cursor:"pointer"}})]}),o.jsxs("div",{style:{display:"flex",gap:"10px",justifyContent:"flex-end"},children:[o.jsx("button",{type:"button",className:"btn btn-secondary",onClick:n,style:{flex:1},children:"বাতিল"}),o.jsxs("button",{type:"button",className:"btn btn-primary",onClick:m,style:{flex:2,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"6px"},children:[o.jsx(S,{size:16})," প্রিন্ট প্রিভিউ শুরু করুন"]})]})]})})}const F=["রবিবার","সোমবার","মঙ্গলবার","বুধবার","বৃহস্পতিবার","শুক্রবার","শনিবার"],j={প্লে:1,play:1,"প্লে গ্রুপ":1,নার্সারি:2,nursery:2,কেজি:3,kg:3,প্রথম:4,"১ম":4,"প্রথম শ্রেণি":4,"class 1":4,দ্বিতিয়:5,"২য়":5,"দ্বিতিয় শ্রেণি":5,"class 2":5,তৃতিয়:6,"৩য়":6,"তৃতিয় শ্রেণি":6,"class 3":6,চতুর্থ:7,"৪র্থ":7,"চতুর্থ শ্রেণি":7,"class 4":7,পঞ্চম:8,"৫ম":8,"পঞ্চম শ্রেণি":8,"class 5":8,ষষ্ঠ:9,"৬ষ্ঠ":9,"ষষ্ঠ শ্রেণি":9,"class 6":9,সপ্তম:10,"৭ম":10,"সপ্তম শ্রেণি":10,"class 7":10,অষ্টম:11,"৮ম":11,"অষ্টম শ্রেণি":11,"class 8":11,নবম:12,"৯ম":12,"নবম শ্রেণি":12,"class 9":12,দশম:13,"১০ম":13,"দশম শ্রেণি":13,"class 10":13,নুরানি:14,"নুরানি বিভাগ":14,noorani:14,মক্তব:15,"মক্তব বিভাগ":15,maktab:15,নাজেরা:16,"নাজেরা বিভাগ":16,nazera:16,হিফজ:17,হেফজ:17,"হিফজ বিভাগ":17,"হেফজ বিভাগ":17,hifz:17,উর্দু:18,"উর্দু জামাত":18,urdu:18,খুসুসি:19,"খুসুসি জামাত":19,khususi:19,তাইসির:20,"তাইসির জামাত":20,"তাইসীর জামাত":20,taisir:20,মিযান:21,"মিযান মুনশায়িব":21,"মিযান মুনশায়িব জামাত":21,"মিযান মুনশায়েব জামাত":21,"মীযান জামাত":21,mizan:21,নাহবেমীর:22,"নাহবেমীর জামাত":22,হেদায়াতুন্নাহু:23,"হেদায়াতুন্নাহু জামাত":23,কাফিয়া:24,"কাফিয়া জামাত":24,"শরহে জামি":25,"শরহে জামি জামাত":25,"শরহে বেকায়া":26,"শরহে বেকায়া জামাত":26,জালালাইন:27,"জালালাইন জামাত":27,মিশকাত:28,"মিশকাত জামাত":28,"দাওরায়ে হাদিস":29,"দাওরায়ে হাদিস জামাত (তাকমিল)":29,ইফতা:30,"ইফতা জামাত":30};function W(i){return String(i||"").normalize("NFC").trim().toLowerCase().replace(/য়/g,"য়").replace(/ী/g,"ি").replace(/ূ/g,"ু").replace(/\s+/g," ")}function $(i){const n=W(i);if(!n)return 999;if(j[n]!==void 0)return j[n];for(const[t,p]of Object.entries(j))if(n.startsWith(`${t} `)||n.includes(t))return p;return 999}function G(i=[]){return[...i||[]].sort((n,t)=>{const p=$((n==null?void 0:n.name)||(n==null?void 0:n.className)),d=$((t==null?void 0:t.name)||(t==null?void 0:t.className));if(p!==d)return p-d;const s=Number(n==null?void 0:n.order),e=Number(t==null?void 0:t.order);return Number.isFinite(s)&&Number.isFinite(e)&&s!==e?s-e:String((n==null?void 0:n.name)||(n==null?void 0:n.className)||"").localeCompare(String((t==null?void 0:t.name)||(t==null?void 0:t.className)||""),"bn")})}function H(i=[]){return[...i||[]].sort((n,t)=>{const p=$((n==null?void 0:n.className)||(n==null?void 0:n.name)),d=$((t==null?void 0:t.className)||(t==null?void 0:t.name));return p-d})}function U(i,n=1){const t=typeof n=="number"&&n>0?n:1;return`${(parseFloat(i)*t).toFixed(3)}rem`}function r(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function I(i){if(!i)return"";const n=new Date(`${i}T00:00:00`);return Number.isNaN(n.getTime())?"":F[n.getDay()]}function D(i){if(!i)return"";const n=String(i).split("-");if(n.length!==3)return i;const[t,p,d]=n;return k(`${d}/${p}/${t.slice(-2)}`)}function V(i,n="আন্-নূর ইসলামিক একাডেমি"){const t=i.title||"সম্মিলিত ক্লাস রুটিন",p=i.startTime||"ক্লাস শুরু : সকাল ৮:৩০ টা।",d=i.footerNote||"",s=i.signatureRole||"প্রধান শিক্ষক,",e=i.signatureName||"",u=i.signatureOrg||n,f=(i.columns||[]).map(m=>{const l=m.label||"পিরিয়ড",c=m.subLabel||"";return`<th><div>${r(l)}</div>${c?`<div class="sub-col">${r(c)}</div>`:""}</th>`}).join(""),a=H(i.rows||[]).map((m,l)=>{const c=(i.columns||[]).map(g=>{const h=(m.cells&&m.cells[g.id]?String(m.cells[g.id]).trim():"")||"-";return`<td>${r(h).replace(/\n/g,"<br/>")}</td>`}).join("");return`<tr class="${l%2===1?"zebra":""}">
        <td class="class-col">${r(m.className)}</td>
        ${c}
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
          ${a}
        </tbody>
      </table>
      <div class="routine-footer-wrap">
        ${d?`<div class="routine-note-box">${r(d).replace(/\n/g,"<br/>")}</div>`:"<div></div>"}
        <div class="routine-sig-box">
          ${`<div>${r(s)}</div>`}
          ${e?`<div>${r(e)}</div>`:""}
          ${u?`<div>${r(u)}</div>`:""}
        </div>
      </div>
    `}}function Q(i,n="আন্-নূর ইসলামিক একাডেমি"){var l;const t=((l=i==null?void 0:i.schedule)==null?void 0:l.kind)==="matrix"?i.schedule:i,p=(i==null?void 0:i.title)||(t==null?void 0:t.title)||"পরীক্ষার রুটিন",d=(t==null?void 0:t.startTime)||"পরীক্ষা শুরু : সকাল ৯ টা।",s=(t==null?void 0:t.footerNote)||"",e=(t==null?void 0:t.signatureRole)||"প্রধান শিক্ষক,",u=(t==null?void 0:t.signatureName)||"",f=(t==null?void 0:t.signatureOrg)||n,a=((t==null?void 0:t.dates)||[]).map(c=>{const g=c.dateLabel||D(c.date)||"তারিখ",h=c.dayLabel||I(c.date)||"";return`<th><div>${r(g)}</div>${h?`<div class="sub-col">${r(h)}</div>`:""}</th>`}).join(""),m=H((t==null?void 0:t.rows)||[]).map((c,g)=>{const h=((t==null?void 0:t.dates)||[]).map(b=>{const w=(c.cells&&c.cells[b.id]?String(c.cells[b.id]).trim():"")||"-";return`<td>${r(w).replace(/\n/g,"<br/>")}</td>`}).join("");return`<tr class="${g%2===1?"zebra":""}">
        <td class="class-col">${r(c.className)}</td>
        ${h}
      </tr>`}).join("");return{docTitle:p,bodyHtml:`
      <h1 class="routine-title">${r(p)}</h1>
      ${`<div class="routine-sub-time">${r(d)}</div>`}
      <table class="routine-matrix-table">
        <thead>
          <tr>
            <th class="class-head">তারিখ</th>
            ${a}
          </tr>
        </thead>
        <tbody>
          ${m}
        </tbody>
      </table>
      <div class="routine-footer-wrap">
        ${s?`<div class="routine-note-box">${r(s).replace(/\n/g,"<br/>")}</div>`:"<div></div>"}
        <div class="routine-sig-box">
          ${`<div>${r(e)}</div>`}
          ${u?`<div>${r(u)}</div>`:""}
          ${f?`<div>${r(f)}</div>`:""}
        </div>
      </div>
    `}}function Z(i,n="আন্-নূর ইসলামিক একাডেমি"){const t=(i==null?void 0:i.title)||"পরীক্ষার রুটিন ও সময়সূচি",p=i.stream==="hifz"?"হিফজ বিভাগ":i.stream==="noorani"?"নূরানী বিভাগ":i.stream==="kitab"?"কিতাব বিভাগ":"সাধারণ বিভাগ",d=(Array.isArray(i.schedule)?i.schedule:[]).map((s,e)=>`
      <tr class="${e%2===1?"zebra":""}">
        <td>${k(e+1)}</td>
        <td>
          <div style="font-weight:700;">${r(O(s.date))}</div>
          <div style="font-size:0.85em; color:#475569;">${r(s.day||I(s.date))}</div>
        </td>
        <td style="text-align:left; font-weight:700;">${r(s.subjectName||s.subject||"—")}</td>
        <td>${k(s.totalMarks||100)}</td>
        <td>${r(s.startTime||"—")} থেকে ${r(s.endTime||"—")}</td>
        <td>${r(s.roomNo||"১০১")}</td>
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
    `}}function tt({docTitle:i="রুটিন",bodyHtml:n="",orientation:t="portrait",copies:p=1,includeHeader:d=!0,fontScale:s=1}){var z;const e=[1,2,3].includes(Number(p))?Number(p):1,u=t==="landscape"?"landscape":"portrait",f=typeof s=="number"&&s>=.7&&s<=1.8?s:1,a=N=>`calc(${N}px * var(--rs, 1))`,m=typeof window<"u"&&((z=window.location)!=null&&z.origin)?window.location.origin:"",l=u==="portrait"?285:198,c=e>1?(e-1)*4:0,g=Math.floor((l-c)/e*10)/10,h=d?L({title:"",orientation:u,showWatermark:!1}):"",b=Array.from({length:e}).map((N,R)=>{const E=R<e-1?'<div class="copy-cut-divider"><span>✂ কাটার দাগ</span></div>':"";return`
        <div class="routine-copy-slot ${e>1?`copies-${e}`:"copies-1"}">
          <div class="routine-copy-inner">
            ${h}
            ${n}
          </div>
        </div>
        ${E}
      `}).join(""),w=`<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  ${m?`<base href="${r(m)}/" />`:""}
  <title>${r(i)}</title>
  ${A(u,{wrap:!0})}
  <style>
    @page {
      size: A4 ${u};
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
      --rs: ${f.toFixed(2)};
      width: 100%;
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
    }
    .routine-copy-slot {
      width: 100%;
      position: relative;
      overflow: ${e>1?"hidden":"visible"};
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

    /* Header & Logo Scaling (scales proportionally with --rs, wraps cleanly without horizontal clipping) */
    .routine-copy-slot .official-header {
      margin-bottom: ${a(e===3?3:e===2?5:7)} !important;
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
      margin-top: ${a(e>1?2:4)} !important;
      margin-bottom: ${a(e>1?4:7)} !important;
    }
    .routine-copy-slot .header-arabic-img {
      height: ${a(e===3?20:e===2?24:30)} !important;
      width: auto !important;
      max-width: 100% !important;
      object-fit: contain;
    }
    .routine-copy-slot .col-center .header-logo-center {
      width: ${a(e===3?30:e===2?38:52)} !important;
      height: ${a(e===3?30:e===2?38:52)} !important;
      margin-bottom: ${a(2)} !important;
    }
    .routine-copy-slot .col-left .inst-title,
    .routine-copy-slot .col-right .inst-title-en {
      font-size: ${a(e===3?11.5:e===2?12.5:15.5)} !important;
      height: auto !important;
      line-height: 1.2 !important;
    }
    .routine-copy-slot .col-left .inst-sub,
    .routine-copy-slot .col-left .inst-city,
    .routine-copy-slot .col-right .inst-sub-en,
    .routine-copy-slot .col-right .inst-city-en,
    .routine-copy-slot .inst-board-line {
      font-size: ${a(e===3?7.5:e===2?8:10)} !important;
      height: auto !important;
      line-height: 1.25 !important;
    }
    .routine-copy-slot .phone-badge-single {
      font-size: ${a(e===3?7:e===2?7.5:9)} !important;
      padding: ${a(1.5)} ${a(6)} !important;
    }
    .routine-copy-slot .slogan-text-line {
      font-size: ${a(e===3?7:e===2?7.5:9)} !important;
    }

    /* Routine Content Styles */
    .routine-title {
      text-align: center;
      font-size: ${a(e===3?14:e===2?16:19)};
      font-weight: 800;
      margin: 0 0 ${a(e>1?3:6)} 0;
      color: #0f172a;
    }
    .routine-sub-time {
      font-size: ${a(e===3?10.5:e===2?11.5:13)};
      font-weight: 700;
      margin: 0 0 ${a(e>1?4:6)} 0;
      color: #1e293b;
    }
    table.routine-matrix-table {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
      margin-bottom: ${a(e===3?5:e===2?7:12)};
    }
    table.routine-matrix-table th,
    table.routine-matrix-table td {
      border: 1.3px solid #1f2937;
      padding: ${a(e===3?3:e===2?4:6)} ${a(e===3?3:e===2?4:5)};
      text-align: center;
      vertical-align: middle;
      font-size: ${a(e===3?10:e===2?11:12.5)};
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
      width: ${u==="portrait"?"15%":"12%"};
    }
    .routine-footer-wrap {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 14px;
      margin-top: ${a(e>1?3:6)};
    }
    .routine-note-box {
      border: 1.2px solid #1f2937;
      padding: ${a(e>1?4:7)} ${a(e>1?7:10)};
      font-size: ${a(e===3?9.5:e===2?10.5:12)};
      line-height: 1.35;
      max-width: 65%;
      font-weight: 600;
      word-break: break-word;
    }
    .routine-sig-box {
      text-align: center;
      font-size: ${a(e===3?10:e===2?11:12.5)};
      line-height: 1.35;
      font-weight: 700;
      min-width: ${e>1?"165px":"200px"};
      margin-left: auto;
    }
    @media screen {
      body {
        background: #f1f5f9 !important;
        padding: 16px !important;
        padding-top: 66px !important;
      }
      .a4-routine-page {
        width: ${u==="portrait"?"210mm":"297mm"};
        margin: 0 auto;
        background: #ffffff;
        padding: ${e>1?"5mm 8mm":"8mm 10mm"};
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
    ${b}
  </div>
  <script>
    (function () {
      var MIN = 0.70, MAX = 1.80, STEP = 0.05;
      var scale = ${f.toFixed(2)};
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
  <\/script>
</body>
</html>`,x=window.open("","_blank","width=1050,height=800");if(!x){alert("পপআপ ব্লক করা আছে! প্রিন্ট উইন্ডো ওপেন করতে ব্রাউজার পারমিশন দিন।");return}x.document.open(),x.document.write(w),x.document.close()}export{J as R,H as a,Q as b,U as c,Z as d,V as e,tt as o,G as s};
