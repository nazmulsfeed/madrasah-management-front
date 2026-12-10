import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, GraduationCap, RefreshCw, CheckCircle, AlertCircle, 
  Search, Award, ShieldAlert, Star, TrendingUp, CheckSquare, Square 
} from 'lucide-react';
import api from '../../api/axios';
import { SECTION_OPTIONS, MAKTAB_SUB_BRANCHES, DEPARTMENT_OPTIONS, isMaktabName } from '../../utils/constants';
import { matchesSearchQuery } from '../../utils/searchUtils';
import WholeWordToggle from '../../components/common/WholeWordToggle';

export default function StudentPromotionPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  // Lists
  const [academicYears, setAcademicYears] = useState([]);
  const [classLevels, setClassLevels] = useState([]);
  const [sections, setSections] = useState([]);
  const [branches, setBranches] = useState([]);
  const [termExams, setTermExams] = useState([]);

  // Source selection states
  const [sourceYear, setSourceYear] = useState('');
  const [sourceClass, setSourceClass] = useState('');
  const [sourceSection, setSourceSection] = useState('');
  const [sourceBranch, setSourceBranch] = useState('');
  const [sourceDepartment, setSourceDepartment] = useState('');
  const [sourceMaktabSubBranch, setSourceMaktabSubBranch] = useState('');
  const [sourceResidential, setSourceResidential] = useState('');
  const [selectedTermExamId, setSelectedTermExamId] = useState('');

  // Destination selection states
  const [destYear, setDestYear] = useState('');
  const [destClass, setDestClass] = useState('');
  const [destSection, setDestSection] = useState('');
  const [destBranch, setDestBranch] = useState('');
  const [destDepartment, setDestDepartment] = useState('');
  const [destMaktabSubBranch, setDestMaktabSubBranch] = useState('');
  const [destResidential, setDestResidential] = useState('');

  // Candidates
  const [candidates, setCandidates] = useState([]);
  const [loadingCandidates, setLoadingCandidates] = useState(false);
  
  // Selection/Input states
  const [actionType, setActionType] = useState('promote'); // 'promote', 'graduate'
  const [selectedIds, setSelectedIds] = useState([]);
  const [customRolls, setCustomRolls] = useState({}); // { [studentId]: roll }
  const [rollOption, setRollOption] = useState('same'); // 'same', 'sequential', 'merit'
  
  // Filters
  const [search, setSearch] = useState('');
  const [wholeWords, setWholeWords] = useState(true);
  const [performanceFilter, setPerformanceFilter] = useState('all'); // 'all', 'passed', 'failed', 'no_marks'

  // Load lists
  useEffect(() => {
    const loadDropdowns = async () => {
      try {
        const [yearsRes, classesRes, secRes, branchRes, examsRes] = await Promise.all([
          api.get('/students/academic-years'),
          api.get('/students/classes'),
          api.get('/students/sections'),
          api.get('/students/branches'),
          api.get('/exams')
        ]);

        if (yearsRes.data.success) {
          const list = yearsRes.data.data.academicYears || [];
          setAcademicYears(list);
          const curr = list.find(y => y.isCurrent);
          if (curr) setSourceYear(curr._id);
        }
        if (classesRes.data.success) setClassLevels(classesRes.data.data.classes || []);
        if (secRes.data.success) setSections(secRes.data.data.sections || []);
        if (branchRes.data.success) setBranches(branchRes.data.data.branches || []);

        if (examsRes.data.success) {
          const allExams = examsRes.data.data.exams || [];
          // Requirement 8.5: Only Term Exams (সাময়িক পরীক্ষা) can be used for promotion
          const termList = allExams.filter(e => 
            e.examCategory === 'term_exam' || 
            (e.name && (e.name.includes('সাময়িক') || e.name.includes('টার্ম')))
          );
          setTermExams(termList);
        }
      } catch (err) {
        console.error('Error loading promotion dropdowns', err);
      }
    };
    loadDropdowns();
  }, []);

  // Fetch candidates
  const handleLoadCandidates = async () => {
    if (!sourceYear || !sourceClass) {
      setToast({ type: 'error', message: 'অনুগ্রহ করে উৎস শিক্ষাবর্ষ ও শ্রেণি নির্বাচন করুন' });
      return;
    }
    setLoadingCandidates(true);
    setCandidates([]);
    setSelectedIds([]);
    try {
      const params = { academicYear: sourceYear, classLevel: sourceClass };
      if (sourceSection) params.section = sourceSection;
      if (sourceBranch) params.branch = sourceBranch;
      if (sourceDepartment) params.department = sourceDepartment;
      if (sourceMaktabSubBranch) params.maktabSubBranch = sourceMaktabSubBranch;
      if (sourceResidential) params.residentialStatus = sourceResidential;
      if (selectedTermExamId) params.examId = selectedTermExamId;

      const res = await api.get('/students/promotion-candidates', { params });
      if (res.data.success) {
        const list = res.data.data.candidates || [];
        setCandidates(list);
        // Default select all
        setSelectedIds(list.map(c => c.studentId));
        
        // Initial custom rolls mapping
        const rolls = {};
        list.forEach(c => {
          rolls[c.studentId] = c.rollNumber;
        });
        setCustomRolls(rolls);

        // Pre-fill destination branch & department based on source if empty
        if (sourceBranch && !destBranch) setDestBranch(sourceBranch);
        if (sourceDepartment && !destDepartment) setDestDepartment(sourceDepartment);
      }
    } catch (err) {
      console.error(err);
      const errMsg = err.response?.data?.message || err.message || 'শিক্ষার্থী তালিকা লোড করতে সমস্যা হয়েছে';
      setToast({ type: 'error', message: errMsg });
    } finally {
      setLoadingCandidates(false);
    }
  };

  // Toggle selection
  const handleToggleSelect = (studentId) => {
    if (selectedIds.includes(studentId)) {
      setSelectedIds(selectedIds.filter(id => id !== studentId));
    } else {
      setSelectedIds([...selectedIds, studentId]);
    }
  };

  const handleSelectAll = (visibleCandidates) => {
    const visibleIds = visibleCandidates.map(c => c.studentId);
    // If all visible are already selected, deselect them
    const allSelected = visibleIds.every(id => selectedIds.includes(id));
    if (allSelected) {
      setSelectedIds(selectedIds.filter(id => !visibleIds.includes(id)));
    } else {
      // Add missing ones
      const newSelect = [...selectedIds];
      visibleIds.forEach(id => {
        if (!newSelect.includes(id)) newSelect.push(id);
      });
      setSelectedIds(newSelect);
    }
  };

  // Apply auto-roll assignment based on selected option
  useEffect(() => {
    if (candidates.length === 0) return;
    const rolls = { ...customRolls };

    if (rollOption === 'same') {
      candidates.forEach(c => {
        rolls[c.studentId] = c.rollNumber;
      });
    } else if (rollOption === 'sequential') {
      // Sort selected candidates by their current roll (numerically)
      const sorted = [...candidates]
        .filter(c => selectedIds.includes(c.studentId))
        .sort((a, b) => (parseInt(a.rollNumber) || 999) - (parseInt(b.rollNumber) || 999));
      
      sorted.forEach((c, idx) => {
        rolls[c.studentId] = String(idx + 1);
      });
    } else if (rollOption === 'merit') {
      // Sort selected candidates by average percentage descending, putting no-marks at the end
      const sorted = [...candidates]
        .filter(c => selectedIds.includes(c.studentId))
        .sort((a, b) => {
          const aPct = a.avgPercentage !== null ? a.avgPercentage : -1;
          const bPct = b.avgPercentage !== null ? b.avgPercentage : -1;
          return bPct - aPct;
        });

      sorted.forEach((c, idx) => {
        rolls[c.studentId] = String(idx + 1);
      });
    }
    setCustomRolls(rolls);
  }, [rollOption, selectedIds, candidates]);

  // Filter candidates
  const filteredCandidates = candidates.filter(c => {
    const matchesSearch = matchesSearchQuery([c.name, c.admissionNumber], search, wholeWords);
    
    if (performanceFilter === 'all') return matchesSearch;
    if (performanceFilter === 'passed') return matchesSearch && c.avgPercentage !== null && c.avgPercentage >= 33;
    if (performanceFilter === 'failed') return matchesSearch && c.avgPercentage !== null && c.avgPercentage < 33;
    if (performanceFilter === 'no_marks') return matchesSearch && c.avgPercentage === null;
    return matchesSearch;
  });

  // Submit Promotion or Batch Graduate
  const handlePromote = async () => {
    if (selectedIds.length === 0) {
      setToast({ type: 'error', message: actionType === 'graduate' ? 'গ্র্যাজুয়েট করার জন্য কমপক্ষে ১ জন শিক্ষার্থী নির্বাচন করুন' : 'উত্তীর্ণ করার জন্য কমপক্ষে ১ জন শিক্ষার্থী নির্বাচন করুন' });
      return;
    }

    // সমাপনী গ্র্যাজুয়েশন সাবমিট
    if (actionType === 'graduate') {
      if (!window.confirm(`আপনি কি নিশ্চিত যে নির্বাচিত ${selectedIds.length} জন শিক্ষার্থীকে সমাপনী স্নাতক (Graduated) করতে চান? তাদের কোর্স সমাপনী হিসেবে চিহ্নিত করা হবে।`)) {
        return;
      }

      setLoading(true);
      try {
        const promotions = selectedIds.map(id => {
          const cand = candidates.find(c => c.studentId === id);
          return {
            studentId: id,
            enrollmentId: cand.enrollmentId
          };
        });

        const res = await api.post('/students/promote', { promotions, actionType: 'graduate' });
        if (res.data.success) {
          setToast({ type: 'success', message: res.data.message || 'শিক্ষার্থীদের সফলভাবে সমাপনী স্নাতক করা হয়েছে!' });
          setTimeout(() => {
            navigate('/students');
          }, 2000);
        }
      } catch (err) {
        console.error(err);
        const errMsg = err.response?.data?.message || 'গ্র্যাজুয়েশন কার্যক্রম সম্পন্ন করতে ব্যর্থ হয়েছে';
        setToast({ type: 'error', message: errMsg });
      } finally {
        setLoading(false);
      }
      return;
    }

    if (!destYear || !destClass || !destSection) {
      setToast({ type: 'error', message: 'গন্তব্য শিক্ষাবর্ষ, শ্রেণি এবং সেকশন নির্বাচন করুন' });
      return;
    }
    if (sourceYear === destYear && sourceClass === destClass && sourceSection === destSection) {
      setToast({ type: 'error', message: 'উৎস এবং গন্তব্য একই হতে পারে না' });
      return;
    }

    // Verify roll numbers
    const rollsArray = selectedIds.map(id => customRolls[id] || '');
    if (rollsArray.some(r => !r.trim())) {
      setToast({ type: 'error', message: 'নির্বাচিত সকল শিক্ষার্থীর জন্য রোল নম্বর প্রদান আবশ্যক' });
      return;
    }

    // Check duplicate rolls in destination
    const duplicates = rollsArray.filter((item, index) => rollsArray.indexOf(item) !== index);
    if (duplicates.length > 0) {
      if (!window.confirm(`সতর্কতা: গন্তব্যে একই রোল নম্বর একাধিকবার ব্যবহৃত হচ্ছে (যেমন: রোল ${duplicates[0]})। আপনি কি তাও এগিয়ে যেতে চান?`)) {
        return;
      }
    }

    const destClassName = classLevels.find(c => c._id === destClass)?.name || 'নতুন শ্রেণি';
    if (!window.confirm(`আপনি কি নিশ্চিত যে নির্বাচিত ${selectedIds.length} জন শিক্ষার্থীকে "${destClassName}" শ্রেণিতে উত্তীর্ণ (Promote) করতে চান?`)) {
      return;
    }

    setLoading(true);
    try {
      // Build promotions payload
      const promotions = selectedIds.map(id => {
        const cand = candidates.find(c => c.studentId === id);
        return {
          studentId: id,
          enrollmentId: cand.enrollmentId,
          rollNumber: customRolls[id]
        };
      });

      const payload = {
        promotions,
        destClassLevelId: destClass,
        destSectionId: destSection,
        destAcademicYearId: destYear,
        destBranchId: destBranch || undefined,
        destDepartment: destDepartment || undefined,
        destMaktabSubBranch: destMaktabSubBranch || undefined,
        destResidentialStatus: destResidential || undefined
      };

      const res = await api.post('/students/promote', payload);
      if (res.data.success) {
        setToast({ type: 'success', message: res.data.message || 'শিক্ষার্থীদের সফলভাবে উত্তীর্ণ করা হয়েছে!' });
        setTimeout(() => {
          navigate('/students');
        }, 2000);
      }
    } catch (err) {
      console.error(err);
      const errMsg = err.response?.data?.message || 'উত্তীর্ণ কার্যক্রম ব্যর্থ হয়েছে';
      setToast({ type: 'error', message: errMsg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '50px' }}>
      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed', top: '24px', right: '24px', zIndex: 9999,
          padding: '14px 22px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px',
          background: toast.type === 'success' ? 'rgba(16, 185, 129, 0.95)' : 'rgba(239, 68, 68, 0.95)',
          color: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
          animation: 'slideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}>
          {toast.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
          <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{toast.message}</span>
        </div>
      )}

      {/* Header */}
      {/* Header */}
      <div className="page-header" style={{ marginBottom: '16px' }}>
        <div className="flex gap-12" style={{ alignItems: 'center' }}>
          <button className="btn btn-secondary btn-icon" onClick={() => navigate('/students')} style={{ padding: '8px' }}>
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="page-title">
              {actionType === 'promote' ? 'শিক্ষার্থী শ্রেণি উত্তীর্ণকরণ (Batch Promotion)' : 'কোর্স সমাপনী গ্র্যাজুয়েশন (Batch Graduation)'}
            </h1>
            <p className="page-subtitle">
              {actionType === 'promote'
                ? 'এক শিক্ষাবর্ষ/শ্রেণি থেকে শিক্ষার্থীদের পরবর্তী শ্রেণিতে উত্তীর্ণ করুন'
                : 'সর্বোচ্চ শ্রেণি (যেমন: ৩য় শ্রেণি) সম্পন্নকারী শিক্ষার্থীদের একসাথে কোর্স সমাপনী গ্র্যাজুয়েশন দিন'}
            </p>
          </div>
        </div>
      </div>

      {/* Action Type Mode Switcher */}
      <div style={{ display: 'inline-flex', background: 'var(--bg-card, #fff)', border: '1px solid var(--border-color)', padding: '5px', borderRadius: '12px', marginBottom: '22px', gap: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <button
          type="button"
          onClick={() => setActionType('promote')}
          style={{
            padding: '8px 16px',
            borderRadius: '8px',
            border: 'none',
            fontSize: '0.88rem',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: actionType === 'promote' ? 'var(--primary)' : 'transparent',
            color: actionType === 'promote' ? '#fff' : 'var(--text-secondary)',
            transition: 'all 0.2s'
          }}
        >
          <TrendingUp size={16} /> 📈 শ্রেণি উত্তীর্ণকরণ (Promote)
        </button>
        <button
          type="button"
          onClick={() => setActionType('graduate')}
          style={{
            padding: '8px 16px',
            borderRadius: '8px',
            border: 'none',
            fontSize: '0.88rem',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: actionType === 'graduate' ? '#10b981' : 'transparent',
            color: actionType === 'graduate' ? '#fff' : 'var(--text-secondary)',
            transition: 'all 0.2s'
          }}
        >
          <GraduationCap size={16} /> 🎓 সমাপনী গ্র্যাজুয়েশন (Batch Graduate)
        </button>
      </div>

      <div className="grid grid-3" style={{ gap: '24px', alignItems: 'start' }}>
        
        {/* Left Side: Setup Panels */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Panel 1: Source selection */}
          <div className="card">
            <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldAlert size={18} style={{ color: 'var(--primary)' }} />
              উৎস বিবরণী (Source Class & Filters)
            </h2>
            <div className="flex-column gap-12">
              <div>
                <label className="form-label">উৎস শিক্ষাবর্ষ *</label>
                <select className="form-select form-input" value={sourceYear} onChange={e => setSourceYear(e.target.value)}>
                  <option value="">-- শিক্ষাবর্ষ নির্বাচন করুন --</option>
                  {academicYears.map(y => (
                    <option key={y._id} value={y._id}>{y.name} {y.isCurrent ? '(চলতি)' : ''}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="form-label">উৎস শাখা</label>
                <select className="form-select form-input" value={sourceBranch} onChange={e => setSourceBranch(e.target.value)}>
                  <option value="">সকল শাখা</option>
                  {branches.filter(b => b.name !== 'হিফজ শাখা').map(b => (
                    <option key={b._id} value={b._id}>{b.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="form-label">উৎস বিভাগ</label>
                <select
                  className="form-select form-input"
                  value={sourceDepartment}
                  onChange={e => {
                    const nextDept = e.target.value;
                    const srcClsName = classLevels.find(c => String(c._id) === String(sourceClass))?.name || '';
                    if (!(isMaktabName(nextDept) || isMaktabName(srcClsName))) setSourceMaktabSubBranch('');
                    setSourceDepartment(nextDept);
                  }}
                >
                  <option value="">সকল বিভাগ</option>
                  {DEPARTMENT_OPTIONS.map((dept) => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="form-label">উৎস শ্রেণি *</label>
                <select
                  className="form-select form-input"
                  value={sourceClass}
                  onChange={e => {
                    const nextCls = e.target.value;
                    const nextName = classLevels.find(c => String(c._id) === String(nextCls))?.name || '';
                    if (!(isMaktabName(sourceDepartment) || isMaktabName(nextName))) setSourceMaktabSubBranch('');
                    setSourceClass(nextCls);
                  }}
                >
                  <option value="">-- শ্রেণি নির্বাচন করুন --</option>
                  {classLevels.map(c => (
                    <option key={c._id} value={c._id}>{c.name}</option>
                  ))}
                </select>
              </div>

              {(isMaktabName(sourceDepartment) || isMaktabName(classLevels.find(c => String(c._id) === String(sourceClass))?.name)) && (
                <div>
                  <label className="form-label" style={{ color: '#047857' }}>উৎস মক্তব উপ-শাখা</label>
                  <select className="form-select form-input" value={sourceMaktabSubBranch} onChange={e => setSourceMaktabSubBranch(e.target.value)} style={{ borderColor: '#10b981' }}>
                    <option value="">সকল উপ-শাখা</option>
                    {MAKTAB_SUB_BRANCHES.map((sub, idx) => (
                      <option key={idx} value={sub}>{sub}</option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="form-label">উৎস সেকশন</label>
                <select className="form-select form-input" value={sourceSection} onChange={e => setSourceSection(e.target.value)}>
                  <option value="">সকল সেকশন</option>
                  {SECTION_OPTIONS.map((sec, idx) => (
                    <option key={idx} value={sec}>{sec}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="form-label">আবাসিক অবস্থা</label>
                <select className="form-select form-input" value={sourceResidential} onChange={e => setSourceResidential(e.target.value)}>
                  <option value="">সকল আবাসন</option>
                  <option value="residential">আবাসিক</option>
                  <option value="non-residential">অনাবাসিক</option>
                </select>
              </div>

              <div style={{ background: 'rgba(16, 185, 129, 0.05)', padding: '10px 12px', borderRadius: '8px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                <label className="form-label" style={{ color: 'var(--primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Award size={15} /> সাময়িক পরীক্ষার ফলাফল (মেধার জন্য)
                </label>
                <select 
                  className="form-select form-input" 
                  value={selectedTermExamId} 
                  onChange={e => setSelectedTermExamId(e.target.value)}
                >
                  <option value="">-- সাময়িক পরীক্ষা নির্বাচন করুন (ঐচ্ছিক) --</option>
                  <option value="annual_combined">🏆 বার্ষিক সমন্বিত ফলাফল (১ম + ২য় + ৩য় সাময়িক সম্মিলিত)</option>
                  {termExams.map(te => (
                    <option key={te._id} value={te._id}>
                      {te.name} {te.termNumber ? `(টার্ম ${te.termNumber})` : ''}
                    </option>
                  ))}
                </select>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>
                  * বার্ষিক সমন্বিত ফলাফল অথবা নির্দিষ্ট সাময়িক পরীক্ষার (১, ২, ৩) ফলাফলের ভিত্তিতে চূড়ান্ত মেধা ও রোল নির্ধারিত হবে।
                </span>
              </div>

              <button className="btn btn-primary mt-8" onClick={handleLoadCandidates} disabled={loadingCandidates}>
                {loadingCandidates ? <RefreshCw className="animate-spin" size={16} /> : 'শিক্ষার্থী তালিকা ফিল্টার ও লোড করুন'}
              </button>
            </div>
          </div>

          {actionType === 'promote' ? (
            <>
              {/* Panel 2: Destination selection */}
              <div className="card">
                <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <TrendingUp size={18} style={{ color: 'var(--success)' }} />
                  গন্তব্য বিবরণী (Destination Class & Settings)
                </h2>
                <div className="flex-column gap-12">
                  <div>
                    <label className="form-label">গন্তব্য শিক্ষাবর্ষ *</label>
                    <select className="form-select form-input" value={destYear} onChange={e => setDestYear(e.target.value)}>
                      <option value="">-- শিক্ষাবর্ষ নির্বাচন করুন --</option>
                      {academicYears.map(y => (
                        <option key={y._id} value={y._id}>{y.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="form-label">গন্তব্য শাখা</label>
                    <select className="form-select form-input" value={destBranch} onChange={e => setDestBranch(e.target.value)}>
                      <option value="">উৎস শাখার অনুরূপ (ডিফল্ট)</option>
                      {branches.filter(b => b.name !== 'হিফজ শাখা').map(b => (
                        <option key={b._id} value={b._id}>{b.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="form-label">গন্তব্য বিভাগ</label>
                    <select
                      className="form-select form-input"
                      value={destDepartment}
                      onChange={e => {
                        const nextDept = e.target.value;
                        const destClsName = classLevels.find(c => String(c._id) === String(destClass))?.name || '';
                        if (!(isMaktabName(nextDept) || isMaktabName(destClsName))) setDestMaktabSubBranch('');
                        setDestDepartment(nextDept);
                      }}
                    >
                      <option value="">উৎস বিভাগের অনুরূপ (ডিফল্ট)</option>
                      {DEPARTMENT_OPTIONS.map((dept) => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="form-label">গন্তব্য শ্রেণি *</label>
                    <select
                      className="form-select form-input"
                      value={destClass}
                      onChange={e => {
                        const nextCls = e.target.value;
                        const nextName = classLevels.find(c => String(c._id) === String(nextCls))?.name || '';
                        if (!(isMaktabName(destDepartment) || isMaktabName(nextName))) setDestMaktabSubBranch('');
                        setDestClass(nextCls);
                      }}
                    >
                      <option value="">-- শ্রেণি নির্বাচন করুন --</option>
                      {classLevels.map(c => (
                        <option key={c._id} value={c._id}>{c.name}</option>
                      ))}
                    </select>
                  </div>

                  {(isMaktabName(destDepartment) || isMaktabName(classLevels.find(c => String(c._id) === String(destClass))?.name)) && (
                    <div>
                      <label className="form-label" style={{ color: '#047857' }}>গন্তব্য মক্তব উপ-শাখা</label>
                      <select className="form-select form-input" value={destMaktabSubBranch} onChange={e => setDestMaktabSubBranch(e.target.value)} style={{ borderColor: '#10b981' }}>
                        <option value="">-- উপ-শাখা নির্বাচন করুন --</option>
                        {MAKTAB_SUB_BRANCHES.map((sub, idx) => (
                          <option key={idx} value={sub}>{sub}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="form-label">গন্তব্য সেকশন *</label>
                    <select className="form-select form-input" value={destSection} onChange={e => setDestSection(e.target.value)}>
                      <option value="">-- সেকশন নির্বাচন করুন --</option>
                      {SECTION_OPTIONS.map((sec, idx) => (
                        <option key={idx} value={sec}>{sec}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="form-label">গন্তব্য আবাসিক অবস্থা</label>
                    <select className="form-select form-input" value={destResidential} onChange={e => setDestResidential(e.target.value)}>
                      <option value="">বর্তমান অবস্থা অপরিবর্তিত রাখা</option>
                      <option value="residential">আবাসিক</option>
                      <option value="non-residential">অনাবাসিক</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Panel 3: Auto-Roll Setting */}
              {candidates.length > 0 && (
                <div className="card">
                  <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '12px' }}>রোল নম্বর অ্যাসাইনমেন্ট</h2>
                  <p className="text-muted text-xs mb-16">উত্তীর্ণকরণের পর শিক্ষার্থীদের নতুন রোল কেমন হবে নির্বাচন করুন।</p>
                  
                  <div className="flex-column gap-12">
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.88rem' }}>
                      <input type="radio" name="rollOpt" checked={rollOption === 'same'} onChange={() => setRollOption('same')} />
                      <span>পূর্বের রোল নম্বর বহাল রাখুন</span>
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.88rem' }}>
                      <input type="radio" name="rollOpt" checked={rollOption === 'sequential'} onChange={() => setRollOption('sequential')} />
                      <span>ক্রমানুসারে রিসেট করুন (১, ২, ৩...)</span>
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.88rem', fontWeight: 600, color: 'var(--success)' }}>
                      <input type="radio" name="rollOpt" checked={rollOption === 'merit'} onChange={() => setRollOption('merit')} />
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Award size={14} /> সাময়িক পরীক্ষার মেধা অনুযায়ী রোল (Auto Merit Roll)
                      </span>
                    </label>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="card" style={{ borderLeft: '4px solid #10b981', background: 'rgba(16, 185, 129, 0.04)' }}>
              <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px', color: '#047857' }}>
                <GraduationCap size={20} />
                সমাপনী গ্র্যাজুয়েশন নির্দেশিকা
              </h2>
              <p style={{ fontSize: '0.85rem', lineHeight: '1.6', color: 'var(--text-secondary)' }}>
                মাদরাসার সর্বোচ্চ শ্রেণি (যেমন: ৩য় শ্রেণি) সম্পন্নকারী শিক্ষার্থীদের একসাথে <strong>কোর্স সমাপনী স্নাতক (Graduated)</strong> হিসেবে চিহ্নিত করা হচ্ছে।
              </p>
              <div style={{ marginTop: '12px', padding: '12px', background: '#fff', borderRadius: '8px', border: '1px solid #a7f3d0' }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#065f46', marginBottom: '6px' }}>
                  💡 গুরুত্বপূর্ণ তথ্য:
                </div>
                <ul style={{ fontSize: '0.78rem', color: '#047857', paddingLeft: '16px', lineHeight: '1.5', margin: 0 }}>
                  <li>তারা সক্রিয় রানিং ছাত্র তালিকা থেকে অবমুক্ত হবে।</li>
                  <li>নতুন শিক্ষাবর্ষে তাদের কোনো নতুন ক্লাসের রোলের প্রয়োজন নেই।</li>
                  <li>তাদের অতীত রেজাল্ট, মেধা ও পেমেন্ট হিস্ট্রি আজীবন সংরক্ষিত থাকবে।</li>
                </ul>
              </div>
            </div>
          )}

        </div>

        {/* Right Side: Promotion Candidates List */}
        <div style={{ gridColumn: 'span 2' }}>
          <div className="card" style={{ padding: 0 }}>
            
            {/* Candidates Toolbar */}
            <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-color)' }}>
              <div className="flex-between" style={{ flexWrap: 'wrap', gap: '16px' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>শিক্ষার্থী তালিকা</h3>
                {candidates.length > 0 && (
                  <span className="badge badge-active">নির্বাচিত: {selectedIds.length} / {candidates.length} জন</span>
                )}
              </div>

              {candidates.length > 0 && (
                <div style={{ display: 'flex', gap: '12px', marginTop: '16px', flexWrap: 'wrap' }}>
                  <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
                    <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input 
                      type="text" 
                      className="form-input form-input-sm" 
                      placeholder="নাম বা আইডি দিয়ে খুঁজুন..." 
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                      style={{ paddingLeft: '36px', height: '36px', fontSize: '0.85rem' }}
                    />
                  </div>
                  <WholeWordToggle checked={wholeWords} onChange={setWholeWords} />
                  <select 
                    className="form-input form-input-sm" 
                    value={performanceFilter}
                    onChange={e => setPerformanceFilter(e.target.value)}
                    style={{ width: 'auto', minWidth: '160px', height: '36px', fontSize: '0.85rem' }}
                  >
                    <option value="all">সকল ফলাফল</option>
                    <option value="passed">উত্তীর্ণ শিক্ষার্থী (Avg &gt;= ৩৩%)</option>
                    <option value="failed">অনুত্তীর্ণ শিক্ষার্থী (Avg &lt; ৩৩%)</option>
                    <option value="no_marks">পরীক্ষার নম্বরহীন শিক্ষার্থী</option>
                  </select>
                </div>
              )}
            </div>

            {/* Candidate List Content */}
            {loadingCandidates ? (
              <div className="flex-center" style={{ minHeight: '30vh', flexDirection: 'column', gap: '12px' }}>
                <div className="spinner" />
                <p className="text-muted text-sm">শিক্ষার্থী ডেটা প্রসেস হচ্ছে...</p>
              </div>
            ) : candidates.length === 0 ? (
              <div className="empty-state" style={{ minHeight: '40vh' }}>
                <GraduationCap size={44} style={{ opacity: 0.3, color: 'var(--primary)' }} />
                <div className="empty-state-title mt-12">কোনো শিক্ষার্থী পাওয়া যায়নি</div>
                <p className="text-muted text-sm mt-4">ডানে উৎস শিক্ষাবর্ষ ও শ্রেণি নির্বাচন করে লোড বোতামে চাপুন।</p>
              </div>
            ) : (
              <>

                <div className="mobile-cards promotion-mobile-cards">
                  <button
                    type="button" className="btn btn-secondary btn-sm"
                    onClick={() => handleSelectAll(filteredCandidates)}
                    style={{ marginBottom: '12px' }}
                  >
                    {filteredCandidates.every(c => selectedIds.includes(c.studentId)) ? 'সব বাতিল করুন' : 'সবাইকে নির্বাচন করুন'}
                  </button>
                  {filteredCandidates.map((c) => {
                    const isSelected = selectedIds.includes(c.studentId);
                    return (
                      <div key={c.studentId} className="mobile-card-item" style={{ opacity: isSelected ? 1 : 0.65, ...(isSelected ? { border: '1.5px solid var(--primary-500)' } : {}) }}>
                        <div className="mobile-card-top">
                          <input
                            type="checkbox" checked={isSelected}
                            onChange={() => handleToggleSelect(c.studentId)}
                            style={{ width: '18px', height: '18px', marginTop: '4px', cursor: 'pointer', flexShrink: 0 }}
                          />
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '6px' }}>
                              <h4 className="mobile-card-name">{c.name}</h4>
                              {c.avgPercentage !== null ? (
                                <span style={{
                                  fontSize: '0.72rem', fontWeight: 700, padding: '2px 8px', borderRadius: '999px', flexShrink: 0,
                                  color: c.avgPercentage >= 33 ? 'var(--success)' : 'var(--danger)',
                                  background: c.avgPercentage >= 33 ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)',
                                }}>
                                  {c.avgPercentage}% {c.avgPercentage >= 33 ? 'উত্তীর্ণ' : 'ফেইল'}
                                </span>
                              ) : (
                                <span style={{ fontSize: '0.72rem', padding: '2px 8px', borderRadius: '999px', background: 'var(--bg-tertiary)', color: 'var(--text-muted)', flexShrink: 0 }}>কোনো নম্বর নেই</span>
                              )}
                            </div>
                            <div className="mobile-card-sub">
                              {c.department ? `${c.department} • ` : ''}{c.residentialStatus === 'residential' ? 'আবাসিক' : 'অনাবাসিক'}
                            </div>
                          </div>
                        </div>
                        <div className="mobile-info-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                          <div><span className="lbl">ভর্তি নম্বর</span><span className="val">{c.admissionNumber}</span></div>
                          <div><span className="lbl">বর্তমান রোল</span><span className="val">{c.rollNumber}</span></div>
                          <div>
                            <span className="lbl">{actionType === 'promote' ? 'নতুন রোল' : 'সমাপনী স্ট্যাটাস'}</span>
                            {actionType === 'promote' ? (
                              <input
                                type="text" className="form-input form-input-sm"
                                value={customRolls[c.studentId] || ''} disabled={!isSelected}
                                onChange={(e) => setCustomRolls({ ...customRolls, [c.studentId]: e.target.value })}
                                style={{ height: '32px', fontSize: '0.85rem', width: '100%', textAlign: 'center', boxSizing: 'border-box' }}
                              />
                            ) : (
                              <span className="val">🎓 সমাপনী স্নাতক</span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="desktop-table-view table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th style={{ width: '50px', textAlign: 'center' }}>
                          <button 
                            type="button" 
                            onClick={() => handleSelectAll(filteredCandidates)}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', margin: 'auto', color: 'var(--primary)' }}
                          >
                            {filteredCandidates.every(c => selectedIds.includes(c.studentId)) ? (
                              <CheckSquare size={18} />
                            ) : (
                              <Square size={18} />
                            )}
                          </button>
                        </th>
                        <th style={{ textAlign: 'left' }}>শিক্ষার্থী</th>
                        <th>ভর্তি নম্বর</th>
                        <th style={{ textAlign: 'center' }}>গড় নম্বর (%)</th>
                        <th>বর্তমান রোল</th>
                        {actionType === 'promote' ? (
                          <th style={{ width: '120px' }}>নতুন রোল</th>
                        ) : (
                          <th style={{ width: '130px', textAlign: 'center' }}>সমাপনী স্ট্যাটাস</th>
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCandidates.map((c) => {
                        const isSelected = selectedIds.includes(c.studentId);
                        
                        let performanceBadge = (
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', background: 'var(--border-color)', padding: '2px 8px', borderRadius: '4px' }}>
                            কোনো নম্বর নেই
                          </span>
                        );
                        if (c.avgPercentage !== null) {
                          const passed = c.avgPercentage >= 33;
                          performanceBadge = (
                            <span style={{ 
                              fontSize: '0.82rem', fontWeight: 700, 
                              color: passed ? 'var(--success)' : 'var(--danger)',
                              background: passed ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
                              padding: '3px 10px', borderRadius: '6px', display: 'inline-flex', alignItems: 'center', gap: '4px'
                            }}>
                              {passed ? <Star size={12} fill="currentColor" /> : <ShieldAlert size={12} />}
                              {c.avgPercentage}% {passed ? 'উত্তীর্ণ' : 'ফেইল'}
                            </span>
                          );
                        }

                        return (
                          <tr key={c.studentId} style={{ opacity: isSelected ? 1 : 0.6, background: isSelected ? 'transparent' : 'var(--border-color)10' }}>
                            <td style={{ textAlign: 'center' }}>
                              <input 
                                type="checkbox" 
                                checked={isSelected} 
                                onChange={() => handleToggleSelect(c.studentId)}
                                style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                              />
                            </td>
                            <td>
                              <div className="font-semibold">{c.name}</div>
                              <div className="text-xs text-muted" style={{ display: 'flex', gap: '6px', alignItems: 'center', marginTop: '2px' }}>
                                {c.department && <span className="badge badge-info" style={{ fontSize: '0.68rem', padding: '1px 6px' }}>{c.department}</span>}
                                <span style={{ fontSize: '0.72rem', color: c.residentialStatus === 'residential' ? 'var(--primary)' : 'var(--text-muted)' }}>
                                  {c.residentialStatus === 'residential' ? 'আবাসিক' : 'অনাবাসিক'}
                                </span>
                              </div>
                            </td>
                            <td>
                              <span style={{ fontFamily: 'Inter', fontWeight: 500 }}>{c.admissionNumber}</span>
                            </td>
                            <td style={{ textAlign: 'center' }}>
                              {performanceBadge}
                            </td>
                            <td>
                              <span style={{ fontFamily: 'Inter' }}>{c.rollNumber}</span>
                            </td>
                            {actionType === 'promote' ? (
                              <td>
                                <input 
                                  type="text" 
                                  className="form-input form-input-sm" 
                                  value={customRolls[c.studentId] || ''} 
                                  disabled={!isSelected} 
                                  onChange={(e) => setCustomRolls({ ...customRolls, [c.studentId]: e.target.value })} 
                                  style={{ height: '32px', fontSize: '0.85rem', width: '80px', fontFamily: 'Inter', textAlign: 'center' }} 
                                />
                              </td>
                            ) : (
                              <td style={{ textAlign: 'center' }}>
                                <span className="badge badge-info" style={{ fontSize: '0.78rem', background: 'rgba(16, 185, 129, 0.1)', color: '#059669', border: '1px solid #a7f3d0' }}>
                                  🎓 সমাপনী স্নাতক
                                </span>
                              </td>
                            )}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Final Promotion Action Banner */}
                <div style={{ padding: '24px', background: 'rgba(20,184,166,0.03)', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'flex-end', gap: '16px' }}>
                  <button className="btn btn-secondary" onClick={() => navigate('/students')}>
                    বাতিল করুন
                  </button>
                  <button 
                    className="btn" 
                    onClick={handlePromote} 
                    disabled={loading || selectedIds.length === 0}
                    style={{
                      background: actionType === 'graduate' ? '#10b981' : 'var(--primary)',
                      color: '#fff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontWeight: 600,
                      padding: '10px 20px'
                    }}
                  >
                    {loading ? (
                      <RefreshCw className="animate-spin" size={16} />
                    ) : actionType === 'graduate' ? (
                      `🎓 ${selectedIds.length} জন শিক্ষার্থীকে সমাপনী স্নাতক করুন (Confirm Batch Graduate)`
                    ) : (
                      'শ্রেণি উত্তীর্ণ করুন (Confirm Promote)'
                    )}
                  </button>
                </div>
              </>
            )}

          </div>
        </div>

      </div>

      <style>{`
        @keyframes slideDown {
          from { transform: translateY(-20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
