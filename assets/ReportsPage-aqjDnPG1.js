import{a as Zt,r as l,j as e,a9 as Gt,E as se,R as nt,G as at,U as V,I as ye,o as Jt,C as rt,s as Xt,F as it,H as lt,h as ve,b as qt,D as ot,c as F}from"./index-BQg1NuGC.js";import{g as Kt,f as X}from"./helpers-CljGnr5z.js";import{g as We,a as Ie,b as Re}from"./madrasahPrintUtils-Jjq-64Kz.js";import{M as Qt}from"./MadrasahLetterhead-cIZjHAyc.js";import{D as dt,P as es}from"./PrintSignatureRoleSelector-Ddc9AFWs.js";import{P as ts}from"./PrintFooterSignatures-vXTY3PiB.js";import{C as ct}from"./circle-alert-D8FziMja.js";import{P as ne}from"./printer-DPmeJSfK.js";import{F as pt}from"./file-text-DVeFaBeO.js";import"./plus-BTSMj71K.js";const D=v=>v?"৳"+Number(v).toLocaleString("en-IN"):"৳০",je=["","জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"],we={present:"উপস্থিত",absent:"অনুপস্থিত",late:"বিলম্বিত",half_day:"অর্ধদিন",on_leave:"ছুটি"},U={present:"#22c55e",absent:"#ef4444",late:"#f59e0b",half_day:"#3b82f6",on_leave:"#8b5cf6"};function u({icon:v,title:f,value:S,sub:m,color:C="teal"}){const T={teal:{bg:"rgba(20, 184, 166, 0.15)",color:"#14b8a6"},blue:{bg:"rgba(59, 130, 246, 0.15)",color:"#3b82f6"},amber:{bg:"rgba(245, 158, 11, 0.15)",color:"#f59e0b"},green:{bg:"rgba(34, 197, 94, 0.15)",color:"#22c55e"},red:{bg:"rgba(239, 68, 68, 0.15)",color:"#ef4444"},purple:{bg:"rgba(168, 85, 247, 0.15)",color:"#a855f7"}},A=T[C]||T.teal;return e.jsxs("div",{className:"stats-card",children:[e.jsx("div",{className:"stats-card-icon",style:{background:A.bg,color:A.color},children:e.jsx(v,{size:22})}),e.jsx("div",{className:"stats-card-value",children:S}),e.jsx("div",{className:"stats-card-label",children:f}),m&&e.jsx("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)",marginTop:"4px"},children:m})]})}function y({value:v,max:f,color:S="#14b8a6",label:m}){const C=f>0?Math.round(v/f*100):0;return e.jsxs("div",{style:{marginBottom:"12px"},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:"0.82rem",marginBottom:"4px"},children:[e.jsx("span",{style:{color:"var(--text-secondary)"},children:m}),e.jsxs("span",{style:{color:S,fontWeight:600},children:[v," (",C,"%)"]})]}),e.jsx("div",{style:{height:"8px",background:"var(--border-color)",borderRadius:"100px",overflow:"hidden"},children:e.jsx("div",{style:{height:"100%",width:`${C}%`,background:S,borderRadius:"100px",transition:"width 0.6s ease"}})})]})}function xt({segments:v,size:f=100}){const m=f/2,C=f/2,T=2*Math.PI*38,A=v.reduce((o,b)=>o+b.value,0);let k=0;return e.jsxs("svg",{width:f,height:f,style:{transform:"rotate(-90deg)"},children:[e.jsx("circle",{cx:m,cy:C,r:38,fill:"none",stroke:"var(--border-color)",strokeWidth:"16"}),v.map((o,b)=>{if(A===0)return null;const j=o.value/A*T,Z=T-k;return k+=j,e.jsx("circle",{cx:m,cy:C,r:38,fill:"none",stroke:o.color,strokeWidth:"16",strokeDasharray:`${j} ${T-j}`,strokeDashoffset:Z},b)})]})}function gt({records:v,month:f,year:S}){const m=new Date(S,f,0).getDate(),C=new Date(S,f-1,1).getDay(),T=["রবি","সোম","মঙ্গল","বুধ","বৃহ","শুক্র","শনি"],A={};v.forEach(o=>{const b=new Date(o.date);A[b.getUTCDate()]=o.status});const k=[];for(let o=0;o<C;o++)k.push(e.jsx("div",{style:{width:"36px",height:"36px"}},`e${o}`));for(let o=1;o<=m;o++){const b=A[o],j=b?U[b]:"var(--card-bg)",Z=b?"none":"1px solid var(--border-color)";k.push(e.jsx("div",{title:b?`${o} — ${we[b]}`:`${o}`,style:{width:"36px",height:"36px",borderRadius:"8px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.78rem",fontWeight:600,background:j,border:Z,color:b?"#fff":"var(--text-secondary)",cursor:"default",transition:"transform 0.15s",position:"relative"},children:o},o))}return e.jsxs("div",{children:[e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(7, 36px)",gap:"6px",marginBottom:"6px"},children:T.map(o=>e.jsx("div",{style:{width:"36px",textAlign:"center",fontSize:"0.7rem",color:"var(--text-muted)",fontWeight:600},children:o},o))}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(7, 36px)",gap:"6px"},children:k}),e.jsx("div",{style:{display:"flex",gap:"12px",marginTop:"12px",flexWrap:"wrap"},children:Object.entries(we).map(([o,b])=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"4px",fontSize:"0.75rem"},children:[e.jsx("div",{style:{width:"10px",height:"10px",borderRadius:"3px",background:U[o]}}),e.jsx("span",{style:{color:"var(--text-muted)"},children:b})]},o))})]})}function gs(){var Je,Xe,qe,Ke,Qe,et,tt,st;const{user:v}=Zt(),{madrasahName:f,branchName:S}=Kt(v),[m,C]=l.useState(null),[T,A]=l.useState(!0),[k,o]=l.useState(null),b=l.useRef(null),[j,Z]=l.useState("portrait"),[q,mt]=l.useState(()=>{try{const t=localStorage.getItem("annur_footer_roles__reports");return t?JSON.parse(t):dt}catch{return dt}}),[Se,ht]=l.useState([]),[ft,bt]=l.useState([]),[ut,yt]=l.useState([]),[ae,vt]=l.useState(""),[re,Te]=l.useState(new Date().getMonth()+1),[ie,Be]=l.useState(new Date().getFullYear()),[z,jt]=l.useState(null),[Le,De]=l.useState(!1),[le,wt]=l.useState(""),[oe,_e]=l.useState(new Date().getMonth()+1),[de,Me]=l.useState(new Date().getFullYear()),[$,St]=l.useState(null),[Pe,Fe]=l.useState(!1),[ce,kt]=l.useState(""),[ke,zt]=l.useState(""),[_,$t]=l.useState(null),[Ee,Oe]=l.useState(!1),ze=()=>new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Dhaka"}),[pe,Nt]=l.useState(ze()),[xe,Ct]=l.useState(ze()),[ge,At]=l.useState(ze()),[E,Ue]=l.useState("single"),[K,Wt]=l.useState("all"),[$e,It]=l.useState(""),[p,Rt]=l.useState(null),[Tt,me]=l.useState(!1),[Y,Ye]=l.useState("landscape"),[B,he]=l.useState("full"),[c,Bt]=l.useState(null),[He,Ve]=l.useState(!1),[Ze,ss]=l.useState([]);l.useEffect(()=>{if(k){const t=setTimeout(()=>o(null),4e3);return()=>clearTimeout(t)}},[k]);const Ne=async()=>{A(!0);try{const t=await F.get("/reports/summary");t.data.success&&C(t.data.data)}catch(t){console.error("Failed to fetch report",t),o({type:"error",message:"রিপোর্ট লোড করতে সমস্যা হয়েছে"})}finally{A(!1)}};l.useEffect(()=>{Ne(),(async()=>{try{const[s,i,r]=await Promise.all([F.get("/students"),F.get("/teachers"),F.get("/exams")]);s.data.success&&ht(s.data.data||[]),i.data.success&&bt(i.data.data||[]),r.data.success&&yt(r.data.data.exams||r.data.data||[])}catch{}})()},[]);const Lt=async()=>{if(ae){De(!0);try{const t=await F.get(`/reports/student-attendance?studentId=${ae}&month=${re}&year=${ie}`);t.data.success&&jt(t.data.data)}catch{o({type:"error",message:"উপস্থিতি ডেটা লোড করতে সমস্যা হয়েছে"})}finally{De(!1)}}},Dt=async()=>{if(le){Fe(!0);try{const t=await F.get(`/reports/teacher-attendance?teacherId=${le}&month=${oe}&year=${de}`);t.data.success&&St(t.data.data)}catch{o({type:"error",message:"শিক্ষক উপস্থিতি ডেটা লোড করতে সমস্যা হয়েছে"})}finally{Fe(!1)}}},_t=async()=>{if(ce){Oe(!0);try{const t=`studentId=${ce}${ke?`&examId=${ke}`:""}`,s=await F.get(`/reports/student-marks?${t}`);s.data.success&&$t(s.data.data)}catch{o({type:"error",message:"নম্বর ডেটা লোড করতে সমস্যা হয়েছে"})}finally{Oe(!1)}}},Mt=async()=>{Ve(!0);try{const t=new URLSearchParams;E==="single"?t.set("date",pe):(t.set("startDate",xe),t.set("endDate",ge)),K&&K!=="all"&&t.set("classLevel",K),$e&&t.set("studentId",$e);const[s,i]=await Promise.all([F.get("/attendance/punch-report?"+t.toString()),F.get("/attendance/summary-report?"+t.toString())]);s.data.success&&Rt(s.data.data),i.data.success&&Bt(i.data.data)}catch{o({type:"error",message:"পাঞ্চ রিপোর্ট লোড করতে সমস্যা হয়েছে"})}finally{Ve(!1)}},Pt=(t="landscape",s="full")=>{var N,ee,G,te,J,ue;if(!((N=p==null?void 0:p.records)!=null&&N.length)&&!((ee=c==null?void 0:c.summary)!=null&&ee.length))return;const i=window.open("","_blank","width=1050,height=800");if(!i){window.print();return}const r=E==="single"?X(pe):`${X(xe)} হতে ${X(ge)}`,g=Ze.find(n=>n._id===K),d=g?g.name:"সকল শ্রেণি",a=(c==null?void 0:c.totals)||{total:0,present:0,absent:0,late:0,on_leave:0},x=(s==="full"||s==="summary_only")&&((G=c==null?void 0:c.summary)==null?void 0:G.length)>0,P=(s==="full"||s==="punch_only")&&((te=p==null?void 0:p.records)==null?void 0:te.length)>0,w=`<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <title>${f} — বায়োমেট্রিক পাঞ্চ রিপোর্ট (${S}) - ${r}</title>
  <style id="page-orientation-style">
    ${We(t,{wrap:!1})}
  </style>
  <style>
    * { box-sizing: border-box; }
    .meta-bar { 
      display: flex; 
      justify-content: space-between; 
      font-size: 11px; 
      background: #f8fafc; 
      border: 1px solid #e2e8f0; 
      border-radius: 6px; 
      padding: 6px 12px; 
      margin-bottom: 12px; 
    }
    .meta-bar span { font-weight: 700; color: #0f172a; }
    
    .stats-row { 
      display: flex; 
      gap: 10px; 
      margin-bottom: 14px; 
    }
    .stat-box { 
      flex: 1; 
      padding: 6px 10px; 
      border-radius: 6px; 
      border: 1px solid #e2e8f0; 
      text-align: center; 
    }
    .stat-val { font-size: 16px; font-weight: 800; font-family: 'Inter', sans-serif; }
    .stat-lbl { font-size: 10px; color: #64748b; font-weight: 600; }

    .section-title { 
      font-size: 13px; 
      font-weight: 700; 
      color: #0f172a; 
      margin: 14px 0 6px 0; 
      border-bottom: 1px solid #cbd5e1; 
      padding-bottom: 4px; 
    }

    table { width: 100%; border-collapse: collapse; font-size: 11px; margin-bottom: 12px; }
    th, td { border: 1px solid #cbd5e1; padding: 5px 7px; vertical-align: middle; }
    th { background: #f1f5f9; color: #0f172a; font-weight: 700; text-align: left; }
    .text-center { text-align: center; }
    .badge { display: inline-block; padding: 2px 6px; border-radius: 8px; font-size: 9.5px; font-weight: 700; }
    .badge-present { background: #dcfce7; color: #15803d; border: 1px solid #86efac; }
    .badge-absent { background: #fee2e2; color: #b91c1c; border: 1px solid #fca5a5; }
    .badge-late { background: #fef3c7; color: #b45309; border: 1px solid #fde68a; }
    .badge-on_leave { background: #dbeafe; color: #1d4ed8; border: 1px solid #93c5fd; }
    .badge-not_assigned { background: #f1f5f9; color: #64748b; border: 1px solid #cbd5e1; }
    .punch-pill { display: inline-block; background: #ecfdf5; color: #047857; border: 1px solid #a7f3d0; border-radius: 4px; padding: 1px 4px; font-size: 9.5px; margin: 1px; white-space: nowrap; }
    .footer { margin-top: 14px; font-size: 10px; color: #94a3b8; display: flex; justify-content: space-between; border-top: 1px dashed #cbd5e1; padding-top: 6px; }

    @media print {
      .no-print { display: none !important; }
      body { padding: 0 !important; }
      table { page-break-inside: auto; }
      tr { page-break-inside: avoid; page-break-after: auto; }
      thead { display: table-header-group; }
    }
  </style>
</head>
<body>
  <!-- Interactive Print Toolbar -->
  <div class="no-print" style="background: #0f172a; color: #fff; padding: 10px 16px; margin-bottom: 16px; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
    <div style="font-weight: 700; font-size: 13px; display: flex; align-items: center; gap: 8px;">
      <span>🖨️ প্রিন্ট প্রিভিউ</span>
      <span style="font-size: 11px; font-weight: normal; color: #94a3b8;">(প্রয়োজনে ওরিয়েন্টেশন পরিবর্তন করতে পারেন)</span>
    </div>
    <div style="display: flex; gap: 8px; align-items: center;">
      <button onclick="changeOrientation('portrait')" id="btn-portrait" style="padding: 6px 12px; border-radius: 6px; border: 1px solid #475569; background: ${t==="portrait"?"#0284c7":"#1e293b"}; color: #fff; cursor: pointer; font-size: 12px; font-weight: 600;">📄 পোর্ট্রেট (লম্বালম্বি)</button>
      <button onclick="changeOrientation('landscape')" id="btn-landscape" style="padding: 6px 12px; border-radius: 6px; border: 1px solid #475569; background: ${t==="landscape"?"#0284c7":"#1e293b"}; color: #fff; cursor: pointer; font-size: 12px; font-weight: 600;">📑 ল্যান্ডস্কেপ (আড়াআড়ি)</button>
      <button onclick="window.print()" style="padding: 6px 16px; border-radius: 6px; border: none; background: #10b981; color: #fff; cursor: pointer; font-size: 13px; font-weight: 700; margin-left: 8px;">🖨️ প্রিন্ট / PDF ডাউনলোড</button>
    </div>
  </div>

  <div class="print-sheet-container">
    <div class="print-content-layer">
      ${Ie({title:`বায়োমেট্রিক উপস্থিতি ও পাঞ্চ রিপোর্ট ${s==="full"?"(সম্পূর্ণ রিপোর্ট)":s==="punch_only"?"(ব্যক্তিগত পাঞ্চ লগ)":"(শ্রেণি সারসংক্ষেপ)"}`,orientation:t,metaLeft:`তারিখ/সময়কাল: <strong>${r}</strong> | শ্রেণি: <strong>${d}</strong>`,metaRight:`মোট উপস্থিতি রেকর্ড: <strong>${a.total||((J=p==null?void 0:p.records)==null?void 0:J.length)||0} টি</strong>`})}

  <div class="meta-bar">
    <div>তারিখ/সময়কাল: <span>${r}</span></div>
    <div>শ্রেণি: <span>${d}</span></div>
    <div>মোট উপস্থিতি রেকর্ড: <span>${a.total||((ue=p==null?void 0:p.records)==null?void 0:ue.length)||0} টি</span></div>
  </div>

  ${s==="full"||s==="summary_only"?`
    <div class="stats-row">
      <div class="stat-box" style="background: #f8fafc;">
        <div class="stat-val" style="color: #0284c7;">${a.total||0}</div>
        <div class="stat-lbl">মোট রেকর্ড</div>
      </div>
      <div class="stat-box" style="background: #f0fdf4;">
        <div class="stat-val" style="color: #16a34a;">${a.present||0}</div>
        <div class="stat-lbl">উপস্থিত</div>
      </div>
      <div class="stat-box" style="background: #fef2f2;">
        <div class="stat-val" style="color: #dc2626;">${a.absent||0}</div>
        <div class="stat-lbl">অনুপস্থিত</div>
      </div>
      <div class="stat-box" style="background: #fffbeb;">
        <div class="stat-val" style="color: #d97706;">${a.late||0}</div>
        <div class="stat-lbl">বিলম্ব</div>
      </div>
      <div class="stat-box" style="background: #eff6ff;">
        <div class="stat-val" style="color: #2563eb;">${a.on_leave||0}</div>
        <div class="stat-lbl">ছুটি</div>
      </div>
    </div>
  `:""}

  ${x?`
    <div class="section-title">📊 শ্রেণি-ভিত্তিক উপস্থিতির সারসংক্ষেপ</div>
    <table>
      <thead>
        <tr>
          <th style="width: 85px;">তারিখ</th>
          <th>শ্রেণি</th>
          <th class="text-center" style="width: 60px;">মোট</th>
          <th class="text-center" style="width: 60px; color: #16a34a;">উপস্থিত</th>
          <th class="text-center" style="width: 60px; color: #dc2626;">অনুপস্থিত</th>
          <th class="text-center" style="width: 60px; color: #d97706;">বিলম্ব</th>
          <th class="text-center" style="width: 60px; color: #2563eb;">ছুটি</th>
          <th class="text-center" style="width: 75px;">উপস্থিতি হার</th>
        </tr>
      </thead>
      <tbody>
        ${c.summary.map(n=>{const L=n.total>0?Math.round(n.present/n.total*100):0;return`
            <tr>
              <td>${n.date}</td>
              <td><strong>${n.classLevel}</strong></td>
              <td class="text-center" style="font-weight: 700;">${n.total}</td>
              <td class="text-center" style="color: #16a34a; font-weight: 700;">${n.present}</td>
              <td class="text-center" style="color: #dc2626; font-weight: 700;">${n.absent}</td>
              <td class="text-center" style="color: #d97706; font-weight: 700;">${n.late}</td>
              <td class="text-center" style="color: #2563eb; font-weight: 700;">${n.on_leave}</td>
              <td class="text-center" style="font-weight: 700;">${L}%</td>
            </tr>
          `}).join("")}
      </tbody>
    </table>
  `:""}

  ${P?`
    <div class="section-title">📋 শিক্ষার্থীদের ব্যক্তিগত পাঞ্চ লগ (${p.records.length} টি রেকর্ড)</div>
    <table>
      <thead>
        <tr>
          <th class="text-center" style="width: 30px;">#</th>
          <th style="width: 80px;">তারিখ</th>
          <th>শিক্ষার্থীর নাম</th>
          <th style="width: 75px;">আইডি</th>
          <th class="text-center" style="width: 85px;">শ্রেণি</th>
          <th class="text-center" style="width: 65px;">স্ট্যাটাস</th>
          <th class="text-center" style="width: 70px;">ইন-টাইম</th>
          <th class="text-center" style="width: 70px;">আউট-টাইম</th>
          <th class="text-center" style="width: 50px;">পাঞ্চ</th>
          <th>পাঞ্চ সময়সূচি</th>
        </tr>
      </thead>
      <tbody>
        ${p.records.map((n,L)=>`
          <tr>
            <td class="text-center">${L+1}</td>
            <td style="white-space: nowrap;">${n.date}</td>
            <td><strong>${n.student.name||"—"}</strong></td>
            <td>${n.student.studentId||"—"}</td>
            <td class="text-center">${n.student.className||"—"}</td>
            <td class="text-center">
              <span class="badge badge-${n.status}">${Ce(n.status)}</span>
            </td>
            <td class="text-center" style="font-weight: 700; color: #059669;">${n.inTime||"—"}</td>
            <td class="text-center" style="font-weight: 700; color: #4f46e5;">${n.outTime||"—"}</td>
            <td class="text-center" style="font-weight: 700;">${n.punchCount} বার</td>
            <td>
              ${n.punchTimes&&n.punchTimes.length>0?n.punchTimes.map((H,Vt)=>'<span class="punch-pill">'+(Vt+1)+". "+H+"</span>").join(""):"—"}
            </td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `:""}

  ${Re(q)}

  <div class="footer">
    <div>প্রিন্ট তারিখ ও সময়: ${new Date().toLocaleString("bn-BD",{timeZone:"Asia/Dhaka"})}</div>
    <div>আন্-নূর ইসলামিক একাডেমি ডিজিটাল ম্যানেজমেন্ট সিস্টেম</div>
  </div>
    </div>
  </div>

  <script>
    function changeOrientation(mode) {
      var styleTag = document.getElementById('page-orientation-style');
      var btnPort = document.getElementById('btn-portrait');
      var btnLand = document.getElementById('btn-landscape');
      if (mode === 'landscape') {
        styleTag.innerHTML = '@page { size: A4 landscape; margin: 8mm 10mm; }';
        btnLand.style.background = '#0284c7';
        btnPort.style.background = '#1e293b';
      } else {
        styleTag.innerHTML = '@page { size: A4 portrait; margin: 10mm 12mm; }';
        btnPort.style.background = '#0284c7';
        btnLand.style.background = '#1e293b';
      }
    }
    window.onload = function() {
      setTimeout(function() {
        window.print();
      }, 400);
    };
  <\/script>
</body>
</html>`;i.document.open(),i.document.write(w),i.document.close()},Ft=()=>{var d;if(!((d=c==null?void 0:c.summary)!=null&&d.length))return;const t=[["তারিখ","শ্রেণি","মোট শিক্ষার্থী","উপস্থিত","অনুপস্থিত","বিলম্ব","ছুটি","উপস্থিতি হার (%)"]];c.summary.forEach(a=>{const x=a.total>0?Math.round(a.present/a.total*100):0;t.push([a.date,a.classLevel,a.total,a.present,a.absent,a.late,a.on_leave,`${x}%`])});const s=t.map(a=>a.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(",")).join(`
`),i=new Blob(["\uFEFF"+s],{type:"text/csv;charset=utf-8;"}),r=URL.createObjectURL(i),g=document.createElement("a");g.href=r,g.download=`attendance-summary-${E==="single"?pe:xe+"-to-"+ge}.csv`,g.click(),URL.revokeObjectURL(r)},Et=()=>{var d;if(!((d=p==null?void 0:p.records)!=null&&d.length))return;const t=[["তারিখ","নাম","ID","শ্রেণি","সেকশন","স্ট্যাটাস","ইন-টাইম","আউট-টাইম","পাঞ্চ সংখ্যা","সকল পাঞ্চ লগ"]];p.records.forEach(a=>{t.push([a.date,a.student.name,a.student.studentId,a.student.className,a.student.section,a.status,a.inTime||"-",a.outTime||"-",a.punchCount,(a.punchTimes||[]).join(" | ")])});const s=t.map(a=>a.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(",")).join(`
`),i=new Blob(["\uFEFF"+s],{type:"text/csv;charset=utf-8;"}),r=URL.createObjectURL(i),g=document.createElement("a");g.href=r,g.download="punch-report.csv",g.click(),URL.revokeObjectURL(r)},Ce=t=>({present:"উপস্থিত",absent:"অনুপস্থিত",late:"বিলম্ব",on_leave:"ছুটি",not_assigned:"নির্ধারিত নয়"})[t]||t,Q=t=>({present:"#10b981",absent:"#ef4444",late:"#f59e0b",on_leave:"#3b82f6",not_assigned:"#94a3b8"})[t]||"#94a3b8",Ot=(t=j)=>{if(!m)return;const s=window.open("","_blank","width=1000,height=850");if(!s){window.print();return}const i=m.students||{total:0,active:0,male:0,female:0,byClass:[]},r=m.teachers||{total:0,active:0,regular:0,hifz:0},g=m.attendance||{today:{},byClass:[]},d=m.exams||{total:0,upcoming:0,ongoing:0,completed:0,grades:{},recent:[]},a=m.finance||{invoiced:0,paid:0,outstanding:0,collectionRate:0},x=d.grades||{avgMarks:0,passCount:0,failCount:0},P=g.today||{present:0,absent:0,late:0,rate:0},w={};(i.byClass||[]).forEach(n=>{w[n.className]={name:n.className,total:n.count,present:"—",rate:"—"}}),(g.byClass||[]).forEach(n=>{w[n.className]?(w[n.className].present=n.present,w[n.className].rate=n.rate?`${n.rate}%`:"—"):w[n.className]={name:n.className,total:n.total||0,present:n.present,rate:n.rate?`${n.rate}%`:"—"}});const N=Object.values(w),ee=N.length>6,G=Math.ceil(N.length/2),te=ee?N.slice(0,G):N,J=ee?N.slice(G):[],ue=`<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <title>${f} — সার্বিক সমন্বিত প্রতিবেদন ও পরিসংখ্যান</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style id="page-orientation-style">
    ${We(t,{wrap:!1})}
  </style>
  <style>
    * { box-sizing: border-box; }
    .no-print-bar {
      background: #0f172a;
      color: #fff;
      padding: 8px 16px;
      margin-bottom: 12px;
      border-radius: 8px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 13px;
    }
    .metrics-bar {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      margin-bottom: 8px;
    }
    .metric-card {
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 6px 8px;
      background: #f8fafc;
      text-align: center;
    }
    .metric-title {
      font-size: 10px;
      font-weight: 700;
      color: #475569;
    }
    .metric-num {
      font-size: 15px;
      font-weight: 800;
      color: #0f766e;
      line-height: 1.2;
      font-family: 'Inter', sans-serif;
    }
    .metric-sub {
      font-size: 8.5px;
      color: #64748b;
      margin-top: 1px;
    }
    .sec-header {
      font-size: 10.5px;
      font-weight: 800;
      color: #0f172a;
      background: #f1f5f9;
      border-left: 3px solid #0f766e;
      padding: 2.5px 8px;
      margin: 6px 0 4px 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    table.compact-tbl {
      width: 100%;
      border-collapse: collapse;
      font-size: 8.5pt;
      margin-bottom: 6px;
    }
    table.compact-tbl th {
      background: #f1f5f9;
      color: #0f172a;
      font-weight: 700;
      padding: 3px 5px;
      border: 1px solid #cbd5e1;
      text-align: center;
      font-size: 8.5pt;
    }
    table.compact-tbl td {
      padding: 2.5px 5px;
      border: 1px solid #cbd5e1;
      font-size: 8.2pt;
      vertical-align: middle;
    }
    table.compact-tbl tr:nth-child(even) { background: #f8fafc; }
    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
    .badge-status {
      display: inline-block;
      padding: 1px 5px;
      border-radius: 3px;
      font-size: 7.5pt;
      font-weight: 700;
    }
    .badge-published { background: #dcfce7; color: #15803d; }
    .badge-completed { background: #e0f2fe; color: #0369a1; }
    .badge-ongoing { background: #fef3c7; color: #b45309; }
    .badge-upcoming { background: #f1f5f9; color: #475569; }
    
    @media print {
      .no-print { display: none !important; }
      body { padding: 0 !important; }
      .print-sheet-container {
        display: flex !important;
        flex-direction: column !important;
        min-height: 100% !important;
        justify-content: space-between !important;
      }
      .print-content-layer {
        display: flex !important;
        flex-direction: column !important;
        min-height: 100% !important;
        justify-content: space-between !important;
      }
      .print-footer-signatures {
        margin-top: auto !important;
        padding-top: 16px !important;
        page-break-inside: avoid !important;
        break-inside: avoid !important;
      }
    }
  </style>
</head>
<body>
  <div class="no-print no-print-bar">
    <div style="font-weight: 700;">🖨️ সার্বিক সমন্বিত প্রাতিষ্ঠানিক প্রতিবেদন — প্রিন্ট প্রিভিউ</div>
    <div style="display: flex; gap: 8px; align-items: center;">
      <button onclick="changeOrientation('portrait')" id="btn-portrait" style="padding: 5px 12px; border-radius: 6px; border: 1px solid #475569; background: ${t==="portrait"?"#0f766e":"#1e293b"}; color: #fff; cursor: pointer; font-size: 12px;">📄 পোর্ট্রেট</button>
      <button onclick="changeOrientation('landscape')" id="btn-landscape" style="padding: 5px 12px; border-radius: 6px; border: 1px solid #475569; background: ${t==="landscape"?"#0f766e":"#1e293b"}; color: #fff; cursor: pointer; font-size: 12px;">🖼️ ল্যান্ডস্কেপ</button>
      <button onclick="window.print()" style="padding: 5px 16px; border-radius: 6px; border: none; background: #10b981; color: #fff; cursor: pointer; font-weight: 700; font-size: 12px;">🖨️ প্রিন্ট করুন</button>
      <button onclick="window.close()" style="padding: 5px 12px; border-radius: 6px; border: none; background: #475569; color: #fff; cursor: pointer; font-size: 12px;">✕ বন্ধ</button>
    </div>
  </div>

  <div class="print-sheet-container">
    <div class="print-content-layer">
      <div>
        ${Ie({title:"সার্বিক সমন্বিত প্রাতিষ্ঠানিক প্রতিবেদন ও পরিসংখ্যান",orientation:t,metaLeft:`<strong>শাখা:</strong> ${S} | <strong>প্রতিবেদন:</strong> প্রাতিষ্ঠানিক সমন্বিত সারসংক্ষেপ`,metaRight:`<strong>তারিখ:</strong> ${new Date().toLocaleDateString("bn-BD",{year:"numeric",month:"long",day:"numeric"})}`})}

        <!-- ১. প্রধান ৪টি মেট্রিক্স বার -->
        <div class="metrics-bar">
          <div class="metric-card">
            <div class="metric-title">শিক্ষার্থী পরিসংখ্যান</div>
            <div class="metric-num">${i.total} জন</div>
            <div class="metric-sub">সক্রিয়: ${i.active} | ছাত্র: ${i.male} | ছাত্রী: ${i.female}</div>
          </div>
          <div class="metric-card">
            <div class="metric-title">শিক্ষক ও স্টাফ</div>
            <div class="metric-num">${r.total} জন</div>
            <div class="metric-sub">সক্রিয়: ${r.active} | জেনারেল: ${r.regular} | হিফজ: ${r.hifz}</div>
          </div>
          <div class="metric-card">
            <div class="metric-title">দৈনিক উপস্থিতি হার</div>
            <div class="metric-num" style="color: #16a34a;">${P.rate}%</div>
            <div class="metric-sub">উপস্থিত: ${P.present} | অনুপস্থিত: ${P.absent} | বিলম্ব: ${P.late}</div>
          </div>
          <div class="metric-card">
            <div class="metric-title">ফি আদায় হার</div>
            <div class="metric-num" style="color: #0284c7;">${a.collectionRate}%</div>
            <div class="metric-sub">আদায়: ${D(a.paid)} | বকেয়া: ${D(a.outstanding)}</div>
          </div>
        </div>

        <!-- ২. শ্রেণিভিত্তিক শিক্ষার্থী ও উপস্থিতি টেবিল (পাশাপাশি ২টি কলামে সাজানো যাতে উল্লম্বভাবে অর্ধেক জায়গা নেয়) -->
        <div class="sec-header">
          <span>📊 শ্রেণি-ভিত্তিক শিক্ষার্থী সংখ্যা ও উপস্থিতি বিবরণী</span>
          <span style="font-size: 9px; font-weight: normal; color: #64748b;">মোট শ্রেণি: ${N.length} টি</span>
        </div>
        <table class="compact-tbl">
          <thead>
            <tr>
              <th style="width: 25px;">#</th>
              <th style="text-align: left;">শ্রেণি</th>
              <th style="width: 55px;">শিক্ষার্থী</th>
              <th style="width: 55px;">উপস্থিত</th>
              <th style="width: 50px;">হার</th>
              ${J.length>0?`
                <th style="width: 25px; border-left: 2px solid #94a3b8;">#</th>
                <th style="text-align: left;">শ্রেণি</th>
                <th style="width: 55px;">শিক্ষার্থী</th>
                <th style="width: 55px;">উপস্থিত</th>
                <th style="width: 50px;">হার</th>
              `:""}
            </tr>
          </thead>
          <tbody>
            ${te.length===0?`
              <tr><td colspan="5" style="text-align:center; color:#64748b; padding:8px;">কোনো শ্রেণির তথ্য পাওয়া যায়নি</td></tr>
            `:te.map((n,L)=>{const H=J[L];return`
                <tr>
                  <td style="text-align: center; color: #64748b;">${L+1}</td>
                  <td style="font-weight: 600;">${n.name}</td>
                  <td style="text-align: center; font-weight: 700;">${n.total}</td>
                  <td style="text-align: center; color: #16a34a; font-weight: 700;">${n.present}</td>
                  <td style="text-align: center; font-weight: 700;">${n.rate}</td>
                  ${H?`
                    <td style="text-align: center; color: #64748b; border-left: 2px solid #94a3b8;">${G+L+1}</td>
                    <td style="font-weight: 600;">${H.name}</td>
                    <td style="text-align: center; font-weight: 700;">${H.total}</td>
                    <td style="text-align: center; color: #16a34a; font-weight: 700;">${H.present}</td>
                    <td style="text-align: center; font-weight: 700;">${H.rate}</td>
                  `:J.length>0?`
                    <td colspan="5" style="border-left: 2px solid #94a3b8; background: #f8fafc;"></td>
                  `:""}
                </tr>
              `}).join("")}
          </tbody>
        </table>

        <!-- ৩. পরীক্ষা ও আর্থিক সারসংক্ষেপ (২ কলামে পাশাপাশি) -->
        <div class="grid-2">
          <!-- বাম কলাম: পরীক্ষা ও ফলাফল -->
          <div>
            <div class="sec-header">
              <span>📝 পরীক্ষা ও ফলাফল সারসংক্ষেপ</span>
              <span style="font-size: 9px; font-weight: normal; color: #64748b;">মোট পরীক্ষা: ${d.total} টি</span>
            </div>
            <table class="compact-tbl">
              <tbody>
                <tr>
                  <td style="font-weight: 600; width: 38%;">পরীক্ষা পরিসংখ্যান</td>
                  <td colspan="2">চলমান: <strong>${d.ongoing}</strong> | সমাপ্ত: <strong>${d.completed}</strong> | আসন্ন: <strong>${d.upcoming}</strong></td>
                </tr>
                <tr>
                  <td style="font-weight: 600;">ফলাফল সারসংক্ষেপ</td>
                  <td colspan="2">উত্তীর্ণ: <strong style="color: #16a34a;">${x.passCount}</strong> | অনুত্তীর্ণ: <strong style="color: #dc2626;">${x.failCount}</strong> | গড়: <strong>${x.avgMarks}</strong></td>
                </tr>
                <tr>
                  <td style="font-weight: 600;">গ্রেড বণ্টন</td>
                  <td colspan="2" style="font-size: 7.8pt;">
                    A+: <strong>${x.aPlus||0}</strong> | A: <strong>${x.a||0}</strong> | A-: <strong>${x.aMinus||0}</strong> | B: <strong>${x.b||0}</strong> | C: <strong>${x.c||0}</strong> | F: <strong style="color: #dc2626;">${x.failCount||0}</strong>
                  </td>
                </tr>
              </tbody>
            </table>

            ${d.recent&&d.recent.length>0?`
              <div style="font-size: 9px; font-weight: 700; margin-bottom: 2px; color: #475569;">সাম্প্রতিক পরীক্ষাসমূহ:</div>
              <table class="compact-tbl">
                <thead>
                  <tr>
                    <th style="text-align: left;">পরীক্ষার নাম</th>
                    <th>শ্রেণি</th>
                    <th>তারিখ</th>
                    <th>অবস্থা</th>
                  </tr>
                </thead>
                <tbody>
                  ${d.recent.slice(0,3).map(n=>{var L;return`
                    <tr>
                      <td style="font-weight: 600;">${n.name}</td>
                      <td style="text-align: center;">${((L=n.classLevel)==null?void 0:L.name)||"সকল শ্রেণি"}</td>
                      <td style="text-align: center; white-space: nowrap;">${n.startDate?X(n.startDate):"—"}</td>
                      <td style="text-align: center;">
                        <span class="badge-status badge-${n.status}">
                          ${n.status==="upcoming"?"আসন্ন":n.status==="ongoing"?"চলমান":n.status==="completed"?"সমাপ্ত":"প্রকাশিত"}
                        </span>
                      </td>
                    </tr>
                  `}).join("")}
                </tbody>
              </table>
            `:""}
          </div>

          <!-- ডান কলাম: আর্থিক সারসংক্ষেপ -->
          <div>
            <div class="sec-header">
              <span>💳 আর্থিক সংক্ষেপ ও ফি আদায়ের অগ্রগতি</span>
              <span style="font-size: 9px; font-weight: normal; color: #16a34a;">হার: ${a.collectionRate}%</span>
            </div>
            <table class="compact-tbl">
              <tbody>
                <tr>
                  <td style="font-weight: 600; width: 48%;">মোট ধার্যকৃত বিল (Invoiced)</td>
                  <td style="text-align: right; font-weight: 700;">${D(a.invoiced)}</td>
                </tr>
                <tr>
                  <td style="font-weight: 600; color: #16a34a;">আদায়কৃত ফি (Paid)</td>
                  <td style="text-align: right; font-weight: 700; color: #16a34a;">${D(a.paid)}</td>
                </tr>
                <tr>
                  <td style="font-weight: 600; color: #dc2626;">বকেয়া পরিমাণ (Outstanding)</td>
                  <td style="text-align: right; font-weight: 700; color: #dc2626;">${D(a.outstanding)}</td>
                </tr>
                <tr>
                  <td style="font-weight: 600;">আদায়ের অগ্রগতি (Collection Rate)</td>
                  <td style="text-align: right; font-weight: 800; color: #0284c7;">${a.collectionRate}%</td>
                </tr>
              </tbody>
            </table>

            <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 6px; padding: 6px 8px; margin-top: 4px;">
              <div style="display: flex; justify-content: space-between; font-size: 9px; font-weight: 700; margin-bottom: 3px;">
                <span>আদায় অগ্রগতি (${a.collectionRate}%)</span>
                <span>বকেয়া (${100-(a.collectionRate||0)}%)</span>
              </div>
              <div style="background: #e2e8f0; border-radius: 4px; height: 8px; overflow: hidden; display: flex;">
                <div style="background: #10b981; width: ${a.collectionRate||0}%; height: 100%;"></div>
                <div style="background: #ef4444; width: ${100-(a.collectionRate||0)}%; height: 100%;"></div>
              </div>
              <div style="display: flex; justify-content: space-between; font-size: 8px; color: #64748b; margin-top: 3px;">
                <span>🟢 আদায়: ${D(a.paid)}</span>
                <span>🔴 বকেয়া: ${D(a.outstanding)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ৪. অফিসিয়াল ফুটার সিগনেচার (সরাসরি পেজের নিচে স্থিতিশীল থাকবে স্টুডেন্ট লিস্ট পেজের মতো) -->
      <div style="margin-top: auto; padding-top: 14px;">
        ${Re(q)}
        <div style="margin-top: 8px; font-size: 8pt; color: #64748b; display: flex; justify-content: space-between; border-top: 1px solid #cbd5e1; padding-top: 4px;">
          <span>মুদ্রণের তারিখ ও সময়: ${new Date().toLocaleString("bn-BD",{timeZone:"Asia/Dhaka"})}</span>
          <span>আন্-নূর ইসলামিক একাডেমি ডিজিটাল ম্যানেজমেন্ট সিস্টেম</span>
        </div>
      </div>
    </div>
  </div>

  <script>
    function changeOrientation(mode) {
      var styleTag = document.getElementById('page-orientation-style');
      var btnPort = document.getElementById('btn-portrait');
      var btnLand = document.getElementById('btn-landscape');
      if (mode === 'landscape') {
        styleTag.innerHTML = '@page { size: A4 landscape; margin: 6mm 8mm; }';
        btnLand.style.background = '#0f766e';
        btnPort.style.background = '#1e293b';
      } else {
        styleTag.innerHTML = '@page { size: A4 portrait; margin: 6mm 10mm; }';
        btnPort.style.background = '#0f766e';
        btnLand.style.background = '#1e293b';
      }
    }
    window.onload = function() {
      setTimeout(function() {
        window.print();
      }, 400);
    };
  <\/script>
</body>
</html>`;s.document.open(),s.document.write(ue),s.document.close()},Ut=()=>{Ot(j)},Yt=()=>{var d,a;if(!_)return;const t=window.open("","_blank","width=950,height=800");if(!t){window.print();return}const s=((d=_.student)==null?void 0:d.name)||"—",i=((a=_.student)==null?void 0:a.studentId)||"—",r=_.examResults||[],g=`<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <title>${f} — শিক্ষার্থীর পরীক্ষার নম্বর (${s})</title>
  <style id="page-orientation-style">
    ${We("portrait",{wrap:!1})}
  </style>
  <style>
    * { box-sizing: border-box; }
    .student-badge-box {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 8px 14px;
      margin-bottom: 12px;
      font-size: 11.5px;
    }
    .student-badge-box strong { color: #0f172a; }
    .exam-block {
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      margin-bottom: 14px;
      padding: 10px 12px;
      page-break-inside: avoid;
    }
    .exam-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
      padding-bottom: 4px;
      border-bottom: 1px dashed #cbd5e1;
    }
    .exam-title { font-size: 13px; font-weight: 700; color: #0f172a; }
    .exam-meta { font-size: 11px; font-weight: 700; color: #0369a1; }
    table { width: 100%; border-collapse: collapse; font-size: 10.5px; margin: 0; }
    th, td { border: 1px solid #cbd5e1; padding: 4px 6px; vertical-align: middle; }
    th { background: #f1f5f9; color: #0f172a; font-weight: 700; text-align: center; }
    .text-center { text-align: center; }
    .grade-pill { display: inline-block; padding: 1px 6px; border-radius: 4px; font-size: 9.5px; font-weight: 700; background: #f1f5f9; color: #334155; }
    @media print {
      .no-print { display: none !important; }
      body { padding: 0 !important; }
      .exam-block { break-inside: avoid; }
    }
  </style>
</head>
<body>
  <div class="no-print" style="background: #0f172a; color: #fff; padding: 10px 16px; margin-bottom: 14px; border-radius: 8px; display: flex; justify-content: space-between; align-items: center;">
    <div style="font-weight: 700; font-size: 13px;">🖨️ শিক্ষার্থীর পরীক্ষার নম্বর — প্রিন্ট প্রিভিউ</div>
    <div style="display: flex; gap: 8px;">
      <button onclick="window.print()" style="padding: 6px 18px; border-radius: 6px; border: none; background: #10b981; color: #fff; cursor: pointer; font-size: 13px; font-weight: 700;">🖨️ প্রিন্ট করুন</button>
      <button onclick="window.close()" style="padding: 6px 14px; border-radius: 6px; border: none; background: #475569; color: #fff; cursor: pointer; font-size: 13px;">✕ বন্ধ করুন</button>
    </div>
  </div>

  <div class="print-sheet-container">
    <div class="print-content-layer">
      ${Ie({title:"শিক্ষার্থীর পরীক্ষার নম্বর ও ফলাফল বিবরণী",orientation:"portrait",metaLeft:`শিক্ষার্থীর নাম: <strong>${s}</strong> (আইডি: <strong>${i}</strong>)`,metaRight:`মোট পরীক্ষা: <strong>${r.length} টি</strong>`})}

      <div class="student-badge-box">
        <div>শিক্ষার্থী: <strong>${s}</strong> | আইডি: <strong>${i}</strong></div>
        <div>প্রিন্ট তারিখ: <strong>${new Date().toLocaleDateString("bn-BD")}</strong></div>
      </div>

      ${r.length===0?'<p style="text-align: center; color: #64748b; padding: 20px;">কোনো পরীক্ষার নম্বর পাওয়া যায়নি</p>':r.map(x=>{var P;return`
        <div class="exam-block">
          <div class="exam-header">
            <span class="exam-title">📖 ${((P=x.exam)==null?void 0:P.name)||"পরীক্ষা"}</span>
            <span class="exam-meta">মোট প্রাপ্ত: ${x.totalObtained}/${x.totalMarks} (শতকরা: ${x.overallPercentage}%)</span>
          </div>
          <table>
            <thead>
              <tr>
                <th style="text-align: left; width: 40%;">বিষয়</th>
                <th>প্রাপ্ত নম্বর</th>
                <th>মোট নম্বর</th>
                <th>শতাংশ</th>
                <th>গ্রেড</th>
              </tr>
            </thead>
            <tbody>
              ${(x.subjects||[]).map(w=>{var N;return`
                <tr>
                  <td style="font-weight: 600;">${((N=w.subject)==null?void 0:N.name)||"—"}</td>
                  <td class="text-center" style="font-weight: 700; color: #047857;">${w.marksObtained}</td>
                  <td class="text-center">${w.totalMarks}</td>
                  <td class="text-center">${w.percentage}%</td>
                  <td class="text-center"><span class="grade-pill">${w.grade||"—"}</span></td>
                </tr>
              `}).join("")}
            </tbody>
          </table>
        </div>
      `}).join("")}

      ${Re(q)}
    </div>
  </div>
</body>
</html>`;t.document.open(),t.document.write(g),t.document.close()},fe=(t,s,i,r,g)=>{let d=i+g,a=r;d>12&&(d=1,a++),d<1&&(d=12,a--),t(d),s(a)};if(T)return e.jsxs("div",{className:"flex-center",style:{minHeight:"60vh",flexDirection:"column",gap:"16px"},children:[e.jsx("div",{className:"spinner"}),e.jsx("p",{className:"text-muted",children:"রিপোর্ট তৈরি হচ্ছে..."})]});if(!m)return e.jsxs("div",{className:"card empty-state",children:[e.jsx(Gt,{size:48,style:{opacity:.3}}),e.jsx("div",{className:"empty-state-title mt-16",children:"রিপোর্ট লোড করা সম্ভব হয়নি"}),e.jsx("button",{className:"btn btn-primary mt-16",onClick:Ne,children:"পুনরায় চেষ্টা করুন"})]});const{students:W,teachers:be,attendance:Ge,exams:M,finance:O}=m,I=Ge.today,R=Ge.thisMonth,h=M.gradeDistribution,Ae=t=>`${t.user?`${t.user.firstName||""} ${t.user.lastName||""}`.trim():""} (${t.studentId||t.admissionNumber||""})`,Ht=t=>`${t.user?`${t.user.firstName||""} ${t.user.lastName||""}`.trim():""} (${t.employeeId||""})`;return e.jsxs("div",{className:"animate-fade-in",ref:b,children:[k&&e.jsxs("div",{style:{position:"fixed",top:"20px",right:"20px",zIndex:2e3,padding:"14px 20px",borderRadius:"12px",display:"flex",alignItems:"center",gap:"10px",background:k.type==="success"?"rgba(16, 185, 129, 0.95)":"rgba(239, 68, 68, 0.95)",color:"#fff",boxShadow:"0 8px 30px rgba(0,0,0,0.3)",maxWidth:"400px",animation:"slideDown 0.3s ease-out"},children:[k.type==="success"?e.jsx(se,{size:18}):e.jsx(ct,{size:18}),e.jsx("span",{style:{fontSize:"0.9rem"},children:k.message})]}),e.jsxs("div",{className:"page-header no-print",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"page-title",children:"রিপোর্ট ও বিশ্লেষণ"}),e.jsxs("p",{className:"page-subtitle",children:["শাখা: ",S," • সকল বিভাগের একত্রিত পরিসংখ্যান • সর্বশেষ আপডেট: ",new Date(m.generatedAt).toLocaleString("bn-BD")]})]}),e.jsxs("div",{className:"flex gap-12",style:{alignItems:"center",flexWrap:"wrap"},children:[e.jsxs("button",{className:"btn btn-secondary",onClick:Ne,children:[e.jsx(nt,{size:16})," রিফ্রেশ"]}),e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",background:"var(--bg-tertiary, #f1f5f9)",padding:"2px",borderRadius:"8px",border:"1px solid var(--border-color, #e2e8f0)",gap:"2px"},children:[e.jsxs("button",{type:"button",onClick:()=>Z("portrait"),style:{display:"flex",alignItems:"center",gap:"4px",padding:"6px 11px",fontSize:"0.8rem",fontWeight:600,borderRadius:"6px",border:"none",cursor:"pointer",background:j==="portrait"?"#0f766e":"transparent",color:j==="portrait"?"#ffffff":"var(--text-secondary, #475569)",transition:"all 0.15s ease"},title:"A4 Portrait মোডে প্রিন্ট করুন",children:[e.jsx("span",{children:"📄"})," পোর্ট্রেট (A4)"]}),e.jsxs("button",{type:"button",onClick:()=>Z("landscape"),style:{display:"flex",alignItems:"center",gap:"4px",padding:"6px 11px",fontSize:"0.8rem",fontWeight:600,borderRadius:"6px",border:"none",cursor:"pointer",background:j==="landscape"?"#0f766e":"transparent",color:j==="landscape"?"#ffffff":"var(--text-secondary, #475569)",transition:"all 0.15s ease"},title:"A4 Landscape মোডে প্রিন্ট করুন",children:[e.jsx("span",{children:"🖼️"})," ল্যান্ডস্কেপ (A4)"]})]}),e.jsxs("button",{className:"btn btn-primary",onClick:Ut,style:{background:"#0f766e",borderColor:"#0f766e"},children:[e.jsx(ne,{size:16})," প্রিন্ট ও PDF"]})]})]}),e.jsx(es,{selectedRoles:q,onChange:t=>{mt(t);try{localStorage.setItem("annur_footer_roles__reports",JSON.stringify(t))}catch{}},additionalRoles:["প্রস্তুতকারী","যাচাইকারী"],style:{marginBottom:"16px"}}),e.jsxs("div",{className:"print-only",style:{position:"relative",marginBottom:"20px"},children:[e.jsx("div",{style:{position:"fixed",top:"50%",left:"50%",transform:"translate(-50%, -50%)",width:"380px",height:"380px",opacity:.05,zIndex:0,pointerEvents:"none",backgroundImage:"url(/favicon.png)",backgroundRepeat:"no-repeat",backgroundPosition:"center",backgroundSize:"contain"}}),e.jsx(Qt,{documentTitle:"সার্বিক সমন্বিত প্রতিবেদন ও পরিসংখ্যান (Consolidated Report)",subTitle:`শাখা: ${S} | তৈরির তারিখ: ${new Date(m.generatedAt).toLocaleString("bn-BD")}`})]}),e.jsxs("section",{style:{marginBottom:"32px"},children:[e.jsxs("div",{className:"flex gap-8 mb-16",style:{alignItems:"center"},children:[e.jsx(at,{size:20,style:{color:"var(--primary-500)"}}),e.jsx("h2",{style:{fontSize:"1.15rem",fontWeight:700},children:"ছাত্র/ছাত্রী পরিসংখ্যান"})]}),e.jsxs("div",{className:"grid grid-4",children:[e.jsx(u,{icon:at,title:"মোট শিক্ষার্থী",value:W.total,color:"teal"}),e.jsx(u,{icon:se,title:"সক্রিয়",value:W.active,color:"green",sub:`মোটের ${W.total>0?Math.round(W.active/W.total*100):0}%`}),e.jsx(u,{icon:V,title:"ছাত্র (ছেলে)",value:W.male,color:"blue"}),e.jsx(u,{icon:V,title:"ছাত্রী (মেয়ে)",value:W.female,color:"purple"})]}),W.byClass&&W.byClass.length>0&&e.jsxs("div",{className:"card mt-16",children:[e.jsx("h3",{style:{fontSize:"1rem",fontWeight:600,marginBottom:"16px"},children:"শ্রেণি অনুযায়ী শিক্ষার্থী সংখ্যা"}),W.byClass.map(t=>e.jsx(y,{label:t.className,value:t.count,max:W.total,color:"#14b8a6"},t.className))]})]}),e.jsxs("section",{style:{marginBottom:"32px"},children:[e.jsxs("div",{className:"flex gap-8 mb-16",style:{alignItems:"center"},children:[e.jsx(V,{size:20,style:{color:"var(--primary-500)"}}),e.jsx("h2",{style:{fontSize:"1.15rem",fontWeight:700},children:"শিক্ষকমণ্ডলী পরিসংখ্যান"})]}),e.jsxs("div",{className:"grid grid-4",children:[e.jsx(u,{icon:V,title:"মোট শিক্ষক",value:be.total,color:"teal"}),e.jsx(u,{icon:se,title:"সক্রিয় শিক্ষক",value:be.active,color:"green"}),e.jsx(u,{icon:V,title:"জেনারেল বিভাগ",value:be.regular,color:"blue"}),e.jsx(u,{icon:V,title:"হিফজ বিভাগ",value:be.hifz,color:"amber"})]})]}),e.jsxs("section",{style:{marginBottom:"32px"},children:[e.jsxs("div",{className:"flex gap-8 mb-16",style:{alignItems:"center"},children:[e.jsx(ye,{size:20,style:{color:"var(--primary-500)"}}),e.jsx("h2",{style:{fontSize:"1.15rem",fontWeight:700},children:"সার্বিক উপস্থিতি"})]}),e.jsxs("div",{className:"grid grid-2",children:[e.jsxs("div",{className:"card",children:[e.jsx("h3",{style:{fontSize:"1rem",fontWeight:600,marginBottom:"16px",color:"var(--primary-400)"},children:"আজকের উপস্থিতি"}),I.total===0?e.jsx("p",{className:"text-muted text-sm",children:"আজকের কোনো উপস্থিতি ডেটা পাওয়া যায়নি"}):e.jsxs("div",{className:"flex gap-16",style:{alignItems:"center"},children:[e.jsxs("div",{children:[e.jsx(xt,{segments:[{value:I.present,color:"#22c55e"},{value:I.absent,color:"#ef4444"},{value:I.late,color:"#f59e0b"}],size:110}),e.jsxs("div",{style:{textAlign:"center",fontSize:"1.2rem",fontWeight:800,marginTop:"8px"},children:[I.rate,"%"]})]}),e.jsxs("div",{style:{flex:1},children:[e.jsx(y,{label:"উপস্থিত",value:I.present,max:I.total,color:"#22c55e"}),e.jsx(y,{label:"অনুপস্থিত",value:I.absent,max:I.total,color:"#ef4444"}),e.jsx(y,{label:"বিলম্বিত",value:I.late,max:I.total,color:"#f59e0b"})]})]})]}),e.jsxs("div",{className:"card",children:[e.jsx("h3",{style:{fontSize:"1rem",fontWeight:600,marginBottom:"16px",color:"var(--primary-400)"},children:"এই মাসের উপস্থিতি"}),R.total===0?e.jsx("p",{className:"text-muted text-sm",children:"এই মাসের কোনো উপস্থিতি ডেটা পাওয়া যায়নি"}):e.jsxs("div",{className:"flex gap-16",style:{alignItems:"center"},children:[e.jsxs("div",{children:[e.jsx(xt,{segments:[{value:R.present,color:"#22c55e"},{value:R.absent,color:"#ef4444"},{value:R.late,color:"#f59e0b"}],size:110}),e.jsxs("div",{style:{textAlign:"center",fontSize:"1.2rem",fontWeight:800,marginTop:"8px"},children:[R.rate,"%"]})]}),e.jsxs("div",{style:{flex:1},children:[e.jsx(y,{label:"উপস্থিত",value:R.present,max:R.total,color:"#22c55e"}),e.jsx(y,{label:"অনুপস্থিত",value:R.absent,max:R.total,color:"#ef4444"}),e.jsx(y,{label:"বিলম্বিত",value:R.late,max:R.total,color:"#f59e0b"})]})]})]})]})]}),e.jsxs("section",{style:{marginBottom:"32px"},children:[e.jsxs("div",{className:"flex gap-8 mb-16",style:{alignItems:"center"},children:[e.jsx(pt,{size:20,style:{color:"var(--primary-500)"}}),e.jsx("h2",{style:{fontSize:"1.15rem",fontWeight:700},children:"পরীক্ষা ও ফলাফল"})]}),e.jsxs("div",{className:"grid grid-4",style:{marginBottom:"16px"},children:[e.jsx(u,{icon:pt,title:"মোট পরীক্ষা",value:M.total,color:"teal"}),e.jsx(u,{icon:Jt,title:"আসন্ন",value:M.upcoming,color:"blue"}),e.jsx(u,{icon:nt,title:"চলমান",value:M.ongoing,color:"amber"}),e.jsx(u,{icon:se,title:"সমাপ্ত",value:M.completed,color:"green"})]}),h.totalEntries>0&&e.jsxs("div",{className:"grid grid-2",children:[e.jsxs("div",{className:"card",children:[e.jsx("h3",{style:{fontSize:"1rem",fontWeight:600,marginBottom:"16px"},children:"গ্রেড বিভাজন"}),e.jsx(y,{label:"A+ (৮০-১০০)",value:h.aPlus,max:h.totalEntries,color:"#14b8a6"}),e.jsx(y,{label:"A (৭০-৭৯)",value:h.a,max:h.totalEntries,color:"#3b82f6"}),e.jsx(y,{label:"A- (৬০-৬৯)",value:h.aMinus,max:h.totalEntries,color:"#8b5cf6"}),e.jsx(y,{label:"B (৫০-৫৯)",value:h.b,max:h.totalEntries,color:"#f59e0b"}),e.jsx(y,{label:"C (৪০-৪৯)",value:h.c,max:h.totalEntries,color:"#f97316"}),e.jsx(y,{label:"D (৩৩-৩৯)",value:h.d,max:h.totalEntries,color:"#64748b"}),e.jsx(y,{label:"F (০-৩২)",value:h.failCount,max:h.totalEntries,color:"#ef4444"})]}),e.jsxs("div",{className:"card",style:{display:"flex",flexDirection:"column",gap:"16px"},children:[e.jsx("h3",{style:{fontSize:"1rem",fontWeight:600},children:"সার্বিক ফলাফল সারসংক্ষেপ"}),e.jsxs("div",{style:{display:"flex",gap:"16px"},children:[e.jsxs("div",{style:{flex:1,background:"var(--success-bg)",borderRadius:"12px",padding:"20px",textAlign:"center"},children:[e.jsx("div",{style:{fontSize:"1.8rem",fontWeight:800,color:"var(--success)"},children:h.passCount}),e.jsx("div",{style:{fontSize:"0.85rem",color:"var(--success)"},children:"উত্তীর্ণ"})]}),e.jsxs("div",{style:{flex:1,background:"var(--danger-bg)",borderRadius:"12px",padding:"20px",textAlign:"center"},children:[e.jsx("div",{style:{fontSize:"1.8rem",fontWeight:800,color:"var(--danger)"},children:h.failCount}),e.jsx("div",{style:{fontSize:"0.85rem",color:"var(--danger)"},children:"অনুত্তীর্ণ"})]})]}),e.jsxs("div",{style:{background:"var(--info-bg)",borderRadius:"12px",padding:"20px",textAlign:"center"},children:[e.jsx("div",{style:{fontSize:"2rem",fontWeight:800,color:"var(--info)"},children:h.avgMarks}),e.jsx("div",{style:{fontSize:"0.85rem",color:"var(--info)"},children:"গড় নম্বর (Avg Marks)"})]}),e.jsxs("div",{style:{fontSize:"0.83rem",color:"var(--text-muted)",textAlign:"center"},children:["মোট ",h.totalEntries," টি নম্বর এন্ট্রির উপর ভিত্তি করে"]})]})]}),M.recent&&M.recent.length>0&&e.jsxs("div",{className:"card table-container mt-16",style:{padding:0},children:[e.jsx("div",{style:{padding:"16px 20px",borderBottom:"1px solid var(--border-color)"},children:e.jsx("h3",{style:{fontSize:"1rem",fontWeight:600},children:"সাম্প্রতিক পরীক্ষাসমূহ"})}),e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"mobile-cards reports-exam-cards",style:{padding:"12px"},children:M.recent.map(t=>{var s;return e.jsx("div",{className:"mobile-card-item",children:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"6px"},children:[e.jsxs("div",{style:{minWidth:0},children:[e.jsx("h4",{className:"mobile-card-name",children:t.name}),e.jsxs("div",{className:"mobile-card-sub",children:[((s=t.classLevel)==null?void 0:s.name)||"সকল শ্রেণি"," • ",t.startDate?X(t.startDate):"—"]})]}),e.jsx("span",{className:`badge ${t.status==="published"?"badge-active":t.status==="completed"?"badge-info":t.status==="ongoing"?"badge-warning":"badge-muted"}`,style:{fontSize:"0.7rem",padding:"2px 8px",flexShrink:0},children:t.status==="upcoming"?"আসন্ন":t.status==="ongoing"?"চলমান":t.status==="completed"?"সমাপ্ত":"ফলাফল প্রকাশিত"})]})},t._id)})}),e.jsx("div",{className:"desktop-table-view",children:e.jsxs("table",{className:"table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"পরীক্ষার নাম"}),e.jsx("th",{children:"শ্রেণি"}),e.jsx("th",{children:"শুরুর তারিখ"}),e.jsx("th",{children:"অবস্থা"})]})}),e.jsx("tbody",{children:M.recent.map(t=>{var s;return e.jsxs("tr",{children:[e.jsx("td",{className:"font-semibold",children:t.name}),e.jsx("td",{children:((s=t.classLevel)==null?void 0:s.name)||"সকল শ্রেণি"}),e.jsx("td",{children:t.startDate?X(t.startDate):"—"}),e.jsx("td",{children:e.jsx("span",{className:`badge ${t.status==="published"?"badge-active":t.status==="completed"?"badge-info":t.status==="ongoing"?"badge-warning":"badge-muted"}`,children:t.status==="upcoming"?"আসন্ন":t.status==="ongoing"?"চলমান":t.status==="completed"?"সমাপ্ত":"ফলাফল প্রকাশিত"})})]},t._id)})})]})})]})]})]}),e.jsxs("section",{style:{marginBottom:"32px"},children:[e.jsxs("div",{className:"flex gap-8 mb-16",style:{alignItems:"center"},children:[e.jsx(rt,{size:20,style:{color:"var(--primary-500)"}}),e.jsx("h2",{style:{fontSize:"1.15rem",fontWeight:700},children:"আর্থিক সারসংক্ষেপ"})]}),e.jsxs("div",{className:"grid grid-4",children:[e.jsx(u,{icon:rt,title:"মোট বিল",value:D(O.invoiced),color:"teal"}),e.jsx(u,{icon:se,title:"সংগৃহীত",value:D(O.paid),color:"green"}),e.jsx(u,{icon:ct,title:"বকেয়া",value:D(O.outstanding),color:"red"}),e.jsx(u,{icon:Xt,title:"সংগ্রহ হার",value:`${O.collectionRate}%`,color:"blue"})]}),e.jsxs("div",{className:"card mt-16",children:[e.jsx("h3",{style:{fontSize:"1rem",fontWeight:600,marginBottom:"16px"},children:"আর্থিক সংগ্রহ অগ্রগতি"}),e.jsx(y,{label:"সংগৃহীত পরিমাণ",value:O.paid,max:O.invoiced,color:"#22c55e"}),e.jsx(y,{label:"বকেয়া পরিমাণ",value:O.outstanding,max:O.invoiced,color:"#ef4444"})]})]}),e.jsxs("div",{className:"print-only print-footer-signatures-wrap",style:{marginTop:"auto",paddingTop:"20px",pageBreakInside:"avoid"},children:[e.jsx(ts,{roles:q,style:{marginTop:"16px"}}),e.jsxs("div",{style:{marginTop:"14px",fontSize:"10px",color:"#94a3b8",display:"flex",justifyContent:"space-between",borderTop:"1px solid #e2e8f0",paddingTop:"6px"},children:[e.jsxs("span",{children:["মুদ্রণের তারিখ: ",new Date().toLocaleString("bn-BD",{timeZone:"Asia/Dhaka"})]}),e.jsx("span",{children:"আন্-নূর ইসলামিক একাডেমি ডিজিটাল ম্যানেজমেন্ট সিস্টেম"})]})]}),e.jsxs("div",{className:"no-print",children:[e.jsxs("div",{style:{borderTop:"2px solid var(--primary-500)",marginBottom:"32px",paddingTop:"8px"},children:[e.jsx("h2",{style:{fontSize:"1.3rem",fontWeight:800,color:"var(--primary-400)"},children:"📋 ব্যক্তিগত রিপোর্ট"}),e.jsx("p",{style:{fontSize:"0.85rem",color:"var(--text-muted)"},children:"নির্দিষ্ট শিক্ষার্থী/শিক্ষকের উপস্থিতি ও নম্বর দেখুন"})]}),e.jsxs("section",{style:{marginBottom:"32px"},children:[e.jsxs("div",{className:"flex gap-8 mb-16",style:{alignItems:"center"},children:[e.jsx(ye,{size:20,style:{color:"#22c55e"}}),e.jsx("h2",{style:{fontSize:"1.15rem",fontWeight:700},children:"শিক্ষার্থীর ব্যক্তিগত উপস্থিতি"})]}),e.jsxs("div",{className:"card",children:[e.jsxs("div",{style:{display:"flex",gap:"12px",flexWrap:"wrap",alignItems:"flex-end",marginBottom:"20px"},children:[e.jsxs("div",{style:{flex:"1 1 250px"},children:[e.jsx("label",{className:"form-label",children:"শিক্ষার্থী নির্বাচন করুন"}),e.jsxs("select",{className:"form-select",value:ae,onChange:t=>vt(t.target.value),children:[e.jsx("option",{value:"",children:"-- শিক্ষার্থী বাছুন --"}),Se.map(t=>e.jsx("option",{value:t._id,children:Ae(t)},t._id))]})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx("button",{className:"btn btn-secondary",style:{padding:"8px"},onClick:()=>fe(Te,Be,re,ie,-1),children:e.jsx(it,{size:16})}),e.jsxs("span",{style:{minWidth:"140px",textAlign:"center",fontWeight:600,fontSize:"0.9rem"},children:[je[re]," ",ie]}),e.jsx("button",{className:"btn btn-secondary",style:{padding:"8px"},onClick:()=>fe(Te,Be,re,ie,1),children:e.jsx(lt,{size:16})})]}),e.jsxs("button",{className:"btn btn-primary",onClick:Lt,disabled:!ae||Le,children:[e.jsx(ve,{size:16})," ",Le?"অনুসন্ধান...":"দেখুন"]})]}),z&&e.jsxs("div",{style:{animation:"slideDown 0.3s ease-out"},children:[e.jsxs("div",{style:{padding:"12px 16px",background:"var(--primary-50)",borderRadius:"10px",marginBottom:"16px",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"8px"},children:[e.jsxs("div",{children:[e.jsx("span",{style:{fontWeight:700,fontSize:"1rem"},children:(Je=z.student)==null?void 0:Je.name}),e.jsxs("span",{style:{marginLeft:"8px",color:"var(--text-muted)",fontSize:"0.85rem"},children:["(",(Xe=z.student)==null?void 0:Xe.studentId,")"]})]}),e.jsxs("span",{style:{fontSize:"0.85rem",color:"var(--text-muted)"},children:[je[z.month]," ",z.year]})]}),e.jsxs("div",{className:"grid grid-2",style:{gap:"20px"},children:[e.jsx(gt,{records:z.records,month:z.month,year:z.year}),e.jsxs("div",{children:[e.jsx("div",{className:"grid grid-2",style:{gap:"10px",marginBottom:"16px"},children:Object.entries(we).map(([t,s])=>e.jsxs("div",{style:{padding:"12px",borderRadius:"10px",background:`${U[t]}15`,textAlign:"center"},children:[e.jsx("div",{style:{fontSize:"1.5rem",fontWeight:800,color:U[t]},children:z.summary[t]||0}),e.jsx("div",{style:{fontSize:"0.8rem",color:U[t]},children:s})]},t))}),z.summary.total>0&&e.jsxs("div",{style:{textAlign:"center",padding:"16px",background:"var(--success-bg)",borderRadius:"10px"},children:[e.jsxs("div",{style:{fontSize:"2rem",fontWeight:800,color:"var(--success)"},children:[Math.round(z.summary.present/z.summary.total*100),"%"]}),e.jsx("div",{style:{fontSize:"0.85rem",color:"var(--success)"},children:"উপস্থিতি হার"})]}),z.summary.total===0&&e.jsx("p",{className:"text-muted text-sm",style:{textAlign:"center"},children:"এই মাসে কোনো উপস্থিতি ডেটা নেই"})]})]})]})]})]}),e.jsxs("section",{style:{marginBottom:"32px"},children:[e.jsxs("div",{className:"flex gap-8 mb-16",style:{alignItems:"center"},children:[e.jsx(V,{size:20,style:{color:"#3b82f6"}}),e.jsx("h2",{style:{fontSize:"1.15rem",fontWeight:700},children:"শিক্ষকের ব্যক্তিগত উপস্থিতি"})]}),e.jsxs("div",{className:"card",children:[e.jsxs("div",{style:{display:"flex",gap:"12px",flexWrap:"wrap",alignItems:"flex-end",marginBottom:"20px"},children:[e.jsxs("div",{style:{flex:"1 1 250px"},children:[e.jsx("label",{className:"form-label",children:"শিক্ষক নির্বাচন করুন"}),e.jsxs("select",{className:"form-select",value:le,onChange:t=>wt(t.target.value),children:[e.jsx("option",{value:"",children:"-- শিক্ষক বাছুন --"}),ft.map(t=>e.jsx("option",{value:t._id,children:Ht(t)},t._id))]})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx("button",{className:"btn btn-secondary",style:{padding:"8px"},onClick:()=>fe(_e,Me,oe,de,-1),children:e.jsx(it,{size:16})}),e.jsxs("span",{style:{minWidth:"140px",textAlign:"center",fontWeight:600,fontSize:"0.9rem"},children:[je[oe]," ",de]}),e.jsx("button",{className:"btn btn-secondary",style:{padding:"8px"},onClick:()=>fe(_e,Me,oe,de,1),children:e.jsx(lt,{size:16})})]}),e.jsxs("button",{className:"btn btn-primary",onClick:Dt,disabled:!le||Pe,children:[e.jsx(ve,{size:16})," ",Pe?"অনুসন্ধান...":"দেখুন"]})]}),$&&e.jsxs("div",{style:{animation:"slideDown 0.3s ease-out"},children:[e.jsxs("div",{style:{padding:"12px 16px",background:"rgba(59,130,246,0.1)",borderRadius:"10px",marginBottom:"16px",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"8px"},children:[e.jsxs("div",{children:[e.jsx("span",{style:{fontWeight:700,fontSize:"1rem"},children:(qe=$.teacher)==null?void 0:qe.name}),e.jsxs("span",{style:{marginLeft:"8px",color:"var(--text-muted)",fontSize:"0.85rem"},children:["(",(Ke=$.teacher)==null?void 0:Ke.employeeId,")"]})]}),e.jsxs("span",{style:{fontSize:"0.85rem",color:"var(--text-muted)"},children:[je[$.month]," ",$.year]})]}),e.jsxs("div",{className:"grid grid-2",style:{gap:"20px"},children:[e.jsx(gt,{records:$.records,month:$.month,year:$.year}),e.jsxs("div",{children:[e.jsx("div",{className:"grid grid-2",style:{gap:"10px",marginBottom:"16px"},children:Object.entries(we).map(([t,s])=>e.jsxs("div",{style:{padding:"12px",borderRadius:"10px",background:`${U[t]}15`,textAlign:"center"},children:[e.jsx("div",{style:{fontSize:"1.5rem",fontWeight:800,color:U[t]},children:$.summary[t]||0}),e.jsx("div",{style:{fontSize:"0.8rem",color:U[t]},children:s})]},t))}),$.summary.total>0&&e.jsxs("div",{style:{textAlign:"center",padding:"16px",background:"rgba(59,130,246,0.1)",borderRadius:"10px"},children:[e.jsxs("div",{style:{fontSize:"2rem",fontWeight:800,color:"#3b82f6"},children:[Math.round($.summary.present/$.summary.total*100),"%"]}),e.jsx("div",{style:{fontSize:"0.85rem",color:"#3b82f6"},children:"উপস্থিতি হার"})]}),$.summary.total===0&&e.jsx("p",{className:"text-muted text-sm",style:{textAlign:"center"},children:"এই মাসে কোনো উপস্থিতি ডেটা নেই"})]})]})]})]})]}),e.jsxs("section",{style:{marginBottom:"32px"},children:[e.jsxs("div",{className:"flex gap-8 mb-16",style:{alignItems:"center"},children:[e.jsx(qt,{size:20,style:{color:"#a855f7"}}),e.jsx("h2",{style:{fontSize:"1.15rem",fontWeight:700},children:"শিক্ষার্থীর পরীক্ষার নম্বর"})]}),e.jsxs("div",{className:"card",children:[e.jsxs("div",{style:{display:"flex",gap:"12px",flexWrap:"wrap",alignItems:"flex-end",marginBottom:"20px"},children:[e.jsxs("div",{style:{flex:"1 1 250px"},children:[e.jsx("label",{className:"form-label",children:"শিক্ষার্থী নির্বাচন করুন"}),e.jsxs("select",{className:"form-select",value:ce,onChange:t=>kt(t.target.value),children:[e.jsx("option",{value:"",children:"-- শিক্ষার্থী বাছুন --"}),Se.map(t=>e.jsx("option",{value:t._id,children:Ae(t)},t._id))]})]}),e.jsxs("div",{style:{flex:"1 1 200px"},children:[e.jsx("label",{className:"form-label",children:"পরীক্ষা (ঐচ্ছিক)"}),e.jsxs("select",{className:"form-select",value:ke,onChange:t=>zt(t.target.value),children:[e.jsx("option",{value:"",children:"সকল পরীক্ষা"}),ut.map(t=>e.jsx("option",{value:t._id,children:t.name},t._id))]})]}),e.jsxs("button",{className:"btn btn-primary",onClick:_t,disabled:!ce||Ee,children:[e.jsx(ve,{size:16})," ",Ee?"অনুসন্ধান...":"দেখুন"]})]}),_&&e.jsxs("div",{style:{animation:"slideDown 0.3s ease-out"},children:[e.jsxs("div",{style:{padding:"12px 16px",background:"rgba(168,85,247,0.1)",borderRadius:"10px",marginBottom:"16px",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"8px"},children:[e.jsxs("div",{children:[e.jsx("span",{style:{fontWeight:700,fontSize:"1rem"},children:(Qe=_.student)==null?void 0:Qe.name}),e.jsxs("span",{style:{marginLeft:"8px",color:"var(--text-muted)",fontSize:"0.85rem"},children:["(",(et=_.student)==null?void 0:et.studentId,")"]})]}),e.jsxs("button",{type:"button",className:"btn btn-sm btn-outline",onClick:Yt,style:{display:"inline-flex",alignItems:"center",gap:"6px",background:"#fff",borderColor:"#a855f7",color:"#7e22ce",fontWeight:600,padding:"5px 12px"},children:[e.jsx(ne,{size:15})," নম্বর বিবরণী প্রিন্ট করুন"]})]}),_.examResults.length===0?e.jsx("p",{className:"text-muted text-sm",style:{textAlign:"center",padding:"20px"},children:"কোনো নম্বর এন্ট্রি পাওয়া যায়নি"}):_.examResults.map((t,s)=>{var i;return e.jsxs("div",{className:"card",style:{marginBottom:"16px",border:"1px solid var(--border-color)"},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"16px",flexWrap:"wrap",gap:"8px"},children:[e.jsx("h4",{style:{fontSize:"1rem",fontWeight:700},children:((i=t.exam)==null?void 0:i.name)||"অজানা পরীক্ষা"}),e.jsxs("div",{style:{display:"flex",gap:"12px",alignItems:"center"},children:[e.jsxs("span",{className:`badge ${t.overallPercentage>=80?"badge-active":t.overallPercentage>=60?"badge-info":t.overallPercentage>=33?"badge-warning":"badge-danger"}`,children:["সার্বিক: ",t.overallPercentage,"%"]}),e.jsxs("span",{style:{fontSize:"0.85rem",color:"var(--text-muted)"},children:[t.totalObtained,"/",t.totalMarks]})]})]}),e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"mobile-cards reports-marks-cards",style:{padding:0},children:t.subjects.map((r,g)=>{var d;return e.jsxs("div",{className:"mobile-card-item",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"6px"},children:[e.jsx("h4",{className:"mobile-card-name",children:((d=r.subject)==null?void 0:d.name)||"—"}),e.jsx("span",{className:"badge badge-muted",style:{fontSize:"0.7rem",padding:"2px 8px",flexShrink:0},children:r.grade||"—"})]}),e.jsxs("div",{className:"mobile-info-grid",style:{gridTemplateColumns:"repeat(3, 1fr)"},children:[e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"প্রাপ্ত নম্বর"}),e.jsx("span",{className:"val",children:r.marksObtained})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"মোট নম্বর"}),e.jsx("span",{className:"val",children:r.totalMarks})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"শতাংশ"}),e.jsxs("span",{className:"val",children:[r.percentage,"%"]})]})]})]},g)})}),e.jsx("div",{className:"desktop-table-view",children:e.jsxs("table",{className:"table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:{textAlign:"center"},children:"বিষয়"}),e.jsx("th",{style:{textAlign:"center"},children:"প্রাপ্ত নম্বর"}),e.jsx("th",{style:{textAlign:"center"},children:"মোট নম্বর"}),e.jsx("th",{style:{textAlign:"center"},children:"শতাংশ"}),e.jsx("th",{style:{textAlign:"center"},children:"গ্রেড"})]})}),e.jsx("tbody",{children:t.subjects.map((r,g)=>{var d;return e.jsxs("tr",{children:[e.jsx("td",{style:{textAlign:"center",fontWeight:600},children:((d=r.subject)==null?void 0:d.name)||"—"}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("span",{style:{fontWeight:700,color:r.percentage>=80?"#22c55e":r.percentage>=60?"#3b82f6":r.percentage>=33?"#f59e0b":"#ef4444"},children:r.marksObtained})}),e.jsx("td",{style:{textAlign:"center"},children:r.totalMarks}),e.jsx("td",{style:{textAlign:"center"},children:e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:"6px"},children:[e.jsx("div",{style:{width:"50px",height:"6px",background:"var(--border-color)",borderRadius:"100px",overflow:"hidden"},children:e.jsx("div",{style:{height:"100%",width:`${r.percentage}%`,borderRadius:"100px",background:r.percentage>=80?"#22c55e":r.percentage>=60?"#3b82f6":r.percentage>=33?"#f59e0b":"#ef4444"}})}),e.jsxs("span",{style:{fontSize:"0.8rem",fontWeight:600},children:[r.percentage,"%"]})]})}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("span",{className:"badge badge-muted",children:r.grade||"—"})})]},g)})})]})})]})]},s)})]})]})]}),e.jsxs("section",{style:{marginBottom:"32px"},children:[e.jsxs("div",{className:"flex gap-8 mb-16",style:{alignItems:"center"},children:[e.jsx(ye,{size:20,style:{color:"#10b981"}}),e.jsx("h2",{style:{fontSize:"1.15rem",fontWeight:700},children:"বায়োমেট্রিক পাঞ্চ রিপোর্ট (Fingerprint Report)"})]}),e.jsxs("div",{className:"card",children:[e.jsxs("div",{style:{display:"flex",gap:"12px",flexWrap:"wrap",alignItems:"flex-end",marginBottom:"20px",padding:"16px",background:"var(--bg-tertiary)",borderRadius:"12px"},children:[e.jsxs("div",{children:[e.jsx("label",{className:"form-label",children:"তারিখের ধরন"}),e.jsxs("div",{style:{display:"inline-flex",background:"var(--bg-card)",border:"1px solid var(--border-color)",borderRadius:"8px",padding:"2px"},children:[e.jsx("button",{type:"button",onClick:()=>Ue("single"),style:{padding:"5px 14px",borderRadius:"6px",border:"none",background:E==="single"?"var(--primary)":"transparent",color:E==="single"?"#fff":"var(--text-secondary)",fontSize:"0.82rem",fontWeight:600,cursor:"pointer"},children:"একক দিন"}),e.jsx("button",{type:"button",onClick:()=>Ue("range"),style:{padding:"5px 14px",borderRadius:"6px",border:"none",background:E==="range"?"var(--primary)":"transparent",color:E==="range"?"#fff":"var(--text-secondary)",fontSize:"0.82rem",fontWeight:600,cursor:"pointer"},children:"তারিখ রেঞ্জ"})]})]}),E==="single"?e.jsxs("div",{children:[e.jsx("label",{className:"form-label",children:"তারিখ"}),e.jsx("input",{type:"date",className:"form-input",value:pe,onChange:t=>Nt(t.target.value),style:{height:"38px"}})]}):e.jsxs("div",{style:{display:"flex",gap:"8px",alignItems:"center"},children:[e.jsxs("div",{children:[e.jsx("label",{className:"form-label",children:"শুরু"}),e.jsx("input",{type:"date",className:"form-input",value:xe,onChange:t=>Ct(t.target.value),style:{height:"38px"}})]}),e.jsx("span",{className:"text-muted",style:{marginTop:"20px"},children:"—"}),e.jsxs("div",{children:[e.jsx("label",{className:"form-label",children:"শেষ"}),e.jsx("input",{type:"date",className:"form-input",value:ge,onChange:t=>At(t.target.value),style:{height:"38px"}})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"form-label",children:"শ্রেণি"}),e.jsxs("select",{className:"form-select",value:K,onChange:t=>Wt(t.target.value),style:{height:"38px"},children:[e.jsx("option",{value:"all",children:"সকল শ্রেণি"}),Ze.map(t=>e.jsx("option",{value:t._id,children:t.name},t._id))]})]}),e.jsxs("div",{style:{flex:"1 1 200px",minWidth:"200px"},children:[e.jsx("label",{className:"form-label",children:"শিক্ষার্থী (ঐচ্ছিক)"}),e.jsxs("select",{className:"form-select",value:$e,onChange:t=>It(t.target.value),style:{height:"38px"},children:[e.jsx("option",{value:"",children:"সকল শিক্ষার্থী"}),Se.map(t=>e.jsx("option",{value:t._id,children:Ae(t)},t._id))]})]}),e.jsx("div",{style:{display:"flex",gap:"8px",marginTop:"auto"},children:e.jsxs("button",{className:"btn btn-primary",onClick:Mt,disabled:He,style:{height:"38px",display:"flex",alignItems:"center",gap:"6px"},children:[e.jsx(ve,{size:15})," ",He?"লোড হচ্ছে...":"রিপোর্ট দেখুন"]})})]}),c&&e.jsxs("div",{style:{marginBottom:"20px"},children:[e.jsx("div",{className:"grid grid-5",style:{gap:"10px",marginBottom:"16px"},children:[{label:"মোট রেকর্ড",value:c.totals.total,color:"#64748b"},{label:"উপস্থিত",value:c.totals.present,color:"#10b981"},{label:"অনুপস্থিত",value:c.totals.absent,color:"#ef4444"},{label:"বিলম্ব",value:c.totals.late,color:"#f59e0b"},{label:"ছুটি",value:c.totals.on_leave,color:"#3b82f6"}].map(t=>e.jsxs("div",{style:{padding:"12px",borderRadius:"10px",background:t.color+"12",textAlign:"center",border:"1px solid "+t.color+"30"},children:[e.jsx("div",{style:{fontSize:"1.6rem",fontWeight:800,color:t.color,fontFamily:"Inter"},children:t.value}),e.jsx("div",{style:{fontSize:"0.78rem",color:t.color,fontWeight:600},children:t.label})]},t.label))}),((tt=c.summary)==null?void 0:tt.length)>0&&e.jsxs("div",{style:{marginBottom:"20px"},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"10px",flexWrap:"wrap",gap:"8px"},children:[e.jsx("h4",{style:{fontSize:"0.95rem",fontWeight:700,margin:0,color:"var(--text-primary)"},children:"📊 শ্রেণি-ভিত্তিক উপস্থিতির সারসংক্ষেপ"}),e.jsxs("button",{className:"btn btn-outline",onClick:Ft,style:{fontSize:"0.8rem",padding:"4px 10px",display:"flex",alignItems:"center",gap:"5px"},children:[e.jsx(ot,{size:13})," সারসংক্ষেপ CSV"]})]}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"mobile-cards reports-summary-cards",style:{padding:0},children:c.summary.map((t,s)=>{const i=t.total>0?Math.round(t.present/t.total*100):0;return e.jsxs("div",{className:"mobile-card-item",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"6px"},children:[e.jsxs("div",{style:{minWidth:0},children:[e.jsx("h4",{className:"mobile-card-name",children:t.classLevel}),e.jsxs("div",{className:"mobile-card-sub",children:[t.date," • মোট ",t.total," জন"]})]}),e.jsxs("span",{style:{fontSize:"0.75rem",fontWeight:700,padding:"2px 8px",borderRadius:"999px",flexShrink:0,background:i>=75?"rgba(16,185,129,0.15)":i>=50?"rgba(245,158,11,0.15)":"rgba(239,68,68,0.15)",color:i>=75?"#059669":i>=50?"#d97706":"#dc2626"},children:[i,"%"]})]}),e.jsxs("div",{className:"mobile-info-grid",style:{gridTemplateColumns:"repeat(4, 1fr)"},children:[e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"উপস্থিত"}),e.jsx("span",{className:"val",style:{color:"#10b981"},children:t.present})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"অনুপস্থিত"}),e.jsx("span",{className:"val",style:{color:"#ef4444"},children:t.absent})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"বিলম্ব"}),e.jsx("span",{className:"val",style:{color:"#f59e0b"},children:t.late})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"ছুটি"}),e.jsx("span",{className:"val",style:{color:"#3b82f6"},children:t.on_leave})]})]})]},s)})}),e.jsx("div",{className:"desktop-table-view",children:e.jsxs("table",{className:"table",style:{margin:0},children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"তারিখ"}),e.jsx("th",{children:"শ্রেণি"}),e.jsx("th",{style:{textAlign:"center"},children:"মোট"}),e.jsx("th",{style:{textAlign:"center",color:"#10b981"},children:"উপস্থিত"}),e.jsx("th",{style:{textAlign:"center",color:"#ef4444"},children:"অনুপস্থিত"}),e.jsx("th",{style:{textAlign:"center",color:"#f59e0b"},children:"বিলম্ব"}),e.jsx("th",{style:{textAlign:"center",color:"#3b82f6"},children:"ছুটি"}),e.jsx("th",{style:{textAlign:"center"},children:"উপস্থিতি হার"})]})}),e.jsx("tbody",{children:c.summary.map((t,s)=>{const i=t.total>0?Math.round(t.present/t.total*100):0;return e.jsxs("tr",{children:[e.jsx("td",{style:{fontFamily:"Inter",fontWeight:600},children:t.date}),e.jsx("td",{style:{fontWeight:600},children:t.classLevel}),e.jsx("td",{style:{textAlign:"center",fontFamily:"Inter",fontWeight:700},children:t.total}),e.jsx("td",{style:{textAlign:"center",color:"#10b981",fontWeight:700},children:t.present}),e.jsx("td",{style:{textAlign:"center",color:"#ef4444",fontWeight:700},children:t.absent}),e.jsx("td",{style:{textAlign:"center",color:"#f59e0b",fontWeight:700},children:t.late}),e.jsx("td",{style:{textAlign:"center",color:"#3b82f6",fontWeight:700},children:t.on_leave}),e.jsx("td",{style:{textAlign:"center"},children:e.jsxs("span",{style:{padding:"2px 8px",borderRadius:"12px",fontSize:"0.8rem",fontWeight:700,fontFamily:"Inter",background:i>=75?"rgba(16,185,129,0.15)":i>=50?"rgba(245,158,11,0.15)":"rgba(239,68,68,0.15)",color:i>=75?"#10b981":i>=50?"#f59e0b":"#ef4444"},children:[i,"%"]})})]},s)})})]})})]})})]})]}),p&&e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"12px",flexWrap:"wrap",gap:"8px"},children:[e.jsxs("h3",{style:{fontSize:"1rem",fontWeight:700,margin:0},children:["ব্যক্তিগত পাঞ্চ লগ",e.jsxs("span",{style:{marginLeft:"8px",fontSize:"0.82rem",fontWeight:500,color:"var(--text-muted)"},children:["(",p.total," টি রেকর্ড)"]})]}),p.records.length>0&&e.jsxs("div",{style:{display:"flex",gap:"8px"},children:[e.jsxs("button",{className:"btn btn-outline",onClick:Et,style:{fontSize:"0.82rem",padding:"5px 12px",display:"flex",alignItems:"center",gap:"6px"},children:[e.jsx(ot,{size:14})," পাঞ্চ লগ CSV"]}),e.jsxs("button",{className:"btn btn-primary",onClick:()=>{he("punch_only"),me(!0)},style:{fontSize:"0.82rem",padding:"5px 14px",display:"flex",alignItems:"center",gap:"6px",background:"#0284c7",borderColor:"#0284c7"},children:[e.jsx(ne,{size:14})," PDF / প্রিন্ট করুন"]})]})]}),p.records.length===0?e.jsxs("div",{style:{textAlign:"center",padding:"32px",color:"var(--text-muted)"},children:[e.jsx(ye,{size:40,style:{opacity:.3,marginBottom:"8px"}}),e.jsx("p",{children:"নির্বাচিত তারিখে কোনো পাঞ্চ রেকর্ড পাওয়া যায়নি"})]}):e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"mobile-cards reports-punch-cards",style:{padding:0},children:p.records.map((t,s)=>e.jsxs("div",{className:"mobile-card-item",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"6px"},children:[e.jsxs("div",{style:{minWidth:0},children:[e.jsx("h4",{className:"mobile-card-name",children:t.student.name}),e.jsxs("div",{className:"mobile-card-sub",children:["ID: ",t.student.studentId," • ",t.student.className||"—"," • ",t.date]})]}),e.jsx("span",{style:{fontSize:"0.7rem",fontWeight:700,padding:"2px 8px",borderRadius:"999px",flexShrink:0,background:Q(t.status)+"20",color:Q(t.status)},children:Ce(t.status)})]}),e.jsxs("div",{className:"mobile-info-grid",style:{gridTemplateColumns:"repeat(3, 1fr)"},children:[e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"ইন-টাইম"}),e.jsx("span",{className:"val",style:{color:"#10b981"},children:t.inTime||"—"})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"আউট-টাইম"}),e.jsx("span",{className:"val",style:{color:"#6366f1"},children:t.outTime||"—"})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"পাঞ্চ সংখ্যা"}),e.jsxs("span",{className:"val",children:[t.punchCount," বার"]})]})]}),t.punchTimes&&t.punchTimes.length>0&&e.jsxs("div",{className:"mobile-card-sub",style:{marginTop:0},children:["সকল পাঞ্চ: ",t.punchTimes.map((i,r)=>`${r+1}. ${i}`).join(" • ")]})]},s))}),e.jsx("div",{className:"desktop-table-view",children:e.jsxs("table",{className:"table",style:{margin:0},children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"তারিখ"}),e.jsx("th",{children:"নাম"}),e.jsx("th",{style:{textAlign:"center"},children:"শ্রেণি"}),e.jsx("th",{style:{textAlign:"center"},children:"স্ট্যাটাস"}),e.jsx("th",{style:{textAlign:"center"},children:"ইন-টাইম"}),e.jsx("th",{style:{textAlign:"center"},children:"আউট-টাইম"}),e.jsx("th",{style:{textAlign:"center"},children:"পাঞ্চ সংখ্যা"}),e.jsx("th",{style:{minWidth:"200px"},children:"সকল পাঞ্চ লগ"})]})}),e.jsx("tbody",{children:p.records.map((t,s)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontFamily:"Inter",fontWeight:600,whiteSpace:"nowrap"},children:t.date}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:t.student.name}),e.jsxs("div",{style:{fontSize:"0.75rem",color:"var(--text-muted)"},children:["ID: ",t.student.studentId]})]}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("span",{style:{padding:"2px 8px",borderRadius:"10px",fontSize:"0.78rem",fontWeight:600,background:"rgba(59,130,246,0.1)",color:"#3b82f6"},children:t.student.className||"—"})}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("span",{style:{padding:"3px 10px",borderRadius:"12px",fontSize:"0.8rem",fontWeight:700,background:Q(t.status)+"20",color:Q(t.status),border:"1px solid "+Q(t.status)+"40"},children:Ce(t.status)})}),e.jsx("td",{style:{textAlign:"center",fontFamily:"Inter",fontWeight:600,color:"#10b981"},children:t.inTime||"—"}),e.jsx("td",{style:{textAlign:"center",fontFamily:"Inter",fontWeight:600,color:"#6366f1"},children:t.outTime||"—"}),e.jsx("td",{style:{textAlign:"center"},children:e.jsxs("span",{style:{padding:"2px 10px",borderRadius:"12px",fontFamily:"Inter",fontWeight:700,fontSize:"0.85rem",background:t.punchCount>0?"rgba(14,165,233,0.12)":"var(--bg-tertiary)",color:t.punchCount>0?"#0ea5e9":"var(--text-muted)"},children:[t.punchCount," বার"]})}),e.jsx("td",{children:t.punchTimes&&t.punchTimes.length>0?e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"4px"},children:t.punchTimes.map((i,r)=>e.jsxs("span",{style:{padding:"2px 7px",borderRadius:"8px",background:"rgba(16,185,129,0.1)",color:"#059669",fontSize:"0.75rem",fontFamily:"Inter",fontWeight:600,whiteSpace:"nowrap"},children:[r+1,". ",i]},r))}):e.jsx("span",{style:{color:"var(--text-muted)",fontSize:"0.8rem"},children:"—"})})]},s))})]})})]})})]})]}),Tt&&e.jsx("div",{style:{position:"fixed",inset:0,zIndex:9999,background:"rgba(0,0,0,0.5)",display:"flex",alignItems:"center",justifyContent:"center",padding:"16px"},children:e.jsxs("div",{className:"card",style:{width:"100%",maxWidth:"480px",padding:"24px",borderRadius:"12px",background:"var(--bg-primary, #ffffff)",boxShadow:"0 20px 25px -5px rgba(0,0,0,0.3)",border:"1px solid var(--border-color)"},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"18px",borderBottom:"1px solid var(--border-color, #e2e8f0)",paddingBottom:"12px"},children:[e.jsxs("h3",{style:{margin:0,fontSize:"1.1rem",fontWeight:700,display:"flex",alignItems:"center",gap:"8px",color:"var(--text-primary)"},children:[e.jsx(ne,{size:20,color:"#0284c7"})," প্রিন্ট ও PDF ওরিয়েন্টেশন"]}),e.jsx("button",{onClick:()=>me(!1),style:{background:"none",border:"none",cursor:"pointer",fontSize:"18px",color:"var(--text-muted)"},children:"✕"})]}),e.jsxs("div",{style:{marginBottom:"18px"},children:[e.jsx("label",{style:{fontSize:"0.88rem",fontWeight:600,display:"block",marginBottom:"8px",color:"var(--text-primary)"},children:"কোন অংশটি প্রিন্ট করতে চান?"}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:[e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:"10px",padding:"10px 12px",border:"1px solid "+(B==="full"?"#0284c7":"var(--border-color, #e2e8f0)"),borderRadius:"8px",cursor:"pointer",background:B==="full"?"rgba(2,132,199,0.08)":"transparent"},children:[e.jsx("input",{type:"radio",name:"printScope",checked:B==="full",onChange:()=>he("full")}),e.jsxs("div",{children:[e.jsx("div",{style:{fontWeight:600,fontSize:"0.9rem",color:"var(--text-primary)"},children:"📑 সম্পূর্ণ রিপোর্ট"}),e.jsx("div",{style:{fontSize:"0.76rem",color:"var(--text-muted)"},children:"সারসংক্ষেপ কার্ড, শ্রেণি টেবিল ও ব্যক্তিগত পাঞ্চ লগ সব একসাথে"})]})]}),e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:"10px",padding:"10px 12px",border:"1px solid "+(B==="punch_only"?"#0284c7":"var(--border-color, #e2e8f0)"),borderRadius:"8px",cursor:"pointer",background:B==="punch_only"?"rgba(2,132,199,0.08)":"transparent"},children:[e.jsx("input",{type:"radio",name:"printScope",checked:B==="punch_only",onChange:()=>he("punch_only")}),e.jsxs("div",{children:[e.jsx("div",{style:{fontWeight:600,fontSize:"0.9rem",color:"var(--text-primary)"},children:"📋 শুধু ব্যক্তিগত পাঞ্চ লগ"}),e.jsx("div",{style:{fontSize:"0.76rem",color:"var(--text-muted)"},children:"শিক্ষার্থীদের ইন-টাইম, আউট-টাইম ও বিস্তারিত পাঞ্চের তালিকা"})]})]}),((st=c==null?void 0:c.summary)==null?void 0:st.length)>0&&e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:"10px",padding:"10px 12px",border:"1px solid "+(B==="summary_only"?"#0284c7":"var(--border-color, #e2e8f0)"),borderRadius:"8px",cursor:"pointer",background:B==="summary_only"?"rgba(2,132,199,0.08)":"transparent"},children:[e.jsx("input",{type:"radio",name:"printScope",checked:B==="summary_only",onChange:()=>he("summary_only")}),e.jsxs("div",{children:[e.jsx("div",{style:{fontWeight:600,fontSize:"0.9rem",color:"var(--text-primary)"},children:"📊 শুধু শ্রেণি-ভিত্তিক সারসংক্ষেপ"}),e.jsx("div",{style:{fontSize:"0.76rem",color:"var(--text-muted)"},children:"ক্লাস অনুযায়ী উপস্থিতির হার ও মোট পরিসংখ্যান"})]})]})]})]}),e.jsxs("div",{style:{marginBottom:"22px"},children:[e.jsx("label",{style:{fontSize:"0.88rem",fontWeight:600,display:"block",marginBottom:"8px",color:"var(--text-primary)"},children:"প্রিন্ট ওরিয়েন্টেশন (Orientation)"}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px"},children:[e.jsxs("button",{type:"button",onClick:()=>Ye("landscape"),style:{padding:"12px 10px",borderRadius:"8px",border:"2px solid "+(Y==="landscape"?"#0284c7":"var(--border-color, #e2e8f0)"),background:Y==="landscape"?"rgba(2,132,199,0.1)":"transparent",cursor:"pointer",textAlign:"center"},children:[e.jsx("div",{style:{fontSize:"1.5rem",marginBottom:"4px"},children:"📑"}),e.jsx("div",{style:{fontWeight:700,fontSize:"0.88rem",color:Y==="landscape"?"#0284c7":"var(--text-primary)"},children:"ল্যান্ডস্কেপ (Landscape)"}),e.jsx("div",{style:{fontSize:"0.72rem",color:"#10b981",fontWeight:700,marginTop:"2px"},children:"আড়াআড়ি (প্রস্তাবিত)"})]}),e.jsxs("button",{type:"button",onClick:()=>Ye("portrait"),style:{padding:"12px 10px",borderRadius:"8px",border:"2px solid "+(Y==="portrait"?"#0284c7":"var(--border-color, #e2e8f0)"),background:Y==="portrait"?"rgba(2,132,199,0.1)":"transparent",cursor:"pointer",textAlign:"center"},children:[e.jsx("div",{style:{fontSize:"1.5rem",marginBottom:"4px"},children:"📄"}),e.jsx("div",{style:{fontWeight:700,fontSize:"0.88rem",color:Y==="portrait"?"#0284c7":"var(--text-primary)"},children:"পোর্ট্রেট (Portrait)"}),e.jsx("div",{style:{fontSize:"0.72rem",color:"var(--text-muted)",marginTop:"2px"},children:"লম্বালম্বি"})]})]})]}),e.jsxs("div",{style:{display:"flex",gap:"10px",justifyContent:"flex-end"},children:[e.jsx("button",{className:"btn btn-secondary",onClick:()=>me(!1),children:"বাতিল"}),e.jsxs("button",{className:"btn btn-primary",style:{background:"#0284c7",borderColor:"#0284c7",display:"flex",alignItems:"center",gap:"6px"},onClick:()=>{me(!1),Pt(Y,B)},children:[e.jsx(ne,{size:16})," প্রিন্ট ও PDF তৈরি করুন"]})]})]})})]})]}),e.jsx("style",{children:`
        @keyframes slideDown {
          from { transform: translateY(-20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @media print {
          @page {
            size: A4 ${j};
            margin: ${j==="landscape"?"6mm 8mm 6mm 8mm":"8mm 10mm 8mm 10mm"};
          }
          .no-print { display: none !important; }
          .print-only { display: block !important; }
          body, html, #root, .main-content, .page-container {
            background: #ffffff !important;
            color: #000000 !important;
            padding: 0 !important;
            margin: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
          }
          .sidebar, .topbar { display: none !important; }
          section {
            break-inside: avoid;
            page-break-inside: avoid;
            margin-bottom: 12px !important;
          }
          .card {
            background: #ffffff !important;
            border: 1px solid #cbd5e1 !important;
            break-inside: avoid;
            page-break-inside: avoid;
            box-shadow: none !important;
            margin-bottom: 10px !important;
            padding: 10px 14px !important;
            border-radius: 6px !important;
          }
          .stats-card {
            background: #f8fafc !important;
            border: 1px solid #cbd5e1 !important;
            break-inside: avoid;
            page-break-inside: avoid;
            padding: 8px 10px !important;
            border-radius: 6px !important;
          }
          .stats-card-value {
            -webkit-text-fill-color: #000000 !important;
            color: #000000 !important;
            font-size: 1.3rem !important;
          }
          .stats-card-label {
            font-size: 0.76rem !important;
          }
          .stats-card-icon {
            display: none !important;
          }
          .grid {
            gap: 8px !important;
          }
          .grid-4 {
            grid-template-columns: repeat(4, 1fr) !important;
          }
          .grid-2 {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          h2 {
            font-size: 1rem !important;
            margin-bottom: 6px !important;
          }
          h3 {
            font-size: 0.88rem !important;
            margin-bottom: 6px !important;
          }
          table {
            font-size: 8.5pt !important;
            width: 100% !important;
            border-collapse: collapse !important;
          }
          th, td {
            padding: 3px 6px !important;
            border: 1px solid #94a3b8 !important;
          }
          .badge {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
            padding: 1px 5px !important;
            font-size: 7.5pt !important;
          }
          .page-container {
            display: flex !important;
            flex-direction: column !important;
            min-height: 100vh !important;
            justify-content: space-between !important;
          }
          .print-footer-signatures-wrap {
            margin-top: auto !important;
            padding-top: 18px !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
        }
        .print-only { display: none; }
      `})]})}export{gs as default};
