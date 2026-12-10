import{i as Xe,a as Ve,r as c,j as e,U as pe,R as me,w as Ze,h as et,N as tt,K as nt,X as st,c as q}from"./index-DKh8tDLa.js";import{g as at}from"./helpers-CljGnr5z.js";import{H as Be,K as Ae,i as _,S as rt,M as Ce}from"./constants-DnKN2F_f.js";import{g as it,a as lt}from"./madrasahPrintUtils-Jjq-64Kz.js";import{P as ot}from"./PrintSignatureRoleSelector-DfgwCjlL.js";import{C as dt}from"./circle-alert-lreTTXDM.js";import{C as ze}from"./circle-check-BCQM3MFO.js";import{P as xe}from"./printer-DoNdow3G.js";import{S as ct}from"./save-euedhWs3.js";import{C as pt}from"./circle-x-BnoWOlkE.js";import{U as mt}from"./user-x-Cxi2fXvl.js";import{M as xt}from"./maximize-2-DQFP0naQ.js";import{S as ht}from"./sliders-vertical-xra9uxhE.js";import"./plus-BgTOizVY.js";/**
 * @license lucide-react v0.447.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ut=Xe("ArrowUpDown",[["path",{d:"m21 16-4 4-4-4",key:"f6ql7i"}],["path",{d:"M17 20V4",key:"1ejh1v"}],["path",{d:"m3 8 4-4 4 4",key:"11wl7u"}],["path",{d:"M7 4v16",key:"1glfcx"}]]),w=h=>{if(h==null)return null;const C=String(h).trim();if(!C)return null;const B={"০":"0","১":"1","২":"2","৩":"3","৪":"4","৫":"5","৬":"6","৭":"7","৮":"8","৯":"9"},K=C.replace(/[০-৯]/g,W=>B[W]),j=parseFloat(K.replace(/[^0-9.-]/g,""));return isNaN(j)?null:j};function I(h){if(!h)return 999999;const C={"০":"0","১":"1","২":"2","৩":"3","৪":"4","৫":"5","৬":"6","৭":"7","৮":"8","৯":"9"},B=String(h).trim().toUpperCase().replace(/[০-৯]/g,N=>C[N]),j=B.replace(/^(?:ANG20|ANB20|ANG|ANB)/i,"").match(/(\d+)/);if(j)return parseInt(j[1],10);const W=B.replace(/\D/g,"");return W?parseInt(W,10):999999}const he=h=>{if(!h)return 99;const C=String(h).trim();return{প্লে:1,Play:1,নার্সারী:2,Nursery:2,প্রথম:3,"১ম":3,"Class 1":3,দ্বিতীয়:4,"২য়":4,"Class 2":4,তৃতীয়:5,"৩য়":5,"Class 3":5,চতুর্থ:6,"৪র্থ":6,"Class 4":6,পঞ্চম:7,"৫ম":7,"Class 5":7,ষষ্ঠ:8,"৬ষ্ঠ":8,"Class 6":8,সপ্তম:9,"৭ম":9,"Class 7":9,অষ্টম:10,"৮ম":10,"Class 8":10,নবম:11,"৯ম":11,"Class 9":11,দশম:12,"১০ম":12,"নুরানী বিভাগ":13,"মক্তব বিভাগ":14,"নাজেরা বিভাগ":15,"হিফজ বিভাগ":16,"উর্দু জামাত":17,"খুসুসি জামাত":18,"তাইসীর জামাত":19,"মিযান মুনশায়িব জামাত":20,"নাহবেমীর জামাত":21,"হেদায়াতুন্নাহু জামাত":22,"কাফিয়া জামাত":23,"শরহে জামি জামাত":24,"শরহে বেকায়া জামাত":25,"জালালাইন জামাত":26,"মিশকাত জামাত":27,"দাওরায়ে হাদিস জামাত (তাকমিল)":28,"ইফতা জামাত":29}[C]??99},gt=[{key:"serial",label:"ক্রমিক নং (#)"},{key:"roll",label:"রোল নম্বর"},{key:"id",label:"স্টুডেন্ট আইডি"},{key:"photo",label:"প্রোফাইল ছবি"},{key:"name",label:"শিক্ষার্থীর নাম"},{key:"fatherName",label:"পিতার নাম"},{key:"phone",label:"অভিভাবকের মোবাইল"},{key:"classSection",label:"শ্রেণি ও সেকশন"},{key:"department",label:"বিভাগ"},{key:"status",label:"সমাবেশ স্ট্যাটাস"},{key:"signBox",label:"স্বাক্ষর বক্স (Sign)"},{key:"remarks",label:"মন্তব্য"}],Ie=["serial","roll","id","photo","name","fatherName","phone","classSection","status","signBox","remarks"],bt=[{value:"all",label:"সকল বিভাগ"},{value:"নুরানী বিভাগ",label:"নুরানী বিভাগ"},...Be.map(h=>({value:h,label:h})),...Ae.map(h=>({value:h,label:h}))];function $t(){const{user:h}=Ve(),{madrasahName:C,branchName:B}=at(h),K=()=>new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Dhaka"}),[j,W]=c.useState(K()),[N,We]=c.useState([]),[ue,Re]=c.useState([]),[ge,Pe]=c.useState([]),[J,Te]=c.useState("all"),[A,$e]=c.useState("all"),[b,Me]=c.useState("all"),[R,_e]=c.useState("all"),[Q,ae]=c.useState("all"),[re,Ee]=c.useState(""),[E,Le]=c.useState("all"),[k,be]=c.useState("roll"),[L,ie]=c.useState("asc"),De=c.useMemo(()=>{const t=[...Be,...Ae];return N.filter(s=>{var n;return!t.includes((n=s.name)==null?void 0:n.trim())})},[N]),Oe=c.useMemo(()=>ge.filter(t=>{var s;return((s=t.name)==null?void 0:s.trim())!=="হিফজ শাখা"}),[ge]),D=t=>{k===t?ie(s=>s==="asc"?"desc":"asc"):(be(t),ie("asc"))},O=({col:t})=>k!==t?e.jsx("span",{style:{opacity:.35,fontSize:"0.7rem",marginLeft:"4px"},children:"⇅"}):e.jsx("span",{style:{fontSize:"0.75rem",marginLeft:"4px",color:"var(--primary)",fontWeight:800},children:L==="asc"?"▲":"▼"}),[z,H]=c.useState([]),[He,fe]=c.useState(!0),[ye,ve]=c.useState(!1),[X,we]=c.useState(null),[Fe,F]=c.useState(!1),[g,je]=c.useState("landscape"),[S,Ue]=c.useState("id_custom"),[V,le]=c.useState(Ie),Ne=["শ্রেণি শিক্ষকের স্বাক্ষর","প্রধান শিক্ষক, বালক শাখা","প্রতিষ্ঠান প্রধান"],[Z,Ge]=c.useState(()=>{try{const t=localStorage.getItem("annur_footer_roles__assembly_attendance");if(t){const s=JSON.parse(t);if(Array.isArray(s))return s}return Ne}catch{return Ne}}),[Ye,ft]=c.useState(()=>{try{const t=localStorage.getItem("annur_footer_custom_roles");return t?JSON.parse(t):[]}catch{return[]}}),[yt,vt]=c.useState(""),oe=["super_admin","co_super_admin","admin","principal","vice_principal","teacher","hifz_teacher"].includes(h==null?void 0:h.userType)||["co_super_admin","admin"].includes(h==null?void 0:h.adminRole),U=(t,s="success")=>{we({message:t,type:s}),setTimeout(()=>we(null),4e3)};c.useEffect(()=>{(async()=>{var s,n,a,r,l,o,x,f,i;try{const[d,p,m]=await Promise.all([q.get("/students/classes"),q.get("/students/sections"),q.get("/students/branches")]);((s=d.data)==null?void 0:s.success)!==!1&&We(((a=(n=d.data)==null?void 0:n.data)==null?void 0:a.classes)||[]),((r=p.data)==null?void 0:r.success)!==!1&&Re(((o=(l=p.data)==null?void 0:l.data)==null?void 0:o.sections)||[]),((x=m.data)==null?void 0:x.success)!==!1&&Pe(((i=(f=m.data)==null?void 0:f.data)==null?void 0:i.branches)||[])}catch(d){console.error("Failed to fetch assembly metadata:",d)}})()},[]);const ke=c.useMemo(()=>{const t=N.find(s=>String(s._id)===String(b));return _(A)||_(t==null?void 0:t.name)},[A,b,N]),qe=c.useMemo(()=>{const t=[{value:"all",label:"সকল সেকশন"}];return rt.forEach(s=>{t.push({value:s,label:`শাখা/সেকশন ${s}`})}),ue.forEach(s=>{const n=(s.name||"").trim();n&&!Ce.includes(n)&&!t.some(a=>a.value===s._id||a.value===n)&&t.push({value:s._id,label:n})}),t},[ue]),de=async()=>{var t,s,n;try{fe(!0);const a={date:j};J!=="all"&&(a.branch=J),A!=="all"&&(a.department=A),ke&&Q!=="all"&&(a.maktabSubBranch=Q),b!=="all"&&(a.classLevel=b),R!=="all"&&(a.section=R);const r=await q.get("/attendance/assembly",{params:a});(t=r.data)!=null&&t.success&&H(r.data.data.records||[])}catch(a){U(((n=(s=a.response)==null?void 0:s.data)==null?void 0:n.message)||"সমাবেশ উপস্থিতি লোড করতে সমস্যা হয়েছে","error")}finally{fe(!1)}};c.useEffect(()=>{de()},[j,J,A,Q,b,R]);const ee=c.useMemo(()=>{const t=z.length;let s=0,n=0,a=0;z.forEach(l=>{l.status==="present"?s++:l.status==="absent"?n++:a++});const r=t>0?Math.round(s/t*100):0;return{total:t,present:s,absent:n,resetCount:a,presentRate:r}},[z]),G=c.useMemo(()=>{let t=[...z];E!=="all"&&(E==="reset"?t=t.filter(r=>!r.status||r.status==="reset"):t=t.filter(r=>r.status===E));const s=re.trim(),n=w(s),a=n!==null&&/^[0-9০-৯\s]+$/.test(s);if(s){const r=s.toLowerCase(),l={"০":"0","১":"1","২":"2","৩":"3","৪":"4","৫":"5","৬":"6","৭":"7","৮":"8","৯":"9"},o={0:"০",1:"১",2:"২",3:"৩",4:"৪",5:"৫",6:"৬",7:"৭",8:"৮",9:"৯"},x=r.replace(/[০-৯]/g,d=>l[d]),f=r.replace(/[0-9]/g,d=>o[d]),i=[...new Set([r,x,f])];t=t.filter(d=>{const p=String(d.rollNumber||"").trim(),m=w(d.rollNumber),y=I(d.studentCode),u=(d.studentCode||"").toLowerCase();if(a)return!!(m!==null&&m===n||y!==null&&y===n||p.startsWith(x)||p.startsWith(f)||u===x||u===f||u===r);const T=(d.studentName||"").toLowerCase(),$=(d.fatherName||"").toLowerCase(),Y=p.replace(/[০-৯]/g,v=>l[v]),M=p.replace(/[0-9]/g,v=>o[v]),se=u.replace(/[০-৯]/g,v=>l[v]),Qe=u.replace(/[0-9]/g,v=>o[v]);return i.some(v=>T.includes(v)||$.includes(v)||p.includes(v)||Y.includes(v)||M.includes(v)||u.includes(v)||se.includes(v)||Qe.includes(v))})}return(k||s)&&t.sort((r,l)=>{if(s&&a){const x=w(r.rollNumber),f=w(l.rollNumber),i=I(r.studentCode),d=I(l.studentCode);let p=99,m=99;if(x===n?p=0:i===n?p=1:p=2,f===n?m=0:d===n?m=1:m=2,p!==m)return p-m}let o=0;if(k==="roll"){const x=w(r.rollNumber),f=w(l.rollNumber);x!==null&&f!==null?o=x-f:x!==null?o=-1:f!==null?o=1:o=String(r.rollNumber||"").localeCompare(String(l.rollNumber||""),"bn")}else if(k==="studentId"){const x=I(r.studentCode),f=I(l.studentCode);x!==f?o=x-f:o=String(r.studentCode||"").localeCompare(String(l.studentCode||""))}else if(k==="name")o=(r.studentName||"").localeCompare(l.studentName||"","bn",{sensitivity:"base"});else if(k==="fatherName")o=(r.fatherName||"").localeCompare(l.fatherName||"","bn",{sensitivity:"base"});else if(k==="department")o=(r.department||"").localeCompare(l.department||"","bn",{sensitivity:"base"});else if(k==="status"){const x={present:1,absent:2,reset:3,"":3},f=x[r.status]||3,i=x[l.status]||3;o=f-i}return L==="asc"?o:-o}),t},[z,E,re,k,L]),te=c.useMemo(()=>{if(b!=="all"){const n=N.find(r=>String(r._id)===String(b));return[{className:(n==null?void 0:n.name)||"নির্বাচিত শ্রেণি",classOrder:0,records:G}]}const t=new Map;G.forEach(n=>{const a=(n.className||"অন্যান্য").trim();t.has(a)||t.set(a,{className:a,classOrder:he(a),records:[]}),t.get(a).records.push(n)});const s=Array.from(t.values());return s.sort((n,a)=>n.classOrder-a.classOrder||n.className.localeCompare(a.className,"bn")),s},[b,N,G]),P=(t,s)=>{H(n=>n.map(a=>a.studentId===t?{...a,status:s}:a))},ne=(t,s)=>{H(a=>a.map(r=>(r.className||"অন্যান্য")===t?{...r,status:s}:r)),U(`"${t}" এর সকল শিক্ষার্থীকে "${s==="present"?"উপস্থিত":s==="absent"?"অনুপস্থিত":"রিসেট"}" করা হয়েছে`)},ce=t=>{H(n=>n.map(a=>({...a,status:t}))),U(`সকল শিক্ষার্থীকে "${t==="present"?"উপস্থিত":t==="absent"?"অনুপস্থিত":"রিসেট"}" করা হয়েছে`)},Se=(t,s,n)=>{H(a=>a.map(r=>r.studentId===t?{...r,[s]:n}:r))},Ke=async()=>{var t,s,n;if(oe)try{ve(!0);const a={date:j,classLevel:b!=="all"?b:"",section:R!=="all"?R:"",attendances:z.map(l=>({studentId:l.studentId,classLevelId:l.classLevelId,sectionId:l.sectionId,branch:l.branch,status:l.status,inTime:l.inTime,remarks:l.remarks}))},r=await q.post("/attendance/assembly",a);(t=r.data)!=null&&t.success&&(U(r.data.message||"সমাবেশ উপস্থিতি সফলভাবে সংরক্ষিত হয়েছে"),de())}catch(a){U(((n=(s=a.response)==null?void 0:s.data)==null?void 0:n.message)||"সংরক্ষণ করতে সমস্যা হয়েছে","error")}finally{ve(!1)}},Je=()=>{const t=window.open("","_blank");if(!t){alert("পপআপ উইন্ডো ব্লক করা রয়েছে! অনুগ্রহ করে ব্রাউজারে পপআপ অনুমোদন করুন।");return}let s=[...z];b==="all"?s.sort((i,d)=>{const p=he(i.className),m=he(d.className);if(p!==m)return p-m;if(S==="roll"){const y=w(i.rollNumber),u=w(d.rollNumber);return y!==null&&u!==null?y-u:y!==null?-1:u!==null?1:String(i.rollNumber||"").localeCompare(String(d.rollNumber||""),"bn")}else if(S==="department"){const y=(i.department||"").trim(),u=(d.department||"").trim();if(y!==u)return y.localeCompare(u,"bn");const T=w(i.rollNumber),$=w(d.rollNumber);return T!==null&&$!==null?T-$:(i.studentName||"").localeCompare(d.studentName||"","bn")}else{if(S==="name")return(i.studentName||"").localeCompare(d.studentName||"","bn");{const y=I(i.studentCode),u=I(d.studentCode);return y!==u?y-u:(i.studentCode||"").localeCompare(d.studentCode||"")}}}):S==="id_custom"?s.sort((i,d)=>{const p=I(i.studentCode),m=I(d.studentCode);return p!==m?p-m:(i.studentCode||"").localeCompare(d.studentCode||"")}):S==="roll"?s.sort((i,d)=>{const p=w(i.rollNumber),m=w(d.rollNumber);return p!==null&&m!==null?p-m:p!==null?-1:m!==null?1:String(i.rollNumber||"").localeCompare(String(d.rollNumber||""),"bn")}):S==="department"?s.sort((i,d)=>{const p=(i.department||"").trim(),m=(d.department||"").trim();if(p!==m)return p.localeCompare(m,"bn");const y=w(i.rollNumber),u=w(d.rollNumber);return y!==null&&u!==null?y-u:(i.studentName||"").localeCompare(d.studentName||"","bn")}):S==="name"&&s.sort((i,d)=>(i.studentName||"").localeCompare(d.studentName||"","bn"));const n=new Date(j).toLocaleDateString("bn-BD",{year:"numeric",month:"long",day:"numeric",weekday:"long"}),a=N.find(i=>i._id===b),r=b==="all"?"সকল শ্রেণি":(a==null?void 0:a.name)||b;let l="";V.forEach(i=>{switch(i){case"serial":l+='<th style="width: 1%; white-space: nowrap; text-align: center; padding: 6px 8px; border: 1px solid #0d9488;">#</th>';break;case"roll":l+='<th style="width: 1%; white-space: nowrap; text-align: center; padding: 6px 8px; border: 1px solid #0d9488;">রোল</th>';break;case"id":l+='<th style="width: 1%; white-space: nowrap; text-align: center; padding: 6px 8px; border: 1px solid #0d9488;">আইডি</th>';break;case"photo":l+='<th style="width: 32px; white-space: nowrap; text-align: center; padding: 6px 4px; border: 1px solid #0d9488;">ছবি</th>';break;case"name":l+='<th style="width: 1%; white-space: nowrap; text-align: center; padding: 6px 12px; border: 1px solid #0d9488;">শিক্ষার্থীর নাম</th>';break;case"fatherName":l+='<th style="width: 1%; white-space: nowrap; text-align: center; padding: 6px 12px; border: 1px solid #0d9488;">পিতার নাম</th>';break;case"phone":l+='<th style="width: 1%; white-space: nowrap; text-align: center; padding: 6px 10px; border: 1px solid #0d9488;">মোবাইল নং</th>';break;case"classSection":l+='<th style="width: 1%; white-space: nowrap; text-align: center; padding: 6px 8px; border: 1px solid #0d9488;">শ্রেণি ও সেকশন</th>';break;case"department":l+='<th style="width: 1%; white-space: nowrap; text-align: center; padding: 6px 8px; border: 1px solid #0d9488;">বিভাগ</th>';break;case"status":l+='<th style="width: 1%; white-space: nowrap; text-align: center; padding: 6px 8px; border: 1px solid #0d9488;">সমাবেশ স্ট্যাটাস</th>';break;case"signBox":l+='<th style="width: 85px; white-space: nowrap; text-align: center; padding: 6px 8px; border: 1px solid #0d9488;">স্বাক্ষর বক্স</th>';break;case"remarks":l+='<th style="text-align: center; padding: 6px 10px; border: 1px solid #0d9488;">মন্তব্য</th>';break}});let o="",x=null;s.forEach((i,d)=>{const p=(i.className||"").trim();if(b==="all"&&p&&p!==x){x=p;const Y=s.filter(M=>(M.className||"").trim()===x).length;o+=`
          <tr style="background: #e0f2fe; height: 26px;">
            <td colspan="${V.length}" style="padding: 4px 10px; font-weight: bold; font-size: 11px; color: #0369a1; border: 1px solid #cbd5e1; text-align: left;">
              📂 শ্রেণি / বিভাগ: ${x} (মোট ${Y} জন)
            </td>
          </tr>
        `}const m=i.status==="present",y=i.status==="absent",u=m?"#15803d":y?"#b91c1c":"#64748b",T=m?"#dcfce7":y?"#fee2e2":"#f1f5f9",$=m?"উপস্থিত":y?"অনুপস্থিত":"—";o+='<tr style="height: 33px;">',V.forEach(Y=>{switch(Y){case"serial":o+=`<td style="width: 1%; white-space: nowrap; text-align: center; font-family: monospace; font-size: 11px; padding: 4px 6px; border: 1px solid #cbd5e1;">${d+1}</td>`;break;case"roll":o+=`<td style="width: 1%; white-space: nowrap; text-align: center; font-family: monospace; font-weight: bold; font-size: 11.5px; padding: 4px 6px; border: 1px solid #cbd5e1;">${i.rollNumber||"—"}</td>`;break;case"id":o+=`<td style="width: 1%; white-space: nowrap; text-align: center; font-family: monospace; font-size: 11px; color: #334155; padding: 4px 6px; border: 1px solid #cbd5e1;">${i.studentCode||"—"}</td>`;break;case"photo":{const M=i.photo&&String(i.photo).trim()!==""?String(i.photo).trim():null,se='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:block; margin:auto;"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>';M?o+=`
                <td style="width: 32px; height: 33px; text-align: center; vertical-align: middle; padding: 2px 4px; border: 1px solid #cbd5e1;">
                  <div style="width: 24px; height: 26px; margin: 0 auto; display: flex; align-items: center; justify-content: center; overflow: hidden; border-radius: 2px; border: 1px solid #cbd5e1; background: #f8fafc; position: relative;">
                    <img src="${M}" alt="" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';" />
                    <div style="display: none; width: 100%; height: 100%; align-items: center; justify-content: center;">
                      ${se}
                    </div>
                  </div>
                </td>
              `:o+=`
                <td style="width: 32px; height: 33px; text-align: center; vertical-align: middle; padding: 2px 4px; border: 1px solid #cbd5e1;">
                  <div style="width: 24px; height: 26px; margin: 0 auto; display: flex; align-items: center; justify-content: center; overflow: hidden; border-radius: 2px; border: 1px solid #cbd5e1; background: #f8fafc;">
                    ${se}
                  </div>
                </td>
              `;break}case"name":o+=`<td style="width: 1%; white-space: nowrap; font-weight: 700; font-size: 11.5px; color: #0f172a; padding: 4px 10px; border: 1px solid #cbd5e1;">${i.studentName}</td>`;break;case"fatherName":o+=`<td style="width: 1%; white-space: nowrap; font-size: 11px; color: #334155; font-weight: 500; padding: 4px 10px; border: 1px solid #cbd5e1;">${i.fatherName||"—"}</td>`;break;case"phone":o+=`<td style="width: 1%; white-space: nowrap; text-align: center; font-family: monospace; font-size: 11px; color: #1e293b; padding: 4px 8px; border: 1px solid #cbd5e1;">${i.guardianPhone||i.phone||"—"}</td>`;break;case"classSection":o+=`<td style="width: 1%; white-space: nowrap; text-align: center; font-size: 11px; padding: 4px 6px; border: 1px solid #cbd5e1;">${i.className||"—"}${i.sectionName&&i.sectionName!=="—"?` (${i.sectionName})`:""}</td>`;break;case"department":o+=`<td style="width: 1%; white-space: nowrap; text-align: center; font-size: 11px; padding: 4px 6px; border: 1px solid #cbd5e1;">${i.department||"—"}</td>`;break;case"status":o+=`
              <td style="width: 1%; white-space: nowrap; text-align: center; padding: 4px 6px; border: 1px solid #cbd5e1;">
                <span style="display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 10px; font-weight: bold; color: ${u}; background: ${T}; border: 1px solid ${u};">
                  ${$}
                </span>
              </td>
            `;break;case"signBox":o+=`
              <td style="width: 85px; height: 33px; border: 1px dashed #94a3b8; background: #fafafa; text-align: center; vertical-align: middle; padding: 2px 4px;">
                <div style="color: #cbd5e1; font-size: 9px;">স্বাক্ষর</div>
              </td>
            `;break;case"remarks":o+=`<td style="font-size: 11px; color: #1e293b; padding: 4px 8px; border: 1px solid #cbd5e1; vertical-align: middle;">${i.remarks||""}</td>`;break}}),o+="</tr>"});const f=`<!DOCTYPE html>
    <html lang="bn">
    <head>
      <meta charset="UTF-8">
      <title>সমাবেশ উপস্থিতি বিবরণী রিপোর্ট - ${C}</title>
      ${it(g)}
      <style id="dynamic-page-orientation">
        @page {
          size: A4 ${g};
          margin: ${g==="landscape"?"6mm 8mm":"8mm 10mm"} !important;
        }
      </style>
      <style>
        * { box-sizing: border-box; }
        html, body {
          margin: 0 !important;
          padding: 0 !important;
          background: #ffffff !important;
          color: #0f172a;
          font-family: 'Noto Sans Bengali', sans-serif;
        }
        #raw-content {
          position: absolute;
          visibility: hidden;
          left: -9999px;
          top: -9999px;
          width: ${g==="landscape"?"281mm":"194mm"};
        }
        .print-page {
          position: relative;
          width: 100%;
          height: calc(${g==="landscape"?"210mm":"297mm"} - ${g==="landscape"?"12mm":"16mm"});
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
        }
        .page-bottom {
          width: 100%;
          margin-top: auto;
          padding-top: 14px;
          position: relative;
          z-index: 10;
        }
        .print-watermark {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: ${g==="landscape"?"360px":"420px"};
          height: ${g==="landscape"?"360px":"420px"};
          max-width: 80%;
          max-height: 80%;
          pointer-events: none;
          user-select: none;
          z-index: 0;
          opacity: 0.085;
          object-fit: contain;
        }
        table { width: 100%; border-collapse: collapse; margin-top: 6px; font-size: 11px; }
        th { background: #0f766e; color: #fff; font-size: 11px; font-weight: 700; padding: 6px 6px; text-align: center; }
        td { border-bottom: 1px solid #cbd5e1; font-size: 11px; }
        .header-double-divider { display: none !important; margin: 0 !important; padding: 0 !important; }
        @media print {
          .no-print { display: none !important; }
          body { padding: 0 !important; margin: 0 !important; }
        }
      </style>
    </head>
    <body>
      <!-- Sticky No-Print Control Bar -->
      <div class="no-print" style="position: sticky; top: 0; z-index: 9999; background: #0f172a; color: #fff; padding: 8px 16px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 4px 10px rgba(0,0,0,0.25);">
        <div style="font-weight: 700; font-size: 12.5px; display: flex; align-items: center; gap: 8px;">
          <span>📋 সমাবেশ রিপোর্ট প্রিন্ট প্রিভিউ</span>
          <span style="font-size: 11px; opacity: 0.75;">(পৃষ্ঠা বিন্যাস পরিবর্তন করতে নিচের বাটনে চাপুন)</span>
        </div>
        <div style="display: flex; gap: 8px; align-items: center;">
          <button id="btn-land" onclick="setOrientation('landscape')" style="padding: 5px 12px; border-radius: 6px; border: none; background: ${g==="landscape"?"#0f766e":"#334155"}; color: #fff; cursor: pointer; font-weight: 700; font-size: 11.5px;">📑 ল্যান্ডস্কেপ</button>
          <button id="btn-port" onclick="setOrientation('portrait')" style="padding: 5px 12px; border-radius: 6px; border: none; background: ${g==="portrait"?"#0f766e":"#334155"}; color: #fff; cursor: pointer; font-weight: 700; font-size: 11.5px;">📄 পোর্ট্রেট</button>
          <button onclick="window.print()" style="padding: 5px 16px; border-radius: 6px; border: none; background: #10b981; color: #fff; cursor: pointer; font-weight: 700; font-size: 12px;">🖨️ প্রিন্ট / PDF ডাউনলোড</button>
          <button onclick="window.close()" style="padding: 5px 12px; border-radius: 6px; border: none; background: #64748b; color: #fff; cursor: pointer; font-size: 11.5px;">✕ বন্ধ</button>
        </div>
      </div>

      <!-- Container where partitioned pages will be placed -->
      <div id="pages-container"></div>

      <!-- Hidden source content used for accurate DOM measurement -->
      <div id="raw-content">
        <div class="header-wrap">
          ${lt({orientation:g,showWatermark:!1})}

          <!-- Single aligned line: Left: তারিখ, Center: দৈনিক সমাবেশ..., Right: শ্রেণি -->
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 2px 6px; border-bottom: 2px solid #0f172a; margin-top: 2px; margin-bottom: 6px;">
            <div style="font-size: 11.5px; font-weight: 700; color: #1e293b; min-width: 160px; text-align: left;">
              <strong>তারিখ:</strong> ${n}
            </div>
            <div style="text-align: center; flex: 1;">
              <span style="display: inline-block; font-size: 12.5px; font-weight: 800; color: #0f172a; padding: 3px 14px; background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 6px;">
                📋 দৈনিক সমাবেশ ও শৃঙ্খলা উপস্থিতি বিবরণী
              </span>
            </div>
            <div style="font-size: 11.5px; font-weight: 700; color: #1e293b; min-width: 160px; text-align: right;">
              <strong>শ্রেণি:</strong> ${r}
            </div>
          </div>
        </div>

        <table>
          <thead>
            <tr style="background: #0f766e; color: #fff;">
              ${l}
            </tr>
          </thead>
          <tbody>
            ${o}
          </tbody>
        </table>

        <!-- Footer Signatures (Guaranteed distinct, centered signature lines docked to bottom of last page) -->
        <div class="footer-wrap" style="width: 100%; padding-top: 16px; page-break-inside: avoid; break-inside: avoid;">
          <div style="display: flex; justify-content: ${Z.length===1?"flex-end":"space-between"}; align-items: flex-end; gap: 16px; width: 100%;">
            ${Z.map(i=>`
              <div style="${Z.length===1?"flex: 0 0 calc((100% - 32px) / 3);":"flex: 1;"} text-align: center; min-width: 0; padding: 0 10px;">
                <div style="border-top: 1.5px solid #0f172a; width: 175px; max-width: 90%; margin: 0 auto; padding-top: 5px; font-weight: 700; font-size: 11.5px; color: #0f172a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                  ${i}
                </div>
                <div style="font-size: 11px; color: #64748b; font-weight: 500; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                  ${C}
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

      <script>
        let currentOrientation = '${g}';

        function paginateAndPrint(targetOrientation) {
          try {
            if (targetOrientation) {
              currentOrientation = targetOrientation;
            }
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
              window.print();
              return;
            }

            // Measure sub-pixel precision ratio (px per mm)
            const probe = document.createElement('div');
            probe.style.width = '100mm';
            probe.style.height = '100mm';
            probe.style.position = 'absolute';
            probe.style.visibility = 'hidden';
            document.body.appendChild(probe);
            const pxPerMm = probe.getBoundingClientRect().height / 100;
            document.body.removeChild(probe);

            const isLandscape = (currentOrientation === 'landscape');
            rawWrap.style.width = isLandscape ? '281mm' : '194mm';

            const pageTotalMm = isLandscape ? 210 : 297;
            const marginTotalMm = isLandscape ? 12 : 16;
            const pageUsablePx = (pageTotalMm - marginTotalMm) * pxPerMm;

            const headerHeight = rawHeader ? rawHeader.getBoundingClientRect().height : 0;
            const theadHeight = rawThead ? rawThead.getBoundingClientRect().height : 35;
            const footerHeight = rawFooter ? rawFooter.getBoundingClientRect().height : 0;

            const rowHeights = rawRows.map(r => r.getBoundingClientRect().height || 33);

            // Partition rows into pages
            const pageRowIndices = [];
            let currentPageIndices = [];
            let currentHeight = headerHeight + theadHeight;

            for (let i = 0; i < rawRows.length; i++) {
              const h = rowHeights[i];
              const isLast = (i === rawRows.length - 1);
              const neededFooter = (isLast && rawFooter) ? (footerHeight + 20) : 0;

              // Check if row fits on current page (with 15px safe buffer)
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

            container.innerHTML = '';
            const totalPages = pageRowIndices.length;

            pageRowIndices.forEach((indices, pageIdx) => {
              const isFirst = (pageIdx === 0);
              const isLast = (pageIdx === totalPages - 1);

              const pageDiv = document.createElement('div');
              pageDiv.className = 'print-page' + (isLast ? ' last-page' : '');
              pageDiv.style.height = 'calc(' + (isLandscape ? '210mm' : '297mm') + ' - ' + (isLandscape ? '12mm' : '16mm') + ')';

              const watermark = document.createElement('img');
              watermark.src = '/images/madrasah_logo.png';
              watermark.className = 'print-watermark';
              watermark.alt = 'Watermark';
              watermark.onerror = function() { this.src = '/madrasah_logo.png'; };
              pageDiv.appendChild(watermark);

              const topDiv = document.createElement('div');
              topDiv.className = 'page-top';

              if (isFirst && rawHeader) {
                topDiv.appendChild(rawHeader.cloneNode(true));
              }

              const tableClone = document.createElement('table');
              tableClone.appendChild(rawThead.cloneNode(true));
              const tbodyClone = document.createElement('tbody');
              indices.forEach(idx => {
                tbodyClone.appendChild(rawRows[idx].cloneNode(true));
              });
              tableClone.appendChild(tbodyClone);
              topDiv.appendChild(tableClone);
              pageDiv.appendChild(topDiv);

              // On the final page, signatures are docked strictly to the bottom margin
              if (isLast && rawFooter) {
                const bottomDiv = document.createElement('div');
                bottomDiv.className = 'page-bottom';
                bottomDiv.appendChild(rawFooter.cloneNode(true));
                pageDiv.appendChild(bottomDiv);
              }

              container.appendChild(pageDiv);
            });

            rawWrap.style.display = 'none';
          } catch (err) {
            console.error('Pagination error:', err);
            const rawWrap = document.getElementById('raw-content');
            if (rawWrap) {
              rawWrap.style.position = 'static';
              rawWrap.style.visibility = 'visible';
            }
          }
        }

        function setOrientation(mode) {
          currentOrientation = mode;
          var styleTag = document.getElementById('dynamic-page-orientation');
          var btnPort = document.getElementById('btn-port');
          var btnLand = document.getElementById('btn-land');
          if (mode === 'landscape') {
            styleTag.innerHTML = '@page { size: A4 landscape; margin: 6mm 8mm !important; }';
            if (btnLand) btnLand.style.background = '#0f766e';
            if (btnPort) btnPort.style.background = '#334155';
          } else {
            styleTag.innerHTML = '@page { size: A4 portrait; margin: 8mm 10mm !important; }';
            if (btnPort) btnPort.style.background = '#0f766e';
            if (btnLand) btnLand.style.background = '#334155';
          }
          const rawWrap = document.getElementById('raw-content');
          if (rawWrap) rawWrap.style.display = 'block';
          paginateAndPrint(mode);
        }

        window.addEventListener('DOMContentLoaded', () => {
          if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => {
              paginateAndPrint(currentOrientation);
              setTimeout(() => { window.print(); }, 250);
            });
          } else {
            paginateAndPrint(currentOrientation);
            setTimeout(() => { window.print(); }, 400);
          }
        });
      <\/script>
    </body>
    </html>`;t.document.open(),t.document.write(f),t.document.close(),F(!1)};return e.jsxs("div",{className:"page-container animate-fade-in",children:[X&&e.jsxs("div",{style:{position:"fixed",bottom:"24px",right:"24px",zIndex:99999,background:X.type==="error"?"var(--danger)":"var(--success)",color:"#fff",padding:"12px 20px",borderRadius:"10px",boxShadow:"0 8px 32px rgba(0,0,0,0.18)",fontSize:"0.9rem",display:"flex",alignItems:"center",gap:"8px",animation:"fadeIn 0.3s ease",maxWidth:"380px"},children:[X.type==="error"?e.jsx(dt,{size:18}):e.jsx(ze,{size:18}),X.message]}),e.jsxs("div",{className:"page-header assembly-page-header",children:[e.jsxs("div",{children:[e.jsxs("h1",{className:"page-title flex-center gap-8",children:[e.jsx(pe,{className:"text-primary",size:26}),"সমাবেশ উপস্থিতি (Assembly Attendance)"]}),e.jsxs("p",{className:"page-subtitle",children:["শাখা: ",B," · সকালের অ্যাসেম্বলি/সমাবেশ উপস্থিতি গ্রহণ ও রিপোর্ট"]})]}),e.jsxs("div",{className:"assembly-header-actions",style:{display:"flex",gap:"8px",flexWrap:"wrap"},children:[e.jsx("button",{className:"btn btn-outline btn-sm flex-center gap-6 btn-refresh",onClick:de,title:"রিফ্রেশ",children:e.jsx(me,{size:15})}),e.jsxs("button",{className:"btn btn-secondary btn-sm flex-center gap-6 btn-print",onClick:()=>F(!0),disabled:z.length===0,title:"সমাবেশ রিপোর্ট PDF",style:{background:"#f8fafc",borderColor:"var(--border-color)",color:"#0f766e",fontWeight:600},children:[e.jsx(xe,{size:16})," ",e.jsx("span",{children:"সমাবেশ রিপোর্ট PDF"})]}),oe&&e.jsxs("button",{className:"btn btn-primary btn-sm flex-center gap-6 btn-save",onClick:Ke,disabled:ye||z.length===0,children:[ye?e.jsx(me,{size:15,className:"spin"}):e.jsx(ct,{size:15}),e.jsx("span",{children:"হাজিরা সংরক্ষণ করুন"})]})]})]}),e.jsx("div",{className:"assembly-stats-grid",children:[{label:"মোট শিক্ষার্থী",value:ee.total,unit:"জন",color:"var(--primary)",bg:"rgba(99,102,241,0.1)",Icon:pe},{label:"সমাবেশে উপস্থিত",value:ee.present,unit:"জন",color:"var(--success)",bg:"rgba(16,185,129,0.1)",Icon:ze},{label:"অনুপস্থিত",value:ee.absent,unit:"জন",color:"var(--danger)",bg:"rgba(239,68,68,0.1)",Icon:pt},{label:"উপস্থিতির হার",value:`${ee.presentRate}%`,color:"#0284c7",bg:"rgba(2,132,199,0.1)",Icon:Ze}].map(({label:t,value:s,unit:n,color:a,bg:r,Icon:l})=>e.jsx("div",{className:"card assembly-stat-card",children:e.jsxs("div",{className:"assembly-stat-content",children:[e.jsxs("div",{children:[e.jsx("div",{className:"assembly-stat-label",children:t}),e.jsxs("div",{className:"assembly-stat-value",style:{color:a},children:[s,n&&e.jsx("span",{style:{fontSize:"0.82rem",marginLeft:"2px"},children:n})]})]}),e.jsx("div",{className:"assembly-stat-icon-wrap",style:{background:r},children:e.jsx(l,{size:18,color:a})})]})},t))}),e.jsx("div",{className:"card assembly-filter-card",style:{padding:"8px 12px",marginBottom:"14px",overflowX:"auto",background:"var(--bg-secondary, #f8fafc)",border:"1px solid var(--border-color, #e2e8f0)",borderRadius:"8px"},children:e.jsxs("div",{className:"assembly-filter-container",style:{display:"flex",alignItems:"center",flexWrap:"nowrap",gap:"8px",minWidth:"max-content"},children:[e.jsx("div",{style:{flexShrink:0,width:"135px"},title:"হাজিরার তারিখ",children:e.jsx("input",{type:"date",value:j,onChange:t=>W(t.target.value),className:"form-input",style:{height:"34px",fontSize:"0.82rem",padding:"0 8px",marginBottom:0}})}),e.jsx("div",{style:{flexShrink:0,width:"125px"},title:"শাখা ফিল্টার",children:e.jsxs("select",{value:J,onChange:t=>Te(t.target.value),className:"form-input",style:{height:"34px",fontSize:"0.82rem",padding:"0 8px",marginBottom:0,fontWeight:500},children:[e.jsx("option",{value:"all",children:"সকল শাখা"}),Oe.map(t=>e.jsx("option",{value:t._id,children:t.name},t._id))]})}),e.jsx("div",{style:{flexShrink:0,width:"130px"},title:"বিভাগ ফিল্টার",children:e.jsx("select",{value:A,onChange:t=>{const s=t.target.value,n=N.find(r=>String(r._id)===String(b)),a=_(s)||_(n==null?void 0:n.name);$e(s),a||ae("all")},className:"form-input",style:{height:"34px",fontSize:"0.82rem",padding:"0 8px",marginBottom:0,fontWeight:500},children:bt.map(t=>e.jsx("option",{value:t.value,children:t.label},t.value))})}),ke&&e.jsx("div",{style:{flexShrink:0,width:"125px"},title:"মক্তব উপ-শাখা (আমপারা / কায়দা)",children:e.jsxs("select",{value:Q,onChange:t=>ae(t.target.value),className:"form-input",style:{height:"34px",fontSize:"0.82rem",padding:"0 8px",marginBottom:0,fontWeight:600,borderColor:"#10b981"},children:[e.jsx("option",{value:"all",children:"সকল উপ-শাখা"}),Ce.map(t=>e.jsx("option",{value:t,children:t},t))]})}),e.jsx("div",{style:{flexShrink:0,width:"120px"},title:"শ্রেণি ফিল্টার (একাডেমিক)",children:e.jsxs("select",{value:b,onChange:t=>{const s=t.target.value,n=N.find(r=>String(r._id)===String(s)),a=_(A)||_(n==null?void 0:n.name);Me(s),a||ae("all")},className:"form-input",style:{height:"34px",fontSize:"0.82rem",padding:"0 8px",marginBottom:0,fontWeight:500},children:[e.jsx("option",{value:"all",children:"সকল শ্রেণি"}),De.map(t=>e.jsx("option",{value:t._id,children:t.name},t._id))]})}),e.jsx("div",{style:{flexShrink:0,width:"115px"},title:"সেকশন ফিল্টার",children:e.jsx("select",{value:R,onChange:t=>_e(t.target.value),className:"form-input",style:{height:"34px",fontSize:"0.82rem",padding:"0 8px",marginBottom:0,fontWeight:500},children:qe.map(t=>e.jsx("option",{value:t.value,children:t.label},t.value))})}),e.jsx("div",{style:{flexShrink:0,width:"115px"},title:"উপস্থিতি স্ট্যাটাস",children:e.jsxs("select",{value:E,onChange:t=>Le(t.target.value),className:"form-input",style:{height:"34px",fontSize:"0.82rem",padding:"0 8px",marginBottom:0,fontWeight:500},children:[e.jsx("option",{value:"all",children:"সকল স্ট্যাটাস"}),e.jsx("option",{value:"present",children:"উপস্থিত"}),e.jsx("option",{value:"absent",children:"অনুপস্থিত"}),e.jsx("option",{value:"reset",children:"রিসেট/খালি"})]})}),e.jsxs("div",{style:{flexShrink:0,width:"170px",position:"relative"},title:"নাম, পিতা বা রোল নম্বর দিয়ে খুঁজুন",children:[e.jsx(et,{size:13,style:{position:"absolute",left:"9px",top:"50%",transform:"translateY(-50%)",color:"var(--text-muted, #94a3b8)",pointerEvents:"none"}}),e.jsx("input",{type:"text",placeholder:"নাম বা রোল...",value:re,onChange:t=>Ee(t.target.value),className:"form-input",style:{height:"34px",fontSize:"0.82rem",padding:"0 8px 0 28px",marginBottom:0}})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"4px",flexShrink:0},title:"সর্ট কলাম",children:[e.jsxs("select",{value:k,onChange:t=>be(t.target.value),className:"form-input",style:{height:"34px",fontSize:"0.82rem",padding:"0 6px",width:"120px",marginBottom:0},children:[e.jsx("option",{value:"roll",children:"রোল অনুযায়ী"}),e.jsx("option",{value:"studentId",children:"আইডি অনুযায়ী"}),e.jsx("option",{value:"name",children:"নাম অনুযায়ী"}),e.jsx("option",{value:"fatherName",children:"পিতার নাম"}),e.jsx("option",{value:"department",children:"বিভাগ অনুযায়ী"}),e.jsx("option",{value:"status",children:"স্ট্যাটাস অনুযায়ী"})]}),e.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>ie(t=>t==="asc"?"desc":"asc"),title:L==="asc"?"আরোহী (Ascending) — ক্লিক করে অবরোহী করুন":"অবরোহী (Descending) — ক্লিক করে আরোহী করুন",style:{height:"34px",padding:"0 8px",fontSize:"0.78rem",whiteSpace:"nowrap"},children:e.jsx("span",{style:{fontWeight:700},children:L==="asc"?"▲":"▼"})})]}),oe&&e.jsxs("div",{className:"assembly-filter-actions",children:[e.jsxs("button",{type:"button",onClick:()=>ce("present"),className:"btn btn-outline btn-xs flex-center gap-4",style:{color:"var(--success)",borderColor:"rgba(16,185,129,0.3)"},title:"সবাই উপস্থিত",children:[e.jsx(tt,{size:12}),e.jsx("span",{className:"assembly-mark-text-full",children:"সবাই উপস্থিত"}),e.jsx("span",{className:"assembly-mark-text-short",children:"উপস্থিত"})]}),e.jsxs("button",{type:"button",onClick:()=>ce("absent"),className:"btn btn-outline btn-xs flex-center gap-4",style:{color:"var(--danger)",borderColor:"rgba(239,68,68,0.3)"},title:"সবাই অনুপস্থিত",children:[e.jsx(mt,{size:12}),e.jsx("span",{className:"assembly-mark-text-full",children:"সবাই অনুপস্থিত"}),e.jsx("span",{className:"assembly-mark-text-short",children:"অনুপস্থিত"})]}),e.jsxs("button",{type:"button",onClick:()=>ce(""),className:"btn btn-ghost btn-xs flex-center gap-4",style:{color:"var(--text-muted)",border:"1px solid var(--border-color)"},title:"সবাই রিসেট",children:[e.jsx(nt,{size:12}),e.jsx("span",{children:"রিসেট"})]})]})]})}),He?e.jsx("div",{className:"flex-center",style:{height:"35vh"},children:e.jsx(me,{className:"spin text-primary",size:32})}):e.jsxs("div",{className:"card table-responsive",style:{padding:0},children:[e.jsx("div",{className:"mobile-cards assembly-mobile-cards",children:G.length>0?te.map(t=>{const s=b==="all"&&te.length>1;return e.jsxs(c.Fragment,{children:[s&&e.jsxs("div",{style:{margin:"4px 0 10px",padding:"10px 12px",borderRadius:"12px",background:"var(--bg-tertiary)",border:"1px solid var(--border-color)"},children:[e.jsxs("div",{style:{fontWeight:700,fontSize:"0.88rem",color:"var(--text-primary)"},children:["শ্রেণি / বিভাগ: ",t.className," ",e.jsxs("span",{className:"badge badge-primary",style:{fontSize:"0.72rem"},children:["মোট ",t.records.length," জন"]})]}),e.jsxs("div",{style:{fontSize:"0.78rem",color:"var(--text-secondary)",margin:"4px 0 8px"},children:["উপস্থিত: ",t.records.filter(n=>n.status==="present").length,", অনুপস্থিত: ",t.records.filter(n=>n.status==="absent").length]}),e.jsxs("div",{style:{display:"flex",gap:"8px"},children:[e.jsx("button",{type:"button",className:"btn btn-sm",onClick:()=>ne(t.className,"present"),style:{flex:1,background:"rgba(22,163,74,0.12)",color:"#16a34a",border:"1px solid rgba(22,163,74,0.35)",fontWeight:700},children:"সবাই উপস্থিত"}),e.jsx("button",{type:"button",className:"btn btn-sm",onClick:()=>ne(t.className,"absent"),style:{flex:1,background:"rgba(220,38,38,0.1)",color:"#dc2626",border:"1px solid rgba(220,38,38,0.35)",fontWeight:700},children:"সবাই অনুপস্থিত"})]})]}),t.records.map(n=>{const a=n.status==="present"?{label:"উপস্থিত",bg:"rgba(16,185,129,0.14)",color:"#047857"}:n.status==="absent"?{label:"অনুপস্থিত",bg:"rgba(239,68,68,0.12)",color:"#b91c1c"}:{label:"অপেক্ষমান",bg:"var(--bg-tertiary)",color:"var(--text-muted)"},r=(l,o)=>({flex:1,padding:"9px 2px",fontSize:"0.8rem",fontWeight:600,border:"none",cursor:"pointer",background:l?o:"transparent",color:l?"#fff":"var(--text-secondary)"});return e.jsxs("div",{className:"mobile-card-item",children:[e.jsxs("div",{className:"mobile-card-top",children:[e.jsx("div",{className:"mobile-card-avatar",style:{fontWeight:800,color:"var(--primary)",fontFamily:"monospace"},children:n.rollNumber||"—"}),e.jsxs("div",{style:{flex:1,minWidth:0},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"6px"},children:[e.jsx("h4",{className:"mobile-card-name",children:n.studentName}),e.jsx("span",{style:{fontSize:"0.7rem",fontWeight:700,padding:"2px 8px",borderRadius:"999px",background:a.bg,color:a.color,whiteSpace:"nowrap",flexShrink:0},children:a.label})]}),e.jsxs("div",{className:"mobile-card-sub",children:["পিতা: ",n.fatherName||"—",n.department?` • ${n.department}`:""]})]})]}),e.jsxs("div",{className:"mobile-info-grid",style:{gridTemplateColumns:"repeat(3, 1fr)"},children:[e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"রোল"}),e.jsx("span",{className:"val",children:n.rollNumber||"—"})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"আইডি"}),e.jsx("span",{className:"val",children:n.studentCode||"—"})]}),e.jsxs("div",{children:[e.jsx("span",{className:"lbl",children:"শ্রেণি"}),e.jsxs("span",{className:"val",children:[n.className||"—",n.sectionName&&n.sectionName!=="—"?` (${n.sectionName})`:""]})]})]}),e.jsxs("div",{style:{display:"flex",borderRadius:"10px",overflow:"hidden",border:"1px solid var(--border-color)"},children:[e.jsx("button",{type:"button",onClick:()=>P(n.studentId,"present"),style:r(n.status==="present","var(--success)"),children:"উপস্থিত"}),e.jsx("button",{type:"button",onClick:()=>P(n.studentId,"absent"),style:{...r(n.status==="absent","var(--danger)"),borderLeft:"1px solid var(--border-color)",borderRight:"1px solid var(--border-color)"},children:"অনুপস্থিত"}),e.jsx("button",{type:"button",onClick:()=>P(n.studentId,""),style:r(!n.status||n.status==="reset","var(--bg-tertiary)"),children:"রিসেট"})]}),e.jsx("input",{type:"text",value:n.remarks||"",placeholder:"মন্তব্য লিখুন...",onChange:l=>Se(n.studentId,"remarks",l.target.value),className:"form-input",style:{width:"100%",height:"34px",fontSize:"0.82rem",boxSizing:"border-box"}})]},n.studentId)})]},`mobile-group-${t.className}`)}):e.jsx("div",{style:{textAlign:"center",padding:"30px",color:"var(--text-muted)",fontSize:"0.85rem"},children:"এই শ্রেণি বা সেকশনে কোনো শিক্ষার্থী পাওয়া যায়নি"})}),e.jsx("div",{className:"desktop-table-view table-wrapper",children:e.jsxs("table",{className:"table",style:{minWidth:"960px",width:"100%"},children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{onClick:()=>D("roll"),style:{width:"70px",minWidth:"70px",textAlign:"center",cursor:"pointer",userSelect:"none"},title:"রোল অনুযায়ী সাজাতে ক্লিক করুন",children:e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",justifyContent:"center"},children:["রোল ",e.jsx(O,{col:"roll"})]})}),e.jsx("th",{onClick:()=>D("studentId"),style:{width:"115px",minWidth:"105px",textAlign:"center",cursor:"pointer",userSelect:"none"},title:"আইডি অনুযায়ী সাজাতে ক্লিক করুন",children:e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",justifyContent:"center"},children:["আইডি ",e.jsx(O,{col:"studentId"})]})}),e.jsx("th",{onClick:()=>D("name"),style:{minWidth:"170px",cursor:"pointer",userSelect:"none"},title:"শিক্ষার্থীর নাম অনুযায়ী সাজাতে ক্লিক করুন",children:e.jsxs("span",{style:{display:"inline-flex",alignItems:"center"},children:["শিক্ষার্থীর নাম ",e.jsx(O,{col:"name"})]})}),e.jsx("th",{onClick:()=>D("fatherName"),style:{minWidth:"170px",cursor:"pointer",userSelect:"none"},title:"পিতার নাম অনুযায়ী সাজাতে ক্লিক করুন",children:e.jsxs("span",{style:{display:"inline-flex",alignItems:"center"},children:["পিতার নাম (Father's Name) ",e.jsx(O,{col:"fatherName"})]})}),e.jsx("th",{style:{width:"160px",minWidth:"140px",textAlign:"center"},children:"শ্রেণি, সেকশন ও শাখা"}),e.jsx("th",{onClick:()=>D("status"),style:{width:"235px",minWidth:"225px",textAlign:"center",cursor:"pointer",userSelect:"none"},title:"সমাবেশ স্ট্যাটাস অনুযায়ী সাজাতে ক্লিক করুন",children:e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",justifyContent:"center"},children:["সমাবেশ স্ট্যাটাস ",e.jsx(O,{col:"status"})]})}),e.jsx("th",{style:{width:"220px",minWidth:"180px",textAlign:"left"},children:"মন্তব্য"})]})}),e.jsx("tbody",{children:G.length>0?te.map(t=>{const s=b==="all"&&te.length>1;return e.jsxs(c.Fragment,{children:[s&&e.jsx("tr",{style:{background:"var(--bg-secondary, #f8fafc)",borderTop:"2px solid var(--border-color, #e2e8f0)",borderBottom:"1px solid var(--border-color, #e2e8f0)"},children:e.jsx("td",{colSpan:"7",style:{padding:"8px 14px",fontWeight:700,fontSize:"0.88rem",color:"var(--primary)"},children:e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"8px"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx("span",{style:{fontSize:"1rem"},children:"📂"}),e.jsxs("span",{children:["শ্রেণি / বিভাগ: ",e.jsx("strong",{style:{color:"var(--text-primary)"},children:t.className})]}),e.jsxs("span",{className:"badge badge-primary",style:{fontSize:"0.74rem",padding:"2px 8px",borderRadius:"10px"},children:["মোট ",t.records.length," জন"]}),e.jsxs("span",{style:{fontSize:"0.78rem",color:"var(--text-secondary)",fontWeight:500},children:["(উপস্থিত: ",t.records.filter(n=>n.status==="present").length,", অনুপস্থিত: ",t.records.filter(n=>n.status==="absent").length,")"]})]}),e.jsxs("div",{style:{display:"flex",gap:"6px"},children:[e.jsx("button",{type:"button",onClick:()=>ne(t.className,"present"),className:"btn btn-xs",style:{fontSize:"0.72rem",padding:"3px 8px",background:"rgba(22, 163, 74, 0.1)",color:"#16a34a",border:"1px solid rgba(22, 163, 74, 0.3)",borderRadius:"4px",cursor:"pointer",fontWeight:600},title:`${t.className} এর সবাইকে উপস্থিত করুন`,children:"সবাই উপস্থিত"}),e.jsx("button",{type:"button",onClick:()=>ne(t.className,"absent"),className:"btn btn-xs",style:{fontSize:"0.72rem",padding:"3px 8px",background:"rgba(220, 38, 38, 0.1)",color:"#dc2626",border:"1px solid rgba(220, 38, 38, 0.3)",borderRadius:"4px",cursor:"pointer",fontWeight:600},title:`${t.className} এর সবাইকে অনুপস্থিত করুন`,children:"সবাই অনুপস্থিত"})]})]})})}),t.records.map(n=>e.jsxs("tr",{children:[e.jsx("td",{style:{textAlign:"center",fontWeight:700,fontFamily:"monospace",fontSize:"0.95rem",color:"var(--primary)"},children:n.rollNumber?n.rollNumber:"—"}),e.jsx("td",{style:{textAlign:"center",fontFamily:"monospace",fontSize:"0.82rem",color:"var(--text-muted)"},children:n.studentCode||"—"}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600,fontSize:"0.9rem"},children:n.studentName}),n.department&&e.jsx("span",{style:{display:"inline-block",fontSize:"0.72rem",padding:"1px 6px",borderRadius:"4px",background:"rgba(99, 102, 241, 0.08)",color:"var(--primary)",marginTop:"2px",fontWeight:500},children:n.department})]}),e.jsx("td",{children:e.jsx("div",{style:{fontSize:"0.85rem",color:"var(--text-secondary)"},children:n.fatherName||"—"})}),e.jsxs("td",{style:{textAlign:"center",fontSize:"0.85rem",whiteSpace:"nowrap"},children:[e.jsx("div",{style:{fontWeight:600},children:n.className}),e.jsxs("div",{style:{fontSize:"0.75rem",color:"var(--text-muted)",marginTop:"2px"},children:[n.sectionName&&n.sectionName!=="—"?`সেকশন ${n.sectionName}`:"",n.branchName&&n.branchName!=="—"?` · ${n.branchName}`:""]})]}),e.jsx("td",{style:{textAlign:"center",whiteSpace:"nowrap"},children:e.jsxs("div",{style:{display:"inline-flex",borderRadius:"6px",overflow:"hidden",border:"1px solid var(--border-color)"},children:[e.jsx("button",{type:"button",onClick:()=>P(n.studentId,"present"),style:{padding:"5px 12px",fontSize:"0.78rem",fontWeight:600,border:"none",cursor:"pointer",background:n.status==="present"?"var(--success)":"transparent",color:n.status==="present"?"#fff":"var(--text-secondary)",transition:"all 0.15s ease"},children:"উপস্থিত"}),e.jsx("button",{type:"button",onClick:()=>P(n.studentId,"absent"),style:{padding:"5px 12px",fontSize:"0.78rem",fontWeight:600,border:"none",cursor:"pointer",borderLeft:"1px solid var(--border-color)",borderRight:"1px solid var(--border-color)",background:n.status==="absent"?"var(--danger)":"transparent",color:n.status==="absent"?"#fff":"var(--text-secondary)",transition:"all 0.15s ease"},children:"অনুপস্থিত"}),e.jsx("button",{type:"button",onClick:()=>P(n.studentId,""),style:{padding:"5px 12px",fontSize:"0.78rem",fontWeight:600,border:"none",cursor:"pointer",background:!n.status||n.status==="reset"?"var(--bg-tertiary)":"transparent",color:!n.status||n.status==="reset"?"var(--text-primary)":"var(--text-muted)",transition:"all 0.15s ease"},title:"রিসেট করুন",children:"রিসেট"})]})}),e.jsx("td",{style:{minWidth:"180px"},children:e.jsx("input",{type:"text",value:n.remarks||"",onChange:a=>Se(n.studentId,"remarks",a.target.value),placeholder:"মন্তব্য লিখুন...",className:"form-input",style:{width:"100%",minWidth:"160px",height:"34px",fontSize:"0.82rem",padding:"4px 10px",marginBottom:0}})})]},n.studentId))]},`group-block-${t.className}`)}):e.jsx("tr",{children:e.jsx("td",{colSpan:"7",style:{textAlign:"center",padding:"36px",color:"var(--text-muted)"},children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"8px"},children:[e.jsx(pe,{size:36,color:"var(--border-color)"}),e.jsx("span",{children:"এই শ্রেণি বা সেকশনে কোনো শিক্ষার্থী পাওয়া যায়নি"})]})})})})]})})]}),Fe&&e.jsx("div",{onClick:t=>{t.target===t.currentTarget&&F(!1)},style:{position:"fixed",inset:0,zIndex:9999,background:"rgba(0,0,0,0.65)",backdropFilter:"blur(4px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"12px",animation:"fadeIn 0.2s ease-out",overflowY:"auto"},children:e.jsxs("div",{className:"card",style:{width:"100%",maxWidth:"520px",maxHeight:"min(92vh, 720px)",display:"flex",flexDirection:"column",padding:0,position:"relative",boxShadow:"var(--shadow-lg)",borderRadius:"16px",overflow:"hidden"},children:[e.jsxs("div",{style:{padding:"16px 20px",borderBottom:"1px solid var(--border-color)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:"12px",flexShrink:0,background:"var(--bg-card)"},children:[e.jsxs("div",{children:[e.jsxs("h2",{style:{fontSize:"1.15rem",fontWeight:800,margin:"0 0 4px",color:"#0f766e",display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx(xe,{size:20}),"সমাবেশ রিপোর্ট প্রিন্ট ও সর্টিং অপশন"]}),e.jsx("p",{className:"text-muted text-xs",style:{margin:0},children:"কোন কোন কলাম প্রিন্ট করবেন এবং কোন ক্রমে সর্ট করবেন তা বেছে নিন"})]}),e.jsx("button",{className:"btn btn-ghost btn-xs",onClick:()=>F(!1),style:{color:"var(--text-muted)",flexShrink:0,padding:"4px"},title:"বন্ধ করুন",children:e.jsx(st,{size:20})})]}),e.jsxs("div",{style:{padding:"16px 20px",overflowY:"auto",WebkitOverflowScrolling:"touch",flex:1},children:[e.jsxs("div",{style:{marginBottom:"16px"},children:[e.jsxs("label",{className:"text-xs font-semibold mb-6",style:{display:"flex",alignItems:"center",gap:"6px",color:"var(--text-secondary)"},children:[e.jsx(xt,{size:14,color:"#0f766e"}),"পৃষ্ঠা বিন্যাস (Page Orientation):"]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:"10px"},children:[e.jsxs("button",{type:"button",onClick:()=>je("landscape"),style:{padding:"8px 12px",borderRadius:"8px",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:"8px",fontSize:"0.85rem",fontWeight:g==="landscape"?700:500,background:g==="landscape"?"rgba(15, 118, 110, 0.1)":"var(--bg-tertiary)",border:g==="landscape"?"2px solid #0f766e":"1px solid var(--border-color)",color:g==="landscape"?"#0f766e":"var(--text-primary)",transition:"all 0.15s ease"},children:[e.jsx("span",{style:{fontSize:"1.1rem"},children:"📑"}),e.jsx("span",{children:"ল্যান্ডস্কেপ (Landscape)"})]}),e.jsxs("button",{type:"button",onClick:()=>je("portrait"),style:{padding:"8px 12px",borderRadius:"8px",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:"8px",fontSize:"0.85rem",fontWeight:g==="portrait"?700:500,background:g==="portrait"?"rgba(15, 118, 110, 0.1)":"var(--bg-tertiary)",border:g==="portrait"?"2px solid #0f766e":"1px solid var(--border-color)",color:g==="portrait"?"#0f766e":"var(--text-primary)",transition:"all 0.15s ease"},children:[e.jsx("span",{style:{fontSize:"1.1rem"},children:"📄"}),e.jsx("span",{children:"পোর্ট্রেট (Portrait)"})]})]})]}),e.jsxs("div",{style:{marginBottom:"16px"},children:[e.jsxs("label",{className:"text-xs font-semibold mb-6",style:{display:"flex",alignItems:"center",gap:"6px",color:"var(--text-secondary)"},children:[e.jsx(ut,{size:14,color:"var(--primary)"}),"সর্টিং পদ্ধতি (Sort Order):"]}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr",gap:"8px"},children:[{id:"id_custom",label:"স্টুডেন্ট আইডি ক্রমানুসারে (ANG20* / ANB20* এর পর থেকে)"},{id:"roll",label:"রোল নম্বর ক্রমানুসারে (১, ২, ৩...)"},{id:"name",label:"শিক্ষার্থীর নামের বর্ণানুক্রমিক (ক, খ, গ...)"},{id:"department",label:"বিভাগ অনুযায়ী (নুরানী, মক্তব, নাজেরা, হিফজ...)"}].map(t=>e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:"10px",padding:"8px 12px",borderRadius:"8px",cursor:"pointer",fontSize:"0.85rem",background:S===t.id?"rgba(99,102,241,0.08)":"var(--bg-tertiary)",border:S===t.id?"1px solid var(--primary)":"1px solid var(--border-color)",fontWeight:S===t.id?600:400},children:[e.jsx("input",{type:"radio",name:"printSort",checked:S===t.id,onChange:()=>Ue(t.id)}),e.jsx("span",{children:t.label})]},t.id))})]}),e.jsxs("div",{style:{marginBottom:"18px"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"8px"},children:[e.jsxs("label",{className:"text-xs font-semibold",style:{display:"flex",alignItems:"center",gap:"6px",color:"var(--text-secondary)"},children:[e.jsx(ht,{size:14,color:"#0f766e"}),"প্রিন্ট শিটে কোন কোন কলাম অন্তর্ভুক্ত করবেন:"]}),e.jsx("button",{type:"button",onClick:()=>le(Ie),className:"btn btn-ghost btn-xs",style:{fontSize:"11px",color:"#0f766e",padding:"2px 8px",height:"auto",textDecoration:"underline",cursor:"pointer"},title:"ডিফল্ট সিরিয়ালে ফিরিয়ে নিন",children:"ডিফল্ট ক্রম রিসেট"})]}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:"8px"},children:gt.map(t=>{const s=V.indexOf(t.key),n=s!==-1,a=["০","১","২","৩","৪","৫","৬","৭","৮","৯"],r=l=>String(l).replace(/\d/g,o=>a[o]);return e.jsxs("label",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"6px",fontSize:"0.82rem",padding:"6px 10px",borderRadius:"6px",cursor:"pointer",background:n?"rgba(16,185,129,0.08)":"transparent",border:n?"1px solid rgba(16,185,129,0.3)":"1px solid var(--border-color)",transition:"all 0.15s ease"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx("input",{type:"checkbox",checked:n,onChange:l=>{l.target.checked?le(o=>[...o,t.key]):le(o=>o.filter(x=>x!==t.key))}}),e.jsx("span",{children:t.label})]}),n&&e.jsxs("span",{title:`প্রিন্ট শিটে সিরিয়াল: ${s+1}`,style:{fontSize:"10px",fontWeight:700,background:"#0f766e",color:"#ffffff",padding:"1px 6px",borderRadius:"10px",lineHeight:"1.2",display:"inline-flex",alignItems:"center",justifyContent:"center"},children:["#",r(s+1)]})]},t.key)})}),e.jsx("div",{style:{marginTop:"6px",fontSize:"11px",color:"#64748b",fontStyle:"italic"},children:"* কোনো কলাম আনটিক করে পুনরায় টিক দিলে, টিক দেওয়ার ক্রমানুযায়ী প্রিন্ট শিটে কলামের সিরিয়াল সাজানো হবে।"})]}),e.jsx(ot,{selectedRoles:Z,onChange:t=>{Ge(t);try{localStorage.setItem("annur_footer_roles__assembly_attendance",JSON.stringify(t))}catch{}},additionalRoles:Ye,style:{marginBottom:"6px"}})]}),e.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:"10px",padding:"14px 20px",borderTop:"1px solid var(--border-color)",background:"var(--bg-secondary)",flexShrink:0},children:[e.jsx("button",{type:"button",onClick:()=>F(!1),className:"btn btn-outline btn-sm",children:"বাতিল"}),e.jsxs("button",{type:"button",onClick:Je,className:"btn btn-primary btn-sm flex-center gap-6",style:{background:"#0f766e",borderColor:"#0f766e"},children:[e.jsx(xe,{size:15})," প্রিন্ট / PDF ডাউনলোড"]})]})]})})]})}export{$t as default};
