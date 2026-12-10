import{i as xa,r as l,v as kn,j as e,O as Us,Q as qs,h as Zs,W as Sn,c as ne,a as ha,U as xn,w as el,Y as tl,Z as hn,_ as sl,X as ca,E as ga,q as al,$ as nl,R as Ys,u as ll,x as il,z as rl,A as us,a0 as bs,b as ms,G as dl}from"./index-CUddaLxO.js";import{g as Qs,b as It,p as ls,f as Ms,t as oe}from"./helpers-CljGnr5z.js";import{L as ds}from"./layout-grid-CWV78B6J.js";import{P as jt}from"./printer-CeQey7S7.js";import{S as zn}from"./sliders-vertical-3p6TY-eQ.js";import{S as Cn}from"./square-check-big-Bff0HcrD.js";import{S as In}from"./square-1y5XeNe_.js";import{F as Ft}from"./file-text-Rsv4VaYz.js";import{C as ol}from"./circle-check-CGTzeYDZ.js";import{C as Gt}from"./calendar-BNtGjp7F.js";import{E as cl}from"./eye-Cj45apJL.js";import{Z as pl}from"./zoom-out-CQ4vTvCO.js";import{Z as ml}from"./zoom-in-YgmTOx7i.js";import{s as xl,a as An,R as _n,b as hl,o as $n,c as gl,d as fl}from"./routinePrintHelper-C4yvkvsN.js";import{S as fa}from"./save-CDWGcd-H.js";import{C as xs}from"./circle-alert-1d2XCLK7.js";import{P as rs}from"./plus-DN7tFg7Q.js";import{T as Ls}from"./trash-2-bbHLPvhI.js";import{T as is}from"./trophy-BMN7b2Gp.js";import{S as As}from"./constants-DnKN2F_f.js";import{g as _s,a as $s,b as Ws}from"./madrasahPrintUtils-Jjq-64Kz.js";import{M as ul}from"./MadrasahLetterhead-BVdWclOt.js";import{P as bl}from"./PrintSignatureRoleSelector-D8vM9sbJ.js";import{P as yl}from"./PrintFooterSignatures-DwdzSIGq.js";import{S as aa}from"./square-pen-D56yf33B.js";import{C as gn}from"./clock-D5LRBRDk.js";/**
 * @license lucide-react v0.447.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fn=xa("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.447.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jl=xa("Settings2",[["path",{d:"M20 7h-9",key:"3s1dr2"}],["path",{d:"M14 17H5",key:"gfn3mx"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]);/**
 * @license lucide-react v0.447.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vl=xa("UserPlus",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]]),na='data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120"><rect width="100" height="120" fill="%23f1f5f9"/><circle cx="50" cy="50" r="24" fill="%23fed7aa"/><path d="M26,50 C26,28 74,28 74,50 Z" fill="%23ffffff" stroke="%23cbd5e1" stroke-width="2"/><ellipse cx="50" cy="30" rx="20" ry="7" fill="%23ffffff" stroke="%23cbd5e1" stroke-width="1.5"/><circle cx="42" cy="52" r="2.5" fill="%23334155"/><circle cx="58" cy="52" r="2.5" fill="%23334155"/><path d="M47,60 Q50,64 53,60" fill="none" stroke="%23e11d48" stroke-width="1.5" stroke-linecap="round"/><path d="M15,115 C15,85 85,85 85,115 Z" fill="%23059669"/></svg>',la='data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="%23047857" stroke="%23f59e0b" stroke-width="4"/><path d="M50,22 L65,70 L35,70 Z" fill="%23ffffff"/><circle cx="50" cy="46" r="10" fill="%23f59e0b"/><text x="50" y="86" font-size="10" font-weight="bold" fill="%23ffffff" text-anchor="middle">AN-NUR</text></svg>';function un({selectedExam:o=null,classes:A=[],user:w=null}){var it;const X=l.useMemo(()=>Qs(w),[w]),le=l.useRef(null),J=l.useRef(null),O=()=>{const h=le.current,C=J.current;if(!h||!C){window.print();return}const N=document.getElementById("seat-plan-print-iframe");N&&N.remove();const U=document.createElement("iframe");U.id="seat-plan-print-iframe",U.style.position="fixed",U.style.right="0",U.style.bottom="0",U.style.width="0",U.style.height="0",U.style.border="0",document.body.appendChild(U);const de=window.location.origin,ye=U.contentWindow.document;ye.open(),ye.write(`<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  <base href="${de}/" />
  <title>Seat Plan Print</title>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    @page {
      size: A4 portrait;
      margin: 0mm;
    }
    html, body {
      margin: 0 !important;
      padding: 0 !important;
      background: #ffffff !important;
      font-family: 'Noto Sans Bengali', sans-serif !important;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    ${C.textContent}
    .seat-plan-print-container {
      display: block !important;
      padding: 0 !important;
      margin: 0 !important;
      gap: 0 !important;
    }
    .seat-plan-a4-sheet {
      width: 210mm !important;
      height: 295mm !important;
      min-height: unset !important;
      padding: 5mm !important;
      box-sizing: border-box !important;
      box-shadow: none !important;
      border: none !important;
      margin: 0 !important;
      page-break-after: always !important;
      break-after: page !important;
    }
    .seat-plan-a4-sheet:last-child {
      page-break-after: auto !important;
      break-after: auto !important;
    }
  </style>
</head>
<body>
  <div class="seat-plan-print-container ${xe}">${h.innerHTML}</div>
</body>
</html>`),ye.close();let H=!1;const _e=()=>{if(!H){H=!0;try{U.contentWindow.focus(),U.contentWindow.print()}catch(Te){console.error("Seat plan iframe print error:",Te),window.print()}}};U.onload=()=>setTimeout(_e,300),setTimeout(_e,800)},R=l.useMemo(()=>Array.isArray(A)?A:A&&Array.isArray(A.classes)?A.classes:[],[A]),[$,Xe]=l.useState([]),[F,Ke]=l.useState((o==null?void 0:o._id)||""),[q,Je]=l.useState(((it=o==null?void 0:o.classLevel)==null?void 0:it._id)||(o==null?void 0:o.classLevel)||""),[qe,De]=l.useState([]),[Z,V]=l.useState("all"),[fe,lt]=l.useState("all"),[rt,ht]=l.useState((o==null?void 0:o.academicYear)||"2026"),[gt,et]=l.useState((o==null?void 0:o.name)||"বার্ষিক পরীক্ষা - ২০২৬"),[je,Ee]=l.useState(!1),[Y,Ae]=l.useState([]),[ee,ct]=l.useState(new Set),[y,Ye]=l.useState({}),[re,pt]=l.useState(""),[tt,Wt]=l.useState(!0),[W,vt]=l.useState(!0),[Be,Nt]=l.useState(!0),[Mt,st]=l.useState(!0),[be,wt]=l.useState(!0),[pe,dt]=l.useState(!0),[p,D]=l.useState(!0),[E,K]=l.useState(!0),[me,ue]=l.useState(!0),[M,Q]=l.useState(!0),[Ze,ot]=l.useState(!0),[g,T]=l.useState(!0),[u,ce]=l.useState(10),[se,kt]=l.useState(!0),[Bt,St]=l.useState("10"),[xe,Se]=l.useState("theme-classic"),[zt,He]=l.useState("logo-left"),[Le,Xt]=l.useState(!1),[Ne,ft]=l.useState(()=>{try{const h=parseInt(localStorage.getItem("seat_plan_font_scale"),10);if(!isNaN(h)&&h>=80&&h<=140)return h}catch{}return 100});l.useEffect(()=>{try{localStorage.setItem("seat_plan_font_scale",String(Ne))}catch{}},[Ne]);const[ut,Yt]=l.useState("১০১"),[Ut,os]=l.useState(`1-20: 101
21-40: 102
41-60: 103`),[Ct,Dt]=l.useState(!1);l.useEffect(()=>{(async()=>{var C,N,U,de,ye;try{const H=await ne.get("/exams",{params:{limit:100}}),_e=((N=(C=H.data)==null?void 0:C.data)==null?void 0:N.exams)||((U=H.data)==null?void 0:U.exams)||((de=H.data)==null?void 0:de.data)||[],Te=Array.isArray(_e)?_e:[];if(Xe(Te),!F&&Te.length>0&&(Ke(Te[0]._id),et(Te[0].name),Te[0].academicYear&&ht(Te[0].academicYear),Te[0].classLevel)){const mt=((ye=Te[0].classLevel)==null?void 0:ye._id)||Te[0].classLevel;Je(mt)}}catch(H){console.error("Failed to fetch exams for seat plan:",H),Xe([])}})()},[]),l.useEffect(()=>{var h;if(F&&Array.isArray($)&&$.length>0){const C=$.find(N=>N._id===F);if(C&&(et(C.name||"বার্ষিক পরীক্ষা - ২০২৬"),C.academicYear&&ht(C.academicYear),C.classLevel)){const N=((h=C.classLevel)==null?void 0:h._id)||C.classLevel;Je(N)}}},[F,$]),l.useEffect(()=>{if(!q){De([]);return}(async()=>{var C,N,U,de;try{const ye=await ne.get(`/students/sections?classLevel=${q}`),H=((N=(C=ye.data)==null?void 0:C.data)==null?void 0:N.sections)||((U=ye.data)==null?void 0:U.sections)||((de=ye.data)==null?void 0:de.data)||[];De(Array.isArray(H)?H:[])}catch(ye){console.warn("Failed to load sections:",ye),De([])}})()},[q]);const Ht=async()=>{var h,C,N,U;Ee(!0);try{const de={limit:500};q&&(de.classLevel=q),Z&&Z!=="all"&&(de.section=Z);const ye=await ne.get("/students",{params:de}),H=((C=(h=ye.data)==null?void 0:h.data)==null?void 0:C.students)||((N=ye.data)==null?void 0:N.students)||((U=ye.data)==null?void 0:U.data)||[];let _e=Array.isArray(H)?H:[];fe&&fe!=="all"&&(_e=_e.filter(at=>{var Ve;return(at.department||((Ve=at.currentEnrollment)==null?void 0:Ve.department)||"").toLowerCase().includes(fe.toLowerCase())})),_e.sort((at,xt)=>{var Lt,Kt;const Ve=It(((Lt=at.currentEnrollment)==null?void 0:Lt.rollNumber)||at.rollNumber||at.roll),qt=It(((Kt=xt.currentEnrollment)==null?void 0:Kt.rollNumber)||xt.rollNumber||xt.roll);return Ve-qt}),Ae(_e);const Te=new Set(_e.map(at=>at._id));ct(Te);const mt={};_e.forEach(at=>{mt[at._id]=ut||"১০১"}),Ye(mt)}catch(de){console.error("Failed to load students for seat plan:",de),Ae([]),ct(new Set)}finally{Ee(!1)}};l.useEffect(()=>{q&&Ht()},[q,Z,fe]);const r=()=>{ee.size===Y.length?ct(new Set):ct(new Set(Y.map(h=>h._id)))},v=()=>{const h=ut.trim();h&&Ye(C=>{const N={...C};return ee.forEach(U=>{N[U]=h}),N})},B=()=>{const h=Ut.split(`
`),C={...y};h.forEach(N=>{const U=N.split(":");if(U.length===2){const de=U[0].trim(),ye=U[1].trim(),H=de.match(/(\d+)\s*[-–—]\s*(\d+)/);if(H&&ye){const _e=parseInt(H[1],10),Te=parseInt(H[2],10);Y.forEach(mt=>{var Ve;const at=ls(((Ve=mt.currentEnrollment)==null?void 0:Ve.rollNumber)||mt.rollNumber||mt.roll||"0"),xt=parseInt(at,10);!isNaN(xt)&&xt>=_e&&xt<=Te&&(C[mt._id]=ye)})}}}),Ye(C),Dt(!1)},ge=l.useMemo(()=>Y.filter(h=>{var de,ye,H,_e;if(!ee.has(h._id))return!1;if(!re)return!0;const C=h.fullName||((de=h.user)==null?void 0:de.fullName)||`${((ye=h.user)==null?void 0:ye.firstName)||""} ${((H=h.user)==null?void 0:H.lastName)||""}`.trim()||h.name||"",N=String(((_e=h.currentEnrollment)==null?void 0:_e.rollNumber)||h.rollNumber||h.roll||""),U=String(h.studentId||h.admissionNumber||"");return kn([C,N,U],re,tt)}),[Y,ee,re,tt]),ae=h=>{ce(h),kt(!1),St(String(h))},ze=h=>{St(h);const C=parseInt(h,10);!isNaN(C)&&C>0&&C<=30&&(ce(C),kt(!0))},Ge=l.useMemo(()=>{const h=u;let C=3,N=4;return h<=4||h<=6||h<=8?(C=2,N=Math.ceil(h/2)):h<=10?(C=2,N=5):h<=12?(C=3,N=4):h<=15?(C=3,N=5):h<=16?(C=4,N=4):(C=4,N=Math.ceil(h/4)),{cols:C,rows:N,count:h}},[u]),ve=l.useMemo(()=>{const h=[],C=u;for(let N=0;N<ge.length;N+=C)h.push(ge.slice(N,N+C));return h},[ge,u]);return e.jsxs("div",{className:"seat-plan-workspace animate-fade-in",children:[e.jsxs("div",{className:"card no-print sp-toolbar-card",children:[e.jsxs("div",{className:"sp-header-row",children:[e.jsxs("div",{children:[e.jsxs("h2",{style:{fontSize:"1.15rem",fontWeight:800,color:"#065f46",display:"flex",alignItems:"center",gap:"8px",margin:0},children:[e.jsx(ds,{size:20,style:{color:"#059669"}}),e.jsx("span",{children:"পরীক্ষার সিট প্ল্যান কার্ড জেনারেটর (Exam Seat Plan Generator)"})]}),e.jsx("p",{style:{fontSize:"0.78rem",color:"#64748b",margin:"2px 0 0 0"},children:"ডাটাবেজের শিক্ষার্থী নির্বাচন করে এ৪ পেজে ব্যাচ সিট প্ল্যান তৈরি ও নিখুঁত প্রিন্ট করুন"})]}),e.jsxs("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap",alignItems:"center"},children:[e.jsxs("button",{type:"button",className:"btn btn-secondary",style:{fontSize:"0.78rem",padding:"6px 12px",display:"inline-flex",alignItems:"center",gap:"5px"},onClick:()=>Xt(!Le),children:["🌐 ",Le?"বাংলা সংস্করণ":"English Mode"]}),e.jsxs("button",{type:"button",className:"btn btn-secondary",style:{fontSize:"0.78rem",padding:"6px 12px",display:"inline-flex",alignItems:"center",gap:"5px"},onClick:Ht,disabled:je,children:[e.jsx(Us,{size:14,className:je?"animate-spin":""}),e.jsx("span",{children:"রিফ্রেশ"})]}),e.jsxs("button",{type:"button",className:"btn btn-primary",style:{background:"#059669",borderColor:"#059669",fontSize:"0.8rem",fontWeight:700,padding:"7px 16px",display:"inline-flex",alignItems:"center",gap:"6px"},onClick:O,children:[e.jsx(jt,{size:15}),e.jsx("span",{children:"প্রিন্ট করুন (Print A4)"})]})]})]}),e.jsxs("div",{className:"sp-filters-grid",children:[e.jsxs("div",{children:[e.jsx("label",{className:"sp-filter-lbl",children:"পরীক্ষা নির্বাচন (Exam):"}),e.jsxs("select",{className:"form-input",style:{fontSize:"0.8rem",padding:"6px 10px"},value:F,onChange:h=>Ke(h.target.value),children:[e.jsx("option",{value:"",children:"-- পরীক্ষা নির্বাচন করুন --"}),(Array.isArray($)?$:[]).map(h=>{const C=h.academicYear&&!/^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(String(h.academicYear))?h.academicYear:new Date().getFullYear();return e.jsxs("option",{value:h._id,children:[h.name," (",C,")"]},h._id)})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"sp-filter-lbl",children:"শ্রেণি (Class Level):"}),e.jsxs("select",{className:"form-input",style:{fontSize:"0.8rem",padding:"6px 10px"},value:q,onChange:h=>Je(h.target.value),children:[e.jsx("option",{value:"",children:"-- সকল শ্রেণি --"}),(Array.isArray(R)?R:[]).map(h=>e.jsx("option",{value:h._id,children:h.name},h._id))]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"sp-filter-lbl",children:"শাখা (Section):"}),e.jsxs("select",{className:"form-input",style:{fontSize:"0.8rem",padding:"6px 10px"},value:Z,onChange:h=>V(h.target.value),children:[e.jsx("option",{value:"all",children:"সকল শাখা"}),(Array.isArray(qe)?qe:[]).map(h=>e.jsx("option",{value:h._id||h.name,children:h.name},h._id||h.name))]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"sp-filter-lbl",children:"বিভাগ / গ্রুপ (Department):"}),e.jsxs("select",{className:"form-input",style:{fontSize:"0.8rem",padding:"6px 10px"},value:fe,onChange:h=>lt(h.target.value),children:[e.jsx("option",{value:"all",children:"সকল বিভাগ (সাধারণ/হিফজ/নাজেরা)"}),e.jsx("option",{value:"নাজেরা",children:"নাজেরা বিভাগ"}),e.jsx("option",{value:"হিফজ",children:"হিফজুল কুরআন"}),e.jsx("option",{value:"কিতাব",children:"কিতাব বিভাগ"}),e.jsx("option",{value:"নূরানী",children:"নূরানী বিভাগ"})]})]})]}),e.jsxs("div",{className:"sp-toggles-section",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px",marginBottom:"7px",fontSize:"0.75rem",fontWeight:700,color:"#334155"},children:[e.jsx(zn,{size:13,style:{color:"#059669"}}),e.jsx("span",{children:"কার্ডে প্রদর্শিত তথ্য (ফিল্ড নির্বাচন):"})]}),e.jsx("div",{className:"sp-toggles-wrap",children:[{checked:W,onChange:vt,label:"কক্ষ নম্বর"},{checked:Be,onChange:Nt,label:"পরীক্ষার নাম"},{checked:Mt,onChange:st,label:"বিভাগ / গ্রুপ"},{checked:be,onChange:wt,label:"শিক্ষার্থীর ছবি"},{checked:pe,onChange:dt,label:"আইডি নম্বর"},{checked:p,onChange:D,label:"শ্রেণি"},{checked:E,onChange:K,label:"শাখা"},{checked:me,onChange:ue,label:"সেশন"},{checked:M,onChange:Q,label:"বড় রোল বক্স"},{checked:Ze,onChange:ot,label:"কাটিং দাগ (✂)"},{checked:g,onChange:T,label:"লোগো ওয়াটারমার্ক"}].map((h,C)=>e.jsxs("label",{className:`sp-toggle-pill ${h.checked?"active":""}`,children:[e.jsx("input",{type:"checkbox",checked:h.checked,onChange:N=>h.onChange(N.target.checked),style:{accentColor:"#059669",margin:0}}),e.jsx("span",{children:h.label})]},C))})]}),e.jsxs("div",{className:"sp-controls-grid",children:[e.jsxs("div",{className:"sp-sub-box",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"8px",flexWrap:"wrap",gap:"6px"},children:[e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:"6px",fontWeight:700,color:"#1e293b",fontSize:"0.8rem"},children:[e.jsx(qs,{size:15,style:{color:"#059669"}}),"কক্ষ নম্বর নির্ধারণ (Room)"]}),e.jsx("button",{type:"button",style:{background:"none",border:"none",color:"#047857",textDecoration:"underline",fontWeight:600,fontSize:"0.75rem",cursor:"pointer",padding:0},onClick:()=>Dt(!0),children:"রোল রেঞ্জ অনুযায়ী ভাগ করুন ➔"})]}),e.jsxs("div",{style:{display:"flex",gap:"8px",alignItems:"center"},children:[e.jsx("input",{type:"text",className:"form-input",style:{width:"90px",fontSize:"0.8rem",padding:"5px 8px",textAlign:"center",fontWeight:700},value:ut,onChange:h=>Yt(h.target.value),placeholder:"যেমন: ১০১"}),e.jsx("button",{type:"button",className:"btn btn-secondary",style:{fontSize:"0.78rem",padding:"6px 12px"},onClick:v,children:"সবার জন্য এই রুম সেট করুন"})]}),e.jsx("p",{style:{fontSize:"0.72rem",color:"#64748b",margin:"6px 0 0 0"},children:"টিপস: প্রতিটি কার্ডের কক্ষ নম্বরে সরাসরি লিখেও আলাদা রুম পরিবর্তন করা যাবে।"})]}),e.jsxs("div",{className:"sp-sub-box",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"8px",marginBottom:"8px"},children:[e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:"6px",fontWeight:700,color:"#1e293b",fontSize:"0.8rem"},children:[e.jsx(ds,{size:15,style:{color:"#059669"}}),"A4 পেজে কার্ড ও ফন্ট সাইজ:"]}),e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:"4px",background:"#ffffff",border:"1px solid #cbd5e1",borderRadius:"6px",padding:"2px 6px"},children:[e.jsx("span",{style:{color:"#475569",fontWeight:600,fontSize:"0.74rem",marginRight:"2px"},children:"ফন্ট:"}),e.jsx("button",{type:"button",onClick:()=>ft(h=>Math.max(80,h-5)),style:{padding:"2px 7px",borderRadius:"4px",border:"none",background:"#f1f5f9",fontWeight:700,fontSize:"0.75rem",cursor:"pointer",color:"#334155"},title:"ফন্ট ছোট করুন",children:"A-"}),e.jsxs("span",{style:{fontWeight:700,color:"#047857",minWidth:"36px",textAlign:"center",fontSize:"0.75rem"},children:[Ne,"%"]}),e.jsx("button",{type:"button",onClick:()=>ft(h=>Math.min(140,h+5)),style:{padding:"2px 7px",borderRadius:"4px",border:"none",background:"#f1f5f9",fontWeight:700,fontSize:"0.75rem",cursor:"pointer",color:"#334155"},title:"ফন্ট বড় করুন",children:"A+"}),Ne!==100&&e.jsx("button",{type:"button",onClick:()=>ft(100),style:{padding:"2px 7px",borderRadius:"4px",border:"none",background:"#ecfdf5",fontWeight:600,fontSize:"0.72rem",cursor:"pointer",color:"#047857"},title:"ডিফল্ট ফন্ট সাইজ",children:"রিসেট"})]})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px",flexWrap:"wrap",marginBottom:"8px"},children:[e.jsx("span",{style:{color:"#475569",fontWeight:600,fontSize:"0.75rem"},children:"প্রিসেট:"}),[{val:10,label:"১০টি (২×৫)"},{val:12,label:"১২টি (৩×৪)"},{val:8,label:"৮টি (২×৪)"},{val:6,label:"৬টি (২×৩)"}].map(h=>{const C=u===h.val&&!se;return e.jsx("button",{type:"button",className:`btn ${C?"btn-primary":"btn-secondary"}`,style:{fontSize:"0.74rem",padding:"4px 9px",...C?{background:"#059669",borderColor:"#059669"}:{}},onClick:()=>ae(h.val),children:h.label},h.val)}),e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:"4px",marginLeft:"auto"},children:[e.jsx("span",{style:{color:"#475569",fontWeight:600,fontSize:"0.75rem"},children:"কাস্টম:"}),e.jsx("input",{type:"number",min:"1",max:"24",value:Bt,onChange:h=>ze(h.target.value),className:"form-input",style:{width:"54px",fontSize:"0.78rem",padding:"4px 6px",textAlign:"center",fontWeight:700}})]})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"8px",paddingTop:"6px",borderTop:"1px solid #e2e8f0",fontSize:"0.75rem"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",flexWrap:"wrap"},children:[e.jsx("span",{style:{color:"#475569",fontWeight:600},children:"থিম:"}),e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:"4px",cursor:"pointer"},children:[e.jsx("input",{type:"radio",name:"sp_theme",checked:xe==="theme-classic",onChange:()=>Se("theme-classic")}),e.jsx("span",{children:"ক্লাসিক"})]}),e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:"4px",cursor:"pointer",color:"#047857",fontWeight:600},children:[e.jsx("input",{type:"radio",name:"sp_theme",checked:xe==="theme-emerald",onChange:()=>Se("theme-emerald")}),e.jsx("span",{children:"গ্রিন"})]}),e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:"4px",cursor:"pointer",color:"#1e40af",fontWeight:600},children:[e.jsx("input",{type:"radio",name:"sp_theme",checked:xe==="theme-navy",onChange:()=>Se("theme-navy")}),e.jsx("span",{children:"নেভি"})]})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",flexWrap:"wrap"},children:[e.jsx("span",{style:{color:"#475569",fontWeight:600},children:"বিন্যাস:"}),e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:"4px",cursor:"pointer"},children:[e.jsx("input",{type:"radio",name:"sp_header_swap",checked:zt==="logo-left",onChange:()=>He("logo-left")}),e.jsx("span",{style:{color:"#047857",fontWeight:600},children:"বামে লোগো"})]}),e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:"4px",cursor:"pointer"},children:[e.jsx("input",{type:"radio",name:"sp_header_swap",checked:zt==="photo-left",onChange:()=>He("photo-left")}),e.jsx("span",{children:"বামে ছবি"})]})]})]})]})]}),e.jsxs("div",{className:"sp-summary-row",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px",flexWrap:"wrap"},children:[e.jsxs("button",{type:"button",className:"btn btn-secondary",style:{fontSize:"0.78rem",padding:"5px 10px",display:"inline-flex",alignItems:"center",gap:"5px"},onClick:r,children:[ee.size===Y.length?e.jsx(Cn,{size:14}):e.jsx(In,{size:14}),e.jsx("span",{children:ee.size===Y.length?"সকল নির্বাচন বাতিল":"সবাইকে নির্বাচন করুন"})]}),e.jsxs("span",{style:{fontWeight:600,color:"#334155",fontSize:"0.8rem"},children:["মোট শিক্ষার্থী: ",e.jsx("strong",{style:{color:"#047857"},children:Y.length})," জন | নির্বাচিত: ",e.jsx("strong",{style:{color:"#047857"},children:ee.size})," জন",ge.length>0&&e.jsxs("span",{style:{marginLeft:"6px",color:"#64748b"},children:["(মোট ",e.jsx("strong",{children:ve.length})," টি A4 পাতা প্রিন্ট হবে)"]})]})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",flexWrap:"wrap"},children:[e.jsxs("div",{style:{position:"relative",minWidth:"200px"},children:[e.jsx(Zs,{size:14,style:{position:"absolute",left:"10px",top:"50%",transform:"translateY(-50%)",color:"#94a3b8"}}),e.jsx("input",{type:"text",placeholder:"রোল বা নাম খুঁজুন...",value:re,onChange:h=>pt(h.target.value),className:"form-input",style:{fontSize:"0.8rem",padding:"5px 10px 5px 30px",width:"100%"}})]}),e.jsx(Sn,{checked:tt,onChange:Wt})]})]})]}),Ct&&e.jsx("div",{className:"modal-overlay no-print",style:{zIndex:9999},children:e.jsxs("div",{className:"modal-content",style:{maxWidth:"440px",padding:"20px"},children:[e.jsxs("h3",{className:"text-sm font-bold text-slate-800 mb-8 flex items-center gap-6",children:[e.jsx(qs,{size:18,className:"text-emerald-600"}),"রোল রেঞ্জ অনুযায়ী কক্ষ নম্বর বণ্টন"]}),e.jsxs("p",{className:"text-xs text-slate-600 mb-10 leading-relaxed",children:["প্রতি লাইনে ",e.jsx("strong",{children:"রোল_শুরু-রোল_শেষ : কক্ষ_নম্বর"})," আকারে লিখুন:"]}),e.jsx("textarea",{rows:5,className:"form-input text-xs font-mono w-full p-8",value:Ut,onChange:h=>os(h.target.value)}),e.jsxs("div",{className:"flex justify-end gap-8 mt-14",children:[e.jsx("button",{type:"button",className:"btn btn-secondary text-xs",onClick:()=>Dt(!1),children:"বাতিল"}),e.jsx("button",{type:"button",className:"btn btn-primary text-xs",style:{background:"#059669",borderColor:"#059669"},onClick:B,children:"রুম ভাগ করুন"})]})]})}),je?e.jsxs("div",{className:"card text-center py-40 no-print",children:[e.jsx(Us,{size:32,className:"animate-spin text-emerald-600 mx-auto mb-8"}),e.jsx("p",{className:"text-slate-600 text-sm",children:"শিক্ষার্থীদের ডাটাবেজ থেকে লোড করা হচ্ছে..."})]}):ge.length===0?e.jsx("div",{className:"card text-center py-40 no-print",children:e.jsx("p",{className:"text-slate-500 text-sm",children:"কোনো শিক্ষার্থী পাওয়া যায়নি বা নির্বাচিত হয়নি। দয়া করে শ্রেণি/শাখা নির্বাচন করুন।"})}):e.jsx("div",{ref:le,className:`seat-plan-print-container ${xe}`,children:(Array.isArray(ve)?ve:[]).map((h,C)=>e.jsx("div",{className:`seat-plan-a4-sheet ${Ze?"has-cutlines":""}`,style:{display:"grid",gridTemplateColumns:`repeat(${Ge.cols}, 1fr)`,gridTemplateRows:`repeat(${Ge.rows}, 1fr)`,gap:u<=8?"4.5mm":"3.2mm",height:"284mm"},children:(Array.isArray(h)?h:[]).map(N=>{var xt,Ve,qt,Lt,Kt,Zt,Ts,Rs,cs,Es,Jt,ps,es,ts,vs;const U=N.fullName||((xt=N.user)==null?void 0:xt.fullName)||`${((Ve=N.user)==null?void 0:Ve.firstName)||""} ${((qt=N.user)==null?void 0:qt.lastName)||""}`.trim()||N.name||"—",de=((Lt=N.currentEnrollment)==null?void 0:Lt.rollNumber)||N.rollNumber||N.roll||"—",ye=N.studentId||N.admissionNumber||((Kt=N._id)==null?void 0:Kt.substring(0,6))||"—",H=((Ts=(Zt=N.currentEnrollment)==null?void 0:Zt.classLevel)==null?void 0:Ts.name)||((Rs=N.classLevel)==null?void 0:Rs.name)||N.class||"—",_e=((Es=(cs=N.currentEnrollment)==null?void 0:cs.section)==null?void 0:Es.name)||((Jt=N.currentEnrollment)==null?void 0:Jt.section)||((ps=N.section)==null?void 0:ps.name)||N.section||"—",Te=N.department||((es=N.currentEnrollment)==null?void 0:es.department)||"সাধারণ",mt=y[N._id]||ut||"১০১",at=be&&(N.photo||(ts=N.user)!=null&&ts.photo)?N.photo||((vs=N.user)==null?void 0:vs.photo):na;return e.jsxs("div",{className:"seat-plan-card",children:[g&&e.jsx("img",{src:"/images/madrasah_logo.png",onError:bt=>{bt.currentTarget.src=la},className:"card-watermark",alt:"watermark"}),e.jsx("div",{className:"sp-card-header",children:zt==="logo-left"?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"sp-logo-wrapper",children:e.jsx("img",{src:"/images/madrasah_logo.png",onError:bt=>{bt.currentTarget.src=la},alt:"Logo"})}),e.jsxs("div",{className:"sp-center-info",children:[e.jsx("div",{className:"sp-madrasah-title",children:Le?"AN-NUR ISLAMIC ACADEMY":X.madrasahName||"আন্-নূর ইসলামিক একাডেমি"}),e.jsx("div",{className:"sp-madrasah-sub",children:Le?"Shahibag, Chapainawabganj":X.address||"শাহীবাগ জামে মসজিদ সংলগ্ন, চাঁপাইনবাবগঞ্জ"}),e.jsx("div",{className:"sp-badge",children:Le?"Exam Seat Plan":"পরীক্ষার আসন বিন্যাস"})]}),be?e.jsx("div",{className:"sp-photo-wrapper",children:e.jsx("img",{src:at,onError:bt=>{bt.currentTarget.src=na},alt:"Photo"})}):e.jsx("div",{style:{width:"38px",height:"38px"}})]}):e.jsxs(e.Fragment,{children:[be?e.jsx("div",{className:"sp-photo-wrapper",children:e.jsx("img",{src:at,onError:bt=>{bt.currentTarget.src=na},alt:"Photo"})}):e.jsx("div",{style:{width:"38px",height:"38px"}}),e.jsxs("div",{className:"sp-center-info",children:[e.jsx("div",{className:"sp-madrasah-title",children:Le?"AN-NUR ISLAMIC ACADEMY":X.madrasahName||"আন্-নূর ইসলামিক একাডেমি"}),e.jsx("div",{className:"sp-madrasah-sub",children:Le?"Shahibag, Chapainawabganj":X.address||"শাহীবাগ জামে মসজিদ সংলগ্ন, চাঁপাইনবাবগঞ্জ"}),e.jsx("div",{className:"sp-badge",children:Le?"Exam Seat Plan":"পরীক্ষার আসন বিন্যাস"})]}),e.jsx("div",{className:"sp-logo-wrapper",children:e.jsx("img",{src:"/images/madrasah_logo.png",onError:bt=>{bt.currentTarget.src=la},alt:"Logo"})})]})}),e.jsxs("div",{className:"sp-card-body",children:[e.jsx("table",{className:"sp-info-table",children:e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{className:"sp-lbl",children:Le?"Name":"নাম"}),e.jsx("td",{className:"sp-colon",children:":"}),e.jsx("td",{className:"sp-val",title:U,children:U})]}),pe&&e.jsxs("tr",{children:[e.jsx("td",{className:"sp-lbl",children:Le?"ID":"আইডি"}),e.jsx("td",{className:"sp-colon",children:":"}),e.jsx("td",{className:"sp-val",children:ye})]}),p&&e.jsxs("tr",{children:[e.jsx("td",{className:"sp-lbl",children:Le?"Class":"শ্রেণি"}),e.jsx("td",{className:"sp-colon",children:":"}),e.jsx("td",{className:"sp-val",children:H})]}),E&&_e&&_e!=="—"&&e.jsxs("tr",{children:[e.jsx("td",{className:"sp-lbl",children:Le?"Section":"শাখা"}),e.jsx("td",{className:"sp-colon",children:":"}),e.jsx("td",{className:"sp-val",children:_e})]}),Mt&&Te&&e.jsxs("tr",{children:[e.jsx("td",{className:"sp-lbl",children:Le?"Group":"বিভাগ"}),e.jsx("td",{className:"sp-colon",children:":"}),e.jsx("td",{className:"sp-val",children:Te})]}),W&&e.jsxs("tr",{children:[e.jsx("td",{className:"sp-lbl",children:Le?"Room":"কক্ষ"}),e.jsx("td",{className:"sp-colon",children:":"}),e.jsxs("td",{className:"sp-val font-bold text-slate-900",children:[e.jsx("span",{className:"no-print",children:e.jsx("input",{type:"text",className:"border border-slate-300 rounded px-1 text-[11px] w-12",value:mt,onChange:bt=>{const Bs=bt.target.value;Ye(Ns=>({...Ns,[N._id]:Bs}))}})}),e.jsx("span",{className:"print-only",children:mt})]})]})]})}),M&&e.jsx("div",{className:"sp-roll-wrapper",children:e.jsxs("div",{className:"sp-roll-box",children:[e.jsx("div",{className:"sp-roll-hdr",children:Le?"Roll":"রোল"}),e.jsx("div",{className:"sp-roll-num",children:de})]})})]}),e.jsxs("div",{className:"sp-card-footer",children:[Be&&e.jsx("span",{className:"font-semibold",children:gt}),me&&e.jsxs("span",{children:[Le?"Session:":"সেশন:"," ",rt&&/^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(String(rt))?new Date().getFullYear():rt||new Date().getFullYear()]})]})]},N._id)})},`page-${C}`))}),e.jsx("style",{ref:J,children:`
        /* --- Screen Styles --- */
        .seat-plan-workspace {
          --sp-font-scale: ${Ne/100};
        }

        .sp-toolbar-card {
          border: 1px solid #cbd5e1;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);
          padding: 16px 20px;
          margin-bottom: 18px;
          border-radius: 12px;
        }
        .sp-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          padding-bottom: 12px;
          border-bottom: 1px solid #e2e8f0;
        }
        .sp-filters-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
          gap: 10px;
          padding: 12px 0;
          border-bottom: 1px solid #e2e8f0;
        }
        .sp-filter-lbl {
          display: block;
          font-size: 0.75rem;
          font-weight: 700;
          color: #334155;
          margin-bottom: 4px;
        }
        .sp-toggles-section {
          padding: 10px 0;
          border-bottom: 1px solid #e2e8f0;
        }
        .sp-toggles-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .sp-toggle-pill {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 4px 10px;
          border-radius: 999px;
          border: 1px solid #cbd5e1;
          background: #f8fafc;
          color: #334155;
          font-size: 0.75rem;
          cursor: pointer;
          transition: all 0.15s ease;
          user-select: none;
        }
        .sp-toggle-pill.active {
          background: #ecfdf5;
          border-color: #10b981;
          color: #065f46;
          font-weight: 600;
        }
        .sp-controls-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
          gap: 12px;
          padding: 12px 0;
        }
        .sp-sub-box {
          padding: 10px 12px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
        }
        .sp-summary-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          padding-top: 10px;
          border-top: 1px solid #e2e8f0;
        }

        .seat-plan-print-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 24px;
        }

        .seat-plan-a4-sheet {
          width: 210mm;
          height: 284mm;
          max-height: 284mm;
          background: #ffffff;
          padding: 6mm;
          box-shadow: 0 4px 18px rgba(0, 0, 0, 0.1);
          box-sizing: border-box;
          position: relative;
          overflow: hidden;
          page-break-after: always;
        }

        .seat-plan-card {
          position: relative;
          background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
          border: 1.5px solid #0f172a;
          border-radius: 6px;
          padding: 6px 9px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          box-sizing: border-box;
          min-height: 0;
          font-family: 'Noto Sans Bengali', sans-serif !important;
        }
        .seat-plan-card * {
          font-family: 'Noto Sans Bengali', sans-serif !important;
        }

        .has-cutlines .seat-plan-card {
          outline: 1px dashed #cbd5e1;
          outline-offset: 1.5mm;
        }

        /* Themes */
        .theme-classic .seat-plan-card {
          border-color: #0f172a;
        }

        .theme-emerald .seat-plan-card {
          border-color: #047857;
        }
        .theme-emerald .sp-madrasah-title {
          color: #047857 !important;
        }
        .theme-emerald .sp-badge {
          background: #047857 !important;
          color: #ffffff !important;
          border-color: #047857 !important;
        }
        .theme-emerald .sp-roll-hdr {
          background: #047857 !important;
          color: #ffffff !important;
        }
        .theme-emerald .sp-roll-box {
          border-color: #047857 !important;
        }

        .theme-navy .seat-plan-card {
          border-color: #1e3a8a;
        }
        .theme-navy .sp-madrasah-title {
          color: #1e3a8a !important;
        }
        .theme-navy .sp-badge {
          background: #1e3a8a !important;
          color: #ffffff !important;
          border-color: #1e3a8a !important;
        }
        .theme-navy .sp-roll-hdr {
          background: #1e3a8a !important;
          color: #ffffff !important;
        }
        .theme-navy .sp-roll-box {
          border-color: #1e3a8a !important;
        }

        /* Watermark */
        .card-watermark {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 70px;
          height: 70px;
          opacity: 0.055;
          pointer-events: none;
          z-index: 1;
        }

        /* Card Header */
        .sp-card-header {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4px;
          border-bottom: 1px dashed #cbd5e1;
          padding-bottom: 3.5px;
          margin-bottom: 3.5px;
        }

        .sp-photo-wrapper {
          width: 44px;
          height: 50px;
          border: 1.2px solid #64748b;
          border-radius: 4px;
          background: #f8fafc;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          flex-shrink: 0;
        }
        .sp-photo-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .sp-center-info {
          text-align: center;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0 3px;
        }

        .sp-madrasah-title {
          font-size: calc(14.5px * var(--sp-font-scale, 1));
          font-weight: 800;
          color: #0f172a;
          line-height: 1.15;
          white-space: nowrap;
          letter-spacing: -0.2px;
        }

        .sp-madrasah-sub {
          font-size: calc(10px * var(--sp-font-scale, 1));
          color: #475569;
          line-height: 1.15;
          margin-top: 1px;
          white-space: nowrap;
        }

        .sp-badge {
          display: inline-block;
          font-size: calc(10.5px * var(--sp-font-scale, 1));
          font-weight: 700;
          color: #0f172a;
          background: #ffffff;
          border: 1px solid #0f172a;
          border-radius: 9999px;
          padding: 1px 10px;
          margin-top: 2px;
          line-height: 1.25;
          letter-spacing: 0.2px;
        }

        .sp-logo-wrapper {
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .sp-logo-wrapper img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
          display: block;
        }

        /* Card Body */
        .sp-card-body {
          position: relative;
          z-index: 2;
          display: flex;
          justify-content: space-between;
          align-items: stretch;
          gap: 8px;
          flex-grow: 1;
        }

        .sp-info-table {
          flex-grow: 1;
          border-collapse: collapse;
          font-size: calc(12.8px * var(--sp-font-scale, 1));
          line-height: 1.3;
        }
        .sp-info-table td {
          padding: 0.5px 0;
          vertical-align: middle;
        }

        .sp-lbl {
          font-weight: 600;
          color: #334155;
          white-space: nowrap;
          width: 48px;
        }

        .sp-colon {
          width: 8px;
          text-align: center;
          color: #64748b;
          font-weight: 600;
        }

        .sp-val {
          font-weight: 700;
          color: #0f172a;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 145px;
        }

        /* Roll Box (Right) */
        .sp-roll-wrapper {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .sp-roll-box {
          border: 1.5px solid #0f172a;
          border-radius: 5px;
          width: 62px;
          text-align: center;
          overflow: hidden;
          background: #ffffff;
        }

        .sp-roll-hdr {
          background: #f1f5f9;
          font-size: calc(10.5px * var(--sp-font-scale, 1));
          font-weight: 800;
          color: #0f172a;
          padding: 2px 0;
          border-bottom: 1px solid #0f172a;
          letter-spacing: 0.3px;
        }

        .sp-roll-num {
          font-size: calc(21.5px * var(--sp-font-scale, 1));
          font-weight: 900;
          color: #0f172a;
          line-height: 1.18;
          padding: 3px 0 2px 0;
        }

        /* Card Footer */
        .sp-card-footer {
          position: relative;
          z-index: 2;
          margin-top: 2px;
          padding-top: 2px;
          border-top: 1px dotted #cbd5e1;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: calc(10px * var(--sp-font-scale, 1));
          color: #475569;
          overflow: hidden;
          white-space: nowrap;
          max-height: 18px;
          flex-shrink: 0;
        }

        .sp-card-footer span {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          max-width: 50%;
        }

        .print-only {
          display: none;
        }

        /* ==============================================================
           EXACT @media print RULES
           ============================================================== */
        @media print {
          @page {
            size: A4 portrait;
            margin: 0;
          }

          body {
            background: #ffffff !important;
            padding: 0 !important;
            margin: 0 !important;
          }

          /* Hide entire website UI, sidebars, headers, banners */
          .no-print, 
          .navbar, 
          .sidebar, 
          .page-header, 
          .app-header, 
          .main-sidebar, 
          header, 
          nav, 
          footer {
            display: none !important;
          }

          .print-only {
            display: inline !important;
          }

          .seat-plan-print-container {
            display: block !important;
            padding: 0 !important;
            margin: 0 !important;
            gap: 0 !important;
          }

          .seat-plan-a4-sheet {
            width: 100% !important;
            min-height: 100vh !important;
            height: 284mm !important;
            box-shadow: none !important;
            border: none !important;
            padding: 2mm !important;
            margin: 0 !important;
            page-break-after: always !important;
            break-after: page !important;
          }

          .seat-plan-card {
            box-shadow: none !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `})]})}const ys={title:"পরীক্ষার্থীদের জন্য বিশেষ জ্ঞাতব্য",rules:["নির্দিষ্ট সময়ের ১৫ মিনিট পূর্বে হল রুমে প্রবেশ করতে হবে।","প্রত্যেক পরীক্ষার্থীকে অবশ্যই প্রবেশপত্র, পরীক্ষার সরঞ্জাম (বোর্ড, কলম, কলম/পেন্সিল, রাবার ইত্যাদি) সঙ্গে নিয়ে আসতে হবে।","প্রবেশপত্র এবং পরীক্ষার সরঞ্জামাদি ব্যতীত অন্য কোন কাগজ নিয়ে পরীক্ষার হলে প্রবেশ নিষেধ।","উত্তরপত্রে কালো কালি ব্যবহার করতে পারবেন।","পরীক্ষার সময় কোন অভিভাবক মাদরাসার ভিতর প্রবেশ সম্পূর্ণরূপে নিষেধ।"],noteLabel:"বি: দ্র:",noteText:"উক্ত নিয়মাবলীর বহির্ভূত কোন কাজ করলে তার পরীক্ষা বাতিল বলে গণ্য হবে।",footerLeftBadge:"",authorityLine1:"আদেশক্রমে",authorityLine2:"মাদরাসা কর্তৃপক্ষ"};function Ds({position:o}){const A={"top-left":"rotate(0)","top-right":"scale(-1, 1)","bottom-left":"scale(1, -1)","bottom-right":"scale(-1, -1)"},w={"top-left":{top:"2px",left:"2px"},"top-right":{top:"2px",right:"2px"},"bottom-left":{bottom:"2px",left:"2px"},"bottom-right":{bottom:"2px",right:"2px"}};return e.jsx("svg",{viewBox:"0 0 64 64",style:{position:"absolute",width:"36px",height:"36px",pointerEvents:"none",zIndex:3,...w[o]},children:e.jsxs("g",{transform:`translate(${o.includes("right")?64:0}, ${o.includes("bottom")?64:0}) ${A[o]}`,children:[e.jsx("path",{d:"M2,2 L48,2 C36,6 26,14 20,22 C14,28 6,38 2,50 Z",fill:"#0d3b66",opacity:"0.92"}),e.jsx("path",{d:"M2,2 L42,2 C32,7 24,13 18,20 C12,26 7,34 2,44 Z",fill:"none",stroke:"#d4a437",strokeWidth:"1.8"}),e.jsx("circle",{cx:"12",cy:"12",r:"4.5",fill:"#d4a437"}),e.jsx("circle",{cx:"12",cy:"12",r:"2.2",fill:"#0d3b66"}),e.jsx("path",{d:"M22,6 Q28,12 22,18 Q16,12 22,6 Z",fill:"#d4a437"}),e.jsx("path",{d:"M6,22 Q12,28 18,22 Q12,16 6,22 Z",fill:"#d4a437"})]})})}function Nl(){return e.jsx("svg",{viewBox:"0 0 90 52",style:{position:"absolute",top:"6px",left:"28px",width:"54px",height:"32px",pointerEvents:"none",zIndex:2},children:e.jsxs("g",{fill:"#0d3b66",opacity:"0.88",children:[e.jsx("rect",{x:"6",y:"14",width:"4",height:"36"}),e.jsx("polygon",{points:"8,6 5,14 11,14"}),e.jsx("circle",{cx:"8",cy:"5",r:"1.5",fill:"#c89b3c"}),e.jsx("path",{d:"M14,32 C14,22 26,22 26,32 Z"}),e.jsx("rect",{x:"14",y:"32",width:"12",height:"18"}),e.jsx("path",{d:"M28,28 C28,10 56,10 56,28 Z"}),e.jsx("rect",{x:"41.2",y:"5",width:"1.6",height:"6"}),e.jsx("circle",{cx:"42",cy:"4",r:"2",fill:"#c89b3c"}),e.jsx("rect",{x:"27",y:"28",width:"30",height:"22"}),e.jsx("path",{d:"M37,50 L37,37 C37,33 47,33 47,37 L47,50 Z",fill:"#ffffff",opacity:"0.85"}),e.jsx("rect",{x:"62",y:"10",width:"4.5",height:"40"}),e.jsx("polygon",{points:"64.25,2 61,10 67.5,10"}),e.jsx("circle",{cx:"64.25",cy:"1.5",r:"1.5",fill:"#c89b3c"}),e.jsx("rect",{x:"2",y:"48",width:"76",height:"2.5",rx:"1"})]})})}function wl(){return e.jsxs("svg",{viewBox:"0 0 44 86",style:{position:"absolute",top:"2px",right:"24px",width:"28px",height:"56px",pointerEvents:"none",zIndex:2},children:[e.jsx("line",{x1:"22",y1:"0",x2:"22",y2:"20",stroke:"#9a721c",strokeWidth:"1.6",strokeDasharray:"2.5 1.5"}),e.jsx("circle",{cx:"22",cy:"21",r:"2.2",fill:"#c89b3c"}),e.jsx("path",{d:"M14,29 Q22,20 30,29 Z",fill:"#b48322"}),e.jsx("rect",{x:"12",y:"29",width:"20",height:"3",rx:"1",fill:"#0d3b66"}),e.jsx("polygon",{points:"14,32 30,32 33,48 27,64 17,64 11,48",fill:"#fef3c7",stroke:"#b48322",strokeWidth:"1.6"}),e.jsx("ellipse",{cx:"22",cy:"48",rx:"6",ry:"11",fill:"#f59e0b",opacity:"0.45"}),e.jsx("line",{x1:"22",y1:"32",x2:"22",y2:"64",stroke:"#b48322",strokeWidth:"1.2"}),e.jsx("line",{x1:"12",y1:"48",x2:"32",y2:"48",stroke:"#b48322",strokeWidth:"1"}),e.jsx("rect",{x:"16",y:"64",width:"12",height:"2.5",rx:"1",fill:"#0d3b66"}),e.jsx("polygon",{points:"19,66.5 25,66.5 22,76",fill:"#b48322"}),e.jsx("circle",{cx:"22",cy:"78",r:"2",fill:"#d4a437"})]})}function kl(){return e.jsx("svg",{viewBox:"0 0 20 20",style:{width:"12px",height:"12px",flexShrink:0,marginTop:"2px"},children:e.jsxs("g",{transform:"translate(10,10)",children:[e.jsx("rect",{x:"-5.5",y:"-5.5",width:"11",height:"11",fill:"#0d3b66"}),e.jsx("rect",{x:"-5.5",y:"-5.5",width:"11",height:"11",fill:"#0d3b66",transform:"rotate(45)"}),e.jsx("circle",{cx:"0",cy:"0",r:"2.2",fill:"#f3c65f"})]})})}function Hs({config:o=ys}){const A={...ys,...o},w=Array.isArray(A.rules)&&A.rules.length>0?A.rules:ys.rules;return e.jsx("div",{className:"backside-card",children:e.jsx("div",{className:"backside-outer-border",children:e.jsxs("div",{className:"backside-inner-border",children:[e.jsx(Ds,{position:"top-left"}),e.jsx(Ds,{position:"top-right"}),e.jsx(Ds,{position:"bottom-left"}),e.jsx(Ds,{position:"bottom-right"}),e.jsx(Nl,{}),e.jsx(wl,{}),e.jsx("div",{className:"backside-header-wrap",children:e.jsx("div",{className:"backside-header-pill",children:e.jsx("span",{children:A.title})})}),e.jsx("ul",{className:"backside-rules-list",children:w.filter(X=>X&&X.trim()).map((X,le)=>e.jsxs("li",{className:"backside-rule-item",children:[e.jsx(kl,{}),e.jsx("span",{children:X})]},le))}),e.jsxs("div",{className:"backside-note-section",children:[e.jsxs("div",{className:"backside-divider-row",children:[e.jsx("span",{className:"backside-note-pill",children:A.noteLabel||"বি: দ্র:"}),e.jsx("div",{className:"backside-gold-line",children:e.jsx("span",{className:"backside-gold-diamond"})})]}),e.jsx("p",{className:"backside-note-text",children:A.noteText})]}),e.jsxs("div",{className:"backside-footer-row",children:[e.jsx("div",{children:A.footerLeftBadge&&A.footerLeftBadge.trim()!==""&&e.jsx("span",{className:"backside-left-badge",children:A.footerLeftBadge})}),e.jsxs("div",{className:"backside-authority-box",children:[e.jsx("div",{className:"backside-auth-line1",children:A.authorityLine1||"আদেশক্রমে"}),e.jsx("div",{className:"backside-auth-line2",children:A.authorityLine2||"মাদরাসা কর্তৃপক্ষ"})]})]})]})})})}const Wn='data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120"><rect width="100" height="120" fill="%23f1f5f9"/><circle cx="50" cy="50" r="24" fill="%23fed7aa"/><path d="M26,50 C26,28 74,28 74,50 Z" fill="%23ffffff" stroke="%23cbd5e1" stroke-width="2"/><ellipse cx="50" cy="30" rx="20" ry="7" fill="%23ffffff" stroke="%23cbd5e1" stroke-width="1.5"/><circle cx="42" cy="52" r="2.5" fill="%23334155"/><circle cx="58" cy="52" r="2.5" fill="%23334155"/><path d="M47,60 Q50,64 53,60" fill="none" stroke="%23e11d48" stroke-width="1.5" stroke-linecap="round"/><path d="M15,115 C15,85 85,85 85,115 Z" fill="%23059669"/></svg>',Me=(o,A="—")=>o==null?A:typeof o=="object"?o.name||o.title||o.banglaName||o.code||o._id||A:String(o).trim()||A,Sl={"০":"0","১":"1","২":"2","৩":"3","৪":"4","৫":"5","৬":"6","৭":"7","৮":"8","৯":"9"},js=o=>String(o??"").replace(/[০-৯]/g,A=>Sl[A]||A),zl=o=>String(o??"").normalize("NFC").trim().toLowerCase().replace(/য়/g,"য়").replace(/ী/g,"ি").replace(/ূ/g,"ু").replace(/\s+/g," "),Cl={প্লে:"Play","প্লে গ্রুপ":"Play",নার্সারি:"Nursery",কেজি:"KG",প্রথম:"1","১ম":"1","প্রথম শ্রেণি":"1",দ্বিতিয়:"2","২য়":"2","দ্বিতিয় শ্রেণি":"2",তৃতিয়:"3","৩য়":"3","তৃতিয় শ্রেণি":"3",চতুর্থ:"4","৪র্থ":"4","চতুর্থ শ্রেণি":"4",পঞ্চম:"5","৫ম":"5","পঞ্চম শ্রেণি":"5",ষষ্ঠ:"6","৬ষ্ঠ":"6","ষষ্ঠ শ্রেণি":"6",সপ্তম:"7","৭ম":"7","সপ্তম শ্রেণি":"7",অষ্টম:"8","৮ম":"8","অষ্টম শ্রেণি":"8",নবম:"9","৯ম":"9","নবম শ্রেণি":"9",দশম:"10","১০ম":"10","দশম শ্রেণি":"10",নুরানি:"Noorani","নুরানি বিভাগ":"Noorani",মক্তব:"Maktab","মক্তব বিভাগ":"Maktab",নাজেরা:"Nazera","নাজেরা বিভাগ":"Nazera",হিফজ:"Hifz",হেফজ:"Hifz","হিফজ বিভাগ":"Hifz","হেফজ বিভাগ":"Hifz",উর্দু:"Urdu","উর্দু জামাত":"Urdu",তাইসির:"Taisir","তাইসির জামাত":"Taisir",মিযান:"Mizan","মিযান মুনশায়িব":"Mizan","মিযান মুনশায়িব জামাত":"Mizan","মিযান মুনশায়েব জামাত":"Mizan"},Il={ক:"Ka",খ:"Kha",গ:"Ga",ঘ:"Gha",ঙ:"Uma",চ:"Cha","কোন সেকশন নাই":"N/A",none:"N/A"},Al={মক্তব:"Maktab","মক্তব বিভাগ":"Maktab",নুরানি:"Noorani","নুরানি বিভাগ":"Noorani",নাজেরা:"Nazera","নাজেরা বিভাগ":"Nazera",হিফজ:"Hifz",হেফজ:"Hifz","হিফজ বিভাগ":"Hifz","হেফজ বিভাগ":"Hifz",কিতাব:"Kitab","কিতাব বিভাগ":"Kitab",সাধারণ:"General","সাধারণ বিভাগ":"General",বিজ্ঞান:"Science",মানবিক:"Arts","ব্যবসায় শিক্ষা":"Commerce"},_l=[["অর্ধ-বার্ষিক পরীক্ষা","Half-Yearly Examination"],["অর্ধবার্ষিক পরীক্ষা","Half-Yearly Examination"],["বার্ষিক পরীক্ষা","Annual Examination"],["সাময়িক পরীক্ষা","Term Examination"],["নির্বাচনী পরীক্ষা","Test Examination"],["মডেল টেস্ট","Model Test"],["মাসিক পরীক্ষা","Monthly Test"],["সাপ্তাহিক পরীক্ষা","Weekly Test"],["১ম","1st"],["২য়","2nd"],["৩য়","3rd"]],ia=(o,A,w)=>{const X=Me(o,w),le=zl(X);return A[le]?A[le]:js(X)},$l=o=>{let A=String(o||"").normalize("NFC").replace(/য়/g,"য়");for(const[w,X]of _l)A=A.split(w).join(X);return js(A).trim()},bn=(o,A)=>{const w=Ms(o);return A==="en"?js(w):w},yn=({student:o,currentClass:A,currentExam:w,selectedSection:X,studentRooms:le,commonRoomNo:J,langMode:O})=>{var Z,V,fe,lt;const R=o._id||o.id,$=O==="en",Xe=Me(((Z=o.currentEnrollment)==null?void 0:Z.rollNumber)||o.rollNumber||o.roll,"—"),F=Me(o.studentId||o.admissionNumber,"—"),Ke=Me(((V=o.currentEnrollment)==null?void 0:V.section)||o.section||(X!=="all"?X:"—"),"—"),q=Me(o.department||((fe=o.currentEnrollment)==null?void 0:fe.department)||o.stream,"All"),Je=Me(le[R]||J,"১০২"),qe=Me((w==null?void 0:w.englishName)||(w==null?void 0:w.name)||(w==null?void 0:w.title),"Annual Examination 2026"),De=Me((A==null?void 0:A.englishName)||(A==null?void 0:A.name)||(A==null?void 0:A.banglaName)||(A==null?void 0:A.code),"");return{sid:R,sName:pa(o,"MD. STUDENT",O),sRoll:$?js(Xe):Xe,sId:$?js(F):F,sSection:$?ia(Ke,Il,"—"):Ke,sGroup:$?ia(q,Al,"All"):q,sRoom:$?js(Je):Je,sPhoto:o.photo||((lt=o.user)==null?void 0:lt.photo)||Wn,examTitle:$?$l(qe):qe,className:$?ia(De,Cl,""):De}},pa=(o,A="—",w="en")=>{var R,$,Xe,F,Ke,q,Je,qe,De,Z;if(!o)return A;const X=`${((R=o.user)==null?void 0:R.firstName)||""} ${(($=o.user)==null?void 0:$.lastName)||""}`.trim(),le=`${o.firstName||""} ${o.lastName||""}`.trim();if(w==="bn")return Me(o.banglaName||((Xe=o.user)==null?void 0:Xe.banglaName)||((F=o.user)==null?void 0:F.fullName)||X||((Ke=o.user)==null?void 0:Ke.name)||o.fullName||le||o.name,A);const J=`${((q=o.user)==null?void 0:q.firstNameEn)||""} ${((Je=o.user)==null?void 0:Je.lastNameEn)||""}`.trim(),O=`${o.firstNameEn||""} ${o.lastNameEn||""}`.trim();return Me(J||O||o.englishName||((qe=o.user)==null?void 0:qe.englishName)||((De=o.user)==null?void 0:De.fullName)||X||((Z=o.user)==null?void 0:Z.name)||o.fullName||le||o.name||o.banglaName,A)};function jn({exams:o=[],classes:A=[]}){const{user:w}=ha(),X=l.useMemo(()=>Qs(w),[w]),le=l.useMemo(()=>Array.isArray(A)?A:A&&Array.isArray(A.classes)?A.classes:[],[A]),J=l.useMemo(()=>Array.isArray(o)?o:o&&Array.isArray(o.exams)?o.exams:[],[o]),[O,R]=l.useState(""),[$,Xe]=l.useState(""),[F,Ke]=l.useState("all"),[q,Je]=l.useState("all"),[qe,De]=l.useState([]),[Z,V]=l.useState([]),[fe,lt]=l.useState(!1),[rt,ht]=l.useState(""),[gt,et]=l.useState(!0),[je,Ee]=l.useState(new Set),[Y,Ae]=l.useState({}),[ee,ct]=l.useState("১০২"),[y,Ye]=l.useState(()=>new Date().toISOString().split("T")[0]),[re,pt]=l.useState("preview"),[tt,Wt]=l.useState(85),[W,vt]=l.useState("en"),[Be,Nt]=l.useState(4),[Mt,st]=l.useState("4"),[be,wt]=l.useState("landscape"),[pe,dt]=l.useState(!0),[p,D]=l.useState("admit"),[E,K]=l.useState(()=>{try{const r=parseInt(localStorage.getItem("admit_card_font_scale"),10);if(!isNaN(r)&&r>=80&&r<=135)return r}catch{}return 100}),[me,ue]=l.useState(()=>{try{return localStorage.getItem("admit_teacher_sig")||""}catch{return""}}),[M,Q]=l.useState(()=>{try{return localStorage.getItem("admit_head_sig")||""}catch{return""}}),Ze=(r,v)=>{if(!v)return;const B=new FileReader;B.onload=ge=>{var ze;const ae=((ze=ge.target)==null?void 0:ze.result)||"";if(r==="teacher"){ue(ae);try{localStorage.setItem("admit_teacher_sig",ae)}catch{}}else{Q(ae);try{localStorage.setItem("admit_head_sig",ae)}catch{}}},B.readAsDataURL(v)},ot=r=>{if(r==="teacher"){ue("");try{localStorage.removeItem("admit_teacher_sig")}catch{}}else{Q("");try{localStorage.removeItem("admit_head_sig")}catch{}}};l.useEffect(()=>{try{localStorage.setItem("admit_card_font_scale",String(E))}catch{}},[E]);const[g,T]=l.useState(()=>{try{const r=localStorage.getItem("admit_backside_config");if(r)return{...ys,...JSON.parse(r)}}catch{}return ys});l.useEffect(()=>{try{localStorage.setItem("admit_backside_config",JSON.stringify(g))}catch{}},[g]);const[u,ce]=l.useState({room:!0,exam:!0,group:!0,section:!0,version:!0,shift:!0,session:!0,studentId:!0,photo:!0,teacherSig:!0,principalSig:!0,issueDate:!0,watermark:!0});l.useEffect(()=>{J.length>0&&!O&&R(J[0]._id||J[0].id||"")},[J,O]),l.useEffect(()=>{if(!$){De([]),Ke("all");return}(async()=>{var v,B,ge,ae;try{const ze=await ne.get(`/students/sections?classLevel=${$}`),Ge=((B=(v=ze.data)==null?void 0:v.data)==null?void 0:B.sections)||((ge=ze.data)==null?void 0:ge.sections)||((ae=ze.data)==null?void 0:ae.data)||[],ve=Array.isArray(Ge)?Ge:[];De(ve),Ke("all")}catch{De([])}})()},[$]);const se=async()=>{var r,v,B,ge;if(!$){V([]),Ee(new Set);return}lt(!0);try{const ae={classLevel:$,limit:500,status:"active"};F&&F!=="all"&&(ae.section=F);const ze=await ne.get("/students",{params:ae}),Ge=((v=(r=ze.data)==null?void 0:r.data)==null?void 0:v.students)||((B=ze.data)==null?void 0:B.students)||((ge=ze.data)==null?void 0:ge.data)||[];let ve=Array.isArray(Ge)?Ge:Ge.students||[];q&&q!=="all"&&(ve=ve.filter(C=>{var U;return(C.department||((U=C.currentEnrollment)==null?void 0:U.department)||"").toLowerCase().includes(q.toLowerCase())})),ve.sort((C,N)=>{var ye,H;const U=It(((ye=C.currentEnrollment)==null?void 0:ye.rollNumber)||C.rollNumber||C.roll),de=It(((H=N.currentEnrollment)==null?void 0:H.rollNumber)||N.rollNumber||N.roll);return U-de}),V(ve);const it=new Set(ve.map(C=>C._id||C.id));Ee(it);const h={};ve.forEach(C=>{const N=C._id||C.id;h[N]=ee}),Ae(h)}catch(ae){console.error("Failed to load students for admit card:",ae),V([]),Ee(new Set)}finally{lt(!1)}};l.useEffect(()=>{$&&se()},[$,F,q]);const kt=()=>{const r=ee.trim();r&&Ae(v=>{const B={...v};return je.forEach(ge=>{B[ge]=r}),B})},Bt=()=>{je.size===xe.length&&xe.length>0?Ee(new Set):Ee(new Set(xe.map(r=>r._id||r.id)))},St=r=>{const v=new Set(je);v.has(r)?v.delete(r):v.add(r),Ee(v)},xe=l.useMemo(()=>rt.trim()?Z.filter(r=>{var ae;const v=pa(r,""),B=Me(((ae=r.currentEnrollment)==null?void 0:ae.rollNumber)||r.rollNumber||r.roll,""),ge=Me(r.studentId||r.admissionNumber,"");return kn([v,B,ge],rt,gt)}):Z,[Z,rt,gt]),Se=l.useMemo(()=>Z.filter(r=>je.has(r._id||r.id)),[Z,je]),zt=l.useMemo(()=>J.find(r=>(r._id||r.id)===O)||null,[J,O]),He=l.useMemo(()=>le.find(r=>(r._id||r.id)===$)||null,[le,$]),Le=r=>{Nt(r),st(String(r)),r!==4&&pe&&dt(!1)},Xt=r=>{st(r);const v=parseInt(r,10);!isNaN(v)&&v>0&&v<=8&&(Nt(v),v!==4&&pe&&dt(!1))},Ne=r=>{wt(r),r==="landscape"?(Nt(4),st("4")):pe&&dt(!1)},ft=()=>{const r=!pe;dt(r),r&&(wt("landscape"),Nt(4),st("4"))},ut=l.useMemo(()=>{const r=[],v=parseInt(Be,10)||2;for(let B=0;B<Se.length;B+=v)r.push(Se.slice(B,B+v));return r},[Se,Be]),Yt=r=>{ce(v=>({...v,[r]:!v[r]}))},Ut=l.useRef(null),os=l.useRef(null),Ct=r=>{const v=Ut.current,B=os.current;if(!v||!B){window.print();return}const ge=document.getElementById("admit-print-iframe");ge&&ge.remove();const ae=document.createElement("iframe");ae.id="admit-print-iframe",ae.style.position="fixed",ae.style.right="0",ae.style.bottom="0",ae.style.width="0",ae.style.height="0",ae.style.border="0",ae.style.visibility="hidden",document.body.appendChild(ae);const ze=ae.contentWindow.document,Ge=window.location.origin;ze.open(),ze.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <base href="${Ge}/" />
  <title>Admit Card Print</title>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --admit-font-scale: ${E/100};
    }
    @page {
      size: A4 ${r};
      margin: 0mm;
    }
    html, body {
      margin: 0 !important;
      padding: 0 !important;
      background: #ffffff !important;
      font-family: 'Noto Sans Bengali', sans-serif !important;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    ${B.textContent}
    .admit-print-only-container {
      display: block !important;
      padding: 0 !important;
      margin: 0 !important;
    }
    .a4-page-sheet {
      width: 100% !important;
      height: ${r==="landscape"?"208mm":"295mm"} !important;
      padding: 4.5mm !important;
      box-sizing: border-box !important;
      min-height: unset !important;
      box-shadow: none !important;
      border: none !important;
      margin: 0 !important;
      page-break-after: always !important;
      break-after: page !important;
    }
    .a4-page-sheet:last-child {
      page-break-after: auto !important;
      break-after: auto !important;
    }
  </style>
</head>
<body>
  <div class="admit-print-only-container">${v.innerHTML}</div>
</body>
</html>`),ze.close();const ve=()=>{try{ae.contentWindow.focus(),ae.contentWindow.print()}catch(h){console.error("Iframe print error:",h),window.print()}},it=Array.from(ze.images||[]);if(it.length===0)setTimeout(ve,120);else{let h=!1;const C=()=>{h||(h=!0,setTimeout(ve,100))};Promise.all(it.map(N=>N.complete?Promise.resolve():new Promise(U=>{N.onload=U,N.onerror=U}))).then(C),setTimeout(C,1200)}},Dt=()=>{if(Se.length===0){alert("অনুগ্রহ করে অন্তত একজন শিক্ষার্থী নির্বাচন করুন।");return}D("admit");const r=be==="landscape"?"landscape":"portrait";setTimeout(()=>Ct(r),80)},Ht=()=>{D("backside_only"),setTimeout(()=>Ct("landscape"),80)};return e.jsxs("div",{className:"admit-generator-wrapper animate-fade-in",children:[e.jsxs("div",{className:"admit-hdr-card no-print",children:[e.jsxs("div",{className:"admit-hdr-main",children:[e.jsxs("div",{className:"admit-hdr-title-group",children:[e.jsx("div",{className:"admit-hdr-icon-box",children:e.jsx(Ft,{size:26,color:"#ffffff"})}),e.jsxs("div",{children:[e.jsxs("div",{className:"admit-hdr-heading-row",children:[e.jsx("h1",{className:"admit-hdr-title",children:"প্রবেশপত্র জেনারেটর (Admit Card Generator)"}),e.jsx("span",{className:"admit-hdr-badge",children:"Batch Pro"})]}),e.jsxs("p",{className:"admit-hdr-subtitle",children:[e.jsx("span",{children:Me(X.madrasahName,"আন্-নূর ইসলামিক একাডেমি")}),e.jsx("span",{className:"dot-sep",children:"•"}),e.jsx("span",{children:"স্বয়ংক্রিয় এ৪ ব্যাচ প্রবেশপত্র তৈরি ও লেআউট স্কেলিং"})]})]})]}),e.jsxs("div",{className:"admit-hdr-actions",children:[e.jsxs("div",{className:"admit-lang-group",children:[e.jsx("button",{type:"button",onClick:()=>vt("en"),className:`admit-lang-btn ${W==="en"?"active":""}`,children:"English"}),e.jsx("button",{type:"button",onClick:()=>vt("bn"),className:`admit-lang-btn ${W==="bn"?"active":""}`,children:"বাংলা"}),e.jsx("button",{type:"button",onClick:()=>vt("bi"),className:`admit-lang-btn ${W==="bi"?"active":""}`,children:"দ্বিভাষিক"})]}),e.jsxs("button",{type:"button",onClick:se,disabled:fe||!$,className:"admit-btn-ghost",title:"শিক্ষার্থী তালিকা রিফ্রেশ করুন",children:[e.jsx(Us,{size:15,className:fe?"animate-spin":""}),e.jsx("span",{children:"রিফ্রেশ"})]}),e.jsxs("button",{type:"button",onClick:Ht,className:"admit-btn-ghost",title:"শুধুমাত্র A4 Landscape-এ ৪টি বিশেষ জ্ঞাতব্য কার্ড প্রিন্ট করুন",children:[e.jsx(jt,{size:15}),e.jsx("span",{children:"জ্ঞাতব্য পেজ প্রিন্ট"})]}),e.jsxs("button",{type:"button",onClick:Dt,disabled:Se.length===0,className:"admit-btn-print",children:[e.jsx(jt,{size:16}),e.jsxs("span",{children:["প্রিন্ট করুন (",Se.length," জন)"]})]})]})]}),e.jsxs("div",{className:"admit-hdr-chips-row",children:[e.jsxs("div",{className:"admit-chip",children:[e.jsx(xn,{size:14,className:"text-sky-300"}),e.jsxs("span",{children:["মোট শিক্ষার্থী: ",e.jsx("b",{children:xe.length})]})]}),e.jsxs("div",{className:"admit-chip highlight-emerald",children:[e.jsx(ol,{size:14,className:"text-emerald-300"}),e.jsxs("span",{children:["নির্বাচিত: ",e.jsx("b",{children:Se.length})," জন"]})]}),e.jsxs("div",{className:"admit-chip highlight-indigo",children:[e.jsx(ds,{size:14,className:"text-indigo-300"}),e.jsxs("span",{children:["গ্রিড লেআউট: ",e.jsxs("b",{children:[Be,"টি/পেজ"]})]})]}),e.jsxs("div",{className:"admit-chip highlight-amber",children:[e.jsx(Ft,{size:14,className:"text-amber-300"}),e.jsxs("span",{children:["প্রিন্ট শিট: ",e.jsxs("b",{children:[ut.length,"টি A4 পেজ"]})]})]})]})]}),e.jsxs("div",{className:"admit-ctrl-card no-print",children:[e.jsxs("div",{className:"admit-filters-grid",children:[e.jsxs("div",{className:"admit-form-col",children:[e.jsxs("label",{className:"admit-label",children:[e.jsx(Gt,{size:14,className:"admit-label-icon text-sky-600"}),e.jsx("span",{children:"পরীক্ষা নির্বাচন করুন *"})]}),e.jsx("select",{value:O,onChange:r=>R(r.target.value),className:"admit-select",children:J.map(r=>{const v=r._id||r.id||"",B=Me(r.name||r.title,"Exam");return e.jsx("option",{value:v,children:B},v)})})]}),e.jsxs("div",{className:"admit-form-col",children:[e.jsxs("label",{className:"admit-label",children:[e.jsx(qs,{size:14,className:"admit-label-icon text-emerald-600"}),e.jsx("span",{children:"শ্রেণি / জামাত *"})]}),e.jsxs("select",{value:$,onChange:r=>Xe(r.target.value),className:"admit-select",children:[e.jsx("option",{value:"",children:"-- শ্রেণি নির্বাচন করুন --"}),le.map(r=>{const v=r._id||r.id||"",B=Me(r.name||r.banglaName||r.code,"Class");return e.jsx("option",{value:v,children:B},v)})]})]}),e.jsxs("div",{className:"admit-form-col",children:[e.jsxs("label",{className:"admit-label",children:[e.jsx(ds,{size:14,className:"admit-label-icon text-indigo-600"}),e.jsx("span",{children:"শাখা (Section)"})]}),e.jsxs("select",{value:F,onChange:r=>Ke(r.target.value),className:"admit-select",children:[e.jsx("option",{value:"all",children:"সকল শাখা (All Sections)"}),qe.map((r,v)=>{const B=Me(r,"");return e.jsx("option",{value:B,children:B},v)})]})]}),e.jsxs("div",{className:"admit-form-col",children:[e.jsxs("label",{className:"admit-label",children:[e.jsx(el,{size:14,className:"admit-label-icon text-amber-600"}),e.jsx("span",{children:"বিভাগ / গ্রুপ (Department)"})]}),e.jsxs("select",{value:q,onChange:r=>Je(r.target.value),className:"admit-select",children:[e.jsx("option",{value:"all",children:"সকল বিভাগ (সাধারণ/হিফজ/নাজেরা)"}),e.jsx("option",{value:"নাজেরা",children:"নাজেরা বিভাগ"}),e.jsx("option",{value:"হিফজ",children:"হিফজুল কুরআন"}),e.jsx("option",{value:"কিতাব",children:"কিতাব বিভাগ"}),e.jsx("option",{value:"নূরানী",children:"নূরানী বিভাগ"}),e.jsx("option",{value:"সাধারণ",children:"সাধারণ / স্কুল"})]})]})]}),e.jsxs("div",{className:"admit-secondary-controls",children:[e.jsxs("div",{className:"admit-sec-group",children:[e.jsxs("span",{className:"admit-sec-label",children:[e.jsx(ds,{size:14,className:"text-emerald-600"}),e.jsx("span",{children:"প্রতি A4 পেজে:"})]}),e.jsx("div",{className:"admit-pill-buttons",children:[{count:1,label:"১টি"},{count:2,label:"২টি"},{count:4,label:"৪টি (2x2)"},{count:6,label:"৬টি (2x3)"}].map(r=>e.jsx("button",{type:"button",onClick:()=>Le(r.count),className:`admit-pill-btn ${Be===r.count?"active":""}`,children:r.label},r.count))}),e.jsxs("div",{className:"admit-custom-cards-box",children:[e.jsx("input",{type:"number",min:"1",max:"8",value:Mt,onChange:r=>Xt(r.target.value),className:"admit-custom-input",placeholder:"কাস্টম"}),e.jsx("span",{className:"admit-custom-unit",children:"টি/পেজ"})]})]}),e.jsxs("div",{className:"admit-sec-group",children:[e.jsxs("span",{className:"admit-sec-label",children:[e.jsx(tl,{size:14,className:"text-emerald-600"}),e.jsx("span",{children:"পেজ ও উল্টো পিঠ:"})]}),e.jsxs("div",{className:"admit-pill-buttons",children:[e.jsx("button",{type:"button",onClick:()=>Ne("portrait"),className:`admit-pill-btn ${be==="portrait"?"active":""}`,children:"Portrait"}),e.jsx("button",{type:"button",onClick:()=>Ne("landscape"),className:`admit-pill-btn ${be==="landscape"?"active":""}`,children:"Landscape (২×২)"})]}),e.jsx("button",{type:"button",onClick:ft,className:`admit-pill-btn ${pe?"active":""}`,style:{border:pe?"1px solid #0d3b66":"1px solid #cbd5e1",background:pe?"#0d3b66":"#ffffff",color:pe?"#ffffff":"#334155",borderRadius:"8px",padding:"5px 10px"},title:"সামনের ৪টি প্রবেশপত্রের পর পরের পেজে উল্টো পিঠের ৪টি বিশেষ জ্ঞাতব্য যুক্ত করুন",children:pe?"✓ উল্টো পিঠ (জ্ঞাতব্য) সহ":"+ উল্টো পিঠ (জ্ঞাতব্য) সহ"})]}),e.jsxs("div",{className:"admit-sec-group",children:[e.jsx("span",{className:"admit-sec-label",children:e.jsx("span",{children:"ফন্ট সাইজ:"})}),e.jsxs("div",{className:"admit-pill-buttons",children:[e.jsx("button",{type:"button",onClick:()=>K(r=>Math.max(80,r-5)),className:"admit-pill-btn",title:"ফন্ট ছোট করুন",children:"A-"}),e.jsxs("span",{style:{padding:"4px 8px",fontSize:"11.5px",fontWeight:700,color:"#0f172a"},children:[E,"%"]}),e.jsx("button",{type:"button",onClick:()=>K(r=>Math.min(135,r+5)),className:"admit-pill-btn",title:"ফন্ট বড় করুন",children:"A+"}),E!==100&&e.jsx("button",{type:"button",onClick:()=>K(100),className:"admit-pill-btn",title:"ডিফল্ট ফন্ট সাইজ",children:"রিসেট"})]})]}),e.jsxs("div",{className:"admit-sec-group",children:[e.jsxs("span",{className:"admit-sec-label",children:[e.jsx(qs,{size:14,className:"text-emerald-600"}),e.jsx("span",{children:"কক্ষ নম্বর (Room No):"})]}),e.jsx("input",{type:"text",value:ee,onChange:r=>ct(r.target.value),placeholder:"যেমন: ১০২",className:"admit-room-input"}),e.jsx("button",{type:"button",onClick:kt,className:"admit-btn-room-apply",title:"নির্বাচিত সকল ছাত্রের কার্ডে এই কক্ষ নম্বরটি বসান",children:"সবাইকে দিন"})]}),e.jsxs("div",{className:"admit-sec-group",children:[e.jsxs("span",{className:"admit-sec-label",children:[e.jsx(Gt,{size:14,className:"text-emerald-600"}),e.jsx("span",{children:"ইস্যু তারিখ:"})]}),e.jsx("input",{type:"date",value:y,onChange:r=>Ye(r.target.value),className:"admit-date-input"})]}),e.jsxs("div",{className:"admit-sec-group",style:{flexWrap:"wrap"},children:[e.jsx("span",{className:"admit-sec-label",children:e.jsx("span",{children:"স্বাক্ষর আপলোড:"})}),e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:"4px"},children:[e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:"4px",padding:"4px 9px",borderRadius:"6px",border:"1px solid #cbd5e1",background:me?"#ecfdf5":"#ffffff",color:me?"#047857":"#334155",fontSize:"11.5px",fontWeight:600,cursor:"pointer"},children:[e.jsx("input",{type:"file",accept:"image/*",style:{display:"none"},onChange:r=>{var B;const v=(B=r.target.files)==null?void 0:B[0];v&&Ze("teacher",v),r.target.value=""}}),e.jsx("span",{children:me?"✓ Class Teacher":"+ Class Teacher"})]}),me&&e.jsx("button",{type:"button",onClick:()=>ot("teacher"),title:"Class Teacher স্বাক্ষর মুছুন",style:{border:"none",background:"#fee2e2",color:"#dc2626",borderRadius:"4px",padding:"2px 6px",fontSize:"11px",fontWeight:700,cursor:"pointer"},children:"×"})]}),e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:"4px"},children:[e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:"4px",padding:"4px 9px",borderRadius:"6px",border:"1px solid #cbd5e1",background:M?"#ecfdf5":"#ffffff",color:M?"#047857":"#334155",fontSize:"11.5px",fontWeight:600,cursor:"pointer"},children:[e.jsx("input",{type:"file",accept:"image/*",style:{display:"none"},onChange:r=>{var B;const v=(B=r.target.files)==null?void 0:B[0];v&&Ze("head",v),r.target.value=""}}),e.jsx("span",{children:M?"✓ Head Teacher":"+ Head Teacher"})]}),M&&e.jsx("button",{type:"button",onClick:()=>ot("head"),title:"Head Teacher স্বাক্ষর মুছুন",style:{border:"none",background:"#fee2e2",color:"#dc2626",borderRadius:"4px",padding:"2px 6px",fontSize:"11px",fontWeight:700,cursor:"pointer"},children:"×"})]})]})]})]}),e.jsxs("div",{className:"admit-tabs-bar no-print",children:[e.jsxs("div",{className:"admit-tabs-left",children:[e.jsxs("button",{type:"button",onClick:()=>pt("preview"),className:`admit-tab-btn ${re==="preview"?"active":""}`,children:[e.jsx(cl,{size:15}),e.jsx("span",{children:"লাইভ কার্ড প্রিভিউ (Live Preview)"}),e.jsxs("span",{className:"admit-tab-badge",children:[ut.length," পেজ"]})]}),e.jsxs("button",{type:"button",onClick:()=>pt("students"),className:`admit-tab-btn ${re==="students"?"active":""}`,children:[e.jsx(xn,{size:15}),e.jsx("span",{children:"শিক্ষার্থী তালিকা"}),e.jsxs("span",{className:"admit-tab-badge",children:[Se.length,"/",xe.length]})]}),e.jsxs("button",{type:"button",onClick:()=>pt("settings"),className:`admit-tab-btn ${re==="settings"?"active":""}`,children:[e.jsx(jl,{size:15}),e.jsx("span",{children:"কার্ড উপাদান কনফিগারেশন"})]})]}),re==="preview"&&e.jsxs("div",{className:"admit-zoom-controls",children:[e.jsx("span",{className:"admit-zoom-label",children:"জুম:"}),e.jsx("button",{type:"button",onClick:()=>Wt(Math.max(50,tt-15)),className:"admit-zoom-btn",title:"জুম আউট",children:e.jsx(pl,{size:14})}),e.jsxs("span",{className:"admit-zoom-value",children:[tt,"%"]}),e.jsx("button",{type:"button",onClick:()=>Wt(Math.min(130,tt+15)),className:"admit-zoom-btn",title:"জুম ইন",children:e.jsx(ml,{size:14})}),e.jsx("button",{type:"button",onClick:()=>Wt(100),className:"admit-zoom-reset",children:"রিসেট"})]})]}),re==="preview"&&e.jsx("div",{className:"admit-preview-area no-print",children:fe?e.jsxs("div",{className:"admit-state-box",children:[e.jsx(Us,{size:32,className:"animate-spin text-emerald-600 mb-2"}),e.jsx("p",{className:"font-semibold text-sm text-slate-700",children:"শিক্ষার্থীদের প্রবেশপত্র তৈরি হচ্ছে..."})]}):$?Se.length===0?e.jsx("div",{className:"admit-state-box",children:e.jsx("p",{className:"text-sm font-semibold text-slate-600",children:"কোনো শিক্ষার্থী পাওয়া যায়নি বা নির্বাচিত করা হয়নি। অনুগ্রহ করে শ্রেণি পরিবর্তন করুন অথবা শিক্ষার্থী তালিকায় গিয়ে শিক্ষার্থী নির্বাচন করুন।"})}):e.jsx("div",{className:"admit-preview-viewport",children:e.jsx("div",{className:"admit-preview-scaler",style:{transform:`scale(${tt/100})`,transformOrigin:"top center"},children:ut.map((r,v)=>e.jsxs(hn.Fragment,{children:[e.jsxs("div",{className:"admit-page-wrapper",children:[e.jsxs("div",{className:"admit-page-tag",children:[e.jsxs("span",{className:"admit-page-tag-pill",children:["পেজ ",v+1," / ",ut.length," ",be==="landscape"?"(Landscape)":""]}),e.jsxs("span",{children:["(এই পেজে ",r.length,"টি কার্ড)"]})]}),e.jsx("div",{className:`a4-page-sheet a4-sheet-layout-${Be} ${be==="landscape"?"a4-landscape":""}`,children:r.map(B=>{const{sid:ge,sName:ae,sRoll:ze,sId:Ge,sSection:ve,sGroup:it,sRoom:h,sPhoto:C,examTitle:N,className:U}=yn({student:B,currentClass:He,currentExam:zt,selectedSection:F,studentRooms:Y,commonRoomNo:ee,langMode:W});return e.jsx("div",{className:"admit-card",children:e.jsxs("div",{className:"admit-card-inner-frame",children:[u.watermark&&e.jsx("img",{src:"/images/madrasah_logo.png",onError:de=>{de.target.src="./images/madrasah_logo.png"},className:"card-watermark",alt:"Watermark"}),e.jsxs("div",{className:"card-content",children:[e.jsxs("div",{className:"card-header",children:[e.jsx("img",{src:"/images/madrasah_logo.png",onError:de=>{de.target.src="./images/madrasah_logo.png"},className:"card-logo",alt:"Logo"}),e.jsxs("div",{className:"card-titles",children:[e.jsx("div",{className:"inst-name",children:W==="bn"?Me(X.madrasahName,"আন্-নূর ইসলামিক একাডেমি"):"AN-NUR ISLAMIC ACADEMY"}),e.jsx("div",{className:"inst-sub",children:W==="bn"?Me(X.address,"শাহীবাগ জামে মসজিদ সংলগ্ন, চাঁপাইনবাবগঞ্জ সদর"):"Adjacent to Shahibag Jame Mosque, Sadar, Chapainawabganj"})]})]}),e.jsxs("div",{className:"badge-date-row",children:[e.jsx("div",{className:"admit-pill",children:W==="bn"?"প্রবেশপত্র (Admit Card)":"Admit Card"}),u.issueDate&&e.jsxs("div",{className:"issue-date-label",children:[e.jsx("span",{children:W==="bn"?"ইস্যুর তারিখ:":"Issue Date:"})," ",e.jsx("span",{children:bn(y,W)})]})]}),e.jsxs("div",{className:"student-details-wrapper",children:[e.jsxs("div",{className:"info-columns-container",children:[e.jsxs("div",{className:"info-col-left",children:[e.jsxs("div",{className:"detail-row",children:[e.jsx("span",{className:"detail-label",children:W==="bn"?"নাম":"Name"}),e.jsx("span",{className:"detail-colon",children:":"}),e.jsx("span",{className:"detail-val uppercase",children:ae})]}),u.studentId&&e.jsxs("div",{className:"detail-row",children:[e.jsx("span",{className:"detail-label",children:W==="bn"?"আইডি":"ID"}),e.jsx("span",{className:"detail-colon",children:":"}),e.jsx("span",{className:"detail-val",children:Ge})]}),e.jsxs("div",{className:"detail-row",children:[e.jsx("span",{className:"detail-label",children:W==="bn"?"রোল নং":"Roll"}),e.jsx("span",{className:"detail-colon",children:":"}),e.jsx("span",{className:"detail-val",children:ze})]}),u.version&&e.jsxs("div",{className:"detail-row",children:[e.jsx("span",{className:"detail-label",children:W==="bn"?"ভার্সন":"Version"}),e.jsx("span",{className:"detail-colon",children:":"}),e.jsx("span",{className:"detail-val",children:"Bangla"})]}),e.jsxs("div",{className:"detail-row",children:[e.jsx("span",{className:"detail-label",children:W==="bn"?"শ্রেণি":"Class"}),e.jsx("span",{className:"detail-colon",children:":"}),e.jsx("span",{className:"detail-val",children:U})]})]}),e.jsxs("div",{className:"info-col-right",children:[u.group&&e.jsxs("div",{className:"detail-row",children:[e.jsx("span",{className:"detail-label",children:W==="bn"?"গ্রুপ/বিভাগ":"Group"}),e.jsx("span",{className:"detail-colon",children:":"}),e.jsx("span",{className:"detail-val",children:it})]}),u.room&&e.jsxs("div",{className:"detail-row",children:[e.jsx("span",{className:"detail-label",children:W==="bn"?"কক্ষ":"Room"}),e.jsx("span",{className:"detail-colon",children:":"}),e.jsx("span",{className:"detail-val room-badge",children:h})]}),u.shift&&e.jsxs("div",{className:"detail-row",children:[e.jsx("span",{className:"detail-label",children:W==="bn"?"শিফট":"Shift"}),e.jsx("span",{className:"detail-colon",children:":"}),e.jsx("span",{className:"detail-val",children:"Morning"})]}),u.session&&e.jsxs("div",{className:"detail-row",children:[e.jsx("span",{className:"detail-label",children:W==="bn"?"সেশন":"Session"}),e.jsx("span",{className:"detail-colon",children:":"}),e.jsx("span",{className:"detail-val",children:new Date().getFullYear()})]}),u.section&&e.jsxs("div",{className:"detail-row",children:[e.jsx("span",{className:"detail-label",children:W==="bn"?"শাখা":"Section"}),e.jsx("span",{className:"detail-colon",children:":"}),e.jsx("span",{className:"detail-val",children:ve})]})]})]}),u.photo&&e.jsx("div",{className:"student-photo-box",children:e.jsx("img",{src:C,alt:"Photo"})})]}),u.exam&&e.jsxs("div",{className:"permission-statement",children:[e.jsx("span",{children:W==="bn"?"কে নিম্নোক্ত পরীক্ষায় অংশগ্রহণের অনুমতি প্রদান করা হলো:":"has been permitted to sit for the"}),e.jsx("span",{className:"exam-name",children:N})]}),e.jsxs("div",{className:"signatures-row",children:[u.teacherSig?e.jsxs("div",{className:"signature-block",children:[me?e.jsx("img",{src:me,alt:"Class Teacher Signature",className:"signature-img"}):e.jsx("div",{className:"signature-spacer"}),e.jsx("div",{className:"sig-line"}),e.jsx("div",{className:"sig-title",children:W==="bn"?"শ্রেণি শিক্ষক":"Class Teacher"})]}):e.jsx("div",{}),u.principalSig?e.jsxs("div",{className:"signature-block",children:[M?e.jsx("img",{src:M,alt:"Head Teacher Signature",className:"signature-img"}):e.jsx("div",{className:"signature-spacer"}),e.jsx("div",{className:"sig-line"}),e.jsx("div",{className:"sig-title",children:W==="bn"?"মুহতামিম / প্রতিষ্ঠান প্রধান":"Head Teacher"})]}):e.jsx("div",{})]})]})]})},ge)})})]}),pe&&e.jsxs("div",{className:"admit-page-wrapper",children:[e.jsxs("div",{className:"admit-page-tag",children:[e.jsxs("span",{className:"admit-page-tag-pill",style:{background:"#0d3b66"},children:["পেজ ",v+1," (উল্টো পিঠ — বিশেষ জ্ঞাতব্য)"]}),e.jsx("span",{children:"(A4 Landscape • ২×২ = ৪টি কার্ড)"})]}),e.jsx("div",{className:"a4-page-sheet a4-sheet-layout-4 a4-landscape a4-backside-sheet",children:[0,1,2,3].map(B=>e.jsx(Hs,{config:g},`preview-back-${v}-${B}`))})]})]},`preview-group-${v}`))})}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"admit-state-box border-dashed",children:[e.jsx(Ft,{size:40,className:"text-slate-400 mb-2"}),e.jsx("h3",{className:"text-base font-bold text-slate-700",children:"কোনো শ্রেণি নির্বাচন করা হয়নি"}),e.jsx("p",{className:"text-xs text-slate-500 mt-1 max-w-md mx-auto",children:"অনুগ্রহ করে উপরের ড্রপডাউন থেকে একটি শ্রেণি / জামাত সিলেক্ট করুন। সিলেক্ট করার সাথে সাথে ডেটাবেজ থেকে শিক্ষার্থীদের প্রবেশপত্র (A4 Landscape ২×২) তৈরি হয়ে প্রদর্শিত হবে।"})]}),pe&&e.jsx("div",{className:"admit-preview-viewport",style:{marginTop:"16px"},children:e.jsx("div",{className:"admit-preview-scale-wrapper",style:{transform:`scale(${tt/100})`,transformOrigin:"top center"},children:e.jsxs("div",{className:"admit-page-wrapper",children:[e.jsxs("div",{className:"admit-page-tag",children:[e.jsx("span",{className:"admit-page-tag-pill",style:{background:"#0d3b66"},children:"উল্টো পিঠ প্রিভিউ — বিশেষ জ্ঞাতব্য"}),e.jsx("span",{children:"(A4 Landscape • ২×২ = ৪টি কার্ড)"})]}),e.jsx("div",{className:"a4-page-sheet a4-sheet-layout-4 a4-landscape a4-backside-sheet",children:[0,1,2,3].map(r=>e.jsx(Hs,{config:g},`empty-back-${r}`))})]})})})]})}),re==="students"&&e.jsxs("div",{className:"admit-table-card no-print",children:[e.jsxs("div",{className:"admit-table-hdr-row",children:[e.jsxs("div",{className:"admit-table-actions-left",children:[e.jsx("button",{type:"button",onClick:Bt,className:"admit-btn-select-all",children:je.size===xe.length&&xe.length>0?e.jsxs(e.Fragment,{children:[e.jsx(Cn,{size:16,className:"text-emerald-700"}),e.jsx("span",{children:"সকলের সিলেকশন বাতিল করুন"})]}):e.jsxs(e.Fragment,{children:[e.jsx(In,{size:16,className:"text-slate-500"}),e.jsxs("span",{children:["সকলকে সিলেক্ট করুন (",xe.length," জন)"]})]})}),e.jsxs("span",{className:"admit-table-selected-badge",children:["নির্বাচিত: ",e.jsx("b",{children:je.size})," / ",xe.length," জন"]})]}),e.jsxs("div",{className:"admit-search-box",children:[e.jsx(Zs,{size:15,className:"admit-search-icon"}),e.jsx("input",{type:"text",placeholder:"রোল, নাম বা আইডি দিয়ে খুঁজুন...",value:rt,onChange:r=>ht(r.target.value),className:"admit-search-input"}),rt&&e.jsx("button",{type:"button",onClick:()=>ht(""),className:"admit-search-clear",children:"✕"})]}),e.jsx(Sn,{checked:gt,onChange:et})]}),xe.length===0?e.jsx("div",{className:"admit-state-box",children:e.jsx("p",{className:"text-xs text-slate-500",children:"কোনো শিক্ষার্থী পাওয়া যায়নি।"})}):e.jsx("div",{className:"admit-table-scroll",children:e.jsxs("table",{className:"admit-data-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:{width:"45px",textAlign:"center"},children:e.jsx("input",{type:"checkbox",checked:je.size===xe.length&&xe.length>0,onChange:Bt,className:"cursor-pointer"})}),e.jsx("th",{style:{width:"65px",textAlign:"center"},children:"রোল"}),e.jsx("th",{style:{width:"70px",textAlign:"center"},children:"ছবি"}),e.jsx("th",{style:{width:"100px"},children:"আইডি"}),e.jsx("th",{children:"শিক্ষার্থীর নাম"}),e.jsx("th",{style:{width:"100px"},children:"বিভাগ"}),e.jsx("th",{style:{width:"90px"},children:"শাখা"}),e.jsx("th",{style:{width:"130px",textAlign:"center"},children:"কক্ষ নম্বর (Room)"})]})}),e.jsx("tbody",{children:xe.map(r=>{var C,N,U,de;const v=r._id||r.id,B=je.has(v),ge=Me(((C=r.currentEnrollment)==null?void 0:C.rollNumber)||r.rollNumber||r.roll,"—"),ae=pa(r,"—"),ze=Me(r.studentId||r.admissionNumber,"—"),Ge=Me(((N=r.currentEnrollment)==null?void 0:N.section)||r.section||(F!=="all"?F:"—"),"—"),ve=Me(r.department||((U=r.currentEnrollment)==null?void 0:U.department)||r.stream,"সাধারণ"),it=Me(Y[v]||ee,"১০২"),h=r.photo||((de=r.user)==null?void 0:de.photo)||Wn;return e.jsxs("tr",{className:B?"row-selected":"",children:[e.jsx("td",{style:{textAlign:"center"},children:e.jsx("input",{type:"checkbox",checked:B,onChange:()=>St(v),className:"cursor-pointer"})}),e.jsx("td",{style:{textAlign:"center",fontWeight:"bold"},children:e.jsx("span",{className:"admit-roll-pill",children:ge})}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("div",{className:"admit-table-avatar",children:e.jsx("img",{src:h,alt:""})})}),e.jsx("td",{style:{fontFamily:"monospace",color:"#64748b"},children:ze}),e.jsx("td",{style:{fontWeight:"600",color:"#0f172a"},children:ae}),e.jsx("td",{style:{color:"#475569"},children:ve}),e.jsx("td",{style:{color:"#475569"},children:Ge}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("input",{type:"text",value:it,onChange:ye=>{const H=ye.target.value;Ae(_e=>({..._e,[v]:H}))},className:"admit-table-room-input"})})]},v)})})]})})]}),re==="settings"&&e.jsxs("div",{className:"admit-settings-card no-print",children:[e.jsxs("div",{className:"admit-settings-hdr",children:[e.jsxs("h3",{className:"admit-settings-title",children:[e.jsx(zn,{size:18,className:"text-emerald-600"}),e.jsx("span",{children:"কার্ডে কোন কোন উপাদান প্রদর্শন করতে চান? (ক্লিক করে অন / অফ করুন)"})]}),e.jsx("p",{className:"admit-settings-sub",children:"যে যে তথ্য প্রবেশপত্রে রাখতে চান সেগুলোতে ক্লিক করে টিকচিহ্ন রাখুন। পরিবর্তনগুলো সাথে সাথে লাইভ প্রিভিউতে দৃশ্যমান হবে।"})]}),e.jsx("div",{className:"admit-toggles-grid",children:[{key:"room",label:"কক্ষ নম্বর (Room No)",desc:"পরীক্ষার হল/রুম নং প্রদর্শন"},{key:"exam",label:"পরীক্ষার নাম (Exam Name)",desc:"অনুমতি বাক্যসহ পরীক্ষার নাম"},{key:"group",label:"বিভাগ / গ্রুপ (Group)",desc:"হিফজ/নাজেরা/জেনারেল বিভাগ"},{key:"section",label:"শাখা (Section)",desc:"শ্রেণির শাখা বা সেকশন"},{key:"version",label:"ভার্সন (Version)",desc:"বাংলা / ইংলিশ ভার্সন লেবেল"},{key:"shift",label:"শিফট (Shift)",desc:"প্রভাতী / দিবা শিফট"},{key:"session",label:"সেশন / শিক্ষাবর্ষ",desc:"বর্তমান শিক্ষাবর্ষ ২০২৬"},{key:"studentId",label:"ছাত্র আইডি (Student ID)",desc:"ইউনিক স্টুডেন্ট আইডি নম্বর"},{key:"photo",label:"শিক্ষার্থীর ছবি (Photo)",desc:"পাসপোর্ট সাইজ ছবি ফ্রেম"},{key:"teacherSig",label:"শ্রেণি শিক্ষক স্বাক্ষর",desc:"বাম পাশের ডিজিটাল স্বাক্ষর ও দাগ"},{key:"principalSig",label:"অধ্যক্ষ / প্রধান শিক্ষক স্বাক্ষর",desc:"ডান পাশের ডিজিটাল স্বাক্ষর ও নাম"},{key:"issueDate",label:"ইস্যুর তারিখ (Issue Date)",desc:"কার্ড ইস্যু করার তারিখ"},{key:"watermark",label:"মাদরাসা লোগো জলছাপ",desc:"কার্ডের ব্যাকগ্রাউন্ডে জলছাপ"}].map(r=>{const v=u[r.key];return e.jsxs("button",{type:"button",onClick:()=>Yt(r.key),className:`admit-toggle-card ${v?"active":""}`,children:[e.jsx("div",{className:`admit-toggle-checkbox ${v?"active":""}`,children:v&&e.jsx(sl,{size:12,strokeWidth:3})}),e.jsxs("div",{children:[e.jsx("div",{className:"admit-toggle-label",children:r.label}),e.jsx("div",{className:"admit-toggle-desc",children:r.desc})]})]},r.key)})}),e.jsx("div",{className:"admit-settings-hdr",style:{marginTop:"28px",paddingTop:"20px",borderTop:"1px solid #e2e8f0"},children:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"10px"},children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"admit-settings-title",children:[e.jsx(Ft,{size:18,className:"text-emerald-600"}),e.jsx("span",{children:"উল্টো পিঠের বিশেষ জ্ঞাতব্য কাস্টমাইজেশন (Landscape Backside)"})]}),e.jsx("p",{className:"admit-settings-sub",children:"এখান থেকে প্রবেশপত্রের উল্টো পিঠে প্রিন্ট হওয়া নিয়মাবলী ও তথ্য পরিবর্তন করতে পারবেন।"})]}),e.jsx("button",{type:"button",className:"admit-pill-btn",style:{border:"1px solid #cbd5e1",borderRadius:"8px",padding:"6px 12px"},onClick:()=>T(ys),children:"ডিফল্ট রিসেট"})]})}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",gap:"14px",marginTop:"14px"},children:[e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",fontSize:"0.8rem",fontWeight:700,marginBottom:"4px",color:"#334155"},children:"শিরোনাম"}),e.jsx("input",{type:"text",className:"admit-room-input",style:{width:"100%"},value:g.title,onChange:r=>T(v=>({...v,title:r.target.value}))})]}),e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",fontSize:"0.8rem",fontWeight:700,marginBottom:"4px",color:"#334155"},children:"বিশেষ দ্রষ্টব্য লেবেল"}),e.jsx("input",{type:"text",className:"admit-room-input",style:{width:"100%"},value:g.noteLabel,onChange:r=>T(v=>({...v,noteLabel:r.target.value}))})]}),e.jsxs("div",{style:{gridColumn:"1 / -1"},children:[e.jsx("label",{style:{display:"block",fontSize:"0.8rem",fontWeight:700,marginBottom:"4px",color:"#334155"},children:"বিশেষ দ্রষ্টব্য (বি: দ্র:) লেখা"}),e.jsx("input",{type:"text",className:"admit-room-input",style:{width:"100%"},value:g.noteText,onChange:r=>T(v=>({...v,noteText:r.target.value}))})]}),(g.rules||[]).map((r,v)=>e.jsxs("div",{style:{gridColumn:"1 / -1"},children:[e.jsxs("label",{style:{display:"block",fontSize:"0.8rem",fontWeight:700,marginBottom:"4px",color:"#334155"},children:["নিয়ম ",v+1]}),e.jsx("input",{type:"text",className:"admit-room-input",style:{width:"100%"},value:r,onChange:B=>{const ge=[...g.rules||[]];ge[v]=B.target.value,T(ae=>({...ae,rules:ge}))}})]},`rule-edit-${v}`)),e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",fontSize:"0.8rem",fontWeight:700,marginBottom:"4px",color:"#334155"},children:"আদেশক্রমে (লাইন ১)"}),e.jsx("input",{type:"text",className:"admit-room-input",style:{width:"100%"},value:g.authorityLine1,onChange:r=>T(v=>({...v,authorityLine1:r.target.value}))})]}),e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",fontSize:"0.8rem",fontWeight:700,marginBottom:"4px",color:"#334155"},children:"মাদরাসা কর্তৃপক্ষ (লাইন ২)"}),e.jsx("input",{type:"text",className:"admit-room-input",style:{width:"100%"},value:g.authorityLine2,onChange:r=>T(v=>({...v,authorityLine2:r.target.value}))})]}),e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",fontSize:"0.8rem",fontWeight:700,marginBottom:"4px",color:"#334155"},children:"বাম নিচের ব্যাজ (ঐচ্ছিক, যেমন: বি: ১৪)"}),e.jsx("input",{type:"text",className:"admit-room-input",style:{width:"100%"},placeholder:"খালি রাখলে দেখাবে না",value:g.footerLeftBadge||"",onChange:r=>T(v=>({...v,footerLeftBadge:r.target.value}))})]})]})]}),e.jsx("div",{className:"admit-print-only-container",ref:Ut,children:p==="backside_only"?e.jsx("div",{className:"a4-page-sheet a4-sheet-layout-4 a4-landscape a4-backside-sheet",children:[0,1,2,3].map(r=>e.jsx(Hs,{config:g},`print-back-only-${r}`))}):Se.length>0&&ut.map((r,v)=>e.jsxs(hn.Fragment,{children:[e.jsx("div",{className:`a4-page-sheet a4-sheet-layout-${Be} ${be==="landscape"?"a4-landscape":""}`,children:r.map(B=>{const{sid:ge,sName:ae,sRoll:ze,sId:Ge,sSection:ve,sGroup:it,sRoom:h,sPhoto:C,examTitle:N,className:U}=yn({student:B,currentClass:He,currentExam:zt,selectedSection:F,studentRooms:Y,commonRoomNo:ee,langMode:W});return e.jsx("div",{className:"admit-card",children:e.jsxs("div",{className:"admit-card-inner-frame",children:[u.watermark&&e.jsx("img",{src:"/images/madrasah_logo.png",onError:de=>{de.target.src="./images/madrasah_logo.png"},className:"card-watermark",alt:"Watermark"}),e.jsxs("div",{className:"card-content",children:[e.jsxs("div",{className:"card-header",children:[e.jsx("img",{src:"/images/madrasah_logo.png",onError:de=>{de.target.src="./images/madrasah_logo.png"},className:"card-logo",alt:"Logo"}),e.jsxs("div",{className:"card-titles",children:[e.jsx("div",{className:"inst-name",children:W==="bn"?Me(X.madrasahName,"আন্-নূর ইসলামিক একাডেমি"):"AN-NUR ISLAMIC ACADEMY"}),e.jsx("div",{className:"inst-sub",children:W==="bn"?Me(X.address,"শাহীবাগ জামে মসজিদ সংলগ্ন, চাঁপাইনবাবগঞ্জ সদর"):"Adjacent to Shahibag Jame Mosque, Sadar, Chapainawabganj"})]})]}),e.jsxs("div",{className:"badge-date-row",children:[e.jsx("div",{className:"admit-pill",children:W==="bn"?"প্রবেশপত্র (Admit Card)":"Admit Card"}),u.issueDate&&e.jsxs("div",{className:"issue-date-label",children:[e.jsx("span",{children:W==="bn"?"ইস্যুর তারিখ:":"Issue Date:"})," ",e.jsx("span",{children:bn(y,W)})]})]}),e.jsxs("div",{className:"student-details-wrapper",children:[e.jsxs("div",{className:"info-columns-container",children:[e.jsxs("div",{className:"info-col-left",children:[e.jsxs("div",{className:"detail-row",children:[e.jsx("span",{className:"detail-label",children:W==="bn"?"নাম":"Name"}),e.jsx("span",{className:"detail-colon",children:":"}),e.jsx("span",{className:"detail-val uppercase",children:ae})]}),u.studentId&&e.jsxs("div",{className:"detail-row",children:[e.jsx("span",{className:"detail-label",children:W==="bn"?"আইডি":"ID"}),e.jsx("span",{className:"detail-colon",children:":"}),e.jsx("span",{className:"detail-val",children:Ge})]}),e.jsxs("div",{className:"detail-row",children:[e.jsx("span",{className:"detail-label",children:W==="bn"?"রোল নং":"Roll"}),e.jsx("span",{className:"detail-colon",children:":"}),e.jsx("span",{className:"detail-val",children:ze})]}),u.version&&e.jsxs("div",{className:"detail-row",children:[e.jsx("span",{className:"detail-label",children:W==="bn"?"ভার্সন":"Version"}),e.jsx("span",{className:"detail-colon",children:":"}),e.jsx("span",{className:"detail-val",children:"Bangla"})]}),e.jsxs("div",{className:"detail-row",children:[e.jsx("span",{className:"detail-label",children:W==="bn"?"শ্রেণি":"Class"}),e.jsx("span",{className:"detail-colon",children:":"}),e.jsx("span",{className:"detail-val",children:U})]})]}),e.jsxs("div",{className:"info-col-right",children:[u.group&&e.jsxs("div",{className:"detail-row",children:[e.jsx("span",{className:"detail-label",children:W==="bn"?"গ্রুপ/বিভাগ":"Group"}),e.jsx("span",{className:"detail-colon",children:":"}),e.jsx("span",{className:"detail-val",children:it})]}),u.room&&e.jsxs("div",{className:"detail-row",children:[e.jsx("span",{className:"detail-label",children:W==="bn"?"কক্ষ":"Room"}),e.jsx("span",{className:"detail-colon",children:":"}),e.jsx("span",{className:"detail-val room-badge",children:h})]}),u.shift&&e.jsxs("div",{className:"detail-row",children:[e.jsx("span",{className:"detail-label",children:W==="bn"?"শিফট":"Shift"}),e.jsx("span",{className:"detail-colon",children:":"}),e.jsx("span",{className:"detail-val",children:"Morning"})]}),u.session&&e.jsxs("div",{className:"detail-row",children:[e.jsx("span",{className:"detail-label",children:W==="bn"?"সেশন":"Session"}),e.jsx("span",{className:"detail-colon",children:":"}),e.jsx("span",{className:"detail-val",children:new Date().getFullYear()})]}),u.section&&e.jsxs("div",{className:"detail-row",children:[e.jsx("span",{className:"detail-label",children:W==="bn"?"শাখা":"Section"}),e.jsx("span",{className:"detail-colon",children:":"}),e.jsx("span",{className:"detail-val",children:ve})]})]})]}),u.photo&&e.jsx("div",{className:"student-photo-box",children:e.jsx("img",{src:C,alt:"Photo"})})]}),u.exam&&e.jsxs("div",{className:"permission-statement",children:[e.jsx("span",{children:W==="bn"?"কে নিম্নোক্ত পরীক্ষায় অংশগ্রহণের অনুমতি প্রদান করা হলো:":"has been permitted to sit for the"}),e.jsx("span",{className:"exam-name",children:N})]}),e.jsxs("div",{className:"signatures-row",children:[u.teacherSig?e.jsxs("div",{className:"signature-block",children:[me?e.jsx("img",{src:me,alt:"Class Teacher Signature",className:"signature-img"}):e.jsx("div",{className:"signature-spacer"}),e.jsx("div",{className:"sig-line"}),e.jsx("div",{className:"sig-title",children:W==="bn"?"শ্রেণি শিক্ষক":"Class Teacher"})]}):e.jsx("div",{}),u.principalSig?e.jsxs("div",{className:"signature-block",children:[M?e.jsx("img",{src:M,alt:"Head Teacher Signature",className:"signature-img"}):e.jsx("div",{className:"signature-spacer"}),e.jsx("div",{className:"sig-line"}),e.jsx("div",{className:"sig-title",children:W==="bn"?"মুহতামিম / প্রতিষ্ঠান প্রধান":"Head Teacher"})]}):e.jsx("div",{})]})]})]})},`print-${ge}`)})}),pe&&e.jsx("div",{className:"a4-page-sheet a4-sheet-layout-4 a4-landscape a4-backside-sheet",children:[0,1,2,3].map(B=>e.jsx(Hs,{config:g},`print-back-${v}-${B}`))})]},`print-group-${v}`))}),e.jsx("style",{ref:os,children:`
        /* --- Print-Only Container: hidden on screen, visible on print --- */
        .admit-print-only-container {
          display: none;
        }

        /* --- Container Workspace --- */
        .admit-generator-wrapper {
          --admit-font-scale: ${E/100};
          display: flex;
          flex-direction: column;
          gap: 18px;
          color: #0f172a;
          font-family: 'Noto Sans Bengali', inherit;
        }
        .admit-card,
        .admit-card * {
          font-family: 'Noto Sans Bengali', sans-serif !important;
        }

        /* --- 1. Header Card --- */
        .admit-hdr-card {
          background: linear-gradient(135deg, #064e3b 0%, #065f46 50%, #047857 100%);
          border-radius: 12px;
          border: 1px solid #047857;
          box-shadow: 0 4px 18px rgba(4, 120, 87, 0.2);
          color: #ffffff;
          padding: 20px 24px;
        }

        .admit-hdr-main {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
        }

        .admit-hdr-title-group {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .admit-hdr-icon-box {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: inset 0 0 12px rgba(255, 255, 255, 0.2);
          flex-shrink: 0;
        }

        .admit-hdr-heading-row {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }

        .admit-hdr-title {
          font-size: 19px;
          font-weight: 800;
          color: #ffffff;
          margin: 0;
          letter-spacing: -0.3px;
        }

        .admit-hdr-badge {
          font-size: 11px;
          font-weight: 700;
          background: rgba(255, 255, 255, 0.2);
          color: #ffffff;
          padding: 2px 8px;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .admit-hdr-subtitle {
          font-size: 12px;
          color: #d1fae5;
          margin: 4px 0 0 0;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .dot-sep {
          opacity: 0.6;
        }

        .admit-hdr-actions {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .admit-lang-group {
          display: inline-flex;
          background: rgba(0, 0, 0, 0.25);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 8px;
          padding: 3px;
        }

        .admit-lang-btn {
          background: transparent;
          border: none;
          color: #a7f3d0;
          font-size: 12px;
          font-weight: 600;
          padding: 5px 12px;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .admit-lang-btn.active {
          background: #ffffff;
          color: #064e3b;
          font-weight: 700;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
        }

        .admit-btn-ghost {
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.25);
          color: #ffffff;
          font-size: 12px;
          font-weight: 600;
          padding: 7px 14px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .admit-btn-ghost:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.22);
        }
        .admit-btn-ghost:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .admit-btn-print {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #ffffff;
          color: #065f46;
          border: 1px solid #ffffff;
          font-size: 13px;
          font-weight: 800;
          padding: 8px 18px;
          border-radius: 8px;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          transition: all 0.2s;
        }
        .admit-btn-print:hover:not(:disabled) {
          background: #ecfdf5;
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
        }
        .admit-btn-print:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none;
        }

        /* Metrics Chips */
        .admit-hdr-chips-row {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 16px;
          padding-top: 14px;
          border-top: 1px solid rgba(255, 255, 255, 0.15);
        }

        .admit-chip {
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.15);
          padding: 4px 12px;
          border-radius: 6px;
          font-size: 12px;
          color: #d1fae5;
        }
        .admit-chip b {
          color: #ffffff;
          margin-left: 2px;
        }
        .admit-chip.highlight-emerald {
          background: rgba(16, 185, 129, 0.25);
          border-color: rgba(16, 185, 129, 0.4);
        }
        .admit-chip.highlight-indigo {
          background: rgba(99, 102, 241, 0.25);
          border-color: rgba(99, 102, 241, 0.4);
        }
        .admit-chip.highlight-amber {
          background: rgba(245, 158, 11, 0.25);
          border-color: rgba(245, 158, 11, 0.4);
        }

        /* --- 2. Filter & Controls Card --- */
        .admit-ctrl-card {
          background: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 12px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);
          padding: 18px 20px;
        }

        .admit-filters-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          padding-bottom: 16px;
          border-bottom: 1px solid #e2e8f0;
        }

        @media (max-width: 900px) {
          .admit-filters-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 550px) {
          .admit-filters-grid {
            grid-template-columns: 1fr;
          }
        }

        .admit-form-col {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .admit-label {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 700;
          color: #334155;
        }

        .admit-select {
          width: 100%;
          padding: 8px 12px;
          font-size: 12.5px;
          font-weight: 600;
          color: #0f172a;
          background: #f8fafc;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .admit-select:focus {
          border-color: #059669;
          box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.15);
          background: #ffffff;
        }

        /* Secondary Controls Row */
        .admit-secondary-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 14px;
          padding-top: 14px;
        }

        .admit-sec-group {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }

        .admit-sec-label {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 12px;
          font-weight: 700;
          color: #334155;
        }

        .admit-pill-buttons {
          display: inline-flex;
          background: #f1f5f9;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          padding: 2.5px;
        }

        .admit-pill-btn {
          background: transparent;
          border: none;
          color: #475569;
          font-size: 11.5px;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .admit-pill-btn.active {
          background: #059669;
          color: #ffffff;
          font-weight: 700;
          box-shadow: 0 1px 4px rgba(5, 150, 105, 0.25);
        }

        .admit-custom-cards-box {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .admit-custom-input {
          width: 55px;
          padding: 4px 6px;
          font-size: 12px;
          font-weight: 700;
          text-align: center;
          background: #f8fafc;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          outline: none;
        }

        .admit-custom-unit {
          font-size: 11px;
          color: #64748b;
        }

        .admit-room-input {
          width: 75px;
          padding: 5px 8px;
          font-size: 12px;
          font-weight: 700;
          text-align: center;
          background: #f8fafc;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          outline: none;
        }

        .admit-btn-room-apply {
          background: #f0fdf4;
          color: #166534;
          border: 1px solid #bbf7d0;
          font-size: 11.5px;
          font-weight: 700;
          padding: 5px 12px;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .admit-btn-room-apply:hover {
          background: #dcfce7;
        }

        .admit-date-input {
          padding: 5px 8px;
          font-size: 12px;
          font-weight: 600;
          background: #f8fafc;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          outline: none;
        }

        /* --- 3. Workspace Tabs Navigation --- */
        .admit-tabs-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 2px solid #e2e8f0;
          padding-bottom: 8px;
          flex-wrap: wrap;
          gap: 12px;
        }

        .admit-tabs-left {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }

        .admit-tab-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          background: #f8fafc;
          border: 1px solid #cbd5e1;
          color: #475569;
          font-size: 12.5px;
          font-weight: 600;
          padding: 7px 14px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .admit-tab-btn.active {
          background: #059669;
          color: #ffffff;
          border-color: #059669;
          box-shadow: 0 2px 8px rgba(5, 150, 105, 0.25);
        }

        .admit-tab-badge {
          font-size: 10px;
          font-weight: 700;
          padding: 1px 6px;
          border-radius: 12px;
          background: rgba(0, 0, 0, 0.08);
        }
        .admit-tab-btn.active .admit-tab-badge {
          background: rgba(255, 255, 255, 0.25);
          color: #ffffff;
        }

        /* Zoom controls */
        .admit-zoom-controls {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 12px;
        }

        .admit-zoom-label {
          color: #64748b;
          font-weight: 600;
        }

        .admit-zoom-btn {
          background: #f1f5f9;
          border: 1px solid #cbd5e1;
          color: #334155;
          width: 28px;
          height: 28px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }
        .admit-zoom-btn:hover {
          background: #e2e8f0;
        }

        .admit-zoom-value {
          width: 45px;
          text-align: center;
          font-weight: 700;
          color: #0f172a;
        }

        .admit-zoom-reset {
          background: #f1f5f9;
          border: 1px solid #cbd5e1;
          color: #475569;
          font-size: 11px;
          font-weight: 600;
          padding: 4px 8px;
          border-radius: 6px;
          cursor: pointer;
        }

        /* --- State Boxes (Empty / Loading) --- */
        .admit-state-box {
          background: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 12px;
          padding: 40px 20px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .admit-state-box.border-dashed {
          border: 2px dashed #cbd5e1;
          background: #f8fafc;
        }

        /* --- Tab 1: Live A4 Preview --- */
        .admit-preview-area {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .admit-preview-viewport {
          background: #1e293b;
          border-radius: 12px;
          padding: 24px;
          box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.4);
          overflow: auto;
          max-height: 850px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .admit-preview-scaler {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 28px;
          transition: transform 0.2s ease;
        }

        .admit-page-wrapper {
          position: relative;
        }

        .admit-page-tag {
          position: absolute;
          top: -24px;
          left: 4px;
          font-size: 11px;
          font-weight: 700;
          color: #94a3b8;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .admit-page-tag-pill {
          background: #0f172a;
          color: #38bdf8;
          border: 1px solid #334155;
          padding: 1px 8px;
          border-radius: 4px;
        }

        /* --- Exact A4 Sheet Containers --- */
        .a4-page-sheet {
          background: #ffffff;
          width: 210mm;
          min-height: 297mm;
          box-sizing: border-box;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
          display: grid;
          position: relative;
        }

        .a4-sheet-layout-1 {
          grid-template-columns: 1fr;
          grid-template-rows: 1fr;
          align-content: center;
          justify-items: center;
          padding: 10mm;
        }
        .a4-sheet-layout-1 .admit-card {
          width: 184mm;
          min-height: 126mm;
          padding: 6mm;
        }

        .a4-sheet-layout-2 {
          grid-template-columns: 1fr;
          grid-template-rows: repeat(2, 1fr);
          row-gap: 6mm;
          padding: 6mm 8mm;
        }
        .a4-sheet-layout-2 .admit-card {
          width: 186mm;
          min-height: 126mm;
          padding: 4.5mm;
        }

        .a4-sheet-layout-4 {
          grid-template-columns: repeat(2, 1fr);
          grid-template-rows: repeat(2, 1fr);
          gap: 4mm 5mm;
          padding: 5mm 6mm;
        }
        .a4-sheet-layout-4 .admit-card {
          width: 100%;
          min-height: 132mm;
          padding: 3.5mm;
        }

        .a4-sheet-layout-6 {
          grid-template-columns: repeat(2, 1fr);
          grid-template-rows: repeat(3, 1fr);
          gap: 3mm 4mm;
          padding: 4mm 5mm;
        }
        .a4-sheet-layout-6 .admit-card {
          width: 100%;
          min-height: 89mm;
          padding: 2.5mm;
        }

        /* --- Professional Admit Card Styling --- */
        .admit-card {
          background: #ffffff;
          box-sizing: border-box;
          color: #000000;
          border: 2px solid #000000;
          display: flex;
          flex-direction: column;
          position: relative;
          page-break-inside: avoid;
          break-inside: avoid;
        }

        .admit-card-inner-frame {
          border: 1px solid #000000;
          width: 100%;
          height: 100%;
          box-sizing: border-box;
          padding: 3mm 4.5mm 3.5mm 4.5mm;
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .card-watermark {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 50mm;
          height: 50mm;
          object-fit: contain;
          opacity: 0.06;
          pointer-events: none;
          z-index: 1;
        }

        .card-content {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          height: 100%;
          justify-content: space-between;
        }

        /* 1. Header */
        .card-header {
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          width: 100%;
          margin-bottom: 1.5mm;
        }

        .card-logo {
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 14mm;
          height: 14mm;
          object-fit: contain;
        }

        .card-titles {
          text-align: center;
          padding: 0 16mm;
        }

        .inst-name {
          font-family: 'Times New Roman', Georgia, serif;
          font-size: 15pt;
          font-weight: 800;
          letter-spacing: -0.3px;
          line-height: 1.15;
          color: #000000;
        }

        .inst-sub {
          font-family: 'Times New Roman', Georgia, serif;
          font-size: 8pt;
          color: #333333;
          margin-top: 1px;
          line-height: 1.2;
        }

        /* 2. Admit Pill & Date */
        .badge-date-row {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          gap: 4px;
          margin-bottom: 2mm;
        }

        .admit-pill {
          grid-column: 2;
          justify-self: center;
          background: #2563eb;
          color: #ffffff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 9.5pt;
          font-weight: 800;
          padding: 1.5px 14px;
          border-radius: 4px;
          display: inline-block;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          white-space: nowrap;
        }

        .issue-date-label {
          grid-column: 3;
          justify-self: end;
          text-align: right;
          white-space: nowrap;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 7.5pt;
          font-weight: 700;
          color: #000000;
        }

        /* 3. Details & Photo Grid */
        .student-details-wrapper {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 2.5mm;
          width: 100%;
          box-sizing: border-box;
          flex: 0 1 auto;
          margin: auto 0;
          min-height: 0;
        }

        .info-columns-container {
          display: flex;
          align-items: stretch;
          gap: 0;
          flex: 1 1 0%;
          min-width: 0;
        }

        .info-col-left {
          flex: 1 1 0%;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 0.7mm;
          padding-right: 2mm;
          border-right: 1px solid #cbd5e1;
        }

        .info-col-right {
          flex: 0 0 auto;
          max-width: 44%;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 0.7mm;
          padding-left: 2.5mm;
        }

        .detail-row {
          display: flex;
          align-items: flex-start;
          min-width: 0;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 8.5pt;
          line-height: 1.2;
        }

        .detail-label {
          font-weight: 700;
          color: #000000;
          width: 14.5mm;
          flex-shrink: 0;
          white-space: nowrap;
        }

        .detail-colon {
          width: 2.5mm;
          text-align: center;
          font-weight: 700;
          color: #000000;
          flex-shrink: 0;
        }

        .detail-val {
          font-weight: 700;
          color: #000000;
          flex: 1;
          min-width: 0;
          white-space: normal;
          word-break: normal;
          overflow-wrap: break-word;
        }

        .detail-val.uppercase {
          text-transform: uppercase;
        }

        .room-badge {
          background: transparent;
          color: #000000 !important;
          padding: 0;
          font-weight: 700;
        }

        .student-photo-box {
          width: 24mm;
          height: 29mm;
          border: 1px solid #000000;
          padding: 1px;
          box-sizing: border-box;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #ffffff;
        }
        .student-photo-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* 4. Permission Statement */
        .permission-statement {
          font-family: 'Times New Roman', Georgia, serif;
          font-style: italic;
          font-size: 9.5pt;
          text-align: center;
          margin: 1mm 0;
          line-height: 1.2;
          color: #000000;
          flex-shrink: 0;
        }

        .permission-statement .exam-name {
          font-weight: 800;
          font-style: normal;
          margin-left: 4px;
        }

        /* 5. Signatures (NEVER CUT OFF) */
        .signatures-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          padding-top: 1mm;
          padding-bottom: 1mm;
          margin-top: 1mm;
          flex-shrink: 0;
        }

        .signature-block {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 44mm;
          text-align: center;
        }

        .signature-svg {
          width: 32mm;
          height: 7.5mm;
          margin-bottom: -1mm;
        }

        .sig-line {
          width: 100%;
          height: 1px;
          background: #000000;
          margin-bottom: 1.5px;
        }

        .sig-name {
          font-family: Arial, Helvetica, sans-serif;
          font-size: 6.5pt;
          font-weight: 800;
          line-height: 1.1;
          color: #000000;
          margin-bottom: 1px;
        }

        .sig-title {
          font-family: Arial, Helvetica, sans-serif;
          font-size: 7pt;
          font-weight: 700;
          color: #000000;
          line-height: 1.1;
        }

        /* Scaled Adjustments for 4-Card and 6-Card Layouts */
        .a4-sheet-layout-4 .inst-name { font-size: 11pt; }
        .a4-sheet-layout-4 .inst-sub { font-size: 6.5pt; }
        .a4-sheet-layout-4 .admit-pill { font-size: 8pt; padding: 1px 10px; }
        .a4-sheet-layout-4 .issue-date-label { font-size: 6.5pt; }
        .a4-sheet-layout-4 .detail-row { font-size: 7.5pt; }
        .a4-sheet-layout-4 .detail-label { width: 13mm; }
        .a4-sheet-layout-4 .student-photo-box { width: 20mm; height: 24mm; }
        .a4-sheet-layout-4 .permission-statement { font-size: 8pt; margin: 1mm 0; }
        .a4-sheet-layout-4 .signature-svg { width: 28mm; height: 8mm; }
        .a4-sheet-layout-4 .signature-block { width: 36mm; }

        .a4-sheet-layout-6 .inst-name { font-size: 9.5pt; }
        .a4-sheet-layout-6 .inst-sub { font-size: 5.5pt; }
        .a4-sheet-layout-6 .admit-pill { font-size: 7pt; padding: 1px 8px; }
        .a4-sheet-layout-6 .issue-date-label { font-size: 6pt; }
        .a4-sheet-layout-6 .detail-row { font-size: 6.5pt; line-height: 1.15; }
        .a4-sheet-layout-6 .detail-label { width: 11mm; }
        .a4-sheet-layout-6 .student-photo-box { width: 16mm; height: 19mm; }
        .a4-sheet-layout-6 .permission-statement { font-size: 6.5pt; margin: 0.5mm 0; }
        .a4-sheet-layout-6 .signature-svg { width: 22mm; height: 6mm; }
        .a4-sheet-layout-6 .signature-block { width: 28mm; }
        .a4-sheet-layout-6 .sig-name { font-size: 5.5pt; }
        .a4-sheet-layout-6 .sig-title { font-size: 5.5pt; }

        /* --- Tab 2: Students Selection Table --- */
        .admit-table-card {
          background: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 12px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);
          padding: 18px 20px;
        }

        .admit-table-hdr-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 16px;
        }

        .admit-table-actions-left {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .admit-btn-select-all {
          display: flex;
          align-items: center;
          gap: 6px;
          background: #f0fdf4;
          border: 1px solid #bbf7d0;
          color: #166534;
          font-size: 12px;
          font-weight: 700;
          padding: 6px 12px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .admit-btn-select-all:hover {
          background: #dcfce7;
        }

        .admit-table-selected-badge {
          font-size: 12px;
          color: #475569;
        }

        .admit-search-box {
          display: flex;
          align-items: center;
          background: #f8fafc;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          padding: 5px 10px;
          width: 260px;
        }

        .admit-search-icon {
          color: #94a3b8;
          margin-right: 6px;
        }

        .admit-search-input {
          border: none;
          background: transparent;
          font-size: 12px;
          color: #0f172a;
          outline: none;
          width: 100%;
        }

        .admit-search-clear {
          background: transparent;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          font-size: 12px;
        }

        .admit-table-scroll {
          overflow-x: auto;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
        }

        .admit-data-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 12.5px;
          text-align: left;
        }

        .admit-data-table thead tr {
          background: #f1f5f9;
          border-bottom: 1px solid #cbd5e1;
          color: #334155;
          font-weight: 700;
        }

        .admit-data-table th,
        .admit-data-table td {
          padding: 9px 12px;
        }

        .admit-data-table tbody tr {
          border-bottom: 1px solid #f1f5f9;
          transition: background 0.15s;
        }

        .admit-data-table tbody tr:hover {
          background: #f8fafc;
        }

        .admit-data-table tbody tr.row-selected {
          background: #f0fdf4;
        }

        .admit-roll-pill {
          background: #f1f5f9;
          color: #0f172a;
          padding: 2px 8px;
          border-radius: 4px;
          font-weight: 700;
          display: inline-block;
        }

        .admit-table-avatar {
          width: 28px;
          height: 32px;
          border-radius: 4px;
          border: 1px solid #cbd5e1;
          overflow: hidden;
          background: #f8fafc;
          margin: 0 auto;
        }
        .admit-table-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .admit-table-room-input {
          width: 80px;
          padding: 4px 6px;
          font-size: 12px;
          font-weight: 700;
          text-align: center;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          outline: none;
        }
        .admit-table-room-input:focus {
          border-color: #059669;
        }

        /* --- Tab 3: Settings Toggles --- */
        .admit-settings-card {
          background: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 12px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);
          padding: 20px;
        }

        .admit-settings-hdr {
          margin-bottom: 16px;
        }

        .admit-settings-title {
          font-size: 14px;
          font-weight: 800;
          color: #0f172a;
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 0;
        }

        .admit-settings-sub {
          font-size: 11.5px;
          color: #64748b;
          margin: 4px 0 0 0;
        }

        .admit-toggles-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }

        @media (max-width: 950px) {
          .admit-toggles-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 500px) {
          .admit-toggles-grid {
            grid-template-columns: 1fr;
          }
        }

        .admit-toggle-card {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          background: #f8fafc;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          padding: 10px 12px;
          cursor: pointer;
          text-align: left;
          transition: all 0.2s;
        }

        .admit-toggle-card.active {
          background: #f0fdf4;
          border-color: #86efac;
          box-shadow: 0 1px 4px rgba(5, 150, 105, 0.1);
        }

        .admit-toggle-checkbox {
          width: 16px;
          height: 16px;
          border-radius: 4px;
          border: 1.5px solid #94a3b8;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 2px;
          flex-shrink: 0;
          transition: all 0.15s;
        }

        .admit-toggle-checkbox.active {
          background: #059669;
          border-color: #059669;
          color: #ffffff;
        }

        .admit-toggle-label {
          font-size: 12px;
          font-weight: 700;
          color: #0f172a;
          line-height: 1.25;
        }

        .admit-toggle-desc {
          font-size: 10.5px;
          color: #64748b;
          margin-top: 2px;
          line-height: 1.2;
        }

        /* ==============================================================
           LANDSCAPE A4 SHEET & BACKSIDE INSTRUCTIONS CARD STYLES
           ============================================================== */
        .a4-page-sheet.a4-landscape {
          width: 297mm;
          height: 210mm;
          min-height: 210mm;
          max-height: 210mm;
          position: relative;
          box-sizing: border-box;
        }
        .a4-page-sheet.a4-landscape.a4-sheet-layout-4 {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          grid-template-rows: repeat(2, minmax(0, 1fr));
          gap: 5mm 6mm;
          padding: 4mm 5mm;
          position: relative;
        }
        /* Center Dashed Cut Lines on both Front & Back Landscape Sheets */
        .a4-page-sheet.a4-landscape.a4-sheet-layout-4::before {
          content: '';
          position: absolute;
          left: 50%;
          top: 2mm;
          bottom: 2mm;
          width: 0;
          border-left: 1px dashed #94a3b8;
          transform: translateX(-0.5px);
          pointer-events: none;
          z-index: 10;
        }
        .a4-page-sheet.a4-landscape.a4-sheet-layout-4::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 2mm;
          right: 2mm;
          height: 0;
          border-top: 1px dashed #94a3b8;
          transform: translateY(-0.5px);
          pointer-events: none;
          z-index: 10;
        }
        .a4-page-sheet.a4-landscape.a4-sheet-layout-4 .admit-card {
          width: 100%;
          height: 100%;
          min-height: 0 !important;
          max-height: 100%;
          padding: 2mm;
          box-sizing: border-box;
          overflow: hidden;
        }
        .a4-page-sheet.a4-landscape.a4-sheet-layout-4 .admit-card-inner-frame {
          height: 100%;
          box-sizing: border-box;
          padding: 2mm 3.5mm;
          display: flex;
          flex-direction: column;
        }
        .a4-page-sheet.a4-landscape.a4-sheet-layout-4 .card-content {
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .a4-page-sheet.a4-landscape.a4-sheet-layout-4 .card-logo {
          width: 11mm;
          height: 11mm;
        }
        .a4-page-sheet.a4-landscape.a4-sheet-layout-4 .inst-name {
          font-size: calc(15.5pt * var(--admit-font-scale, 1));
        }
        .a4-page-sheet.a4-landscape.a4-sheet-layout-4 .inst-sub {
          font-size: calc(9pt * var(--admit-font-scale, 1));
        }
        .a4-page-sheet.a4-landscape.a4-sheet-layout-4 .admit-pill {
          font-size: calc(11pt * var(--admit-font-scale, 1));
          padding: 2px 14px;
        }
        .a4-page-sheet.a4-landscape.a4-sheet-layout-4 .issue-date-label {
          font-size: calc(9.5pt * var(--admit-font-scale, 1));
        }
        .a4-page-sheet.a4-landscape.a4-sheet-layout-4 .badge-date-row {
          margin: 1mm 0 2.5mm 0;
        }
        .a4-page-sheet.a4-landscape.a4-sheet-layout-4 .detail-row {
          font-size: calc(10.5pt * var(--admit-font-scale, 1));
          line-height: 1.18;
        }
        .a4-page-sheet.a4-landscape.a4-sheet-layout-4 .detail-label {
          width: 17mm;
        }
        .a4-page-sheet.a4-landscape.a4-sheet-layout-4 .student-photo-box {
          width: 19mm;
          height: 23mm;
        }
        .a4-page-sheet.a4-landscape.a4-sheet-layout-4 .permission-statement {
          font-size: calc(10pt * var(--admit-font-scale, 1));
          margin: 0.5mm 0;
        }
        .a4-page-sheet.a4-landscape.a4-sheet-layout-4 .signature-block {
          width: auto;
          min-width: 44mm;
          white-space: nowrap;
        }
        .a4-page-sheet.a4-landscape.a4-sheet-layout-4 .sig-title,
        .a4-page-sheet.a4-landscape.a4-sheet-layout-4 .sig-name {
          font-size: calc(9.2pt * var(--admit-font-scale, 1));
          white-space: nowrap;
        }
        .a4-page-sheet.a4-landscape.a4-sheet-layout-4 .signature-svg,
        .a4-page-sheet.a4-landscape.a4-sheet-layout-4 .signature-img,
        .a4-page-sheet.a4-landscape.a4-sheet-layout-4 .signature-spacer {
          width: 26mm;
          height: 7mm;
          object-fit: contain;
          display: block;
          margin: 0 auto 1px;
        }
        .signature-img {
          max-width: 30mm;
          height: 9mm;
          object-fit: contain;
          display: block;
          margin: 0 auto 1px;
        }
        .signature-spacer {
          height: 9mm;
        }

        /* Backside Card ("পরীক্ষার্থীদের জন্য বিশেষ জ্ঞাতব্য") */
        .backside-card {
          width: 100%;
          height: 100%;
          min-height: 0 !important;
          max-height: 100%;
          background: #ffffff;
          box-sizing: border-box;
          display: flex;
          overflow: hidden;
          font-family: 'Noto Sans Bengali', 'Hind Siliguri', sans-serif;
        }
        .backside-outer-border {
          width: 100%;
          height: 100%;
          border: 2.5px solid #0d3b66;
          border-radius: 6px;
          padding: 3px;
          box-sizing: border-box;
          background: linear-gradient(135deg, #f8fafc 0%, #ffffff 50%, #fefce8 100%);
        }
        .backside-inner-border {
          position: relative;
          width: 100%;
          height: 100%;
          border: 1.5px solid #c89b3c;
          border-radius: 4px;
          padding: 7px 14px 6px 14px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
        }
        .backside-header-wrap {
          display: flex;
          justify-content: center;
          margin-top: 2px;
          position: relative;
          z-index: 4;
        }
        .backside-header-pill {
          background: linear-gradient(90deg, #0a2e52 0%, #0d3b66 50%, #0a2e52 100%);
          color: #ffffff;
          border: 1.8px solid #d4a437;
          border-radius: 999px;
          padding: 3px 18px;
          font-size: calc(14pt * var(--admit-font-scale, 1));
          font-weight: 800;
          letter-spacing: 0.2px;
          box-shadow: 0 2px 5px rgba(13, 59, 102, 0.25);
        }
        .backside-rules-list {
          list-style: none;
          margin: 4px 0 2px 0;
          padding: 0 4px;
          display: flex;
          flex-direction: column;
          gap: 3px;
          position: relative;
          z-index: 4;
        }
        .backside-rule-item {
          display: flex;
          align-items: flex-start;
          gap: 7px;
          font-size: calc(11pt * var(--admit-font-scale, 1));
          line-height: 1.26;
          color: #111827;
          font-weight: 600;
        }
        .backside-note-section {
          position: relative;
          z-index: 4;
          margin-top: 2px;
        }
        .backside-divider-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .backside-note-pill {
          background: #0d3b66;
          color: #fef08a;
          border: 1.2px solid #d4a437;
          border-radius: 999px;
          padding: 1px 11px;
          font-size: calc(11pt * var(--admit-font-scale, 1));
          font-weight: 800;
          white-space: nowrap;
        }
        .backside-gold-line {
          flex: 1;
          height: 1.8px;
          background: linear-gradient(90deg, #d4a437, #f3c65f, #d4a437);
          position: relative;
        }
        .backside-gold-diamond {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 7px;
          height: 7px;
          background: #d4a437;
          transform: translate(-50%, -50%) rotate(45deg);
        }
        .backside-note-text {
          margin: 2px 0 0 20px;
          font-size: calc(10.8pt * var(--admit-font-scale, 1));
          line-height: 1.24;
          font-weight: 700;
          color: #1e293b;
        }
        .backside-footer-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-top: 2px;
          position: relative;
          z-index: 4;
        }
        .backside-left-badge {
          display: inline-block;
          background: #0f172a;
          color: #ffffff;
          border-radius: 999px;
          padding: 1.5px 10px;
          font-size: calc(9.5pt * var(--admit-font-scale, 1));
          font-weight: 700;
        }
        .backside-authority-box {
          border: 1.5px solid #0d3b66;
          background: linear-gradient(180deg, #e0f2fe 0%, #bae6fd 100%);
          border-radius: 3px;
          padding: 2px 12px;
          text-align: center;
          min-width: 96px;
        }
        .backside-auth-line1 {
          font-size: calc(9.5pt * var(--admit-font-scale, 1));
          font-weight: 700;
          color: #0d3b66;
          line-height: 1.15;
        }
        .backside-auth-line2 {
          font-size: calc(10.5pt * var(--admit-font-scale, 1));
          font-weight: 800;
          color: #0a2e52;
          line-height: 1.2;
        }

        /* ==============================================================
           EXACT @media print RULES (ZERO WEBSITE UI, ONLY CARDS ON A4)
           ============================================================== */
        @page {
          size: A4 ${p==="backside_only"||be==="landscape"?"landscape":"portrait"};
          margin: 0mm;
        }
        @page admit-landscape {
          size: A4 landscape;
          margin: 0mm;
        }
        @page admit-portrait {
          size: A4 portrait;
          margin: 0mm;
        }

        @media print {
          body {
            background: #ffffff !important;
            padding: 0 !important;
            margin: 0 !important;
          }

          /* Hide entire website UI, navbar, topbar, sidebars, controls */
          .no-print,
          .navbar,
          .sidebar,
          .page-header,
          .app-header,
          .main-sidebar,
          header,
          nav,
          footer {
            display: none !important;
          }

          .admit-generator-wrapper {
            display: block !important;
            padding: 0 !important;
            margin: 0 !important;
          }

          /* Show the print-only container on print */
          .admit-print-only-container {
            display: block !important;
            padding: 0 !important;
            margin: 0 !important;
          }

          .a4-page-sheet {
            page: admit-portrait;
            width: 100% !important;
            height: 290mm !important;
            padding: 1.5mm !important;
            min-height: unset !important;
            box-shadow: none !important;
            border: none !important;
            margin: 0 !important;
            page-break-after: always !important;
            break-after: page !important;
          }

          .a4-page-sheet.a4-landscape {
            page: admit-landscape;
            width: 100% !important;
            height: 203mm !important;
            padding: 1.5mm !important;
            min-height: unset !important;
            max-height: 201mm !important;
          }

          .admit-card,
          .backside-card,
          .backside-outer-border,
          .backside-header-pill,
          .backside-note-pill,
          .backside-authority-box,
          .backside-left-badge,
          .admit-pill,
          .room-badge {
            box-shadow: none !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `})]})}const Wl=["রবিবার","সোমবার","মঙ্গলবার","বুধবার","বৃহস্পতিবার","শুক্রবার","শনিবার"];function Vs(o){if(!o)return"";const A=new Date(`${o}T00:00:00`);return Number.isNaN(A.getTime())?"":Wl[A.getDay()]}function ma(o){if(!o)return"";const A=String(o).split("-");if(A.length!==3)return o;const[w,X,le]=A;return oe(`${le}/${X}/${w.slice(-2)}`)}function Mn(o,A="আন্-নূর ইসলামিক একাডেমি",w={}){var O;const X=((O=o==null?void 0:o.schedule)==null?void 0:O.kind)==="matrix"?o.schedule:o;if(!X||!Array.isArray(X.dates)||!Array.isArray(X.rows))return;const{docTitle:le,bodyHtml:J}=hl(o,A);$n({docTitle:le,bodyHtml:J,orientation:w.orientation||"portrait",copies:w.copies||1,includeHeader:w.includeHeader!==!1,fontScale:w.fontScale||1})}function Ml({routine:o,fontScale:A=1}){var le;const w=((le=o==null?void 0:o.schedule)==null?void 0:le.kind)==="matrix"?o.schedule:null;if(!w)return null;const X=J=>gl(J,A);return e.jsxs("div",{children:[w.startTime&&e.jsx("div",{style:{fontSize:X("0.88"),fontWeight:700,marginBottom:"8px",color:"var(--text-primary)"},children:w.startTime}),e.jsx("div",{className:"table-responsive",style:{border:"1px solid #94a3b8",borderRadius:"8px",overflow:"hidden"},children:e.jsxs("table",{className:"table",style:{width:"100%",borderCollapse:"collapse",margin:0,fontSize:X("0.88")},children:[e.jsx("thead",{children:e.jsxs("tr",{style:{background:"#cbd5e1",color:"#0f172a"},children:[e.jsx("th",{style:{border:"1px solid #94a3b8",textAlign:"center",fontWeight:800,minWidth:"90px"},children:"তারিখ"}),(w.dates||[]).map(J=>e.jsxs("th",{style:{border:"1px solid #94a3b8",textAlign:"center",fontWeight:700,minWidth:"110px"},children:[e.jsx("div",{children:J.dateLabel||ma(J.date)}),(J.dayLabel||Vs(J.date))&&e.jsx("div",{style:{fontSize:X("0.78"),fontWeight:600},children:J.dayLabel||Vs(J.date)})]},J.id))]})}),e.jsx("tbody",{children:An(w.rows||[]).map((J,O)=>e.jsxs("tr",{style:{background:O%2===1?"#e2e8f0":"#ffffff"},children:[e.jsx("td",{style:{border:"1px solid #94a3b8",textAlign:"center",fontWeight:700,color:"#0f172a"},children:J.className}),(w.dates||[]).map(R=>{const $=(J.cells&&J.cells[R.id]?String(J.cells[R.id]).trim():"")||"-";return e.jsx("td",{style:{border:"1px solid #94a3b8",textAlign:"center",color:"#0f172a",whiteSpace:"pre-line"},children:$},R.id)})]},J.id||O))})]})}),(w.footerNote||w.signatureName||w.signatureOrg)&&e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-end",gap:"16px",flexWrap:"wrap",marginTop:"12px"},children:[w.footerNote?e.jsx("div",{style:{border:"1px solid #94a3b8",padding:"8px 12px",borderRadius:"6px",fontSize:X("0.83"),maxWidth:"640px",background:"#f8fafc",color:"#1e293b"},children:w.footerNote}):e.jsx("div",{}),e.jsxs("div",{style:{textAlign:"center",fontSize:X("0.84"),fontWeight:700,color:"#1e293b",marginLeft:"auto"},children:[w.signatureRole&&e.jsx("div",{children:w.signatureRole}),w.signatureName&&e.jsx("div",{children:w.signatureName}),w.signatureOrg&&e.jsx("div",{children:w.signatureOrg})]})]})]})}function Ll({initialRoutine:o=null,classes:A=[],subjects:w=[],exams:X=[],selectedExam:le=null,madrasahName:J="আন্-নূর ইসলামিক একাডেমি",onSaved:O,onClose:R}){var ot;const $=((ot=o==null?void 0:o.schedule)==null?void 0:ot.kind)==="matrix"?o.schedule:null,[Xe,F]=l.useState([]);l.useEffect(()=>{w.length>0||ne.get("/students/subjects").then(g=>{var T,u;(T=g.data)!=null&&T.success&&F(((u=g.data.data)==null?void 0:u.subjects)||[])}).catch(()=>{})},[w.length]);const Ke=l.useMemo(()=>{const T=(w.length>0?w:Xe).map(u=>typeof u=="string"?u:u==null?void 0:u.name).map(u=>String(u||"").trim()).filter(u=>u&&u!=="-");return[...new Set(T)]},[w,Xe]),q=l.useMemo(()=>xl(A),[A]),[Je,qe]=l.useState((o==null?void 0:o.title)||(le?`${le.name} / ২০২৬ ইং`:"মডেল টেস্ট পরীক্ষার রুটিন / ২০২৬ ইং")),[De,Z]=l.useState((o==null?void 0:o.exam)||(le==null?void 0:le._id)||""),[V,fe]=l.useState((o==null?void 0:o.stream)||"all"),[lt,rt]=l.useState((o==null?void 0:o.status)||"published"),[ht,gt]=l.useState(($==null?void 0:$.startTime)||"পরীক্ষা শুরু : সকাল ৯ টা।"),[et,je]=l.useState(()=>{var g;return(g=$==null?void 0:$.dates)!=null&&g.length?$.dates:[{id:"d_1",date:"",dateLabel:"০৭/১১/২৬",dayLabel:"শনিবার"},{id:"d_2",date:"",dateLabel:"০৮/১১/২৬",dayLabel:"রবিবার"},{id:"d_3",date:"",dateLabel:"০৯/১১/২৬",dayLabel:"সোমবার"},{id:"d_4",date:"",dateLabel:"১০/১১/২৬",dayLabel:"মঙ্গলবার"},{id:"d_5",date:"",dateLabel:"১১/১১/২৬",dayLabel:"বুধবার"},{id:"d_6",date:"",dateLabel:"১২/১১/২৬",dayLabel:"বৃহস্পতিবার"}]}),[Ee,Y]=l.useState(()=>{var g;return(g=$==null?void 0:$.rows)!=null&&g.length?An($.rows):q.length>0?q.map((T,u)=>({id:`r_${T._id||u}`,classId:T._id||"",className:T.name,cells:{}})):[{id:"r_1",classId:"",className:"প্লে",cells:{}},{id:"r_2",classId:"",className:"নার্সারি",cells:{}},{id:"r_3",classId:"",className:"প্রথম",cells:{}},{id:"r_4",classId:"",className:"দ্বিতীয়",cells:{}},{id:"r_5",classId:"",className:"তৃতীয়",cells:{}}]}),[Ae,ee]=l.useState(($==null?void 0:$.footerNote)??"বিঃদ্রঃ মডেল টেস্ট পরীক্ষার ফি, নভেম্বর / ২০২৬ ইং মাসের বেতনসহ যাবতীয় পাওনা পরিশোধ করে শ্রেণি শিক্ষকের নিকট থেকে মডেল টেস্ট পরীক্ষার প্রবেশ পত্র সংগ্রহ করুন।"),[ct,y]=l.useState(($==null?void 0:$.signatureRole)??"প্রধান শিক্ষক,"),[Ye,re]=l.useState(($==null?void 0:$.signatureName)??"হাফেজ মাও. মোঃ আরিফুর রহমান"),[pt,tt]=l.useState(($==null?void 0:$.signatureOrg)??J),[Wt,W]=l.useState(!1),[vt,Be]=l.useState(""),[Nt,Mt]=l.useState(!1),[st,be]=l.useState(null),[wt,pe]=l.useState(!1),dt=l.useMemo(()=>{const g=new Set(Ee.map(T=>String(T.className||"").trim().toLowerCase()));return q.filter(T=>!g.has(String(T.name||"").trim().toLowerCase()))},[q,Ee]),p=()=>{var ce;const g=`d_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,T=(ce=et[et.length-1])==null?void 0:ce.date;let u="";if(T){const se=new Date(`${T}T00:00:00`);Number.isNaN(se.getTime())||(se.setDate(se.getDate()+1),u=se.toISOString().slice(0,10))}je(se=>[...se,{id:g,date:u,dateLabel:u?ma(u):"নতুন তারিখ",dayLabel:u?Vs(u):"বার"}])},D=g=>{et.length<=1||je(T=>T.filter(u=>u.id!==g))},E=(g,T)=>{je(u=>u.map(ce=>ce.id===g?{...ce,date:T,dateLabel:T?ma(T):ce.dateLabel,dayLabel:T?Vs(T):ce.dayLabel}:ce))},K=(g,T,u)=>{je(ce=>ce.map(se=>se.id===g?{...se,[T]:u}:se))},me=g=>{Y(T=>T.filter(u=>u.id!==g))},ue=g=>{const T=`r_${Date.now()}_${Math.random().toString(36).slice(2,6)}`;Y(u=>[...u,{id:T,classId:g._id||"",className:g.name,cells:{}}]),W(!1),Be("")},M=(g,T,u)=>{Y(ce=>ce.map(se=>se.id===g?{...se,cells:{...se.cells||{},[T]:u}}:se))},Q=()=>{const g=X.find(T=>T._id===De);return{_id:(o==null?void 0:o._id)||void 0,title:Je.trim()||"সম্মিলিত পরীক্ষার রুটিন",exam:De||null,examName:(g==null?void 0:g.name)||(o==null?void 0:o.examName)||"",classLevel:null,className:"সম্মিলিত",stream:V,status:lt,instructions:Ae,schedule:{kind:"matrix",startTime:ht,dates:et,rows:Ee,footerNote:Ae,signatureRole:ct,signatureName:Ye,signatureOrg:pt}}},Ze=async()=>{var g,T,u;if(!Je.trim()){be({type:"error",message:"রুটিনের শিরোনাম আবশ্যক"});return}if(Ee.length===0){be({type:"error",message:"অন্তত একটি শ্রেণির রো যোগ করুন"});return}Mt(!0),be(null);try{const ce=await ne.post("/exams/routines",Q());(g=ce.data)!=null&&g.success&&(be({type:"success",message:"সম্মিলিত রুটিন সফলভাবে সংরক্ষণ করা হয়েছে!"}),O&&O(ce.data.data.routine))}catch(ce){be({type:"error",message:((u=(T=ce.response)==null?void 0:T.data)==null?void 0:u.message)||"রুটিন সংরক্ষণ করতে সমস্যা হয়েছে"})}finally{Mt(!1)}};return e.jsxs("div",{className:"card",style:{padding:"20px",borderRadius:"12px",border:"1px solid var(--border-color)"},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"12px",marginBottom:"16px",paddingBottom:"12px",borderBottom:"1px solid var(--border-color)"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx(Gt,{size:20,style:{color:"var(--primary)"}}),e.jsx("h3",{style:{margin:0,fontSize:"1.1rem",fontWeight:700},children:o?"সম্মিলিত ম্যাট্রিক্স রুটিন সম্পাদনা":"নতুন সম্মিলিত ম্যাট্রিক্স রুটিন"})]}),e.jsxs("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap"},children:[e.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>pe(!0),style:{display:"inline-flex",alignItems:"center",gap:"6px"},children:[e.jsx(jt,{size:15})," প্রিন্ট প্রিভিউ"]}),e.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:Ze,disabled:Nt,style:{display:"inline-flex",alignItems:"center",gap:"6px"},children:[e.jsx(fa,{size:15})," ",Nt?"সংরক্ষণ হচ্ছে...":"রুটিন সেভ করুন"]}),R&&e.jsxs("button",{type:"button",className:"btn btn-ghost btn-sm",onClick:R,children:[e.jsx(ca,{size:16})," বন্ধ করুন"]})]})]}),st&&e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",padding:"10px 14px",borderRadius:"8px",marginBottom:"14px",background:st.type==="success"?"#dcfce7":"#fee2e2",color:st.type==="success"?"#166534":"#991b1b",fontSize:"0.88rem",fontWeight:600},children:[st.type==="success"?e.jsx(ga,{size:16}):e.jsx(xs,{size:16}),e.jsx("span",{children:st.message})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(210px, 1fr))",gap:"12px",marginBottom:"16px"},children:[e.jsxs("div",{children:[e.jsx("label",{className:"form-label",style:{fontSize:"0.82rem",fontWeight:600},children:"রুটিনের শিরোনাম *"}),e.jsx("input",{type:"text",className:"form-input",value:Je,onChange:g=>qe(g.target.value),placeholder:"যেমন: মডেল টেস্ট পরীক্ষার রুটিন / ২০২৬ ইং"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"form-label",style:{fontSize:"0.82rem",fontWeight:600},children:"পরীক্ষা শুরুর সময়"}),e.jsx("input",{type:"text",className:"form-input",value:ht,onChange:g=>gt(g.target.value),placeholder:"পরীক্ষা শুরু : সকাল ৯ টা।"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"form-label",style:{fontSize:"0.82rem",fontWeight:600},children:"সংযুক্ত পরীক্ষা (ঐচ্ছিক)"}),e.jsxs("select",{className:"form-input form-select",value:De,onChange:g=>Z(g.target.value),children:[e.jsx("option",{value:"",children:"সাধারণ / সকল পরীক্ষা"}),X.map(g=>e.jsx("option",{value:g._id,children:g.name},g._id))]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"form-label",style:{fontSize:"0.82rem",fontWeight:600},children:"বিভাগ ও স্ট্যাটাস"}),e.jsxs("div",{style:{display:"flex",gap:"8px"},children:[e.jsxs("select",{className:"form-input form-select",value:V,onChange:g=>fe(g.target.value),children:[e.jsx("option",{value:"all",children:"সকল বিভাগ"}),e.jsx("option",{value:"noorani",children:"নূরানী"}),e.jsx("option",{value:"hifz",children:"হিফজ"}),e.jsx("option",{value:"kitab",children:"কিতাব"})]}),e.jsxs("select",{className:"form-input form-select",value:lt,onChange:g=>rt(g.target.value),children:[e.jsx("option",{value:"published",children:"প্রকাশিত"}),e.jsx("option",{value:"draft",children:"খসড়া"})]})]})]})]}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"10px",marginBottom:"12px"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",flexWrap:"wrap",position:"relative"},children:[e.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:()=>W(g=>!g),style:{display:"inline-flex",alignItems:"center",gap:"5px"},children:[e.jsx(rs,{size:15})," শ্রেণি যোগ করুন (যেমন ৪র্থ, ৫ম, ৬ষ্ঠ)"]}),Wt&&e.jsxs("div",{style:{position:"absolute",top:"100%",left:0,marginTop:"6px",zIndex:30,background:"var(--bg-card, #fff)",border:"1px solid var(--border-color)",borderRadius:"10px",padding:"12px",boxShadow:"0 10px 25px rgba(15,23,42,0.18)",minWidth:"280px"},children:[e.jsx("div",{style:{fontSize:"0.82rem",fontWeight:700,marginBottom:"8px",color:"var(--text-primary)"},children:"তালিকা থেকে শ্রেণি নির্বাচন করুন:"}),dt.length>0?e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"6px",marginBottom:"10px"},children:dt.map(g=>e.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>ue(g),style:{fontSize:"0.8rem",padding:"4px 10px"},children:["+ ",g.name]},g._id))}):e.jsx("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)",marginBottom:"8px"},children:"সিস্টেমের সব শ্রেণি ইতিমধ্যে যোগ করা আছে।"}),e.jsxs("div",{style:{display:"flex",gap:"6px",borderTop:"1px solid var(--border-color)",paddingTop:"8px"},children:[e.jsx("input",{type:"text",className:"form-input",placeholder:"অথবা কাস্টম শ্রেণি (যেমন: চতুর্থ)",value:vt,onChange:g=>Be(g.target.value),style:{fontSize:"0.82rem",padding:"5px 8px",height:"32px"}}),e.jsx("button",{type:"button",className:"btn btn-primary btn-sm",onClick:()=>{vt.trim()&&ue({_id:"",name:vt.trim()})},children:"যোগ"})]})]})]}),e.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:p,style:{display:"inline-flex",alignItems:"center",gap:"5px"},children:[e.jsx(rs,{size:15})," তারিখ কলাম যোগ করুন"]})]}),e.jsx("div",{className:"table-responsive",style:{border:"1px solid #94a3b8",borderRadius:"8px",overflowX:"auto",marginBottom:"16px"},children:e.jsxs("table",{className:"table",style:{width:"100%",borderCollapse:"collapse",margin:0,minWidth:"720px"},children:[e.jsx("thead",{children:e.jsxs("tr",{style:{background:"#cbd5e1",color:"#0f172a"},children:[e.jsx("th",{style:{border:"1px solid #94a3b8",textAlign:"center",fontWeight:800,width:"130px",verticalAlign:"middle"},children:"তারিখ / শ্রেণি"}),et.map(g=>e.jsx("th",{style:{border:"1px solid #94a3b8",padding:"6px",minWidth:"145px",verticalAlign:"top",whiteSpace:"normal"},children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"4px"},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"4px"},children:[e.jsx("input",{type:"date",value:g.date||"",onChange:T=>E(g.id,T.target.value),style:{fontSize:"0.72rem",padding:"2px 4px",borderRadius:"4px",border:"1px solid #94a3b8",width:"112px"},title:"তারিখ নির্বাচন করুন (বাংলা বার অটোমেটিক আসবে)"}),et.length>1&&e.jsx("button",{type:"button",onClick:()=>D(g.id),title:"এই তারিখ কলামটি মুছুন",style:{background:"none",border:"none",color:"#dc2626",cursor:"pointer",padding:"2px",lineHeight:1},children:e.jsx(ca,{size:14})})]}),e.jsx("input",{type:"text",value:g.dateLabel||"",onChange:T=>K(g.id,"dateLabel",T.target.value),placeholder:"০৭/১১/২৬",style:{display:"block",width:"100%",textAlign:"center",fontWeight:700,fontSize:"0.82rem",padding:"3px 4px",borderRadius:"4px",border:"1px solid #cbd5e1",background:"#ffffff"}}),e.jsx("input",{type:"text",value:g.dayLabel||"",onChange:T=>K(g.id,"dayLabel",T.target.value),placeholder:"শনিবার",style:{display:"block",width:"100%",textAlign:"center",fontWeight:600,fontSize:"0.78rem",padding:"3px 4px",borderRadius:"4px",border:"1px solid #cbd5e1",background:"#ffffff"}})]})},g.id)),e.jsx("th",{style:{border:"1px solid #94a3b8",width:"56px",textAlign:"center"},children:"মুছুন"})]})}),e.jsx("tbody",{children:Ee.length===0?e.jsx("tr",{children:e.jsxs("td",{colSpan:et.length+2,style:{textAlign:"center",padding:"24px",color:"var(--text-muted)"},children:["কোনো শ্রেণির রো নেই। উপরে ",e.jsx("strong",{children:'"+ শ্রেণি যোগ করুন"'})," বাটনে ক্লিক করুন।"]})}):Ee.map((g,T)=>e.jsxs("tr",{style:{background:T%2===1?"#f1f5f9":"#ffffff"},children:[e.jsx("td",{style:{border:"1px solid #94a3b8",padding:"6px",verticalAlign:"middle"},children:e.jsx("input",{type:"text",value:g.className,onChange:u=>Y(ce=>ce.map(se=>se.id===g.id?{...se,className:u.target.value}:se)),style:{width:"100%",textAlign:"center",fontWeight:700,fontSize:"0.86rem",padding:"5px 6px",borderRadius:"4px",border:"1px solid #cbd5e1",background:"transparent"}})}),et.map(u=>e.jsxs("td",{style:{border:"1px solid #94a3b8",padding:"5px",verticalAlign:"middle"},children:[e.jsxs("select",{value:"",onChange:ce=>{const se=ce.target.value;if(!se)return;if(se==="__CLEAR__"){M(g.id,u.id,"");return}const kt=String(g.cells&&g.cells[u.id]||"").trim(),Bt=!kt||kt==="-"?se:`${kt} + ${se}`;M(g.id,u.id,Bt)},style:{width:"100%",fontSize:"0.78rem",padding:"3px 4px",borderRadius:"4px",border:"1px solid #94a3b8",marginBottom:"4px",background:"#f8fafc",color:"#0f172a"},children:[e.jsx("option",{value:"",children:"+ বিষয় বাছুন..."}),e.jsx("option",{value:"__CLEAR__",children:"— খালি করুন (-)"}),Ke.map(ce=>e.jsx("option",{value:ce,children:ce},ce))]}),e.jsx("textarea",{rows:2,value:g.cells&&g.cells[u.id]||"",onChange:ce=>M(g.id,u.id,ce.target.value),placeholder:"-",style:{width:"100%",textAlign:"center",fontSize:"0.83rem",padding:"4px 6px",borderRadius:"4px",border:"1px solid #cbd5e1",resize:"vertical",background:"#ffffff"}})]},u.id)),e.jsx("td",{style:{border:"1px solid #94a3b8",textAlign:"center",verticalAlign:"middle"},children:e.jsx("button",{type:"button",onClick:()=>me(g.id),title:`${g.className} শ্রেণির রো মুছে ফেলুন`,style:{background:"none",border:"none",color:"#dc2626",cursor:"pointer",padding:"6px"},children:e.jsx(Ls,{size:16})})})]},g.id))})]})}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"2fr 1fr",gap:"16px",alignItems:"start"},children:[e.jsxs("div",{children:[e.jsx("label",{className:"form-label",style:{fontSize:"0.82rem",fontWeight:600},children:"বিঃদ্রঃ (নোট বক্স)"}),e.jsx("textarea",{rows:3,className:"form-input",value:Ae,onChange:g=>ee(g.target.value),style:{width:"100%",fontSize:"0.85rem"}})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:[e.jsx("label",{className:"form-label",style:{fontSize:"0.82rem",fontWeight:600,marginBottom:0},children:"স্বাক্ষর ব্লক (ডান পাশ)"}),e.jsx("input",{type:"text",className:"form-input",value:ct,onChange:g=>y(g.target.value),placeholder:"প্রধান শিক্ষক,",style:{fontSize:"0.84rem"}}),e.jsx("input",{type:"text",className:"form-input",value:Ye,onChange:g=>re(g.target.value),placeholder:"প্রধান শিক্ষকের নাম",style:{fontSize:"0.84rem"}}),e.jsx("input",{type:"text",className:"form-input",value:pt,onChange:g=>tt(g.target.value),placeholder:"প্রতিষ্ঠানের নাম",style:{fontSize:"0.84rem"}})]})]}),e.jsx(_n,{isOpen:wt,onClose:()=>pe(!1),onConfirmPrint:g=>Mn(Q(),J,g),modalTitle:"পরীক্ষার রুটিন প্রিন্ট সেটিংস"})]})}const ra=[{key:"balok",label:"বালক শাখা"},{key:"balika",label:"বালিকা শাখা"}],vn=[{key:"hifz",label:"হিফজ বিভাগ"},{key:"najera",label:"নাজেরা বিভাগ"},{key:"maktab",label:"মক্তব বিভাগ"}],Gs={hifz:[{key:"ক",label:"ক শাখা"},{key:"খ",label:"খ শাখা"},{key:"গ",label:"গ শাখা"},{key:"ঘ",label:"ঘ শাখা"}],najera:[{key:"ক",label:"ক শাখা"},{key:"খ",label:"খ শাখা"},{key:"গ",label:"গ শাখা"},{key:"ঘ",label:"ঘ শাখা"}],maktab:[{key:"আমপারা",label:"আমপারা"},{key:"কায়দা",label:"কায়দা"}]},Nn=[{key:"model_test",label:"মডেল টেস্ট পরীক্ষা"},{key:"term_1",label:"১ম সাময়িক পরীক্ষা"},{key:"term_2",label:"২য় সাময়িক পরীক্ষা"},{key:"monthly",label:"মাসিক পরীক্ষা"},{key:"weekly",label:"সাপ্তাহিক পরীক্ষা"}],Tl={key:"final",label:"বার্ষিক / ফাইনাল পরীক্ষা"},da=[{key:"05",label:"০৫ পারা গ্রুপ (১৫০)"},{key:"10_15",label:"১০ ও ১৫ পারা গ্রুপ (১৫০)"},{key:"20",label:"২০ পারা গ্রুপ (১৭০)"},{key:"30",label:"৩০ পারা গ্রুপ (২০০)"}];function $t(o){return String(o||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function wn({embedded:o=!1}){var be,wt,pe,dt;const{user:A}=ha(),{madrasahName:w,address:X}=Qs(A),[le,J]=l.useState("balok"),[O,R]=l.useState("hifz"),[$,Xe]=l.useState("ক"),[F,Ke]=l.useState("model_test"),[q,Je]=l.useState("05"),[qe,De]=l.useState("2026"),[Z,V]=l.useState({columns:[],totalMax:200}),[fe,lt]=l.useState([]),[rt,ht]=l.useState([]),[gt,et]=l.useState(""),[je,Ee]=l.useState("entry"),[Y,Ae]=l.useState(!1),[ee,ct]=l.useState(!1),[y,Ye]=l.useState(null);l.useEffect(()=>{const p=Gs[O]||Gs.hifz;p.some(D=>D.key===$)||Xe(p[0].key),O==="maktab"&&F==="final"&&Ke("model_test")},[O,$,F]);const re=l.useMemo(()=>O==="hifz"||O==="najera"?[...Nn,Tl]:Nn,[O]),pt=async()=>{var p,D,E;Ae(!0),Ye(null);try{const K=await ne.get("/hifz-results/sheet",{params:{branchType:le,department:O,subBranch:$,examCategory:F,paraGroup:F==="final"?q:"",academicYear:qe}});(p=K.data)!=null&&p.success&&(V(K.data.data.schema||{columns:[],totalMax:0}),lt(K.data.data.rows||[]),ht(K.data.data.otherStudents||[]))}catch(K){Ye({type:"error",message:((E=(D=K.response)==null?void 0:D.data)==null?void 0:E.message)||"ফলাফল শিট লোড করতে সমস্যা হয়েছে"})}finally{Ae(!1)}};l.useEffect(()=>{pt()},[le,O,$,F,q,qe]);const tt=l.useMemo(()=>{const p=fe.map(ue=>{var Ze;let M=0,Q=!1;for(const ot of Z.columns){const g=(Ze=ue.marks)==null?void 0:Ze[ot.key];g!==""&&g!==null&&g!==void 0&&!isNaN(Number(g))&&(M+=Number(g),Q=!0)}return{...ue,liveTotal:M,hasAnyMark:Q}}),D=[...p].filter(ue=>ue.hasAnyMark).sort((ue,M)=>M.liveTotal-ue.liveTotal),E=new Map;let K=0,me=null;for(const ue of D)me!==null&&ue.liveTotal===me||(K+=1,me=ue.liveTotal),E.set(ue.studentId,K);return p.map(ue=>({...ue,liveRank:E.get(ue.studentId)||null}))},[fe,Z.columns]),Wt=(p,D=!0)=>{if(!p)return"—";const E=oe(p);return p===1?`${D?"🥇 ":""}${E}ম স্থান`:p===2?`${D?"🥈 ":""}${E}য় স্থান`:p===3?`${D?"🥉 ":""}${E}য় স্থান`:p===4?`${E}র্থ স্থান`:p===5?`${E}ম স্থান`:p>=6&&p<=10?`${E}${{6:"ষ্ঠ",7:"ম",8:"ম",9:"ম",10:"ম"}[p]} স্থান`:`${E}তম স্থান`},W=l.useMemo(()=>[...tt].sort((p,D)=>p.hasAnyMark&&!D.hasAnyMark?-1:!p.hasAnyMark&&D.hasAnyMark?1:p.hasAnyMark&&D.hasAnyMark&&D.liveTotal!==p.liveTotal?D.liveTotal-p.liveTotal:String(p.name).localeCompare(String(D.name),"bn")),[tt]),vt=(p,D)=>{lt(E=>E.map(K=>K.studentId===p?{...K,readingAmount:D}:K))},Be=(p,D,E,K)=>{if(K===""){lt(M=>M.map(Q=>Q.studentId===p?{...Q,marks:{...Q.marks||{},[D]:""}}:Q));return}const me=Number(K);if(isNaN(me))return;const ue=Math.max(0,Math.min(E,me));lt(M=>M.map(Q=>Q.studentId===p?{...Q,marks:{...Q.marks||{},[D]:ue}}:Q))},Nt=async()=>{var p,D;if(gt)try{await ne.patch("/hifz-results/assign-subbranch",{studentId:gt,subBranch:$,department:O}),et(""),await pt(),Ye({type:"success",message:`শিক্ষার্থীকে "${$}" শাখায় যুক্ত করা হয়েছে`})}catch(E){Ye({type:"error",message:((D=(p=E.response)==null?void 0:p.data)==null?void 0:D.message)||"শিক্ষার্থী যুক্ত করতে সমস্যা হয়েছে"})}},Mt=async()=>{var p,D,E;if(fe.length!==0){ct(!0),Ye(null);try{const K=fe.map(ue=>({studentId:ue.studentId,readingAmount:ue.readingAmount||"",marks:ue.marks||{}})),me=await ne.post("/hifz-results/bulk-save",{branchType:le,department:O,subBranch:$,examCategory:F,paraGroup:F==="final"?q:"",academicYear:qe,entries:K});(p=me.data)!=null&&p.success&&(Ye({type:"success",message:me.data.message||"ফলাফল সফলভাবে সংরক্ষিত হয়েছে!"}),await pt())}catch(K){Ye({type:"error",message:((E=(D=K.response)==null?void 0:D.data)==null?void 0:E.message)||"ফলাফল সংরক্ষণ করতে সমস্যা হয়েছে"})}finally{ct(!1)}}},st=(p="entry")=>{var kt,Bt,St,xe;const D=p==="merit",E=D?W:tt,K=((kt=ra.find(Se=>Se.key===le))==null?void 0:kt.label)||"বালক শাখা",me=O==="hifz"?"হেফজ":O==="najera"?"নাজেরা":"মক্তব",ue=O==="maktab"?$:`${$} গ্রুপ`,M=F==="final"&&(O==="hifz"||O==="najera")?` — ${((St=(Bt=da.find(Se=>Se.key===q))==null?void 0:Bt.label)==null?void 0:St.split(" (")[0])||""}`:"",Q=`বিষয়ঃ ${me} (${ue})${M}`,Ze=`${((xe=re.find(Se=>Se.key===F))==null?void 0:xe.label)||"পরীক্ষা"}-${oe(qe)}${D?" — মেধা তালিকা (Merit List)":""}`,ot=Z.columns.map(Se=>`<th>${$t(Se.label)}</th>`).join(""),g=Z.columns.map(Se=>`<th>${$t(oe(Se.max))}</th>`).join(""),T=D?E.length:Math.max(14,E.length),u=Array.from({length:T}).map((Se,zt)=>{const He=E[zt];if(!He){const Ne=Z.columns.map(()=>"<td></td>").join("");return`<tr>
            <td class="c-center">${oe(zt+1)}</td>
            <td></td>
            <td></td>
            ${Ne}
            <td></td>
            <td class="tartib-col"></td>
          </tr>`}const Le=Z.columns.map(Ne=>{var Yt;const ft=(Yt=He.marks)==null?void 0:Yt[Ne.key],ut=ft!==""&&ft!==null&&ft!==void 0?oe(ft):"";return`<td class="c-center">${$t(ut)}</td>`}).join(""),Xt=D?He.liveRank?Wt(He.liveRank,!1):"—":He.liveRank?oe(He.liveRank):"";return`<tr>
          <td class="c-center">${oe(zt+1)}</td>
          <td class="name-col">${$t(He.name)}${D&&He.rollNumber?` <small>(রোল: ${oe(He.rollNumber)})</small>`:""}</td>
          <td class="c-center">${$t(He.readingAmount||"")}</td>
          ${Le}
          <td class="c-center" style="font-weight:700;">${He.hasAnyMark?oe(He.liveTotal):""}</td>
          <td class="c-center tartib-col">${$t(Xt)}</td>
        </tr>`}).join(""),ce=`<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  <title>${$t(Ze)} - ${$t(Q)}</title>
  <style>
    @page { size: A4 landscape; margin: 10mm 12mm; }
    * { box-sizing: border-box; }
    body {
      font-family: 'Noto Sans Bengali', 'SolaimanLipi', 'Kalpurush', Arial, sans-serif;
      color: #111827;
      margin: 0;
      padding: 0;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .header-grid {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      margin-bottom: 6px;
    }
    .header-side-box {
      border: 1.4px solid #1f2937;
      padding: 4px 12px;
      font-size: 13px;
      font-weight: 700;
      min-width: 170px;
      text-align: center;
      background: #ffffff;
    }
    .header-center {
      text-align: center;
      flex: 1;
    }
    .inst-bn {
      font-size: 20px;
      font-weight: 800;
      margin: 0;
    }
    .inst-en {
      font-size: 14px;
      font-weight: 700;
      margin: 1px 0;
      letter-spacing: 0.4px;
    }
    .inst-addr {
      font-size: 11.5px;
      margin: 0;
      color: #374151;
    }
    .exam-title {
      text-align: center;
      font-size: 15px;
      font-weight: 800;
      margin: 4px 0 8px 0;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 18px;
    }
    th, td {
      border: 1.2px solid #1f2937;
      padding: 4px 5px;
      font-size: 12.5px;
      height: 25px;
      vertical-align: middle;
    }
    thead tr:first-child th {
      background: #e5e7eb;
      font-weight: 700;
      text-align: center;
    }
    thead tr:nth-child(2) th {
      background: #e5e7eb;
      font-weight: 700;
      text-align: center;
      font-size: 12px;
    }
    .c-center { text-align: center; }
    .name-col { text-align: left; padding-left: 7px; font-weight: 600; min-width: 145px; }
    .tartib-col { background: #d1d5db; font-weight: 700; text-align: center; min-width: 60px; }
    .footer-sig {
      text-align: right;
      margin-top: 22px;
      font-size: 13.5px;
      font-weight: 700;
      padding-right: 24px;
    }
  </style>
</head>
<body>
  <div class="header-grid">
    <div class="header-side-box">${$t(K)}</div>
    <div class="header-center">
      <div class="inst-bn">${$t(w)}</div>
      <div class="inst-en">AN-NUR ISLAMIC ACADEMY</div>
      <div class="inst-addr">${$t(X||"শাহীবাগ জামে মসজিদ সংলগ্ন, চাঁপাইনবাবগঞ্জ।")}</div>
    </div>
    <div class="header-side-box">${$t(Q)}</div>
  </div>
  <div class="exam-title">${$t(Ze)}</div>
  <table>
    <thead>
      <tr>
        <th rowspan="2" style="width:42px;">ক্রমিক</th>
        <th rowspan="2" style="min-width:145px;">নাম</th>
        <th rowspan="2" style="width:95px;">পড়ার পরিমান</th>
        ${ot}
        <th style="width:52px;">মোট</th>
        <th rowspan="2" class="tartib-col">তারতীব</th>
      </tr>
      <tr>
        ${g}
        <th>${oe(Z.totalMax)}</th>
      </tr>
    </thead>
    <tbody>
      ${u}
    </tbody>
  </table>
  <div class="footer-sig">পরীক্ষকের স্বাক্ষর</div>
  <script>
    window.onload = function() {
      setTimeout(function() { window.print(); }, 250);
    };
  <\/script>
</body>
</html>`,se=window.open("","_blank","width=1120,height=780");se&&(se.document.open(),se.document.write(ce),se.document.close())};return e.jsxs("div",{className:"animate-fade-in",children:[!o&&e.jsx("div",{className:"page-header no-print",children:e.jsxs("div",{children:[e.jsxs("h1",{className:"page-title",style:{display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx(al,{size:22,style:{color:"#059669"}}),e.jsx("span",{children:"হিফজ, নাজেরা ও মক্তব ফলাফল"})]}),e.jsx("p",{className:"page-subtitle",children:"বালক ও বালিকা শাখা ➔ বিভাগ ➔ উপ-শাখা ও পরীক্ষা অনুযায়ী নম্বর এন্ট্রি ও প্রিন্ট"})]})}),e.jsxs("div",{className:"card mb-20 no-print",style:{padding:"16px 20px"},children:[e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(175px, 1fr))",gap:"12px",alignItems:"end"},children:[e.jsxs("div",{children:[e.jsx("label",{className:"form-label",style:{fontSize:"0.82rem",fontWeight:700},children:"১. প্রধান শাখা"}),e.jsx("select",{className:"form-input form-select",value:le,onChange:p=>J(p.target.value),children:ra.map(p=>e.jsx("option",{value:p.key,children:p.label},p.key))})]}),e.jsxs("div",{children:[e.jsx("label",{className:"form-label",style:{fontSize:"0.82rem",fontWeight:700},children:"২. বিভাগ"}),e.jsx("select",{className:"form-input form-select",value:O,onChange:p=>R(p.target.value),children:vn.map(p=>e.jsx("option",{value:p.key,children:p.label},p.key))})]}),e.jsxs("div",{children:[e.jsxs("label",{className:"form-label",style:{fontSize:"0.82rem",fontWeight:700},children:["৩. ",O==="maktab"?"উপ-বিভাগ (আমপারা/কায়দা)":"উপ-শাখা (ক/খ/গ/ঘ)"]}),e.jsx("select",{className:"form-input form-select",value:$,onChange:p=>Xe(p.target.value),children:(Gs[O]||Gs.hifz).map(p=>e.jsx("option",{value:p.key,children:p.label},p.key))})]}),e.jsxs("div",{children:[e.jsx("label",{className:"form-label",style:{fontSize:"0.82rem",fontWeight:700},children:"৪. পরীক্ষার ক্যাটাগরি"}),e.jsx("select",{className:"form-input form-select",value:F,onChange:p=>Ke(p.target.value),children:re.map(p=>e.jsx("option",{value:p.key,children:p.label},p.key))})]}),F==="final"&&(O==="hifz"||O==="najera")&&e.jsxs("div",{children:[e.jsx("label",{className:"form-label",style:{fontSize:"0.82rem",fontWeight:700},children:"৫. ফাইনাল পারা গ্রুপ"}),e.jsx("select",{className:"form-input form-select",value:q,onChange:p=>Je(p.target.value),children:da.map(p=>e.jsx("option",{value:p.key,children:p.label},p.key))})]}),e.jsxs("div",{children:[e.jsx("label",{className:"form-label",style:{fontSize:"0.82rem",fontWeight:700},children:"শিক্ষাবর্ষ"}),e.jsx("input",{type:"text",className:"form-input",value:qe,onChange:p=>De(p.target.value),placeholder:"2026"})]})]}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"10px",marginTop:"14px",paddingTop:"12px",borderTop:"1px solid var(--border-color)"},children:[e.jsx("div",{style:{display:"flex",alignItems:"center",gap:"8px",flexWrap:"wrap"},children:rt.length>0&&e.jsxs(e.Fragment,{children:[e.jsxs("select",{className:"form-input form-select",value:gt,onChange:p=>et(p.target.value),style:{width:"auto",minWidth:"230px",marginBottom:0,height:"36px",fontSize:"0.84rem"},children:[e.jsxs("option",{value:"",children:["+ বিভাগের অন্য শিক্ষার্থী (",oe(rt.length)," জন)..."]}),rt.map(p=>e.jsxs("option",{value:p.studentId,children:[p.name," (",p.subBranchDisplay||p.section||"উপ-শাখা নেই",")"]},p.studentId))]}),e.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:Nt,disabled:!gt,style:{display:"inline-flex",alignItems:"center",gap:"5px"},children:[e.jsx(vl,{size:14})," এই শাখায় আনুন"]})]})}),e.jsxs("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap",alignItems:"center"},children:[e.jsxs("div",{style:{display:"inline-flex",background:"var(--bg-secondary, #f1f5f9)",padding:"3px",borderRadius:"8px",border:"1px solid var(--border-color)"},children:[e.jsxs("button",{type:"button",className:`btn btn-sm ${je==="entry"?"btn-primary":"btn-ghost"}`,onClick:()=>Ee("entry"),style:{padding:"4px 10px",fontSize:"0.82rem",display:"inline-flex",alignItems:"center",gap:"5px"},children:[e.jsx(nl,{size:14})," নম্বর এন্ট্রি"]}),e.jsxs("button",{type:"button",className:`btn btn-sm ${je==="merit"?"btn-primary":"btn-ghost"}`,onClick:()=>Ee("merit"),style:{padding:"4px 10px",fontSize:"0.82rem",display:"inline-flex",alignItems:"center",gap:"5px"},children:[e.jsx(is,{size:14})," মেধা তালিকা (১ম, ২য়, ৩য়...)"]})]}),e.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:pt,disabled:Y,children:[e.jsx(Ys,{size:14,className:Y?"animate-spin":""})," রিফ্রেশ"]}),e.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>st(je),children:[e.jsx(jt,{size:14})," ",je==="merit"?"প্রিন্ট মেধা তালিকা":"প্রিন্ট মার্কশিট"]}),je==="entry"&&e.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:Mt,disabled:ee||fe.length===0,children:[e.jsx(fa,{size:14})," ",ee?"সংরক্ষণ হচ্ছে...":"ফলাফল সংরক্ষণ করুন"]})]})]})]}),y&&e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",padding:"10px 14px",borderRadius:"8px",marginBottom:"14px",background:y.type==="success"?"#dcfce7":"#fee2e2",color:y.type==="success"?"#166534":"#991b1b",fontWeight:600,fontSize:"0.88rem"},children:[y.type==="success"?e.jsx(ga,{size:16}):e.jsx(xs,{size:16}),e.jsx("span",{children:y.message})]}),e.jsxs("div",{className:"card",style:{padding:"16px 20px"},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"10px",marginBottom:"12px"},children:[e.jsxs("div",{style:{fontWeight:700,fontSize:"1rem",color:"var(--text-primary)"},children:[je==="merit"?"🏆 মেধা তালিকা — ":"",(be=ra.find(p=>p.key===le))==null?void 0:be.label," •"," ",(wt=vn.find(p=>p.key===O))==null?void 0:wt.label," (",$,") •"," ",(pe=re.find(p=>p.key===F))==null?void 0:pe.label,F==="final"?` (${(dt=da.find(p=>p.key===q))==null?void 0:dt.label})`:""]}),e.jsxs("span",{className:"badge badge-info",children:["মোট শিক্ষার্থী: ",oe(tt.length)," জন • পূর্ণমান: ",oe(Z.totalMax)]})]}),je==="merit"?e.jsx("div",{className:"table-responsive",style:{border:"1px solid #94a3b8",borderRadius:"8px",overflowX:"auto"},children:e.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",fontSize:"0.88rem",minWidth:"820px"},children:[e.jsxs("thead",{children:[e.jsxs("tr",{style:{background:"#e2e8f0",color:"#0f172a"},children:[e.jsx("th",{rowSpan:2,style:{border:"1px solid #94a3b8",padding:"8px 6px",textAlign:"center",width:"52px"},children:"ক্রমিক"}),e.jsx("th",{rowSpan:2,style:{border:"1px solid #94a3b8",padding:"8px 10px",textAlign:"center",minWidth:"125px",background:"#cbd5e1"},children:"মেধা স্থান (তারতীব)"}),e.jsx("th",{rowSpan:2,style:{border:"1px solid #94a3b8",padding:"8px 10px",textAlign:"left",minWidth:"175px"},children:"শিক্ষার্থীর নাম ও আইডি"}),e.jsx("th",{rowSpan:2,style:{border:"1px solid #94a3b8",padding:"8px 6px",textAlign:"center",width:"110px"},children:"পড়ার পরিমান"}),Z.columns.map(p=>e.jsx("th",{style:{border:"1px solid #94a3b8",padding:"6px",textAlign:"center",minWidth:"82px"},children:p.label},p.key)),e.jsx("th",{style:{border:"1px solid #94a3b8",padding:"6px",textAlign:"center",width:"95px"},children:"সর্বমোট"})]}),e.jsxs("tr",{style:{background:"#f1f5f9",color:"#0f172a"},children:[Z.columns.map(p=>e.jsxs("th",{style:{border:"1px solid #94a3b8",padding:"4px",textAlign:"center",fontSize:"0.78rem"},children:["(",oe(p.max),")"]},`${p.key}-m-max`)),e.jsxs("th",{style:{border:"1px solid #94a3b8",padding:"4px",textAlign:"center",fontSize:"0.78rem"},children:["(",oe(Z.totalMax),")"]})]})]}),e.jsx("tbody",{children:Y?e.jsx("tr",{children:e.jsx("td",{colSpan:Z.columns.length+5,style:{textAlign:"center",padding:"32px",color:"var(--text-muted)"},children:"মেধা তালিকা লোড হচ্ছে..."})}):W.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:Z.columns.length+5,style:{textAlign:"center",padding:"32px",color:"var(--text-muted)"},children:"এই শাখা ও উপ-শাখায় কোনো সক্রিয় শিক্ষার্থী পাওয়া যায়নি।"})}):W.map((p,D)=>{const E=p.liveRank===1,K=p.liveRank===2,me=p.liveRank===3,ue=E?"rgba(245, 158, 11, 0.10)":K?"rgba(148, 163, 184, 0.10)":me?"rgba(217, 119, 6, 0.08)":D%2===1?"#f8fafc":"#ffffff";return e.jsxs("tr",{style:{background:ue},children:[e.jsx("td",{style:{border:"1px solid #94a3b8",textAlign:"center",fontWeight:700,padding:"8px 6px"},children:oe(D+1)}),e.jsx("td",{style:{border:"1px solid #94a3b8",textAlign:"center",padding:"8px 6px"},children:e.jsx("span",{style:{display:"inline-block",padding:"3px 9px",borderRadius:"6px",fontWeight:800,fontSize:E||K||me?"0.88rem":"0.83rem",background:E?"#fef3c7":K?"#f1f5f9":me?"#ffedd5":"transparent",color:E?"#b45309":K?"#334155":me?"#c2410c":"#0f172a",border:E?"1px solid #fde68a":K?"1px solid #cbd5e1":me?"1px solid #fed7aa":"none"},children:p.liveRank?Wt(p.liveRank,!0):"—"})}),e.jsxs("td",{style:{border:"1px solid #94a3b8",padding:"7px 10px"},children:[e.jsx("div",{style:{fontWeight:700,color:"#0f172a"},children:p.name}),e.jsxs("div",{style:{fontSize:"0.74rem",color:"#64748b"},children:["আইডি: ",p.studentCode,p.rollNumber?` • রোল: ${oe(p.rollNumber)}`:""]})]}),e.jsx("td",{style:{border:"1px solid #94a3b8",textAlign:"center",padding:"7px 6px"},children:p.readingAmount||"—"}),Z.columns.map(M=>{var ot;const Q=(ot=p.marks)==null?void 0:ot[M.key],Ze=Q!==""&&Q!==null&&Q!==void 0?oe(Q):"—";return e.jsx("td",{style:{border:"1px solid #94a3b8",textAlign:"center",fontWeight:600,padding:"7px 6px"},children:Ze},M.key)}),e.jsx("td",{style:{border:"1px solid #94a3b8",textAlign:"center",fontWeight:800,color:"#065f46",padding:"7px 6px"},children:p.hasAnyMark?`${oe(p.liveTotal)} / ${oe(Z.totalMax)}`:"—"})]},p.studentId)})})]})}):e.jsx("div",{className:"table-responsive",style:{border:"1px solid #94a3b8",borderRadius:"8px",overflowX:"auto"},children:e.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",fontSize:"0.86rem",minWidth:"820px"},children:[e.jsxs("thead",{children:[e.jsxs("tr",{style:{background:"#e2e8f0",color:"#0f172a"},children:[e.jsx("th",{rowSpan:2,style:{border:"1px solid #94a3b8",padding:"6px",textAlign:"center",width:"48px"},children:"ক্রমিক"}),e.jsx("th",{rowSpan:2,style:{border:"1px solid #94a3b8",padding:"6px 10px",textAlign:"left",minWidth:"170px"},children:"নাম"}),e.jsx("th",{rowSpan:2,style:{border:"1px solid #94a3b8",padding:"6px",textAlign:"center",width:"115px"},children:"পড়ার পরিমান"}),Z.columns.map(p=>e.jsx("th",{style:{border:"1px solid #94a3b8",padding:"6px",textAlign:"center",minWidth:"86px"},children:p.label},p.key)),e.jsx("th",{style:{border:"1px solid #94a3b8",padding:"6px",textAlign:"center",width:"72px"},children:"মোট"}),e.jsx("th",{rowSpan:2,style:{border:"1px solid #94a3b8",padding:"6px",textAlign:"center",width:"68px",background:"#cbd5e1"},children:"তারতীব"})]}),e.jsxs("tr",{style:{background:"#f1f5f9",color:"#0f172a"},children:[Z.columns.map(p=>e.jsx("th",{style:{border:"1px solid #94a3b8",padding:"4px",textAlign:"center",fontSize:"0.8rem"},children:oe(p.max)},`${p.key}-max`)),e.jsx("th",{style:{border:"1px solid #94a3b8",padding:"4px",textAlign:"center",fontSize:"0.8rem"},children:oe(Z.totalMax)})]})]}),e.jsx("tbody",{children:Y?e.jsx("tr",{children:e.jsx("td",{colSpan:Z.columns.length+5,style:{textAlign:"center",padding:"32px",color:"var(--text-muted)"},children:"তালিকা লোড হচ্ছে..."})}):tt.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:Z.columns.length+5,style:{textAlign:"center",padding:"32px",color:"var(--text-muted)"},children:"এই শাখা ও উপ-শাখায় কোনো সক্রিয় শিক্ষার্থী পাওয়া যায়নি। নতুন ভর্তিতে সংশ্লিষ্ট বিভাগ ও উপ-শাখা নির্বাচন করুন অথবা উপরের ড্রপডাউন থেকে শিক্ষার্থী যুক্ত করুন।"})}):tt.map((p,D)=>e.jsxs("tr",{style:{background:D%2===1?"#f8fafc":"#ffffff"},children:[e.jsx("td",{style:{border:"1px solid #94a3b8",textAlign:"center",fontWeight:700},children:oe(D+1)}),e.jsxs("td",{style:{border:"1px solid #94a3b8",padding:"6px 10px"},children:[e.jsx("div",{style:{fontWeight:700,color:"#0f172a"},children:p.name}),e.jsxs("div",{style:{fontSize:"0.74rem",color:"#64748b"},children:["আইডি: ",p.studentCode,p.rollNumber?` • রোল: ${oe(p.rollNumber)}`:""]})]}),e.jsx("td",{style:{border:"1px solid #94a3b8",padding:"4px"},children:e.jsx("input",{type:"text",value:p.readingAmount||"",onChange:E=>vt(p.studentId,E.target.value),placeholder:"যেমন: ১-৩০",style:{width:"100%",textAlign:"center",padding:"5px 4px",borderRadius:"4px",border:"1px solid #cbd5e1",fontSize:"0.83rem"}})}),Z.columns.map(E=>{var K;return e.jsx("td",{style:{border:"1px solid #94a3b8",padding:"4px"},children:e.jsx("input",{type:"number",min:0,max:E.max,value:((K=p.marks)==null?void 0:K[E.key])??"",onChange:me=>Be(p.studentId,E.key,E.max,me.target.value),style:{width:"100%",textAlign:"center",padding:"5px 4px",borderRadius:"4px",border:"1px solid #cbd5e1",fontSize:"0.85rem",fontWeight:600}})},E.key)}),e.jsx("td",{style:{border:"1px solid #94a3b8",textAlign:"center",fontWeight:800,color:"#065f46"},children:p.hasAnyMark?oe(p.liveTotal):"—"}),e.jsx("td",{style:{border:"1px solid #94a3b8",textAlign:"center",fontWeight:800,background:"#e2e8f0",color:"#0f172a"},children:p.liveRank?oe(p.liveRank):"—"})]},p.studentId))})]})})]})]})}const Rl=[{value:"term_exam",label:"সাময়িক পরীক্ষা (Term Exam 1-3)"},{value:"monthly_test",label:"মাসিক ক্লাস টেস্ট (Monthly Test 1-12)"},{value:"model_test",label:"মডেল টেস্ট (Model Test 1-3)"},{value:"weekly_sabina",label:"সাপ্তাহিক সবিনা পরীক্ষা (Weekly Sabina)"},{value:"tanzim_board",label:"তানজিমুল মাদারিস বোর্ড পরীক্ষা"},{value:"huffaz_board",label:"হুফফাজুল কুরআন / হোফ ফাস্ট বোর্ড পরীক্ষা"},{value:"general",label:"সাধারণ পরীক্ষা (General Exam)"}],oa=[{value:"january",label:"জানুয়ারি (১ম মাস)"},{value:"february",label:"ফেব্রুয়ারি (২য় মাস)"},{value:"march",label:"মার্চ (৩য় মাস)"},{value:"april",label:"এপ্রিল (৪র্থ মাস)"},{value:"may",label:"মে (৫ম মাস)"},{value:"june",label:"জুন (৬ষ্ঠ মাস)"},{value:"july",label:"জুলাই (৭ম মাস)"},{value:"august",label:"আগস্ট (৮ম মাস)"},{value:"september",label:"সেপ্টেম্বর (৯ম মাস)"},{value:"october",label:"অক্টোবর (১০ম মাস)"},{value:"november",label:"নভেম্বর (১১তম মাস)"},{value:"december",label:"ডিসেম্বর (১২তম মাস)"}];function El(o,A=!1){if(!o)return"—";const w=A?" (যৌথ)":"";return o===1?`🥇 ১ম স্থান${w}`:o===2?`🥈 ২য় স্থান${w}`:o===3?`🥉 ৩য় স্থান${w}`:o===4?`৪র্থ${w}`:o===5?`৫ম${w}`:o===6?`৬ষ্ঠ${w}`:o===7?`৭ম${w}`:o===8?`৮ম${w}`:o===9?`৯ম${w}`:o===10?`১০ম${w}`:`${o}তম${w}`}function pi({initialViewMode:o}){var Ca,Ia,Aa,_a,$a,Wa,Ma,La,Ta,Ra,Ea,Ba,Pa,Oa,Fa,Da,Ha,Ga,Ya,Ua,qa,Za,Va,Qa,Xa,Ka,Ja,en,tn,sn,an,nn,ln,rn,dn;const A=ll(),w=il(),[X,le]=rl(),J=X.get("view")||"",O=X.get("examId")||"",{user:R}=ha(),{madrasahName:$,branchName:Xe}=Qs(R),[F,Ke]=l.useState([]),[q,Je]=l.useState([]),[qe,De]=l.useState(!0),[Z,V]=l.useState(null),[fe,lt]=l.useState(()=>{try{const t=localStorage.getItem("annur_footer_roles__exams");return t?JSON.parse(t):["শ্রেণি শিক্ষক","প্রতিষ্ঠান প্রধান","পরিচালক"]}catch{return["শ্রেণি শিক্ষক","প্রতিষ্ঠান প্রধান","পরিচালক"]}}),[rt,ht]=l.useState(!1),[gt,et]=l.useState(!1),[je,Ee]=l.useState(null),[Y,Ae]=l.useState({name:"১ম সাময়িক পরীক্ষা",examCategory:"term_exam",termNumber:1,month:"january",selectedSubjects:[],classLevel:"",startDate:"",endDate:"",status:"upcoming"}),[ee,ct]=l.useState([]),[y,Ye]=l.useState(null),[re,pt]=l.useState([]),[tt,Wt]=l.useState([]),[W,vt]=l.useState(""),[Be,Nt]=l.useState(""),[Mt,st]=l.useState(!1),[be,wt]=l.useState([]),[pe,dt]=l.useState({}),[p,D]=l.useState(!1),[E,K]=l.useState([]),me=o==="routine"||(w==null?void 0:w.pathname)==="/exam-routine"||!O&&J==="routine",ue=o==="admit_card"||(w==null?void 0:w.pathname)==="/admit-card"||!O&&J==="admit_card",[M,Q]=l.useState(me?"routine":ue?"admit_card":J||"marks"),[Ze,ot]=l.useState(!1),[g,T]=l.useState("all"),[u,ce]=l.useState([]),[se,kt]=l.useState([]),[Bt,St]=l.useState(!1),[xe,Se]=l.useState("landscape"),[zt,He]=l.useState(""),[Le,Xt]=l.useState("all"),[Ne,ft]=l.useState(null),[ut,Yt]=l.useState(!1),[Ut,os]=l.useState([]),[Ct,Dt]=l.useState(""),[Ht,r]=l.useState("all"),[v,B]=l.useState(""),[ge,ae]=l.useState([]),[ze,Ge]=l.useState(!1),[ve,it]=l.useState(new Set),[h,C]=l.useState(""),[N,U]=l.useState("all"),[de,ye]=l.useState(!1),[H,_e]=l.useState(null),[Te,mt]=l.useState([]),[at,xt]=l.useState(!1),[Ve,qt]=l.useState("all"),[Lt,Kt]=l.useState("all"),[Zt,Ts]=l.useState("all"),[Rs,cs]=l.useState(!1),[Es,Jt]=l.useState(!1),[ps,es]=l.useState(null),[ts,vs]=l.useState(null),[bt,Bs]=l.useState(!1),[Ns,ua]=l.useState(null),[Bl,Ln]=l.useState(null),[At,Tt]=l.useState({title:"",exam:"",examName:"",classLevel:"",className:"",stream:"noorani",status:"published",instructions:"পরীক্ষা শুরুর ১৫ মিনিট পূর্বে নিজ নিজ আসনে উপস্থিত থাকতে হবে। প্রবেশপত্র ও প্রয়োজনীয় শিক্ষা উপকরণ সাথে রাখতে হবে।",schedule:[]}),Pt=(R==null?void 0:R.userType)==="guardian",Ps=(R==null?void 0:R.userType)==="student",$e=Ps||Pt,[Rt,Tn]=l.useState([]),[Vt,ba]=l.useState(""),[Qt,Xs]=l.useState(null);l.useEffect(()=>{if(Z){const t=setTimeout(()=>V(null),4e3);return()=>clearTimeout(t)}},[Z]);const ss=async(t=null)=>{De(!0);try{const s={},a=t||Vt;Pt&&a&&(s.studentId=a);const n=await ne.get("/exams",{params:s});n.data.success&&Ke(n.data.data.exams||[])}catch(s){console.error("Error fetching exams:",s),V({type:"error",message:"পরীক্ষার তালিকা লোড করতে সমস্যা হয়েছে"})}finally{De(!1)}},Rn=t=>{var a,n;ba(t);const s=Rt.find(d=>d._id===t);if((a=s==null?void 0:s.currentEnrollment)!=null&&a.classLevel){const d=s.currentEnrollment.classLevel,c=typeof d=="object"?d:{_id:d,name:((n=s.currentEnrollment)==null?void 0:n.className)||"শ্রেণি"};Xs(c),C(c._id)}ss(t),$e&&Is(!1,t)},ws=async t=>{if(!t){ct([]);return}try{const s=await ne.get(`/students/subjects?classLevel=${t}`);s.data.success&&ct(s.data.data.subjects||[])}catch(s){console.warn("Failed to fetch subjects for modal",s)}},En=async()=>{try{const t=await ne.get("/students/classes");t.data.success&&Je(t.data.data.classes||[])}catch(t){console.error("Error fetching classes:",t)}};l.useEffect(()=>{(async()=>{var s,a,n,d,c,m;if(Pt)try{const i=await ne.get("/students",{params:{limit:100}});if(i.data.success&&((s=i.data.data)==null?void 0:s.length)>0){const I=i.data.data;Tn(I),ba(I[0]._id);const j=(a=I[0].currentEnrollment)==null?void 0:a.classLevel;if(j){const b=typeof j=="object"?j:{_id:j,name:((n=I[0].currentEnrollment)==null?void 0:n.className)||"শ্রেণি"};Xs(b),C(b._id)}ss(I[0]._id)}else ss()}catch(i){console.error("Error loading guardian children",i),ss()}else if(Ps){try{const i=await ne.get("/students",{params:{limit:1}});if(i.data.success&&((d=i.data.data)==null?void 0:d.length)>0){const I=i.data.data[0],j=(c=I.currentEnrollment)==null?void 0:c.classLevel;if(j){const b=typeof j=="object"?j:{_id:j,name:((m=I.currentEnrollment)==null?void 0:m.className)||"শ্রেণি"};Xs(b),C(b._id)}}}catch(i){console.error("Error loading student profile for class",i)}ss()}else ss();En(),gs()})(),$e&&Is()},[]),l.useEffect(()=>{if(w.pathname==="/exam-routine"){Q("routine");return}if(w.pathname==="/admit-card"){Q("admit_card");return}if(w.pathname==="/exams")if(O){const t=F.find(a=>String(a._id)===String(O));t&&String(y==null?void 0:y._id)!==String(t._id)&&ja(t);const s=J||"marks";M!==s&&Q(s)}else{y&&Ye(null);const t=J||"marks";M!==t&&Q(t)}},[w.pathname,J,O,F]);const ks=t=>{Q(t),w.pathname==="/exams"&&le({view:t})},ya=(t,s="marks")=>{Q(s),ja(t),s==="merit"&&Ss("all",t),w.pathname==="/exams"&&le({examId:t._id,view:s})},hs=()=>{w.pathname==="/exams"&&(J||O)?w.key&&w.key!=="default"?A(-1):le({}):(Q("marks"),Ye(null))};l.useEffect(()=>{M==="student_result"&&y&&Ut.length===0&&Fn(y),M==="subject_result"&&re.length>0&&!Ct&&(Dt(re[0]._id),Fs(re[0]._id,Ht))},[M,y,re,Ut.length]);const Os=t=>{Ae({...Y,[t.target.name]:t.target.value})},Bn=async t=>{var d;Ee(t._id);const s=t.examCategory||"general",a=Array.isArray(t.selectedSubjects)?t.selectedSubjects.map(c=>typeof c=="object"?c._id:c):[],n=((d=t.classLevel)==null?void 0:d._id)||"";Ae({name:t.name,examCategory:s,termNumber:t.termNumber||1,month:t.month||"january",selectedSubjects:a,classLevel:n,startDate:t.startDate?t.startDate.split("T")[0]:"",endDate:t.endDate?t.endDate.split("T")[0]:"",status:t.status}),n&&ws(n),ht(!0)},Pn=async t=>{var s,a;if(window.confirm("আপনি কি নিশ্চিত যে এই পরীক্ষাটি মুছে ফেলতে চান? এর সাথে যুক্ত সমস্ত নম্বর এন্ট্রিও মুছে যাবে।"))try{(await ne.delete(`/exams/${t}`)).data.success&&(V({type:"success",message:"পরীক্ষা সফলভাবে মুছে ফেলা হয়েছে!"}),ss())}catch(n){console.error("Failed to delete exam",n);const d=((a=(s=n.response)==null?void 0:s.data)==null?void 0:a.message)||"পরীক্ষা মুছতে সমস্যা হয়েছে";V({type:"error",message:d})}},On=async t=>{var s,a,n,d;if(t.preventDefault(),Y.examCategory==="monthly_test"&&((s=Y.selectedSubjects)==null?void 0:s.length)!==4){V({type:"error",message:`মাসিক পরীক্ষার জন্য অবশ্যই ৪টি বিষয় নির্বাচন করতে হবে (বর্তমানে নির্বাচিত: ${((a=Y.selectedSubjects)==null?void 0:a.length)||0} টি)`});return}et(!0);try{let c;je?c=await ne.patch(`/exams/${je}`,Y):c=await ne.post("/exams",Y),c.data.success&&(ht(!1),Ee(null),Ae({name:"",classLevel:"",startDate:"",endDate:"",status:"upcoming"}),V({type:"success",message:je?"পরীক্ষা সফলভাবে আপডেট করা হয়েছে!":"পরীক্ষা সফলভাবে তৈরি করা হয়েছে!"}),ss())}catch(c){console.error("Failed to submit exam",c);const m=((d=(n=c.response)==null?void 0:n.data)==null?void 0:d.message)||"পরীক্ষা সংরক্ষণ করতে সমস্যা হয়েছে";V({type:"error",message:m})}finally{et(!1)}},ja=async t=>{var a,n,d,c,m,i,I,j;if(Ye(t),vt(""),Nt(""),wt([]),dt({}),K([]),ft(null),He(""),Xt("all"),Dt(""),r("all"),B(""),ae([]),it(new Set),$e){st(!0);try{const b={examId:t._id};Pt&&Vt&&(b.studentId=Vt);const x=await ne.get("/exams/student-results",{params:b});if((a=x.data)!=null&&a.success&&x.data.data){ft(x.data.data);const f=(n=x.data.data.results)==null?void 0:n[0];K((f==null?void 0:f.subjects)||[])}else{const f=await ne.get("/exams/marks",{params:{exam:t._id,...Pt&&Vt?{student:Vt}:{}}});K(((c=(d=f.data)==null?void 0:d.data)==null?void 0:c.marks)||[])}}catch(b){console.error("Failed to load student detailed results",b);try{const x=await ne.get("/exams/marks",{params:{exam:t._id,...Pt&&Vt?{student:Vt}:{}}});K(((i=(m=x.data)==null?void 0:m.data)==null?void 0:i.marks)||[])}catch{}}finally{st(!1)}return}const s=((I=t.classLevel)==null?void 0:I._id)||(typeof t.classLevel=="string"?t.classLevel:null);if(s)try{const b=await ne.get(`/students/subjects?classLevel=${s}`);if(b.data.success){let S=b.data.data.subjects||[];if(t.examCategory==="monthly_test"&&Array.isArray(t.selectedSubjects)&&t.selectedSubjects.length>0){const z=t.selectedSubjects.map(P=>String(typeof P=="object"?P._id:P));S=S.filter(P=>z.includes(String(P._id)))}pt(S)}const x=await ne.get(`/students/sections?classLevel=${s}`);x.data.success&&Wt(x.data.data.sections||[]);const f=await ne.get("/students",{params:{classLevel:s,limit:300}});if(f.data.success){const S=f.data.data;let z=Array.isArray(S)?S:(S==null?void 0:S.students)||[];if(z.length===0){const ie=(j=(await ne.get("/students",{params:{limit:500}})).data)==null?void 0:j.data;z=Array.isArray(ie)?ie:(ie==null?void 0:ie.students)||[]}z.sort((P,ie)=>{var we,Ie;return It(((we=P.currentEnrollment)==null?void 0:we.rollNumber)||P.roll)-It(((Ie=ie.currentEnrollment)==null?void 0:Ie.rollNumber)||ie.roll)}),os(z)}}catch(b){console.error("Failed to fetch subjects/sections for mark entry",b)}},Fn=async t=>{var n,d,c;const s=t||y;if(!s)return;const a=((n=s.classLevel)==null?void 0:n._id)||(typeof s.classLevel=="string"?s.classLevel:null);try{const m={limit:300};a&&(m.classLevel=a);const i=await ne.get("/students",{params:m});if((d=i.data)!=null&&d.success){const I=i.data.data;let j=Array.isArray(I)?I:(I==null?void 0:I.students)||[];if(j.length===0&&a){const x=(c=(await ne.get("/students",{params:{limit:500}})).data)==null?void 0:c.data;j=Array.isArray(x)?x:(x==null?void 0:x.students)||[]}j.sort((b,x)=>{var f,S;return It(((f=b.currentEnrollment)==null?void 0:f.rollNumber)||b.roll)-It(((S=x.currentEnrollment)==null?void 0:S.rollNumber)||x.roll)}),os(j)}}catch(m){console.warn("Failed to load class students:",m)}},Ks=async t=>{var n,d;const a=ls(t||zt);if(!a||!String(a).trim()){V({type:"error",message:"অনুগ্রহ করে শিক্ষার্থীর আইডি লিখুন বা নির্বাচন করুন"});return}Yt(!0),ft(null);try{const c=await ne.get(`/exams/student-results/${encodeURIComponent(String(a).trim())}`,{params:{examId:y==null?void 0:y._id}});c.data.success&&ft(c.data.data)}catch(c){console.error("Failed to load student result",c);const m=((d=(n=c.response)==null?void 0:n.data)==null?void 0:d.message)||"শিক্ষার্থীর ফলাফল পাওয়া যায়নি";V({type:"error",message:m})}finally{Yt(!1)}},Fs=async(t,s)=>{const a=t!==void 0?t:Ct,n=s!==void 0?s:Ht;if(!a){V({type:"error",message:"অনুগ্রহ করে বিষয় নির্বাচন করুন"});return}Ge(!0);try{const d={exam:y==null?void 0:y._id,subject:a},c=await ne.get("/exams/marks",{params:d});if(c.data.success){let m=c.data.data.marks||[];n&&n!=="all"&&(m=m.filter(I=>{var x,f,S,z;const j=(x=I.student)==null?void 0:x.currentEnrollment,b=typeof(j==null?void 0:j.section)=="object"?((f=j==null?void 0:j.section)==null?void 0:f.name)||((S=j==null?void 0:j.section)==null?void 0:S._id):(j==null?void 0:j.section)||((z=I.student)==null?void 0:z.section);return String(b||"")===String(n)})),ae(m);const i=new Set(m.map(I=>{var j;return String(((j=I.student)==null?void 0:j._id)||I._id)}));if(it(i),re.length===0&&m.length>0){const I={};m.forEach(b=>{b.subject&&typeof b.subject=="object"&&b.subject._id&&(I[b.subject._id]=b.subject)});const j=Object.values(I);j.length>0&&pt(j)}}}catch(d){console.error("Failed to load subject marks",d),V({type:"error",message:"বিষয়ের ফলাফল লোড করতে সমস্যা হয়েছে"})}finally{Ge(!1)}},Js=t=>{const s=t.map(d=>{var c;return String(((c=d.student)==null?void 0:c._id)||d._id)}),a=s.length>0&&s.every(d=>ve.has(d)),n=new Set(ve);a?s.forEach(d=>n.delete(d)):s.forEach(d=>n.add(d)),it(n)},va=t=>{const s=new Set(ve),a=String(t);s.has(a)?s.delete(a):s.add(a),it(s)},ea=()=>{var I;if(!Ne||!Ne.results||Ne.results.length===0){V({type:"error",message:"প্রিন্ট করার মতো কোনো ফলাফল নেই"});return}const t=Ne.student||{},s=Ne.results[0]||{},a=new Date().toLocaleDateString("bn-BD",{day:"numeric",month:"long",year:"numeric"}),n=t.branch&&!/^[0-9a-fA-F-]{20,40}$/.test(t.branch)?t.branch:"",d=t.department||"";let c="—";n&&d?c=`${n} (${d})`:n?c=n:d&&(c=d);const m=`
<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <title>একাডেমিক ফলাফল ও নম্বরপত্র — ${t.name||""}</title>
  ${_s("portrait")}
  <style>
    @page { size: A4 portrait; margin: 8mm 10mm !important; }
    .student-badge-card { display: flex; gap: 12px; margin: 8px 0; align-items: stretch; }
    .student-info-grid { flex: 1; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 6px; padding: 6px 12px; font-size: 11px; display: grid; grid-template-columns: repeat(2, 1fr); gap: 3px 12px; }
    .grading-legend-box { width: 220px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 6px; padding: 4px 6px; font-size: 9px; }
    .grading-legend-title { font-weight: 700; text-align: center; color: #0f766e; border-bottom: 1px solid #e2e8f0; padding-bottom: 2px; margin-bottom: 2px; }
    .grading-legend-table { width: 100%; border-collapse: collapse; margin: 0; font-size: 8.5px; }
    .grading-legend-table th, .grading-legend-table td { padding: 1px 3px; border: 1px solid #e2e8f0; text-align: center; }
    .grading-legend-table th { background: #f1f5f9; font-weight: 700; }
    table.marks-table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 11px; }
    table.marks-table th, table.marks-table td { border: 1px solid #cbd5e1; padding: 4px 6px; text-align: left; }
    table.marks-table th { background: #0f766e; color: #fff; font-weight: 700; text-align: center; }
    .text-center { text-align: center; }
    .text-right { text-align: right; }
    .font-bold { font-weight: 700; }
    .summary-box { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; margin-top: 8px; padding: 6px 10px; background: #f8fafc; border-radius: 6px; border: 1px solid #cbd5e1; font-size: 11px; text-align: center; }
    .summary-item { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 4px; padding: 4px; }
    .summary-item-label { font-size: 9.5px; color: #64748b; margin-bottom: 2px; }
    .summary-item-val { font-weight: 700; font-size: 12px; color: #0f766e; }
    .print-footer-signatures { padding-top: 14px !important; margin-top: auto !important; }
    .sig-line { font-size: 11px !important; padding-top: 3px !important; }
    .sig-sub { font-size: 9.5px !important; }
  </style>
</head>
<body>
  <div class="print-sheet-container">
    <div class="print-content-layer">
      ${$s({title:"একাডেমিক ফলাফল ও নম্বরপত্র (Student Marksheet)",orientation:"portrait",metaLeft:"<strong>পরীক্ষা:</strong> "+(s.examName||(y==null?void 0:y.name)||""),metaRight:"<strong>তারিখ:</strong> "+a})}

      <div class="student-badge-card">
        <div class="student-info-grid">
          <div><strong>শিক্ষার্থীর নাম:</strong> ${t.name||"—"}</div>
          <div><strong>শিক্ষার্থী আইডি:</strong> ${t.studentId||"—"}</div>
          <div><strong>শ্রেণি:</strong> ${t.className||((I=y==null?void 0:y.classLevel)==null?void 0:I.name)||"—"}</div>
          <div><strong>রোল নম্বর:</strong> ${t.rollNumber||"—"}</div>
          <div><strong>শাখা / বিভাগ:</strong> ${c}</div>
          <div><strong>সেকশন:</strong> ${t.section||"—"}</div>
        </div>

        <div class="grading-legend-box">
          <div class="grading-legend-title">গ্রেডিং স্কেল নির্দেশিকা</div>
          <table class="grading-legend-table">
            <thead>
              <tr>
                <th>নম্বর সীমা</th>
                <th>গ্রেড</th>
                <th>পয়েন্ট</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>৮০-১০০%</td><td style="font-weight:bold; color:#059669;">A+</td><td>৫.০</td></tr>
              <tr><td>৭০-৭৯%</td><td style="font-weight:bold; color:#059669;">A</td><td>৪.০</td></tr>
              <tr><td>৬০-৬৯%</td><td style="font-weight:bold; color:#0284c7;">A-</td><td>৩.৫</td></tr>
              <tr><td>৫০-৫৯%</td><td style="font-weight:bold; color:#d97706;">B</td><td>৩.০</td></tr>
              <tr><td>৪০-৪৯%</td><td style="font-weight:bold; color:#ea580c;">C</td><td>২.০</td></tr>
              <tr><td>৩৩-৩৯%</td><td style="font-weight:bold; color:#d97706;">D</td><td>১.০</td></tr>
              <tr><td>০০-৩২%</td><td style="font-weight:bold; color:#dc2626;">F</td><td>০.০</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <table class="marks-table">
        <thead>
          <tr>
            <th style="width: 36px;">ক্রমিক</th>
            <th>বিষয়ের নাম</th>
            <th style="width: 65px;">কোড</th>
            <th style="width: 65px;">পূর্ণমান</th>
            <th style="width: 80px;">প্রাপ্ত নম্বর</th>
            <th style="width: 60px;">শতকরা</th>
            <th style="width: 55px;">গ্রেড</th>
            <th style="width: 55px;">জিপিএ</th>
            <th style="width: 65px;">ফলাফল</th>
          </tr>
        </thead>
        <tbody>
          ${(s.subjects||[]).map((j,b)=>`
            <tr>
              <td class="text-center">${b+1}</td>
              <td class="font-bold">${j.subjectName}</td>
              <td class="text-center">${j.subjectCode||"—"}</td>
              <td class="text-center">${j.totalMarks}</td>
              <td class="text-center font-bold" style="color: #0f766e;">${j.marksObtained}</td>
              <td class="text-center">${j.percentage}%</td>
              <td class="text-center font-bold">${j.grade}</td>
              <td class="text-center">${(j.gradePoint??0).toFixed(1)}</td>
              <td class="text-center font-bold" style="color: ${j.isPassed?"#059669":"#dc2626"};">${j.isPassed?"উত্তীর্ণ":"অনুত্তীর্ণ"}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      <div class="summary-box">
        <div class="summary-item">
          <div class="summary-item-label">মোট পূর্ণমান</div>
          <div class="summary-item-val">${s.totalMaxMarks}</div>
        </div>
        <div class="summary-item">
          <div class="summary-item-label">প্রাপ্ত নম্বর</div>
          <div class="summary-item-val">${s.totalObtained}</div>
        </div>
        <div class="summary-item">
          <div class="summary-item-label">শতকরা (%)</div>
          <div class="summary-item-val">${s.overallPercentage}%</div>
        </div>
        <div class="summary-item">
          <div class="summary-item-label">চূড়ান্ত গ্রেড</div>
          <div class="summary-item-val" style="color: ${s.overallGrade==="F"?"#dc2626":"#059669"};">${s.overallGrade}</div>
        </div>
        <div class="summary-item">
          <div class="summary-item-label">জিপিএ (GPA)</div>
          <div class="summary-item-val">${(s.gpa??0).toFixed(2)}</div>
        </div>
        <div class="summary-item">
          <div class="summary-item-label">মেধা স্থান</div>
          <div class="summary-item-val">${s.position?s.position+" তম":"—"}</div>
        </div>
      </div>

      ${Ws(fe)}
    </div>
  </div>
  <script>
    window.addEventListener('DOMContentLoaded', () => {
      setTimeout(() => { window.print(); }, 400);
    });
  <\/script>
</body>
</html>
    `,i=window.open("","_blank");i&&(i.document.write(m),i.document.close())},Na=t=>{var d,c,m,i,I,j,b;if(!t||!t.results||t.results.length===0)return e.jsxs("div",{className:"card empty-state",children:[e.jsx(xs,{size:48,style:{opacity:.3,color:"var(--warning)"}}),e.jsx("div",{className:"empty-state-title mt-16",children:"এই পরীক্ষার জন্য কোনো ফলাফল পাওয়া যায়নি"}),e.jsx("p",{className:"text-muted text-sm mt-8",children:"এখনও এই পরীক্ষার কোনো বিষয়ের নম্বর এন্ট্রি বা প্রকাশ করা হয়নি।"})]});const s=t.student||{},a=t.results[0]||{},n=t.annualCumulative;return e.jsxs("div",{className:"animate-slide-up",children:[e.jsx("div",{className:"card mb-20",style:{padding:"20px",background:"linear-gradient(135deg, rgba(15, 118, 110, 0.08) 0%, rgba(13, 148, 136, 0.12) 100%)",border:"1px solid rgba(15, 118, 110, 0.25)",borderRadius:"14px"},children:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"16px"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"16px"},children:[e.jsx("div",{style:{width:"56px",height:"56px",borderRadius:"50%",background:"var(--primary, #0f766e)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.4rem",fontWeight:700,overflow:"hidden"},children:s.avatar?e.jsx("img",{src:s.avatar,alt:s.name,style:{width:"100%",height:"100%",objectFit:"cover"}}):s.name?s.name.charAt(0):"S"}),e.jsxs("div",{children:[e.jsx("h2",{style:{margin:0,fontSize:"1.35rem",fontWeight:700,color:"var(--text-primary)"},children:s.name}),e.jsxs("div",{style:{display:"flex",gap:"12px",flexWrap:"wrap",marginTop:"6px",fontSize:"0.86rem",color:"var(--text-muted)"},children:[e.jsxs("span",{children:[e.jsx("strong",{children:"আইডি:"})," ",s.studentId||"—"]}),e.jsx("span",{children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"শ্রেণি:"})," ",s.className||((d=y==null?void 0:y.classLevel)==null?void 0:d.name)||"—"]}),e.jsx("span",{children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"রোল:"})," ",s.rollNumber||"—"]}),s.section&&e.jsxs("span",{children:["• ",e.jsx("strong",{children:"সেকশন:"})," ",s.section]}),s.branch&&!/^[0-9a-fA-F-]{20,40}$/.test(s.branch)&&e.jsxs("span",{children:["• ",e.jsx("strong",{children:"শাখা:"})," ",s.branch]}),s.department&&e.jsxs("span",{children:["• ",e.jsx("strong",{children:"বিভাগ:"})," ",s.department]})]})]})]}),e.jsxs("div",{style:{display:"flex",gap:"12px",alignItems:"center",flexWrap:"wrap"},children:[e.jsxs("button",{type:"button",className:"btn btn-secondary no-print",onClick:ea,style:{display:"inline-flex",alignItems:"center",gap:"6px"},children:[e.jsx(jt,{size:16}),e.jsx("span",{children:"মার্কশিট প্রিন্ট / ডাউনলোড"})]}),e.jsx("div",{style:{padding:"8px 14px",borderRadius:"10px",background:a.isPassed?"rgba(16, 185, 129, 0.15)":"rgba(239, 68, 68, 0.15)",color:a.isPassed?"#059669":"#dc2626",fontWeight:700,fontSize:"0.95rem",textAlign:"center"},children:a.isPassed?"✓ উত্তীর্ণ (PASSED)":"✗ অনুত্তীর্ণ (FAILED)"}),a.position&&e.jsxs("div",{style:{padding:"8px 14px",borderRadius:"10px",background:"linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",color:"#b45309",fontWeight:800,fontSize:"1rem",boxShadow:"0 2px 8px rgba(245, 158, 11, 0.2)"},children:["🥇 ",a.position," তম স্থান"]})]})]})}),e.jsxs("div",{className:"grid grid-4 mb-20",style:{gap:"12px"},children:[e.jsxs("div",{className:"card text-center",style:{padding:"14px"},children:[e.jsx("div",{className:"text-muted text-xs",children:"মোট প্রাপ্ত নম্বর"}),e.jsxs("div",{className:"font-bold text-lg",style:{color:"var(--primary, #0f766e)"},children:[a.totalObtained," / ",a.totalMaxMarks]})]}),e.jsxs("div",{className:"card text-center",style:{padding:"14px"},children:[e.jsx("div",{className:"text-muted text-xs",children:"সার্বিক শতকরা হার"}),e.jsxs("div",{className:"font-bold text-lg",style:{color:"#0284c7"},children:[a.overallPercentage,"%"]})]}),e.jsxs("div",{className:"card text-center",style:{padding:"14px"},children:[e.jsx("div",{className:"text-muted text-xs",children:"চূড়ান্ত গ্রেড"}),e.jsx("div",{className:"font-bold text-lg",style:{color:a.overallGrade==="F"?"#dc2626":"#059669"},children:a.overallGrade})]}),e.jsxs("div",{className:"card text-center",style:{padding:"14px"},children:[e.jsx("div",{className:"text-muted text-xs",children:"জিপিএ (GPA)"}),e.jsx("div",{className:"font-bold text-lg",style:{color:"#7c3aed"},children:(a.gpa??0).toFixed(2)})]})]}),e.jsx("div",{className:"card table-container",style:{padding:0},children:e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"mobile-cards exam-subject-result-cards",style:{padding:0},children:a.subjects.map((x,f)=>e.jsxs("div",{className:"mobile-card-item",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"6px"},children:[e.jsxs("div",{style:{minWidth:0},children:[e.jsx("h4",{className:"mobile-card-name",children:x.subjectName}),e.jsxs("div",{className:"mobile-card-sub",children:["কোড: ",x.subjectCode||"—"]})]}),e.jsx("span",{className:`badge ${x.isPassed?"badge-active":"badge-danger"}`,style:{fontSize:"0.7rem",padding:"2px 8px",flexShrink:0},children:x.isPassed?"উত্তীর্ণ":"অনুত্তীর্ণ"})]}),e.jsxs("div",{className:"mobile-info-grid",style:{gridTemplateColumns:"repeat(3, 1fr)"},children:[e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"প্রাপ্ত / পূর্ণমান"}),e.jsxs("span",{className:"val",children:[x.marksObtained!==null&&typeof x.marksObtained=="object"?x.marksObtained.marksObtained:x.marksObtained," / ",x.totalMarks]})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"শতকরা"}),e.jsxs("span",{className:"val",children:[x.percentage,"%"]})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"গ্রেড / জিপিএ"}),e.jsxs("span",{className:"val",children:[x.grade," / ",(x.gradePoint??0).toFixed(1)]})]})]})]},x.markId||f))}),e.jsx("div",{className:"desktop-table-view",children:e.jsxs("table",{className:"table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:{width:"50px",textAlign:"center"},children:"ক্রমিক"}),e.jsx("th",{children:"বিষয়ের নাম"}),e.jsx("th",{style:{width:"90px",textAlign:"center"},children:"কোড"}),e.jsx("th",{style:{width:"100px",textAlign:"center"},children:"পূর্ণমান"}),e.jsx("th",{style:{width:"120px",textAlign:"center"},children:"প্রাপ্ত নম্বর"}),e.jsx("th",{style:{width:"90px",textAlign:"center"},children:"শতকরা"}),e.jsx("th",{style:{width:"90px",textAlign:"center"},children:"গ্রেড"}),e.jsx("th",{style:{width:"90px",textAlign:"center"},children:"জিপিএ"}),e.jsx("th",{style:{width:"110px",textAlign:"center"},children:"ফলাফল"})]})}),e.jsx("tbody",{children:a.subjects.map((x,f)=>e.jsxs("tr",{children:[e.jsx("td",{style:{textAlign:"center",fontFamily:"Inter"},children:f+1}),e.jsx("td",{className:"font-semibold",children:x.subjectName}),e.jsx("td",{style:{textAlign:"center",fontFamily:"Inter",fontSize:"0.85rem"},children:x.subjectCode||"—"}),e.jsx("td",{style:{textAlign:"center",fontFamily:"Inter"},children:x.totalMarks}),e.jsx("td",{style:{textAlign:"center",fontFamily:"Inter",fontWeight:700,color:"var(--primary, #0f766e)",fontSize:"1rem"},children:x.marksObtained!==null&&typeof x.marksObtained=="object"?x.marksObtained.marksObtained:x.marksObtained}),e.jsxs("td",{style:{textAlign:"center",fontFamily:"Inter",fontWeight:600},children:[x.percentage,"%"]}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("span",{className:`badge ${as(x.grade)}`,style:{minWidth:"40px",justifyContent:"center"},children:x.grade})}),e.jsx("td",{style:{textAlign:"center",fontFamily:"Inter",fontWeight:600},children:(x.gradePoint??0).toFixed(1)}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("span",{className:`badge ${x.isPassed?"badge-active":"badge-danger"}`,children:x.isPassed?"উত্তীর্ণ":"অনুত্তীর্ণ"})})]},x.markId||f))})]})})]})}),n&&e.jsxs("div",{className:"card mt-20",style:{padding:"16px",background:"var(--bg-secondary)",border:"1px solid var(--border-color)"},children:[e.jsx("h3",{style:{fontSize:"1rem",fontWeight:700,marginBottom:"10px",color:"var(--text-primary)"},children:"🏆 বার্ষিক সমন্বিত সারসংক্ষেপ (Cumulative Summary)"}),e.jsxs("div",{style:{display:"flex",gap:"16px",flexWrap:"wrap",fontSize:"0.85rem"},children:[e.jsxs("div",{children:[e.jsx("strong",{children:"১ম সাময়িক:"})," ",((c=n.term1)==null?void 0:c.obtained)||0," / ",((m=n.term1)==null?void 0:m.max)||0]}),e.jsxs("div",{children:[e.jsx("strong",{children:"২য় সাময়িক:"})," ",((i=n.term2)==null?void 0:i.obtained)||0," / ",((I=n.term2)==null?void 0:I.max)||0]}),e.jsxs("div",{children:[e.jsx("strong",{children:"৩য় সাময়িক:"})," ",((j=n.term3)==null?void 0:j.obtained)||0," / ",((b=n.term3)==null?void 0:b.max)||0]}),e.jsxs("div",{children:[e.jsx("strong",{children:"সর্বমোট:"})," ",n.grandTotalObtained," / ",n.grandTotalMaxMarks," (",n.overallPercentage,"%)"]}),e.jsxs("div",{children:[e.jsx("strong",{children:"বার্ষিক মেধা স্থান:"})," ",e.jsx("span",{style:{color:"#b45309",fontWeight:700},children:n.rankText})]})]})]})]})},wa=t=>{var x;const s=(t||ge).filter(f=>{var S;return ve.has(String(((S=f.student)==null?void 0:S._id)||f._id))});if(s.length===0){V({type:"error",message:"প্রিন্ট করার জন্য অন্তত একজন শিক্ষার্থী নির্বাচন (টিকমার্ক) করুন"});return}const a=re.find(f=>f._id===Ct),n=(a==null?void 0:a.name)||"বিষয়",d=Number(a==null?void 0:a.totalMarks)||100,c=new Date().toLocaleDateString("bn-BD",{day:"numeric",month:"long",year:"numeric"}),m=s.length,i=s.filter(f=>{const S=Number(f.marksObtained)||0;return(d>0?S/d*100:S)>=33}).length,I=m>0?Math.round(i/m*100):0,j=`
<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <title>বিষয়ভিত্তিক ফলাফল — ${n}</title>
  ${_s("portrait")}
  <style>
    @page { size: A4 portrait; margin: 8mm 10mm !important; }
    .stats-strip { display: flex; justify-content: space-between; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 6px; padding: 6px 12px; margin: 8px 0; font-size: 11px; }
    table.compact-table { width: 100%; border-collapse: collapse; margin-top: 6px; font-size: 10.5px; }
    table.compact-table th, table.compact-table td { border: 1px solid #cbd5e1; padding: 3px 5px; text-align: left; }
    table.compact-table th { background: #0f766e; color: #fff; font-weight: 700; text-align: center; }
    .text-center { text-align: center; }
    .text-right { text-align: right; }
    .font-bold { font-weight: 700; }
    .print-footer-signatures { padding-top: 14px !important; margin-top: auto !important; }
    .sig-line { font-size: 11px !important; padding-top: 3px !important; }
    .sig-sub { font-size: 9.5px !important; }
  </style>
</head>
<body>
  <div class="print-sheet-container">
    <div class="print-content-layer">
      ${$s({title:"বিষয়ভিত্তিক ফলাফল বিবরণী — "+n,orientation:"portrait",metaLeft:"<strong>শ্রেণি:</strong> "+(((x=y==null?void 0:y.classLevel)==null?void 0:x.name)||"")+" | <strong>পূর্ণমান:</strong> "+d+" | <strong>পরীক্ষা:</strong> "+((y==null?void 0:y.name)||""),metaRight:"<strong>তারিখ:</strong> "+c})}

      <div class="stats-strip">
        <div><strong>মোট পরীক্ষার্থী:</strong> ${m} জন</div>
        <div><strong>উত্তীর্ণ:</strong> ${i} জন</div>
        <div><strong>অনুত্তীর্ণ:</strong> ${m-i} জন</div>
        <div><strong>পাসের হার:</strong> ${I}%</div>
      </div>

      <table class="compact-table">
        <thead>
          <tr>
            <th style="width: 36px;">ক্রমিক</th>
            <th style="width: 50px;">রোল</th>
            <th>শিক্ষার্থীর নাম</th>
            <th style="width: 80px;">আইডি</th>
            <th style="width: 60px;">সেকশন</th>
            <th style="width: 85px;">প্রাপ্ত নম্বর</th>
            <th style="width: 55px;">শতকরা</th>
            <th style="width: 50px;">গ্রেড</th>
            <th style="width: 65px;">ফলাফল</th>
          </tr>
        </thead>
        <tbody>
          ${s.map((f,S)=>{var Re,_,k,te,G,he,L,We,Pe,Oe,Fe,_t,Ot,nt,yt,ns,fs,on,cn,pn,mn;const z=Number(f.marksObtained)||0,P=d>0?Math.round(z/d*100):z,ie=Et(z,d),we=P>=33,Ie=((Re=f.student)==null?void 0:Re.fullName)||((k=(_=f.student)==null?void 0:_.user)==null?void 0:k.fullName)||`${((G=(te=f.student)==null?void 0:te.user)==null?void 0:G.firstName)||""} ${((L=(he=f.student)==null?void 0:he.user)==null?void 0:L.lastName)||""}`.trim()||"—",Ue=((Pe=(We=f.student)==null?void 0:We.currentEnrollment)==null?void 0:Pe.rollNumber)||((Oe=f.student)==null?void 0:Oe.roll)||"—",Qe=((Fe=f.student)==null?void 0:Fe.studentId)||"—",ke=typeof((Ot=(_t=f.student)==null?void 0:_t.currentEnrollment)==null?void 0:Ot.section)=="object"?((ns=(yt=(nt=f.student)==null?void 0:nt.currentEnrollment)==null?void 0:yt.section)==null?void 0:ns.name)||((cn=(on=(fs=f.student)==null?void 0:fs.currentEnrollment)==null?void 0:on.section)==null?void 0:cn._id):((mn=(pn=f.student)==null?void 0:pn.currentEnrollment)==null?void 0:mn.section)||"—";return`
              <tr>
                <td class="text-center">${S+1}</td>
                <td class="text-center font-bold">${Ue}</td>
                <td class="font-bold">${Ie}</td>
                <td class="text-center">${Qe}</td>
                <td class="text-center">${ke}</td>
                <td class="text-center font-bold" style="color: #0f766e;">${z} / ${d}</td>
                <td class="text-center font-bold">${P}%</td>
                <td class="text-center font-bold">${ie}</td>
                <td class="text-center font-bold" style="color: ${we?"#059669":"#dc2626"};">${we?"উত্তীর্ণ":"অনুত্তীর্ণ"}</td>
              </tr>
            `}).join("")}
        </tbody>
      </table>

      ${Ws(fe)}
    </div>
  </div>
  <script>
    window.addEventListener('DOMContentLoaded', () => {
      setTimeout(() => { window.print(); }, 400);
    });
  <\/script>
</body>
</html>
    `,b=window.open("","_blank");b&&(b.document.write(j),b.document.close())},ta=()=>{var f;if(!be||be.length===0){V({type:"error",message:'প্রিন্ট করার জন্য অনুগ্রহ করে বিষয় ও সেকশন নির্বাচন করে "লোড করুন" বাটনে ক্লিক করুন।'});return}const t=re.find(S=>S._id===W),s=W==="all",a=s?"সকল বিষয়":(t==null?void 0:t.name)||"বিষয়",n=s?100:Number(t==null?void 0:t.totalMarks)||100,d=new Date().toLocaleDateString("bn-BD",{day:"numeric",month:"long",year:"numeric"}),c=Be==="all"?"সকল সেকশন":`সেকশন ${Be}`,m=be.filter(S=>{const z=pe[S._id];return z!==void 0&&z!==""&&!isNaN(z)}).length,i=be.filter(S=>{const z=pe[S._id];return z===void 0||z===""||isNaN(z)?!1:(n>0?Number(z)/n*100:Number(z))>=33}).length,I=m>0?Math.round(i/m*100):0,j=[...be].sort((S,z)=>{var P,ie;return It(((P=S.currentEnrollment)==null?void 0:P.rollNumber)||S.roll)-It(((ie=z.currentEnrollment)==null?void 0:ie.rollNumber)||z.roll)}),b=`
<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <title>নম্বর বিবরণী শিট — ${a} (${(y==null?void 0:y.name)||""})</title>
  ${_s("portrait")}
  <style>
    @page { size: A4 portrait; margin: 8mm 10mm !important; }
    .stats-strip { display: flex; justify-content: space-between; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 6px; padding: 6px 12px; margin: 8px 0; font-size: 11px; }
    table.compact-table { width: 100%; border-collapse: collapse; margin-top: 6px; font-size: 10.5px; }
    table.compact-table th, table.compact-table td { border: 1px solid #cbd5e1; padding: 3px 5px; text-align: left; }
    table.compact-table th { background: #0f766e; color: #fff; font-weight: 700; text-align: center; }
    .text-center { text-align: center; }
    .text-right { text-align: right; }
    .font-bold { font-weight: 700; }
    .print-footer-signatures { padding-top: 14px !important; margin-top: auto !important; }
    .sig-line { font-size: 11px !important; padding-top: 3px !important; }
    .sig-sub { font-size: 9.5px !important; }
  </style>
</head>
<body>
  <div class="print-sheet-container">
    <div class="print-content-layer">
      ${$s({title:"নম্বর বিবরণী শিট (Mark Sheet) — "+a,orientation:"portrait",metaLeft:"<strong>পরীক্ষা:</strong> "+((y==null?void 0:y.name)||"")+" | <strong>শ্রেণি:</strong> "+(((f=y==null?void 0:y.classLevel)==null?void 0:f.name)||"")+" | <strong>"+(s?"":"পূর্ণমান: "+n+" | ")+"সেকশন:</strong> "+c,metaRight:"<strong>তারিখ:</strong> "+d})}

      ${s?"":`
        <div class="stats-strip">
          <div><strong>মোট শিক্ষার্থী:</strong> ${be.length} জন</div>
          <div><strong>পরীক্ষার্থী (উপস্থিত):</strong> ${m} জন</div>
          <div><strong>উত্তীর্ণ:</strong> ${i} জন</div>
          <div><strong>অনুত্তীর্ণ / অনুপস্থিত:</strong> ${be.length-i} জন</div>
          <div><strong>পাসের হার:</strong> ${I}%</div>
        </div>
      `}

      <table class="compact-table">
        <thead>
          <tr>
            <th style="width: 36px;">ক্রমিক</th>
            <th style="width: 50px;">রোল</th>
            <th>শিক্ষার্থীর নাম</th>
            <th style="width: 80px;">আইডি</th>
            <th style="width: 60px;">সেকশন</th>
            ${s?`
              <th>বিষয়ভিত্তিক নম্বর ও গ্রেড</th>
            `:`
              <th style="width: 85px;">প্রাপ্ত নম্বর</th>
              <th style="width: 55px;">শতকরা</th>
              <th style="width: 50px;">গ্রেড</th>
              <th style="width: 65px;">ফলাফল</th>
            `}
          </tr>
        </thead>
        <tbody>
          ${j.map((S,z)=>{var G,he,L,We,Pe,Oe,Fe,_t,Ot,nt;const P=S._id,ie=((G=S.currentEnrollment)==null?void 0:G.rollNumber)||S.roll||"—",we=((he=S.user)==null?void 0:he.fullName)||`${((L=S.user)==null?void 0:L.firstName)||""} ${((We=S.user)==null?void 0:We.lastName)||""}`.trim()||"—",Ie=S.studentId||"—",Ue=typeof((Pe=S.currentEnrollment)==null?void 0:Pe.section)=="object"?((Fe=(Oe=S.currentEnrollment)==null?void 0:Oe.section)==null?void 0:Fe.name)||((Ot=(_t=S.currentEnrollment)==null?void 0:_t.section)==null?void 0:Ot._id):((nt=S.currentEnrollment)==null?void 0:nt.section)||S.section||Be;if(s){const yt=Array.isArray(pe[P])?pe[P]:[],ns=yt.length>0?yt.map(fs=>fs.subjectName+": "+fs.marksObtained+" ("+fs.grade+")").join(" | "):"কোনো নম্বর পাওয়া যায়নি";return`
                <tr>
                  <td class="text-center">${z+1}</td>
                  <td class="text-center font-bold">${ie}</td>
                  <td class="font-bold">${we}</td>
                  <td class="text-center">${Ie}</td>
                  <td class="text-center">${Ue}</td>
                  <td style="font-size: 10px;">${ns}</td>
                </tr>
              `}const Qe=pe[P],ke=Qe!==void 0&&Qe!==""&&!isNaN(Qe),Re=ke?Number(Qe):null,_=ke?n>0?Math.round(Re/n*100):Re:null,k=ke?Et(Re,n):"—",te=ke?_>=33:!1;return`
              <tr>
                <td class="text-center">${z+1}</td>
                <td class="text-center font-bold">${ie}</td>
                <td class="font-bold">${we}</td>
                <td class="text-center">${Ie}</td>
                <td class="text-center">${Ue}</td>
                <td class="text-center font-bold" style="color: #0f766e;">${ke?Re+" / "+n:"—"}</td>
                <td class="text-center font-bold">${ke?_+"%":"—"}</td>
                <td class="text-center font-bold">${k}</td>
                <td class="text-center font-bold" style="color: ${ke?te?"#059669":"#dc2626":"#64748b"};">
                  ${ke?te?"উত্তীর্ণ":"অনুত্তীর্ণ":"অনুপস্থিত"}
                </td>
              </tr>
            `}).join("")}
        </tbody>
      </table>

      ${Ws(fe)}
    </div>
  </div>
  <script>
    window.addEventListener('DOMContentLoaded', () => {
      setTimeout(() => { window.print(); }, 400);
    });
  <\/script>
</body>
</html>
    `,x=window.open("","_blank");x&&(x.document.write(b),x.document.close())},Dn=async()=>{if(!W||!Be){V({type:"error",message:"অনুগ্রহ করে বিষয় এবং সেকশন নির্বাচন করুন"});return}st(!0);try{const t={classLevel:y.classLevel._id,limit:100};Be!=="all"&&(t.section=Be);const a=(await ne.get("/students",{params:t})).data.data||[];a.sort((m,i)=>{var b,x;const I=It(((b=m.currentEnrollment)==null?void 0:b.rollNumber)||m.roll),j=It(((x=i.currentEnrollment)==null?void 0:x.rollNumber)||i.roll);return I-j}),wt(a);const n={exam:y._id};W!=="all"&&(n.subject=W);const c=(await ne.get("/exams/marks",{params:n})).data.data.marks||[];if(W==="all"){const m={};a.forEach(i=>{m[i._id]=[]}),c.forEach(i=>{var j,b;const I=typeof i.student=="object"?(j=i.student)==null?void 0:j._id:i.student;I&&m[I]&&m[I].push({subjectName:((b=i.subject)==null?void 0:b.name)||"অজানা বিষয়",marksObtained:i.marksObtained,grade:i.grade})}),dt(m)}else{const m={};a.forEach(i=>{m[i._id]=""}),c.forEach(i=>{var j;const I=typeof i.student=="object"?(j=i.student)==null?void 0:j._id:i.student;I&&(m[I]=i.marksObtained??"")}),dt(m)}}catch(t){console.error("Failed to load students for marks entry",t),V({type:"error",message:"শিক্ষার্থী তালিকা লোড করতে সমস্যা হয়েছে"})}finally{st(!1)}},Ss=async(t=g,s=y)=>{var d,c,m,i,I,j,b,x;const a=s||y;if(!a)return;const n=((d=a.classLevel)==null?void 0:d._id)||(typeof a.classLevel=="string"?a.classLevel:null);ot(!0);try{if($e){const _=await ne.get(`/exams/${a._id}/rankings`);if(_.data.success&&_.data.data){const{rankings:k=[],evaluatedSubjects:te=[]}=_.data.data;kt(te);const he=(t&&t!=="all"?k.filter(L=>String(L.section||"")===String(t)):k).map((L,We)=>{const Pe={_id:L.studentId,studentId:L.studentCode||L.studentId,user:{fullName:L.name,firstName:L.name},currentEnrollment:{rollNumber:L.rollNumber,section:L.section}},Oe={};L.subjectMarks&&Object.keys(L.subjectMarks).forEach(Ot=>{const nt=L.subjectMarks[Ot],yt=nt!==null&&typeof nt=="object"?nt.marksObtained:nt,ns=nt!==null&&typeof nt=="object"&&nt.grade||Et(yt);Oe[Ot]={marksObtained:yt!=null&&typeof yt!="object"?yt:"",grade:ns||""}});const Fe=L.isPassed!==void 0?L.isPassed:L.grade!=="F"&&!L.isIncomplete,_t=L.gpa||(Fe&&L.percentage>=33?L.percentage>=80?"5.00":L.percentage>=70?"4.00":L.percentage>=60?"3.50":L.percentage>=50?"3.00":L.percentage>=40?"2.00":"1.00":"0.00");return{student:Pe,studentMarksObj:Oe,totalObtained:L.totalObtained,totalFullMarks:L.totalMaxMarks,percentage:L.percentage,overallGrade:L.grade,gpa:_t,isPassed:Fe,subjectsCountWithMarks:Object.keys(Oe).length,rankNum:L.rank||We+1,rankText:El(L.rank||We+1),roll:It(L.rollNumber)}});ce(he);return}}const S=((m=(c=(await ne.get("/exams/marks",{params:{exam:a._id}})).data)==null?void 0:c.data)==null?void 0:m.marks)||[];let z=[];if(n)try{z=((I=(i=(await ne.get(`/students/subjects?classLevel=${n}`)).data)==null?void 0:i.data)==null?void 0:I.subjects)||[]}catch(_){console.warn("Subject fetch warning:",_)}if(a.examCategory==="monthly_test"&&Array.isArray(a.selectedSubjects)&&a.selectedSubjects.length>0){const _=a.selectedSubjects.map(k=>String(typeof k=="object"?k._id:k));z=z.filter(k=>_.includes(String(k._id)))}let P=z.filter(_=>S.some(k=>{var G,he;const te=typeof k.subject=="object"?((G=k.subject)==null?void 0:G._id)||((he=k.subject)==null?void 0:he.id):k.subject;return String(te)===String(_._id)&&k.marksObtained!==null&&k.marksObtained!==void 0&&k.marksObtained!==""}));if(P.length===0&&S.length>0){const _={};S.forEach(k=>{var G,he;const te=typeof k.subject=="object"?((G=k.subject)==null?void 0:G._id)||((he=k.subject)==null?void 0:he.id):k.subject;if(te&&k.marksObtained!==null&&k.marksObtained!==void 0&&k.marksObtained!==""){const L=typeof k.subject=="object"?k.subject.name||k.subject.code:"বিষয়",We=typeof k.subject=="object"?k.subject.code:"",Pe=typeof k.subject=="object"?k.subject.totalMarks||k.totalMarks||100:k.totalMarks||100;_[String(te)]={_id:String(te),name:L,code:We,totalMarks:Number(Pe)||100}}}),P=Object.values(_)}P.length===0&&z.length>0&&(P=z),kt(P);const ie=P.reduce((_,k)=>_+(Number(k.totalMarks)||100),0);let we=[];if(n)try{const _={classLevel:n,limit:300};t&&t!=="all"&&(_.section=t),we=((j=(await ne.get("/students",{params:_})).data)==null?void 0:j.data)||[]}catch(_){console.warn("Students fetch warning:",_)}if(we.length===0){const _={};S.forEach(k=>{k.student&&typeof k.student=="object"&&k.student._id&&(_[k.student._id]=k.student)}),we=Object.values(_)}const Ie={};S.forEach(_=>{var L,We,Pe,Oe;const k=typeof _.student=="object"?((L=_.student)==null?void 0:L._id)||((We=_.student)==null?void 0:We.id):_.student,te=typeof _.subject=="object"?((Pe=_.subject)==null?void 0:Pe._id)||((Oe=_.subject)==null?void 0:Oe.id):_.subject;if(!k||!te)return;const G=String(k),he=String(te);Ie[G]||(Ie[G]={}),Ie[G][he]={marksObtained:_.marksObtained,grade:_.grade}});const Ue=we.map(_=>{var _t;const k=Ie[_._id]||{};let te=0,G=0,he=0;P.forEach(Ot=>{const nt=k[Ot._id];if(nt&&nt.marksObtained!==null&&nt.marksObtained!==void 0&&nt.marksObtained!==""){const yt=Number(nt.marksObtained);te+=yt,G+=1;const ns=Number(Ot.totalMarks)||100;yt<ns*.33&&(he+=1)}});const L=ie>0?Number((te/ie*100).toFixed(1)):0,We=P.length>0&&G>0&&G<P.length,Pe=G>0&&he===0&&!We,Oe=Pe?Et(L):he>0?"F":We?Et(L):G>0?"F":"—";let Fe="—";return G>0&&(!Pe||L<33?Fe="0.00":L>=80?Fe="5.00":L>=70?Fe="4.00":L>=60?Fe="3.50":L>=50?Fe="3.00":L>=40?Fe="2.00":Fe="1.00"),{student:_,studentMarksObj:k,totalObtained:te,totalFullMarks:ie,subjectsCountWithMarks:G,failedCount:he,isIncomplete:We,percentage:L,isPassed:Pe,overallGrade:Oe,gpa:Fe,roll:It(((_t=_.currentEnrollment)==null?void 0:_t.rollNumber)||_.roll)}});Ue.sort((_,k)=>_.subjectsCountWithMarks===0&&k.subjectsCountWithMarks===0?_.roll-k.roll:_.subjectsCountWithMarks===0?1:k.subjectsCountWithMarks===0||_.failedCount===0&&k.failedCount>0?-1:_.failedCount>0&&k.failedCount===0?1:k.totalObtained!==_.totalObtained?k.totalObtained-_.totalObtained:_.roll-k.roll);let Qe=0,ke=null;const Re=Ue.map(_=>{if(_.subjectsCountWithMarks===0)return{..._,rankText:"অনুপস্থিত / পরীক্ষা দেয়নি",rankNum:null};ke!==null&&_.totalObtained===ke||(Qe+=1,ke=_.totalObtained);const k=Qe,te=Ue.filter(he=>he.subjectsCountWithMarks>0&&he.totalObtained===_.totalObtained).length>1;let G="";return k===1?G=te?"🥇 ১ম স্থান (যৌথ)":"🥇 ১ম স্থান":k===2?G=te?"🥈 ২য় স্থান (যৌথ)":"🥈 ২য় স্থান":k===3?G=te?"🥉 ৩য় স্থান (যৌথ)":"🥉 ৩য় স্থান":k===4?G=te?"৪র্থ (যৌথ)":"৪র্থ":k===5?G=te?"৫ম (যৌথ)":"৫ম":k===6?G=te?"৬ষ্ঠ (যৌথ)":"৬ষ্ঠ":k===7?G=te?"৭ম (যৌথ)":"৭ম":k===8?G=te?"৮ম (যৌথ)":"৮ম":k===9?G=te?"৯ম (যৌথ)":"৯ম":k===10?G=te?"১০ম (যৌথ)":"১০ম":G=te?`${k}তম (যৌথ)`:`${k}তম`,_.failedCount>0?G+=" (অনুত্তীর্ণ)":_.isIncomplete&&(G+=" (অসম্পূর্ণ)"),{..._,rankNum:k,rankText:G}});ce(Re)}catch(f){console.error("Error loading merit list:",f);const S=((x=(b=f.response)==null?void 0:b.data)==null?void 0:x.message)||f.message||"মেধা তালিকা লোড করতে সমস্যা হয়েছে";V({type:"error",message:S})}finally{ot(!1)}},zs=async(t,s="all")=>{var a,n;if(t){ye(!0);try{const d={classLevel:t};s&&s!=="all"&&(d.section=s);const c=await ne.get("/exams/annual-rankings",{params:d});c.data.success&&_e(c.data.data)}catch(d){console.error("Failed to load annual rankings",d),V({type:"error",message:((n=(a=d.response)==null?void 0:a.data)==null?void 0:n.message)||"বার্ষিক মেধা তালিকা লোড করতে সমস্যা হয়েছে"})}finally{ye(!1)}}},Hn=()=>{var n,d,c;if(!H||!H.rankings||H.rankings.length===0){V({type:"error",message:"প্রিন্ট করার মতো কোনো মেধা তালিকা নেই"});return}const t=window.open("","_blank");if(!t){alert("পপআপ ব্লক করা আছে! প্রিন্ট উইন্ডো ওপেন করতে ব্রাউজার পারমিশন দিন।");return}const s=new Date().toLocaleDateString("bn-BD",{day:"numeric",month:"long",year:"numeric"}),a=`
<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <title>বার্ষিক সমন্বিত মেধা তালিকা - ${((n=H.classLevel)==null?void 0:n.name)||""}</title>
  ${_s("landscape")}
  <style>
    @page { size: A4 landscape; margin: 8mm 10mm !important; }
    table.compact-table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 10px; }
    table.compact-table th, table.compact-table td { border: 1px solid #cbd5e1; padding: 3px 5px; text-align: left; }
    table.compact-table th { background: #0f766e; color: #fff; font-weight: 700; text-align: center; }
    .text-center { text-align: center; }
    .text-right { text-align: right; }
    .font-bold { font-weight: 700; }
    .print-footer-signatures { padding-top: 14px !important; margin-top: auto !important; }
    .sig-line { font-size: 11px !important; padding-top: 3px !important; }
    .sig-sub { font-size: 9.5px !important; }
  </style>
</head>
<body>
  <div class="print-sheet-container">
    <div class="print-content-layer">
      ${$s({title:`চূড়ান্ত বার্ষিক সমন্বিত মেধা তালিকা — ${((d=H.classLevel)==null?void 0:d.name)||""}`,orientation:"landscape",metaLeft:`<strong>শ্রেণি:</strong> ${((c=H.classLevel)==null?void 0:c.name)||""} | <strong>মোট পরীক্ষার্থী:</strong> ${H.rankings.length} জন`,metaRight:`<strong>তারিখ:</strong> ${s}`})}

      <table class="compact-table">
        <thead>
          <tr>
            <th style="width: 85px;">বার্ষিক মেধা স্থান</th>
            <th style="width: 45px;">রোল</th>
            <th>শিক্ষার্থীর নাম</th>
            <th style="width: 75px;">আইডি</th>
            <th style="width: 80px;">১ম সাময়িক</th>
            <th style="width: 80px;">২য় সাময়িক</th>
            <th style="width: 80px;">৩য় সাময়িক</th>
            <th style="width: 95px;">সর্বমোট নম্বর</th>
            <th style="width: 55px;">শতকরা</th>
            <th style="width: 50px;">গ্রেড</th>
          </tr>
        </thead>
        <tbody>
          ${H.rankings.map((m,i)=>`
            <tr>
              <td class="text-center font-bold" style="color: ${i===0?"#b45309":i===1?"#0369a1":i===2?"#b45309":"#0f172a"};">${m.rankText}</td>
              <td class="text-center font-bold">${m.rollNumber||"—"}</td>
              <td class="font-bold">${m.name}</td>
              <td class="text-center">${m.studentCode}</td>
              <td class="text-center">${m.term1Obtained} / ${m.term1Max}</td>
              <td class="text-center">${m.term2Obtained} / ${m.term2Max}</td>
              <td class="text-center">${m.term3Obtained} / ${m.term3Max}</td>
              <td class="text-center font-bold" style="color: #0f766e;">${m.grandTotalObtained} / ${m.grandTotalMaxMarks}</td>
              <td class="text-center font-bold">${m.overallPercentage}%</td>
              <td class="text-center font-bold">${m.overallGrade}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      ${Ws(fe)}
    </div>
  </div>
  <script>
    window.addEventListener('DOMContentLoaded', () => {
      setTimeout(() => { window.print(); }, 400);
    });
  <\/script>
</body>
</html>
    `;t.document.open(),t.document.write(a),t.document.close()},Cs=t=>{if(!t)return"";const s=new Date(t);return isNaN(s.getTime())?"":["রবিবার","সোমবার","মঙ্গলবার","বুধবার","বৃহস্পতিবার","শুক্রবার","শনিবার"][s.getDay()]},gs=async(t=Ve,s=Lt,a=Zt,n=!1)=>{var d,c;xt(!0);try{const m={};t&&t!=="all"&&(m.stream=t),s&&s!=="all"&&(m.exam=s),a&&a!=="all"&&(m.classLevel=a);const i=await ne.get("/exams/routines",{params:m});i.data.success&&mt(i.data.data.routines||[])}catch(m){console.error("Failed to load routines",m),n&&V({type:"error",message:((c=(d=m.response)==null?void 0:d.data)==null?void 0:c.message)||"পরীক্ষার রুটিন লোড করতে সমস্যা হয়েছে"})}finally{xt(!1)}},Is=async(t=!1,s=null)=>{xt(!0);try{const a={},n=s||Vt;Pt&&n&&(a.studentId=n);const d=await ne.get("/exams/student-routine",{params:a});d.data.success&&(Ln(d.data.data),mt(d.data.data.routines||[]))}catch(a){console.error("Failed to load student routine",a)}finally{xt(!1)}},Gn=(t=null)=>{var a,n,d,c,m,i;const s=(t==null?void 0:t.classLevel)||((a=y==null?void 0:y.classLevel)==null?void 0:a._id)||((n=q[0])==null?void 0:n._id)||"";s&&ws(s),t?(ua(t._id),Tt({title:t.title||"",exam:t.exam||"",examName:t.examName||"",classLevel:t.classLevel||"",className:t.className||"",stream:t.stream||"noorani",status:t.status||"published",instructions:t.instructions||"",schedule:Array.isArray(t.schedule)&&t.schedule.length>0?t.schedule:[{date:"",day:"",subject:"",subjectName:"",startTime:"সকাল ০৯:৩০",endTime:"দুপুর ১২:৩০",roomNo:"১০১",totalMarks:100}]})):(ua(null),Tt({title:y?`${y.name} — পরীক্ষার রুটিন`:"পরীক্ষার রুটিন",exam:(y==null?void 0:y._id)||((d=F[0])==null?void 0:d._id)||"",examName:(y==null?void 0:y.name)||((c=F[0])==null?void 0:c.name)||"",classLevel:s,className:((m=y==null?void 0:y.classLevel)==null?void 0:m.name)||((i=q[0])==null?void 0:i.name)||"",stream:"noorani",status:"published",instructions:"পরীক্ষা শুরুর ১৫ মিনিট পূর্বে নিজ নিজ আসনে উপস্থিত থাকতে হবে। প্রবেশপত্র ও প্রয়োজনীয় শিক্ষা উপকরণ সাথে রাখতে হবে।",schedule:[{date:"",day:"",subject:"",subjectName:"",startTime:"সকাল ০৯:৩০",endTime:"দুপুর ১২:৩০",roomNo:"১০১",totalMarks:100}]})),cs(!0)},Yn=()=>{if(!ee||ee.length===0){V({type:"error",message:"নির্বাচিত শ্রেণির কোনো নির্ধারিত বিষয় পাওয়া যায়নি"});return}const t=ee.map(s=>({date:"",day:"",subject:s._id,subjectName:s.name,startTime:"সকাল ০৯:৩০",endTime:"দুপুর ১২:৩০",roomNo:"১০১",totalMarks:Number(s.totalMarks)||100}));Tt(s=>({...s,schedule:t})),V({type:"success",message:`${ee.length}টি বিষয় সফলভাবে সময়সূচিতে যোগ করা হয়েছে!`})},Un=async t=>{var s,a;if(t&&t.preventDefault(),!At.title.trim()){V({type:"error",message:"রুটিনের শিরোনাম আবশ্যক"});return}Bs(!0);try{const n={...At,_id:Ns},d=await ne.post("/exams/routines",n);d.data.success&&(V({type:"success",message:d.data.message||"রুটিন সফলভাবে সংরক্ষিত হয়েছে"}),cs(!1),gs())}catch(n){console.error("Failed to save routine",n),V({type:"error",message:((a=(s=n.response)==null?void 0:s.data)==null?void 0:a.message)||"রুটিন সংরক্ষণ করতে সমস্যা হয়েছে"})}finally{Bs(!1)}},qn=async t=>{var s,a;if(window.confirm("আপনি কি নিশ্চিতভাবে এই পরীক্ষার রুটিনটি মুছে ফেলতে চান?"))try{(await ne.delete(`/exams/routines/${t}`)).data.success&&(V({type:"success",message:"রুটিন মুছে ফেলা হয়েছে"}),mt(d=>d.filter(c=>c._id!==t)))}catch(n){console.error("Failed to delete routine",n),V({type:"error",message:((a=(s=n.response)==null?void 0:s.data)==null?void 0:a.message)||"রুটিন মুছতে ব্যর্থ হয়েছে"})}},Zn=()=>{Tt(t=>({...t,schedule:[...t.schedule,{date:"",day:"",subject:"",subjectName:"",startTime:"সকাল ০৯:৩০",endTime:"দুপুর ১২:৩০",roomNo:"১০১",totalMarks:100}]}))},ka=t=>{Tt(s=>({...s,schedule:s.schedule.filter((a,n)=>n!==t)}))},Ce=(t,s,a)=>{Tt(n=>{const d=[...n.schedule],c={...d[t],[s]:a};if(s==="date"&&(c.day=Cs(a)),s==="subject"){const m=ee&&ee.find(i=>i._id===a)||re.find(i=>i._id===a);m?(c.subject=m._id,c.subjectName=m.name,c.totalMarks=Number(m.totalMarks)||100):(c.subject=a,c.subjectName=a)}return d[t]=c,{...n,schedule:d}})},Vn=(t,s={})=>{if(!t||!t.schedule||t.schedule.length===0){V({type:"error",message:"প্রিন্ট করার মতো কোনো সময়সূচি নেই"});return}const{docTitle:a,bodyHtml:n}=fl(t,$);$n({docTitle:a,bodyHtml:n,orientation:s.orientation||"portrait",copies:s.copies||1,includeHeader:s.includeHeader!==!1,fontScale:s.fontScale||1})},Qn=(t=xe,s=fe)=>{var x;const a=window.open("","_blank");if(!a){alert("পপআপ ব্লক করা আছে! প্রিন্ট উইন্ডো ওপেন করতে ব্রাউজার পারমিশন দিন।");return}const n=(y==null?void 0:y.name)||"পরীক্ষা",d=((x=y==null?void 0:y.classLevel)==null?void 0:x.name)||"সকল শ্রেণি",c=g==="all"?"সকল সেকশন":`সেকশন ${g}`,m=new Date().toLocaleDateString("bn-BD",{day:"numeric",month:"long",year:"numeric"}),i=t==="landscape";let I="";u.forEach((f,S)=>{var ke,Re,_,k;const z=f.student,P=((ke=z.currentEnrollment)==null?void 0:ke.rollNumber)||z.roll||"—",ie=((Re=z.user)==null?void 0:Re.fullName)||`${((_=z.user)==null?void 0:_.firstName)||""} ${((k=z.user)==null?void 0:k.lastName)||""}`.trim()||z.studentId||"—",we=z.studentId||"—",Ie=f.rankNum===1?"#fef3c7":f.rankNum===2?"#f1f5f9":f.rankNum===3?"#ffedd5":"transparent",Ue=f.rankNum===1?"🥇 ":f.rankNum===2?"🥈 ":f.rankNum===3?"🥉 ":"",Qe=se.map(te=>{var Oe,Fe;const G=(Fe=(Oe=f.studentMarksObj)==null?void 0:Oe[String(te._id)])==null?void 0:Fe.marksObtained,he=G!==null&&typeof G=="object"?G.marksObtained??"":G??"",L=he!=null&&he!=="",We=Number(te.totalMarks)||100;return`<td class="col-subject" style="text-align: center; font-weight: 600; ${L&&Number(he)<We*.33?"color: #dc2626; background: rgba(239, 68, 68, 0.05);":""}">${L?he:"—"}</td>`}).join("");I+=`
        <tr style="background-color: ${Ie};">
          <td class="col-serial" style="text-align: center; font-weight: bold;">${oe(S+1)}</td>
          <td class="col-student">
            <div class="student-name-text">${ie}</div>
            <div class="student-meta-text">আইডি: ${we}</div>
          </td>
          <td class="col-roll" style="text-align: center; font-weight: bold;">${P}</td>
          ${Qe}
          <td class="col-total" style="text-align: center; font-weight: bold; color: #0f766e;">
            ${f.subjectsCountWithMarks===0?"—":`${f.totalObtained} / ${f.totalFullMarks||100}`}
          </td>
          <td class="col-rank" style="text-align: center; font-weight: bold;">${Ue}${f.rankText||"—"}</td>
          <td class="col-grade" style="text-align: center; font-weight: bold; color: ${f.overallGrade==="F"?"#dc2626":"#059669"};">
            ${f.overallGrade}
          </td>
          <td class="col-gpa" style="text-align: center; font-weight: bold; color: ${f.overallGrade==="F"?"#dc2626":"#0f766e"};">
            ${f.subjectsCountWithMarks===0?"—":f.gpa||"0.00"}
          </td>
          <td class="col-percent" style="text-align: center; font-weight: 600;">${f.subjectsCountWithMarks===0?"—":`${f.percentage}%`}</td>
          <td class="col-status" style="text-align: center; font-weight: 600; color: ${f.subjectsCountWithMarks===0?"#64748b":f.isIncomplete?"#b45309":f.isPassed?"#059669":"#dc2626"};">
            ${f.subjectsCountWithMarks===0?"অনুপস্থিত":f.isIncomplete?"অসম্পূর্ণ":f.isPassed?"উত্তীর্ণ":"অনুত্তীর্ণ"}
          </td>
        </tr>
      `});const j=se.map(f=>`
      <th class="col-subject" style="text-align: center; line-height: 1.15;">
        <div class="sub-name-box">${f.name}</div>
        <div class="sub-mark-box">(${f.totalMarks||100})</div>
      </th>
    `).join(""),b=`<!DOCTYPE html>
    <html lang="bn">
    <head>
      <meta charset="UTF-8">
      <title>${n} - মেধা তালিকা ও ফলাফল</title>
      ${_s(t)}
      <style id="dynamic-page-style">
        @page { 
          size: A4 ${t}; 
          margin: ${i?"6mm 8mm":"8mm 10mm"} !important; 
        }
      </style>
      <style>
        @media print {
          .no-print { display: none !important; }
          html, body { 
            margin: 0 !important; 
            padding: 0 !important; 
            background: #fff !important; 
          }
        }
        body {
          font-family: 'Noto Sans Bengali', sans-serif;
          color: #0f172a;
          background: #f8fafc;
        }
        #raw-content {
          position: absolute;
          visibility: hidden;
          left: -9999px;
          top: -9999px;
          width: ${i?"281mm":"194mm"};
        }
        .print-page {
          position: relative;
          width: ${i?"281mm":"194mm"};
          max-width: 100%;
          height: calc(${i?"210mm":"297mm"} - ${i?"12mm":"16mm"});
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          page-break-after: always;
          break-after: page;
          overflow: hidden;
          background: #ffffff;
        }
        .print-page.last-page,
        .print-page:last-child {
          page-break-after: avoid !important;
          break-after: avoid !important;
        }
        .page-top {
          width: 100%;
          position: relative;
          z-index: 10;
          box-sizing: border-box;
        }
        .page-bottom {
          width: 100%;
          margin-top: auto;
          padding-top: 14px;
          position: relative;
          z-index: 10;
        }
        table.compact-table { 
          width: 100%; 
          border-collapse: collapse; 
          margin-top: 4px; 
          box-sizing: border-box;
          table-layout: auto;
        }
        table.compact-table th, table.compact-table td { 
          border: 1px solid #cbd5e1; 
          box-sizing: border-box;
        }
        table.compact-table th { 
          background: #0f766e; 
          color: #fff; 
          font-weight: 700; 
          text-align: center; 
        }

        /* Portrait Mode Rules (Auto-Fit & Zero Overflow) */
        body.mode-portrait table.compact-table { font-size: 8px; }
        body.mode-portrait table.compact-table th, 
        body.mode-portrait table.compact-table td { padding: 2px 1.5px; }
        body.mode-portrait .col-serial { width: 22px; text-align: center; font-size: 8px; }
        body.mode-portrait .col-student { width: 92px; max-width: 95px; word-break: break-word; text-align: left; padding: 2px 3px; }
        body.mode-portrait .student-name-text { font-weight: 700; font-size: 8.5px; line-height: 1.15; word-break: break-word; }
        body.mode-portrait .student-meta-text { font-size: 7px; color: #475569; line-height: 1.1; word-break: break-all; }
        body.mode-portrait .col-roll { width: 25px; text-align: center; font-size: 8.5px; }
        body.mode-portrait .col-subject { font-size: 8px; padding: 2px 1px; }
        body.mode-portrait .sub-name-box { max-width: 42px; margin: 0 auto; word-break: break-word; line-height: 1.1; font-size: 7.5px; }
        body.mode-portrait .sub-mark-box { font-size: 7px; font-weight: normal; opacity: 0.9; }
        body.mode-portrait .col-total { width: 48px; text-align: center; font-size: 8px; white-space: nowrap; }
        body.mode-portrait .col-rank { width: 44px; text-align: center; font-size: 8px; white-space: nowrap; }
        body.mode-portrait .col-grade { width: 25px; text-align: center; font-size: 8.5px; }
        body.mode-portrait .col-gpa { width: 27px; text-align: center; font-size: 8.5px; }
        body.mode-portrait .col-percent { width: 33px; text-align: center; font-size: 7.5px; white-space: nowrap; }
        body.mode-portrait .col-status { width: 36px; text-align: center; font-size: 7.5px; white-space: nowrap; }
        body.mode-portrait .header-arabic-img { height: 32px; max-width: 210px; }
        body.mode-portrait .col-center .header-logo-center { width: 50px; height: 50px; }
        body.mode-portrait .phone-badge-single { font-size: 8px; padding: 1.5px 6px; }

        /* Landscape Mode Rules (Spacious layout) */
        body.mode-landscape table.compact-table { font-size: 9.5px; }
        body.mode-landscape table.compact-table th, 
        body.mode-landscape table.compact-table td { padding: 3px 4px; }
        body.mode-landscape .col-serial { width: 32px; text-align: center; font-size: 9px; }
        body.mode-landscape .col-student { width: 140px; max-width: 160px; word-break: break-word; text-align: left; padding: 3px 6px; }
        body.mode-landscape .student-name-text { font-weight: 700; font-size: 10px; line-height: 1.2; word-break: break-word; }
        body.mode-landscape .student-meta-text { font-size: 8px; color: #475569; line-height: 1.15; }
        body.mode-landscape .col-roll { width: 38px; text-align: center; font-size: 9.5px; }
        body.mode-landscape .col-subject { font-size: 9px; padding: 3px 3px; }
        body.mode-landscape .sub-name-box { max-width: 65px; margin: 0 auto; word-break: break-word; line-height: 1.15; font-size: 9px; }
        body.mode-landscape .sub-mark-box { font-size: 8px; font-weight: normal; opacity: 0.9; }
        body.mode-landscape .col-total { width: 70px; text-align: center; font-size: 9.5px; white-space: nowrap; }
        body.mode-landscape .col-rank { width: 65px; text-align: center; font-size: 9.5px; white-space: nowrap; }
        body.mode-landscape .col-grade { width: 36px; text-align: center; font-size: 9.5px; }
        body.mode-landscape .col-gpa { width: 40px; text-align: center; font-size: 9.5px; }
        body.mode-landscape .col-percent { width: 48px; text-align: center; font-size: 9px; white-space: nowrap; }
        body.mode-landscape .col-status { width: 52px; text-align: center; font-size: 8.5px; white-space: nowrap; }
        body.mode-landscape .header-arabic-img { height: 36px; max-width: 260px; }
        body.mode-landscape .col-center .header-logo-center { width: 65px; height: 65px; }
        body.mode-landscape .phone-badge-single { font-size: 9px; padding: 2px 9px; }
      </style>
    </head>
    <body class="mode-${t}">
      <!-- Sticky No-Print Control Bar -->
      <div class="no-print" style="position: sticky; top: 0; z-index: 9999; background: #0f172a; color: #fff; padding: 8px 16px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 4px 10px rgba(0,0,0,0.25);">
        <div style="font-weight: 700; font-size: 12.5px; display: flex; align-items: center; gap: 8px;">
          <span>🏆 মেধা তালিকা প্রিন্ট প্রিভিউ</span>
          <span style="font-size: 11px; opacity: 0.75;">(পৃষ্ঠা বিন্যাস পরিবর্তন করতে নিচের বাটনে চাপুন)</span>
        </div>
        <div style="display: flex; gap: 8px; align-items: center;">
          <button id="btn-land" onclick="setOrientation('landscape')" style="padding: 5px 12px; border-radius: 6px; border: none; background: ${t==="landscape"?"#0f766e":"#334155"}; color: #fff; cursor: pointer; font-weight: 700; font-size: 11.5px;">📑 ল্যান্ডস্কেপ</button>
          <button id="btn-port" onclick="setOrientation('portrait')" style="padding: 5px 12px; border-radius: 6px; border: none; background: ${t==="portrait"?"#0f766e":"#334155"}; color: #fff; cursor: pointer; font-weight: 700; font-size: 11.5px;">📄 পোর্ট্রেট</button>
          <button onclick="window.print()" style="padding: 5px 16px; border-radius: 6px; border: none; background: #10b981; color: #fff; cursor: pointer; font-weight: 700; font-size: 12px;">🖨️ প্রিন্ট / PDF ডাউনলোড</button>
          <button onclick="window.close()" style="padding: 5px 12px; border-radius: 6px; border: none; background: #64748b; color: #fff; cursor: pointer; font-size: 11.5px;">✕ বন্ধ</button>
        </div>
      </div>

      <!-- Container where partitioned pages will be placed -->
      <div id="pages-container"></div>

      <!-- Hidden source content used for accurate DOM measurement -->
      <div id="raw-content">
        <div class="header-wrap">
          ${$s({title:`🏆 পরীক্ষার মেধা তালিকা ও বিষয়ভিত্তিক ফলাফল (Merit List) — ${n}`,orientation:t,metaLeft:`<strong>শ্রেণি:</strong> ${d} | <strong>সেকশন:</strong> ${c}`,metaRight:`<strong>মোট পরীক্ষার্থী:</strong> ${u.length} জন | <strong>তারিখ:</strong> ${m}`})}
        </div>

        <table class="compact-table">
          <thead>
            <tr>
              <th class="col-serial">ক্রম</th>
              <th class="col-student">শিক্ষার্থীর নাম ও আইডি</th>
              <th class="col-roll">রোল</th>
              ${j}
              <th class="col-total">সর্বমোট মার্ক</th>
              <th class="col-rank">স্থান</th>
              <th class="col-grade">গ্রেড</th>
              <th class="col-gpa">জিপিএ</th>
              <th class="col-percent">শতকরা</th>
              <th class="col-status">স্ট্যাটাস</th>
            </tr>
          </thead>
          <tbody>
            ${I}
          </tbody>
        </table>

        <!-- Footer Signatures -->
        <div class="footer-wrap" style="width: 100%; padding-top: 14px; page-break-inside: avoid; break-inside: avoid;">
          ${Ws(s)}
        </div>
      </div>

      <script>
        let currentOrientation = '${t}';

        function setOrientation(orient) {
          if (currentOrientation === orient) return;
          currentOrientation = orient;
          document.getElementById('btn-land').style.background = (orient === 'landscape') ? '#0f766e' : '#334155';
          document.getElementById('btn-port').style.background = (orient === 'portrait') ? '#0f766e' : '#334155';
          
          let pageStyleTag = document.getElementById('dynamic-page-style');
          if (!pageStyleTag) {
            pageStyleTag = document.createElement('style');
            pageStyleTag.id = 'dynamic-page-style';
            document.head.appendChild(pageStyleTag);
          }
          const isLand = (orient === 'landscape');
          pageStyleTag.textContent = '@page { size: A4 ' + orient + '; margin: ' + (isLand ? '6mm 8mm' : '8mm 10mm') + ' !important; }';
          document.body.className = 'mode-' + orient;
          
          paginateAndRender(orient);
        }

        function paginateAndRender(targetOrient) {
          try {
            const rawWrap = document.getElementById('raw-content');
            const rawHeader = rawWrap.querySelector('.header-wrap');
            const rawTable = rawWrap.querySelector('table');
            const rawThead = rawTable.querySelector('thead');
            const rawRows = Array.from(rawTable.querySelectorAll('tbody tr'));
            const rawFooter = rawWrap.querySelector('.footer-wrap');
            const container = document.getElementById('pages-container');

            if (!rawRows.length || !container) {
              rawWrap.style.position = 'static';
              rawWrap.style.visibility = 'visible';
              return;
            }

            container.innerHTML = '';

            const isLand = (targetOrient === 'landscape');
            rawWrap.style.width = isLand ? '281mm' : '194mm';

            // Measure px per mm
            const probe = document.createElement('div');
            probe.style.width = '100mm';
            probe.style.height = '100mm';
            probe.style.position = 'absolute';
            probe.style.visibility = 'hidden';
            document.body.appendChild(probe);
            const pxPerMm = probe.getBoundingClientRect().height / 100;
            document.body.removeChild(probe);

            const pageTotalMm = isLand ? 210 : 297;
            const marginTotalMm = isLand ? 12 : 16;
            const pageUsablePx = (pageTotalMm - marginTotalMm) * pxPerMm;
            const pagePrintableWidthPx = (isLand ? 281 : 194) * pxPerMm;

            const headerHeight = rawHeader ? rawHeader.getBoundingClientRect().height : 0;
            const theadHeight = rawThead ? rawThead.getBoundingClientRect().height : 32;
            const footerHeight = rawFooter ? rawFooter.getBoundingClientRect().height : 60;

            const rowHeights = rawRows.map(r => r.getBoundingClientRect().height || 28);

            // Partition rows into pages
            const pageRowIndices = [];
            let currentPageIndices = [];
            let currentHeight = headerHeight + theadHeight;

            for (let i = 0; i < rawRows.length; i++) {
              const h = rowHeights[i];
              const isLast = (i === rawRows.length - 1);
              const neededFooter = (isLast && rawFooter) ? (footerHeight + 20) : 0;

              if ((currentHeight + h + neededFooter) > (pageUsablePx - 15) && currentPageIndices.length > 0) {
                pageRowIndices.push(currentPageIndices);
                currentPageIndices = [i];
                currentHeight = theadHeight + h;
              } else {
                currentPageIndices.push(i);
                currentHeight += h;
              }
            }
            if (currentPageIndices.length > 0) {
              pageRowIndices.push(currentPageIndices);
            }

            // Build pages
            pageRowIndices.forEach((rowIndices, pIdx) => {
              const isFirstPage = (pIdx === 0);
              const isLastPage = (pIdx === pageRowIndices.length - 1);

              const pageEl = document.createElement('div');
              pageEl.className = 'print-page' + (isLastPage ? ' last-page' : '');
              pageEl.style.width = isLand ? '281mm' : '194mm';
              pageEl.style.height = 'calc(' + (isLand ? '210mm' : '297mm') + ' - ' + (isLand ? '12mm' : '16mm') + ')';

              const topWrap = document.createElement('div');
              topWrap.className = 'page-top';

              if (isFirstPage && rawHeader) {
                topWrap.appendChild(rawHeader.cloneNode(true));
              }

              const tbl = document.createElement('table');
              tbl.className = 'compact-table';
              tbl.appendChild(rawThead.cloneNode(true));

              const tbody = document.createElement('tbody');
              rowIndices.forEach(idx => {
                tbody.appendChild(rawRows[idx].cloneNode(true));
              });
              tbl.appendChild(tbody);
              topWrap.appendChild(tbl);
              pageEl.appendChild(topWrap);

              if (isLastPage && rawFooter) {
                const bottomWrap = document.createElement('div');
                bottomWrap.className = 'page-bottom';
                bottomWrap.appendChild(rawFooter.cloneNode(true));
                pageEl.appendChild(bottomWrap);
              }

              container.appendChild(pageEl);

              // Mathematical auto-scale safeguard against any overflow
              const actualTableWidth = tbl.scrollWidth || tbl.offsetWidth;
              const usableWidth = pageEl.clientWidth || pagePrintableWidthPx;
              if (actualTableWidth > usableWidth + 1) {
                const scale = (usableWidth / actualTableWidth);
                topWrap.style.transform = 'scale(' + scale.toFixed(4) + ')';
                topWrap.style.transformOrigin = 'top left';
                topWrap.style.width = (100 / scale).toFixed(2) + '%';
              }
            });
          } catch (err) {
            console.error('Pagination error:', err);
            const rawWrap = document.getElementById('raw-content');
            if (rawWrap) {
              rawWrap.style.position = 'static';
              rawWrap.style.visibility = 'visible';
            }
          }
        }

        window.addEventListener('DOMContentLoaded', () => {
          setTimeout(() => {
            paginateAndRender('${t}');
            setTimeout(() => { window.print(); }, 400);
          }, 200);
        });
      <\/script>
    </body>
    </html>`;a.document.open(),a.document.write(b),a.document.close()},Sa=(t,s)=>{dt(a=>({...a,[t]:s}))},Et=(t,s=100)=>{const a=ls(t),n=parseFloat(a);if(isNaN(n))return"—";const d=Number(s)||100,c=d>0?n/d*100:n;return c>=80?"A+":c>=70?"A":c>=60?"A-":c>=50?"B":c>=40?"C":c>=33?"D":"F"},as=t=>t==="A+"||t==="A"||t==="A-"?"badge-active":t==="F"?"badge-danger":t==="—"?"badge-muted":"badge-warning",Xn=async()=>{const t=re.find(d=>d._id===W),s=Number(t==null?void 0:t.totalMarks)||100,a=Object.keys(pe).map(d=>{const c=pe[d],m=ls(c);return{studentId:d,marksObtained:m===""?null:parseFloat(m)}});if(a.length===0){V({type:"error",message:"সংরক্ষণ করার মতো কোনো নম্বর দেওয়া হয়নি"});return}if(a.find(d=>d.marksObtained!==null&&d.marksObtained>s)){V({type:"error",message:`কোনো শিক্ষার্থীর প্রাপ্ত নম্বর পূর্ণমানের (${s}) চেয়ে বেশি হতে পারে না`});return}D(!0);try{const d={exam:y._id,subject:W,marks:a};(await ne.post("/exams/marks",d)).data.success&&V({type:"success",message:"নম্বরসমূহ সফলভাবে সংরক্ষণ করা হয়েছে!"})}catch(d){console.error("Failed to save marks",d),V({type:"error",message:"নম্বর সংরক্ষণ করতে সমস্যা হয়েছে"})}finally{D(!1)}},Kn=t=>{switch(t){case"upcoming":return"আসন্ন";case"ongoing":return"চলমান";case"completed":return"সমাপ্ত";case"published":return"ফলাফল প্রকাশিত";default:return"অজানা"}},Jn=t=>{switch(t){case"published":return"badge-active";case"completed":return"badge-info";case"ongoing":return"badge-warning";default:return"badge-muted"}},sa=()=>{ht(!1),Ee(null),Ae({name:"১ম সাময়িক পরীক্ষা",examCategory:"term_exam",termNumber:1,month:"january",selectedSubjects:[],classLevel:"",startDate:"",endDate:"",status:"upcoming"}),ct([])},za=(t=!1)=>{var n,d,c,m;const s=["super_admin","admin","principal","teacher","hifz_teacher"].includes(R==null?void 0:R.userType)||((d=(n=R==null?void 0:R.permissions)==null?void 0:n.includes)==null?void 0:d.call(n,"academic.manage"))||((m=(c=R==null?void 0:R.permissions)==null?void 0:c.includes)==null?void 0:m.call(c,"exam.manage")),a=Te.filter(i=>{var I;if(((I=i.schedule)==null?void 0:I.kind)!=="matrix")return!1;if(t&&y){if(i.exam&&i.exam!==y._id)return!1}else if(Lt!=="all"&&i.exam!==Lt)return!1;return!(Ve!=="all"&&i.stream!==Ve||Zt!=="all"&&i.classLevel!==Zt)});return e.jsxs("div",{className:"animate-fade-in",children:[e.jsxs("div",{className:"page-header no-print",style:{marginBottom:"20px"},children:[e.jsxs("div",{className:"flex gap-16",style:{alignItems:"center"},children:[!t&&e.jsx("button",{type:"button",className:"btn btn-secondary btn-icon",onClick:hs,title:"ফিরে যান",children:e.jsx(us,{size:18})}),e.jsxs("div",{children:[e.jsxs("h1",{className:"page-title",style:{display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx(Gt,{size:22,style:{color:"#2563eb"}}),e.jsx("span",{children:t&&y?`পরীক্ষার রুটিন — ${y.name}`:"পরীক্ষার রুটিন ও সময়সূচি (Exam Routine)"})]}),e.jsx("p",{className:"page-subtitle",children:$e?"আপনার শ্রেণির পরীক্ষার সময়সূচি, তারিখ ও আসন বিবরণী":"নূরানী ও হিফজ বিভাগের শিক্ষার্থীদের পরীক্ষার সময়সূচি পরিচালনা, ফিল্টারিং ও প্রিন্ট"})]})]}),e.jsxs("div",{className:"flex gap-8",style:{flexWrap:"wrap"},children:[e.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:()=>{$e?Is(!0):gs(Ve,Lt,Zt,!0)},disabled:at,style:{display:"inline-flex",alignItems:"center",gap:"6px"},title:"রুটিন তালিকা রিফ্রেশ করুন",children:[e.jsx(Ys,{size:14,className:at?"animate-spin":""})," ",e.jsx("span",{children:"রিফ্রেশ"})]}),s&&e.jsxs("button",{type:"button",className:"btn btn-primary",onClick:()=>{es(null),Jt(i=>!i)},style:{display:"inline-flex",alignItems:"center",gap:"6px"},children:[e.jsx(rs,{size:16})," ",e.jsx("span",{children:"নতুন পরীক্ষার রুটিন (Matrix)"})]})]})]}),!$e&&e.jsx("div",{className:"card mb-20 no-print",style:{padding:"16px 20px",background:"var(--card-bg, #fff)"},children:e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"16px",alignItems:"center",justifyContent:"space-between"},children:[e.jsxs("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap"},children:[e.jsxs("button",{type:"button",className:`btn ${Ve==="all"?"btn-primary":"btn-ghost"}`,style:{padding:"6px 14px",fontSize:"0.85rem",borderRadius:"8px"},onClick:()=>qt("all"),children:["সকল বিভাগ (",Te.length,")"]}),e.jsxs("button",{type:"button",className:`btn ${Ve==="noorani"?"btn-primary":"btn-ghost"}`,style:{padding:"6px 14px",fontSize:"0.85rem",borderRadius:"8px"},onClick:()=>qt("noorani"),children:["📖 নূরানী বিভাগ (",Te.filter(i=>i.stream==="noorani").length,")"]}),e.jsxs("button",{type:"button",className:`btn ${Ve==="hifz"?"btn-primary":"btn-ghost"}`,style:{padding:"6px 14px",fontSize:"0.85rem",borderRadius:"8px"},onClick:()=>qt("hifz"),children:["🕌 হিফজ বিভাগ (",Te.filter(i=>i.stream==="hifz").length,")"]}),e.jsxs("button",{type:"button",className:`btn ${Ve==="kitab"?"btn-primary":"btn-ghost"}`,style:{padding:"6px 14px",fontSize:"0.85rem",borderRadius:"8px"},onClick:()=>qt("kitab"),children:["📚 কিতাব বিভাগ (",Te.filter(i=>i.stream==="kitab").length,")"]})]}),e.jsxs("div",{style:{display:"flex",gap:"12px",flexWrap:"wrap",alignItems:"center"},children:[!t&&e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:[e.jsx("span",{style:{fontSize:"0.85rem",fontWeight:600,color:"var(--text-secondary)"},children:"পরীক্ষা:"}),e.jsxs("select",{className:"form-control",style:{padding:"6px 12px",fontSize:"0.85rem",minWidth:"160px",height:"36px"},value:Lt,onChange:i=>Kt(i.target.value),children:[e.jsx("option",{value:"all",children:"সকল পরীক্ষা"}),F.map(i=>e.jsx("option",{value:i._id,children:i.name},i._id))]})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:[e.jsx("span",{style:{fontSize:"0.85rem",fontWeight:600,color:"var(--text-secondary)"},children:"শ্রেণি:"}),e.jsxs("select",{className:"form-control",style:{padding:"6px 12px",fontSize:"0.85rem",minWidth:"140px",height:"36px"},value:Zt,onChange:i=>Ts(i.target.value),children:[e.jsx("option",{value:"all",children:"সকল শ্রেণি"}),q.map(i=>e.jsx("option",{value:i._id,children:i.name},i._id))]})]})]})]})}),s&&Es&&e.jsx("div",{className:"mb-20 no-print",children:e.jsx(Ll,{initialRoutine:ps,classes:q,subjects:re,exams:F,selectedExam:y,madrasahName:$,onSaved:()=>{gs(Ve,Lt,Zt,!1),Jt(!1),es(null)},onClose:()=>{Jt(!1),es(null)}},(ps==null?void 0:ps._id)||"new-matrix")}),at?e.jsxs("div",{className:"card text-center",style:{padding:"40px"},children:[e.jsx("div",{className:"spinner",style:{margin:"0 auto 12px"}}),e.jsx("p",{children:"পরীক্ষার রুটিন লোড হচ্ছে..."})]}):a.length===0?e.jsxs("div",{className:"card text-center",style:{padding:"50px 20px",color:"var(--text-secondary)"},children:[e.jsx(Gt,{size:44,style:{margin:"0 auto 12px",color:"#94a3b8",opacity:.6}}),e.jsx("h3",{style:{fontSize:"1.1rem",fontWeight:600,marginBottom:"6px"},children:"কোনো পরীক্ষার রুটিন পাওয়া যায়নি"}),e.jsx("p",{style:{fontSize:"0.9rem",maxWidth:"450px",margin:"0 auto 16px"},children:$e?"আপনার শ্রেণির জন্য এখনো কোনো পরীক্ষার রুটিন প্রকাশ করা হয়নি।":"বর্তমান ফিল্টারের আওতায় কোনো রুটিন তৈরি করা হয়নি। নতুন রুটিন তৈরি করতে নিচের বাটনে ক্লিক করুন।"}),s&&e.jsxs("button",{type:"button",className:"btn btn-primary",onClick:()=>{es(null),Jt(!0)},style:{display:"inline-flex",alignItems:"center",gap:"6px"},children:[e.jsx(rs,{size:16})," ",e.jsx("span",{children:"নতুন পরীক্ষার রুটিন তৈরি করুন"})]})]}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"20px"},children:a.map(i=>{var j;const I=i.stream==="hifz"?{label:"হিফজ বিভাগ",bg:"#ecfdf5",color:"#065f46",border:"#a7f3d0"}:i.stream==="kitab"?{label:"কিতাব বিভাগ",bg:"#f5f3ff",color:"#5b21b6",border:"#ddd6fe"}:{label:"নূরানী বিভাগ",bg:"#eff6ff",color:"#1e40af",border:"#bfdbfe"};return e.jsxs("div",{className:"card",style:{padding:"20px",borderRadius:"12px",boxShadow:"0 2px 8px rgba(0,0,0,0.04)"},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:"12px",marginBottom:"16px",borderBottom:"1px solid var(--border-color)",paddingBottom:"12px"},children:[e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",flexWrap:"wrap",marginBottom:"6px"},children:[e.jsx("span",{style:{padding:"2px 10px",borderRadius:"20px",fontSize:"0.75rem",fontWeight:700,background:I.bg,color:I.color,border:`1px solid ${I.border}`},children:I.label}),i.className&&e.jsxs("span",{style:{padding:"2px 10px",borderRadius:"20px",fontSize:"0.75rem",fontWeight:600,background:"#f1f5f9",color:"#334155"},children:["শ্রেণি: ",i.className]}),i.examName&&e.jsx("span",{style:{padding:"2px 10px",borderRadius:"20px",fontSize:"0.75rem",fontWeight:600,background:"#fef3c7",color:"#92400e"},children:i.examName}),e.jsx("span",{style:{padding:"2px 8px",borderRadius:"12px",fontSize:"0.75rem",fontWeight:600,background:i.status==="published"?"#dcfce7":"#f1f5f9",color:i.status==="published"?"#166534":"#64748b"},children:i.status==="published"?"প্রকাশিত":"খসড়া"})]}),e.jsx("h3",{style:{fontSize:"1.15rem",fontWeight:700,color:"var(--text-primary)",margin:0},children:i.title})]}),e.jsxs("div",{style:{display:"flex",gap:"8px",alignItems:"center"},children:[e.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:()=>vs(i),style:{display:"inline-flex",alignItems:"center",gap:"6px",fontSize:"0.85rem",padding:"6px 12px"},title:"রুটিন প্রিন্ট বা ডাউনলোড করুন",children:[e.jsx(jt,{size:15})," ",e.jsx("span",{children:"প্রিন্ট"})]}),s&&e.jsxs(e.Fragment,{children:[e.jsxs("button",{type:"button",className:"btn btn-ghost",onClick:()=>{var b;((b=i.schedule)==null?void 0:b.kind)==="matrix"?(es(i),Jt(!0)):Gn(i)},style:{display:"inline-flex",alignItems:"center",gap:"4px",fontSize:"0.85rem",padding:"6px 10px",color:"#2563eb"},title:"রুটিন সম্পাদনা করুন",children:[e.jsx(aa,{size:15})," ",e.jsx("span",{children:"সম্পাদনা"})]}),e.jsxs("button",{type:"button",className:"btn btn-ghost",onClick:()=>qn(i._id),style:{display:"inline-flex",alignItems:"center",gap:"4px",fontSize:"0.85rem",padding:"6px 10px",color:"#dc2626"},title:"রুটিন মুছে ফেলুন",children:[e.jsx(Ls,{size:15})," ",e.jsx("span",{children:"মুছুন"})]})]})]})]}),((j=i.schedule)==null?void 0:j.kind)==="matrix"?e.jsx(Ml,{routine:i}):e.jsxs(e.Fragment,{children:[i.instructions&&e.jsxs("div",{style:{padding:"10px 14px",borderRadius:"8px",background:"rgba(59, 130, 246, 0.05)",borderLeft:"4px solid #3b82f6",marginBottom:"14px",fontSize:"0.85rem",color:"#1e40af"},children:[e.jsx("strong",{children:"বিশেষ নির্দেশনাবলী:"})," ",i.instructions]}),e.jsx("div",{className:"table-responsive routine-desktop-table",style:{border:"1px solid var(--border-color)",borderRadius:"10px",overflow:"hidden"},children:e.jsxs("table",{className:"table",style:{width:"100%",fontSize:"0.9rem",borderCollapse:"collapse",margin:0},children:[e.jsx("thead",{children:e.jsxs("tr",{style:{background:"#0f766e",color:"#ffffff"},children:[e.jsx("th",{style:{width:"50px",textAlign:"center",color:"#ffffff",fontWeight:700},children:"ক্রম"}),e.jsx("th",{style:{width:"190px",color:"#ffffff",fontWeight:700},children:"তারিখ ও বার"}),e.jsx("th",{style:{color:"#ffffff",fontWeight:700,paddingLeft:"16px"},children:"পরীক্ষার বিষয়"}),e.jsx("th",{style:{width:"110px",textAlign:"center",color:"#ffffff",fontWeight:700},children:"পূর্ণমান"}),e.jsx("th",{style:{width:"210px",color:"#ffffff",fontWeight:700},children:"সময়সূচি"}),e.jsx("th",{style:{width:"110px",textAlign:"center",color:"#ffffff",fontWeight:700},children:"কক্ষ নম্বর"})]})}),e.jsx("tbody",{children:Array.isArray(i.schedule)&&i.schedule.length>0?i.schedule.map((b,x)=>e.jsxs("tr",{style:{background:x%2===1?"rgba(248, 250, 252, 0.7)":"#ffffff",borderBottom:"1px solid #f1f5f9"},children:[e.jsx("td",{style:{textAlign:"center",fontWeight:700,color:"#0f766e",verticalAlign:"middle"},children:oe(x+1)}),e.jsxs("td",{style:{verticalAlign:"middle"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:[e.jsx(Gt,{size:15,style:{color:"#0f766e",flexShrink:0}}),e.jsx("span",{style:{fontWeight:700,color:"#0f172a",fontSize:"0.92rem"},children:Ms(b.date)})]}),e.jsx("div",{style:{fontSize:"0.78rem",color:"#64748b",fontWeight:600,paddingLeft:"21px",marginTop:"1px"},children:b.day||Cs(b.date)})]}),e.jsx("td",{style:{verticalAlign:"middle",paddingLeft:"16px"},children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx(ms,{size:16,style:{color:"#0f766e",flexShrink:0}}),e.jsx("span",{style:{fontWeight:700,color:"#0f172a",fontSize:"0.95rem"},children:b.subjectName||b.subject||"—"})]})}),e.jsx("td",{style:{textAlign:"center",verticalAlign:"middle"},children:e.jsxs("span",{style:{padding:"3px 12px",borderRadius:"16px",fontSize:"0.82rem",fontWeight:700,background:"#ecfdf5",color:"#065f46",border:"1px solid #a7f3d0",display:"inline-block"},children:[oe(b.totalMarks||100)," নম্বর"]})}),e.jsx("td",{style:{verticalAlign:"middle"},children:e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:"6px",background:"#eff6ff",color:"#1e40af",padding:"4px 10px",borderRadius:"6px",border:"1px solid #bfdbfe",fontSize:"0.83rem",fontWeight:600},children:[e.jsx(gn,{size:14,style:{color:"#2563eb",flexShrink:0}}),e.jsxs("span",{children:[b.startTime||"সকাল ০৯:৩০"," — ",b.endTime||"দুপুর ১২:৩০"]})]})}),e.jsx("td",{style:{textAlign:"center",verticalAlign:"middle"},children:e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:"4px",background:"#f8fafc",color:"#334155",padding:"3px 8px",borderRadius:"6px",border:"1px solid #cbd5e1",fontSize:"0.83rem",fontWeight:600},children:[e.jsx(fn,{size:13,style:{color:"#64748b"}}),e.jsx("span",{children:b.roomNo||"১০১"})]})})]},x)):e.jsx("tr",{children:e.jsx("td",{colSpan:"6",style:{textAlign:"center",padding:"24px",color:"var(--text-secondary)"},children:"কোনো সময়সূচি এন্ট্রি করা হয়নি"})})})]})}),e.jsx("div",{className:"routine-mobile-cards",style:{display:"none",flexDirection:"column",gap:"10px"},children:Array.isArray(i.schedule)&&i.schedule.length>0?i.schedule.map((b,x)=>e.jsxs("div",{style:{padding:"12px 14px",borderRadius:"10px",border:"1px solid var(--border-color)",background:"#ffffff",boxShadow:"0 1px 3px rgba(0,0,0,0.03)"},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"8px"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:[e.jsx("span",{style:{width:"22px",height:"22px",borderRadius:"50%",background:"#0f766e",color:"#fff",fontSize:"0.75rem",fontWeight:700,display:"inline-flex",alignItems:"center",justifyContent:"center"},children:oe(x+1)}),e.jsx("div",{style:{fontWeight:700,fontSize:"0.9rem",color:"#0f172a"},children:Ms(b.date)}),e.jsxs("span",{style:{fontSize:"0.78rem",color:"#64748b",fontWeight:600},children:["(",b.day||Cs(b.date),")"]})]}),e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:"3px",background:"#f8fafc",color:"#334155",padding:"2px 8px",borderRadius:"4px",border:"1px solid #cbd5e1",fontSize:"0.75rem",fontWeight:600},children:[e.jsx(fn,{size:11,style:{color:"#64748b"}}),e.jsx("span",{children:b.roomNo||"১০১"})]})]}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"8px"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:[e.jsx(ms,{size:16,style:{color:"#0f766e",flexShrink:0}}),e.jsx("span",{style:{fontWeight:700,fontSize:"0.95rem",color:"#0f172a"},children:b.subjectName||b.subject||"—"})]}),e.jsxs("span",{style:{padding:"2px 8px",borderRadius:"12px",fontSize:"0.75rem",fontWeight:700,background:"#ecfdf5",color:"#065f46",border:"1px solid #a7f3d0"},children:[oe(b.totalMarks||100)," নম্বর"]})]}),e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:"6px",background:"#eff6ff",color:"#1e40af",padding:"4px 10px",borderRadius:"6px",border:"1px solid #bfdbfe",fontSize:"0.8rem",fontWeight:600,width:"100%"},children:[e.jsx(gn,{size:13,style:{color:"#2563eb"}}),e.jsxs("span",{children:["সময়: ",b.startTime||"সকাল ০৯:৩০"," — ",b.endTime||"দুপুর ১২:৩০"]})]})]},x)):e.jsx("div",{style:{textAlign:"center",padding:"16px",color:"var(--text-secondary)",fontSize:"0.85rem"},children:"কোনো সময়সূচি এন্ট্রি করা হয়নি"})})]})]},i._id)})})]})};return e.jsxs("div",{className:"animate-fade-in",style:{position:"relative"},children:[Z&&e.jsxs("div",{style:{position:"fixed",top:"20px",right:"20px",zIndex:2e3,padding:"14px 20px",borderRadius:"12px",display:"flex",alignItems:"center",gap:"10px",background:Z.type==="success"?"rgba(16, 185, 129, 0.95)":"rgba(239, 68, 68, 0.95)",color:"#fff",boxShadow:"0 8px 30px rgba(0,0,0,0.3)",animation:"slideDown 0.3s ease-out",maxWidth:"400px"},children:[Z.type==="success"?e.jsx(ga,{size:18}):e.jsx(xs,{size:18}),e.jsx("span",{style:{fontSize:"0.9rem"},children:Z.message})]}),y?e.jsxs("div",{className:"animate-fade-in",children:[e.jsxs("div",{className:"print-only",style:{display:"none",textAlign:"center",marginBottom:"16px"},children:[e.jsx("h1",{style:{margin:"0 0 4px 0",fontSize:"20px",fontWeight:"bold"},children:$}),e.jsxs("h2",{style:{margin:"0 0 4px 0",fontSize:"15px"},children:["পরীক্ষার ফলাফল ও মার্কশিট — ",y.name]}),e.jsxs("p",{style:{margin:"0",fontSize:"12px"},children:["শ্রেণি: ",((Ca=y.classLevel)==null?void 0:Ca.name)||"সকল শ্রেণি"]})]}),e.jsxs("div",{className:"page-header no-print",children:[e.jsxs("div",{className:"flex gap-16",style:{alignItems:"center"},children:[e.jsx("button",{className:"btn btn-secondary btn-icon",onClick:hs,children:e.jsx(us,{size:18})}),e.jsxs("div",{children:[e.jsx("h1",{className:"page-title",children:$e?"ফলাফল":"নম্বর এন্ট্রি"}),e.jsxs("p",{className:"page-subtitle",children:["শাখা: ",Xe," • ",y.name," • ",((Ia=y.classLevel)==null?void 0:Ia.name)||"অজানা শ্রেণি"]})]})]}),e.jsxs("button",{type:"button",className:"btn btn-primary",onClick:()=>{$e||M==="student_result"?ea():M==="subject_result"?wa():M==="merit"||M==="merit_list"?St(!0):ta()},title:"অফিশিয়াল প্রিন্ট প্রিভিউ",style:{display:"flex",alignItems:"center",gap:"6px"},children:[e.jsx(jt,{size:16})," ",$e?"মার্কশিট প্রিন্ট / ডাউনলোড":"প্রিন্ট ফলাফল"]})]}),e.jsx(bl,{selectedRoles:fe,onChange:t=>{lt(t);try{localStorage.setItem("annur_footer_roles__exams",JSON.stringify(t))}catch{}},style:{marginBottom:"16px"}}),e.jsx("div",{className:"print-only",style:{marginBottom:"16px"},children:e.jsx(ul,{documentTitle:`পরীক্ষার ফলাফল ও নম্বর বিবরণী — ${y.name}`,metaLeft:`শ্রেণি: ${((Aa=y.classLevel)==null?void 0:Aa.name)||""}`,metaRight:`মুদ্রণের তারিখ: ${new Date().toLocaleDateString("bn-BD")}`})}),$e&&e.jsxs("div",{className:"exam-tabs-strip mb-20 no-print",children:[e.jsxs("button",{type:"button",className:`btn exam-tab-btn ${M==="student_result"?"btn-primary":"btn-ghost"}`,onClick:()=>Q("student_result"),children:[e.jsx(bs,{size:15})," ",e.jsx("span",{children:"পরীক্ষার ফলাফল"})]}),e.jsxs("button",{type:"button",className:`btn exam-tab-btn ${M==="merit"?"btn-primary":"btn-ghost"}`,onClick:()=>{Q("merit"),Ss(g)},children:[e.jsx(is,{size:15})," ",e.jsx("span",{children:"মেধা তালিকা"})]}),e.jsxs("button",{type:"button",className:`btn exam-tab-btn ${M==="routine"?"btn-primary":"btn-ghost"}`,onClick:()=>{Q("routine"),Is()},children:[e.jsx(Gt,{size:15})," ",e.jsx("span",{children:"পরীক্ষার রুটিন"})]})]}),!$e&&e.jsxs("div",{className:"exam-tabs-strip mb-20 no-print",children:[e.jsxs("button",{type:"button",className:`btn exam-tab-btn ${M==="marks"?"btn-primary":"btn-ghost"}`,onClick:()=>Q("marks"),children:[e.jsx(aa,{size:15})," ",e.jsx("span",{children:"নম্বর এন্ট্রি"})]}),e.jsxs("button",{type:"button",className:`btn exam-tab-btn ${M==="student_result"?"btn-primary":"btn-ghost"}`,onClick:()=>Q("student_result"),children:[e.jsx(bs,{size:15})," ",e.jsx("span",{children:"ছাত্রভিত্তিক ফলাফল"})]}),e.jsxs("button",{type:"button",className:`btn exam-tab-btn ${M==="subject_result"?"btn-primary":"btn-ghost"}`,onClick:()=>{Q("subject_result"),!Ct&&re.length>0&&(Dt(re[0]._id),Fs(re[0]._id,Ht))},children:[e.jsx(ms,{size:15})," ",e.jsx("span",{children:"বিষয়ভিত্তিক ফলাফল"})]}),e.jsxs("button",{type:"button",className:`btn exam-tab-btn ${M==="merit"?"btn-primary":"btn-ghost"}`,onClick:()=>{Q("merit"),u.length===0&&Ss(g)},children:[e.jsx(is,{size:15})," ",e.jsx("span",{children:"মেধা তালিকা"})]}),e.jsxs("button",{type:"button",className:`btn exam-tab-btn ${M==="routine"?"btn-primary":"btn-ghost"}`,onClick:()=>{Q("routine"),Kt((y==null?void 0:y._id)||"all"),gs("all",(y==null?void 0:y._id)||"all","all")},children:[e.jsx(Gt,{size:15})," ",e.jsx("span",{children:"পরীক্ষার রুটিন"})]}),e.jsxs("button",{type:"button",className:`btn exam-tab-btn ${M==="seat_plan"?"btn-primary":"btn-ghost"}`,onClick:()=>Q("seat_plan"),children:[e.jsx(ds,{size:15})," ",e.jsx("span",{children:"সিট প্ল্যান"})]}),e.jsxs("button",{type:"button",className:`btn exam-tab-btn ${M==="admit_card"?"btn-primary":"btn-ghost"}`,onClick:()=>Q("admit_card"),children:[e.jsx(Ft,{size:15})," ",e.jsx("span",{children:"প্রবেশপত্র (Admit Card)"})]}),e.jsxs("button",{type:"button",className:`btn exam-tab-btn ${M==="hifz_results"?"btn-primary":"btn-ghost"}`,onClick:()=>Q("hifz_results"),children:[e.jsx(ms,{size:15})," ",e.jsx("span",{children:"হিফজ ও নাজেরা ফলাফল"})]})]}),M==="marks"&&e.jsxs(e.Fragment,{children:[!$e&&e.jsxs("div",{className:"card mb-24",children:[e.jsxs("div",{className:"flex gap-16",style:{alignItems:"flex-end",flexWrap:"wrap"},children:[e.jsxs("div",{className:"form-group",style:{marginBottom:0,minWidth:"220px"},children:[e.jsx("label",{className:"form-label",children:"বিষয় (Subject) *"}),e.jsxs("select",{className:"form-input form-select",value:W,onChange:t=>{vt(t.target.value),wt([])},children:[e.jsx("option",{value:"",children:"-- বিষয় নির্বাচন করুন --"}),re.map(t=>e.jsxs("option",{value:t._id,children:[t.name," (",t.totalMarks||100,")"]},t._id))]})]}),e.jsxs("div",{className:"form-group",style:{marginBottom:0,minWidth:"200px"},children:[e.jsx("label",{className:"form-label",children:"সেকশন (Section)"}),e.jsxs("select",{className:"form-input form-select",value:Be,onChange:t=>{Nt(t.target.value),wt([])},children:[e.jsx("option",{value:"",children:"সেকশন নির্বাচন করুন"}),e.jsx("option",{value:"all",children:"সকল সেকশন"}),As.map((t,s)=>e.jsxs("option",{value:t,children:["সেকশন ",t]},s))]})]}),e.jsxs("button",{className:"btn btn-primary",onClick:Dn,disabled:Mt||!W||!Be||re.length===0,style:{display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx(Zs,{size:16})," লোড করুন"]})]}),re.length===0&&e.jsxs("div",{style:{marginTop:"14px",padding:"10px 14px",borderRadius:"8px",background:"rgba(239, 68, 68, 0.08)",border:"1px solid rgba(239, 68, 68, 0.25)",color:"#dc2626",fontSize:"0.85rem",display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx(xs,{size:16}),e.jsx("span",{children:"এই শ্রেণির জন্য কোনো বিষয় নির্ধারিত (Assign) করা হয়নি। অনুগ্রহ করে বিষয় ব্যবস্থাপনা থেকে বিষয় যুক্ত করুন।"})]})]}),Mt?e.jsx("div",{className:"card flex-center",style:{padding:"60px"},children:e.jsx("div",{className:"spinner"})}):$e?Ne&&((_a=Ne.results)==null?void 0:_a.length)>0?Na(Ne):E.length===0?e.jsxs("div",{className:"card empty-state",children:[e.jsx(Ft,{size:48,style:{opacity:.3}}),e.jsx("div",{className:"empty-state-title mt-16",children:"ফলাফল পাওয়া যায়নি"}),e.jsx("p",{className:"text-muted text-sm mt-8",children:"এখনও এই পরীক্ষার কোনো ফলাফল প্রকাশ হয়নি।"})]}):e.jsx("div",{className:"animate-slide-up",children:e.jsx("div",{className:"card table-container",style:{padding:0},children:e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"mobile-cards exam-student-results-cards",style:{padding:0},children:E.map(t=>{var d,c,m;const s=t.marksObtained,a=s!==null&&typeof s=="object"?s.marksObtained??"":s??"",n=Et(a);return e.jsx("div",{className:"mobile-card-item",children:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"8px"},children:[e.jsxs("div",{style:{minWidth:0},children:[e.jsx("h4",{className:"mobile-card-name",children:(d=t.subject)==null?void 0:d.name}),(R==null?void 0:R.userType)==="guardian"&&e.jsxs("div",{className:"mobile-card-sub",children:[(c=t.student)==null?void 0:c.firstName," ",(m=t.student)==null?void 0:m.lastName]})]}),e.jsxs("div",{style:{textAlign:"right",flexShrink:0},children:[e.jsx("strong",{style:{fontSize:"1.05rem"},children:a}),e.jsx("div",{children:e.jsx("span",{className:`badge ${as(n)}`,style:{fontSize:"0.7rem",padding:"1px 8px"},children:n})})]})]})},t._id)})}),e.jsx("div",{className:"desktop-table-view",children:e.jsxs("table",{className:"table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[(R==null?void 0:R.userType)==="guardian"&&e.jsx("th",{children:"শিক্ষার্থীর নাম"}),e.jsx("th",{children:"বিষয়"}),e.jsx("th",{style:{width:"150px",textAlign:"center"},children:"প্রাপ্ত নম্বর"}),e.jsx("th",{style:{width:"150px",textAlign:"center"},children:"গ্রেড"})]})}),e.jsx("tbody",{children:E.map(t=>{var d,c,m;const s=t.marksObtained,a=s!==null&&typeof s=="object"?s.marksObtained??"":s??"",n=Et(a);return e.jsxs("tr",{children:[(R==null?void 0:R.userType)==="guardian"&&e.jsx("td",{children:e.jsxs("div",{className:"font-semibold",children:[(d=t.student)==null?void 0:d.firstName," ",(c=t.student)==null?void 0:c.lastName]})}),e.jsx("td",{className:"font-semibold",children:(m=t.subject)==null?void 0:m.name}),e.jsx("td",{style:{textAlign:"center",fontFamily:"Inter"},children:a}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("span",{className:`badge ${as(n)}`,style:{fontSize:"0.85rem",width:"45px",justifyContent:"center"},children:n})})]},t._id)})})]})})]})})}):be.length===0?e.jsxs("div",{className:"card empty-state",children:[e.jsx(Ft,{size:48,style:{opacity:.3}}),e.jsx("div",{className:"empty-state-title mt-16",children:"কোনো শিক্ষার্থীর তথ্য পাওয়া যায়নি"}),e.jsx("p",{className:"text-muted text-sm mt-8",children:'বিষয় ও সেকশন নির্বাচন করে "লোড করুন" বাটনে ক্লিক করুন'})]}):e.jsx("div",{className:"animate-slide-up",children:e.jsxs("div",{className:"card table-container",style:{padding:0},children:[e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"mobile-cards exam-marks-entry-cards",style:{padding:0},children:be.map((t,s)=>{var j,b,x,f;const a=t._id,n=((j=t.currentEnrollment)==null?void 0:j.rollNumber)||"—",d=((b=t.user)==null?void 0:b.fullName)||`${((x=t.user)==null?void 0:x.firstName)||""} ${((f=t.user)==null?void 0:f.lastName)||""}`.trim();if(W==="all"){const S=Array.isArray(pe[a])?pe[a]:[];return e.jsxs("div",{className:"mobile-card-item",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"mobile-card-name",children:d}),e.jsxs("div",{className:"mobile-card-sub",children:["রোল: ",n," • ",t.studentId]})]}),S.length===0?e.jsx("span",{className:"text-muted text-sm",children:"কোনো নম্বর পাওয়া যায়নি"}):e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"6px"},children:S.map((z,P)=>{var ie;return e.jsxs("span",{className:"badge badge-info",style:{fontSize:"0.78rem",padding:"4px 8px"},children:[z.subjectName,": ",typeof z.marksObtained=="object"?(ie=z.marksObtained)==null?void 0:ie.marksObtained:z.marksObtained," (",z.grade,")"]},P)})})]},a)}const c=re.find(S=>S._id===W),m=Number(c==null?void 0:c.totalMarks)||100,i=pe[a]??"",I=Et(i,m);return e.jsxs("div",{className:"mobile-card-item",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"6px"},children:[e.jsxs("div",{style:{minWidth:0},children:[e.jsx("h4",{className:"mobile-card-name",children:d}),e.jsxs("div",{className:"mobile-card-sub",children:["রোল: ",n," • ",t.studentId]})]}),e.jsx("span",{className:`badge ${as(I)}`,style:{fontSize:"0.75rem",padding:"2px 10px",flexShrink:0},children:I})]}),e.jsxs("div",{children:[e.jsxs("span",{style:{color:"var(--text-muted)",fontSize:"0.72rem",display:"block",marginBottom:"4px"},children:["প্রাপ্ত নম্বর (পূর্ণমান ",m,")"]}),e.jsx("input",{type:"text",inputMode:"decimal",className:"form-input",style:{width:"100%",textAlign:"center",marginBottom:0,boxSizing:"border-box",borderColor:i!==""&&Number(ls(i))>m?"var(--danger, #ef4444)":void 0},placeholder:`০ - ${m}`,value:i,onChange:S=>{const z=S.target.value;/^[0-9০-৯.]*$/.test(z)&&Sa(a,z)}})]})]},a)})}),e.jsx("div",{className:"desktop-table-view",children:e.jsxs("table",{className:"table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:{width:"60px",textAlign:"center"},children:"ক্রম"}),e.jsx("th",{style:{width:"90px",textAlign:"center"},children:"রোল নম্বর"}),e.jsx("th",{children:"• শিক্ষার্থীর নাম ও আইডি"}),e.jsx("th",{style:{width:"200px",textAlign:"center"},children:"প্রাপ্ত নম্বর (Marks)"}),e.jsx("th",{style:{width:"120px",textAlign:"center"},children:"গ্রেড (Grade)"})]})}),e.jsx("tbody",{children:be.map((t,s)=>{var j,b,x,f;const a=t._id,n=((j=t.currentEnrollment)==null?void 0:j.rollNumber)||"—",d=((b=t.user)==null?void 0:b.fullName)||`${((x=t.user)==null?void 0:x.firstName)||""} ${((f=t.user)==null?void 0:f.lastName)||""}`.trim();if(W==="all"){const S=Array.isArray(pe[a])?pe[a]:[];return e.jsxs("tr",{children:[e.jsx("td",{style:{textAlign:"center",fontWeight:700,color:"var(--text-muted)"},children:oe(s+1)}),e.jsx("td",{style:{textAlign:"center",fontFamily:"Inter",fontWeight:600},children:n}),e.jsxs("td",{children:[e.jsx("div",{className:"font-semibold",children:d}),e.jsx("div",{className:"text-xs text-muted",children:t.studentId})]}),e.jsx("td",{colSpan:2,children:S.length===0?e.jsx("span",{className:"text-muted text-xs",children:"কোনো নম্বর পাওয়া যায়নি"}):e.jsx("div",{className:"flex gap-8",style:{flexWrap:"wrap",gap:"8px"},children:S.map((z,P)=>{var ie;return e.jsxs("span",{className:"badge badge-info",style:{fontSize:"0.8rem",padding:"4px 8px"},children:[z.subjectName,": ",typeof z.marksObtained=="object"?(ie=z.marksObtained)==null?void 0:ie.marksObtained:z.marksObtained," (",z.grade,")"]},P)})})})]},a)}const c=re.find(S=>S._id===W),m=Number(c==null?void 0:c.totalMarks)||100,i=pe[a]??"",I=Et(i,m);return e.jsxs("tr",{children:[e.jsx("td",{style:{textAlign:"center",fontWeight:700,color:"var(--text-muted)"},children:oe(s+1)}),e.jsx("td",{style:{textAlign:"center",fontFamily:"Inter",fontWeight:600},children:n}),e.jsxs("td",{children:[e.jsx("div",{className:"font-semibold",children:d}),e.jsx("div",{className:"text-xs text-muted",children:t.studentId})]}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("input",{type:"text",inputMode:"decimal",className:"form-input",style:{width:"120px",margin:"0 auto",textAlign:"center",marginBottom:0,borderColor:i!==""&&Number(ls(i))>m?"var(--danger, #ef4444)":void 0},placeholder:`০ - ${m}`,value:i,onChange:S=>{const z=S.target.value;/^[0-9০-৯.]*$/.test(z)&&Sa(a,z)}})}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("span",{className:`badge ${as(I)}`,style:{fontSize:"0.85rem",width:"45px",justifyContent:"center"},children:I})})]},a)})})]})})]}),W!=="all"&&e.jsxs("div",{style:{padding:"16px 20px",borderTop:"1px solid var(--border-color)",display:"flex",justifyContent:"flex-end",gap:"12px",background:"var(--bg-secondary)",borderBottomLeftRadius:"16px",borderBottomRightRadius:"16px"},children:[e.jsxs("button",{type:"button",className:"btn btn-secondary no-print",onClick:ta,style:{display:"flex",alignItems:"center",gap:"6px"},children:[e.jsx(jt,{size:16})," শিট প্রিন্ট করুন"]}),e.jsxs("button",{className:"btn btn-primary",onClick:Xn,disabled:p,style:{display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx(fa,{size:16})," ",p?"সংরক্ষণ হচ্ছে...":"নম্বর সংরক্ষণ করুন"]})]})]})})]}),M==="student_result"&&e.jsxs("div",{className:"animate-slide-up",children:[!$e&&e.jsx("div",{className:"card mb-20 no-print",style:{padding:"16px 20px"},children:e.jsxs("div",{className:"flex gap-16",style:{alignItems:"flex-end",justifyContent:"space-between",flexWrap:"wrap"},children:[e.jsxs("div",{className:"flex gap-12",style:{alignItems:"flex-end",flexWrap:"wrap",flex:1},children:[e.jsxs("div",{className:"form-group",style:{marginBottom:0,minWidth:"150px"},children:[e.jsx("label",{className:"form-label text-xs",children:"সেকশন ফিল্টার"}),e.jsxs("select",{className:"form-input form-select",value:Le,onChange:t=>Xt(t.target.value),children:[e.jsx("option",{value:"all",children:"সকল সেকশন"}),As.map((t,s)=>e.jsxs("option",{value:t,children:["সেকশন ",t]},s))]})]}),e.jsxs("div",{className:"form-group",style:{marginBottom:0,minWidth:"220px",flex:1},children:[e.jsx("label",{className:"form-label text-xs",children:"ছাত্র নির্বাচন করুন (তালিকা থেকে)"}),e.jsxs("select",{className:"form-input form-select",value:(($a=Ne==null?void 0:Ne.student)==null?void 0:$a._id)||"",onChange:t=>{const s=t.target.value;s&&(He(s),Ks(s))},children:[e.jsx("option",{value:"",children:"-- শিক্ষার্থী নির্বাচন করুন --"}),Ut.filter(t=>{var a,n,d,c,m,i;if(Le==="all")return!0;const s=typeof((a=t.currentEnrollment)==null?void 0:a.section)=="object"?((d=(n=t.currentEnrollment)==null?void 0:n.section)==null?void 0:d.name)||((m=(c=t.currentEnrollment)==null?void 0:c.section)==null?void 0:m._id):((i=t.currentEnrollment)==null?void 0:i.section)||t.section;return String(s||"")===String(Le)}).map(t=>{var d,c,m,i;const s=((d=t.user)==null?void 0:d.fullName)||`${((c=t.user)==null?void 0:c.firstName)||""} ${((m=t.user)==null?void 0:m.lastName)||""}`.trim()||t.studentId||"শিক্ষার্থী",a=((i=t.currentEnrollment)==null?void 0:i.rollNumber)||t.roll||"",n=a?`[রোল: ${a}] `:"";return e.jsxs("option",{value:t._id,children:[n,s," (",t.studentId||t._id.slice(0,8),")"]},t._id)})]})]}),e.jsxs("div",{className:"form-group",style:{marginBottom:0,minWidth:"200px"},children:[e.jsx("label",{className:"form-label text-xs",children:"অথবা ছাত্র আইডি (Student ID)"}),e.jsxs("div",{style:{display:"flex",gap:"6px"},children:[e.jsx("input",{type:"text",className:"form-input",style:{marginBottom:0},placeholder:"যেমন: 2026001 বা ANA-01",value:zt,onChange:t=>He(t.target.value),onKeyDown:t=>{t.key==="Enter"&&Ks()}}),e.jsxs("button",{type:"button",className:"btn btn-primary",onClick:()=>Ks(),disabled:ut||!zt.trim(),style:{display:"inline-flex",alignItems:"center",gap:"4px"},children:[e.jsx(Zs,{size:15}),e.jsx("span",{children:"খুঁজুন"})]})]})]})]}),Ne&&((Wa=Ne.results)==null?void 0:Wa.length)>0&&e.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:ea,style:{display:"inline-flex",alignItems:"center",gap:"6px"},children:[e.jsx(jt,{size:16}),e.jsx("span",{children:"মার্কশিট প্রিন্ট করুন"})]})]})}),ut?e.jsx("div",{className:"card flex-center",style:{padding:"60px"},children:e.jsx("div",{className:"spinner"})}):Ne?((Ma=Ne.results)==null?void 0:Ma.length)===0?e.jsxs("div",{className:"card empty-state",children:[e.jsx(xs,{size:48,style:{opacity:.3,color:"var(--warning)"}}),e.jsx("div",{className:"empty-state-title mt-16",children:"এই পরীক্ষার জন্য কোনো নম্বর এন্ট্রি পাওয়া যায়নি"}),e.jsx("p",{className:"text-muted text-sm mt-8",children:"নির্বাচিত শিক্ষার্থীর জন্য এখনও এই পরীক্ষায় কোনো বিষয়ের নম্বর এন্ট্রি করা হয়নি।"})]}):Na(Ne):e.jsxs("div",{className:"card empty-state",children:[e.jsx(bs,{size:48,style:{opacity:.3}}),e.jsx("div",{className:"empty-state-title mt-16",children:"শিক্ষার্থীর ফলাফল দেখতে আইডি লিখুন বা নির্বাচন করুন"}),e.jsx("p",{className:"text-muted text-sm mt-8",children:'উপরের ড্রপডাউন থেকে শিক্ষার্থী সিলেক্ট করুন অথবা সরাসরি স্টুডেন্ট আইডি লিখে "খুঁজুন" বাটনে ক্লিক করুন।'})]})]}),M==="subject_result"&&e.jsxs("div",{className:"animate-slide-up",children:[e.jsx("div",{className:"card mb-20 no-print",style:{padding:"16px 20px"},children:e.jsxs("div",{className:"flex gap-16",style:{alignItems:"flex-end",justifyContent:"space-between",flexWrap:"wrap"},children:[e.jsxs("div",{className:"flex gap-12",style:{alignItems:"flex-end",flexWrap:"wrap",flex:1},children:[e.jsxs("div",{className:"form-group",style:{marginBottom:0,minWidth:"220px"},children:[e.jsx("label",{className:"form-label text-xs",children:"বিষয় নির্বাচন করুন *"}),e.jsxs("select",{className:"form-input form-select",value:Ct,onChange:t=>{const s=t.target.value;Dt(s),s&&Fs(s,Ht)},children:[e.jsx("option",{value:"",children:"-- বিষয় নির্বাচন করুন --"}),re.map(t=>e.jsxs("option",{value:t._id,children:[t.name," (",t.code||"কোড নেই",") • পূর্ণমান: ",t.totalMarks||100]},t._id))]})]}),e.jsxs("div",{className:"form-group",style:{marginBottom:0,minWidth:"160px"},children:[e.jsx("label",{className:"form-label text-xs",children:"সেকশন ফিল্টার"}),e.jsxs("select",{className:"form-input form-select",value:Ht,onChange:t=>{const s=t.target.value;r(s),Ct&&Fs(Ct,s)},children:[e.jsx("option",{value:"all",children:"সকল সেকশন"}),As.map((t,s)=>e.jsxs("option",{value:t,children:["সেকশন ",t]},s))]})]}),e.jsxs("div",{className:"form-group",style:{marginBottom:0,minWidth:"180px"},children:[e.jsx("label",{className:"form-label text-xs",children:"নাম বা রোল দিয়ে খুঁজুন"}),e.jsx("input",{type:"text",className:"form-input",style:{marginBottom:0},placeholder:"নাম / রোল ফিল্টার...",value:v,onChange:t=>B(t.target.value)})]})]}),e.jsx("div",{className:"flex gap-8",style:{alignItems:"center"},children:e.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:()=>{const t=ge.filter(s=>{var m,i,I,j,b,x,f,S,z,P;if(!v.trim())return!0;const a=ls(v.trim().toLowerCase()),n=(((m=s.student)==null?void 0:m.fullName)||((I=(i=s.student)==null?void 0:i.user)==null?void 0:I.fullName)||`${((b=(j=s.student)==null?void 0:j.user)==null?void 0:b.firstName)||""} ${((f=(x=s.student)==null?void 0:x.user)==null?void 0:f.lastName)||""}`).toLowerCase(),d=String(((z=(S=s.student)==null?void 0:S.currentEnrollment)==null?void 0:z.rollNumber)||"").toLowerCase(),c=String(((P=s.student)==null?void 0:P.studentId)||"").toLowerCase();return n.includes(v.toLowerCase())||d.includes(a)||c.includes(a)});wa(t)},disabled:ze||ge.length===0,style:{display:"inline-flex",alignItems:"center",gap:"6px"},children:[e.jsx(jt,{size:16}),e.jsx("span",{children:"টিকমার্ককৃতদের প্রিন্ট প্রিভিউ"})]})})]})}),ze?e.jsx("div",{className:"card flex-center",style:{padding:"60px"},children:e.jsx("div",{className:"spinner"})}):Ct?(()=>{const t=re.find(x=>x._id===Ct),s=Number(t==null?void 0:t.totalMarks)||100,a=ge.filter(x=>{var ie,we,Ie,Ue,Qe,ke,Re,_,k,te;if(!v.trim())return!0;const f=ls(v.trim().toLowerCase()),S=(((ie=x.student)==null?void 0:ie.fullName)||((Ie=(we=x.student)==null?void 0:we.user)==null?void 0:Ie.fullName)||`${((Qe=(Ue=x.student)==null?void 0:Ue.user)==null?void 0:Qe.firstName)||""} ${((Re=(ke=x.student)==null?void 0:ke.user)==null?void 0:Re.lastName)||""}`).toLowerCase(),z=String(((k=(_=x.student)==null?void 0:_.currentEnrollment)==null?void 0:k.rollNumber)||"").toLowerCase(),P=String(((te=x.student)==null?void 0:te.studentId)||"").toLowerCase();return S.includes(v.toLowerCase())||z.includes(f)||P.includes(f)}),n=a.length,d=a.map(x=>Number(x.marksObtained)||0),c=d.length>0?Math.max(...d):0,m=d.length>0?(d.reduce((x,f)=>x+f,0)/d.length).toFixed(1):0,i=a.filter(x=>{const f=Number(x.marksObtained)||0;return(s>0?f/s*100:f)>=33}).length,I=n>0?Math.round(i/n*100):0,j=a.map(x=>{var f;return String(((f=x.student)==null?void 0:f._id)||x._id)}),b=j.length>0&&j.every(x=>ve.has(x));return e.jsxs("div",{className:"animate-slide-up",children:[e.jsxs("div",{className:"grid grid-5 mb-20",style:{gap:"12px"},children:[e.jsxs("div",{className:"card text-center",style:{padding:"14px",borderLeft:"4px solid var(--primary)"},children:[e.jsx("div",{className:"text-muted text-xs",children:"মোট পরীক্ষার্থী"}),e.jsxs("div",{className:"font-bold text-xl",children:[n," জন"]})]}),e.jsxs("div",{className:"card text-center",style:{padding:"14px",borderLeft:"4px solid #10b981"},children:[e.jsx("div",{className:"text-muted text-xs",children:"সর্বোচ্চ নম্বর"}),e.jsxs("div",{className:"font-bold text-xl",style:{color:"#059669"},children:[c," / ",s]})]}),e.jsxs("div",{className:"card text-center",style:{padding:"14px",borderLeft:"4px solid #0284c7"},children:[e.jsx("div",{className:"text-muted text-xs",children:"গড় প্রাপ্ত নম্বর"}),e.jsx("div",{className:"font-bold text-xl",style:{color:"#0284c7"},children:m})]}),e.jsxs("div",{className:"card text-center",style:{padding:"14px",borderLeft:"4px solid #8b5cf6"},children:[e.jsx("div",{className:"text-muted text-xs",children:"পাস করেছে"}),e.jsxs("div",{className:"font-bold text-xl",style:{color:"#7c3aed"},children:[i," জন"]})]}),e.jsxs("div",{className:"card text-center",style:{padding:"14px",borderLeft:"4px solid #f59e0b"},children:[e.jsx("div",{className:"text-muted text-xs",children:"পাসের হার"}),e.jsxs("div",{className:"font-bold text-xl",style:{color:"#d97706"},children:[I,"%"]})]})]}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"10px",padding:"8px 12px",background:"var(--bg-secondary)",borderRadius:"8px",border:"1px solid var(--border-color)",fontSize:"0.85rem"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:"6px",cursor:"pointer",fontWeight:600},children:[e.jsx("input",{type:"checkbox",checked:b,onChange:()=>Js(a),style:{width:"16px",height:"16px",cursor:"pointer"}}),e.jsx("span",{children:"সবাইকে নির্বাচন করুন"})]}),e.jsxs("span",{className:"text-muted",children:["(",ve.size,"/",n," জন টিকমার্ককৃত)"]})]}),e.jsx("div",{className:"text-muted text-xs",children:"* প্রিন্ট করার সময় শুধুমাত্র টিকমার্ক দেওয়া শিক্ষার্থীদের তালিকা প্রিন্ট হবে।"})]}),a.length===0?e.jsxs("div",{className:"card empty-state",children:[e.jsx(xs,{size:40,style:{opacity:.3}}),e.jsx("div",{className:"empty-state-title mt-12",children:"কোনো ফলাফল পাওয়া যায়নি"}),e.jsx("p",{className:"text-muted text-sm mt-4",children:"এই বিষয়ের জন্য এখনও কোনো নম্বর এন্ট্রি করা হয়নি।"})]}):e.jsx("div",{className:"card table-container",style:{padding:0},children:e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"mobile-cards exam-filtered-result-cards",style:{padding:0},children:[e.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>Js(a),style:{marginBottom:"12px"},children:b?"সব বাতিল করুন":"সবাইকে নির্বাচন করুন"}),a.map(x=>{var ke,Re,_,k,te,G,he,L,We,Pe,Oe;const f=String(((ke=x.student)==null?void 0:ke._id)||x._id),S=ve.has(f),z=Number(x.marksObtained)||0,P=s>0?Math.round(z/s*100):z,ie=Et(z,s),we=P>=33,Ie=((Re=x.student)==null?void 0:Re.fullName)||((k=(_=x.student)==null?void 0:_.user)==null?void 0:k.fullName)||`${((G=(te=x.student)==null?void 0:te.user)==null?void 0:G.firstName)||""} ${((L=(he=x.student)==null?void 0:he.user)==null?void 0:L.lastName)||""}`.trim()||"—",Ue=((Pe=(We=x.student)==null?void 0:We.currentEnrollment)==null?void 0:Pe.rollNumber)||"—",Qe=((Oe=x.student)==null?void 0:Oe.studentId)||"—";return e.jsxs("div",{className:"mobile-card-item",style:S?{border:"1.5px solid var(--primary-500)"}:void 0,children:[e.jsxs("div",{className:"mobile-card-top",children:[e.jsx("input",{type:"checkbox",checked:S,onChange:()=>va(f),style:{width:"18px",height:"18px",marginTop:"4px",cursor:"pointer",flexShrink:0}}),e.jsxs("div",{style:{flex:1,minWidth:0},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"6px"},children:[e.jsx("h4",{className:"mobile-card-name",children:Ie}),e.jsx("span",{className:`badge ${we?"badge-active":"badge-danger"}`,style:{fontSize:"0.7rem",padding:"2px 8px",flexShrink:0},children:we?"উত্তীর্ণ":"অনুত্তীর্ণ"})]}),e.jsxs("div",{className:"mobile-card-sub",children:["রোল: ",Ue," • আইডি: ",Qe]})]})]}),e.jsxs("div",{className:"mobile-info-grid",style:{gridTemplateColumns:"repeat(3, 1fr)"},children:[e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"প্রাপ্ত নম্বর"}),e.jsxs("span",{className:"val",children:[z," / ",s]})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"শতকরা"}),e.jsxs("span",{className:"val",children:[P,"%"]})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"গ্রেড"}),e.jsx("span",{className:"val",children:ie})]})]})]},f)})]}),e.jsx("div",{className:"desktop-table-view",children:e.jsxs("table",{className:"table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:{width:"45px",textAlign:"center"},children:e.jsx("input",{type:"checkbox",checked:b,onChange:()=>Js(a),title:"সবাইকে নির্বাচন",style:{width:"16px",height:"16px",cursor:"pointer"}})}),e.jsx("th",{style:{width:"60px",textAlign:"center"},children:"রোল"}),e.jsx("th",{children:"শিক্ষার্থীর নাম"}),e.jsx("th",{style:{width:"100px",textAlign:"center"},children:"শিক্ষার্থী আইডি"}),e.jsxs("th",{style:{width:"130px",textAlign:"center"},children:["প্রাপ্ত নম্বর (পূর্ণমান ",s,")"]}),e.jsx("th",{style:{width:"90px",textAlign:"center"},children:"শতকরা"}),e.jsx("th",{style:{width:"90px",textAlign:"center"},children:"গ্রেড"}),e.jsx("th",{style:{width:"110px",textAlign:"center"},children:"ফলাফল"})]})}),e.jsx("tbody",{children:a.map(x=>{var ke,Re,_,k,te,G,he,L,We,Pe,Oe,Fe,_t;const f=String(((ke=x.student)==null?void 0:ke._id)||x._id),S=ve.has(f),z=Number(x.marksObtained)||0,P=s>0?Math.round(z/s*100):z,ie=Et(z,s),we=P>=33,Ie=((Re=x.student)==null?void 0:Re.fullName)||((k=(_=x.student)==null?void 0:_.user)==null?void 0:k.fullName)||`${((G=(te=x.student)==null?void 0:te.user)==null?void 0:G.firstName)||""} ${((L=(he=x.student)==null?void 0:he.user)==null?void 0:L.lastName)||""}`.trim()||"—",Ue=((Pe=(We=x.student)==null?void 0:We.currentEnrollment)==null?void 0:Pe.rollNumber)||"—",Qe=((Oe=x.student)==null?void 0:Oe.studentId)||"—";return e.jsxs("tr",{style:{background:S?"rgba(15, 118, 110, 0.03)":void 0},children:[e.jsx("td",{style:{textAlign:"center"},children:e.jsx("input",{type:"checkbox",checked:S,onChange:()=>va(f),style:{width:"16px",height:"16px",cursor:"pointer"}})}),e.jsx("td",{style:{textAlign:"center",fontFamily:"Inter",fontWeight:600},children:Ue}),e.jsxs("td",{children:[e.jsx("div",{className:"font-semibold",children:Ie}),((_t=(Fe=x.student)==null?void 0:Fe.currentEnrollment)==null?void 0:_t.section)&&e.jsxs("div",{className:"text-xs text-muted",children:["সেকশন: ",x.student.currentEnrollment.section]})]}),e.jsx("td",{style:{textAlign:"center",fontFamily:"Inter",fontSize:"0.85rem"},children:Qe}),e.jsxs("td",{style:{textAlign:"center",fontFamily:"Inter",fontWeight:700,color:"var(--primary)",fontSize:"1rem"},children:[z," ",e.jsxs("span",{className:"text-muted text-xs",style:{fontWeight:400},children:["/ ",s]})]}),e.jsxs("td",{style:{textAlign:"center",fontFamily:"Inter",fontWeight:600},children:[P,"%"]}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("span",{className:`badge ${as(ie)}`,style:{minWidth:"40px",justifyContent:"center"},children:ie})}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("span",{className:`badge ${we?"badge-active":"badge-danger"}`,children:we?"উত্তীর্ণ":"অনুত্তীর্ণ"})})]},f)})})]})})]})})]})})():e.jsxs("div",{className:"card empty-state",children:[e.jsx(ms,{size:48,style:{opacity:.3}}),e.jsx("div",{className:"empty-state-title mt-16",children:"বিষয়ভিত্তিক ফলাফল দেখতে একটি বিষয় নির্বাচন করুন"}),e.jsx("p",{className:"text-muted text-sm mt-8",children:"উপরের ড্রপডাউন থেকে নির্দিষ্ট বিষয় নির্বাচন করলে উক্ত বিষয়ের সকল শিক্ষার্থীর ফলাফল ও পরিসংখ্যান দেখা যাবে।"})]})]}),M==="merit"&&e.jsxs("div",{className:"animate-slide-up",children:[e.jsx("div",{className:"card mb-20 no-print",style:{padding:"16px 20px"},children:e.jsx("div",{className:"flex gap-16",style:{alignItems:"flex-end",justifyContent:"space-between",flexWrap:"wrap"},children:e.jsxs("div",{className:"flex gap-12",style:{alignItems:"flex-end",flexWrap:"wrap"},children:[e.jsxs("div",{className:"form-group",style:{marginBottom:0,minWidth:"180px"},children:[e.jsx("label",{className:"form-label text-xs",children:"সেকশন ফিল্টার"}),e.jsxs("select",{className:"form-input form-select",value:g,onChange:t=>{const s=t.target.value;T(s),Ss(s)},children:[e.jsx("option",{value:"all",children:"সকল সেকশন (সম্পূর্ণ শ্রেণি)"}),As.map((t,s)=>e.jsxs("option",{value:t,children:["সেকশন ",t]},s))]})]}),e.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:()=>Ss(g),disabled:Ze,style:{display:"inline-flex",alignItems:"center",gap:"6px"},children:[e.jsx(Ys,{size:14,className:Ze?"animate-spin":""})," রিফ্রেশ তালিকা"]}),!$e&&e.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:()=>A("/students/promote"),style:{display:"inline-flex",alignItems:"center",gap:"6px"},title:"এই মেধা তালিকার ভিত্তিতে শিক্ষার্থীদের পরবর্তী ক্লাসে প্রমোশন ও নতুন রোল নম্বর নির্ধারণ করুন",children:[e.jsx(dl,{size:16,style:{color:"var(--primary)"}})," 🎓 মেধা অনুযায়ী নতুন ক্লাসে রোল দিন"]}),e.jsxs("button",{type:"button",className:"btn btn-primary",onClick:()=>St(!0),disabled:Ze||u.length===0,style:{display:"inline-flex",alignItems:"center",gap:"8px"},children:[e.jsx(jt,{size:16})," 🖨️ মেধা তালিকা প্রিন্ট করুন"]})]})})}),e.jsxs("div",{className:"grid grid-4 mb-20",children:[e.jsxs("div",{className:"card text-center",style:{padding:"16px",borderLeft:"4px solid var(--primary)"},children:[e.jsx("div",{className:"text-xs text-muted font-semibold",children:"মোট পরীক্ষার্থী"}),e.jsxs("div",{style:{fontSize:"1.6rem",fontWeight:800,color:"var(--primary)"},children:[u.length," জন"]})]}),e.jsxs("div",{className:"card text-center",style:{padding:"16px",borderLeft:"4px solid #10b981"},children:[e.jsx("div",{className:"text-xs text-muted font-semibold",children:"কৃতকার্য (পাস)"}),e.jsxs("div",{style:{fontSize:"1.6rem",fontWeight:800,color:"#10b981"},children:[u.filter(t=>t.isPassed).length," জন"]})]}),e.jsxs("div",{className:"card text-center",style:{padding:"16px",borderLeft:"4px solid #ef4444"},children:[e.jsx("div",{className:"text-xs text-muted font-semibold",children:"অকৃতকার্য (ফেল)"}),e.jsxs("div",{style:{fontSize:"1.6rem",fontWeight:800,color:"#ef4444"},children:[u.filter(t=>t.subjectsCountWithMarks>0&&!t.isPassed).length," জন"]})]}),e.jsxs("div",{className:"card text-center",style:{padding:"16px",borderLeft:"4px solid #f59e0b",background:"rgba(245, 158, 11, 0.04)"},children:[e.jsx("div",{className:"text-xs text-muted font-semibold",children:"🥇 ১ম স্থান অর্জনকারী"}),e.jsx("div",{style:{fontSize:"1.05rem",fontWeight:800,color:"#d97706",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:((Ra=(Ta=(La=u.find(t=>t.rankNum===1))==null?void 0:La.student)==null?void 0:Ta.user)==null?void 0:Ra.fullName)||((Pa=(Ba=(Ea=u.find(t=>t.rankNum===1))==null?void 0:Ea.student)==null?void 0:Ba.user)==null?void 0:Pa.firstName)||"—"}),u.find(t=>t.rankNum===1)&&e.jsxs("div",{style:{fontSize:"0.75rem",color:"var(--text-muted)"},children:["প্রাপ্ত নম্বর: ",(Oa=u.find(t=>t.rankNum===1))==null?void 0:Oa.totalObtained," (",(Fa=u.find(t=>t.rankNum===1))==null?void 0:Fa.percentage,"%)"]})]})]}),Ze?e.jsx("div",{className:"card flex-center",style:{padding:"60px"},children:e.jsx("div",{className:"spinner"})}):u.length===0?e.jsxs("div",{className:"card empty-state",children:[e.jsx(is,{size:48,style:{opacity:.3}}),e.jsx("div",{className:"empty-state-title mt-16",children:"মেধা তালিকা লোড হয়নি"}),e.jsx("p",{className:"text-muted text-sm mt-8",children:"রিফ্রেশ বাটনে ক্লিক করে ফলাফল লোড করুন।"})]}):e.jsx("div",{className:"card table-container",style:{padding:0,overflowX:"auto",WebkitOverflowScrolling:"touch"},children:e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"mobile-cards exam-merit-cards",style:{padding:0},children:u.map((t,s)=>{var c,m,i,I;const a=t.student,n=((c=a.currentEnrollment)==null?void 0:c.rollNumber)||"—",d=((m=a.user)==null?void 0:m.fullName)||`${((i=a.user)==null?void 0:i.firstName)||""} ${((I=a.user)==null?void 0:I.lastName)||""}`.trim();return e.jsxs("div",{className:"mobile-card-item",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"6px"},children:[e.jsxs("div",{style:{minWidth:0},children:[e.jsx("h4",{className:"mobile-card-name",children:d}),e.jsxs("div",{className:"mobile-card-sub",children:["আইডি: ",a.studentId," • রোল: ",n]})]}),e.jsx("span",{style:{fontSize:"0.75rem",fontWeight:800,padding:"2px 8px",borderRadius:"999px",flexShrink:0,background:"var(--bg-tertiary)",color:"var(--text-primary)"},children:t.rankText})]}),se.length>0&&e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"6px"},children:se.map(j=>{var z;const b=(z=t.studentMarksObj)==null?void 0:z[j._id],x=b==null?void 0:b.marksObtained,f=x!==null&&typeof x=="object"?x.marksObtained??"":x??"",S=f!=null&&f!=="";return e.jsxs("span",{className:"badge badge-info",style:{fontSize:"0.75rem",padding:"3px 8px"},children:[j.name,": ",S?f:"—"]},j._id)})}),e.jsxs("div",{className:"mobile-info-grid",style:{gridTemplateColumns:"repeat(3, 1fr)"},children:[e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"সর্বমোট মার্ক"}),e.jsx("span",{className:"val",children:t.subjectsCountWithMarks===0?"—":`${t.totalObtained} / ${t.totalFullMarks||100}`})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"শতকরা / জিপিএ"}),e.jsx("span",{className:"val",children:t.subjectsCountWithMarks===0?"—":`${t.percentage}% / ${t.gpa||"0.00"}`})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"গ্রেড / স্ট্যাটাস"}),e.jsxs("span",{className:"val",children:[t.overallGrade," • ",t.subjectsCountWithMarks===0?"অনুপস্থিত":t.isIncomplete?"অসম্পূর্ণ":t.isPassed?"উত্তীর্ণ":"অনুত্তীর্ণ"]})]})]})]},a._id||s)})}),e.jsx("div",{className:"desktop-table-view",children:e.jsxs("table",{className:"table",style:{width:"100%",minWidth:`${680+se.length*105}px`},children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:{width:"50px",textAlign:"center"},children:"ক্রম"}),e.jsx("th",{style:{minWidth:"180px"},children:"শিক্ষার্থীর নাম ও আইডি"}),e.jsx("th",{style:{width:"70px",textAlign:"center"},children:"রোল"}),se.map(t=>e.jsxs("th",{style:{textAlign:"center",minWidth:"100px",whiteSpace:"nowrap"},children:[e.jsx("div",{children:t.name}),e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:600,opacity:.85},children:["(",t.totalMarks||100,")"]})]},t._id)),e.jsx("th",{style:{textAlign:"center",minWidth:"120px"},children:"সর্বমোট মার্ক"}),e.jsx("th",{style:{minWidth:"130px",textAlign:"center"},children:"স্থান"}),e.jsx("th",{style:{textAlign:"center",width:"75px"},children:"গ্রেড"}),e.jsx("th",{style:{textAlign:"center",width:"80px"},children:"জিপিএ"}),e.jsx("th",{style:{textAlign:"center",width:"85px"},children:"শতকরা হার"}),e.jsx("th",{style:{textAlign:"center",minWidth:"110px"},children:"স্ট্যাটাস"})]})}),e.jsx("tbody",{children:u.map((t,s)=>{var I,j,b,x,f,S,z;const a=t.student,n=((I=a.currentEnrollment)==null?void 0:I.rollNumber)||"—",d=((j=a.user)==null?void 0:j.fullName)||`${((b=a.user)==null?void 0:b.firstName)||""} ${((x=a.user)==null?void 0:x.lastName)||""}`.trim(),c=t.rankNum===1,m=t.rankNum===2,i=t.rankNum===3;return e.jsxs("tr",{style:{background:c?"rgba(245, 158, 11, 0.08)":m?"rgba(100, 116, 139, 0.05)":i?"rgba(217, 119, 6, 0.05)":"transparent"},children:[e.jsx("td",{style:{textAlign:"center",fontWeight:700,color:"var(--text-muted)"},children:oe(s+1)}),e.jsxs("td",{children:[e.jsx("div",{className:"font-semibold",style:{fontSize:"0.92rem"},children:d}),e.jsxs("div",{className:"text-xs text-muted",children:["আইডি: ",a.studentId," • সেকশন: ",((S=(f=a.currentEnrollment)==null?void 0:f.section)==null?void 0:S.name)||(typeof((z=a.currentEnrollment)==null?void 0:z.section)=="string"?a.currentEnrollment.section:"—")]})]}),e.jsx("td",{style:{textAlign:"center",fontFamily:"Inter",fontWeight:700,fontSize:"0.95rem"},children:n}),se.map(P=>{var Re;const ie=(Re=t.studentMarksObj)==null?void 0:Re[P._id],we=ie==null?void 0:ie.marksObtained,Ie=we!==null&&typeof we=="object"?we.marksObtained??"":we??"",Ue=Ie!=null&&Ie!=="",Qe=Number(P.totalMarks)||100,ke=Ue&&Number(Ie)<Qe*.33;return e.jsx("td",{style:{textAlign:"center",fontFamily:"Inter",fontWeight:700,fontSize:"0.95rem",color:ke?"#dc2626":Ue?"#0f172a":"var(--text-muted)",background:ke?"rgba(239, 68, 68, 0.06)":"transparent"},children:Ue?Ie:"—"},P._id)}),e.jsx("td",{style:{textAlign:"center",fontFamily:"Inter",fontWeight:800,fontSize:"0.95rem",color:"#0f766e"},children:t.subjectsCountWithMarks===0?"—":`${t.totalObtained} / ${t.totalFullMarks||100}`}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("span",{style:{display:"inline-flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:c||m||i?"0.92rem":"0.85rem",color:c?"#b45309":m?"#475569":i?"#c2410c":"inherit",padding:"4px 8px",borderRadius:"6px",background:c?"#fef3c7":m?"#f1f5f9":i?"#ffedd5":"transparent",border:c?"1px solid #fde68a":m?"1px solid #cbd5e1":i?"1px solid #fed7aa":"none"},children:t.rankText})}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("span",{className:`badge ${as(t.overallGrade)}`,style:{fontSize:"0.85rem",width:"45px",justifyContent:"center"},children:t.overallGrade})}),e.jsx("td",{style:{textAlign:"center",fontFamily:"Inter",fontWeight:800,fontSize:"0.92rem",color:t.overallGrade==="F"?"#dc2626":t.gpa==="5.00"?"#0f766e":"#1e293b"},children:t.subjectsCountWithMarks===0?"—":t.gpa||"0.00"}),e.jsx("td",{style:{textAlign:"center",fontFamily:"Inter",fontWeight:700},children:t.subjectsCountWithMarks===0?"—":`${t.percentage}%`}),e.jsx("td",{style:{textAlign:"center"},children:t.subjectsCountWithMarks===0?e.jsx("span",{className:"badge badge-muted",children:"অনুপস্থিত"}):t.isIncomplete?e.jsx("span",{className:"badge badge-warning",style:{background:"#fef3c7",color:"#b45309",border:"1px solid #fde68a"},children:"অসম্পূর্ণ"}):t.isPassed?e.jsx("span",{className:"badge badge-active",children:"উত্তীর্ণ (Pass)"}):e.jsx("span",{className:"badge badge-danger",children:"অনুত্তীর্ণ (Fail)"})})]},a._id||s)})})]})})]})})]}),M==="routine"&&za(!0),M==="seat_plan"&&e.jsx(un,{selectedExam:y,classes:q,user:R}),M==="admit_card"&&e.jsx(jn,{exams:F,classes:q}),M==="hifz_results"&&e.jsx(wn,{embedded:!0}),e.jsx("div",{className:"print-only",children:e.jsx(yl,{roles:fe,style:{marginTop:"40px"}})})]}):M==="annual_combined"?e.jsxs("div",{className:"animate-fade-in",children:[e.jsxs("div",{className:"page-header no-print",children:[e.jsxs("div",{className:"flex gap-16",style:{alignItems:"center"},children:[e.jsx("button",{className:"btn btn-secondary btn-icon",onClick:hs,children:e.jsx(us,{size:18})}),e.jsxs("div",{children:[e.jsxs("h1",{className:"page-title",style:{display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx(is,{size:22,style:{color:"#d97706"}}),e.jsx("span",{children:"বার্ষিক সমন্বিত মেধা তালিকা (Annual Combined Merit List)"})]}),e.jsx("p",{className:"page-subtitle",children:"১ম + ২য় + ৩য় সাময়িক পরীক্ষার মোট প্রাপ্ত নম্বরের ভিত্তিতে চূড়ান্ত সম্মিলিত মেধা স্থান"})]})]}),e.jsx("div",{className:"flex gap-8",children:e.jsxs("button",{className:"btn btn-secondary",onClick:Hn,disabled:de||!H||((Da=H.rankings)==null?void 0:Da.length)===0,style:{display:"inline-flex",alignItems:"center",gap:"6px"},children:[e.jsx(jt,{size:16}),e.jsx("span",{children:"প্রিন্ট করুন"})]})})]}),e.jsx("div",{className:"card mb-20 no-print",style:{padding:"16px",background:"var(--bg-card)"},children:e.jsxs("div",{style:{display:"flex",gap:"16px",alignItems:"center",flexWrap:"wrap"},children:[$e?e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",minWidth:"220px",flexWrap:"wrap"},children:[e.jsx("label",{className:"form-label",style:{margin:0,fontWeight:600},children:"শ্রেণি:"}),Pt&&Rt.length>1?e.jsx("select",{className:"form-input form-select",style:{marginBottom:0,minWidth:"200px"},value:h,onChange:t=>{const s=t.target.value;C(s),zs(s,N)},children:Rt.map(t=>{var d,c,m,i,I,j,b;const s=((c=(d=t.currentEnrollment)==null?void 0:d.classLevel)==null?void 0:c._id)||((m=t.currentEnrollment)==null?void 0:m.classLevel),a=((I=(i=t.currentEnrollment)==null?void 0:i.classLevel)==null?void 0:I.name)||((j=t.currentEnrollment)==null?void 0:j.className)||"শ্রেণি",n=((b=t.user)==null?void 0:b.fullName)||t.name;return e.jsxs("option",{value:s,children:[a," (",n,")"]},t._id)})}):e.jsx("span",{className:"badge badge-info",style:{fontSize:"0.9rem",padding:"6px 14px"},children:((Ha=q.find(t=>String(t._id)===String(h)))==null?void 0:Ha.name)||(Qt==null?void 0:Qt.name)||"আপনার শ্রেণি"})]}):e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",minWidth:"220px"},children:[e.jsx("label",{className:"form-label",style:{margin:0,fontWeight:600},children:"শ্রেণি নির্বাচন:"}),e.jsx("select",{className:"form-input form-select",style:{marginBottom:0},value:h,onChange:t=>{const s=t.target.value;C(s),zs(s,N)},children:q.map(t=>e.jsx("option",{value:t._id,children:t.name},t._id))})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",minWidth:"180px"},children:[e.jsx("label",{className:"form-label",style:{margin:0,fontWeight:600},children:"সেকশন:"}),e.jsxs("select",{className:"form-input form-select",style:{marginBottom:0},value:N,onChange:t=>{const s=t.target.value;U(s),zs(h,s)},children:[e.jsx("option",{value:"all",children:"সকল সেকশন"}),As.map(t=>e.jsx("option",{value:t,children:t},t))]})]}),e.jsxs("button",{className:"btn btn-primary btn-sm",onClick:()=>zs(h,N),disabled:de,style:{marginLeft:"auto",display:"inline-flex",alignItems:"center",gap:"6px"},children:[e.jsx(Ys,{size:14,className:de?"spinner":""}),e.jsx("span",{children:"রিফ্রেশ"})]})]})}),H&&e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:"14px",marginBottom:"20px"},className:"no-print",children:[e.jsxs("div",{className:"card",style:{padding:"16px",borderLeft:"4px solid #0284c7"},children:[e.jsx("div",{style:{fontSize:"0.8rem",color:"var(--text-muted)"},children:"মোট পরীক্ষার্থী"}),e.jsxs("div",{style:{fontSize:"1.4rem",fontWeight:700,color:"#0284c7",marginTop:"4px"},children:[((Ga=H.rankings)==null?void 0:Ga.length)||0," জন"]})]}),e.jsxs("div",{className:"card",style:{padding:"16px",borderLeft:"4px solid #10b981"},children:[e.jsx("div",{style:{fontSize:"0.8rem",color:"var(--text-muted)"},children:"১ম স্থান অধিকারী (Annual Top)"}),e.jsx("div",{style:{fontSize:"1.15rem",fontWeight:700,color:"#10b981",marginTop:"4px"},children:((Ua=(Ya=H.rankings)==null?void 0:Ya.find(t=>t.rank===1))==null?void 0:Ua.name)||"—"}),e.jsxs("div",{style:{fontSize:"0.75rem",color:"var(--text-muted)",marginTop:"2px"},children:["প্রাপ্ত নম্বর: ",((Za=(qa=H.rankings)==null?void 0:qa.find(t=>t.rank===1))==null?void 0:Za.grandTotalObtained)||0]})]}),e.jsxs("div",{className:"card",style:{padding:"16px",borderLeft:"4px solid #f59e0b"},children:[e.jsx("div",{style:{fontSize:"0.8rem",color:"var(--text-muted)"},children:"টার্ম পরীক্ষা উপস্থিতি"}),e.jsxs("div",{style:{fontSize:"0.82rem",color:"var(--text-primary)",marginTop:"6px",lineHeight:1.4},children:[e.jsxs("div",{children:["১ম সাময়িক: ",e.jsx("strong",{children:((Qa=(Va=H.termExams)==null?void 0:Va.term1)==null?void 0:Qa.name)||"অনুপলব্ধ"})]}),e.jsxs("div",{children:["২য় সাময়িক: ",e.jsx("strong",{children:((Ka=(Xa=H.termExams)==null?void 0:Xa.term2)==null?void 0:Ka.name)||"অনুপলব্ধ"})]}),e.jsxs("div",{children:["৩য় সাময়িক: ",e.jsx("strong",{children:((en=(Ja=H.termExams)==null?void 0:Ja.term3)==null?void 0:en.name)||"অনুপলব্ধ"})]})]})]})]}),e.jsx("div",{className:"card",style:{padding:0,overflow:"hidden"},children:de?e.jsxs("div",{style:{padding:"60px",textAlign:"center"},children:[e.jsx("div",{className:"spinner",style:{margin:"0 auto 12px"}}),e.jsx("div",{className:"text-muted",children:"বার্ষিক সমন্বিত মেধা তালিকা তৈরি হচ্ছে..."})]}):!H||((tn=H.rankings)==null?void 0:tn.length)===0?e.jsxs("div",{className:"card empty-state text-center",style:{padding:"40px"},children:[e.jsx(is,{size:42,style:{opacity:.3,margin:"0 auto 12px"}}),e.jsx("h4",{children:"কোনো মেধা তালিকা পাওয়া যায়নি"}),e.jsx("p",{className:"text-muted text-sm",children:"এই শ্রেণির কোনো সাময়িক পরীক্ষার নম্বর এন্ট্রি পাওয়া যায়নি।"})]}):e.jsx("div",{className:"table-responsive",children:e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"mobile-cards exam-annual-merit-cards",style:{padding:0},children:H.rankings.map(t=>e.jsxs("div",{className:"mobile-card-item",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"6px"},children:[e.jsxs("div",{style:{minWidth:0},children:[e.jsx("h4",{className:"mobile-card-name",children:t.name}),e.jsxs("div",{className:"mobile-card-sub",children:["আইডি: ",t.studentCode," • রোল: ",t.rollNumber||"—"]})]}),e.jsx("span",{style:{fontSize:"0.75rem",fontWeight:800,padding:"2px 8px",borderRadius:"999px",flexShrink:0,background:"var(--bg-tertiary)",color:"var(--text-primary)"},children:t.rankText})]}),e.jsxs("div",{className:"mobile-info-grid",style:{gridTemplateColumns:"repeat(3, 1fr)"},children:[e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"১ম সাময়িক"}),e.jsxs("span",{className:"val",children:[t.term1Obtained," / ",t.term1Max]})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"২য় সাময়িক"}),e.jsxs("span",{className:"val",children:[t.term2Obtained," / ",t.term2Max]})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"৩য় সাময়িক"}),e.jsxs("span",{className:"val",children:[t.term3Obtained," / ",t.term3Max]})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"সর্বমোট"}),e.jsxs("span",{className:"val",style:{color:"#d97706"},children:[t.grandTotalObtained," / ",t.grandTotalMaxMarks]})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"শতকরা"}),e.jsxs("span",{className:"val",children:[t.overallPercentage,"%"]})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"গ্রেড"}),e.jsx("span",{className:"val",children:t.overallGrade})]})]})]},t.studentId))}),e.jsx("div",{className:"desktop-table-view",children:e.jsxs("table",{className:"table",style:{width:"100%",borderCollapse:"collapse",fontSize:"0.88rem"},children:[e.jsx("thead",{children:e.jsxs("tr",{style:{background:"var(--bg-secondary)",borderBottom:"1px solid var(--border-color)"},children:[e.jsx("th",{style:{padding:"12px 14px",width:"140px",textAlign:"center"},children:"বার্ষিক মেধা স্থান"}),e.jsx("th",{style:{padding:"12px 14px",width:"60px",textAlign:"center"},children:"রোল"}),e.jsx("th",{style:{padding:"12px 14px"},children:"শিক্ষার্থীর নাম ও আইডি"}),e.jsx("th",{style:{padding:"12px 14px",textAlign:"center"},children:"১ম সাময়িক"}),e.jsx("th",{style:{padding:"12px 14px",textAlign:"center"},children:"২য় সাময়িক"}),e.jsx("th",{style:{padding:"12px 14px",textAlign:"center"},children:"৩য় সাময়িক"}),e.jsx("th",{style:{padding:"12px 14px",textAlign:"center",background:"rgba(245, 158, 11, 0.08)"},children:"সর্বমোট নম্বর (Grand Total)"}),e.jsx("th",{style:{padding:"12px 14px",textAlign:"center"},children:"শতকরা (%)"}),e.jsx("th",{style:{padding:"12px 14px",textAlign:"center"},children:"গ্রেড"})]})}),e.jsx("tbody",{children:H.rankings.map(t=>e.jsxs("tr",{style:{borderBottom:"1px solid var(--border-color)"},children:[e.jsx("td",{style:{textAlign:"center",padding:"10px 14px"},children:e.jsx("span",{style:{display:"inline-block",padding:"3px 8px",borderRadius:"16px",fontWeight:700,fontSize:"0.82rem",background:t.rank===1?"#fef3c7":t.rank===2?"#f1f5f9":t.rank===3?"#ffedd5":"transparent",color:t.rank===1?"#b45309":t.rank===2?"#475569":t.rank===3?"#c2410c":"var(--text-secondary)"},children:t.rankText})}),e.jsx("td",{style:{textAlign:"center",fontFamily:"monospace",fontWeight:600},children:t.rollNumber||"—"}),e.jsxs("td",{style:{padding:"10px 14px"},children:[e.jsx("div",{style:{fontWeight:700,color:"var(--text-primary)"},children:t.name}),e.jsxs("div",{style:{fontSize:"0.74rem",color:"var(--text-muted)"},children:["আইডি: ",t.studentCode]})]}),e.jsxs("td",{style:{textAlign:"center"},children:[t.term1Obtained," ",e.jsxs("span",{style:{fontSize:"0.74rem",color:"var(--text-muted)"},children:["/ ",t.term1Max]})]}),e.jsxs("td",{style:{textAlign:"center"},children:[t.term2Obtained," ",e.jsxs("span",{style:{fontSize:"0.74rem",color:"var(--text-muted)"},children:["/ ",t.term2Max]})]}),e.jsxs("td",{style:{textAlign:"center"},children:[t.term3Obtained," ",e.jsxs("span",{style:{fontSize:"0.74rem",color:"var(--text-muted)"},children:["/ ",t.term3Max]})]}),e.jsxs("td",{style:{textAlign:"center",fontWeight:800,color:"#d97706",fontSize:"0.98rem",background:"rgba(245, 158, 11, 0.05)"},children:[t.grandTotalObtained," ",e.jsxs("span",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:["/ ",t.grandTotalMaxMarks]})]}),e.jsxs("td",{style:{textAlign:"center",fontWeight:600},children:[t.overallPercentage,"%"]}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("span",{className:`badge ${as(t.overallGrade)}`,style:{fontSize:"0.8rem"},children:t.overallGrade})})]},t.studentId))})]})})]})})})]}):M==="seat_plan"?e.jsxs("div",{className:"animate-fade-in",children:[e.jsx("div",{className:"page-header no-print",children:e.jsxs("div",{className:"flex gap-16",style:{alignItems:"center"},children:[e.jsx("button",{className:"btn btn-secondary btn-icon",onClick:hs,children:e.jsx(us,{size:18})}),e.jsxs("div",{children:[e.jsxs("h1",{className:"page-title",style:{display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx(ds,{size:22,style:{color:"#059669"}}),e.jsx("span",{children:"পরীক্ষার সিট প্ল্যান কার্ড (Exam Seat Plan)"})]}),e.jsx("p",{className:"page-subtitle",children:"ডাটাবেজ থেকে শিক্ষার্থী নির্বাচন করে একসাথে ব্যাচ সিট প্ল্যান তৈরি ও প্রিন্ট করুন"})]})]})}),e.jsx(un,{selectedExam:null,classes:q,user:R})]}):M==="admit_card"?e.jsxs("div",{className:"animate-fade-in",children:[e.jsx("div",{className:"page-header no-print",children:e.jsxs("div",{className:"flex gap-16",style:{alignItems:"center"},children:[e.jsx("button",{className:"btn btn-secondary btn-icon",onClick:hs,children:e.jsx(us,{size:18})}),e.jsxs("div",{children:[e.jsxs("h1",{className:"page-title",style:{display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx(Ft,{size:22,style:{color:"#0284c7"}}),e.jsx("span",{children:"প্রবেশপত্র জেনারেটর (Batch Admit Card)"})]}),e.jsx("p",{className:"page-subtitle",children:"ডাটাবেজ থেকে শ্রেণি ও শিক্ষার্থী নির্বাচন করে ব্যাচ প্রবেশপত্র তৈরি ও প্রিন্ট করুন"})]})]})}),e.jsx(jn,{exams:F,classes:q})]}):M==="routine"?za(!1):M==="hifz_results"?e.jsxs("div",{className:"animate-fade-in",children:[e.jsx("div",{className:"page-header no-print",children:e.jsxs("div",{className:"flex gap-16",style:{alignItems:"center"},children:[e.jsx("button",{className:"btn btn-secondary btn-icon",onClick:hs,children:e.jsx(us,{size:18})}),e.jsxs("div",{children:[e.jsxs("h1",{className:"page-title",style:{display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx(ms,{size:22,style:{color:"#059669"}}),e.jsx("span",{children:"হিফজ, নাজেরা ও মক্তব ফলাফল"})]}),e.jsx("p",{className:"page-subtitle",children:"বালক ও বালিকা শাখা ➔ বিভাগ ➔ উপ-শাখা ও পরীক্ষা অনুযায়ী নম্বর এন্ট্রি ও প্রিন্ট"})]})]})}),e.jsx(wn,{embedded:!0})]}):e.jsxs("div",{children:[e.jsxs("div",{className:"page-header",style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"14px",marginBottom:"20px"},children:[e.jsxs("div",{style:{minWidth:"220px"},children:[e.jsx("h1",{className:"page-title",style:{marginBottom:"4px"},children:"পরীক্ষা ও ফলাফল"}),e.jsx("p",{className:"page-subtitle",style:{margin:0},children:Ps?"আপনার শ্রেণির সমস্ত পরীক্ষা এবং ফলাফল বিবরণী":Pt?"আপনার সন্তানের শ্রেণির সমস্ত পরীক্ষা এবং ফলাফল বিবরণী":`শাখা: ${Xe} • মাদ্রাসার সমস্ত পরীক্ষা এবং পরীক্ষার ফলাফল পরিচালনা`})]}),e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"center",gap:"8px"},children:[e.jsxs("button",{type:"button",className:"btn btn-secondary",style:{display:"inline-flex",alignItems:"center",gap:"6px",padding:"7px 12px",fontSize:"0.82rem",whiteSpace:"nowrap",borderColor:"#2563eb",color:"#1d4ed8",background:"rgba(37, 99, 235, 0.08)"},onClick:()=>{ks("routine"),$e?Is():gs()},children:[e.jsx(Gt,{size:15,style:{color:"#2563eb"}}),e.jsx("span",{children:"পরীক্ষার রুটিন"})]}),!$e&&e.jsxs("button",{type:"button",className:"btn btn-secondary",style:{display:"inline-flex",alignItems:"center",gap:"6px",padding:"7px 12px",fontSize:"0.82rem",whiteSpace:"nowrap",borderColor:"#059669",color:"#047857",background:"rgba(5, 150, 105, 0.08)"},onClick:()=>ks("seat_plan"),children:[e.jsx(ds,{size:15,style:{color:"#059669"}}),e.jsx("span",{children:"সিট প্ল্যান"})]}),!$e&&e.jsxs("button",{type:"button",className:"btn btn-secondary",style:{display:"inline-flex",alignItems:"center",gap:"6px",padding:"7px 12px",fontSize:"0.82rem",whiteSpace:"nowrap",borderColor:"#10b981",color:"#065f46",background:"rgba(16, 185, 129, 0.12)",fontWeight:700},onClick:()=>ks("hifz_results"),children:[e.jsx(ms,{size:15,style:{color:"#059669"}}),e.jsx("span",{children:"হিফজ ও নাজেরা ফলাফল"})]}),!$e&&e.jsxs("button",{type:"button",className:"btn btn-secondary",style:{display:"inline-flex",alignItems:"center",gap:"6px",padding:"7px 12px",fontSize:"0.82rem",whiteSpace:"nowrap",borderColor:"#0284c7",color:"#0369a1",background:"rgba(2, 132, 199, 0.08)"},onClick:()=>ks("admit_card"),children:[e.jsx(Ft,{size:15,style:{color:"#0284c7"}}),e.jsx("span",{children:"প্রবেশপত্র"})]}),e.jsxs("button",{type:"button",className:"btn btn-secondary",style:{display:"inline-flex",alignItems:"center",gap:"6px",padding:"7px 12px",fontSize:"0.82rem",whiteSpace:"nowrap",borderColor:"#f59e0b",color:"#b45309",background:"rgba(245, 158, 11, 0.08)"},onClick:()=>{ks("annual_combined");let t=h;t||($e&&(Qt!=null&&Qt._id)?t=Qt._id:q.length>0&&(t=q[0]._id)),t&&(C(t),zs(t,N))},children:[e.jsx(is,{size:15,style:{color:"#d97706"}}),e.jsx("span",{children:"সমন্বিত মেধা তালিকা"})]}),["super_admin","admin","principal","teacher"].includes(R==null?void 0:R.userType)&&e.jsxs("button",{className:"btn btn-primary",style:{display:"inline-flex",alignItems:"center",gap:"6px",padding:"7px 14px",fontSize:"0.82rem",whiteSpace:"nowrap"},onClick:()=>ht(!0),children:[e.jsx(rs,{size:15}),e.jsx("span",{children:"নতুন পরীক্ষা"})]})]})]}),Pt&&Rt.length>1&&e.jsxs("div",{className:"card mb-20 no-print",style:{padding:"12px 18px",background:"var(--card-bg, #fff)",border:"1px solid #3b82f6",borderRadius:"10px",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"12px"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx(bs,{size:18,style:{color:"#2563eb"}}),e.jsx("span",{style:{fontWeight:700,fontSize:"0.92rem",color:"var(--text-primary)"},children:"সন্তান নির্বাচন করুন:"})]}),e.jsx("select",{className:"form-input form-select",style:{minWidth:"220px",maxWidth:"340px",marginBottom:0,fontWeight:600},value:Vt,onChange:t=>Rn(t.target.value),children:Rt.map(t=>{var d,c,m,i,I,j,b;const s=((d=t.user)==null?void 0:d.fullName)||`${((c=t.user)==null?void 0:c.firstName)||""} ${((m=t.user)==null?void 0:m.lastName)||""}`.trim()||t.name||"শিক্ষার্থী",a=((I=(i=t.currentEnrollment)==null?void 0:i.classLevel)==null?void 0:I.name)||((j=t.currentEnrollment)==null?void 0:j.className)||"",n=(b=t.currentEnrollment)!=null&&b.rollNumber?` (রোল: ${t.currentEnrollment.rollNumber})`:"";return e.jsxs("option",{value:t._id,children:[s," — ",a,n]},t._id)})})]}),Pt&&Rt.length===1&&e.jsxs("div",{className:"card mb-16 no-print",style:{padding:"10px 16px",display:"flex",alignItems:"center",gap:"8px",fontSize:"0.9rem",color:"var(--text-muted)"},children:[e.jsx(bs,{size:16,style:{color:"#2563eb"}}),e.jsx("span",{children:"শিক্ষার্থী:"}),e.jsx("strong",{style:{color:"var(--text-primary)"},children:((sn=Rt[0].user)==null?void 0:sn.fullName)||`${((an=Rt[0].user)==null?void 0:an.firstName)||""} ${((nn=Rt[0].user)==null?void 0:nn.lastName)||""}`.trim()}),e.jsxs("span",{className:"badge badge-info",style:{fontSize:"0.78rem",marginLeft:"4px"},children:[((rn=(ln=Rt[0].currentEnrollment)==null?void 0:ln.classLevel)==null?void 0:rn.name)||"শ্রেণি",(dn=Rt[0].currentEnrollment)!=null&&dn.rollNumber?` • রোল: ${Rt[0].currentEnrollment.rollNumber}`:""]})]}),Ps&&Qt&&e.jsxs("div",{className:"card mb-16 no-print",style:{padding:"10px 16px",display:"flex",alignItems:"center",gap:"8px",fontSize:"0.9rem",color:"var(--text-muted)"},children:[e.jsx(bs,{size:16,style:{color:"#2563eb"}}),e.jsx("span",{children:"আপনার শ্রেণি:"}),e.jsx("span",{className:"badge badge-info",style:{fontSize:"0.82rem",marginLeft:"4px"},children:Qt.name||"শ্রেণি"})]}),qe?e.jsx("div",{className:"flex-center",style:{padding:"60px"},children:e.jsx("div",{className:"spinner"})}):F.length===0?e.jsxs("div",{className:"card empty-state",children:[e.jsx(Ft,{size:48,style:{opacity:.3}}),e.jsx("div",{className:"empty-state-title mt-16",children:"কোনো পরীক্ষা পাওয়া যায়নি"}),e.jsx("p",{className:"text-muted mt-8",children:"এখনও কোনো পরীক্ষা শিডিউল করা হয়নি।"})]}):e.jsx("div",{className:"grid grid-2",children:F.map(t=>{var s,a;return e.jsxs("div",{className:"card animate-slide-up",style:{display:"flex",flexDirection:"column",gap:"16px"},children:[e.jsxs("div",{className:"flex-between",children:[e.jsxs("div",{children:[e.jsxs("h3",{style:{fontSize:"1.25rem",marginBottom:"4px",display:"flex",alignItems:"center",gap:"8px",flexWrap:"wrap"},children:[e.jsx("span",{children:t.name}),t.examCategory==="term_exam"&&e.jsxs("span",{className:"badge badge-info",style:{fontSize:"0.68rem",padding:"2px 7px"},children:["টার্ম ",t.termNumber||1]}),t.examCategory==="monthly_test"&&e.jsxs("span",{className:"badge badge-success",style:{fontSize:"0.68rem",padding:"2px 7px"},children:["মাসিক টেস্ট (",((s=oa.find(n=>n.value===t.month))==null?void 0:s.label.split(" ")[0])||t.month,")"]}),t.examCategory==="model_test"&&e.jsxs("span",{className:"badge badge-warning",style:{fontSize:"0.68rem",padding:"2px 7px"},children:["মডেল টেস্ট ",t.termNumber||1]}),t.examCategory==="weekly_sabina"&&e.jsx("span",{className:"badge",style:{fontSize:"0.68rem",padding:"2px 7px",background:"rgba(16, 185, 129, 0.15)",color:"#10b981",border:"1px solid rgba(16, 185, 129, 0.3)"},children:"সাপ্তাহিক সবিনা পরীক্ষা"}),t.examCategory==="tanzim_board"&&e.jsx("span",{className:"badge",style:{fontSize:"0.68rem",padding:"2px 7px",background:"rgba(139, 92, 246, 0.15)",color:"#8b5cf6",border:"1px solid rgba(139, 92, 246, 0.3)"},children:"তানজিমুল মাদারিস বোর্ড"}),t.examCategory==="huffaz_board"&&e.jsx("span",{className:"badge",style:{fontSize:"0.68rem",padding:"2px 7px",background:"rgba(236, 72, 153, 0.15)",color:"#ec4899",border:"1px solid rgba(236, 72, 153, 0.3)"},children:"হুফফাজুল কুরআন বোর্ড"})]}),e.jsxs("div",{className:"text-sm text-muted",children:["শ্রেণি: ",((a=t.classLevel)==null?void 0:a.name)||"সকল শ্রেণি",t.examCategory==="monthly_test"&&e.jsx("span",{style:{marginLeft:"8px",color:"var(--primary)"},children:"• ৪টি নির্ধারিত বিষয়"})]})]}),e.jsx("span",{className:`badge ${Jn(t.status)}`,children:Kn(t.status)})]}),e.jsxs("div",{className:"flex gap-16 text-sm text-muted",children:[e.jsxs("span",{children:["শুরু: ",t.startDate?Ms(t.startDate):"অজানা"]}),t.endDate&&e.jsxs("span",{children:["শেষ: ",Ms(t.endDate)]})]}),e.jsxs("div",{className:"flex gap-8",style:{borderTop:"1px solid var(--border-color)",paddingTop:"16px",marginTop:"auto",flexWrap:"wrap"},children:[e.jsxs("button",{className:"btn btn-primary",style:{flex:1,minWidth:"100px",fontSize:"0.85rem",padding:"8px 10px",display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"6px"},onClick:()=>ya(t,"marks"),children:[e.jsx(Ft,{size:14}),e.jsx("span",{children:$e?"ফলাফল দেখুন":"নম্বর এন্ট্রি"})]}),!$e&&e.jsxs("button",{className:"btn btn-secondary",style:{flex:1,minWidth:"110px",fontSize:"0.85rem",padding:"8px 10px",display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"6px"},onClick:()=>ya(t,"merit"),children:[e.jsx(is,{size:14,style:{color:"#d97706"}}),e.jsx("span",{children:"মেধা তালিকা"})]}),["super_admin","admin","principal","teacher"].includes(R==null?void 0:R.userType)&&e.jsx("button",{className:"btn btn-secondary btn-icon",onClick:()=>Bn(t),title:"সম্পাদনা",children:e.jsx(aa,{size:16})}),["super_admin","admin","principal"].includes(R==null?void 0:R.userType)&&e.jsx("button",{className:"btn btn-secondary btn-icon text-danger",onClick:()=>Pn(t._id),title:"মুছে ফেলুন",children:e.jsx(Ls,{size:16})})]})]},t._id)})}),rt&&e.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,backdropFilter:"blur(4px)"},onClick:t=>{t.target===t.currentTarget&&sa()},children:e.jsxs("div",{className:"card animate-scale-up",style:{width:"100%",maxWidth:"520px",margin:"20px"},children:[e.jsxs("div",{className:"flex-between mb-24",children:[e.jsx("h2",{style:{fontSize:"1.25rem"},children:je?"পরীক্ষার তথ্য সম্পাদন":"নতুন পরীক্ষা শিডিউল করুন"}),e.jsx("button",{className:"btn-icon",onClick:sa,type:"button",children:e.jsx(rs,{size:20,style:{transform:"rotate(45deg)"}})})]}),e.jsxs("form",{onSubmit:On,children:[e.jsxs("div",{className:"form-group",children:[e.jsx("label",{className:"form-label",style:{fontWeight:700,color:"#0f766e"},children:"পরীক্ষার ক্যাটাগরি *"}),e.jsx("select",{name:"examCategory",className:"form-input form-select",required:!0,value:Y.examCategory,onChange:t=>{const s=t.target.value;let a="";s==="term_exam"?a="১ম সাময়িক পরীক্ষা":s==="model_test"?a="১ম মডেল টেস্ট":s==="monthly_test"?a="জানুয়ারি মাসের মাসিক ক্লাস টেস্ট":s==="weekly_sabina"?a="সাপ্তাহিক সবিনা পরীক্ষা":s==="tanzim_board"?a="তানজিমুল মাদারিস বোর্ড পরীক্ষা":s==="huffaz_board"?a="হুফফাজুল কুরআন বোর্ড পরীক্ষা":a="সাধারণ পরীক্ষা",Ae(n=>({...n,examCategory:s,name:a,termNumber:1,month:"january",selectedSubjects:[]})),Y.classLevel&&ws(Y.classLevel)},children:Rl.map(t=>e.jsx("option",{value:t.value,children:t.label},t.value))})]}),Y.examCategory==="term_exam"&&e.jsxs("div",{className:"form-group",children:[e.jsx("label",{className:"form-label",style:{fontWeight:600},children:"টার্ম নির্বাচন করুন *"}),e.jsxs("select",{name:"termNumber",className:"form-input form-select",value:Y.termNumber,onChange:t=>{const s=parseInt(t.target.value)||1,a={1:"১ম সাময়িক পরীক্ষা",2:"২য় সাময়িক পরীক্ষা",3:"৩য় সাময়িক পরীক্ষা (বার্ষিক)"};Ae(n=>({...n,termNumber:s,name:a[s]||`${s}ম সাময়িক পরীক্ষা`}))},children:[e.jsx("option",{value:"1",children:"১ম সাময়িক পরীক্ষা"}),e.jsx("option",{value:"2",children:"২য় সাময়িক পরীক্ষা"}),e.jsx("option",{value:"3",children:"৩য় সাময়িক পরীক্ষা (বার্ষিক পরীক্ষা)"})]})]}),Y.examCategory==="model_test"&&e.jsxs("div",{className:"form-group",children:[e.jsx("label",{className:"form-label",style:{fontWeight:600},children:"মডেল টেস্ট নম্বর *"}),e.jsxs("select",{name:"termNumber",className:"form-input form-select",value:Y.termNumber,onChange:t=>{const s=parseInt(t.target.value)||1,a={1:"১ম মডেল টেস্ট",2:"২য় মডেল টেস্ট",3:"৩য় মডেল টেস্ট"};Ae(n=>({...n,termNumber:s,name:a[s]||`${s}ম মডেল টেস্ট`}))},children:[e.jsx("option",{value:"1",children:"১ম মডেল টেস্ট"}),e.jsx("option",{value:"2",children:"২য় মডেল টেস্ট"}),e.jsx("option",{value:"3",children:"৩য় মডেল টেস্ট"})]})]}),Y.examCategory==="monthly_test"&&e.jsxs("div",{className:"form-group",children:[e.jsx("label",{className:"form-label",style:{fontWeight:600},children:"মাসিক পরীক্ষার মাস *"}),e.jsx("select",{name:"month",className:"form-input form-select",value:Y.month,onChange:t=>{const s=t.target.value,a=oa.find(d=>d.value===s),n=a?a.label.split(" ")[0]:s;Ae(d=>({...d,month:s,name:`${n} মাসের মাসিক ক্লাস টেস্ট`}))},children:oa.map(t=>e.jsx("option",{value:t.value,children:t.label},t.value))})]}),e.jsxs("div",{className:"form-group",children:[e.jsx("label",{className:"form-label",children:"পরীক্ষার নাম *"}),e.jsx("input",{type:"text",name:"name",className:"form-input",required:!0,value:Y.name,onChange:Os,placeholder:"যেমন: ১ম সাময়িক পরীক্ষা ২০২৪"})]}),e.jsxs("div",{className:"form-group",children:[e.jsx("label",{className:"form-label",children:"শ্রেণি *"}),e.jsxs("select",{name:"classLevel",className:"form-input form-select",required:!0,value:Y.classLevel,onChange:t=>{const s=t.target.value;Ae(a=>({...a,classLevel:s,selectedSubjects:[]})),ws(s)},children:[e.jsx("option",{value:"",children:"সকল শ্রেণি / শ্রেণি নির্বাচন করুন"}),q.map(t=>e.jsx("option",{value:t._id,children:t.name},t._id))]})]}),Y.examCategory==="monthly_test"&&e.jsxs("div",{className:"form-group",style:{background:"rgba(16, 185, 129, 0.05)",padding:"14px",borderRadius:"10px",border:"1px solid rgba(16, 185, 129, 0.25)",marginBottom:"16px"},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"8px"},children:[e.jsx("label",{className:"form-label",style:{margin:0,fontWeight:700,color:"#065f46"},children:"সিলেবাস অনুযায়ী ৪টি বিষয় নির্বাচন করুন *"}),e.jsxs("span",{style:{fontSize:"0.78rem",fontWeight:700,padding:"2px 8px",borderRadius:"12px",background:Y.selectedSubjects.length===4?"#10b981":"#f59e0b",color:"#fff"},children:["নির্বাচিত: ",Y.selectedSubjects.length,"/৪ টি"]})]}),Y.classLevel?ee.length===0?e.jsx("div",{style:{fontSize:"0.82rem",color:"var(--text-muted)"},children:"এই শ্রেণির জন্য কোনো বিষয় পাওয়া যায়নি।"}):e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(180px, 1fr))",gap:"8px",maxHeight:"160px",overflowY:"auto"},children:ee.map(t=>{const s=Y.selectedSubjects.includes(t._id);return e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:"8px",padding:"6px 10px",borderRadius:"6px",background:s?"rgba(16, 185, 129, 0.15)":"var(--bg-card)",border:s?"1px solid #10b981":"1px solid var(--border-color)",cursor:"pointer",fontSize:"0.84rem"},children:[e.jsx("input",{type:"checkbox",checked:s,onChange:()=>{const a=Y.selectedSubjects;if(s)Ae(n=>({...n,selectedSubjects:a.filter(d=>d!==t._id)}));else{if(a.length>=4){V({type:"error",message:"মাসিক পরীক্ষার জন্য সর্বোচ্চ ৪টি বিষয় নির্বাচন করতে পারবেন"});return}Ae(n=>({...n,selectedSubjects:[...a,t._id]}))}}}),e.jsx("span",{children:t.name})]},t._id)})}):e.jsx("div",{style:{fontSize:"0.82rem",color:"var(--text-muted)"},children:"প্রথমে উপরের ড্রপডাউন থেকে একটি শ্রেণি নির্বাচন করুন।"})]}),e.jsxs("div",{className:"grid grid-2",style:{gap:"16px"},children:[e.jsxs("div",{className:"form-group",children:[e.jsx("label",{className:"form-label",children:"শুরুর তারিখ"}),e.jsx("input",{type:"date",name:"startDate",className:"form-input",value:Y.startDate,onChange:Os})]}),e.jsxs("div",{className:"form-group",children:[e.jsx("label",{className:"form-label",children:"শেষের তারিখ"}),e.jsx("input",{type:"date",name:"endDate",className:"form-input",value:Y.endDate,onChange:Os})]})]}),e.jsxs("div",{className:"form-group",children:[e.jsx("label",{className:"form-label",children:"অবস্থা (Status)"}),e.jsxs("select",{name:"status",className:"form-input form-select",value:Y.status,onChange:Os,children:[e.jsx("option",{value:"upcoming",children:"আসন্ন (Upcoming)"}),e.jsx("option",{value:"ongoing",children:"চলমান (Ongoing)"}),e.jsx("option",{value:"completed",children:"সমাপ্ত (Completed)"}),e.jsx("option",{value:"published",children:"ফলাফল প্রকাশিত (Published)"})]})]}),e.jsxs("div",{className:"flex gap-16 mt-24",style:{justifyContent:"flex-end"},children:[e.jsx("button",{type:"button",className:"btn btn-secondary",onClick:sa,children:"বাতিল"}),e.jsx("button",{type:"submit",className:"btn btn-primary",disabled:gt,children:gt?"সংরক্ষণ হচ্ছে...":"সংরক্ষণ করুন"})]})]})]})})]}),Rs&&e.jsx("div",{className:"modal-overlay",style:{zIndex:1200},children:e.jsxs("div",{className:"modal-content",style:{maxWidth:"920px",width:"96%",maxHeight:"92vh",overflowY:"auto",borderRadius:"16px"},children:[e.jsxs("div",{className:"modal-header",style:{background:"#f8fafc",borderBottom:"1px solid var(--border-color)",padding:"16px 24px"},children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"modal-title",style:{display:"flex",alignItems:"center",gap:"8px",fontSize:"1.2rem",color:"#0f766e",margin:0},children:[e.jsx(Gt,{size:22,style:{color:"#0f766e"}}),e.jsx("span",{children:Ns?"পরীক্ষার রুটিন সম্পাদনা":"নতুন পরীক্ষার রুটিন তৈরি"})]}),e.jsx("p",{style:{margin:"2px 0 0 0",fontSize:"0.8rem",color:"var(--text-secondary)"},children:"শ্রেণি ও বিভাগ নির্বাচন করে বিষয়ভিত্তিক পরীক্ষার সময়সূচি সহজে তৈরি ও প্রকাশ করুন"})]}),e.jsx("button",{type:"button",className:"btn btn-ghost btn-icon",onClick:()=>cs(!1),title:"বন্ধ করুন",children:e.jsx(ca,{size:20})})]}),e.jsxs("form",{onSubmit:Un,children:[e.jsxs("div",{className:"modal-body",style:{display:"flex",flexDirection:"column",gap:"18px",padding:"20px 24px"},children:[e.jsxs("div",{style:{background:"#f8fafc",padding:"14px 16px",borderRadius:"12px",border:"1px solid #e2e8f0",display:"flex",flexDirection:"column",gap:"12px"},children:[e.jsxs("div",{className:"form-group",style:{marginBottom:0,width:"100%"},children:[e.jsx("label",{className:"form-label",style:{fontWeight:700,fontSize:"0.85rem",marginBottom:"4px",color:"#0f172a"},children:"রুটিনের শিরোনাম *"}),e.jsx("input",{type:"text",className:"form-input",style:{width:"100%",height:"36px",fontSize:"0.9rem",padding:"6px 12px",borderRadius:"8px"},placeholder:"যেমন: ১ম সাময়িক পরীক্ষা ২০২৬ — পরীক্ষার রুটিন",value:At.title,onChange:t=>Tt(s=>({...s,title:t.target.value})),required:!0})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(180px, 1fr))",gap:"10px"},children:[e.jsxs("div",{className:"form-group",style:{marginBottom:0},children:[e.jsx("label",{className:"form-label",style:{fontWeight:600,fontSize:"0.8rem",marginBottom:"4px"},children:"বিভাগ (Stream) *"}),e.jsxs("select",{className:"form-input form-select",style:{width:"100%",height:"36px",fontSize:"0.85rem",padding:"6px 10px",borderRadius:"8px"},value:At.stream,onChange:t=>Tt(s=>({...s,stream:t.target.value})),required:!0,children:[e.jsx("option",{value:"noorani",children:"📖 নূরানী বিভাগ (Noorani)"}),e.jsx("option",{value:"hifz",children:"🕌 হিফজ বিভাগ (Hifz)"}),e.jsx("option",{value:"kitab",children:"📚 কিতাব বিভাগ (Kitab)"})]})]}),e.jsxs("div",{className:"form-group",style:{marginBottom:0},children:[e.jsx("label",{className:"form-label",style:{fontWeight:600,fontSize:"0.8rem",marginBottom:"4px"},children:"সংশ্লিষ্ট পরীক্ষা *"}),e.jsxs("select",{className:"form-input form-select",style:{width:"100%",height:"36px",fontSize:"0.85rem",padding:"6px 10px",borderRadius:"8px"},value:At.exam,onChange:t=>{const s=F.find(a=>a._id===t.target.value);Tt(a=>({...a,exam:t.target.value,examName:s?s.name:""}))},required:!0,children:[e.jsx("option",{value:"",children:"পরীক্ষা নির্বাচন করুন"}),F.map(t=>e.jsx("option",{value:t._id,children:t.name},t._id))]})]}),e.jsxs("div",{className:"form-group",style:{marginBottom:0},children:[e.jsx("label",{className:"form-label",style:{fontWeight:600,fontSize:"0.8rem",marginBottom:"4px"},children:"শ্রেণি (Class Level)"}),e.jsxs("select",{className:"form-input form-select",style:{width:"100%",height:"36px",fontSize:"0.85rem",padding:"6px 10px",borderRadius:"8px"},value:At.classLevel,onChange:t=>{const s=t.target.value,a=q.find(n=>n._id===s);Tt(n=>({...n,classLevel:s,className:a?a.name:""})),s&&ws(s)},children:[e.jsx("option",{value:"",children:"সাধারণ / সকল শ্রেণি"}),q.map(t=>e.jsx("option",{value:t._id,children:t.name},t._id))]})]}),e.jsxs("div",{className:"form-group",style:{marginBottom:0},children:[e.jsx("label",{className:"form-label",style:{fontWeight:600,fontSize:"0.8rem",marginBottom:"4px"},children:"স্ট্যাটাস"}),e.jsxs("select",{className:"form-input form-select",style:{width:"100%",height:"36px",fontSize:"0.85rem",padding:"6px 10px",borderRadius:"8px"},value:At.status,onChange:t=>Tt(s=>({...s,status:t.target.value})),children:[e.jsx("option",{value:"published",children:"🟢 প্রকাশিত (Published)"}),e.jsx("option",{value:"draft",children:"⚪ খসড়া (Draft)"})]})]})]}),e.jsxs("div",{className:"form-group",style:{marginBottom:0,width:"100%"},children:[e.jsx("label",{className:"form-label",style:{fontWeight:600,fontSize:"0.8rem",marginBottom:"4px"},children:"পরীক্ষার্থীদের জন্য বিশেষ নির্দেশনাবলী"}),e.jsx("textarea",{className:"form-input",rows:"2",style:{width:"100%",fontSize:"0.82rem",padding:"6px 10px",borderRadius:"8px",resize:"vertical"},placeholder:"যেমন: পরীক্ষা শুরুর ১৫ মিনিট পূর্বে নিজ নিজ আসনে উপস্থিত থাকতে হবে...",value:At.instructions,onChange:t=>Tt(s=>({...s,instructions:t.target.value}))})]})]}),e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"8px",marginBottom:"10px"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx("h3",{style:{margin:0,fontWeight:700,fontSize:"0.92rem",color:"#0f172a",display:"flex",alignItems:"center",gap:"6px"},children:e.jsx("span",{children:"📋 সময়সূচি ও বিষয়ের তালিকা"})}),e.jsxs("span",{style:{fontSize:"0.75rem",background:"#e0f2fe",color:"#0369a1",padding:"2px 8px",borderRadius:"12px",fontWeight:700},children:[oe(At.schedule.length),"টি বিষয়"]})]}),e.jsxs("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap",alignItems:"center"},children:[ee&&ee.length>0&&e.jsx("button",{type:"button",className:"btn btn-secondary",onClick:Yn,style:{fontSize:"0.8rem",padding:"5px 10px",display:"inline-flex",alignItems:"center",gap:"4px",borderColor:"#0f766e",color:"#0f766e",background:"rgba(15, 118, 110, 0.06)"},title:"নির্বাচিত শ্রেণির সকল নির্ধারিত বিষয় এক ক্লিকে সময়সূচিতে যোগ করুন",children:e.jsx("span",{children:"⚡ শ্রেণির সকল বিষয় যোগ করুন"})}),e.jsxs("button",{type:"button",className:"btn btn-primary",onClick:Zn,style:{fontSize:"0.8rem",padding:"5px 10px",display:"inline-flex",alignItems:"center",gap:"4px"},children:[e.jsx(rs,{size:14})," ",e.jsx("span",{children:"সারি যোগ করুন"})]})]})]}),e.jsxs("div",{className:"routine-form-desktop-rows",style:{display:"flex",flexDirection:"column",gap:"6px"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",padding:"6px 10px",background:"#0f766e",color:"#ffffff",borderRadius:"8px",fontSize:"0.78rem",fontWeight:700},children:[e.jsx("span",{style:{width:"28px",textAlign:"center",flexShrink:0},children:"#"}),e.jsx("span",{style:{width:"135px",flexShrink:0},children:"তারিখ"}),e.jsx("span",{style:{width:"62px",textAlign:"center",flexShrink:0},children:"বার"}),e.jsx("span",{style:{flex:1,minWidth:"150px"},children:"পরীক্ষার বিষয়"}),e.jsx("span",{style:{width:"60px",textAlign:"center",flexShrink:0},children:"পূর্ণমান"}),e.jsx("span",{style:{width:"168px",textAlign:"center",flexShrink:0},children:"সময়সূচি (শুরু — শেষ)"}),e.jsx("span",{style:{width:"55px",textAlign:"center",flexShrink:0},children:"কক্ষ"}),e.jsx("span",{style:{width:"28px",flexShrink:0}})]}),At.schedule.map((t,s)=>{var a;return e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",padding:"4px 10px",background:s%2===1?"#f8fafc":"#ffffff",border:"1px solid #e2e8f0",borderRadius:"8px",boxShadow:"0 1px 2px rgba(0,0,0,0.02)",transition:"border-color 0.15s"},children:[e.jsx("span",{style:{width:"28px",height:"28px",borderRadius:"50%",background:"#0f766e",color:"#fff",fontSize:"0.75rem",fontWeight:700,display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:oe(s+1)}),e.jsx("input",{type:"date",className:"form-input",style:{width:"135px",padding:"4px 6px",fontSize:"0.82rem",height:"32px",flexShrink:0,borderRadius:"6px"},value:t.date||"",onChange:n=>{const d=n.target.value;Ce(s,"date",d),d&&Ce(s,"day",Cs(d))},required:!0}),e.jsx("span",{style:{width:"62px",textAlign:"center",background:t.day?"#ecfdf5":"#f8fafc",color:t.day?"#065f46":"#94a3b8",border:`1px solid ${t.day?"#a7f3d0":"#e2e8f0"}`,padding:"4px 0",borderRadius:"6px",fontSize:"0.78rem",fontWeight:700,flexShrink:0,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},title:t.day||"তারিখ দিলে স্বয়ংক্রিয় আসবে",children:t.day||"স্বয়ংক্রিয়"}),e.jsx("div",{style:{flex:1,minWidth:"150px",display:"flex",gap:"4px",alignItems:"center"},children:ee&&ee.length>0?e.jsxs(e.Fragment,{children:[e.jsxs("select",{className:"form-input form-select",style:{width:"100%",padding:"4px 8px",fontSize:"0.82rem",height:"32px",borderRadius:"6px"},value:t.subject||((a=ee.find(n=>n.name===t.subjectName))==null?void 0:a._id)||"custom",onChange:n=>{const d=n.target.value;if(d==="custom")Ce(s,"subject","custom");else{const c=ee.find(m=>m._id===d);c&&(Ce(s,"subject",c._id),Ce(s,"subjectName",c.name),Ce(s,"totalMarks",Number(c.totalMarks)||100))}},required:!0,children:[e.jsx("option",{value:"",children:"বিষয় বেছে নিন"}),ee.map(n=>e.jsxs("option",{value:n._id,children:[n.name," (",n.totalMarks||100," নম্বর)"]},n._id)),e.jsx("option",{value:"custom",children:"✏️ অন্যান্য বিষয় (কাস্টম টাইপ)"})]}),(t.subject==="custom"||!ee.some(n=>n._id===t.subject)&&t.subjectName)&&e.jsx("input",{type:"text",className:"form-input",style:{width:"130px",padding:"4px 6px",fontSize:"0.8rem",height:"32px",flexShrink:0,borderRadius:"6px"},placeholder:"বিষয়ের নাম...",value:t.subjectName||"",onChange:n=>{Ce(s,"subjectName",n.target.value),Ce(s,"subject",n.target.value)},required:!0})]}):e.jsx("input",{type:"text",className:"form-input",style:{width:"100%",padding:"4px 8px",fontSize:"0.82rem",height:"32px",borderRadius:"6px"},placeholder:"যেমন: বাংলা / আল-কুরআন",value:t.subjectName||"",onChange:n=>{Ce(s,"subjectName",n.target.value),Ce(s,"subject",n.target.value)},required:!0})}),e.jsx("input",{type:"text",inputMode:"decimal",className:"form-input",style:{width:"60px",textAlign:"center",padding:"4px 2px",fontSize:"0.82rem",height:"32px",flexShrink:0,borderRadius:"6px"},placeholder:"১০০",value:t.totalMarks||"",onChange:n=>Ce(s,"totalMarks",n.target.value)}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"3px",width:"168px",flexShrink:0},children:[e.jsx("input",{type:"text",className:"form-input",style:{width:"80px",textAlign:"center",padding:"4px 2px",fontSize:"0.78rem",height:"32px",borderRadius:"6px"},placeholder:"০৯:৩০",value:t.startTime||"",onChange:n=>Ce(s,"startTime",n.target.value)}),e.jsx("span",{style:{color:"#94a3b8",fontSize:"0.75rem",userSelect:"none"},children:"—"}),e.jsx("input",{type:"text",className:"form-input",style:{width:"80px",textAlign:"center",padding:"4px 2px",fontSize:"0.78rem",height:"32px",borderRadius:"6px"},placeholder:"১২:৩০",value:t.endTime||"",onChange:n=>Ce(s,"endTime",n.target.value)})]}),e.jsx("input",{type:"text",className:"form-input",style:{width:"55px",textAlign:"center",padding:"4px 2px",fontSize:"0.8rem",height:"32px",flexShrink:0,borderRadius:"6px"},placeholder:"১০১",value:t.roomNo||"",onChange:n=>Ce(s,"roomNo",n.target.value)}),e.jsx("button",{type:"button",className:"btn btn-ghost btn-icon",style:{color:"#ef4444",padding:"4px",width:"28px",height:"28px",flexShrink:0},onClick:()=>ka(s),disabled:At.schedule.length<=1,title:"এই বিষয়টি মুছুন",children:e.jsx(Ls,{size:15})})]},s)})]}),e.jsx("div",{className:"routine-form-mobile-cards",style:{display:"none",flexDirection:"column",gap:"8px"},children:At.schedule.map((t,s)=>{var a;return e.jsxs("div",{style:{background:"#ffffff",border:"1px solid #cbd5e1",borderRadius:"10px",padding:"8px 10px",boxShadow:"0 1px 3px rgba(0,0,0,0.03)",display:"flex",flexDirection:"column",gap:"6px"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px",width:"100%"},children:[e.jsx("span",{style:{width:"24px",height:"24px",borderRadius:"50%",background:"#0f766e",color:"#fff",fontSize:"0.72rem",fontWeight:700,display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:oe(s+1)}),e.jsx("input",{type:"date",className:"form-input",style:{flex:1,padding:"4px 6px",fontSize:"0.8rem",height:"30px",borderRadius:"6px"},value:t.date||"",onChange:n=>{const d=n.target.value;Ce(s,"date",d),d&&Ce(s,"day",Cs(d))},required:!0}),e.jsx("span",{style:{background:t.day?"#ecfdf5":"#f8fafc",color:t.day?"#065f46":"#94a3b8",border:`1px solid ${t.day?"#a7f3d0":"#e2e8f0"}`,padding:"2px 8px",borderRadius:"6px",fontSize:"0.72rem",fontWeight:700,flexShrink:0},children:t.day||"বার"}),e.jsx("button",{type:"button",className:"btn btn-ghost btn-icon",style:{color:"#ef4444",padding:"3px",width:"26px",height:"26px",flexShrink:0},onClick:()=>ka(s),disabled:At.schedule.length<=1,title:"মুছুন",children:e.jsx(Ls,{size:14})})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"5px",width:"100%"},children:[e.jsx("div",{style:{flex:1,minWidth:"95px"},children:ee&&ee.length>0?e.jsxs("select",{className:"form-input form-select",style:{width:"100%",padding:"3px 6px",fontSize:"0.78rem",height:"30px",borderRadius:"6px"},value:t.subject||((a=ee.find(n=>n.name===t.subjectName))==null?void 0:a._id)||"custom",onChange:n=>{const d=n.target.value;if(d==="custom")Ce(s,"subject","custom");else{const c=ee.find(m=>m._id===d);c&&(Ce(s,"subject",c._id),Ce(s,"subjectName",c.name),Ce(s,"totalMarks",Number(c.totalMarks)||100))}},required:!0,children:[e.jsx("option",{value:"",children:"বিষয়..."}),ee.map(n=>e.jsx("option",{value:n._id,children:n.name},n._id)),e.jsx("option",{value:"custom",children:"✏️ কাস্টম"})]}):e.jsx("input",{type:"text",className:"form-input",style:{width:"100%",padding:"3px 6px",fontSize:"0.78rem",height:"30px",borderRadius:"6px"},placeholder:"বিষয়...",value:t.subjectName||"",onChange:n=>{Ce(s,"subjectName",n.target.value),Ce(s,"subject",n.target.value)},required:!0})}),ee&&ee.length>0&&(t.subject==="custom"||!ee.some(n=>n._id===t.subject)&&t.subjectName)&&e.jsx("input",{type:"text",className:"form-input",style:{width:"70px",padding:"3px 4px",fontSize:"0.75rem",height:"30px",flexShrink:0,borderRadius:"6px"},placeholder:"নাম...",value:t.subjectName||"",onChange:n=>{Ce(s,"subjectName",n.target.value),Ce(s,"subject",n.target.value)},required:!0}),e.jsx("input",{type:"text",inputMode:"decimal",className:"form-input",style:{width:"45px",textAlign:"center",padding:"2px",fontSize:"0.78rem",height:"30px",flexShrink:0,borderRadius:"6px"},placeholder:"পূর্ণমান",value:t.totalMarks||"",onChange:n=>Ce(s,"totalMarks",n.target.value),title:"পূর্ণমান"}),e.jsx("input",{type:"text",className:"form-input",style:{width:"65px",textAlign:"center",padding:"2px",fontSize:"0.75rem",height:"30px",flexShrink:0,borderRadius:"6px"},placeholder:"০৯:৩০",value:t.startTime||"",onChange:n=>Ce(s,"startTime",n.target.value),title:"শুরুর সময়"}),e.jsx("input",{type:"text",className:"form-input",style:{width:"40px",textAlign:"center",padding:"2px",fontSize:"0.75rem",height:"30px",flexShrink:0,borderRadius:"6px"},placeholder:"কক্ষ",value:t.roomNo||"",onChange:n=>Ce(s,"roomNo",n.target.value),title:"কক্ষ নম্বর"})]})]},s)})})]})]}),e.jsxs("div",{className:"modal-footer",style:{display:"flex",justifyContent:"space-between",alignItems:"center",background:"#f8fafc",padding:"16px 24px",borderTop:"1px solid var(--border-color)"},children:[e.jsx("span",{style:{fontSize:"0.8rem",color:"var(--text-secondary)"},children:"* সকল তথ্য যাচাই করে সংরক্ষণ করুন"}),e.jsxs("div",{style:{display:"flex",gap:"10px"},children:[e.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>cs(!1),disabled:bt,children:"বাতিল"}),e.jsx("button",{type:"submit",className:"btn btn-primary",disabled:bt,children:bt?"সংরক্ষণ হচ্ছে...":Ns?"রুটিন আপডেট করুন":"রুটিন প্রকাশ করুন"})]})]})]})]})}),Bt&&e.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1050,backdropFilter:"blur(4px)"},onClick:t=>{t.target===t.currentTarget&&St(!1)},children:e.jsxs("div",{className:"card animate-scale-up",style:{width:"100%",maxWidth:"480px",margin:"20px"},children:[e.jsxs("div",{className:"flex-between mb-20",style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"20px"},children:[e.jsxs("h2",{style:{fontSize:"1.2rem",display:"flex",alignItems:"center",gap:"8px",margin:0,fontWeight:700},children:[e.jsx(jt,{size:20,style:{color:"var(--primary)"}})," মেধা তালিকা প্রিন্ট ও পৃষ্ঠা বিন্যাস"]}),e.jsx("button",{className:"btn-icon",onClick:()=>St(!1),type:"button",children:e.jsx(rs,{size:20,style:{transform:"rotate(45deg)"}})})]}),e.jsxs("div",{className:"form-group mb-20",style:{marginBottom:"20px"},children:[e.jsx("label",{className:"form-label",style:{fontWeight:700,marginBottom:"8px",display:"block",fontSize:"0.9rem"},children:"পৃষ্ঠা বিন্যাস (Page Orientation) নির্বাচন করুন:"}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:"12px"},children:[e.jsxs("button",{type:"button",onClick:()=>Se("landscape"),style:{padding:"12px 14px",borderRadius:"8px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:"6px",fontWeight:xe==="landscape"?700:500,background:xe==="landscape"?"rgba(15, 118, 110, 0.1)":"var(--bg-tertiary, #f8fafc)",border:xe==="landscape"?"2px solid #0f766e":"1px solid var(--border-color, #e2e8f0)",color:xe==="landscape"?"#0f766e":"var(--text-primary)",transition:"all 0.2s"},children:[e.jsx("span",{style:{fontSize:"1.6rem"},children:"📑"}),e.jsx("span",{style:{fontSize:"0.95rem"},children:"ল্যান্ডস্কেপ (Landscape)"}),e.jsx("span",{style:{fontSize:"0.74rem",opacity:.85,color:xe==="landscape"?"#0f766e":"#64748b"},children:"(সুপারিশকৃত - বহু বিষয়ের জন্য)"})]}),e.jsxs("button",{type:"button",onClick:()=>Se("portrait"),style:{padding:"12px 14px",borderRadius:"8px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:"6px",fontWeight:xe==="portrait"?700:500,background:xe==="portrait"?"rgba(15, 118, 110, 0.1)":"var(--bg-tertiary, #f8fafc)",border:xe==="portrait"?"2px solid #0f766e":"1px solid var(--border-color, #e2e8f0)",color:xe==="portrait"?"#0f766e":"var(--text-primary)",transition:"all 0.2s"},children:[e.jsx("span",{style:{fontSize:"1.6rem"},children:"📄"}),e.jsx("span",{style:{fontSize:"0.95rem"},children:"পোর্ট্রেট (Portrait)"}),e.jsx("span",{style:{fontSize:"0.74rem",opacity:.85,color:xe==="portrait"?"#0f766e":"#64748b"},children:"(উল্লম্ব সাধারণ প্রিন্ট)"})]})]})]}),e.jsxs("div",{className:"form-group mb-24",style:{marginBottom:"24px"},children:[e.jsx("label",{className:"form-label",style:{fontWeight:700,marginBottom:"8px",display:"block",fontSize:"0.9rem"},children:"প্রিন্ট কপিতে স্বাক্ষরকারী পদবিসমূহ:"}),e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px"},children:["শ্রেণি শিক্ষক","প্রতিষ্ঠান প্রধান","পরিচালক","প্রধান শিক্ষক, নূরানী বিভাগ","প্রধান শিক্ষিকা, বালিকা শাখা"].map(t=>{const s=fe.includes(t);return e.jsxs("button",{type:"button",onClick:()=>{let a;if(s){if(fe.length<=1)return;a=fe.filter(n=>n!==t)}else a=[...fe,t];lt(a);try{localStorage.setItem("annur_footer_roles__exams",JSON.stringify(a))}catch{}},className:`btn btn-sm ${s?"btn-primary":"btn-ghost"}`,style:{fontSize:"0.82rem",padding:"4px 10px"},children:[s?"✓ ":"+ "," ",t]},t)})})]}),e.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:"12px"},children:[e.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>St(!1),style:{flex:1},children:"বাতিল"}),e.jsxs("button",{type:"button",className:"btn btn-primary",onClick:()=>{St(!1),Qn(xe,fe)},style:{flex:2,display:"flex",alignItems:"center",justifyContent:"center",gap:"6px"},children:[e.jsx(jt,{size:16})," প্রিন্ট প্রিভিউ শুরু করুন"]})]})]})}),e.jsx(_n,{isOpen:!!ts,onClose:()=>vs(null),onConfirmPrint:t=>{var s;ts&&(((s=ts.schedule)==null?void 0:s.kind)==="matrix"?Mn(ts,$,t):Vn(ts,t))},modalTitle:"পরীক্ষার রুটিন প্রিন্ট সেটিংস"}),e.jsx("style",{children:`
        @keyframes slideDown {
          from { transform: translateY(-20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .exam-tabs-strip {
          display: flex;
          align-items: center;
          gap: 8px;
          border-bottom: 1px solid var(--border-color, #e2e8f0);
          padding-bottom: 10px;
          flex-wrap: nowrap !important;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .exam-tabs-strip::-webkit-scrollbar {
          display: none;
        }
        .exam-tab-btn {
          border-radius: 8px;
          padding: 7px 13px;
          font-size: 0.85rem;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          white-space: nowrap !important;
          flex-shrink: 0;
          transition: all 0.15s ease;
        }
        @media (max-width: 768px) {
          .exam-tabs-strip {
            gap: 6px;
            padding-bottom: 8px;
          }
          .exam-tab-btn {
            padding: 6px 10px;
            font-size: 0.78rem;
            gap: 4px;
          }
        }
        @media print {
          @page {
            size: A4 portrait;
            margin: 10mm 12mm;
          }
          .no-print, .page-header, .sidebar, .topbar {
            display: none !important;
          }
          .print-only {
            display: block !important;
          }
          body {
            background: #fff !important;
            color: #000 !important;
          }
          .card {
            border: 1px solid #cbd5e1 !important;
            box-shadow: none !important;
          }
        }
        @media screen {
          .print-only {
            display: none !important;
          }
        }
        @media (max-width: 768px) {
          .routine-desktop-table {
            display: none !important;
          }
          .routine-mobile-cards {
            display: flex !important;
          }
          .routine-form-desktop-rows {
            display: none !important;
          }
          .routine-form-mobile-cards {
            display: flex !important;
          }
        }
        @media (min-width: 769px) {
          .routine-desktop-table {
            display: block !important;
          }
          .routine-mobile-cards {
            display: none !important;
          }
          .routine-form-desktop-rows {
            display: flex !important;
          }
          .routine-form-mobile-cards {
            display: none !important;
          }
        }
      `})]})}export{pi as default};
