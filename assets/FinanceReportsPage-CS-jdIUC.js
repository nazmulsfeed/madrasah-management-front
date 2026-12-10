import{i as Ct,a as Tt,u as Rt,r as l,v as Pt,j as e,a9 as xt,R as Mt,o as z,a8 as Et,Q as Ft,C as pt,U as _t,H as ht,h as Bt,W as Dt,_ as Yt,X as Ot,c as D}from"./index-BQg1NuGC.js";import{u as Ht}from"./useTabSearchParam-DhUxU6mJ.js";import{g as Ut,f as I}from"./helpers-CljGnr5z.js";import{g as Gt,a as Jt,b as Qt}from"./madrasahPrintUtils-Jjq-64Kz.js";import{M as Xt}from"./MadrasahLetterhead-cIZjHAyc.js";import{D as gt,P as Zt}from"./PrintSignatureRoleSelector-Ddc9AFWs.js";import{P as qt}from"./PrintFooterSignatures-vXTY3PiB.js";import{L as mt}from"./loader-CKipQAB4.js";import{C as ft}from"./calendar-DJkcNaSI.js";import{P as Kt}from"./printer-DPmeJSfK.js";import{F as Vt}from"./file-spreadsheet-JBnke2yE.js";import{C as yt}from"./circle-alert-D8FziMja.js";import{T as k}from"./trending-down-BiciixzZ.js";import{D as L}from"./dollar-sign-B9EPAU9S.js";import{C as en}from"./circle-x-Q_oGkr2M.js";import{S as tn}from"./shield-check-Dzz_TZ3w.js";import{C as nn}from"./circle-check-C_ipQnth.js";import{S as sn}from"./save-8xHC1ywb.js";import"./plus-BTSMj71K.js";/**
 * @license lucide-react v0.447.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rn=Ct("Pen",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}]]);function kn(){var V,ee,te,ne,se,re,ie,le,ae,oe,de,ce,xe,pe,he,ge,me,fe,ye,be,ue,je,Se,Ne,ve,we,ze,Ie,ke,Le,We,Ae,$e,Ce,Te,Re,Pe,Me,Ee,Fe,_e,Be,De,Ye,Oe,He,Ue,Ge,Je,Qe,Xe,Ze,qe;const{user:bt}=Tt(),N=Rt(),{madrasahName:ut,branchName:Y,address:ln,phone:an}=Ut(bt),j=new Date,O=`${j.getFullYear()}-${String(j.getMonth()+1).padStart(2,"0")}`,[d,W]=Ht("overview",["overview","salary_sheet"]),[c,A]=l.useState(O),[b,H]=l.useState("portrait"),[$,jt]=l.useState(()=>{try{const t=localStorage.getItem("annur_footer_roles__finance_reports");return t?JSON.parse(t):gt}catch{return gt}}),[n,St]=l.useState(null),[s,U]=l.useState(null),[C,G]=l.useState(!0),[J,T]=l.useState(""),[R,Nt]=l.useState(""),[P,vt]=l.useState(!0),[u,M]=l.useState("all"),[wt,v]=l.useState(!1),[x,zt]=l.useState(null),[E,F]=l.useState(""),[_,Q]=l.useState(!1),[X,Z]=l.useState(null),q=t=>{zt(t),F(t.baseSalary?String(t.baseSalary):""),v(!0)},It=async t=>{var r;if(t.preventDefault(),!!x)try{if(Q(!0),(r=(await D.post("/reports/update-staff-salary",{staffId:x._id,teacherId:x.teacherId,salary:Number(E)||0})).data)!=null&&r.success){const h=Number(E)||0;U(y=>{if(!y)return y;const g=(y.salarySheet||[]).map(m=>m._id===x._id||x.teacherId&&m.teacherId===x.teacherId?{...m,baseSalary:h}:m);return{...y,salarySheet:g}}),v(!1),Z({type:"success",message:`${x.name}-এর বেতন ৳${h.toLocaleString("en-IN")} সংরক্ষণ করা হয়েছে`}),setTimeout(()=>Z(null),4e3)}}catch(a){console.error("Error updating salary:",a),alert("বেতন সংরক্ষণ করতে সমস্যা হয়েছে")}finally{Q(!1)}},B=async(t=c)=>{var r,a,h,y;try{G(!0),T("");const[g,m]=await Promise.all([D.get("/reports/finance",{params:{month:t}}),D.get("/reports/teacher-salary-sheet",{params:{month:t}}).catch(w=>(console.warn("Salary sheet fetch error:",w),{data:{success:!1,data:null}}))]);(r=g.data)!=null&&r.success?St(g.data.data):T("আর্থিক রিপোর্ট তথ্য পাওয়া যায়নি।"),(a=m.data)!=null&&a.success&&U(m.data.data)}catch(g){console.error("Error fetching finance reports:",g),T(((y=(h=g.response)==null?void 0:h.data)==null?void 0:y.message)||"রিপোর্ট লোড করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।")}finally{G(!1)}};l.useEffect(()=>{B(c)},[c]);const kt=(t=b)=>{var g,m,w,Ke,Ve,et,tt,nt,st,rt,it,lt,at,ot,dt,ct;const r=window.open("","_blank","width=1000,height=850");if(!r){window.print();return}const a=d==="salary_sheet"?"মাসিক শিক্ষক ও কর্মচারী বেতন বিবরণী ও মাস্টাররোল":"সার্বিক আর্থিক সমন্বিত বিবরণী ও অডিট রিপোর্ট";let h="";d==="salary_sheet"?h=`
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 8.5pt; font-weight: 600;">
          <span>মোট শিক্ষক ও কর্মচারী: ${p.length} জন</span>
          <span>পরিশোধিত: ${((g=s==null?void 0:s.stats)==null?void 0:g.paidCount)||0} জন | বকেয়া: ${((m=s==null?void 0:s.stats)==null?void 0:m.unpaidCount)||0} জন</span>
          <span>মোট পরিশোধিত বেতন: ৳${(((w=s==null?void 0:s.stats)==null?void 0:w.totalSalaryPaid)||0).toLocaleString("en-IN")}</span>
        </div>
        <table class="print-table">
          <thead>
            <tr>
              <th style="width: 30px;">ক্র.</th>
              <th>শিক্ষক/কর্মচারীর নাম</th>
              <th>পদবি</th>
              <th>মোবাইল</th>
              <th style="text-align: right;">মূল বেতন (৳)</th>
              <th style="text-align: right;">পরিশোধিত (৳)</th>
              <th style="text-align: center;">স্ট্যাটাস</th>
              <th style="text-align: center;">ভাউচার ও তারিখ</th>
              <th style="text-align: center; width: 95px;">স্বাক্ষর / টিপসই</th>
            </tr>
          </thead>
          <tbody>
            ${p.map((i,S)=>`
              <tr>
                <td style="text-align: center;">${S+1}</td>
                <td style="font-weight: 700;">${i.name}</td>
                <td>${i.designation||"—"}</td>
                <td style="font-family: monospace;">${i.phone||"—"}</td>
                <td style="text-align: right; font-family: monospace;">
                  ${i.baseSalary>0?"৳"+i.baseSalary.toLocaleString("en-IN"):"—"}
                </td>
                <td style="text-align: right; font-family: monospace; font-weight: 700;">
                  ৳${(i.paidAmount||0).toLocaleString("en-IN")}
                </td>
                <td style="text-align: center; font-weight: 700; font-size: 8.5pt;">
                  ${i.status==="paid"?'<span style="color:#059669;">পরিশোধিত</span>':'<span style="color:#dc2626;">বকেয়া</span>'}
                </td>
                <td style="text-align: center; font-size: 8pt;">
                  ${i.voucherNumber?`#${i.voucherNumber} (${I(i.paymentDate)})`:"—"}
                </td>
                <td style="height: 32px; text-align: center;"></td>
              </tr>
            `).join("")}
            <tr style="background: #f8fafc; font-weight: 800;">
              <td colspan="5" style="text-align: right;">সর্বমোট পরিশোধিত বেতন:</td>
              <td style="text-align: right; font-family: monospace;">
                ৳${(((Ke=s==null?void 0:s.stats)==null?void 0:Ke.totalSalaryPaid)||0).toLocaleString("en-IN")}
              </td>
              <td colspan="3"></td>
            </tr>
          </tbody>
        </table>
      `:n&&(h=`
        <h3 style="font-size: 10.5pt; font-weight: 700; margin: 12px 0 5px 0; border-bottom: 1px solid #334155; padding-bottom: 3px;">
          ১. আয় ও ব্যয়ের সারসংক্ষেপ (${o})
        </h3>
        <table class="print-table">
          <thead>
            <tr>
              <th>বিবরণ</th>
              <th style="text-align: right;">দৈনিক (আজ)</th>
              <th style="text-align: right;">মাসিক (${o})</th>
              <th style="text-align: right;">বার্ষিক (চলতি বছর)</th>
              <th style="text-align: right;">আজীবন (Lifetime)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="font-weight: 700;">মোট আয় (Total Income)</td>
              <td style="text-align: right;">৳${(((Ve=n.daily)==null?void 0:Ve.income)||0).toLocaleString("en-IN")}</td>
              <td style="text-align: right; font-weight: 700;">৳${(((et=n.monthly)==null?void 0:et.income)||0).toLocaleString("en-IN")}</td>
              <td style="text-align: right;">৳${(((tt=n.yearly)==null?void 0:tt.income)||0).toLocaleString("en-IN")}</td>
              <td style="text-align: right;">৳${(((nt=n.lifetime)==null?void 0:nt.income)||0).toLocaleString("en-IN")}</td>
            </tr>
            <tr>
              <td style="font-weight: 700;">মোট ব্যয় (Total Expense)</td>
              <td style="text-align: right;">৳${(((st=n.daily)==null?void 0:st.expense)||0).toLocaleString("en-IN")}</td>
              <td style="text-align: right; font-weight: 700;">৳${(((rt=n.monthly)==null?void 0:rt.expense)||0).toLocaleString("en-IN")}</td>
              <td style="text-align: right;">৳${(((it=n.yearly)==null?void 0:it.expense)||0).toLocaleString("en-IN")}</td>
              <td style="text-align: right;">৳${(((lt=n.lifetime)==null?void 0:lt.expense)||0).toLocaleString("en-IN")}</td>
            </tr>
            <tr style="background: #f8fafc; font-weight: 800;">
              <td>নিট উদ্বৃত্ত / ঘাটতি (Surplus)</td>
              <td style="text-align: right;">৳${(((at=n.daily)==null?void 0:at.surplus)||0).toLocaleString("en-IN")}</td>
              <td style="text-align: right;">৳${(((ot=n.monthly)==null?void 0:ot.surplus)||0).toLocaleString("en-IN")}</td>
              <td style="text-align: right;">৳${(((dt=n.yearly)==null?void 0:dt.surplus)||0).toLocaleString("en-IN")}</td>
              <td style="text-align: right;">৳${(((ct=n.lifetime)==null?void 0:ct.surplus)||0).toLocaleString("en-IN")}</td>
            </tr>
            <tr>
              <td colspan="2" style="font-weight: 700;">শিক্ষার্থীদের মোট বকেয়া (Student Dues): ৳${(n.totalDues||0).toLocaleString("en-IN")}</td>
              <td colspan="3" style="font-weight: 700;">মোট দান ও অনুদান (Donations): ৳${(n.totalDonation||0).toLocaleString("en-IN")}</td>
            </tr>
          </tbody>
        </table>

        <h3 style="font-size: 10.5pt; font-weight: 700; margin: 14px 0 5px 0; border-bottom: 1px solid #334155; padding-bottom: 3px;">
          ২. খাতভিত্তিক ব্যয়ের বিবরণী (Category-wise Expenses)
        </h3>
        <table class="print-table">
          <thead>
            <tr>
              <th style="width: 35px;">ক্র.</th>
              <th>ব্যয়ের খাত (Expense Account)</th>
              <th style="text-align: right; width: 140px;">পরিমাণ (৳)</th>
              <th style="text-align: center; width: 85px;">শতকরা হার (%)</th>
            </tr>
          </thead>
          <tbody>
            ${(n.categoryExpense||[]).map((i,S)=>{const $t=f>0?Math.round(Number(i.amount)/f*100):0;return`
                <tr>
                  <td style="text-align: center;">${S+1}</td>
                  <td>${i.category}</td>
                  <td style="text-align: right; font-weight: 700;">৳${Number(i.amount).toLocaleString("en-IN")}</td>
                  <td style="text-align: center;">${$t}%</td>
                </tr>
              `}).join("")}
            ${!n.categoryExpense||n.categoryExpense.length===0?'<tr><td colspan="4" style="text-align:center; padding:10px;">কোনো ব্যয় রেকর্ড পাওয়া যায়নি</td></tr>':""}
            <tr style="background: #f8fafc; font-weight: 800;">
              <td colspan="2" style="text-align: right;">মোট ব্যয়:</td>
              <td style="text-align: right;">৳${f.toLocaleString("en-IN")}</td>
              <td style="text-align: center;">100%</td>
            </tr>
          </tbody>
        </table>

        ${n.teacherSalary&&n.teacherSalary.length>0?`
          <div style="margin-top: 14px;">
            <h3 style="font-size: 10.5pt; font-weight: 700; margin: 12px 0 5px 0; border-bottom: 1px solid #334155; padding-bottom: 3px;">
              ৩. শিক্ষক ও স্টাফ বেতন সংক্ষিপ্ত হিসাব
            </h3>
            <table class="print-table">
              <thead>
                <tr>
                  <th style="width: 35px;">ক্র.</th>
                  <th>শিক্ষক/কর্মচারী</th>
                  <th style="text-align: center; width: 85px;">ভাউচার সংখ্যা</th>
                  <th style="text-align: right; width: 130px;">এই মাসে প্রাপ্ত (৳)</th>
                  <th style="text-align: right; width: 130px;">সর্বমোট প্রদানকৃত (৳)</th>
                </tr>
              </thead>
              <tbody>
                ${n.teacherSalary.slice(0,15).map((i,S)=>`
                  <tr>
                    <td style="text-align: center;">${S+1}</td>
                    <td style="font-weight: 600;">${i.teacher}</td>
                    <td style="text-align: center;">${i.voucherCount||1} টি</td>
                    <td style="text-align: right; font-weight: 700;">৳${(i.monthPaid||0).toLocaleString("en-IN")}</td>
                    <td style="text-align: right; font-weight: 700;">৳${(i.totalPaid||0).toLocaleString("en-IN")}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `:""}
      `);const y=`<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <title>${ut} — ${a} (${o})</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style id="page-orientation-style">
    ${Gt(t,{wrap:!1})}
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
    .print-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 8px;
      margin-bottom: 8px;
      font-size: 8.8pt;
    }
    .print-table th, .print-table td {
      border: 1px solid #cbd5e1;
      padding: 4px 6px;
      color: #0f172a;
    }
    .print-table th {
      background-color: #f1f5f9;
      font-weight: 700;
      text-align: center;
      font-size: 8.8pt;
    }
    .print-table tr:nth-child(even) { background: #f8fafc; }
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
        padding-top: 20px !important;
        page-break-inside: avoid !important;
        break-inside: avoid !important;
      }
    }
  </style>
</head>
<body>
  <div class="no-print no-print-bar">
    <div style="font-weight: 700;">🖨️ ${a} — প্রিন্ট প্রিভিউ</div>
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
        ${Jt({title:a,orientation:t,metaLeft:`<strong>মাস/সময়কাল:</strong> ${o} | <strong>শাখা:</strong> ${Y}`,metaRight:`<strong>তারিখ:</strong> ${new Date().toLocaleDateString("bn-BD",{year:"numeric",month:"long",day:"numeric"})}`})}

        ${h}
      </div>

      <!-- Footer Signatures (Guaranteed anchored to the bottom of the page) -->
      <div style="margin-top: auto; padding-top: 18px;">
        ${Qt($)}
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
</html>`;r.document.open(),r.document.write(y),r.document.close()},Lt=()=>{kt(b)},Wt=()=>{const t=`${j.getFullYear()}-${String(j.getMonth()+1).padStart(2,"0")}`;A(t)},At=()=>{const t=new Date(j.getFullYear(),j.getMonth()-1,1),r=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}`;A(r)},o=l.useMemo(()=>{if(!c)return"";const[t,r]=c.split("-").map(Number),a=new Date(t,r-1,1);try{return a.toLocaleDateString("bn-BD",{month:"long",year:"numeric"})}catch{return c}},[c]),p=l.useMemo(()=>s!=null&&s.salarySheet?s.salarySheet.filter(t=>Pt([t.name,t.designation,t.phone],R,{wholeWords:P})?u==="paid"?t.status==="paid":u==="unpaid"?t.status==="unpaid":!0:!1):[],[s,R,P,u]),f=l.useMemo(()=>n!=null&&n.categoryExpense?n.categoryExpense.reduce((t,r)=>t+(Number(r.amount)||0),0):0,[n]),K=t=>{N("/expense-vouchers",{state:{openModal:!0,payeeName:t.name,amount:t.baseSalary>0?t.baseSalary:"",description:`${t.name} - ${o} মাসের বেতন বাবদ`,date:new Date().toISOString().split("T")[0]}})};return C&&!n?e.jsxs("div",{className:"page-container flex-center",style:{minHeight:"60vh",flexDirection:"column",gap:"16px"},children:[e.jsx(mt,{className:"spin text-primary",size:44}),e.jsx("p",{className:"text-muted font-medium",children:"আর্থিক রিপোর্ট ও বেতন বিবরণী প্রস্তুত করা হচ্ছে..."})]}):e.jsxs("div",{className:"page-container animate-fade-in",style:{paddingBottom:"60px"},children:[e.jsx("style",{children:`
        @media print {
          @page {
            size: A4 ${b};
            margin: ${b==="landscape"?"6mm 8mm":"6mm 10mm"};
          }
          html, body, #root, .page-container {
            height: 100% !important;
            min-height: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
          }
          .screen-only {
            display: none !important;
          }
          .print-only {
            display: block !important;
          }
          .print-sheet-container {
            display: flex !important;
            flex-direction: column !important;
            min-height: 100% !important;
            justify-content: space-between !important;
            box-sizing: border-box !important;
          }
          .print-content-layer {
            display: flex !important;
            flex-direction: column !important;
            min-height: 100% !important;
            flex: 1 1 auto !important;
            justify-content: space-between !important;
          }
          .print-footer-signatures-wrap {
            margin-top: auto !important;
            padding-top: 24px !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            page-break-after: avoid !important;
            break-after: avoid !important;
          }
          .print-table {
            width: 100% !important;
            border-collapse: collapse !important;
            margin-top: 8px !important;
            font-size: 9.5pt !important;
          }
          .print-table th, .print-table td {
            border: 1px solid #94a3b8 !important;
            padding: 4px 6px !important;
            color: #000000 !important;
          }
          .print-table th {
            background-color: #f1f5f9 !important;
            font-weight: 700 !important;
            text-align: center !important;
          }
          thead {
            display: table-header-group !important;
          }
          tr {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
        }
        @media screen {
          .print-only {
            display: none !important;
          }
        }
      `}),e.jsxs("div",{className:"screen-only",children:[e.jsxs("div",{className:"page-header",style:{flexWrap:"wrap",gap:"16px",alignItems:"center"},children:[e.jsx("div",{children:e.jsxs("div",{className:"flex-center gap-8 mb-4",style:{justifyContent:"flex-start"},children:[e.jsx("div",{style:{width:"40px",height:"40px",borderRadius:"10px",background:"linear-gradient(135deg, #0f766e, #0d9488)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",boxShadow:"0 4px 12px rgba(15, 118, 110, 0.25)"},children:e.jsx(xt,{size:22})}),e.jsxs("div",{children:[e.jsx("h1",{className:"page-title",style:{margin:0,fontSize:"1.45rem",fontWeight:800},children:"আর্থিক রিপোর্ট ও বেতন বিবরণী"}),e.jsx("p",{className:"page-subtitle",style:{margin:0},children:o})]})]})}),e.jsxs("div",{className:"flex-center gap-10",style:{flexWrap:"wrap"},children:[e.jsxs("div",{className:"flex-center gap-6",style:{background:"#f8fafc",padding:"4px 10px",borderRadius:"8px",border:"1px solid #e2e8f0"},children:[e.jsx(ft,{size:16,className:"text-muted"}),e.jsx("input",{type:"month",value:c,onChange:t=>A(t.target.value),style:{border:"none",background:"transparent",fontWeight:600,fontSize:"0.9rem",color:"#1e293b",outline:"none",cursor:"pointer"},title:"মাস পরিবর্তন করুন"})]}),e.jsx("button",{onClick:Wt,className:`btn btn-sm ${c===O?"btn-primary":"btn-outline"}`,style:{fontSize:"0.82rem",padding:"6px 12px"},children:"চলতি মাস"}),e.jsx("button",{onClick:At,className:"btn btn-sm btn-outline",style:{fontSize:"0.82rem",padding:"6px 12px"},children:"গত মাস"}),e.jsxs("button",{onClick:()=>B(c),className:"btn btn-sm btn-outline flex-center gap-4",title:"রিফ্রেশ করুন",disabled:C,children:[e.jsx(Mt,{size:14,className:C?"spin":""})," রিফ্রেশ"]}),e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",background:"var(--bg-tertiary, #f1f5f9)",padding:"2px",borderRadius:"8px",border:"1px solid var(--border-color, #e2e8f0)",gap:"2px"},children:[e.jsxs("button",{type:"button",onClick:()=>H("portrait"),style:{display:"flex",alignItems:"center",gap:"4px",padding:"5px 10px",fontSize:"0.78rem",fontWeight:600,borderRadius:"6px",border:"none",cursor:"pointer",background:b==="portrait"?"#0f766e":"transparent",color:b==="portrait"?"#ffffff":"var(--text-secondary, #475569)",transition:"all 0.15s ease"},title:"A4 Portrait মোডে প্রিন্ট করুন",children:[e.jsx("span",{children:"📄"})," পোর্ট্রেট (A4)"]}),e.jsxs("button",{type:"button",onClick:()=>H("landscape"),style:{display:"flex",alignItems:"center",gap:"4px",padding:"5px 10px",fontSize:"0.78rem",fontWeight:600,borderRadius:"6px",border:"none",cursor:"pointer",background:b==="landscape"?"#0f766e":"transparent",color:b==="landscape"?"#ffffff":"var(--text-secondary, #475569)",transition:"all 0.15s ease"},title:"A4 Landscape মোডে প্রিন্ট করুন",children:[e.jsx("span",{children:"🖼️"})," ল্যান্ডস্কেপ (A4)"]})]}),e.jsxs("button",{className:"btn btn-sm btn-primary flex-center gap-6",onClick:Lt,style:{padding:"6px 16px",background:"#0f766e",borderColor:"#0f766e"},children:[e.jsx(Kt,{size:15})," প্রিন্ট"]})]})]}),e.jsx(Zt,{selectedRoles:$,onChange:t=>{jt(t);try{localStorage.setItem("annur_footer_roles__finance_reports",JSON.stringify(t))}catch{}},style:{marginBottom:"16px"}}),e.jsxs("div",{className:"mb-20",style:{display:"flex",gap:"8px",borderBottom:"2px solid #e2e8f0",paddingBottom:"2px"},children:[e.jsxs("button",{onClick:()=>W("overview"),style:{display:"flex",alignItems:"center",gap:"8px",padding:"10px 20px",borderRadius:"8px 8px 0 0",fontWeight:700,fontSize:"0.95rem",cursor:"pointer",border:"none",background:d==="overview"?"#0f766e":"transparent",color:d==="overview"?"#ffffff":"#64748b",boxShadow:d==="overview"?"0 2px 8px rgba(15, 118, 110, 0.2)":"none",transition:"all 0.2s ease"},children:[e.jsx(xt,{size:18}),"সার্বিক আর্থিক বিবরণী (Overview)"]}),e.jsxs("button",{onClick:()=>W("salary_sheet"),style:{display:"flex",alignItems:"center",gap:"8px",padding:"10px 20px",borderRadius:"8px 8px 0 0",fontWeight:700,fontSize:"0.95rem",cursor:"pointer",border:"none",background:d==="salary_sheet"?"#0f766e":"transparent",color:d==="salary_sheet"?"#ffffff":"#64748b",boxShadow:d==="salary_sheet"?"0 2px 8px rgba(15, 118, 110, 0.2)":"none",transition:"all 0.2s ease"},children:[e.jsx(Vt,{size:18}),"মাসিক শিক্ষক ও স্টাফ বেতন শিট",((V=s==null?void 0:s.stats)==null?void 0:V.unpaidCount)>0&&e.jsxs("span",{style:{background:"#ef4444",color:"#fff",fontSize:"0.72rem",padding:"1px 7px",borderRadius:"12px",fontWeight:800},children:[s.stats.unpaidCount," বকেয়া"]})]})]}),J&&e.jsxs("div",{className:"card mb-20",style:{backgroundColor:"#fef2f2",borderColor:"#fca5a5",padding:"16px",display:"flex",alignItems:"center",gap:"12px"},children:[e.jsx(yt,{className:"text-danger",size:24}),e.jsxs("div",{children:[e.jsx("h4",{style:{margin:0,color:"#991b1b",fontWeight:700},children:"সমস্যা হয়েছে"}),e.jsx("p",{style:{margin:"4px 0 0",color:"#b91c1c",fontSize:"0.9rem"},children:J})]}),e.jsx("button",{onClick:()=>B(c),className:"btn btn-sm btn-outline ml-auto",style:{borderColor:"#f87171",color:"#b91c1c"},children:"আবার চেষ্টা করুন"})]}),d==="overview"&&n&&e.jsxs("div",{className:"animate-fade-in",children:[e.jsxs("div",{className:"grid grid-3 mb-24",style:{gap:"16px"},children:[e.jsxs("div",{className:"card",style:{background:"linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%)",borderLeft:"5px solid #16a34a",boxShadow:"0 2px 8px rgba(0,0,0,0.04)"},children:[e.jsxs("div",{className:"flex-between mb-8",children:[e.jsxs("span",{style:{fontSize:"0.85rem",fontWeight:700,color:"#15803d",textTransform:"uppercase"},children:[o," - মোট আয়"]}),e.jsx("div",{style:{padding:"6px",background:"#dcfce7",borderRadius:"8px",color:"#16a34a"},children:e.jsx(z,{size:20})})]}),e.jsxs("div",{style:{fontSize:"1.75rem",fontWeight:800,color:"#14532d",fontFamily:"monospace"},children:["৳",(((ee=n.monthly)==null?void 0:ee.income)||0).toLocaleString("en-IN")]}),e.jsx("div",{style:{fontSize:"0.8rem",color:"#64748b",marginTop:"6px"},children:"শিক্ষার্থী ফী ও অন্যান্য অনুমোদিত আয়"})]}),e.jsxs("div",{className:"card",style:{background:"linear-gradient(135deg, #fef2f2 0%, #ffffff 100%)",borderLeft:"5px solid #dc2626",boxShadow:"0 2px 8px rgba(0,0,0,0.04)"},children:[e.jsxs("div",{className:"flex-between mb-8",children:[e.jsxs("span",{style:{fontSize:"0.85rem",fontWeight:700,color:"#b91c1c",textTransform:"uppercase"},children:[o," - মোট ব্যয়"]}),e.jsx("div",{style:{padding:"6px",background:"#fee2e2",borderRadius:"8px",color:"#dc2626"},children:e.jsx(k,{size:20})})]}),e.jsxs("div",{style:{fontSize:"1.75rem",fontWeight:800,color:"#7f1d1d",fontFamily:"monospace"},children:["৳",(((te=n.monthly)==null?void 0:te.expense)||0).toLocaleString("en-IN")]}),e.jsx("div",{style:{fontSize:"0.8rem",color:"#64748b",marginTop:"6px"},children:"অনুমোদিত ভাউচার ও স্টাফ বেতন"})]}),e.jsxs("div",{className:"card",style:{background:((ne=n.monthly)==null?void 0:ne.surplus)>=0?"linear-gradient(135deg, #eff6ff 0%, #ffffff 100%)":"linear-gradient(135deg, #fff7ed 0%, #ffffff 100%)",borderLeft:`5px solid ${((se=n.monthly)==null?void 0:se.surplus)>=0?"#2563eb":"#ea580c"}`,boxShadow:"0 2px 8px rgba(0,0,0,0.04)"},children:[e.jsxs("div",{className:"flex-between mb-8",children:[e.jsxs("span",{style:{fontSize:"0.85rem",fontWeight:700,color:((re=n.monthly)==null?void 0:re.surplus)>=0?"#1d4ed8":"#c2410c",textTransform:"uppercase"},children:[o," - নিট ",((ie=n.monthly)==null?void 0:ie.surplus)>=0?"উদ্বৃত্ত (Surplus)":"ঘাটতি (Deficit)"]}),e.jsx("div",{style:{padding:"6px",background:((le=n.monthly)==null?void 0:le.surplus)>=0?"#dbeafe":"#ffedd5",borderRadius:"8px",color:((ae=n.monthly)==null?void 0:ae.surplus)>=0?"#2563eb":"#ea580c"},children:e.jsx(Et,{size:20})})]}),e.jsxs("div",{style:{fontSize:"1.75rem",fontWeight:800,color:((oe=n.monthly)==null?void 0:oe.surplus)>=0?"#1e3a8a":"#9a3412",fontFamily:"monospace"},children:["৳",(((de=n.monthly)==null?void 0:de.surplus)||0).toLocaleString("en-IN")]}),e.jsx("div",{style:{fontSize:"0.8rem",color:"#64748b",marginTop:"6px"},children:"(মাসিক আয় - মাসিক মোট ব্যয়)"})]}),e.jsxs("div",{className:"card",style:{borderLeft:"5px solid #d97706",boxShadow:"0 2px 8px rgba(0,0,0,0.04)"},children:[e.jsxs("div",{className:"flex-between mb-8",children:[e.jsx("span",{style:{fontSize:"0.85rem",fontWeight:700,color:"#b45309",textTransform:"uppercase"},children:"শিক্ষার্থীদের মোট বকেয়া (Dues)"}),e.jsx("div",{style:{padding:"6px",background:"#fef3c7",borderRadius:"8px",color:"#d97706"},children:e.jsx(yt,{size:20})})]}),e.jsxs("div",{style:{fontSize:"1.75rem",fontWeight:800,color:"#92400e",fontFamily:"monospace"},children:["৳",(n.totalDues||0).toLocaleString("en-IN")]}),e.jsx("div",{style:{fontSize:"0.8rem",color:"#64748b",marginTop:"6px"},children:"বকেয়া ও আংশিক পরিশোধিত ইনভয়েস"})]}),e.jsxs("div",{className:"card",style:{borderLeft:"5px solid #7c3aed",boxShadow:"0 2px 8px rgba(0,0,0,0.04)"},children:[e.jsxs("div",{className:"flex-between mb-8",children:[e.jsx("span",{style:{fontSize:"0.85rem",fontWeight:700,color:"#6d28d9",textTransform:"uppercase"},children:"মোট দান ও অনুদান (Donation)"}),e.jsx("div",{style:{padding:"6px",background:"#ede9fe",borderRadius:"8px",color:"#7c3aed"},children:e.jsx(L,{size:20})})]}),e.jsxs("div",{style:{fontSize:"1.75rem",fontWeight:800,color:"#5b21b6",fontFamily:"monospace"},children:["৳",(n.totalDonation||0).toLocaleString("en-IN")]}),e.jsx("div",{style:{fontSize:"0.8rem",color:"#64748b",marginTop:"6px"},children:"লিল্লাহ ফান্ড ও সাধারণ অনুদান"})]}),e.jsxs("div",{className:"card",style:{borderLeft:"5px solid #0891b2",boxShadow:"0 2px 8px rgba(0,0,0,0.04)"},children:[e.jsxs("div",{className:"flex-between mb-8",children:[e.jsx("span",{style:{fontSize:"0.85rem",fontWeight:700,color:"#0e7490",textTransform:"uppercase"},children:"সর্বমোট আজীবন নিট ব্যালেন্স"}),e.jsx("div",{style:{padding:"6px",background:"#cffafe",borderRadius:"8px",color:"#0891b2"},children:e.jsx(Ft,{size:20})})]}),e.jsxs("div",{style:{fontSize:"1.75rem",fontWeight:800,color:"#155e75",fontFamily:"monospace"},children:["৳",(((ce=n.lifetime)==null?void 0:ce.surplus)||0).toLocaleString("en-IN")]}),e.jsx("div",{style:{fontSize:"0.8rem",color:"#64748b",marginTop:"6px"},children:"প্রতিষ্ঠান শুরুর পর থেকে মোট উদ্বৃত্ত"})]})]}),e.jsxs("div",{className:"card mb-24",style:{padding:"20px"},children:[e.jsxs("h3",{style:{fontSize:"1.1rem",fontWeight:700,marginBottom:"16px",color:"#0f172a"},className:"flex-center gap-8",children:[e.jsx(ft,{size:18,className:"text-primary"}),"পর্যায়ক্রমিক তুলনামূলক সারসংক্ষেপ (Daily, Monthly & Yearly Summary)"]}),e.jsxs("div",{className:"grid grid-3",style:{gap:"16px"},children:[e.jsxs("div",{style:{background:"#f8fafc",padding:"16px",borderRadius:"10px",border:"1px solid #e2e8f0"},children:[e.jsx("div",{style:{fontWeight:700,fontSize:"0.95rem",marginBottom:"12px",color:"#334155"},children:"📅 আজকের দিন (Today)"}),e.jsxs("div",{className:"flex-between mb-6",children:[e.jsxs("span",{className:"text-success flex-center gap-4",style:{fontSize:"0.88rem"},children:[e.jsx(z,{size:14})," আয়:"]}),e.jsxs("strong",{className:"font-mono",children:["৳",(((xe=n.daily)==null?void 0:xe.income)||0).toLocaleString("en-IN")]})]}),e.jsxs("div",{className:"flex-between mb-6",children:[e.jsxs("span",{className:"text-danger flex-center gap-4",style:{fontSize:"0.88rem"},children:[e.jsx(k,{size:14})," ব্যয়:"]}),e.jsxs("strong",{className:"font-mono",children:["৳",(((pe=n.daily)==null?void 0:pe.expense)||0).toLocaleString("en-IN")]})]}),e.jsxs("div",{className:"flex-between border-top pt-8 mt-8",children:[e.jsx("span",{style:{fontWeight:600,fontSize:"0.88rem"},children:"উদ্বৃত্ত:"}),e.jsxs("strong",{className:`font-mono ${(((he=n.daily)==null?void 0:he.surplus)||0)>=0?"text-success":"text-danger"}`,children:["৳",(((ge=n.daily)==null?void 0:ge.surplus)||0).toLocaleString("en-IN")]})]})]}),e.jsxs("div",{style:{background:"#f0fdf4",padding:"16px",borderRadius:"10px",border:"1px solid #bbf7d0"},children:[e.jsxs("div",{style:{fontWeight:700,fontSize:"0.95rem",marginBottom:"12px",color:"#166534"},children:["🗓️ ",o]}),e.jsxs("div",{className:"flex-between mb-6",children:[e.jsxs("span",{className:"text-success flex-center gap-4",style:{fontSize:"0.88rem"},children:[e.jsx(z,{size:14})," আয়:"]}),e.jsxs("strong",{className:"font-mono",children:["৳",(((me=n.monthly)==null?void 0:me.income)||0).toLocaleString("en-IN")]})]}),e.jsxs("div",{className:"flex-between mb-6",children:[e.jsxs("span",{className:"text-danger flex-center gap-4",style:{fontSize:"0.88rem"},children:[e.jsx(k,{size:14})," ব্যয়:"]}),e.jsxs("strong",{className:"font-mono",children:["৳",(((fe=n.monthly)==null?void 0:fe.expense)||0).toLocaleString("en-IN")]})]}),e.jsxs("div",{className:"flex-between border-top pt-8 mt-8",children:[e.jsx("span",{style:{fontWeight:600,fontSize:"0.88rem"},children:"উদ্বৃত্ত:"}),e.jsxs("strong",{className:`font-mono ${(((ye=n.monthly)==null?void 0:ye.surplus)||0)>=0?"text-success":"text-danger"}`,children:["৳",(((be=n.monthly)==null?void 0:be.surplus)||0).toLocaleString("en-IN")]})]})]}),e.jsxs("div",{style:{background:"#f8fafc",padding:"16px",borderRadius:"10px",border:"1px solid #e2e8f0"},children:[e.jsxs("div",{style:{fontWeight:700,fontSize:"0.95rem",marginBottom:"12px",color:"#334155"},children:["📆 চলতি বছর (",c.split("-")[0],")"]}),e.jsxs("div",{className:"flex-between mb-6",children:[e.jsxs("span",{className:"text-success flex-center gap-4",style:{fontSize:"0.88rem"},children:[e.jsx(z,{size:14})," আয়:"]}),e.jsxs("strong",{className:"font-mono",children:["৳",(((ue=n.yearly)==null?void 0:ue.income)||0).toLocaleString("en-IN")]})]}),e.jsxs("div",{className:"flex-between mb-6",children:[e.jsxs("span",{className:"text-danger flex-center gap-4",style:{fontSize:"0.88rem"},children:[e.jsx(k,{size:14})," ব্যয়:"]}),e.jsxs("strong",{className:"font-mono",children:["৳",(((je=n.yearly)==null?void 0:je.expense)||0).toLocaleString("en-IN")]})]}),e.jsxs("div",{className:"flex-between border-top pt-8 mt-8",children:[e.jsx("span",{style:{fontWeight:600,fontSize:"0.88rem"},children:"উদ্বৃত্ত:"}),e.jsxs("strong",{className:`font-mono ${(((Se=n.yearly)==null?void 0:Se.surplus)||0)>=0?"text-success":"text-danger"}`,children:["৳",(((Ne=n.yearly)==null?void 0:Ne.surplus)||0).toLocaleString("en-IN")]})]})]})]})]}),e.jsxs("div",{className:"grid grid-2 mb-24",style:{gap:"20px"},children:[e.jsxs("div",{className:"card",children:[e.jsxs("div",{className:"flex-between border-bottom pb-10 mb-16",children:[e.jsxs("h3",{style:{fontSize:"1.05rem",fontWeight:700,margin:0},className:"flex-center gap-8",children:[e.jsx(L,{size:18,className:"text-primary"}),"খাতভিত্তিক ব্যয়ের বিবরণী (Category-wise Expense)"]}),e.jsxs("span",{className:"badge badge-primary font-mono",children:["মোট: ৳",f.toLocaleString("en-IN")]})]}),((ve=n.categoryExpense)==null?void 0:ve.length)===0?e.jsx("div",{className:"text-center text-muted",style:{padding:"30px"},children:"কোনো ব্যয়ের রেকর্ড পাওয়া যায়নি"}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"14px"},children:(we=n.categoryExpense)==null?void 0:we.map((t,r)=>{const a=f>0?Math.round(Number(t.amount)/f*100):0;return e.jsxs("div",{children:[e.jsxs("div",{className:"flex-between mb-4",style:{fontSize:"0.9rem"},children:[e.jsx("span",{style:{fontWeight:600,color:"#1e293b"},children:t.category}),e.jsxs("span",{className:"font-mono",style:{fontWeight:700,color:"#0f172a"},children:["৳",Number(t.amount).toLocaleString("en-IN"),e.jsxs("span",{style:{fontSize:"0.78rem",color:"#64748b",marginLeft:"6px"},children:["(",a,"%)"]})]})]}),e.jsx("div",{style:{width:"100%",height:"8px",background:"#f1f5f9",borderRadius:"4px",overflow:"hidden"},children:e.jsx("div",{style:{width:`${Math.min(a,100)}%`,height:"100%",background:r%3===0?"#0f766e":r%3===1?"#0284c7":"#8b5cf6",borderRadius:"4px",transition:"width 0.4s ease"}})})]},r)})})]}),e.jsxs("div",{className:"card",children:[e.jsx("div",{className:"flex-between border-bottom pb-10 mb-16",children:e.jsxs("h3",{style:{fontSize:"1.05rem",fontWeight:700,margin:0},className:"flex-center gap-8",children:[e.jsx(pt,{size:18,className:"text-primary"}),"শীর্ষ শিক্ষার্থী ফী প্রদানকারী (Top Student Payments)"]})}),e.jsx("div",{className:"table-responsive",children:e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"mobile-cards finrep-top-student-cards",style:{padding:0},children:!n.studentWise||n.studentWise.length===0?e.jsx("div",{style:{textAlign:"center",padding:"24px",color:"var(--text-muted)",fontSize:"0.85rem"},children:"কোনো ডেটা নেই"}):n.studentWise.map((t,r)=>e.jsx("div",{className:"mobile-card-item",children:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"8px"},children:[e.jsxs("h4",{className:"mobile-card-name",children:[r+1,". ",t.student]}),e.jsxs("strong",{style:{color:"var(--success)",flexShrink:0},children:["৳",t.totalPaid.toLocaleString("en-IN")]})]})},r))}),e.jsx("div",{className:"desktop-table-view",children:e.jsxs("table",{className:"table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:{width:"40px"},children:"#"}),e.jsx("th",{children:"শিক্ষার্থীর নাম"}),e.jsx("th",{style:{textAlign:"right"},children:"জমা পরিমাণ (৳)"})]})}),e.jsxs("tbody",{children:[(ze=n.studentWise)==null?void 0:ze.map((t,r)=>e.jsxs("tr",{children:[e.jsx("td",{className:"text-muted",style:{fontWeight:600},children:r+1}),e.jsx("td",{style:{fontWeight:600,color:"#1e293b"},children:t.student}),e.jsxs("td",{style:{textAlign:"right"},className:"font-mono text-success font-bold",children:["৳",t.totalPaid.toLocaleString("en-IN")]})]},r)),(!n.studentWise||n.studentWise.length===0)&&e.jsx("tr",{children:e.jsx("td",{colSpan:"3",className:"text-center text-muted",style:{padding:"24px"},children:"কোনো ডেটা নেই"})})]})]})})]})})]})]}),e.jsxs("div",{className:"card",children:[e.jsxs("div",{className:"flex-between border-bottom pb-10 mb-16",children:[e.jsxs("h3",{style:{fontSize:"1.05rem",fontWeight:700,margin:0},className:"flex-center gap-8",children:[e.jsx(_t,{size:18,className:"text-primary"}),"শিক্ষক ও কর্মচারীদের বেতন সারসংক্ষেপ (Teacher Salary Overview)"]}),e.jsxs("button",{onClick:()=>W("salary_sheet"),className:"btn btn-sm btn-outline flex-center gap-4",style:{fontSize:"0.82rem"},children:["পূর্ণাঙ্গ বেতন শিট দেখুন ",e.jsx(ht,{size:14})]})]}),e.jsx("div",{className:"table-responsive",children:e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"mobile-cards finrep-teacher-cards",style:{padding:0},children:!n.teacherSalary||n.teacherSalary.length===0?e.jsx("div",{style:{textAlign:"center",padding:"24px",color:"var(--text-muted)",fontSize:"0.85rem"},children:"কোনো বেতন প্রদানের রেকর্ড পাওয়া যায়নি"}):n.teacherSalary.map((t,r)=>e.jsxs("div",{className:"mobile-card-item",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"6px"},children:[e.jsx("h4",{className:"mobile-card-name",children:t.teacher}),e.jsxs("span",{className:"badge badge-secondary",style:{fontSize:"0.7rem",padding:"2px 8px",flexShrink:0},children:[t.voucherCount||1," টি ভাউচার"]})]}),e.jsxs("div",{className:"mobile-info-grid",style:{gridTemplateColumns:"repeat(2, 1fr)"},children:[e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"এই মাসে প্রাপ্ত (৳)"}),e.jsx("span",{className:"val",style:{color:"var(--primary)"},children:(t.monthPaid||0).toLocaleString("en-IN")})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"সর্বমোট প্রদানকৃত (৳)"}),e.jsx("span",{className:"val",style:{color:"var(--danger)"},children:(t.totalPaid||0).toLocaleString("en-IN")})]})]})]},r))}),e.jsx("div",{className:"desktop-table-view",children:e.jsxs("table",{className:"table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"শিক্ষক / কর্মচারী"}),e.jsx("th",{style:{textAlign:"center"},children:"ভাউচার সংখ্যা"}),e.jsx("th",{style:{textAlign:"right"},children:"এই মাসে প্রাপ্ত বেতন"}),e.jsx("th",{style:{textAlign:"right"},children:"সর্বমোট প্রদানকৃত"})]})}),e.jsxs("tbody",{children:[(Ie=n.teacherSalary)==null?void 0:Ie.map((t,r)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:600,color:"#0f172a"},children:t.teacher}),e.jsx("td",{style:{textAlign:"center"},children:e.jsxs("span",{className:"badge badge-secondary",children:[t.voucherCount||1," টি"]})}),e.jsxs("td",{style:{textAlign:"right"},className:"font-mono font-bold text-primary",children:["৳",(t.monthPaid||0).toLocaleString("en-IN")]}),e.jsxs("td",{style:{textAlign:"right"},className:"font-mono font-bold text-danger",children:["৳",(t.totalPaid||0).toLocaleString("en-IN")]})]},r)),(!n.teacherSalary||n.teacherSalary.length===0)&&e.jsx("tr",{children:e.jsx("td",{colSpan:"4",className:"text-center text-muted",style:{padding:"24px"},children:"কোনো বেতন প্রদানের রেকর্ড পাওয়া যায়নি"})})]})]})})]})})]})]}),d==="salary_sheet"&&e.jsxs("div",{className:"animate-fade-in",children:[e.jsxs("div",{className:"card mb-16",style:{padding:"12px 18px",background:"linear-gradient(to right, #f0fdfa, #e6fffa)",border:"1px solid #99f6e4",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"10px"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px"},children:[e.jsx("div",{style:{background:"#0d9488",color:"#fff",padding:"6px",borderRadius:"8px"},children:e.jsx(pt,{size:18})}),e.jsxs("div",{children:[e.jsx("div",{style:{fontWeight:700,fontSize:"0.9rem",color:"#134e4a"},children:"উন্নত বেতন ব্যবস্থাপনা"}),e.jsx("div",{style:{fontSize:"0.78rem",color:"#0f766e"},children:"ভাতা, অনুপস্থিতি ও অগ্রিম সমন্বয়, বাল্ক পেমেন্ট এবং অফিশিয়াল পে-স্লিপ প্রিন্ট করার জন্য মূল পেজে যান"})]})]}),e.jsxs("button",{onClick:()=>N("/salary-management"),className:"btn btn-sm",style:{background:"#0d9488",color:"#fff",border:"none",display:"flex",alignItems:"center",gap:"6px",fontSize:"0.85rem",cursor:"pointer"},children:[e.jsx("span",{children:"পে-রোল সিস্টেমে যান"}),e.jsx(ht,{size:16})]})]}),e.jsxs("div",{className:"grid grid-4 mb-20",style:{gap:"14px"},children:[e.jsxs("div",{className:"card",style:{padding:"16px",borderLeft:"4px solid #3b82f6"},children:[e.jsx("div",{style:{fontSize:"0.82rem",fontWeight:600,color:"#64748b"},children:"মোট শিক্ষক ও স্টাফ"}),e.jsxs("div",{style:{fontSize:"1.6rem",fontWeight:800,color:"#1e293b",marginTop:"4px"},children:[((ke=s==null?void 0:s.stats)==null?void 0:ke.totalStaff)||0," ",e.jsx("span",{style:{fontSize:"0.9rem",fontWeight:500},children:"জন"})]})]}),e.jsxs("div",{className:"card",style:{padding:"16px",borderLeft:"4px solid #16a34a"},children:[e.jsx("div",{style:{fontSize:"0.82rem",fontWeight:600,color:"#15803d"},children:"বেতন পরিশোধিত"}),e.jsxs("div",{style:{fontSize:"1.6rem",fontWeight:800,color:"#14532d",marginTop:"4px"},children:[((Le=s==null?void 0:s.stats)==null?void 0:Le.paidCount)||0," ",e.jsx("span",{style:{fontSize:"0.9rem",fontWeight:500},children:"জন"})]})]}),e.jsxs("div",{className:"card",style:{padding:"16px",borderLeft:"4px solid #dc2626"},children:[e.jsx("div",{style:{fontSize:"0.82rem",fontWeight:600,color:"#b91c1c"},children:"বেতন বকেয়া রয়েছে"}),e.jsxs("div",{style:{fontSize:"1.6rem",fontWeight:800,color:"#7f1d1d",marginTop:"4px"},children:[((We=s==null?void 0:s.stats)==null?void 0:We.unpaidCount)||0," ",e.jsx("span",{style:{fontSize:"0.9rem",fontWeight:500},children:"জন"})]})]}),e.jsxs("div",{className:"card",style:{padding:"16px",borderLeft:"4px solid #0f766e"},children:[e.jsx("div",{style:{fontSize:"0.82rem",fontWeight:600,color:"#0f766e"},children:"এই মাসে মোট পরিশোধিত"}),e.jsxs("div",{style:{fontSize:"1.6rem",fontWeight:800,color:"#115e59",marginTop:"4px",fontFamily:"monospace"},children:["৳",(((Ae=s==null?void 0:s.stats)==null?void 0:Ae.totalSalaryPaid)||0).toLocaleString("en-IN")]})]})]}),e.jsx("div",{className:"card mb-16",style:{padding:"14px 18px"},children:e.jsxs("div",{className:"flex-between",style:{flexWrap:"wrap",gap:"12px"},children:[e.jsxs("div",{className:"flex-center gap-10",style:{flex:1,minWidth:"240px",flexWrap:"wrap"},children:[e.jsxs("div",{style:{position:"relative",width:"100%",maxWidth:"320px"},children:[e.jsx(Bt,{size:16,style:{position:"absolute",left:"12px",top:"50%",transform:"translateY(-50%)",color:"#94a3b8"}}),e.jsx("input",{type:"text",placeholder:"শিক্ষকের নাম বা পদবি দিয়ে খুঁজুন...",value:R,onChange:t=>Nt(t.target.value),className:"form-control",style:{paddingLeft:"36px",height:"38px",fontSize:"0.88rem"}})]}),e.jsx(Dt,{checked:P,onChange:vt})]}),e.jsxs("div",{className:"flex-center gap-6",children:[e.jsxs("button",{onClick:()=>M("all"),className:`btn btn-sm ${u==="all"?"btn-primary":"btn-outline"}`,style:{fontSize:"0.82rem"},children:["সবাই (",(($e=s==null?void 0:s.salarySheet)==null?void 0:$e.length)||0,")"]}),e.jsxs("button",{onClick:()=>M("paid"),className:`btn btn-sm ${u==="paid"?"btn-success":"btn-outline"}`,style:{fontSize:"0.82rem",color:u==="paid"?"#fff":"#15803d",borderColor:"#86efac"},children:["✓ পরিশোধিত (",((Ce=s==null?void 0:s.stats)==null?void 0:Ce.paidCount)||0,")"]}),e.jsxs("button",{onClick:()=>M("unpaid"),className:`btn btn-sm ${u==="unpaid"?"btn-danger":"btn-outline"}`,style:{fontSize:"0.82rem",color:u==="unpaid"?"#fff":"#b91c1c",borderColor:"#fca5a5"},children:["✗ বকেয়া (",((Te=s==null?void 0:s.stats)==null?void 0:Te.unpaidCount)||0,")"]})]})]})}),e.jsxs("div",{className:"card",style:{padding:"0px",overflow:"hidden"},children:[e.jsx("div",{className:"table-responsive",children:e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"mobile-cards finrep-salary-cards",style:{padding:0},children:p.length===0?e.jsx("div",{style:{textAlign:"center",padding:"24px",color:"var(--text-muted)",fontSize:"0.85rem"},children:"কোনো শিক্ষক বা কর্মচারীর তথ্য পাওয়া যায়নি"}):p.map((t,r)=>e.jsxs("div",{className:"mobile-card-item",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"6px"},children:[e.jsxs("div",{style:{minWidth:0},children:[e.jsx("h4",{className:"mobile-card-name",children:t.name}),e.jsxs("div",{className:"mobile-card-sub",children:[t.designation||"—",t.phone?` • ${t.phone}`:""]})]}),e.jsx("span",{style:{fontSize:"0.7rem",fontWeight:700,padding:"2px 8px",borderRadius:"999px",flexShrink:0,background:t.status==="paid"?"#dcfce7":"#fee2e2",color:t.status==="paid"?"#15803d":"#b91c1c"},children:t.status==="paid"?"পরিশোধিত":"বকেয়া"})]}),e.jsxs("div",{className:"mobile-info-grid",style:{gridTemplateColumns:"repeat(3, 1fr)"},children:[e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"মূল বেতন (৳)"}),e.jsx("span",{className:"val",children:t.baseSalary>0?t.baseSalary.toLocaleString("en-IN"):"নির্ধারণ নেই"})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"পরিশোধিত (৳)"}),e.jsx("span",{className:"val",style:{color:"#16a34a"},children:(t.paidAmount||0).toLocaleString("en-IN")})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"ভাউচার ও তারিখ"}),e.jsx("span",{className:"val",children:t.voucherNumber?`#${t.voucherNumber}${t.paymentDate?` (${I(t.paymentDate)})`:""}`:"—"})]})]}),e.jsxs("div",{className:"mobile-card-actions",children:[e.jsx("button",{className:"btn btn-secondary btn-sm",onClick:()=>q(t),children:"বেতন নির্ধারণ"}),t.status==="unpaid"?e.jsx("button",{className:"btn btn-primary btn-sm",onClick:()=>K(t),children:"বেতন দিন"}):e.jsx("button",{className:"btn btn-secondary btn-sm",onClick:()=>N("/expense-vouchers"),children:"ভাউচার"})]})]},t._id||r))}),e.jsx("div",{className:"desktop-table-view",children:e.jsxs("table",{className:"table",style:{margin:0},children:[e.jsx("thead",{children:e.jsxs("tr",{style:{background:"#f8fafc",borderBottom:"2px solid #e2e8f0"},children:[e.jsx("th",{style:{width:"45px",textAlign:"center"},children:"#"}),e.jsx("th",{children:"শিক্ষক / কর্মচারীর নাম"}),e.jsx("th",{children:"পদবি"}),e.jsx("th",{children:"মোবাইল নম্বর"}),e.jsx("th",{style:{textAlign:"right"},children:"মূল বেতন (৳)"}),e.jsx("th",{style:{textAlign:"right"},children:"পরিশোধিত বেতন (৳)"}),e.jsx("th",{style:{textAlign:"center"},children:"স্ট্যাটাস"}),e.jsx("th",{style:{textAlign:"center"},children:"ভাউচার ও তারিখ"}),e.jsx("th",{style:{textAlign:"center",width:"130px"},children:"অ্যাকশন"})]})}),e.jsxs("tbody",{children:[p.map((t,r)=>e.jsxs("tr",{style:{borderBottom:"1px solid #f1f5f9"},children:[e.jsx("td",{style:{textAlign:"center",color:"#64748b",fontWeight:600},children:r+1}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700,color:"#0f172a"},children:t.name}),t.userType&&e.jsx("div",{style:{fontSize:"0.75rem",color:"#64748b"},children:t.userType})]}),e.jsx("td",{style:{color:"#334155",fontWeight:500},children:t.designation||"—"}),e.jsx("td",{className:"font-mono",style:{fontSize:"0.85rem",color:"#475569"},children:t.phone||"—"}),e.jsx("td",{style:{textAlign:"right"},className:"font-mono",children:e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"flex-end",gap:"6px"},children:[t.baseSalary>0?e.jsxs("span",{style:{fontWeight:700,color:"#0f172a"},children:["৳",t.baseSalary.toLocaleString("en-IN")]}):e.jsx("span",{style:{color:"#94a3b8",fontSize:"0.8rem"},children:"নির্ধারণ নেই"}),e.jsx("button",{onClick:()=>q(t),title:"বেতন পরিবর্তন বা নির্ধারণ করুন",style:{border:"1px solid #cbd5e1",background:"#f8fafc",borderRadius:"4px",cursor:"pointer",color:"#0f766e",padding:"3px 6px",display:"inline-flex",alignItems:"center"},children:e.jsx(rn,{size:12})})]})}),e.jsx("td",{style:{textAlign:"right"},className:"font-mono font-bold",children:t.paidAmount>0?e.jsxs("span",{style:{color:"#16a34a"},children:["৳",t.paidAmount.toLocaleString("en-IN")]}):e.jsx("span",{style:{color:"#94a3b8"},children:"৳০"})}),e.jsx("td",{style:{textAlign:"center"},children:t.status==="paid"?e.jsxs("span",{style:{background:"#dcfce7",color:"#15803d",border:"1px solid #86efac",padding:"3px 10px",borderRadius:"12px",fontSize:"0.78rem",fontWeight:700,display:"inline-flex",alignItems:"center",gap:"4px"},children:[e.jsx(Yt,{size:12})," পেইড"]}):e.jsxs("span",{style:{background:"#fee2e2",color:"#b91c1c",border:"1px solid #fca5a5",padding:"3px 10px",borderRadius:"12px",fontSize:"0.78rem",fontWeight:700,display:"inline-flex",alignItems:"center",gap:"4px"},children:[e.jsx(en,{size:12})," বকেয়া"]})}),e.jsx("td",{style:{textAlign:"center",fontSize:"0.82rem"},children:t.voucherNumber?e.jsxs("div",{children:[e.jsxs("span",{className:"font-mono font-bold",style:{color:"#0f766e"},children:["#",t.voucherNumber]}),t.paymentDate&&e.jsx("div",{style:{color:"#64748b",fontSize:"0.75rem"},children:I(t.paymentDate)})]}):e.jsx("span",{style:{color:"#cbd5e1"},children:"—"})}),e.jsx("td",{style:{textAlign:"center"},children:t.status==="unpaid"?e.jsxs("button",{onClick:()=>K(t),className:"btn btn-sm btn-primary flex-center gap-4",style:{fontSize:"0.78rem",padding:"4px 10px",margin:"0 auto",background:"#0f766e",borderColor:"#0f766e"},title:"বেতন ভাউচার তৈরি করুন",children:[e.jsx(L,{size:13})," বেতন দিন"]}):e.jsxs("button",{onClick:()=>N("/expense-vouchers"),className:"btn btn-sm btn-outline flex-center gap-4",style:{fontSize:"0.78rem",padding:"4px 10px",margin:"0 auto"},children:[e.jsx(tn,{size:13,className:"text-success"})," ভাউচার"]})})]},t._id||r)),p.length===0&&e.jsx("tr",{children:e.jsx("td",{colSpan:"9",className:"text-center text-muted",style:{padding:"36px"},children:"কোনো শিক্ষক বা কর্মচারীর তথ্য পাওয়া যায়নি"})})]})]})})]})}),p.length>0&&e.jsxs("div",{style:{background:"#f8fafc",padding:"14px 20px",borderTop:"2px solid #e2e8f0",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsxs("span",{style:{fontWeight:700,color:"#334155"},children:["মোট শিক্ষক/স্টাফ: ",p.length," জন"]}),e.jsxs("span",{style:{fontWeight:800,fontSize:"1.05rem",color:"#0f766e"},children:["এই মাসে মোট পরিশোধিত বেতন: ৳",(((Re=s==null?void 0:s.stats)==null?void 0:Re.totalSalaryPaid)||0).toLocaleString("en-IN")]})]})]})]})]}),e.jsx("div",{className:"print-only print-sheet-container",children:e.jsxs("div",{className:"print-content-layer",children:[e.jsx(Xt,{documentTitle:d==="salary_sheet"?`মাসিক শিক্ষক ও কর্মচারী বেতন বিবরণী ও মাস্টাররোল (${o})`:`সার্বিক আর্থিক সমন্বিত বিবরণী ও অডিট রিপোর্ট (${o})`,metaLeft:e.jsxs(e.Fragment,{children:["মাস/সময়কাল: ",e.jsx("strong",{children:o})," | শাখা: ",e.jsx("strong",{children:Y})]}),metaRight:e.jsxs(e.Fragment,{children:["মুদ্রণের তারিখ: ",e.jsx("strong",{children:new Date().toLocaleDateString("bn-BD",{day:"numeric",month:"long",year:"numeric"})})]})}),d==="salary_sheet"&&e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:"8px",fontSize:"0.9rem",fontWeight:600},children:[e.jsxs("span",{children:["মোট শিক্ষক ও কর্মচারী: ",p.length," জন"]}),e.jsxs("span",{children:["পরিশোধিত: ",((Pe=s==null?void 0:s.stats)==null?void 0:Pe.paidCount)||0," জন | বকেয়া: ",((Me=s==null?void 0:s.stats)==null?void 0:Me.unpaidCount)||0," জন"]}),e.jsxs("span",{children:["মোট পরিশোধিত বেতন: ৳",(((Ee=s==null?void 0:s.stats)==null?void 0:Ee.totalSalaryPaid)||0).toLocaleString("en-IN")]})]}),e.jsxs("table",{className:"print-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:{width:"32px"},children:"ক্র."}),e.jsx("th",{children:"শিক্ষক/কর্মচারীর নাম"}),e.jsx("th",{children:"পদবি"}),e.jsx("th",{children:"মোবাইল"}),e.jsx("th",{style:{textAlign:"right"},children:"মূল বেতন (৳)"}),e.jsx("th",{style:{textAlign:"right"},children:"পরিশোধিত (৳)"}),e.jsx("th",{style:{textAlign:"center"},children:"স্ট্যাটাস"}),e.jsx("th",{style:{textAlign:"center"},children:"ভাউচার ও তারিখ"}),e.jsx("th",{style:{textAlign:"center",width:"95px"},children:"স্বাক্ষর / টিপসই"})]})}),e.jsxs("tbody",{children:[p.map((t,r)=>e.jsxs("tr",{children:[e.jsx("td",{style:{textAlign:"center"},children:r+1}),e.jsx("td",{style:{fontWeight:700},children:t.name}),e.jsx("td",{children:t.designation||"—"}),e.jsx("td",{style:{fontFamily:"monospace"},children:t.phone||"—"}),e.jsx("td",{style:{textAlign:"right",fontFamily:"monospace"},children:t.baseSalary>0?`৳${t.baseSalary.toLocaleString("en-IN")}`:"—"}),e.jsxs("td",{style:{textAlign:"right",fontFamily:"monospace",fontWeight:700},children:["৳",(t.paidAmount||0).toLocaleString("en-IN")]}),e.jsx("td",{style:{textAlign:"center",fontWeight:700,fontSize:"9pt"},children:t.status==="paid"?"পরিশোধিত":"বকেয়া"}),e.jsx("td",{style:{textAlign:"center",fontSize:"8.5pt"},children:t.voucherNumber?`#${t.voucherNumber} (${I(t.paymentDate)})`:"—"}),e.jsx("td",{style:{height:"32px",textAlign:"center"}})]},t._id||r)),e.jsxs("tr",{style:{background:"#f8fafc",fontWeight:800},children:[e.jsx("td",{colSpan:"5",style:{textAlign:"right"},children:"সর্বমোট পরিশোধিত বেতন:"}),e.jsxs("td",{style:{textAlign:"right",fontFamily:"monospace"},children:["৳",(((Fe=s==null?void 0:s.stats)==null?void 0:Fe.totalSalaryPaid)||0).toLocaleString("en-IN")]}),e.jsx("td",{colSpan:"3"})]})]})]})]}),d==="overview"&&n&&e.jsxs("div",{children:[e.jsxs("h3",{style:{fontSize:"1.05rem",fontWeight:700,margin:"14px 0 6px 0",borderBottom:"1px solid #334155",paddingBottom:"3px"},children:["১. আয় ও ব্যয়ের সারসংক্ষেপ (",o,")"]}),e.jsxs("table",{className:"print-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"বিবরণ"}),e.jsx("th",{style:{textAlign:"right"},children:"দৈনিক (আজ)"}),e.jsxs("th",{style:{textAlign:"right"},children:["মাসিক (",o,")"]}),e.jsx("th",{style:{textAlign:"right"},children:"বার্ষিক (চলতি বছর)"}),e.jsx("th",{style:{textAlign:"right"},children:"আজীবন (Lifetime)"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:"মোট আয় (Total Income)"}),e.jsxs("td",{style:{textAlign:"right"},children:["৳",(((_e=n.daily)==null?void 0:_e.income)||0).toLocaleString("en-IN")]}),e.jsxs("td",{style:{textAlign:"right",fontWeight:700},children:["৳",(((Be=n.monthly)==null?void 0:Be.income)||0).toLocaleString("en-IN")]}),e.jsxs("td",{style:{textAlign:"right"},children:["৳",(((De=n.yearly)==null?void 0:De.income)||0).toLocaleString("en-IN")]}),e.jsxs("td",{style:{textAlign:"right"},children:["৳",(((Ye=n.lifetime)==null?void 0:Ye.income)||0).toLocaleString("en-IN")]})]}),e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:"মোট ব্যয় (Total Expense)"}),e.jsxs("td",{style:{textAlign:"right"},children:["৳",(((Oe=n.daily)==null?void 0:Oe.expense)||0).toLocaleString("en-IN")]}),e.jsxs("td",{style:{textAlign:"right",fontWeight:700},children:["৳",(((He=n.monthly)==null?void 0:He.expense)||0).toLocaleString("en-IN")]}),e.jsxs("td",{style:{textAlign:"right"},children:["৳",(((Ue=n.yearly)==null?void 0:Ue.expense)||0).toLocaleString("en-IN")]}),e.jsxs("td",{style:{textAlign:"right"},children:["৳",(((Ge=n.lifetime)==null?void 0:Ge.expense)||0).toLocaleString("en-IN")]})]}),e.jsxs("tr",{style:{background:"#f8fafc",fontWeight:800},children:[e.jsx("td",{children:"নিট উদ্বৃত্ত / ঘাটতি (Surplus)"}),e.jsxs("td",{style:{textAlign:"right"},children:["৳",(((Je=n.daily)==null?void 0:Je.surplus)||0).toLocaleString("en-IN")]}),e.jsxs("td",{style:{textAlign:"right"},children:["৳",(((Qe=n.monthly)==null?void 0:Qe.surplus)||0).toLocaleString("en-IN")]}),e.jsxs("td",{style:{textAlign:"right"},children:["৳",(((Xe=n.yearly)==null?void 0:Xe.surplus)||0).toLocaleString("en-IN")]}),e.jsxs("td",{style:{textAlign:"right"},children:["৳",(((Ze=n.lifetime)==null?void 0:Ze.surplus)||0).toLocaleString("en-IN")]})]}),e.jsxs("tr",{children:[e.jsxs("td",{colSpan:"2",style:{fontWeight:700},children:["শিক্ষার্থীদের মোট বকেয়া (Student Dues): ৳",(n.totalDues||0).toLocaleString("en-IN")]}),e.jsxs("td",{colSpan:"3",style:{fontWeight:700},children:["মোট দান ও অনুদান (Donations): ৳",(n.totalDonation||0).toLocaleString("en-IN")]})]})]})]}),e.jsx("h3",{style:{fontSize:"1.05rem",fontWeight:700,margin:"18px 0 6px 0",borderBottom:"1px solid #334155",paddingBottom:"3px"},children:"২. খাতভিত্তিক ব্যয়ের বিবরণী (Category-wise Expenses)"}),e.jsxs("table",{className:"print-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:{width:"40px"},children:"ক্র."}),e.jsx("th",{children:"ব্যয়ের খাত (Expense Account)"}),e.jsx("th",{style:{textAlign:"right",width:"150px"},children:"পরিমাণ (৳)"}),e.jsx("th",{style:{textAlign:"center",width:"90px"},children:"শতকরা হার (%)"})]})}),e.jsxs("tbody",{children:[(qe=n.categoryExpense)==null?void 0:qe.map((t,r)=>{const a=f>0?Math.round(Number(t.amount)/f*100):0;return e.jsxs("tr",{children:[e.jsx("td",{style:{textAlign:"center"},children:r+1}),e.jsx("td",{children:t.category}),e.jsxs("td",{style:{textAlign:"right",fontWeight:700},children:["৳",Number(t.amount).toLocaleString("en-IN")]}),e.jsxs("td",{style:{textAlign:"center"},children:[a,"%"]})]},r)}),(!n.categoryExpense||n.categoryExpense.length===0)&&e.jsx("tr",{children:e.jsx("td",{colSpan:"4",style:{textAlign:"center",padding:"12px"},children:"কোনো ব্যয় রেকর্ড পাওয়া যায়নি"})}),e.jsxs("tr",{style:{background:"#f8fafc",fontWeight:800},children:[e.jsx("td",{colSpan:"2",style:{textAlign:"right"},children:"মোট ব্যয়:"}),e.jsxs("td",{style:{textAlign:"right"},children:["৳",f.toLocaleString("en-IN")]}),e.jsx("td",{style:{textAlign:"center"},children:"100%"})]})]})]}),n.teacherSalary&&n.teacherSalary.length>0&&e.jsxs("div",{style:{marginTop:"16px"},children:[e.jsx("h3",{style:{fontSize:"1.05rem",fontWeight:700,margin:"14px 0 6px 0",borderBottom:"1px solid #334155",paddingBottom:"3px"},children:"৩. শিক্ষক ও স্টাফ বেতন সংক্ষিপ্ত হিসাব"}),e.jsxs("table",{className:"print-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:{width:"40px"},children:"ক্র."}),e.jsx("th",{children:"শিক্ষক/কর্মচারী"}),e.jsx("th",{style:{textAlign:"center",width:"90px"},children:"ভাউচার সংখ্যা"}),e.jsx("th",{style:{textAlign:"right",width:"140px"},children:"এই মাসে প্রাপ্ত বেতন (৳)"}),e.jsx("th",{style:{textAlign:"right",width:"140px"},children:"সর্বমোট প্রদানকৃত (৳)"})]})}),e.jsx("tbody",{children:n.teacherSalary.slice(0,15).map((t,r)=>e.jsxs("tr",{children:[e.jsx("td",{style:{textAlign:"center"},children:r+1}),e.jsx("td",{style:{fontWeight:600},children:t.teacher}),e.jsxs("td",{style:{textAlign:"center"},children:[t.voucherCount||1," টি"]}),e.jsxs("td",{style:{textAlign:"right",fontWeight:700},children:["৳",(t.monthPaid||0).toLocaleString("en-IN")]}),e.jsxs("td",{style:{textAlign:"right",fontWeight:700},children:["৳",(t.totalPaid||0).toLocaleString("en-IN")]})]},r))})]})]})]}),e.jsxs("div",{className:"print-footer-signatures-wrap",style:{marginTop:"auto",paddingTop:"24px",pageBreakInside:"avoid"},children:[e.jsx(qt,{roles:$}),e.jsxs("div",{style:{marginTop:"10px",fontSize:"9px",color:"#64748b",display:"flex",justifyContent:"space-between",borderTop:"1px solid #cbd5e1",paddingTop:"4px"},children:[e.jsxs("span",{children:["মুদ্রণের তারিখ ও সময়: ",new Date().toLocaleString("bn-BD",{timeZone:"Asia/Dhaka"})]}),e.jsx("span",{children:"আন্-নূর ইসলামিক একাডেমি ডিজিটাল ম্যানেজমেন্ট সিস্টেম"})]})]})]})}),X&&e.jsxs("div",{style:{position:"fixed",bottom:"24px",right:"24px",zIndex:1e4,background:"#0f766e",color:"#ffffff",padding:"12px 20px",borderRadius:"10px",boxShadow:"0 10px 25px rgba(0,0,0,0.2)",display:"flex",alignItems:"center",gap:"10px",fontWeight:600,fontSize:"0.9rem"},children:[e.jsx(nn,{size:18}),X.message]}),wt&&x&&e.jsx("div",{className:"screen-only",style:{position:"fixed",inset:0,zIndex:9999,backgroundColor:"rgba(15, 23, 42, 0.6)",backdropFilter:"blur(4px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"16px"},children:e.jsxs("div",{className:"card animate-scale-up",style:{width:"100%",maxWidth:"440px",padding:"24px",borderRadius:"14px",boxShadow:"0 20px 40px -8px rgba(0, 0, 0, 0.25)",background:"#ffffff"},children:[e.jsxs("div",{className:"flex-between mb-16 border-bottom pb-10",children:[e.jsxs("h3",{style:{margin:0,fontSize:"1.15rem",fontWeight:800,color:"#0f172a"},className:"flex-center gap-8",children:[e.jsx(L,{size:20,className:"text-primary"}),"মাসিক মূল বেতন নির্ধারণ"]}),e.jsx("button",{type:"button",onClick:()=>v(!1),style:{border:"none",background:"transparent",cursor:"pointer",color:"#64748b"},children:e.jsx(Ot,{size:20})})]}),e.jsxs("div",{style:{background:"#f8fafc",padding:"12px 14px",borderRadius:"8px",marginBottom:"16px",border:"1px solid #e2e8f0"},children:[e.jsx("div",{style:{fontWeight:700,color:"#0f172a",fontSize:"1rem"},children:x.name}),e.jsxs("div",{style:{color:"#64748b",fontSize:"0.85rem"},children:["পদবি: ",x.designation||"শিক্ষক/স্টাফ"," • মোবাইল: ",x.phone||"—"]})]}),e.jsxs("form",{onSubmit:It,children:[e.jsxs("div",{className:"form-group mb-16",children:[e.jsx("label",{className:"form-label",style:{fontWeight:700,color:"#0f766e",fontSize:"0.9rem"},children:"নির্ধারিত মাসিক মূল বেতন (৳) *"}),e.jsxs("div",{style:{position:"relative"},children:[e.jsx("span",{style:{position:"absolute",left:"12px",top:"50%",transform:"translateY(-50%)",fontWeight:700,color:"#64748b"},children:"৳"}),e.jsx("input",{type:"number",required:!0,min:"0",step:"100",placeholder:"যেমন: ১৫০০০",value:E,onChange:t=>F(t.target.value),className:"form-control font-mono",style:{paddingLeft:"32px",fontSize:"1.1rem",fontWeight:700},autoFocus:!0})]})]}),e.jsxs("div",{className:"mb-20",children:[e.jsx("div",{style:{fontSize:"0.78rem",color:"#64748b",marginBottom:"6px"},children:"কুইক প্রিসেট:"}),e.jsx("div",{style:{display:"flex",gap:"6px",flexWrap:"wrap"},children:[5e3,8e3,1e4,12e3,15e3,2e4,25e3].map(t=>e.jsxs("button",{type:"button",onClick:()=>F(String(t)),className:"btn btn-sm btn-outline font-mono",style:{padding:"3px 8px",fontSize:"0.78rem"},children:["৳",t.toLocaleString("en-IN")]},t))})]}),e.jsxs("div",{className:"flex-between gap-10",children:[e.jsx("button",{type:"button",onClick:()=>v(!1),className:"btn btn-outline",style:{flex:1},disabled:_,children:"বাতিল"}),e.jsxs("button",{type:"submit",className:"btn btn-primary flex-center gap-6",style:{flex:1,background:"#0f766e",borderColor:"#0f766e"},disabled:_,children:[_?e.jsx(mt,{size:16,className:"spin"}):e.jsx(sn,{size:16}),"সংরক্ষণ করুন"]})]})]})]})})]})}export{kn as default};
