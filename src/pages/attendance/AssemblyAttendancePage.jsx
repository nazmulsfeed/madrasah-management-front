import { useState, useEffect, useMemo, Fragment } from 'react';
import {
  Users, CheckCircle2, XCircle, Clock, Save, RefreshCw,
  Search, Printer, AlertCircle, Check, Sparkles, Filter,
  Calendar, ChevronDown, CheckCheck, UserX, FileText, User,
  RotateCcw, Sliders, X, ArrowUpDown, Maximize2
} from 'lucide-react';
import api from '../../api/axios';
import useAuthStore from '../../store/authStore';
import { getMadrasahInfo } from '../../utils/helpers';
import {
  SECTION_OPTIONS,
  MAKTAB_SUB_BRANCHES,
  HIFZ_DEPARTMENTS,
  KITAB_JAMATS,
  isMaktabName
} from '../../utils/constants';
import { getMadrasahPrintStyles, getMadrasahHeaderHtml, getMadrasahFooterSignaturesHtml } from '../../utils/madrasahPrintUtils';
import PrintSignatureRoleSelector from '../../components/common/PrintSignatureRoleSelector';

// Helper: Convert English/Bengali numerals to standard number for accurate sorting
const parseBnEnNumber = (val) => {
  if (val === null || val === undefined) return null;
  const str = String(val).trim();
  if (!str) return null;
  const bnToEn = { '০':'0', '১':'1', '২':'2', '৩':'3', '৪':'4', '৫':'5', '৬':'6', '৭':'7', '৮':'8', '৯':'9' };
  const normalized = str.replace(/[০-৯]/g, d => bnToEn[d]);
  const num = parseFloat(normalized.replace(/[^0-9.-]/g, ''));
  return isNaN(num) ? null : num;
};

// Helper: Extract numeric suffix from student IDs like ANG2001, ANB2023005, etc.
function parseCustomId(idStr) {
  if (!idStr) return 999999;
  const bnToEn = { '০':'0', '১':'1', '২':'2', '৩':'3', '৪':'4', '৫':'5', '৬':'6', '৭':'7', '৮':'8', '৯':'9' };
  const s = String(idStr).trim().toUpperCase().replace(/[০-৯]/g, d => bnToEn[d]);
  // Strip ANG20, ANB20, or other known prefix
  const stripped = s.replace(/^(?:ANG20|ANB20|ANG|ANB)/i, '');
  const match = stripped.match(/(\d+)/);
  if (match) {
    return parseInt(match[1], 10);
  }
  const digits = s.replace(/\D/g, '');
  return digits ? parseInt(digits, 10) : 999999;
}

// Universal Class & Department Hierarchy Order for Consistent Sequencing
const getClassHierarchyOrder = (name) => {
  if (!name) return 99;
  const s = String(name).trim();
  const HIERARCHY_MAP = {
    'প্লে': 1,
    'Play': 1,
    'নার্সারী': 2,
    'Nursery': 2,
    'প্রথম': 3,
    '১ম': 3,
    'Class 1': 3,
    'দ্বিতীয়': 4,
    '২য়': 4,
    'Class 2': 4,
    'তৃতীয়': 5,
    '৩য়': 5,
    'Class 3': 5,
    'চতুর্থ': 6,
    '৪র্থ': 6,
    'Class 4': 6,
    'পঞ্চম': 7,
    '৫ম': 7,
    'Class 5': 7,
    'ষষ্ঠ': 8,
    '৬ষ্ঠ': 8,
    'Class 6': 8,
    'সপ্তম': 9,
    '৭ম': 9,
    'Class 7': 9,
    'অষ্টম': 10,
    '৮ম': 10,
    'Class 8': 10,
    'নবম': 11,
    '৯ম': 11,
    'Class 9': 11,
    'দশম': 12,
    '১০ম': 12,
    'নুরানী বিভাগ': 13,
    'মক্তব বিভাগ': 14,
    'নাজেরা বিভাগ': 15,
    'হিফজ বিভাগ': 16,
    'উর্দু জামাত': 17,
    'খুসুসি জামাত': 18,
    'তাইসীর জামাত': 19,
    'মিযান মুনশায়িব জামাত': 20,
    'নাহবেমীর জামাত': 21,
    'হেদায়াতুন্নাহু জামাত': 22,
    'কাফিয়া জামাত': 23,
    'শরহে জামি জামাত': 24,
    'শরহে বেকায়া জামাত': 25,
    'জালালাইন জামাত': 26,
    'মিশকাত জামাত': 27,
    'দাওরায়ে হাদিস জামাত (তাকমিল)': 28,
    'ইফতা জামাত': 29,
  };
  return HIERARCHY_MAP[s] ?? 99;
};

// All available columns for assembly report print sheet in default sequence
const ALL_PRINT_COLUMNS = [
  { key: 'serial', label: 'ক্রমিক নং (#)' },
  { key: 'roll', label: 'রোল নম্বর' },
  { key: 'id', label: 'স্টুডেন্ট আইডি' },
  { key: 'photo', label: 'প্রোফাইল ছবি' },
  { key: 'name', label: 'শিক্ষার্থীর নাম' },
  { key: 'fatherName', label: 'পিতার নাম' },
  { key: 'phone', label: 'অভিভাবকের মোবাইল' },
  { key: 'classSection', label: 'শ্রেণি ও সেকশন' },
  { key: 'department', label: 'বিভাগ' },
  { key: 'status', label: 'সমাবেশ স্ট্যাটাস' },
  { key: 'signBox', label: 'স্বাক্ষর বক্স (Sign)' },
  { key: 'remarks', label: 'মন্তব্য' },
];

const DEFAULT_PRINT_COLUMN_KEYS = [
  'serial',
  'roll',
  'id',
  'photo',
  'name',
  'fatherName',
  'phone',
  'classSection',
  'status',
  'signBox',
  'remarks',
];

const DEPARTMENT_OPTIONS = [
  { value: 'all', label: 'সকল বিভাগ' },
  { value: 'নুরানী বিভাগ', label: 'নুরানী বিভাগ' },
  ...HIFZ_DEPARTMENTS.map(d => ({ value: d, label: d })),
  ...KITAB_JAMATS.map(j => ({ value: j, label: j })),
];

export default function AssemblyAttendancePage() {
  const { user } = useAuthStore();
  const { madrasahName, branchName } = getMadrasahInfo(user);

  // Helper: Today in BD Timezone
  const getBDTodayStr = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' });

  // Filters & State
  const [date, setDate] = useState(getBDTodayStr());
  const [classes, setClasses] = useState([]);
  const [dbSections, setDbSections] = useState([]);
  const [branches, setBranches] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState('all');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedClass, setSelectedClass] = useState('all');
  const [selectedSection, setSelectedSection] = useState('all');
  const [selectedMaktabSubBranch, setSelectedMaktabSubBranch] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('roll');
  const [sortOrder, setSortOrder] = useState('asc');

  // Academic Classes (Excluding Special Department Names to avoid redundancy)
  const academicClasses = useMemo(() => {
    const specialDeptNames = [
      ...HIFZ_DEPARTMENTS,
      ...KITAB_JAMATS
    ];
    return classes.filter(c => !specialDeptNames.includes(c.name?.trim()));
  }, [classes]);

  // Clean Branches List (Excluding redundant dept branches like 'হিফজ শাখা')
  const availableBranches = useMemo(() => {
    return branches.filter(b => b.name?.trim() !== 'হিফজ শাখা');
  }, [branches]);

  // Sorting Handler & Header Icon (like StudentListPage)
  const handleSort = (col) => {
    if (sortBy === col) {
      setSortOrder(o => o === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(col);
      setSortOrder('asc');
    }
  };

  const SortIcon = ({ col }) => {
    if (sortBy !== col) return <span style={{ opacity: 0.35, fontSize: '0.7rem', marginLeft: '4px' }}>⇅</span>;
    return <span style={{ fontSize: '0.75rem', marginLeft: '4px', color: 'var(--primary)', fontWeight: 800 }}>{sortOrder === 'asc' ? '▲' : '▼'}</span>;
  };

  // Attendance Data
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  // Print Preview & Customization Modal State
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [printOrientation, setPrintOrientation] = useState('landscape'); // 'landscape' | 'portrait'
  const [printSortBy, setPrintSortBy] = useState('id_custom'); // 'roll' | 'id_custom' | 'name'
  const [activePrintColumns, setActivePrintColumns] = useState(DEFAULT_PRINT_COLUMN_KEYS);

  const MAX_SIGNATURE_ROLES = 5;
  const DEFAULT_SIGNATURE_ROLES = [
    'শ্রেণি শিক্ষকের স্বাক্ষর',
    'প্রধান শিক্ষক, বালক শাখা',
    'প্রতিষ্ঠান প্রধান'
  ];
  const PRESET_SIGNATURE_ROLES = [
    'পরিচালক',
    'প্রতিষ্ঠান প্রধান',
    'প্রধান শিক্ষক, নূরানী বিভাগ',
    'প্রধান শিক্ষক, বালক শাখা',
    'প্রধান শিক্ষিকা, বালিকা শাখা',
    'শ্রেণি শিক্ষকের স্বাক্ষর'
  ];

  const [selectedSignatureRoles, setSelectedSignatureRoles] = useState(() => {
    try {
      const saved = localStorage.getItem('annur_footer_roles__assembly_attendance');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
      return DEFAULT_SIGNATURE_ROLES;
    } catch {
      return DEFAULT_SIGNATURE_ROLES;
    }
  });

  const [customRolesList, setCustomRolesList] = useState(() => {
    try {
      const saved = localStorage.getItem('annur_footer_custom_roles');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [newCustomRole, setNewCustomRole] = useState('');

  const handleToggleSignatureRole = (role) => {
    let next;
    if (selectedSignatureRoles.includes(role)) {
      if (selectedSignatureRoles.length <= 1) {
        showToast('কমপক্ষে ১টি স্বাক্ষর রোল নির্বাচন থাকতে হবে', 'error');
        return;
      }
      next = selectedSignatureRoles.filter(r => r !== role);
    } else {
      if (selectedSignatureRoles.length >= MAX_SIGNATURE_ROLES) {
        showToast(`সর্বোচ্চ ${MAX_SIGNATURE_ROLES}টি স্বাক্ষর রোল নির্বাচন করা যাবে`, 'error');
        return;
      }
      next = [...selectedSignatureRoles, role];
    }
    setSelectedSignatureRoles(next);
    try {
      localStorage.setItem('annur_footer_roles__assembly_attendance', JSON.stringify(next));
    } catch (_) {}
  };

  const handleAddCustomRole = (e) => {
    if (e) e.preventDefault();
    const trimmed = newCustomRole.trim();
    if (!trimmed) return;
    if (PRESET_SIGNATURE_ROLES.includes(trimmed) || customRolesList.includes(trimmed)) {
      showToast('এই পদবিটি তালিকায় আগেই আছে', 'error');
      return;
    }
    const nextCustom = [...customRolesList, trimmed];
    setCustomRolesList(nextCustom);
    try {
      localStorage.setItem('annur_footer_custom_roles', JSON.stringify(nextCustom));
    } catch (_) {}

    if (selectedSignatureRoles.length < MAX_SIGNATURE_ROLES) {
      const nextSelected = [...selectedSignatureRoles, trimmed];
      setSelectedSignatureRoles(nextSelected);
      try {
        localStorage.setItem('annur_footer_roles__assembly_attendance', JSON.stringify(nextSelected));
      } catch (_) {}
    }
    setNewCustomRole('');
  };

  const handleRemoveCustomRole = (role, e) => {
    if (e) e.stopPropagation();
    const nextCustom = customRolesList.filter(r => r !== role);
    setCustomRolesList(nextCustom);
    try {
      localStorage.setItem('annur_footer_custom_roles', JSON.stringify(nextCustom));
    } catch (_) {}
    if (selectedSignatureRoles.includes(role)) {
      const nextSelected = selectedSignatureRoles.filter(r => r !== role);
      setSelectedSignatureRoles(nextSelected.length > 0 ? nextSelected : DEFAULT_SIGNATURE_ROLES);
    }
  };

  const canManage = ['super_admin', 'co_super_admin', 'admin', 'principal', 'vice_principal', 'teacher', 'hifz_teacher'].includes(user?.userType) ||
    ['co_super_admin', 'admin'].includes(user?.adminRole);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // 1. Load Classes, Sections & Branches directly with Axios
  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const [cRes, sRes, bRes] = await Promise.all([
          api.get('/students/classes'),
          api.get('/students/sections'),
          api.get('/students/branches'),
        ]);
        if (cRes.data?.success !== false) setClasses(cRes.data?.data?.classes || []);
        if (sRes.data?.success !== false) setDbSections(sRes.data?.data?.sections || []);
        if (bRes.data?.success !== false) setBranches(bRes.data?.data?.branches || []);
      } catch (err) {
        console.error('Failed to fetch assembly metadata:', err);
      }
    };
    fetchMetadata();
  }, []);

  const isMaktabSelected = useMemo(() => {
    const clsObj = classes.find(c => String(c._id) === String(selectedClass));
    return isMaktabName(selectedDepartment) || isMaktabName(clsObj?.name);
  }, [selectedDepartment, selectedClass, classes]);

  // Combine standard SECTION_OPTIONS with database sections (without MAKTAB_SUB_BRANCHES)
  const availableSectionOptions = useMemo(() => {
    const options = [{ value: 'all', label: 'সকল সেকশন' }];
    SECTION_OPTIONS.forEach(sec => {
      options.push({ value: sec, label: `শাখা/সেকশন ${sec}` });
    });
    dbSections.forEach(s => {
      const sName = (s.name || '').trim();
      if (sName && !MAKTAB_SUB_BRANCHES.includes(sName) && !options.some(o => o.value === s._id || o.value === sName)) {
        options.push({ value: s._id, label: sName });
      }
    });
    return options;
  }, [dbSections]);

  // 2. Fetch Assembly Attendance Records
  const fetchAttendance = async () => {
    try {
      setLoading(true);
      const params = { date };
      if (selectedBranch !== 'all') params.branch = selectedBranch;
      if (selectedDepartment !== 'all') params.department = selectedDepartment;
      if (isMaktabSelected && selectedMaktabSubBranch !== 'all') params.maktabSubBranch = selectedMaktabSubBranch;
      if (selectedClass !== 'all') params.classLevel = selectedClass;
      if (selectedSection !== 'all') params.section = selectedSection;

      const res = await api.get('/attendance/assembly', { params });
      if (res.data?.success) {
        setRecords(res.data.data.records || []);
      }
    } catch (err) {
      showToast(err.response?.data?.message || 'সমাবেশ উপস্থিতি লোড করতে সমস্যা হয়েছে', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, [date, selectedBranch, selectedDepartment, selectedMaktabSubBranch, selectedClass, selectedSection]);

  // Recalculate stats: Present, Absent, Reset/Unmarked
  const currentStats = useMemo(() => {
    const total = records.length;
    let present = 0;
    let absent = 0;
    let resetCount = 0;
    records.forEach(r => {
      if (r.status === 'present') present++;
      else if (r.status === 'absent') absent++;
      else resetCount++;
    });
    const presentRate = total > 0 ? Math.round((present / total) * 100) : 0;
    return { total, present, absent, resetCount, presentRate };
  }, [records]);

  // Filtered Records for Display with Sorting
  const filteredRecords = useMemo(() => {
    let list = [...records];
    if (statusFilter !== 'all') {
      if (statusFilter === 'reset') {
        list = list.filter(r => !r.status || r.status === 'reset');
      } else {
        list = list.filter(r => r.status === statusFilter);
      }
    }
    const cleanSearch = searchQuery.trim();
    const cleanNum = parseBnEnNumber(cleanSearch);
    const isPureNumeric = cleanNum !== null && /^[0-9০-৯\s]+$/.test(cleanSearch);

    if (cleanSearch) {
      const raw = cleanSearch.toLowerCase();
      const bnToEn = { '০':'0', '১':'1', '২':'2', '৩':'3', '৪':'4', '৫':'5', '৬':'6', '৭':'7', '৮':'8', '৯':'9' };
      const enToBn = { '0':'০', '1':'১', '2':'২', '3':'৩', '4':'৪', '5':'৫', '6':'৬', '7':'৭', '8':'৮', '9':'৯' };
      const enQ = raw.replace(/[০-৯]/g, d => bnToEn[d]);
      const bnQ = raw.replace(/[0-9]/g, d => enToBn[d]);
      const variants = [...new Set([raw, enQ, bnQ])];

      list = list.filter(r => {
        const rollStr = String(r.rollNumber || '').trim();
        const rollNum = parseBnEnNumber(r.rollNumber);
        const codeSuffix = parseCustomId(r.studentCode);
        const codeStr = (r.studentCode || '').toLowerCase();

        if (isPureNumeric) {
          // 1. Exact roll number match
          if (rollNum !== null && rollNum === cleanNum) return true;
          // 2. Exact student ID numeric suffix match (e.g. ANG2034 -> 34)
          if (codeSuffix !== null && codeSuffix === cleanNum) return true;
          // 3. Roll starts with the searched digits (e.g. searching 3 matches 3, 30, 31)
          if (rollStr.startsWith(enQ) || rollStr.startsWith(bnQ)) return true;
          // 4. Exact full ID match
          if (codeStr === enQ || codeStr === bnQ || codeStr === raw) return true;
          return false;
        }

        const name = (r.studentName || '').toLowerCase();
        const fName = (r.fatherName || '').toLowerCase();
        const rollEn = rollStr.replace(/[০-৯]/g, d => bnToEn[d]);
        const rollBn = rollStr.replace(/[0-9]/g, d => enToBn[d]);
        const codeEn = codeStr.replace(/[০-৯]/g, d => bnToEn[d]);
        const codeBn = codeStr.replace(/[0-9]/g, d => enToBn[d]);

        return variants.some(v =>
          name.includes(v) ||
          fName.includes(v) ||
          rollStr.includes(v) ||
          rollEn.includes(v) ||
          rollBn.includes(v) ||
          codeStr.includes(v) ||
          codeEn.includes(v) ||
          codeBn.includes(v)
        );
      });
    }

    if (sortBy || cleanSearch) {
      list.sort((a, b) => {
        // Priority 1: If searching a number (e.g. 34, 29), exact roll match ALWAYS comes FIRST!
        if (cleanSearch && isPureNumeric) {
          const rNumA = parseBnEnNumber(a.rollNumber);
          const rNumB = parseBnEnNumber(b.rollNumber);
          const idSuffA = parseCustomId(a.studentCode);
          const idSuffB = parseCustomId(b.studentCode);

          let rankA = 99;
          let rankB = 99;

          if (rNumA === cleanNum) rankA = 0; // Exact roll match -> #1
          else if (idSuffA === cleanNum) rankA = 1; // Exact student ID suffix match -> #2
          else rankA = 2; // Other (e.g. prefix)

          if (rNumB === cleanNum) rankB = 0;
          else if (idSuffB === cleanNum) rankB = 1;
          else rankB = 2;

          if (rankA !== rankB) return rankA - rankB;
        }

        let cmp = 0;
        if (sortBy === 'roll') {
          const rA = parseBnEnNumber(a.rollNumber);
          const rB = parseBnEnNumber(b.rollNumber);
          if (rA !== null && rB !== null) cmp = rA - rB;
          else if (rA !== null) cmp = -1;
          else if (rB !== null) cmp = 1;
          else cmp = String(a.rollNumber || '').localeCompare(String(b.rollNumber || ''), 'bn');
        } else if (sortBy === 'studentId') {
          const numA = parseCustomId(a.studentCode);
          const numB = parseCustomId(b.studentCode);
          if (numA !== numB) cmp = numA - numB;
          else cmp = String(a.studentCode || '').localeCompare(String(b.studentCode || ''));
        } else if (sortBy === 'name') {
          cmp = (a.studentName || '').localeCompare(b.studentName || '', 'bn', { sensitivity: 'base' });
        } else if (sortBy === 'fatherName') {
          cmp = (a.fatherName || '').localeCompare(b.fatherName || '', 'bn', { sensitivity: 'base' });
        } else if (sortBy === 'department') {
          cmp = (a.department || '').localeCompare(b.department || '', 'bn', { sensitivity: 'base' });
        } else if (sortBy === 'status') {
          const priority = { present: 1, absent: 2, reset: 3, '': 3 };
          const pA = priority[a.status] || 3;
          const pB = priority[b.status] || 3;
          cmp = pA - pB;
        }
        return sortOrder === 'asc' ? cmp : -cmp;
      });
    }

    return list;
  }, [records, statusFilter, searchQuery, sortBy, sortOrder]);

  // Group records by Class for clear overview when "All Classes" is selected
  const groupedRecords = useMemo(() => {
    if (selectedClass !== 'all') {
      const targetObj = classes.find(c => String(c._id) === String(selectedClass));
      const label = targetObj?.name || 'নির্বাচিত শ্রেণি';
      return [{ className: label, classOrder: 0, records: filteredRecords }];
    }
    const map = new Map();
    filteredRecords.forEach(r => {
      const cName = (r.className || 'অন্যান্য').trim();
      if (!map.has(cName)) {
        map.set(cName, {
          className: cName,
          classOrder: getClassHierarchyOrder(cName),
          records: [],
        });
      }
      map.get(cName).records.push(r);
    });
    const groups = Array.from(map.values());
    groups.sort((a, b) => a.classOrder - b.classOrder || a.className.localeCompare(b.className, 'bn'));
    return groups;
  }, [selectedClass, classes, filteredRecords]);

  // Individual Status Change (Present, Absent, Reset)
  const handleStatusChange = (studentId, newStatus) => {
    setRecords(prev => prev.map(item => {
      if (item.studentId === studentId) {
        return { ...item, status: newStatus };
      }
      return item;
    }));
  };

  // Group Bulk Status Change
  const handleMarkGroup = (className, targetStatus) => {
    setRecords(prev => prev.map(item => {
      if ((item.className || 'অন্যান্য') === className) {
        return { ...item, status: targetStatus };
      }
      return item;
    }));
    const label = targetStatus === 'present' ? 'উপস্থিত' : targetStatus === 'absent' ? 'অনুপস্থিত' : 'রিসেট';
    showToast(`"${className}" এর সকল শিক্ষার্থীকে "${label}" করা হয়েছে`);
  };

  // Bulk Status Change
  const handleMarkAll = (targetStatus) => {
    setRecords(prev => prev.map(item => ({ ...item, status: targetStatus })));
    const label = targetStatus === 'present' ? 'উপস্থিত' : targetStatus === 'absent' ? 'অনুপস্থিত' : 'রিসেট';
    showToast(`সকল শিক্ষার্থীকে "${label}" করা হয়েছে`);
  };

  // Remarks / InTime Change
  const handleFieldChange = (studentId, field, value) => {
    setRecords(prev => prev.map(item => {
      if (item.studentId === studentId) {
        return { ...item, [field]: value };
      }
      return item;
    }));
  };

  // Save Assembly Attendance
  const handleSave = async () => {
    if (!canManage) return;
    try {
      setSaving(true);
      const payload = {
        date,
        classLevel: selectedClass !== 'all' ? selectedClass : '',
        section: selectedSection !== 'all' ? selectedSection : '',
        attendances: records.map(r => ({
          studentId: r.studentId,
          classLevelId: r.classLevelId,
          sectionId: r.sectionId,
          branch: r.branch,
          status: r.status,
          inTime: r.inTime,
          remarks: r.remarks,
        })),
      };

      const res = await api.post('/attendance/assembly', payload);
      if (res.data?.success) {
        showToast(res.data.message || 'সমাবেশ উপস্থিতি সফলভাবে সংরক্ষিত হয়েছে');
        fetchAttendance();
      }
    } catch (err) {
      showToast(err.response?.data?.message || 'সংরক্ষণ করতে সমস্যা হয়েছে', 'error');
    } finally {
      setSaving(false);
    }
  };

  // ────────────────────────────────────────────────────────────
  // প্রিন্ট ও PDF উইন্ডো তৈরি (With Custom Columns & Sorter)
  // ────────────────────────────────────────────────────────────
  const executePrint = () => {
    const printWin = window.open('', '_blank');
    if (!printWin) {
      alert('পপআপ উইন্ডো ব্লক করা রয়েছে! অনুগ্রহ করে ব্রাউজারে পপআপ অনুমোদন করুন।');
      return;
    }

    // Sort records based on user choice with strict Class Hierarchy when "All Classes" is selected
    let sortedList = [...records];
    if (selectedClass === 'all') {
      sortedList.sort((a, b) => {
        const orderA = getClassHierarchyOrder(a.className);
        const orderB = getClassHierarchyOrder(b.className);
        if (orderA !== orderB) return orderA - orderB;

        // Same class: sort by user's chosen printSortBy
        if (printSortBy === 'roll') {
          const rA = parseBnEnNumber(a.rollNumber);
          const rB = parseBnEnNumber(b.rollNumber);
          if (rA !== null && rB !== null) return rA - rB;
          if (rA !== null) return -1;
          if (rB !== null) return 1;
          return String(a.rollNumber || '').localeCompare(String(b.rollNumber || ''), 'bn');
        } else if (printSortBy === 'department') {
          const deptA = (a.department || '').trim();
          const deptB = (b.department || '').trim();
          if (deptA !== deptB) return deptA.localeCompare(deptB, 'bn');
          const rA = parseBnEnNumber(a.rollNumber);
          const rB = parseBnEnNumber(b.rollNumber);
          if (rA !== null && rB !== null) return rA - rB;
          return (a.studentName || '').localeCompare(b.studentName || '', 'bn');
        } else if (printSortBy === 'name') {
          return (a.studentName || '').localeCompare(b.studentName || '', 'bn');
        } else {
          // Default: custom ID order
          const numA = parseCustomId(a.studentCode);
          const numB = parseCustomId(b.studentCode);
          if (numA !== numB) return numA - numB;
          return (a.studentCode || '').localeCompare(b.studentCode || '');
        }
      });
    } else {
      if (printSortBy === 'id_custom') {
        sortedList.sort((a, b) => {
          const numA = parseCustomId(a.studentCode);
          const numB = parseCustomId(b.studentCode);
          if (numA !== numB) return numA - numB;
          return (a.studentCode || '').localeCompare(b.studentCode || '');
        });
      } else if (printSortBy === 'roll') {
        sortedList.sort((a, b) => {
          const rA = parseBnEnNumber(a.rollNumber);
          const rB = parseBnEnNumber(b.rollNumber);
          if (rA !== null && rB !== null) return rA - rB;
          if (rA !== null) return -1;
          if (rB !== null) return 1;
          return String(a.rollNumber || '').localeCompare(String(b.rollNumber || ''), 'bn');
        });
      } else if (printSortBy === 'department') {
        sortedList.sort((a, b) => {
          const deptA = (a.department || '').trim();
          const deptB = (b.department || '').trim();
          if (deptA !== deptB) return deptA.localeCompare(deptB, 'bn');
          const rA = parseBnEnNumber(a.rollNumber);
          const rB = parseBnEnNumber(b.rollNumber);
          if (rA !== null && rB !== null) return rA - rB;
          return (a.studentName || '').localeCompare(b.studentName || '', 'bn');
        });
      } else if (printSortBy === 'name') {
        sortedList.sort((a, b) => (a.studentName || '').localeCompare(b.studentName || '', 'bn'));
      }
    }

    const formattedDate = new Date(date).toLocaleDateString('bn-BD', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    });

    const selectedClassDoc = classes.find(c => c._id === selectedClass);
    const classNameStr = selectedClass === 'all' ? 'সকল শ্রেণি' : (selectedClassDoc?.name || selectedClass);

    // Build Table Headers dynamically based on user-chosen active columns and their selected sequence
    // All table headers are strictly center aligned as requested
    let thHtml = '';
    activePrintColumns.forEach(colKey => {
      switch (colKey) {
        case 'serial':
          thHtml += `<th style="width: 1%; white-space: nowrap; text-align: center; padding: 6px 8px; border: 1px solid #0d9488;">#</th>`;
          break;
        case 'roll':
          thHtml += `<th style="width: 1%; white-space: nowrap; text-align: center; padding: 6px 8px; border: 1px solid #0d9488;">রোল</th>`;
          break;
        case 'id':
          thHtml += `<th style="width: 1%; white-space: nowrap; text-align: center; padding: 6px 8px; border: 1px solid #0d9488;">আইডি</th>`;
          break;
        case 'photo':
          thHtml += `<th style="width: 32px; white-space: nowrap; text-align: center; padding: 6px 4px; border: 1px solid #0d9488;">ছবি</th>`;
          break;
        case 'name':
          thHtml += `<th style="width: 1%; white-space: nowrap; text-align: center; padding: 6px 12px; border: 1px solid #0d9488;">শিক্ষার্থীর নাম</th>`;
          break;
        case 'fatherName':
          thHtml += `<th style="width: 1%; white-space: nowrap; text-align: center; padding: 6px 12px; border: 1px solid #0d9488;">পিতার নাম</th>`;
          break;
        case 'phone':
          thHtml += `<th style="width: 1%; white-space: nowrap; text-align: center; padding: 6px 10px; border: 1px solid #0d9488;">মোবাইল নং</th>`;
          break;
        case 'classSection':
          thHtml += `<th style="width: 1%; white-space: nowrap; text-align: center; padding: 6px 8px; border: 1px solid #0d9488;">শ্রেণি ও সেকশন</th>`;
          break;
        case 'department':
          thHtml += `<th style="width: 1%; white-space: nowrap; text-align: center; padding: 6px 8px; border: 1px solid #0d9488;">বিভাগ</th>`;
          break;
        case 'status':
          thHtml += `<th style="width: 1%; white-space: nowrap; text-align: center; padding: 6px 8px; border: 1px solid #0d9488;">সমাবেশ স্ট্যাটাস</th>`;
          break;
        case 'signBox':
          thHtml += `<th style="width: 85px; white-space: nowrap; text-align: center; padding: 6px 8px; border: 1px solid #0d9488;">স্বাক্ষর বক্স</th>`;
          break;
        case 'remarks':
          thHtml += `<th style="text-align: center; padding: 6px 10px; border: 1px solid #0d9488;">মন্তব্য</th>`;
          break;
        default:
          break;
      }
    });

    // Build Table Rows dynamically based on user-chosen active columns and their selected sequence
    let rowsHtml = '';
    let lastPrintClassName = null;
    sortedList.forEach((r, idx) => {
      const currentClassName = (r.className || '').trim();
      if (selectedClass === 'all' && currentClassName && currentClassName !== lastPrintClassName) {
        lastPrintClassName = currentClassName;
        const groupCount = sortedList.filter(item => (item.className || '').trim() === lastPrintClassName).length;
        rowsHtml += `
          <tr style="background: #e0f2fe; height: 26px;">
            <td colspan="${activePrintColumns.length}" style="padding: 4px 10px; font-weight: bold; font-size: 11px; color: #0369a1; border: 1px solid #cbd5e1; text-align: left;">
              📂 শ্রেণি / বিভাগ: ${lastPrintClassName} (মোট ${groupCount} জন)
            </td>
          </tr>
        `;
      }

      const isPresent = r.status === 'present';
      const isAbsent = r.status === 'absent';
      const statusColor = isPresent ? '#15803d' : isAbsent ? '#b91c1c' : '#64748b';
      const statusBg = isPresent ? '#dcfce7' : isAbsent ? '#fee2e2' : '#f1f5f9';
      const statusText = isPresent ? 'উপস্থিত' : isAbsent ? 'অনুপস্থিত' : '—';

      rowsHtml += `<tr style="height: 33px;">`;
      activePrintColumns.forEach(colKey => {
        switch (colKey) {
          case 'serial':
            rowsHtml += `<td style="width: 1%; white-space: nowrap; text-align: center; font-family: monospace; font-size: 11px; padding: 4px 6px; border: 1px solid #cbd5e1;">${idx + 1}</td>`;
            break;
          case 'roll':
            rowsHtml += `<td style="width: 1%; white-space: nowrap; text-align: center; font-family: monospace; font-weight: bold; font-size: 11.5px; padding: 4px 6px; border: 1px solid #cbd5e1;">${r.rollNumber || '—'}</td>`;
            break;
          case 'id':
            rowsHtml += `<td style="width: 1%; white-space: nowrap; text-align: center; font-family: monospace; font-size: 11px; color: #334155; padding: 4px 6px; border: 1px solid #cbd5e1;">${r.studentCode || '—'}</td>`;
            break;
          case 'photo': {
            const photoUrl = (r.photo && String(r.photo).trim() !== '') ? String(r.photo).trim() : null;
            const blankAvatarSvg = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:block; margin:auto;"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`;

            if (photoUrl) {
              rowsHtml += `
                <td style="width: 32px; height: 33px; text-align: center; vertical-align: middle; padding: 2px 4px; border: 1px solid #cbd5e1;">
                  <div style="width: 24px; height: 26px; margin: 0 auto; display: flex; align-items: center; justify-content: center; overflow: hidden; border-radius: 2px; border: 1px solid #cbd5e1; background: #f8fafc; position: relative;">
                    <img src="${photoUrl}" alt="" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';" />
                    <div style="display: none; width: 100%; height: 100%; align-items: center; justify-content: center;">
                      ${blankAvatarSvg}
                    </div>
                  </div>
                </td>
              `;
            } else {
              rowsHtml += `
                <td style="width: 32px; height: 33px; text-align: center; vertical-align: middle; padding: 2px 4px; border: 1px solid #cbd5e1;">
                  <div style="width: 24px; height: 26px; margin: 0 auto; display: flex; align-items: center; justify-content: center; overflow: hidden; border-radius: 2px; border: 1px solid #cbd5e1; background: #f8fafc;">
                    ${blankAvatarSvg}
                  </div>
                </td>
              `;
            }
            break;
          }
          case 'name':
            rowsHtml += `<td style="width: 1%; white-space: nowrap; font-weight: 700; font-size: 11.5px; color: #0f172a; padding: 4px 10px; border: 1px solid #cbd5e1;">${r.studentName}</td>`;
            break;
          case 'fatherName':
            rowsHtml += `<td style="width: 1%; white-space: nowrap; font-size: 11px; color: #334155; font-weight: 500; padding: 4px 10px; border: 1px solid #cbd5e1;">${r.fatherName || '—'}</td>`;
            break;
          case 'phone':
            rowsHtml += `<td style="width: 1%; white-space: nowrap; text-align: center; font-family: monospace; font-size: 11px; color: #1e293b; padding: 4px 8px; border: 1px solid #cbd5e1;">${r.guardianPhone || r.phone || '—'}</td>`;
            break;
          case 'classSection':
            rowsHtml += `<td style="width: 1%; white-space: nowrap; text-align: center; font-size: 11px; padding: 4px 6px; border: 1px solid #cbd5e1;">${r.className || '—'}${r.sectionName && r.sectionName !== '—' ? ` (${r.sectionName})` : ''}</td>`;
            break;
          case 'department':
            rowsHtml += `<td style="width: 1%; white-space: nowrap; text-align: center; font-size: 11px; padding: 4px 6px; border: 1px solid #cbd5e1;">${r.department || '—'}</td>`;
            break;
          case 'status':
            rowsHtml += `
              <td style="width: 1%; white-space: nowrap; text-align: center; padding: 4px 6px; border: 1px solid #cbd5e1;">
                <span style="display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 10px; font-weight: bold; color: ${statusColor}; background: ${statusBg}; border: 1px solid ${statusColor};">
                  ${statusText}
                </span>
              </td>
            `;
            break;
          case 'signBox':
            rowsHtml += `
              <td style="width: 85px; height: 33px; border: 1px dashed #94a3b8; background: #fafafa; text-align: center; vertical-align: middle; padding: 2px 4px;">
                <div style="color: #cbd5e1; font-size: 9px;">স্বাক্ষর</div>
              </td>
            `;
            break;
          case 'remarks':
            rowsHtml += `<td style="font-size: 11px; color: #1e293b; padding: 4px 8px; border: 1px solid #cbd5e1; vertical-align: middle;">${r.remarks || ''}</td>`;
            break;
          default:
            break;
        }
      });
      rowsHtml += `</tr>`;
    });

    const html = `<!DOCTYPE html>
    <html lang="bn">
    <head>
      <meta charset="UTF-8">
      <title>সমাবেশ উপস্থিতি বিবরণী রিপোর্ট - ${madrasahName}</title>
      ${getMadrasahPrintStyles(printOrientation)}
      <style id="dynamic-page-orientation">
        @page {
          size: A4 ${printOrientation};
          margin: ${printOrientation === 'landscape' ? '6mm 8mm' : '8mm 10mm'} !important;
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
          width: ${printOrientation === 'landscape' ? '281mm' : '194mm'};
        }
        .print-page {
          position: relative;
          width: 100%;
          height: calc(${printOrientation === 'landscape' ? '210mm' : '297mm'} - ${printOrientation === 'landscape' ? '12mm' : '16mm'});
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
          width: ${printOrientation === 'landscape' ? '360px' : '420px'};
          height: ${printOrientation === 'landscape' ? '360px' : '420px'};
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
          <button id="btn-land" onclick="setOrientation('landscape')" style="padding: 5px 12px; border-radius: 6px; border: none; background: ${printOrientation === 'landscape' ? '#0f766e' : '#334155'}; color: #fff; cursor: pointer; font-weight: 700; font-size: 11.5px;">📑 ল্যান্ডস্কেপ</button>
          <button id="btn-port" onclick="setOrientation('portrait')" style="padding: 5px 12px; border-radius: 6px; border: none; background: ${printOrientation === 'portrait' ? '#0f766e' : '#334155'}; color: #fff; cursor: pointer; font-weight: 700; font-size: 11.5px;">📄 পোর্ট্রেট</button>
          <button onclick="window.print()" style="padding: 5px 16px; border-radius: 6px; border: none; background: #10b981; color: #fff; cursor: pointer; font-weight: 700; font-size: 12px;">🖨️ প্রিন্ট / PDF ডাউনলোড</button>
          <button onclick="window.close()" style="padding: 5px 12px; border-radius: 6px; border: none; background: #64748b; color: #fff; cursor: pointer; font-size: 11.5px;">✕ বন্ধ</button>
        </div>
      </div>

      <!-- Container where partitioned pages will be placed -->
      <div id="pages-container"></div>

      <!-- Hidden source content used for accurate DOM measurement -->
      <div id="raw-content">
        <div class="header-wrap">
          ${getMadrasahHeaderHtml({ orientation: printOrientation, showWatermark: false })}

          <!-- Single aligned line: Left: তারিখ, Center: দৈনিক সমাবেশ..., Right: শ্রেণি -->
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 2px 6px; border-bottom: 2px solid #0f172a; margin-top: 2px; margin-bottom: 6px;">
            <div style="font-size: 11.5px; font-weight: 700; color: #1e293b; min-width: 160px; text-align: left;">
              <strong>তারিখ:</strong> ${formattedDate}
            </div>
            <div style="text-align: center; flex: 1;">
              <span style="display: inline-block; font-size: 12.5px; font-weight: 800; color: #0f172a; padding: 3px 14px; background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 6px;">
                📋 দৈনিক সমাবেশ ও শৃঙ্খলা উপস্থিতি বিবরণী
              </span>
            </div>
            <div style="font-size: 11.5px; font-weight: 700; color: #1e293b; min-width: 160px; text-align: right;">
              <strong>শ্রেণি:</strong> ${classNameStr}
            </div>
          </div>
        </div>

        <table>
          <thead>
            <tr style="background: #0f766e; color: #fff;">
              ${thHtml}
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>

        <!-- Footer Signatures (Guaranteed distinct, centered signature lines docked to bottom of last page) -->
        <div class="footer-wrap" style="width: 100%; padding-top: 16px; page-break-inside: avoid; break-inside: avoid;">
          <div style="display: flex; justify-content: ${selectedSignatureRoles.length === 1 ? 'flex-end' : 'space-between'}; align-items: flex-end; gap: 16px; width: 100%;">
            ${selectedSignatureRoles.map(role => `
              <div style="${selectedSignatureRoles.length === 1 ? 'flex: 0 0 calc((100% - 32px) / 3);' : 'flex: 1;'} text-align: center; min-width: 0; padding: 0 10px;">
                <div style="border-top: 1.5px solid #0f172a; width: 175px; max-width: 90%; margin: 0 auto; padding-top: 5px; font-weight: 700; font-size: 11.5px; color: #0f172a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                  ${role}
                </div>
                <div style="font-size: 11px; color: #64748b; font-weight: 500; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                  ${madrasahName}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <script>
        let currentOrientation = '${printOrientation}';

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
      </script>
    </body>
    </html>`;

    printWin.document.open();
    printWin.document.write(html);
    printWin.document.close();
    setIsPrintModalOpen(false);
  };

  return (
    <div className="page-container animate-fade-in">
      {/* Toast Notification */}
      {toast && (
        <div style={{
          position: 'fixed', bottom: '24px', right: '24px', zIndex: 99999,
          background: toast.type === 'error' ? 'var(--danger)' : 'var(--success)',
          color: '#fff', padding: '12px 20px', borderRadius: '10px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.18)', fontSize: '0.9rem',
          display: 'flex', alignItems: 'center', gap: '8px', animation: 'fadeIn 0.3s ease',
          maxWidth: '380px',
        }}>
          {toast.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
          {toast.message}
        </div>
      )}

      {/* Header */}
      <div className="page-header assembly-page-header">
        <div>
          <h1 className="page-title flex-center gap-8">
            <Users className="text-primary" size={26} />
            সমাবেশ উপস্থিতি (Assembly Attendance)
          </h1>
          <p className="page-subtitle">শাখা: {branchName} · সকালের অ্যাসেম্বলি/সমাবেশ উপস্থিতি গ্রহণ ও রিপোর্ট</p>
        </div>
        <div className="assembly-header-actions" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button className="btn btn-outline btn-sm flex-center gap-6 btn-refresh" onClick={fetchAttendance} title="রিফ্রেশ">
            <RefreshCw size={15} />
          </button>
          <button
            className="btn btn-secondary btn-sm flex-center gap-6 btn-print"
            onClick={() => setIsPrintModalOpen(true)}
            disabled={records.length === 0}
            title="সমাবেশ রিপোর্ট PDF"
            style={{ background: '#f8fafc', borderColor: 'var(--border-color)', color: '#0f766e', fontWeight: 600 }}
          >
            <Printer size={16} /> <span>সমাবেশ রিপোর্ট PDF</span>
          </button>
          {canManage && (
            <button
              className="btn btn-primary btn-sm flex-center gap-6 btn-save"
              onClick={handleSave}
              disabled={saving || records.length === 0}
            >
              {saving ? <RefreshCw size={15} className="spin" /> : <Save size={15} />}
              <span>হাজিরা সংরক্ষণ করুন</span>
            </button>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="assembly-stats-grid">
        {[
          { label: 'মোট শিক্ষার্থী', value: currentStats.total, unit: 'জন', color: 'var(--primary)', bg: 'rgba(99,102,241,0.1)', Icon: Users },
          { label: 'সমাবেশে উপস্থিত', value: currentStats.present, unit: 'জন', color: 'var(--success)', bg: 'rgba(16,185,129,0.1)', Icon: CheckCircle2 },
          { label: 'অনুপস্থিত', value: currentStats.absent, unit: 'জন', color: 'var(--danger)', bg: 'rgba(239,68,68,0.1)', Icon: XCircle },
          { label: 'উপস্থিতির হার', value: `${currentStats.presentRate}%`, color: '#0284c7', bg: 'rgba(2,132,199,0.1)', Icon: Sparkles },
        ].map(({ label, value, unit, color, bg, Icon }) => (
          <div key={label} className="card assembly-stat-card">
            <div className="assembly-stat-content">
              <div>
                <div className="assembly-stat-label">{label}</div>
                <div className="assembly-stat-value" style={{ color }}>
                  {value}{unit && <span style={{ fontSize: '0.82rem', marginLeft: '2px' }}>{unit}</span>}
                </div>
              </div>
              <div className="assembly-stat-icon-wrap" style={{ background: bg }}>
                <Icon size={18} color={color} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Filter & Action Toolbar (Single Compact Row) ── */}
      <div className="card assembly-filter-card" style={{ padding: '8px 12px', marginBottom: '14px', overflowX: 'auto', background: 'var(--bg-secondary, #f8fafc)', border: '1px solid var(--border-color, #e2e8f0)', borderRadius: '8px' }}>
        <div className="assembly-filter-container" style={{ display: 'flex', alignItems: 'center', flexWrap: 'nowrap', gap: '8px', minWidth: 'max-content' }}>
          {/* 1. Date Picker */}
          <div style={{ flexShrink: 0, width: '135px' }} title="হাজিরার তারিখ">
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="form-input"
              style={{ height: '34px', fontSize: '0.82rem', padding: '0 8px', marginBottom: 0 }}
            />
          </div>

          {/* 2. Branch Filter (শাখা) */}
          <div style={{ flexShrink: 0, width: '125px' }} title="শাখা ফিল্টার">
            <select
              value={selectedBranch}
              onChange={e => setSelectedBranch(e.target.value)}
              className="form-input"
              style={{ height: '34px', fontSize: '0.82rem', padding: '0 8px', marginBottom: 0, fontWeight: 500 }}
            >
              <option value="all">সকল শাখা</option>
              {availableBranches.map(b => (
                <option key={b._id} value={b._id}>{b.name}</option>
              ))}
            </select>
          </div>

          {/* 3. Department Filter (বিভাগ) */}
          <div style={{ flexShrink: 0, width: '130px' }} title="বিভাগ ফিল্টার">
            <select
              value={selectedDepartment}
              onChange={e => {
                const nextDept = e.target.value;
                const clsObj = classes.find(c => String(c._id) === String(selectedClass));
                const nextIsMaktab = isMaktabName(nextDept) || isMaktabName(clsObj?.name);
                setSelectedDepartment(nextDept);
                if (!nextIsMaktab) setSelectedMaktabSubBranch('all');
              }}
              className="form-input"
              style={{ height: '34px', fontSize: '0.82rem', padding: '0 8px', marginBottom: 0, fontWeight: 500 }}
            >
              {DEPARTMENT_OPTIONS.map(d => (
                <option key={d.value} value={d.value}>{d.label}</option>
              ))}
            </select>
          </div>

          {/* 3b. Maktab Sub-Branch (শুধু মক্তব হলে বিভাগের ঠিক পাশে) */}
          {isMaktabSelected && (
            <div style={{ flexShrink: 0, width: '125px' }} title="মক্তব উপ-শাখা (আমপারা / কায়দা)">
              <select
                value={selectedMaktabSubBranch}
                onChange={e => setSelectedMaktabSubBranch(e.target.value)}
                className="form-input"
                style={{ height: '34px', fontSize: '0.82rem', padding: '0 8px', marginBottom: 0, fontWeight: 600, borderColor: '#10b981' }}
              >
                <option value="all">সকল উপ-শাখা</option>
                {MAKTAB_SUB_BRANCHES.map(sub => (
                  <option key={sub} value={sub}>{sub}</option>
                ))}
              </select>
            </div>
          )}

          {/* 4. Class Filter (শ্রেণি - শুধু একাডেমিক শ্রেণি) */}
          <div style={{ flexShrink: 0, width: '120px' }} title="শ্রেণি ফিল্টার (একাডেমিক)">
            <select
              value={selectedClass}
              onChange={e => {
                const nextCls = e.target.value;
                const clsObj = classes.find(c => String(c._id) === String(nextCls));
                const nextIsMaktab = isMaktabName(selectedDepartment) || isMaktabName(clsObj?.name);
                setSelectedClass(nextCls);
                if (!nextIsMaktab) setSelectedMaktabSubBranch('all');
              }}
              className="form-input"
              style={{ height: '34px', fontSize: '0.82rem', padding: '0 8px', marginBottom: 0, fontWeight: 500 }}
            >
              <option value="all">সকল শ্রেণি</option>
              {academicClasses.map(c => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* 5. Section Filter (সেকশন সবসময় আলাদা থাকবে) */}
          <div style={{ flexShrink: 0, width: '115px' }} title="সেকশন ফিল্টার">
            <select
              value={selectedSection}
              onChange={e => setSelectedSection(e.target.value)}
              className="form-input"
              style={{ height: '34px', fontSize: '0.82rem', padding: '0 8px', marginBottom: 0, fontWeight: 500 }}
            >
              {availableSectionOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          {/* 6. Status Quick Filter */}
          <div style={{ flexShrink: 0, width: '115px' }} title="উপস্থিতি স্ট্যাটাস">
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="form-input"
              style={{ height: '34px', fontSize: '0.82rem', padding: '0 8px', marginBottom: 0, fontWeight: 500 }}
            >
              <option value="all">সকল স্ট্যাটাস</option>
              <option value="present">উপস্থিত</option>
              <option value="absent">অনুপস্থিত</option>
              <option value="reset">রিসেট/খালি</option>
            </select>
          </div>

          {/* 7. Search Bar */}
          <div style={{ flexShrink: 0, width: '170px', position: 'relative' }} title="নাম, পিতা বা রোল নম্বর দিয়ে খুঁজুন">
            <Search size={13} style={{ position: 'absolute', left: '9px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted, #94a3b8)', pointerEvents: 'none' }} />
            <input
              type="text"
              placeholder="নাম বা রোল..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="form-input"
              style={{ height: '34px', fontSize: '0.82rem', padding: '0 8px 0 28px', marginBottom: 0 }}
            />
          </div>

          {/* 8. Sorting Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }} title="সর্ট কলাম">
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="form-input"
              style={{ height: '34px', fontSize: '0.82rem', padding: '0 6px', width: '120px', marginBottom: 0 }}
            >
              <option value="roll">রোল অনুযায়ী</option>
              <option value="studentId">আইডি অনুযায়ী</option>
              <option value="name">নাম অনুযায়ী</option>
              <option value="fatherName">পিতার নাম</option>
              <option value="department">বিভাগ অনুযায়ী</option>
              <option value="status">স্ট্যাটাস অনুযায়ী</option>
            </select>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setSortOrder(o => o === 'asc' ? 'desc' : 'asc')}
              title={sortOrder === 'asc' ? 'আরোহী (Ascending) — ক্লিক করে অবরোহী করুন' : 'অবরোহী (Descending) — ক্লিক করে আরোহী করুন'}
              style={{ height: '34px', padding: '0 8px', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
            >
              <span style={{ fontWeight: 700 }}>{sortOrder === 'asc' ? '▲' : '▼'}</span>
            </button>
          </div>

          {/* 7. Quick Mark All Buttons */}
          {canManage && (
            <div className="assembly-filter-actions">
              <button
                type="button"
                onClick={() => handleMarkAll('present')}
                className="btn btn-outline btn-xs flex-center gap-4"
                style={{ color: 'var(--success)', borderColor: 'rgba(16,185,129,0.3)' }}
                title="সবাই উপস্থিত"
              >
                <CheckCheck size={12} />
                <span className="assembly-mark-text-full">সবাই উপস্থিত</span>
                <span className="assembly-mark-text-short">উপস্থিত</span>
              </button>
              <button
                type="button"
                onClick={() => handleMarkAll('absent')}
                className="btn btn-outline btn-xs flex-center gap-4"
                style={{ color: 'var(--danger)', borderColor: 'rgba(239,68,68,0.3)' }}
                title="সবাই অনুপস্থিত"
              >
                <UserX size={12} />
                <span className="assembly-mark-text-full">সবাই অনুপস্থিত</span>
                <span className="assembly-mark-text-short">অনুপস্থিত</span>
              </button>
              <button
                type="button"
                onClick={() => handleMarkAll('')}
                className="btn btn-ghost btn-xs flex-center gap-4"
                style={{ color: 'var(--text-muted)', border: '1px solid var(--border-color)' }}
                title="সবাই রিসেট"
              >
                <RotateCcw size={12} />
                <span>রিসেট</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex-center" style={{ height: '35vh' }}>
          <RefreshCw className="spin text-primary" size={32} />
        </div>
      ) : (
        <div className="card table-responsive" style={{ padding: 0 }}>
          {/* মোবাইল কার্ড ভিউ (< 768px) */}
          <div className="mobile-cards assembly-mobile-cards">
            {filteredRecords.length > 0 ? groupedRecords.map((group) => {
              const isMultiGroup = selectedClass === 'all' && groupedRecords.length > 1;
              return (
                <Fragment key={`mobile-group-${group.className}`}>
                  {isMultiGroup && (
                    <div style={{ margin: '4px 0 10px', padding: '10px 12px', borderRadius: '12px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                        শ্রেণি / বিভাগ: {group.className} <span className="badge badge-primary" style={{ fontSize: '0.72rem' }}>মোট {group.records.length} জন</span>
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: '4px 0 8px' }}>
                        উপস্থিত: {group.records.filter(r => r.status === 'present').length}, অনুপস্থিত: {group.records.filter(r => r.status === 'absent').length}
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="btn btn-sm" onClick={() => handleMarkGroup(group.className, 'present')} style={{ flex: 1, background: 'rgba(22,163,74,0.12)', color: '#16a34a', border: '1px solid rgba(22,163,74,0.35)', fontWeight: 700 }}>সবাই উপস্থিত</button>
                        <button type="button" className="btn btn-sm" onClick={() => handleMarkGroup(group.className, 'absent')} style={{ flex: 1, background: 'rgba(220,38,38,0.1)', color: '#dc2626', border: '1px solid rgba(220,38,38,0.35)', fontWeight: 700 }}>সবাই অনুপস্থিত</button>
                      </div>
                    </div>
                  )}
                  {group.records.map((r) => {
                    const badge = r.status === 'present'
                      ? { label: 'উপস্থিত', bg: 'rgba(16,185,129,0.14)', color: '#047857' }
                      : r.status === 'absent'
                      ? { label: 'অনুপস্থিত', bg: 'rgba(239,68,68,0.12)', color: '#b91c1c' }
                      : { label: 'অপেক্ষমান', bg: 'var(--bg-tertiary)', color: 'var(--text-muted)' };
                    const btn = (active, color) => ({
                      flex: 1, padding: '9px 2px', fontSize: '0.8rem', fontWeight: 600,
                      border: 'none', cursor: 'pointer',
                      background: active ? color : 'transparent',
                      color: active ? '#fff' : 'var(--text-secondary)',
                    });
                    return (
                      <div key={r.studentId} className="mobile-card-item">
                        <div className="mobile-card-top">
                          <div className="mobile-card-avatar" style={{ fontWeight: 800, color: 'var(--primary)', fontFamily: 'monospace' }}>
                            {r.rollNumber || '—'}
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '6px' }}>
                              <h4 className="mobile-card-name">{r.studentName}</h4>
                              <span style={{ fontSize: '0.7rem', fontWeight: 700, padding: '2px 8px', borderRadius: '999px', background: badge.bg, color: badge.color, whiteSpace: 'nowrap', flexShrink: 0 }}>{badge.label}</span>
                            </div>
                            <div className="mobile-card-sub">পিতা: {r.fatherName || '—'}{r.department ? ` • ${r.department}` : ''}</div>
                          </div>
                        </div>
                        <div className="mobile-info-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                          <div><span className="lbl">রোল</span><span className="val">{r.rollNumber || '—'}</span></div>
                          <div><span className="lbl">আইডি</span><span className="val">{r.studentCode || '—'}</span></div>
                          <div><span className="lbl">শ্রেণি</span><span className="val">{r.className || '—'}{r.sectionName && r.sectionName !== '—' ? ` (${r.sectionName})` : ''}</span></div>
                        </div>
                        <div style={{ display: 'flex', borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                          <button type="button" onClick={() => handleStatusChange(r.studentId, 'present')} style={btn(r.status === 'present', 'var(--success)')}>উপস্থিত</button>
                          <button type="button" onClick={() => handleStatusChange(r.studentId, 'absent')} style={{ ...btn(r.status === 'absent', 'var(--danger)'), borderLeft: '1px solid var(--border-color)', borderRight: '1px solid var(--border-color)' }}>অনুপস্থিত</button>
                          <button type="button" onClick={() => handleStatusChange(r.studentId, '')} style={btn(!r.status || r.status === 'reset', 'var(--bg-tertiary)')}>রিসেট</button>
                        </div>
                        <input
                          type="text" value={r.remarks || ''} placeholder="মন্তব্য লিখুন..."
                          onChange={e => handleFieldChange(r.studentId, 'remarks', e.target.value)}
                          className="form-input"
                          style={{ width: '100%', height: '34px', fontSize: '0.82rem', boxSizing: 'border-box' }}
                        />
                      </div>
                    );
                  })}
                </Fragment>
              );
            }) : (
              <div style={{ textAlign: 'center', padding: '30px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                এই শ্রেণি বা সেকশনে কোনো শিক্ষার্থী পাওয়া যায়নি
              </div>
            )}
          </div>
          <div className="desktop-table-view table-wrapper">
          <table className="table" style={{ minWidth: '960px', width: '100%' }}>
            <thead>
              <tr>
                <th
                  onClick={() => handleSort('roll')}
                  style={{ width: '70px', minWidth: '70px', textAlign: 'center', cursor: 'pointer', userSelect: 'none' }}
                  title="রোল অনুযায়ী সাজাতে ক্লিক করুন"
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                    রোল <SortIcon col="roll" />
                  </span>
                </th>
                <th
                  onClick={() => handleSort('studentId')}
                  style={{ width: '115px', minWidth: '105px', textAlign: 'center', cursor: 'pointer', userSelect: 'none' }}
                  title="আইডি অনুযায়ী সাজাতে ক্লিক করুন"
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                    আইডি <SortIcon col="studentId" />
                  </span>
                </th>
                <th
                  onClick={() => handleSort('name')}
                  style={{ minWidth: '170px', cursor: 'pointer', userSelect: 'none' }}
                  title="শিক্ষার্থীর নাম অনুযায়ী সাজাতে ক্লিক করুন"
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                    শিক্ষার্থীর নাম <SortIcon col="name" />
                  </span>
                </th>
                <th
                  onClick={() => handleSort('fatherName')}
                  style={{ minWidth: '170px', cursor: 'pointer', userSelect: 'none' }}
                  title="পিতার নাম অনুযায়ী সাজাতে ক্লিক করুন"
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                    পিতার নাম (Father's Name) <SortIcon col="fatherName" />
                  </span>
                </th>
                <th style={{ width: '160px', minWidth: '140px', textAlign: 'center' }}>শ্রেণি, সেকশন ও শাখা</th>
                <th
                  onClick={() => handleSort('status')}
                  style={{ width: '235px', minWidth: '225px', textAlign: 'center', cursor: 'pointer', userSelect: 'none' }}
                  title="সমাবেশ স্ট্যাটাস অনুযায়ী সাজাতে ক্লিক করুন"
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                    সমাবেশ স্ট্যাটাস <SortIcon col="status" />
                  </span>
                </th>
                <th style={{ width: '220px', minWidth: '180px', textAlign: 'left' }}>মন্তব্য</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.length > 0 ? (
                groupedRecords.map((group) => {
                  const isMultiGroup = selectedClass === 'all' && groupedRecords.length > 1;
                  return (
                    <Fragment key={`group-block-${group.className}`}>
                      {isMultiGroup && (
                        <tr style={{ background: 'var(--bg-secondary, #f8fafc)', borderTop: '2px solid var(--border-color, #e2e8f0)', borderBottom: '1px solid var(--border-color, #e2e8f0)' }}>
                          <td colSpan="7" style={{ padding: '8px 14px', fontWeight: 700, fontSize: '0.88rem', color: 'var(--primary)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span style={{ fontSize: '1rem' }}>📂</span>
                                <span>শ্রেণি / বিভাগ: <strong style={{ color: 'var(--text-primary)' }}>{group.className}</strong></span>
                                <span className="badge badge-primary" style={{ fontSize: '0.74rem', padding: '2px 8px', borderRadius: '10px' }}>
                                  মোট {group.records.length} জন
                                </span>
                                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                                  (উপস্থিত: {group.records.filter(r => r.status === 'present').length}, অনুপস্থিত: {group.records.filter(r => r.status === 'absent').length})
                                </span>
                              </div>
                              <div style={{ display: 'flex', gap: '6px' }}>
                                <button
                                  type="button"
                                  onClick={() => handleMarkGroup(group.className, 'present')}
                                  className="btn btn-xs"
                                  style={{ fontSize: '0.72rem', padding: '3px 8px', background: 'rgba(22, 163, 74, 0.1)', color: '#16a34a', border: '1px solid rgba(22, 163, 74, 0.3)', borderRadius: '4px', cursor: 'pointer', fontWeight: 600 }}
                                  title={`${group.className} এর সবাইকে উপস্থিত করুন`}
                                >
                                  সবাই উপস্থিত
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleMarkGroup(group.className, 'absent')}
                                  className="btn btn-xs"
                                  style={{ fontSize: '0.72rem', padding: '3px 8px', background: 'rgba(220, 38, 38, 0.1)', color: '#dc2626', border: '1px solid rgba(220, 38, 38, 0.3)', borderRadius: '4px', cursor: 'pointer', fontWeight: 600 }}
                                  title={`${group.className} এর সবাইকে অনুপস্থিত করুন`}
                                >
                                  সবাই অনুপস্থিত
                                </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                      {group.records.map((r) => {
                        return (
                          <tr key={r.studentId}>
                            <td style={{ textAlign: 'center', fontWeight: 700, fontFamily: 'monospace', fontSize: '0.95rem', color: 'var(--primary)' }}>
                              {r.rollNumber ? r.rollNumber : '—'}
                            </td>
                            <td style={{ textAlign: 'center', fontFamily: 'monospace', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                              {r.studentCode || '—'}
                            </td>
                            <td>
                              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{r.studentName}</div>
                              {r.department && (
                                <span style={{ display: 'inline-block', fontSize: '0.72rem', padding: '1px 6px', borderRadius: '4px', background: 'rgba(99, 102, 241, 0.08)', color: 'var(--primary)', marginTop: '2px', fontWeight: 500 }}>
                                  {r.department}
                                </span>
                              )}
                            </td>
                            <td>
                              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                {r.fatherName || '—'}
                              </div>
                            </td>
                            <td style={{ textAlign: 'center', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>
                              <div style={{ fontWeight: 600 }}>{r.className}</div>
                              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                                {r.sectionName && r.sectionName !== '—' ? `সেকশন ${r.sectionName}` : ''}
                                {r.branchName && r.branchName !== '—' ? ` · ${r.branchName}` : ''}
                              </div>
                            </td>
                            <td style={{ textAlign: 'center', whiteSpace: 'nowrap' }}>
                              <div style={{ display: 'inline-flex', borderRadius: '6px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                                {/* Present Button */}
                                <button
                                  type="button"
                                  onClick={() => handleStatusChange(r.studentId, 'present')}
                                  style={{
                                    padding: '5px 12px', fontSize: '0.78rem', fontWeight: 600, border: 'none', cursor: 'pointer',
                                    background: r.status === 'present' ? 'var(--success)' : 'transparent',
                                    color: r.status === 'present' ? '#fff' : 'var(--text-secondary)',
                                    transition: 'all 0.15s ease',
                                  }}
                                >
                                  উপস্থিত
                                </button>
                                {/* Absent Button */}
                                <button
                                  type="button"
                                  onClick={() => handleStatusChange(r.studentId, 'absent')}
                                  style={{
                                    padding: '5px 12px', fontSize: '0.78rem', fontWeight: 600, border: 'none', cursor: 'pointer',
                                    borderLeft: '1px solid var(--border-color)',
                                    borderRight: '1px solid var(--border-color)',
                                    background: r.status === 'absent' ? 'var(--danger)' : 'transparent',
                                    color: r.status === 'absent' ? '#fff' : 'var(--text-secondary)',
                                    transition: 'all 0.15s ease',
                                  }}
                                >
                                  অনুপস্থিত
                                </button>
                                {/* Reset Button */}
                                <button
                                  type="button"
                                  onClick={() => handleStatusChange(r.studentId, '')}
                                  style={{
                                    padding: '5px 12px', fontSize: '0.78rem', fontWeight: 600, border: 'none', cursor: 'pointer',
                                    background: (!r.status || r.status === 'reset') ? 'var(--bg-tertiary)' : 'transparent',
                                    color: (!r.status || r.status === 'reset') ? 'var(--text-primary)' : 'var(--text-muted)',
                                    transition: 'all 0.15s ease',
                                  }}
                                  title="রিসেট করুন"
                                >
                                  রিসেট
                                </button>
                              </div>
                            </td>
                            <td style={{ minWidth: '180px' }}>
                              <input
                                type="text"
                                value={r.remarks || ''}
                                onChange={e => handleFieldChange(r.studentId, 'remarks', e.target.value)}
                                placeholder="মন্তব্য লিখুন..."
                                className="form-input"
                                style={{ width: '100%', minWidth: '160px', height: '34px', fontSize: '0.82rem', padding: '4px 10px', marginBottom: 0 }}
                              />
                            </td>
                          </tr>
                        );
                      })}
                    </Fragment>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '36px', color: 'var(--text-muted)' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                      <Users size={36} color="var(--border-color)" />
                      <span>এই শ্রেণি বা সেকশনে কোনো শিক্ষার্থী পাওয়া যায়নি</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          </div>
        </div>
      )}

      {/* ── MODAL: প্রিন্ট ও PDF কাস্টমাইজেশন মডাল ── */}
      {isPrintModalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsPrintModalOpen(false);
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(0,0,0,0.65)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '12px',
            animation: 'fadeIn 0.2s ease-out',
            overflowY: 'auto'
          }}
        >
          <div
            className="card"
            style={{
              width: '100%',
              maxWidth: '520px',
              maxHeight: 'min(92vh, 720px)',
              display: 'flex',
              flexDirection: 'column',
              padding: 0,
              position: 'relative',
              boxShadow: 'var(--shadow-lg)',
              borderRadius: '16px',
              overflow: 'hidden'
            }}
          >
            {/* Header (Pinned at top) */}
            <div
              style={{
                padding: '16px 20px',
                borderBottom: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                flexShrink: 0,
                background: 'var(--bg-card)'
              }}
            >
              <div>
                <h2 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 4px', color: '#0f766e', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Printer size={20} />
                  সমাবেশ রিপোর্ট প্রিন্ট ও সর্টিং অপশন
                </h2>
                <p className="text-muted text-xs" style={{ margin: 0 }}>
                  কোন কোন কলাম প্রিন্ট করবেন এবং কোন ক্রমে সর্ট করবেন তা বেছে নিন
                </p>
              </div>
              <button
                className="btn btn-ghost btn-xs"
                onClick={() => setIsPrintModalOpen(false)}
                style={{ color: 'var(--text-muted)', flexShrink: 0, padding: '4px' }}
                title="বন্ধ করুন"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Body Content */}
            <div
              style={{
                padding: '16px 20px',
                overflowY: 'auto',
                WebkitOverflowScrolling: 'touch',
                flex: 1
              }}
            >
              {/* Page Orientation Selection */}
              <div style={{ marginBottom: '16px' }}>
                <label className="text-xs font-semibold mb-6" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
                  <Maximize2 size={14} color="#0f766e" />
                  পৃষ্ঠা বিন্যাস (Page Orientation):
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                  <button
                    type="button"
                    onClick={() => setPrintOrientation('landscape')}
                    style={{
                      padding: '8px 12px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      fontSize: '0.85rem',
                      fontWeight: printOrientation === 'landscape' ? 700 : 500,
                      background: printOrientation === 'landscape' ? 'rgba(15, 118, 110, 0.1)' : 'var(--bg-tertiary)',
                      border: printOrientation === 'landscape' ? '2px solid #0f766e' : '1px solid var(--border-color)',
                      color: printOrientation === 'landscape' ? '#0f766e' : 'var(--text-primary)',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <span style={{ fontSize: '1.1rem' }}>📑</span>
                    <span>ল্যান্ডস্কেপ (Landscape)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPrintOrientation('portrait')}
                    style={{
                      padding: '8px 12px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      fontSize: '0.85rem',
                      fontWeight: printOrientation === 'portrait' ? 700 : 500,
                      background: printOrientation === 'portrait' ? 'rgba(15, 118, 110, 0.1)' : 'var(--bg-tertiary)',
                      border: printOrientation === 'portrait' ? '2px solid #0f766e' : '1px solid var(--border-color)',
                      color: printOrientation === 'portrait' ? '#0f766e' : 'var(--text-primary)',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <span style={{ fontSize: '1.1rem' }}>📄</span>
                    <span>পোর্ট্রেট (Portrait)</span>
                  </button>
                </div>
              </div>

              {/* Sorter Selection */}
              <div style={{ marginBottom: '16px' }}>
                <label className="text-xs font-semibold mb-6" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
                  <ArrowUpDown size={14} color="var(--primary)" />
                  সর্টিং পদ্ধতি (Sort Order):
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '8px' }}>
                  {[
                    { id: 'id_custom', label: 'স্টুডেন্ট আইডি ক্রমানুসারে (ANG20* / ANB20* এর পর থেকে)' },
                    { id: 'roll', label: 'রোল নম্বর ক্রমানুসারে (১, ২, ৩...)' },
                    { id: 'name', label: 'শিক্ষার্থীর নামের বর্ণানুক্রমিক (ক, খ, গ...)' },
                    { id: 'department', label: 'বিভাগ অনুযায়ী (নুরানী, মক্তব, নাজেরা, হিফজ...)' },
                  ].map(opt => (
                    <label
                      key={opt.id}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 12px',
                        borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem',
                        background: printSortBy === opt.id ? 'rgba(99,102,241,0.08)' : 'var(--bg-tertiary)',
                        border: printSortBy === opt.id ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                        fontWeight: printSortBy === opt.id ? 600 : 400,
                      }}
                    >
                      <input
                        type="radio"
                        name="printSort"
                        checked={printSortBy === opt.id}
                        onChange={() => setPrintSortBy(opt.id)}
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Column Selection */}
              <div style={{ marginBottom: '18px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <label className="text-xs font-semibold" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
                    <Sliders size={14} color="#0f766e" />
                    প্রিন্ট শিটে কোন কোন কলাম অন্তর্ভুক্ত করবেন:
                  </label>
                  <button
                    type="button"
                    onClick={() => setActivePrintColumns(DEFAULT_PRINT_COLUMN_KEYS)}
                    className="btn btn-ghost btn-xs"
                    style={{ fontSize: '11px', color: '#0f766e', padding: '2px 8px', height: 'auto', textDecoration: 'underline', cursor: 'pointer' }}
                    title="ডিফল্ট সিরিয়ালে ফিরিয়ে নিন"
                  >
                    ডিফল্ট ক্রম রিসেট
                  </button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                  {ALL_PRINT_COLUMNS.map(col => {
                    const orderIndex = activePrintColumns.indexOf(col.key);
                    const isChecked = orderIndex !== -1;
                    const bnDigits = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
                    const toBn = (n) => String(n).replace(/\d/g, d => bnDigits[d]);
                    return (
                      <label
                        key={col.key}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '6px',
                          fontSize: '0.82rem',
                          padding: '6px 10px',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          background: isChecked ? 'rgba(16,185,129,0.08)' : 'transparent',
                          border: isChecked ? '1px solid rgba(16,185,129,0.3)' : '1px solid var(--border-color)',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setActivePrintColumns(prev => [...prev, col.key]);
                              } else {
                                setActivePrintColumns(prev => prev.filter(k => k !== col.key));
                              }
                            }}
                          />
                          <span>{col.label}</span>
                        </div>
                        {isChecked && (
                          <span
                            title={`প্রিন্ট শিটে সিরিয়াল: ${orderIndex + 1}`}
                            style={{
                              fontSize: '10px',
                              fontWeight: 700,
                              background: '#0f766e',
                              color: '#ffffff',
                              padding: '1px 6px',
                              borderRadius: '10px',
                              lineHeight: '1.2',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            #{toBn(orderIndex + 1)}
                          </span>
                        )}
                      </label>
                    );
                  })}
                </div>
                <div style={{ marginTop: '6px', fontSize: '11px', color: '#64748b', fontStyle: 'italic' }}>
                  * কোনো কলাম আনটিক করে পুনরায় টিক দিলে, টিক দেওয়ার ক্রমানুযায়ী প্রিন্ট শিটে কলামের সিরিয়াল সাজানো হবে।
                </div>
              </div>

              {/* Footer Signature Roles Selection */}
              <PrintSignatureRoleSelector
                selectedRoles={selectedSignatureRoles}
                onChange={(roles) => {
                  setSelectedSignatureRoles(roles);
                  try {
                    localStorage.setItem('annur_footer_roles__assembly_attendance', JSON.stringify(roles));
                  } catch (_) {}
                }}
                additionalRoles={customRolesList}
                style={{ marginBottom: '6px' }}
              />
            </div>

            {/* Actions (Pinned at bottom) */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '10px',
                padding: '14px 20px',
                borderTop: '1px solid var(--border-color)',
                background: 'var(--bg-secondary)',
                flexShrink: 0
              }}
            >
              <button
                type="button"
                onClick={() => setIsPrintModalOpen(false)}
                className="btn btn-outline btn-sm"
              >
                বাতিল
              </button>
              <button
                type="button"
                onClick={executePrint}
                className="btn btn-primary btn-sm flex-center gap-6"
                style={{ background: '#0f766e', borderColor: '#0f766e' }}
              >
                <Printer size={15} /> প্রিন্ট / PDF ডাউনলোড
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
