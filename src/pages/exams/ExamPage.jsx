import { useState, useEffect } from 'react';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { Plus, FileText, CheckCircle, AlertCircle, ArrowLeft, Save, Search, ChevronDown, Check, Edit, Trash2, Printer, Trophy, Award, RefreshCw, GraduationCap, User, BookOpen, CheckSquare, Square, X, Calendar, Clock, MapPin, LayoutGrid } from 'lucide-react';
import SeatPlanGenerator from '../../components/exams/SeatPlanGenerator';
import AdmitCardGenerator from '../../components/exams/AdmitCardGenerator';
import MatrixExamRoutineBuilder, { MatrixRoutinePreviewTable, printMatrixExamRoutine } from '../../components/exams/MatrixExamRoutineBuilder';
import RoutinePrintModal from '../../components/common/RoutinePrintModal';
import { buildLegacyExamRoutineBodyHtml, openRoutinePrintWindow } from '../../utils/routinePrintHelper';
import HifzResultsWorkspace from '../../components/exams/HifzResultsWorkspace';
import api from '../../api/axios';
import useAuthStore from '../../store/authStore';
import { SECTION_OPTIONS, MAKTAB_SUB_BRANCHES, isMaktabName } from '../../utils/constants';
import { formatDateDDMMYYYY, getMadrasahInfo, getNumericRoll, parseBnToEnNumber, toBnNumber } from '../../utils/helpers';
import { getMadrasahPrintStyles, getMadrasahHeaderHtml, getMadrasahFooterSignaturesHtml } from '../../utils/madrasahPrintUtils';
import MadrasahLetterhead from '../../components/common/MadrasahLetterhead';
import PrintSignatureRoleSelector, { DEFAULT_SIGNATURE_ROLES } from '../../components/common/PrintSignatureRoleSelector';
import PrintFooterSignatures from '../../components/common/PrintFooterSignatures';


const EXAM_CATEGORIES = [
  { value: 'term_exam', label: 'সাময়িক পরীক্ষা (Term Exam 1-3)' },
  { value: 'monthly_test', label: 'মাসিক ক্লাস টেস্ট (Monthly Test 1-12)' },
  { value: 'model_test', label: 'মডেল টেস্ট (Model Test 1-3)' },
  { value: 'weekly_sabina', label: 'সাপ্তাহিক সবিনা পরীক্ষা (Weekly Sabina)' },
  { value: 'tanzim_board', label: 'তানজিমুল মাদারিস বোর্ড পরীক্ষা' },
  { value: 'huffaz_board', label: 'হুফফাজুল কুরআন / হোফ ফাস্ট বোর্ড পরীক্ষা' },
  { value: 'general', label: 'সাধারণ পরীক্ষা (General Exam)' },
];

const MONTH_OPTIONS = [
  { value: 'january', label: 'জানুয়ারি (১ম মাস)' },
  { value: 'february', label: 'ফেব্রুয়ারি (২য় মাস)' },
  { value: 'march', label: 'মার্চ (৩য় মাস)' },
  { value: 'april', label: 'এপ্রিল (৪র্থ মাস)' },
  { value: 'may', label: 'মে (৫ম মাস)' },
  { value: 'june', label: 'জুন (৬ষ্ঠ মাস)' },
  { value: 'july', label: 'জুলাই (৭ম মাস)' },
  { value: 'august', label: 'আগস্ট (৮ম মাস)' },
  { value: 'september', label: 'সেপ্টেম্বর (৯ম মাস)' },
  { value: 'october', label: 'অক্টোবর (১০ম মাস)' },
  { value: 'november', label: 'নভেম্বর (১১তম মাস)' },
  { value: 'december', label: 'ডিসেম্বর (১২তম মাস)' },
];

function formatRank(rankNum, isTie = false) {
  if (!rankNum) return '—';
  const tieSuffix = isTie ? ' (যৌথ)' : '';
  if (rankNum === 1) return `🥇 ১ম স্থান${tieSuffix}`;
  if (rankNum === 2) return `🥈 ২য় স্থান${tieSuffix}`;
  if (rankNum === 3) return `🥉 ৩য় স্থান${tieSuffix}`;
  if (rankNum === 4) return `৪র্থ${tieSuffix}`;
  if (rankNum === 5) return `৫ম${tieSuffix}`;
  if (rankNum === 6) return `৬ষ্ঠ${tieSuffix}`;
  if (rankNum === 7) return `৭ম${tieSuffix}`;
  if (rankNum === 8) return `৮ম${tieSuffix}`;
  if (rankNum === 9) return `৯ম${tieSuffix}`;
  if (rankNum === 10) return `১০ম${tieSuffix}`;
  return `${rankNum}তম${tieSuffix}`;
}

export default function ExamPage({ initialViewMode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlView = searchParams.get('view') || '';
  const urlExamId = searchParams.get('examId') || '';
  const { user } = useAuthStore();
  const { madrasahName, branchName } = getMadrasahInfo(user);
  const [exams, setExams] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [selectedSignatureRoles, setSelectedSignatureRoles] = useState(() => {
    try {
      const saved = localStorage.getItem('annur_footer_roles__exams');
      return saved ? JSON.parse(saved) : ['শ্রেণি শিক্ষক', 'প্রতিষ্ঠান প্রধান', 'পরিচালক'];
    } catch {
      return ['শ্রেণি শিক্ষক', 'প্রতিষ্ঠান প্রধান', 'পরিচালক'];
    }
  });

  // Exam Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [editExamId, setEditExamId] = useState(null);
  const [formData, setFormData] = useState({
    name: '১ম সাময়িক পরীক্ষা',
    examCategory: 'term_exam',
    termNumber: 1,
    month: 'january',
    selectedSubjects: [],
    classLevel: '',
    startDate: '',
    endDate: '',
    status: 'upcoming'
  });
  const [modalClassSubjects, setModalClassSubjects] = useState([]);

  // Mark Entry Mode State
  const [selectedExam, setSelectedExam] = useState(null); // Exam object
  const [subjects, setSubjects] = useState([]);
  const [sections, setSections] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [students, setStudents] = useState([]);
  const [marksData, setMarksData] = useState({}); // { [studentId]: marksObtained }
  const [savingMarks, setSavingMarks] = useState(false);
  const [studentResults, setStudentResults] = useState([]); // Array of marks for student/guardian

  // Merit List & Ranking State
  const isRoutineInitial = initialViewMode === 'routine' || location?.pathname === '/exam-routine' || (!urlExamId && urlView === 'routine');
  const isAdmitCardInitial = initialViewMode === 'admit_card' || location?.pathname === '/admit-card' || (!urlExamId && urlView === 'admit_card');
  const [examViewMode, setExamViewMode] = useState(
    isRoutineInitial ? 'routine' : isAdmitCardInitial ? 'admit_card' : (urlView || 'marks')
  ); // 'marks' | 'student_result' | 'subject_result' | 'merit' | 'admit_card'
  const [meritLoading, setMeritLoading] = useState(false);
  const [meritSection, setMeritSection] = useState('all');
  const [meritList, setMeritList] = useState([]);
  const [meritSubjectsList, setMeritSubjectsList] = useState([]);
  const [isMeritPrintModalOpen, setIsMeritPrintModalOpen] = useState(false);
  const [meritPrintOrientation, setMeritPrintOrientation] = useState('landscape'); // 'landscape' | 'portrait'

  // Single Student Result State (Tab 2)
  const [studentSearchId, setStudentSearchId] = useState('');
  const [singleStudentFilterSec, setSingleStudentFilterSec] = useState('all');
  const [selectedStudentResult, setSelectedStudentResult] = useState(null);
  const [loadingSingleStudent, setLoadingSingleStudent] = useState(false);
  const [classStudentsList, setClassStudentsList] = useState([]);

  // Single Subject Result State (Tab 3)
  const [subjectViewSubId, setSubjectViewSubId] = useState('');
  const [subjectViewSection, setSubjectViewSection] = useState('all');
  const [subjectViewSearch, setSubjectViewSearch] = useState('');
  const [subjectViewMarks, setSubjectViewMarks] = useState([]);
  const [loadingSubjectView, setLoadingSubjectView] = useState(false);
  const [selectedStudentCheckboxes, setSelectedStudentCheckboxes] = useState(new Set());

  // Annual Combined Merit State
  const [annualSelectedClass, setAnnualSelectedClass] = useState('');
  const [annualSelectedSection, setAnnualSelectedSection] = useState('all');
  const [annualLoading, setAnnualLoading] = useState(false);
  const [annualData, setAnnualData] = useState(null);

  // Exam Routine State
  const [routines, setRoutines] = useState([]);
  const [routinesLoading, setRoutinesLoading] = useState(false);
  const [routineStreamFilter, setRoutineStreamFilter] = useState('all'); // 'all', 'noorani', 'hifz', 'kitab'
  const [routineExamFilter, setRoutineExamFilter] = useState('all');
  const [routineClassFilter, setRoutineClassFilter] = useState('all');
  const [isRoutineModalOpen, setIsRoutineModalOpen] = useState(false);
  const [showMatrixBuilder, setShowMatrixBuilder] = useState(false);
  const [editingMatrixRoutine, setEditingMatrixRoutine] = useState(null);
  const [printRoutineTarget, setPrintRoutineTarget] = useState(null);
  const [routineSubmitting, setRoutineSubmitting] = useState(false);
  const [editingRoutineId, setEditingRoutineId] = useState(null);
  const [studentRoutineData, setStudentRoutineData] = useState(null);
  const [routineForm, setRoutineForm] = useState({
    title: '',
    exam: '',
    examName: '',
    classLevel: '',
    className: '',
    stream: 'noorani',
    status: 'published',
    instructions: 'পরীক্ষা শুরুর ১৫ মিনিট পূর্বে নিজ নিজ আসনে উপস্থিত থাকতে হবে। প্রবেশপত্র ও প্রয়োজনীয় শিক্ষা উপকরণ সাথে রাখতে হবে।',
    schedule: []
  });

  const isGuardian = user?.userType === 'guardian';
  const isStudent = user?.userType === 'student';
  const isStudentOrGuardian = isStudent || isGuardian;

  // Guardian multi-child support & Student own class
  const [guardianChildren, setGuardianChildren] = useState([]);
  const [selectedGuardianChildId, setSelectedGuardianChildId] = useState('');
  const [studentOwnClass, setStudentOwnClass] = useState(null);

  // Auto-hide toast
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Fetch initial exams and classes
  const fetchExams = async (childStudentId = null) => {
    setLoading(true);
    try {
      const params = {};
      const targetStudent = childStudentId || selectedGuardianChildId;
      if (isGuardian && targetStudent) {
        params.studentId = targetStudent;
      }
      const res = await api.get('/exams', { params });
      if (res.data.success) {
        setExams(res.data.data.exams || []);
      }
    } catch (error) {
      console.error('Error fetching exams:', error);
      setToast({ type: 'error', message: 'পরীক্ষার তালিকা লোড করতে সমস্যা হয়েছে' });
    } finally {
      setLoading(false);
    }
  };

  const handleGuardianChildChange = (newStudentId) => {
    setSelectedGuardianChildId(newStudentId);
    const kid = guardianChildren.find(k => k._id === newStudentId);
    if (kid?.currentEnrollment?.classLevel) {
      const kidClass = kid.currentEnrollment.classLevel;
      const classObj = typeof kidClass === 'object' ? kidClass : { _id: kidClass, name: kid.currentEnrollment?.className || 'শ্রেণি' };
      setStudentOwnClass(classObj);
      setAnnualSelectedClass(classObj._id);
    }
    fetchExams(newStudentId);
    if (isStudentOrGuardian) {
      loadStudentRoutine(false, newStudentId);
    }
  };

  const loadSubjectsForModal = async (classLevelId) => {
    if (!classLevelId) {
      setModalClassSubjects([]);
      return;
    }
    try {
      const res = await api.get(`/students/subjects?classLevel=${classLevelId}`);
      if (res.data.success) {
        setModalClassSubjects(res.data.data.subjects || []);
      }
    } catch (err) {
      console.warn('Failed to fetch subjects for modal', err);
    }
  };

  const fetchClasses = async () => {
    try {
      const res = await api.get('/students/classes');
      if (res.data.success) {
        setClasses(res.data.data.classes || []);
      }
    } catch (error) {
      console.error('Error fetching classes:', error);
    }
  };

  useEffect(() => {
    const initData = async () => {
      if (isGuardian) {
        try {
          const res = await api.get('/students', { params: { limit: 100 } });
          if (res.data.success && res.data.data?.length > 0) {
            const kids = res.data.data;
            setGuardianChildren(kids);
            setSelectedGuardianChildId(kids[0]._id);
            const kidClass = kids[0].currentEnrollment?.classLevel;
            if (kidClass) {
              const classObj = typeof kidClass === 'object' ? kidClass : { _id: kidClass, name: kids[0].currentEnrollment?.className || 'শ্রেণি' };
              setStudentOwnClass(classObj);
              setAnnualSelectedClass(classObj._id);
            }
            fetchExams(kids[0]._id);
          } else {
            fetchExams();
          }
        } catch (err) {
          console.error('Error loading guardian children', err);
          fetchExams();
        }
      } else if (isStudent) {
        try {
          const res = await api.get('/students', { params: { limit: 1 } });
          if (res.data.success && res.data.data?.length > 0) {
            const stu = res.data.data[0];
            const stuClass = stu.currentEnrollment?.classLevel;
            if (stuClass) {
              const classObj = typeof stuClass === 'object' ? stuClass : { _id: stuClass, name: stu.currentEnrollment?.className || 'শ্রেণি' };
              setStudentOwnClass(classObj);
              setAnnualSelectedClass(classObj._id);
            }
          }
        } catch (err) {
          console.error('Error loading student profile for class', err);
        }
        fetchExams();
      } else {
        fetchExams();
      }
      fetchClasses();
      fetchRoutines();
    };

    initData();
    if (isStudentOrGuardian) {
      loadStudentRoutine();
    }
  }, []);

  // Sync URL query params (?view=...&examId=...) with ExamPage state so browser/topbar Back navigates 1 step back
  useEffect(() => {
    if (location.pathname === '/exam-routine') {
      setExamViewMode('routine');
      return;
    }
    if (location.pathname === '/admit-card') {
      setExamViewMode('admit_card');
      return;
    }
    if (location.pathname !== '/exams') return;

    if (urlExamId) {
      const targetExam = exams.find(e => String(e._id) === String(urlExamId));
      if (targetExam && String(selectedExam?._id) !== String(targetExam._id)) {
        handleMarkEntryStart(targetExam);
      }
      const nextMode = urlView || 'marks';
      if (examViewMode !== nextMode) {
        setExamViewMode(nextMode);
      }
    } else {
      if (selectedExam) {
        setSelectedExam(null);
      }
      const nextMode = urlView || 'marks';
      if (examViewMode !== nextMode) {
        setExamViewMode(nextMode);
      }
    }
  }, [location.pathname, urlView, urlExamId, exams]);

  const navigateToSubView = (viewName) => {
    setExamViewMode(viewName);
    if (location.pathname === '/exams') {
      setSearchParams({ view: viewName });
    }
  };

  const navigateToExam = (exam, viewName = 'marks') => {
    setExamViewMode(viewName);
    handleMarkEntryStart(exam);
    if (viewName === 'merit') {
      loadMeritListData('all', exam);
    }
    if (location.pathname === '/exams') {
      setSearchParams({ examId: exam._id, view: viewName });
    }
  };

  const handleInPageBack = () => {
    if (location.pathname === '/exams' && (urlView || urlExamId)) {
      if (location.key && location.key !== 'default') {
        navigate(-1);
      } else {
        setSearchParams({});
      }
    } else {
      setExamViewMode('marks');
      setSelectedExam(null);
    }
  };

  useEffect(() => {
    if (examViewMode === 'student_result' && selectedExam && classStudentsList.length === 0) {
      loadClassStudents(selectedExam);
    }
    if (examViewMode === 'subject_result' && subjects.length > 0 && !subjectViewSubId) {
      setSubjectViewSubId(subjects[0]._id);
      loadSubjectResultData(subjects[0]._id, subjectViewSection);
    }
  }, [examViewMode, selectedExam, subjects, classStudentsList.length]);

  // Handle Exam Form Change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle Edit Exam Action
  const handleEditExam = async (exam) => {
    setEditExamId(exam._id);
    const cat = exam.examCategory || 'general';
    const selSubs = Array.isArray(exam.selectedSubjects) ? exam.selectedSubjects.map(s => typeof s === 'object' ? s._id : s) : [];
    const classId = exam.classLevel?._id || '';
    setFormData({
      name: exam.name,
      examCategory: cat,
      termNumber: exam.termNumber || 1,
      month: exam.month || 'january',
      selectedSubjects: selSubs,
      classLevel: classId,
      startDate: exam.startDate ? exam.startDate.split('T')[0] : '',
      endDate: exam.endDate ? exam.endDate.split('T')[0] : '',
      status: exam.status
    });
    if (classId) {
      loadSubjectsForModal(classId);
    }
    setIsModalOpen(true);
  };

  // Handle Delete Exam Action
  const handleDeleteExam = async (examId) => {
    if (!window.confirm('আপনি কি নিশ্চিত যে এই পরীক্ষাটি মুছে ফেলতে চান? এর সাথে যুক্ত সমস্ত নম্বর এন্ট্রিও মুছে যাবে।')) return;
    try {
      const res = await api.delete(`/exams/${examId}`);
      if (res.data.success) {
        setToast({ type: 'success', message: 'পরীক্ষা সফলভাবে মুছে ফেলা হয়েছে!' });
        fetchExams();
      }
    } catch (error) {
      console.error('Failed to delete exam', error);
      const errMsg = error.response?.data?.message || 'পরীক্ষা মুছতে সমস্যা হয়েছে';
      setToast({ type: 'error', message: errMsg });
    }
  };

  // Handle Exam Create or Edit Submit
  const handleExamSubmit = async (e) => {
    e.preventDefault();
    if (formData.examCategory === 'monthly_test' && formData.selectedSubjects?.length !== 4) {
      setToast({ type: 'error', message: `মাসিক পরীক্ষার জন্য অবশ্যই ৪টি বিষয় নির্বাচন করতে হবে (বর্তমানে নির্বাচিত: ${formData.selectedSubjects?.length || 0} টি)` });
      return;
    }
    setSubmitting(true);
    try {
      let res;
      if (editExamId) {
        res = await api.patch(`/exams/${editExamId}`, formData);
      } else {
        res = await api.post('/exams', formData);
      }
      
      if (res.data.success) {
        setIsModalOpen(false);
        setEditExamId(null);
        setFormData({
          name: '',
          classLevel: '',
          startDate: '',
          endDate: '',
          status: 'upcoming'
        });
        setToast({ 
          type: 'success', 
          message: editExamId ? 'পরীক্ষা সফলভাবে আপডেট করা হয়েছে!' : 'পরীক্ষা সফলভাবে তৈরি করা হয়েছে!' 
        });
        fetchExams();
      }
    } catch (error) {
      console.error('Failed to submit exam', error);
      const errMsg = error.response?.data?.message || 'পরীক্ষা সংরক্ষণ করতে সমস্যা হয়েছে';
      setToast({ type: 'error', message: errMsg });
    } finally {
      setSubmitting(false);
    }
  };

  // Mark Entry / Result View: Fetch subjects and sections when exam is selected
  const handleMarkEntryStart = async (exam) => {
    setSelectedExam(exam);
    setSelectedSubject('');
    setSelectedSection('');
    setStudents([]);
    setMarksData({});
    setStudentResults([]);
    setSelectedStudentResult(null);
    setStudentSearchId('');
    setSingleStudentFilterSec('all');
    setSubjectViewSubId('');
    setSubjectViewSection('all');
    setSubjectViewSearch('');
    setSubjectViewMarks([]);
    setSelectedStudentCheckboxes(new Set());
    
    if (isStudentOrGuardian) {
      setLoadingStudents(true);
      try {
        const params = { examId: exam._id };
        if (isGuardian && selectedGuardianChildId) {
          params.studentId = selectedGuardianChildId;
        }
        const res = await api.get('/exams/student-results', { params });
        if (res.data?.success && res.data.data) {
          setSelectedStudentResult(res.data.data);
          const firstExam = res.data.data.results?.[0];
          setStudentResults(firstExam?.subjects || []);
        } else {
          const marksRes = await api.get('/exams/marks', {
            params: { exam: exam._id, ...(isGuardian && selectedGuardianChildId ? { student: selectedGuardianChildId } : {}) }
          });
          setStudentResults(marksRes.data?.data?.marks || []);
        }
      } catch (error) {
        console.error('Failed to load student detailed results', error);
        try {
          const marksRes = await api.get('/exams/marks', {
            params: { exam: exam._id, ...(isGuardian && selectedGuardianChildId ? { student: selectedGuardianChildId } : {}) }
          });
          setStudentResults(marksRes.data?.data?.marks || []);
        } catch (_) {}
      } finally {
        setLoadingStudents(false);
      }
      return;
    }

    const classLevelId = exam.classLevel?._id || (typeof exam.classLevel === 'string' ? exam.classLevel : null);
    if (!classLevelId) return;
    
    try {
      // 1. Fetch subjects for the classLevel
      const subjectsRes = await api.get(`/students/subjects?classLevel=${classLevelId}`);
      if (subjectsRes.data.success) {
        let subs = subjectsRes.data.data.subjects || [];
        if (exam.examCategory === 'monthly_test' && Array.isArray(exam.selectedSubjects) && exam.selectedSubjects.length > 0) {
          const allowed = exam.selectedSubjects.map(s => typeof s === 'object' ? String(s._id) : String(s));
          subs = subs.filter(s => allowed.includes(String(s._id)));
        }
        setSubjects(subs);
      }
      
      // 2. Fetch sections for the classLevel
      const sectionsRes = await api.get(`/students/sections?classLevel=${classLevelId}`);
      if (sectionsRes.data.success) {
        setSections(sectionsRes.data.data.sections || []);
      }

      // 3. Fetch students of this classLevel for single student selection
      const studRes = await api.get('/students', {
        params: { classLevel: classLevelId, limit: 300 }
      });
      if (studRes.data.success) {
        const raw = studRes.data.data;
        let list = Array.isArray(raw) ? raw : (raw?.students || []);
        if (list.length === 0) {
          const allRes = await api.get('/students', { params: { limit: 500 } });
          const allRaw = allRes.data?.data;
          list = Array.isArray(allRaw) ? allRaw : (allRaw?.students || []);
        }
        list.sort((a, b) => getNumericRoll(a.currentEnrollment?.rollNumber || a.roll) - getNumericRoll(b.currentEnrollment?.rollNumber || b.roll));
        setClassStudentsList(list);
      }
    } catch (error) {
      console.error('Failed to fetch subjects/sections for mark entry', error);
    }
  };

  const loadClassStudents = async (examObj) => {
    const target = examObj || selectedExam;
    if (!target) return;
    const classId = target.classLevel?._id || (typeof target.classLevel === 'string' ? target.classLevel : null);
    try {
      const params = { limit: 300 };
      if (classId) params.classLevel = classId;
      const res = await api.get('/students', { params });
      if (res.data?.success) {
        const raw = res.data.data;
        let list = Array.isArray(raw) ? raw : (raw?.students || []);
        if (list.length === 0 && classId) {
          const allRes = await api.get('/students', { params: { limit: 500 } });
          const allRaw = allRes.data?.data;
          list = Array.isArray(allRaw) ? allRaw : (allRaw?.students || []);
        }
        list.sort((a, b) => getNumericRoll(a.currentEnrollment?.rollNumber || a.roll) - getNumericRoll(b.currentEnrollment?.rollNumber || b.roll));
        setClassStudentsList(list);
      }
    } catch (e) {
      console.warn('Failed to load class students:', e);
    }
  };

  // Fetch single student results across all subjects
  const fetchSingleStudentResult = async (targetId) => {
    const rawId = targetId || studentSearchId;
    const idToSearch = parseBnToEnNumber(rawId);
    if (!idToSearch || !String(idToSearch).trim()) {
      setToast({ type: 'error', message: 'অনুগ্রহ করে শিক্ষার্থীর আইডি লিখুন বা নির্বাচন করুন' });
      return;
    }
    setLoadingSingleStudent(true);
    setSelectedStudentResult(null);
    try {
      const res = await api.get(`/exams/student-results/${encodeURIComponent(String(idToSearch).trim())}`, {
        params: { examId: selectedExam?._id }
      });
      if (res.data.success) {
        setSelectedStudentResult(res.data.data);
      }
    } catch (err) {
      console.error('Failed to load student result', err);
      const errMsg = err.response?.data?.message || 'শিক্ষার্থীর ফলাফল পাওয়া যায়নি';
      setToast({ type: 'error', message: errMsg });
    } finally {
      setLoadingSingleStudent(false);
    }
  };

  // Load single subject result data for all students
  const loadSubjectResultData = async (subId, sec) => {
    const subjectId = subId !== undefined ? subId : subjectViewSubId;
    const section = sec !== undefined ? sec : subjectViewSection;
    if (!subjectId) {
      setToast({ type: 'error', message: 'অনুগ্রহ করে বিষয় নির্বাচন করুন' });
      return;
    }
    setLoadingSubjectView(true);
    try {
      const params = { exam: selectedExam?._id, subject: subjectId };
      const res = await api.get('/exams/marks', { params });
      if (res.data.success) {
        let marks = res.data.data.marks || [];
        if (section && section !== 'all') {
          marks = marks.filter(m => {
            const enroll = m.student?.currentEnrollment;
            const secVal = typeof enroll?.section === 'object' ? (enroll?.section?.name || enroll?.section?._id) : (enroll?.section || m.student?.section);
            return String(secVal || '') === String(section);
          });
        }
        setSubjectViewMarks(marks);
        const allIds = new Set(marks.map(m => String(m.student?._id || m._id)));
        setSelectedStudentCheckboxes(allIds);

        // Fallback: derive subjects from marks if subjects array is empty
        if (subjects.length === 0 && marks.length > 0) {
          const subMap = {};
          marks.forEach(m => {
            if (m.subject && typeof m.subject === 'object' && m.subject._id) {
              subMap[m.subject._id] = m.subject;
            }
          });
          const extracted = Object.values(subMap);
          if (extracted.length > 0) setSubjects(extracted);
        }
      }
    } catch (err) {
      console.error('Failed to load subject marks', err);
      setToast({ type: 'error', message: 'বিষয়ের ফলাফল লোড করতে সমস্যা হয়েছে' });
    } finally {
      setLoadingSubjectView(false);
    }
  };

  // Toggle selection for tickmark print preview
  const handleToggleSelectAll = (filteredList) => {
    const allFilteredIds = filteredList.map(m => String(m.student?._id || m._id));
    const allSelected = allFilteredIds.length > 0 && allFilteredIds.every(id => selectedStudentCheckboxes.has(id));
    const updated = new Set(selectedStudentCheckboxes);
    if (allSelected) {
      allFilteredIds.forEach(id => updated.delete(id));
    } else {
      allFilteredIds.forEach(id => updated.add(id));
    }
    setSelectedStudentCheckboxes(updated);
  };

  const handleToggleStudent = (studentId) => {
    const updated = new Set(selectedStudentCheckboxes);
    const sId = String(studentId);
    if (updated.has(sId)) {
      updated.delete(sId);
    } else {
      updated.add(sId);
    }
    setSelectedStudentCheckboxes(updated);
  };

  // Print Single Student Marksheet
  const handlePrintSingleStudentMarksheet = () => {
    if (!selectedStudentResult || !selectedStudentResult.results || selectedStudentResult.results.length === 0) {
      setToast({ type: 'error', message: 'প্রিন্ট করার মতো কোনো ফলাফল নেই' });
      return;
    }
    const student = selectedStudentResult.student || {};
    const examRes = selectedStudentResult.results[0] || {};
    const dateStr = new Date().toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' });

    // Sanitize branch & department to avoid showing raw database UUIDs
    const cleanBranch = (student.branch && !/^[0-9a-fA-F-]{20,40}$/.test(student.branch)) ? student.branch : '';
    const deptText = student.department || '';
    let branchDeptLabel = '—';
    if (cleanBranch && deptText) {
      branchDeptLabel = `${cleanBranch} (${deptText})`;
    } else if (cleanBranch) {
      branchDeptLabel = cleanBranch;
    } else if (deptText) {
      branchDeptLabel = deptText;
    }

    const htmlContent = `
<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <title>একাডেমিক ফলাফল ও নম্বরপত্র — ${student.name || ''}</title>
  ${getMadrasahPrintStyles('portrait')}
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
      ${getMadrasahHeaderHtml({
        title: 'একাডেমিক ফলাফল ও নম্বরপত্র (Student Marksheet)',
        orientation: 'portrait',
        metaLeft: '<strong>পরীক্ষা:</strong> ' + (examRes.examName || selectedExam?.name || ''),
        metaRight: '<strong>তারিখ:</strong> ' + dateStr
      })}

      <div class="student-badge-card">
        <div class="student-info-grid">
          <div><strong>শিক্ষার্থীর নাম:</strong> ${student.name || '—'}</div>
          <div><strong>শিক্ষার্থী আইডি:</strong> ${student.studentId || '—'}</div>
          <div><strong>শ্রেণি:</strong> ${student.className || selectedExam?.classLevel?.name || '—'}</div>
          <div><strong>রোল নম্বর:</strong> ${student.rollNumber || '—'}</div>
          <div><strong>শাখা / বিভাগ:</strong> ${branchDeptLabel}</div>
          <div><strong>সেকশন:</strong> ${student.section || '—'}</div>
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
          ${(examRes.subjects || []).map((s, idx) => `
            <tr>
              <td class="text-center">${idx + 1}</td>
              <td class="font-bold">${s.subjectName}</td>
              <td class="text-center">${s.subjectCode || '—'}</td>
              <td class="text-center">${s.totalMarks}</td>
              <td class="text-center font-bold" style="color: #0f766e;">${s.marksObtained}</td>
              <td class="text-center">${s.percentage}%</td>
              <td class="text-center font-bold">${s.grade}</td>
              <td class="text-center">${(s.gradePoint ?? 0).toFixed(1)}</td>
              <td class="text-center font-bold" style="color: ${s.isPassed ? '#059669' : '#dc2626'};">${s.isPassed ? 'উত্তীর্ণ' : 'অনুত্তীর্ণ'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div class="summary-box">
        <div class="summary-item">
          <div class="summary-item-label">মোট পূর্ণমান</div>
          <div class="summary-item-val">${examRes.totalMaxMarks}</div>
        </div>
        <div class="summary-item">
          <div class="summary-item-label">প্রাপ্ত নম্বর</div>
          <div class="summary-item-val">${examRes.totalObtained}</div>
        </div>
        <div class="summary-item">
          <div class="summary-item-label">শতকরা (%)</div>
          <div class="summary-item-val">${examRes.overallPercentage}%</div>
        </div>
        <div class="summary-item">
          <div class="summary-item-label">চূড়ান্ত গ্রেড</div>
          <div class="summary-item-val" style="color: ${examRes.overallGrade === 'F' ? '#dc2626' : '#059669'};">${examRes.overallGrade}</div>
        </div>
        <div class="summary-item">
          <div class="summary-item-label">জিপিএ (GPA)</div>
          <div class="summary-item-val">${(examRes.gpa ?? 0).toFixed(2)}</div>
        </div>
        <div class="summary-item">
          <div class="summary-item-label">মেধা স্থান</div>
          <div class="summary-item-val">${examRes.position ? examRes.position + ' তম' : '—'}</div>
        </div>
      </div>

      ${getMadrasahFooterSignaturesHtml(selectedSignatureRoles)}
    </div>
  </div>
  <script>
    window.addEventListener('DOMContentLoaded', () => {
      setTimeout(() => { window.print(); }, 400);
    });
  </script>
</body>
</html>
    `;
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(htmlContent);
      printWindow.document.close();
    }
  };

  // Reusable Detailed Student Result View Component
  const renderStudentDetailedResultCard = (resData) => {
    if (!resData || !resData.results || resData.results.length === 0) {
      return (
        <div className="card empty-state">
          <AlertCircle size={48} style={{ opacity: 0.3, color: 'var(--warning)' }} />
          <div className="empty-state-title mt-16">এই পরীক্ষার জন্য কোনো ফলাফল পাওয়া যায়নি</div>
          <p className="text-muted text-sm mt-8">এখনও এই পরীক্ষার কোনো বিষয়ের নম্বর এন্ট্রি বা প্রকাশ করা হয়নি।</p>
        </div>
      );
    }

    const st = resData.student || {};
    const examRes = resData.results[0] || {};
    const cumulative = resData.annualCumulative;

    return (
      <div className="animate-slide-up">
        {/* Student Header Card */}
        <div className="card mb-20" style={{
          padding: '20px',
          background: 'linear-gradient(135deg, rgba(15, 118, 110, 0.08) 0%, rgba(13, 148, 136, 0.12) 100%)',
          border: '1px solid rgba(15, 118, 110, 0.25)',
          borderRadius: '14px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '56px', height: '56px', borderRadius: '50%',
                background: 'var(--primary, #0f766e)', color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.4rem', fontWeight: 700, overflow: 'hidden'
              }}>
                {st.avatar ? (
                  <img src={st.avatar} alt={st.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  st.name ? st.name.charAt(0) : 'S'
                )}
              </div>
              <div>
                <h2 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {st.name}
                </h2>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '6px', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  <span><strong>আইডি:</strong> {st.studentId || '—'}</span>
                  <span>•</span>
                  <span><strong>শ্রেণি:</strong> {st.className || selectedExam?.classLevel?.name || '—'}</span>
                  <span>•</span>
                  <span><strong>রোল:</strong> {st.rollNumber || '—'}</span>
                  {st.section && <span>• <strong>সেকশন:</strong> {st.section}</span>}
                  {st.branch && !/^[0-9a-fA-F-]{20,40}$/.test(st.branch) && <span>• <strong>শাখা:</strong> {st.branch}</span>}
                  {st.department && <span>• <strong>বিভাগ:</strong> {st.department}</span>}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-secondary no-print"
                onClick={handlePrintSingleStudentMarksheet}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <Printer size={16} />
                <span>মার্কশিট প্রিন্ট / ডাউনলোড</span>
              </button>
              <div style={{
                padding: '8px 14px', borderRadius: '10px',
                background: examRes.isPassed ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                color: examRes.isPassed ? '#059669' : '#dc2626',
                fontWeight: 700, fontSize: '0.95rem', textAlign: 'center'
              }}>
                {examRes.isPassed ? '✓ উত্তীর্ণ (PASSED)' : '✗ অনুত্তীর্ণ (FAILED)'}
              </div>
              {examRes.position && (
                <div style={{
                  padding: '8px 14px', borderRadius: '10px',
                  background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                  color: '#b45309', fontWeight: 800, fontSize: '1rem',
                  boxShadow: '0 2px 8px rgba(245, 158, 11, 0.2)'
                }}>
                  🥇 {examRes.position} তম স্থান
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-4 mb-20" style={{ gap: '12px' }}>
          <div className="card text-center" style={{ padding: '14px' }}>
            <div className="text-muted text-xs">মোট প্রাপ্ত নম্বর</div>
            <div className="font-bold text-lg" style={{ color: 'var(--primary, #0f766e)' }}>
              {examRes.totalObtained} / {examRes.totalMaxMarks}
            </div>
          </div>
          <div className="card text-center" style={{ padding: '14px' }}>
            <div className="text-muted text-xs">সার্বিক শতকরা হার</div>
            <div className="font-bold text-lg" style={{ color: '#0284c7' }}>
              {examRes.overallPercentage}%
            </div>
          </div>
          <div className="card text-center" style={{ padding: '14px' }}>
            <div className="text-muted text-xs">চূড়ান্ত গ্রেড</div>
            <div className="font-bold text-lg" style={{ color: examRes.overallGrade === 'F' ? '#dc2626' : '#059669' }}>
              {examRes.overallGrade}
            </div>
          </div>
          <div className="card text-center" style={{ padding: '14px' }}>
            <div className="text-muted text-xs">জিপিএ (GPA)</div>
            <div className="font-bold text-lg" style={{ color: '#7c3aed' }}>
              {(examRes.gpa ?? 0).toFixed(2)}
            </div>
          </div>
        </div>

        {/* Subject Marksheet Table */}
        <div className="card table-container" style={{ padding: 0 }}>
          <>

          <div className="mobile-cards exam-subject-result-cards" style={{ padding: 0 }}>
            {examRes.subjects.map((sub, idx) => (
              <div key={sub.markId || idx} className="mobile-card-item">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '6px' }}>
                  <div style={{ minWidth: 0 }}>
                    <h4 className="mobile-card-name">{sub.subjectName}</h4>
                    <div className="mobile-card-sub">কোড: {sub.subjectCode || '—'}</div>
                  </div>
                  <span className={`badge ${sub.isPassed ? 'badge-active' : 'badge-danger'}`} style={{ fontSize: '0.7rem', padding: '2px 8px', flexShrink: 0 }}>
                    {sub.isPassed ? 'উত্তীর্ণ' : 'অনুত্তীর্ণ'}
                  </span>
                </div>
                <div className="mobile-info-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                  <div><span className="lbl">প্রাপ্ত / পূর্ণমান</span><span className="val">{(sub.marksObtained !== null && typeof sub.marksObtained === 'object') ? sub.marksObtained.marksObtained : sub.marksObtained} / {sub.totalMarks}</span></div>
                  <div><span className="lbl">শতকরা</span><span className="val">{sub.percentage}%</span></div>
                  <div><span className="lbl">গ্রেড / জিপিএ</span><span className="val">{sub.grade} / {(sub.gradePoint ?? 0).toFixed(1)}</span></div>
                </div>
              </div>
            ))}
          </div>
<div className="desktop-table-view">
<table className="table">
            <thead>
              <tr>
                <th style={{ width: '50px', textAlign: 'center' }}>ক্রমিক</th>
                <th>বিষয়ের নাম</th>
                <th style={{ width: '90px', textAlign: 'center' }}>কোড</th>
                <th style={{ width: '100px', textAlign: 'center' }}>পূর্ণমান</th>
                <th style={{ width: '120px', textAlign: 'center' }}>প্রাপ্ত নম্বর</th>
                <th style={{ width: '90px', textAlign: 'center' }}>শতকরা</th>
                <th style={{ width: '90px', textAlign: 'center' }}>গ্রেড</th>
                <th style={{ width: '90px', textAlign: 'center' }}>জিপিএ</th>
                <th style={{ width: '110px', textAlign: 'center' }}>ফলাফল</th>
              </tr>
            </thead>
            <tbody>
              {examRes.subjects.map((sub, idx) => (
                <tr key={sub.markId || idx}>
                  <td style={{ textAlign: 'center', fontFamily: 'Inter' }}>{idx + 1}</td>
                  <td className="font-semibold">{sub.subjectName}</td>
                  <td style={{ textAlign: 'center', fontFamily: 'Inter', fontSize: '0.85rem' }}>{sub.subjectCode || '—'}</td>
                  <td style={{ textAlign: 'center', fontFamily: 'Inter' }}>{sub.totalMarks}</td>
                  <td style={{ textAlign: 'center', fontFamily: 'Inter', fontWeight: 700, color: 'var(--primary, #0f766e)', fontSize: '1rem' }}>
                    {(sub.marksObtained !== null && typeof sub.marksObtained === 'object') ? sub.marksObtained.marksObtained : sub.marksObtained}
                  </td>
                  <td style={{ textAlign: 'center', fontFamily: 'Inter', fontWeight: 600 }}>{sub.percentage}%</td>
                  <td style={{ textAlign: 'center' }}>
                    <span className={`badge ${getGradeBadgeClass(sub.grade)}`} style={{ minWidth: '40px', justifyContent: 'center' }}>
                      {sub.grade}
                    </span>
                  </td>
                  <td style={{ textAlign: 'center', fontFamily: 'Inter', fontWeight: 600 }}>
                    {(sub.gradePoint ?? 0).toFixed(1)}
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <span className={`badge ${sub.isPassed ? 'badge-active' : 'badge-danger'}`}>
                      {sub.isPassed ? 'উত্তীর্ণ' : 'অনুত্তীর্ণ'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
</div>
</>
        </div>

        {/* Annual Cumulative Card if available */}
        {cumulative && (
          <div className="card mt-20" style={{ padding: '16px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '10px', color: 'var(--text-primary)' }}>
              🏆 বার্ষিক সমন্বিত সারসংক্ষেপ (Cumulative Summary)
            </h3>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', fontSize: '0.85rem' }}>
              <div><strong>১ম সাময়িক:</strong> {cumulative.term1?.obtained || 0} / {cumulative.term1?.max || 0}</div>
              <div><strong>২য় সাময়িক:</strong> {cumulative.term2?.obtained || 0} / {cumulative.term2?.max || 0}</div>
              <div><strong>৩য় সাময়িক:</strong> {cumulative.term3?.obtained || 0} / {cumulative.term3?.max || 0}</div>
              <div><strong>সর্বমোট:</strong> {cumulative.grandTotalObtained} / {cumulative.grandTotalMaxMarks} ({cumulative.overallPercentage}%)</div>
              <div><strong>বার্ষিক মেধা স্থান:</strong> <span style={{ color: '#b45309', fontWeight: 700 }}>{cumulative.rankText}</span></div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Print Subject Result Sheet with Tickmarks
  const handlePrintSubjectResult = (filteredMarks) => {
    const listToPrint = (filteredMarks || subjectViewMarks).filter(m => selectedStudentCheckboxes.has(String(m.student?._id || m._id)));
    if (listToPrint.length === 0) {
      setToast({ type: 'error', message: 'প্রিন্ট করার জন্য অন্তত একজন শিক্ষার্থী নির্বাচন (টিকমার্ক) করুন' });
      return;
    }
    const currentSub = subjects.find(s => s._id === subjectViewSubId);
    const subName = currentSub?.name || 'বিষয়';
    const subMax = Number(currentSub?.totalMarks) || 100;
    const dateStr = new Date().toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' });

    const appearedCount = listToPrint.length;
    const passedCount = listToPrint.filter(m => {
      const marks = Number(m.marksObtained) || 0;
      const pct = subMax > 0 ? (marks / subMax) * 100 : marks;
      return pct >= 33;
    }).length;
    const passRate = appearedCount > 0 ? Math.round((passedCount / appearedCount) * 100) : 0;

    const htmlContent = `
<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <title>বিষয়ভিত্তিক ফলাফল — ${subName}</title>
  ${getMadrasahPrintStyles('portrait')}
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
      ${getMadrasahHeaderHtml({
        title: 'বিষয়ভিত্তিক ফলাফল বিবরণী — ' + subName,
        orientation: 'portrait',
        metaLeft: '<strong>শ্রেণি:</strong> ' + (selectedExam?.classLevel?.name || '') + ' | <strong>পূর্ণমান:</strong> ' + subMax + ' | <strong>পরীক্ষা:</strong> ' + (selectedExam?.name || ''),
        metaRight: '<strong>তারিখ:</strong> ' + dateStr
      })}

      <div class="stats-strip">
        <div><strong>মোট পরীক্ষার্থী:</strong> ${appearedCount} জন</div>
        <div><strong>উত্তীর্ণ:</strong> ${passedCount} জন</div>
        <div><strong>অনুত্তীর্ণ:</strong> ${appearedCount - passedCount} জন</div>
        <div><strong>পাসের হার:</strong> ${passRate}%</div>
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
          ${listToPrint.map((m, idx) => {
            const marks = Number(m.marksObtained) || 0;
            const pct = subMax > 0 ? Math.round((marks / subMax) * 100) : marks;
            const grade = calculateGrade(marks, subMax);
            const isPass = pct >= 33;
            const stName = m.student?.fullName || m.student?.user?.fullName || `${m.student?.user?.firstName || ''} ${m.student?.user?.lastName || ''}`.trim() || '—';
            const roll = m.student?.currentEnrollment?.rollNumber || m.student?.roll || '—';
            const sId = m.student?.studentId || '—';
            const sec = typeof m.student?.currentEnrollment?.section === 'object' ? (m.student?.currentEnrollment?.section?.name || m.student?.currentEnrollment?.section?._id) : (m.student?.currentEnrollment?.section || '—');
            return `
              <tr>
                <td class="text-center">${idx + 1}</td>
                <td class="text-center font-bold">${roll}</td>
                <td class="font-bold">${stName}</td>
                <td class="text-center">${sId}</td>
                <td class="text-center">${sec}</td>
                <td class="text-center font-bold" style="color: #0f766e;">${marks} / ${subMax}</td>
                <td class="text-center font-bold">${pct}%</td>
                <td class="text-center font-bold">${grade}</td>
                <td class="text-center font-bold" style="color: ${isPass ? '#059669' : '#dc2626'};">${isPass ? 'উত্তীর্ণ' : 'অনুত্তীর্ণ'}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>

      ${getMadrasahFooterSignaturesHtml(selectedSignatureRoles)}
    </div>
  </div>
  <script>
    window.addEventListener('DOMContentLoaded', () => {
      setTimeout(() => { window.print(); }, 400);
    });
  </script>
</body>
</html>
    `;
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(htmlContent);
      printWindow.document.close();
    }
  };

  // Print Mark Entry Sheet (When viewing/entering marks in Mark Entry tab)
  const handlePrintMarkEntrySheet = () => {
    if (!students || students.length === 0) {
      setToast({ type: 'error', message: 'প্রিন্ট করার জন্য অনুগ্রহ করে বিষয় ও সেকশন নির্বাচন করে "লোড করুন" বাটনে ক্লিক করুন।' });
      return;
    }

    const currentSub = subjects.find(s => s._id === selectedSubject);
    const isAllSubjects = selectedSubject === 'all';
    const subName = isAllSubjects ? 'সকল বিষয়' : (currentSub?.name || 'বিষয়');
    const subMax = isAllSubjects ? 100 : (Number(currentSub?.totalMarks) || 100);
    const dateStr = new Date().toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' });
    const secLabel = selectedSection === 'all' ? 'সকল সেকশন' : `সেকশন ${selectedSection}`;

    const appearedCount = students.filter(s => {
      const val = marksData[s._id];
      return val !== undefined && val !== '' && !isNaN(val);
    }).length;

    const passedCount = students.filter(s => {
      const val = marksData[s._id];
      if (val === undefined || val === '' || isNaN(val)) return false;
      const pct = subMax > 0 ? (Number(val) / subMax) * 100 : Number(val);
      return pct >= 33;
    }).length;

    const passRate = appearedCount > 0 ? Math.round((passedCount / appearedCount) * 100) : 0;
    const sortedStudents = [...students].sort((a, b) => getNumericRoll(a.currentEnrollment?.rollNumber || a.roll) - getNumericRoll(b.currentEnrollment?.rollNumber || b.roll));

    const htmlContent = `
<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <title>নম্বর বিবরণী শিট — ${subName} (${selectedExam?.name || ''})</title>
  ${getMadrasahPrintStyles('portrait')}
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
      ${getMadrasahHeaderHtml({
        title: 'নম্বর বিবরণী শিট (Mark Sheet) — ' + subName,
        orientation: 'portrait',
        metaLeft: '<strong>পরীক্ষা:</strong> ' + (selectedExam?.name || '') + ' | <strong>শ্রেণি:</strong> ' + (selectedExam?.classLevel?.name || '') + ' | <strong>' + (!isAllSubjects ? 'পূর্ণমান: ' + subMax + ' | ' : '') + 'সেকশন:</strong> ' + secLabel,
        metaRight: '<strong>তারিখ:</strong> ' + dateStr
      })}

      ${!isAllSubjects ? `
        <div class="stats-strip">
          <div><strong>মোট শিক্ষার্থী:</strong> ${students.length} জন</div>
          <div><strong>পরীক্ষার্থী (উপস্থিত):</strong> ${appearedCount} জন</div>
          <div><strong>উত্তীর্ণ:</strong> ${passedCount} জন</div>
          <div><strong>অনুত্তীর্ণ / অনুপস্থিত:</strong> ${students.length - passedCount} জন</div>
          <div><strong>পাসের হার:</strong> ${passRate}%</div>
        </div>
      ` : ''}

      <table class="compact-table">
        <thead>
          <tr>
            <th style="width: 36px;">ক্রমিক</th>
            <th style="width: 50px;">রোল</th>
            <th>শিক্ষার্থীর নাম</th>
            <th style="width: 80px;">আইডি</th>
            <th style="width: 60px;">সেকশন</th>
            ${isAllSubjects ? `
              <th>বিষয়ভিত্তিক নম্বর ও গ্রেড</th>
            ` : `
              <th style="width: 85px;">প্রাপ্ত নম্বর</th>
              <th style="width: 55px;">শতকরা</th>
              <th style="width: 50px;">গ্রেড</th>
              <th style="width: 65px;">ফলাফল</th>
            `}
          </tr>
        </thead>
        <tbody>
          ${sortedStudents.map((student, idx) => {
            const studentId = student._id;
            const roll = student.currentEnrollment?.rollNumber || student.roll || '—';
            const studentName = student.user?.fullName || `${student.user?.firstName || ''} ${student.user?.lastName || ''}`.trim() || '—';
            const sId = student.studentId || '—';
            const sec = typeof student.currentEnrollment?.section === 'object' ? (student.currentEnrollment?.section?.name || student.currentEnrollment?.section?._id) : (student.currentEnrollment?.section || student.section || selectedSection);

            if (isAllSubjects) {
              const studentMarksList = Array.isArray(marksData[studentId]) ? marksData[studentId] : [];
              const marksStr = studentMarksList.length > 0 
                ? studentMarksList.map(m => m.subjectName + ': ' + m.marksObtained + ' (' + m.grade + ')').join(' | ') 
                : 'কোনো নম্বর পাওয়া যায়নি';
              return `
                <tr>
                  <td class="text-center">${idx + 1}</td>
                  <td class="text-center font-bold">${roll}</td>
                  <td class="font-bold">${studentName}</td>
                  <td class="text-center">${sId}</td>
                  <td class="text-center">${sec}</td>
                  <td style="font-size: 10px;">${marksStr}</td>
                </tr>
              `;
            }

            const rawMarks = marksData[studentId];
            const hasMarks = rawMarks !== undefined && rawMarks !== '' && !isNaN(rawMarks);
            const marks = hasMarks ? Number(rawMarks) : null;
            const pct = hasMarks ? (subMax > 0 ? Math.round((marks / subMax) * 100) : marks) : null;
            const grade = hasMarks ? calculateGrade(marks, subMax) : '—';
            const isPass = hasMarks ? pct >= 33 : false;

            return `
              <tr>
                <td class="text-center">${idx + 1}</td>
                <td class="text-center font-bold">${roll}</td>
                <td class="font-bold">${studentName}</td>
                <td class="text-center">${sId}</td>
                <td class="text-center">${sec}</td>
                <td class="text-center font-bold" style="color: #0f766e;">${hasMarks ? marks + ' / ' + subMax : '—'}</td>
                <td class="text-center font-bold">${hasMarks ? pct + '%' : '—'}</td>
                <td class="text-center font-bold">${grade}</td>
                <td class="text-center font-bold" style="color: ${!hasMarks ? '#64748b' : isPass ? '#059669' : '#dc2626'};">
                  ${!hasMarks ? 'অনুপস্থিত' : isPass ? 'উত্তীর্ণ' : 'অনুত্তীর্ণ'}
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>

      ${getMadrasahFooterSignaturesHtml(selectedSignatureRoles)}
    </div>
  </div>
  <script>
    window.addEventListener('DOMContentLoaded', () => {
      setTimeout(() => { window.print(); }, 400);
    });
  </script>
</body>
</html>
    `;

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(htmlContent);
      printWindow.document.close();
    }
  };

  // Fetch students list for mark entry
  const loadStudentsForMarks = async () => {
    if (!selectedSubject || !selectedSection) {
      setToast({ type: 'error', message: 'অনুগ্রহ করে বিষয় এবং সেকশন নির্বাচন করুন' });
      return;
    }
    setLoadingStudents(true);
    try {
      // 1. Get students enrolled in selected class & section
      const params = { classLevel: selectedExam.classLevel._id, limit: 100 };
      if (selectedSection !== 'all') {
        params.section = selectedSection;
      }
      const studentsRes = await api.get('/students', { params });
      const studentList = studentsRes.data.data || [];
      
      // Sort students by roll number (ascending)
      studentList.sort((a, b) => {
        const rollA = getNumericRoll(a.currentEnrollment?.rollNumber || a.roll);
        const rollB = getNumericRoll(b.currentEnrollment?.rollNumber || b.roll);
        return rollA - rollB;
      });
      
      setStudents(studentList);

      // 2. Load existing marks for this exam
      const marksParams = { exam: selectedExam._id };
      if (selectedSubject !== 'all') {
        marksParams.subject = selectedSubject;
      }
      const marksRes = await api.get('/exams/marks', { params: marksParams });
      const existingMarks = marksRes.data.data.marks || [];

      if (selectedSubject === 'all') {
        // Group existing marks by studentId
        const marksByStudent = {};
        studentList.forEach(s => {
          marksByStudent[s._id] = [];
        });
        existingMarks.forEach(record => {
          const sId = typeof record.student === 'object' ? record.student?._id : record.student;
          if (sId && marksByStudent[sId]) {
            marksByStudent[sId].push({
              subjectName: record.subject?.name || 'অজানা বিষয়',
              marksObtained: record.marksObtained,
              grade: record.grade
            });
          }
        });
        setMarksData(marksByStudent);
      } else {
        // Map existing marks to marksData state
        const initialMarks = {};
        studentList.forEach(s => {
          initialMarks[s._id] = '';
        });
        existingMarks.forEach(record => {
          const sId = typeof record.student === 'object' ? record.student?._id : record.student;
          if (sId) {
            initialMarks[sId] = record.marksObtained ?? '';
          }
        });
        setMarksData(initialMarks);
      }
    } catch (error) {
      console.error('Failed to load students for marks entry', error);
      setToast({ type: 'error', message: 'শিক্ষার্থী তালিকা লোড করতে সমস্যা হয়েছে' });
    } finally {
      setLoadingStudents(false);
    }
  };

  // Load and calculate Merit List & Ranking (কে কততম হয়েছে)
  const loadMeritListData = async (targetSection = meritSection, examToUse = selectedExam) => {
    const activeExam = examToUse || selectedExam;
    if (!activeExam) return;
    const classLevelId = activeExam.classLevel?._id || (typeof activeExam.classLevel === 'string' ? activeExam.classLevel : null);

    setMeritLoading(true);
    try {
      if (isStudentOrGuardian) {
        const rankRes = await api.get(`/exams/${activeExam._id}/rankings`);
        if (rankRes.data.success && rankRes.data.data) {
          const { rankings = [], evaluatedSubjects = [] } = rankRes.data.data;
          setMeritSubjectsList(evaluatedSubjects);

          const filteredRankings = targetSection && targetSection !== 'all'
            ? rankings.filter(r => String(r.section || '') === String(targetSection))
            : rankings;

          const formattedList = filteredRankings.map((r, index) => {
            const studentObj = {
              _id: r.studentId,
              studentId: r.studentCode || r.studentId,
              user: {
                fullName: r.name,
                firstName: r.name,
              },
              currentEnrollment: {
                rollNumber: r.rollNumber,
                section: r.section,
              }
            };

            const studentMarksObj = {};
            if (r.subjectMarks) {
              Object.keys(r.subjectMarks).forEach(subId => {
                const subMark = r.subjectMarks[subId];
                const scoreVal = (subMark !== null && typeof subMark === 'object') ? subMark.marksObtained : subMark;
                const gradeVal = (subMark !== null && typeof subMark === 'object') ? (subMark.grade || calculateGrade(scoreVal)) : calculateGrade(scoreVal);
                studentMarksObj[subId] = {
                  marksObtained: (scoreVal !== null && scoreVal !== undefined && typeof scoreVal !== 'object') ? scoreVal : '',
                  grade: gradeVal || ''
                };
              });
            }

            const isPassed = r.isPassed !== undefined ? r.isPassed : (r.grade !== 'F' && !r.isIncomplete);
            const gpaVal = r.gpa || (isPassed && r.percentage >= 33 ? (r.percentage >= 80 ? '5.00' : r.percentage >= 70 ? '4.00' : r.percentage >= 60 ? '3.50' : r.percentage >= 50 ? '3.00' : r.percentage >= 40 ? '2.00' : '1.00') : '0.00');

            return {
              student: studentObj,
              studentMarksObj,
              totalObtained: r.totalObtained,
              totalFullMarks: r.totalMaxMarks,
              percentage: r.percentage,
              overallGrade: r.grade,
              gpa: gpaVal,
              isPassed,
              subjectsCountWithMarks: Object.keys(studentMarksObj).length,
              rankNum: r.rank || (index + 1),
              rankText: formatRank(r.rank || (index + 1)),
              roll: getNumericRoll(r.rollNumber)
            };
          });

          setMeritList(formattedList);
          return;
        }
      }

      // 1. Fetch all marks recorded for this exam
      const marksRes = await api.get('/exams/marks', { params: { exam: activeExam._id } });
      const marks = marksRes.data?.data?.marks || [];

      // 2. Fetch assigned subjects for this class
      let assignedSubs = [];
      if (classLevelId) {
        try {
          const subRes = await api.get(`/students/subjects?classLevel=${classLevelId}`);
          assignedSubs = subRes.data?.data?.subjects || [];
        } catch (subErr) {
          console.warn('Subject fetch warning:', subErr);
        }
      }
      if (activeExam.examCategory === 'monthly_test' && Array.isArray(activeExam.selectedSubjects) && activeExam.selectedSubjects.length > 0) {
        const allowed = activeExam.selectedSubjects.map(s => typeof s === 'object' ? String(s._id) : String(s));
        assignedSubs = assignedSubs.filter(s => allowed.includes(String(s._id)));
      }

      // Filter to subjects that have actual marks entered in this exam (Dynamic Subject Columns)
      let finalSubjects = assignedSubs.filter(sub => {
        return marks.some(m => {
          const sSubId = typeof m.subject === 'object' ? (m.subject?._id || m.subject?.id) : m.subject;
          return String(sSubId) === String(sub._id) && m.marksObtained !== null && m.marksObtained !== undefined && m.marksObtained !== '';
        });
      });

      // Fallback 1: If assignedSubs filtering yielded none, derive from mark entry subject records directly
      if (finalSubjects.length === 0 && marks.length > 0) {
        const subMap = {};
        marks.forEach(m => {
          const sId = typeof m.subject === 'object' ? (m.subject?._id || m.subject?.id) : m.subject;
          if (sId && m.marksObtained !== null && m.marksObtained !== undefined && m.marksObtained !== '') {
            const subName = typeof m.subject === 'object' ? (m.subject.name || m.subject.code) : 'বিষয়';
            const subCode = typeof m.subject === 'object' ? m.subject.code : '';
            const subTotal = typeof m.subject === 'object' ? (m.subject.totalMarks || m.totalMarks || 100) : (m.totalMarks || 100);
            subMap[String(sId)] = {
              _id: String(sId),
              name: subName,
              code: subCode,
              totalMarks: Number(subTotal) || 100
            };
          }
        });
        finalSubjects = Object.values(subMap);
      }

      // Fallback 2: If no marks entered yet, show assignedSubs so the columns always exist
      if (finalSubjects.length === 0 && assignedSubs.length > 0) {
        finalSubjects = assignedSubs;
      }

      setMeritSubjectsList(finalSubjects);

      // Total max marks of evaluated subjects
      const totalFullMarks = finalSubjects.reduce((sum, s) => sum + (Number(s.totalMarks) || 100), 0);

      // 3. Fetch all students in this class (filtered by section if selected)
      let studList = [];
      if (classLevelId) {
        try {
          const studParams = { classLevel: classLevelId, limit: 300 };
          if (targetSection && targetSection !== 'all') {
            studParams.section = targetSection;
          }
          const studRes = await api.get('/students', { params: studParams });
          studList = studRes.data?.data || [];
        } catch (studErr) {
          console.warn('Students fetch warning:', studErr);
        }
      }

      // If studList is still empty, derive students directly from marks
      if (studList.length === 0) {
        const studMap = {};
        marks.forEach(m => {
          if (m.student && typeof m.student === 'object' && m.student._id) {
            studMap[m.student._id] = m.student;
          }
        });
        studList = Object.values(studMap);
      }

      // Index marks by student ID & subject ID
      const marksByStudent = {};
      marks.forEach(m => {
        const sId = typeof m.student === 'object' ? (m.student?._id || m.student?.id) : m.student;
        const subId = typeof m.subject === 'object' ? (m.subject?._id || m.subject?.id) : m.subject;
        if (!sId || !subId) return;
        const strSId = String(sId);
        const strSubId = String(subId);
        if (!marksByStudent[strSId]) marksByStudent[strSId] = {};
        marksByStudent[strSId][strSubId] = {
          marksObtained: m.marksObtained,
          grade: m.grade
        };
      });

      // Compute merit statistics for each student
      const calculated = studList.map(st => {
        const studentMarksObj = marksByStudent[st._id] || {};
        let totalObtained = 0;
        let subjectsCountWithMarks = 0;
        let failedCount = 0;

        finalSubjects.forEach(sub => {
          const record = studentMarksObj[sub._id];
          if (record && record.marksObtained !== null && record.marksObtained !== undefined && record.marksObtained !== '') {
            const num = Number(record.marksObtained);
            totalObtained += num;
            subjectsCountWithMarks += 1;
            const subFullMarks = Number(sub.totalMarks) || 100;
            if (num < subFullMarks * 0.33) {
              failedCount += 1;
            }
          }
        });

        const percentage = totalFullMarks > 0 ? Number(((totalObtained / totalFullMarks) * 100).toFixed(1)) : 0;
        const isIncomplete = finalSubjects.length > 0 && subjectsCountWithMarks > 0 && subjectsCountWithMarks < finalSubjects.length;
        const isPassed = subjectsCountWithMarks > 0 && failedCount === 0 && !isIncomplete;
        const overallGrade = isPassed 
          ? calculateGrade(percentage) 
          : (failedCount > 0 ? 'F' : (isIncomplete ? calculateGrade(percentage) : (subjectsCountWithMarks > 0 ? 'F' : '—')));
        let gpaVal = '—';
        if (subjectsCountWithMarks > 0) {
          if (!isPassed || percentage < 33) {
            gpaVal = '0.00';
          } else if (percentage >= 80) {
            gpaVal = '5.00';
          } else if (percentage >= 70) {
            gpaVal = '4.00';
          } else if (percentage >= 60) {
            gpaVal = '3.50';
          } else if (percentage >= 50) {
            gpaVal = '3.00';
          } else if (percentage >= 40) {
            gpaVal = '2.00';
          } else {
            gpaVal = '1.00';
          }
        }

        return {
          student: st,
          studentMarksObj,
          totalObtained,
          totalFullMarks,
          subjectsCountWithMarks,
          failedCount,
          isIncomplete,
          percentage,
          isPassed,
          overallGrade,
          gpa: gpaVal,
          roll: getNumericRoll(st.currentEnrollment?.rollNumber || st.roll)
        };
      });

      // Sort: Students with marks first (by totalObtained desc, then roll)
      calculated.sort((a, b) => {
        if (a.subjectsCountWithMarks === 0 && b.subjectsCountWithMarks === 0) {
          return a.roll - b.roll;
        }
        if (a.subjectsCountWithMarks === 0) return 1;
        if (b.subjectsCountWithMarks === 0) return -1;

        if (a.failedCount === 0 && b.failedCount > 0) return -1;
        if (a.failedCount > 0 && b.failedCount === 0) return 1;

        if (b.totalObtained !== a.totalObtained) {
          return b.totalObtained - a.totalObtained;
        }
        return a.roll - b.roll;
      });

      // Assign Shared Bangla Ordinal Merit Rank using Dense Ranking (১ম, ২য়, ৩য়, ৪র্থ, ৫ম (যৌথ), ৬ষ্ঠ...)
      let currentRank = 0;
      let prevScore = null;

      const ranked = calculated.map((item) => {
        if (item.subjectsCountWithMarks === 0) {
          return { ...item, rankText: 'অনুপস্থিত / পরীক্ষা দেয়নি', rankNum: null };
        }
        if (prevScore !== null && item.totalObtained === prevScore) {
          // Keep same rankNum for tied score (Shared Rank)
        } else {
          currentRank += 1;
          prevScore = item.totalObtained;
        }
        const rankNum = currentRank;
        const isTie = calculated.filter(c => c.subjectsCountWithMarks > 0 && c.totalObtained === item.totalObtained).length > 1;

        let rankText = '';
        if (rankNum === 1) rankText = isTie ? '🥇 ১ম স্থান (যৌথ)' : '🥇 ১ম স্থান';
        else if (rankNum === 2) rankText = isTie ? '🥈 ২য় স্থান (যৌথ)' : '🥈 ২য় স্থান';
        else if (rankNum === 3) rankText = isTie ? '🥉 ৩য় স্থান (যৌথ)' : '🥉 ৩য় স্থান';
        else if (rankNum === 4) rankText = isTie ? '৪র্থ (যৌথ)' : '৪র্থ';
        else if (rankNum === 5) rankText = isTie ? '৫ম (যৌথ)' : '৫ম';
        else if (rankNum === 6) rankText = isTie ? '৬ষ্ঠ (যৌথ)' : '৬ষ্ঠ';
        else if (rankNum === 7) rankText = isTie ? '৭ম (যৌথ)' : '৭ম';
        else if (rankNum === 8) rankText = isTie ? '৮ম (যৌথ)' : '৮ম';
        else if (rankNum === 9) rankText = isTie ? '৯ম (যৌথ)' : '৯ম';
        else if (rankNum === 10) rankText = isTie ? '১০ম (যৌথ)' : '১০ম';
        else rankText = isTie ? `${rankNum}তম (যৌথ)` : `${rankNum}তম`;

        if (item.failedCount > 0) {
          rankText += ' (অনুত্তীর্ণ)';
        } else if (item.isIncomplete) {
          rankText += ' (অসম্পূর্ণ)';
        }

        return { ...item, rankNum, rankText };
      });

      setMeritList(ranked);
    } catch (err) {
      console.error('Error loading merit list:', err);
      const errMsg = err.response?.data?.message || err.message || 'মেধা তালিকা লোড করতে সমস্যা হয়েছে';
      setToast({ type: 'error', message: errMsg });
    } finally {
      setMeritLoading(false);
    }
  };

  // Dedicated Print Preview for Exam Merit List

  const loadAnnualCombinedRankings = async (classId, sec = 'all') => {
    if (!classId) return;
    setAnnualLoading(true);
    try {
      const params = { classLevel: classId };
      if (sec && sec !== 'all') params.section = sec;
      const res = await api.get('/exams/annual-rankings', { params });
      if (res.data.success) {
        setAnnualData(res.data.data);
      }
    } catch (err) {
      console.error('Failed to load annual rankings', err);
      setToast({ type: 'error', message: err.response?.data?.message || 'বার্ষিক মেধা তালিকা লোড করতে সমস্যা হয়েছে' });
    } finally {
      setAnnualLoading(false);
    }
  };

  const handlePrintAnnualMeritList = () => {
    if (!annualData || !annualData.rankings || annualData.rankings.length === 0) {
      setToast({ type: 'error', message: 'প্রিন্ট করার মতো কোনো মেধা তালিকা নেই' });
      return;
    }

    const printWin = window.open('', '_blank');
    if (!printWin) {
      alert('পপআপ ব্লক করা আছে! প্রিন্ট উইন্ডো ওপেন করতে ব্রাউজার পারমিশন দিন।');
      return;
    }

    const dateStr = new Date().toLocaleDateString('bn-BD', {
      day: 'numeric', month: 'long', year: 'numeric'
    });

    const htmlContent = `
<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <title>বার্ষিক সমন্বিত মেধা তালিকা - ${annualData.classLevel?.name || ''}</title>
  ${getMadrasahPrintStyles('landscape')}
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
      ${getMadrasahHeaderHtml({
        title: `চূড়ান্ত বার্ষিক সমন্বিত মেধা তালিকা — ${annualData.classLevel?.name || ''}`,
        orientation: 'landscape',
        metaLeft: `<strong>শ্রেণি:</strong> ${annualData.classLevel?.name || ''} | <strong>মোট পরীক্ষার্থী:</strong> ${annualData.rankings.length} জন`,
        metaRight: `<strong>তারিখ:</strong> ${dateStr}`
      })}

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
          ${annualData.rankings.map((st, idx) => `
            <tr>
              <td class="text-center font-bold" style="color: ${idx === 0 ? '#b45309' : idx === 1 ? '#0369a1' : idx === 2 ? '#b45309' : '#0f172a'};">${st.rankText}</td>
              <td class="text-center font-bold">${st.rollNumber || '—'}</td>
              <td class="font-bold">${st.name}</td>
              <td class="text-center">${st.studentCode}</td>
              <td class="text-center">${st.term1Obtained} / ${st.term1Max}</td>
              <td class="text-center">${st.term2Obtained} / ${st.term2Max}</td>
              <td class="text-center">${st.term3Obtained} / ${st.term3Max}</td>
              <td class="text-center font-bold" style="color: #0f766e;">${st.grandTotalObtained} / ${st.grandTotalMaxMarks}</td>
              <td class="text-center font-bold">${st.overallPercentage}%</td>
              <td class="text-center font-bold">${st.overallGrade}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      ${getMadrasahFooterSignaturesHtml(selectedSignatureRoles)}
    </div>
  </div>
  <script>
    window.addEventListener('DOMContentLoaded', () => {
      setTimeout(() => { window.print(); }, 400);
    });
  </script>
</body>
</html>
    `;

    printWin.document.open();
    printWin.document.write(htmlContent);
    printWin.document.close();
  };

  const getBnDayName = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return '';
    const days = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
    return days[d.getDay()];
  };

  const fetchRoutines = async (stream = routineStreamFilter, examId = routineExamFilter, classId = routineClassFilter, isExplicit = false) => {
    setRoutinesLoading(true);
    try {
      const params = {};
      if (stream && stream !== 'all') params.stream = stream;
      if (examId && examId !== 'all') params.exam = examId;
      if (classId && classId !== 'all') params.classLevel = classId;
      const res = await api.get('/exams/routines', { params });
      if (res.data.success) {
        setRoutines(res.data.data.routines || []);
      }
    } catch (err) {
      console.error('Failed to load routines', err);
      if (isExplicit) {
        setToast({ type: 'error', message: err.response?.data?.message || 'পরীক্ষার রুটিন লোড করতে সমস্যা হয়েছে' });
      }
    } finally {
      setRoutinesLoading(false);
    }
  };

  const loadStudentRoutine = async (isExplicit = false, childStudentId = null) => {
    setRoutinesLoading(true);
    try {
      const params = {};
      const target = childStudentId || selectedGuardianChildId;
      if (isGuardian && target) {
        params.studentId = target;
      }
      const res = await api.get('/exams/student-routine', { params });
      if (res.data.success) {
        setStudentRoutineData(res.data.data);
        setRoutines(res.data.data.routines || []);
      }
    } catch (err) {
      console.error('Failed to load student routine', err);
    } finally {
      setRoutinesLoading(false);
    }
  };

  const handleOpenRoutineModal = (routine = null) => {
    const targetClassId = routine?.classLevel || selectedExam?.classLevel?._id || (classes[0]?._id || '');
    if (targetClassId) {
      loadSubjectsForModal(targetClassId);
    }

    if (routine) {
      setEditingRoutineId(routine._id);
      setRoutineForm({
        title: routine.title || '',
        exam: routine.exam || '',
        examName: routine.examName || '',
        classLevel: routine.classLevel || '',
        className: routine.className || '',
        stream: routine.stream || 'noorani',
        status: routine.status || 'published',
        instructions: routine.instructions || '',
        schedule: Array.isArray(routine.schedule) && routine.schedule.length > 0 
          ? routine.schedule 
          : [{ date: '', day: '', subject: '', subjectName: '', startTime: 'সকাল ০৯:৩০', endTime: 'দুপুর ১২:৩০', roomNo: '১০১', totalMarks: 100 }]
      });
    } else {
      setEditingRoutineId(null);
      setRoutineForm({
        title: selectedExam ? `${selectedExam.name} — পরীক্ষার রুটিন` : 'পরীক্ষার রুটিন',
        exam: selectedExam?._id || (exams[0]?._id || ''),
        examName: selectedExam?.name || (exams[0]?.name || ''),
        classLevel: targetClassId,
        className: selectedExam?.classLevel?.name || (classes[0]?.name || ''),
        stream: 'noorani',
        status: 'published',
        instructions: 'পরীক্ষা শুরুর ১৫ মিনিট পূর্বে নিজ নিজ আসনে উপস্থিত থাকতে হবে। প্রবেশপত্র ও প্রয়োজনীয় শিক্ষা উপকরণ সাথে রাখতে হবে।',
        schedule: [
          { date: '', day: '', subject: '', subjectName: '', startTime: 'সকাল ০৯:৩০', endTime: 'দুপুর ১২:৩০', roomNo: '১০১', totalMarks: 100 }
        ]
      });
    }
    setIsRoutineModalOpen(true);
  };

  const handlePopulateAllClassSubjects = () => {
    if (!modalClassSubjects || modalClassSubjects.length === 0) {
      setToast({ type: 'error', message: 'নির্বাচিত শ্রেণির কোনো নির্ধারিত বিষয় পাওয়া যায়নি' });
      return;
    }
    const populated = modalClassSubjects.map(sub => ({
      date: '',
      day: '',
      subject: sub._id,
      subjectName: sub.name,
      startTime: 'সকাল ০৯:৩০',
      endTime: 'দুপুর ১২:৩০',
      roomNo: '১০১',
      totalMarks: Number(sub.totalMarks) || 100
    }));
    setRoutineForm(prev => ({
      ...prev,
      schedule: populated
    }));
    setToast({ type: 'success', message: `${modalClassSubjects.length}টি বিষয় সফলভাবে সময়সূচিতে যোগ করা হয়েছে!` });
  };

  const handleSaveRoutine = async (e) => {
    if (e) e.preventDefault();
    if (!routineForm.title.trim()) {
      setToast({ type: 'error', message: 'রুটিনের শিরোনাম আবশ্যক' });
      return;
    }

    setRoutineSubmitting(true);
    try {
      const payload = {
        ...routineForm,
        _id: editingRoutineId
      };
      const res = await api.post('/exams/routines', payload);
      if (res.data.success) {
        setToast({ type: 'success', message: res.data.message || 'রুটিন সফলভাবে সংরক্ষিত হয়েছে' });
        setIsRoutineModalOpen(false);
        fetchRoutines();
      }
    } catch (err) {
      console.error('Failed to save routine', err);
      setToast({ type: 'error', message: err.response?.data?.message || 'রুটিন সংরক্ষণ করতে সমস্যা হয়েছে' });
    } finally {
      setRoutineSubmitting(false);
    }
  };

  const handleDeleteRoutine = async (id) => {
    if (!window.confirm('আপনি কি নিশ্চিতভাবে এই পরীক্ষার রুটিনটি মুছে ফেলতে চান?')) return;
    try {
      const res = await api.delete(`/exams/routines/${id}`);
      if (res.data.success) {
        setToast({ type: 'success', message: 'রুটিন মুছে ফেলা হয়েছে' });
        setRoutines(prev => prev.filter(r => r._id !== id));
      }
    } catch (err) {
      console.error('Failed to delete routine', err);
      setToast({ type: 'error', message: err.response?.data?.message || 'রুটিন মুছতে ব্যর্থ হয়েছে' });
    }
  };

  const handleAddScheduleRow = () => {
    setRoutineForm(prev => ({
      ...prev,
      schedule: [
        ...prev.schedule,
        { date: '', day: '', subject: '', subjectName: '', startTime: 'সকাল ০৯:৩০', endTime: 'দুপুর ১২:৩০', roomNo: '১০১', totalMarks: 100 }
      ]
    }));
  };

  const handleRemoveScheduleRow = (index) => {
    setRoutineForm(prev => ({
      ...prev,
      schedule: prev.schedule.filter((_, idx) => idx !== index)
    }));
  };

  const handleScheduleRowChange = (index, field, value) => {
    setRoutineForm(prev => {
      const updated = [...prev.schedule];
      const row = { ...updated[index], [field]: value };
      if (field === 'date') {
        row.day = getBnDayName(value);
      }
      if (field === 'subject') {
        const foundSub = (modalClassSubjects && modalClassSubjects.find(s => s._id === value)) || subjects.find(s => s._id === value);
        if (foundSub) {
          row.subject = foundSub._id;
          row.subjectName = foundSub.name;
          row.totalMarks = Number(foundSub.totalMarks) || 100;
        } else {
          row.subject = value;
          row.subjectName = value;
        }
      }
      updated[index] = row;
      return { ...prev, schedule: updated };
    });
  };

  const handlePrintExamRoutine = (routine, printOptions = {}) => {
    if (!routine || !routine.schedule || routine.schedule.length === 0) {
      setToast({ type: 'error', message: 'প্রিন্ট করার মতো কোনো সময়সূচি নেই' });
      return;
    }
    const { docTitle, bodyHtml } = buildLegacyExamRoutineBodyHtml(routine, madrasahName);
    openRoutinePrintWindow({
      docTitle,
      bodyHtml,
      orientation: printOptions.orientation || 'portrait',
      copies: printOptions.copies || 1,
      includeHeader: printOptions.includeHeader !== false,
      fontScale: printOptions.fontScale || 1,
    });
  };


  const handlePrintMeritList = (targetOrientation = meritPrintOrientation, targetSignatureRoles = selectedSignatureRoles) => {
    const printWin = window.open('', '_blank');
    if (!printWin) {
      alert('পপআপ ব্লক করা আছে! প্রিন্ট উইন্ডো ওপেন করতে ব্রাউজার পারমিশন দিন।');
      return;
    }

    const examTitle = selectedExam?.name || 'পরীক্ষা';
    const classNameStr = selectedExam?.classLevel?.name || 'সকল শ্রেণি';
    const sectionNameStr = meritSection === 'all' ? 'সকল সেকশন' : `সেকশন ${meritSection}`;
    const reportDate = new Date().toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' });
    const isLandscape = targetOrientation === 'landscape';

    let rowsHtml = '';
    meritList.forEach((item, index) => {
      const student = item.student;
      const roll = student.currentEnrollment?.rollNumber || student.roll || '—';
      const name = student.user?.fullName || `${student.user?.firstName || ''} ${student.user?.lastName || ''}`.trim() || student.studentId || '—';
      const studentId = student.studentId || '—';

      const rankBg = item.rankNum === 1 ? '#fef3c7' : item.rankNum === 2 ? '#f1f5f9' : item.rankNum === 3 ? '#ffedd5' : 'transparent';
      const rankBadge = item.rankNum === 1 ? '🥇 ' : item.rankNum === 2 ? '🥈 ' : item.rankNum === 3 ? '🥉 ' : '';

      const subjectCellsHtml = meritSubjectsList.map(s => {
        const rawScore = item.studentMarksObj?.[String(s._id)]?.marksObtained;
        const score = (rawScore !== null && typeof rawScore === 'object') ? (rawScore.marksObtained ?? '') : (rawScore ?? '');
        const hasScore = score !== null && score !== undefined && score !== '';
        const subFullMarks = Number(s.totalMarks) || 100;
        const isSubFail = hasScore && Number(score) < subFullMarks * 0.33;
        return `<td class="col-subject" style="text-align: center; font-weight: 600; ${isSubFail ? 'color: #dc2626; background: rgba(239, 68, 68, 0.05);' : ''}">${hasScore ? score : '—'}</td>`;
      }).join('');

      rowsHtml += `
        <tr style="background-color: ${rankBg};">
          <td class="col-serial" style="text-align: center; font-weight: bold;">${toBnNumber(index + 1)}</td>
          <td class="col-student">
            <div class="student-name-text">${name}</div>
            <div class="student-meta-text">আইডি: ${studentId}</div>
          </td>
          <td class="col-roll" style="text-align: center; font-weight: bold;">${roll}</td>
          ${subjectCellsHtml}
          <td class="col-total" style="text-align: center; font-weight: bold; color: #0f766e;">
            ${item.subjectsCountWithMarks === 0 ? '—' : `${item.totalObtained} / ${item.totalFullMarks || 100}`}
          </td>
          <td class="col-rank" style="text-align: center; font-weight: bold;">${rankBadge}${item.rankText || '—'}</td>
          <td class="col-grade" style="text-align: center; font-weight: bold; color: ${item.overallGrade === 'F' ? '#dc2626' : '#059669'};">
            ${item.overallGrade}
          </td>
          <td class="col-gpa" style="text-align: center; font-weight: bold; color: ${item.overallGrade === 'F' ? '#dc2626' : '#0f766e'};">
            ${item.subjectsCountWithMarks === 0 ? '—' : (item.gpa || '0.00')}
          </td>
          <td class="col-percent" style="text-align: center; font-weight: 600;">${item.subjectsCountWithMarks === 0 ? '—' : `${item.percentage}%`}</td>
          <td class="col-status" style="text-align: center; font-weight: 600; color: ${item.subjectsCountWithMarks === 0 ? '#64748b' : (item.isIncomplete ? '#b45309' : (item.isPassed ? '#059669' : '#dc2626'))};">
            ${item.subjectsCountWithMarks === 0 ? 'অনুপস্থিত' : (item.isIncomplete ? 'অসম্পূর্ণ' : (item.isPassed ? 'উত্তীর্ণ' : 'অনুত্তীর্ণ'))}
          </td>
        </tr>
      `;
    });

    const subjectHeadersHtml = meritSubjectsList.map(s => `
      <th class="col-subject" style="text-align: center; line-height: 1.15;">
        <div class="sub-name-box">${s.name}</div>
        <div class="sub-mark-box">(${s.totalMarks || 100})</div>
      </th>
    `).join('');

    const html = `<!DOCTYPE html>
    <html lang="bn">
    <head>
      <meta charset="UTF-8">
      <title>${examTitle} - মেধা তালিকা ও ফলাফল</title>
      ${getMadrasahPrintStyles(targetOrientation)}
      <style id="dynamic-page-style">
        @page { 
          size: A4 ${targetOrientation}; 
          margin: ${isLandscape ? '6mm 8mm' : '8mm 10mm'} !important; 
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
          width: ${isLandscape ? '281mm' : '194mm'};
        }
        .print-page {
          position: relative;
          width: ${isLandscape ? '281mm' : '194mm'};
          max-width: 100%;
          height: calc(${isLandscape ? '210mm' : '297mm'} - ${isLandscape ? '12mm' : '16mm'});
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
    <body class="mode-${targetOrientation}">
      <!-- Sticky No-Print Control Bar -->
      <div class="no-print" style="position: sticky; top: 0; z-index: 9999; background: #0f172a; color: #fff; padding: 8px 16px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 4px 10px rgba(0,0,0,0.25);">
        <div style="font-weight: 700; font-size: 12.5px; display: flex; align-items: center; gap: 8px;">
          <span>🏆 মেধা তালিকা প্রিন্ট প্রিভিউ</span>
          <span style="font-size: 11px; opacity: 0.75;">(পৃষ্ঠা বিন্যাস পরিবর্তন করতে নিচের বাটনে চাপুন)</span>
        </div>
        <div style="display: flex; gap: 8px; align-items: center;">
          <button id="btn-land" onclick="setOrientation('landscape')" style="padding: 5px 12px; border-radius: 6px; border: none; background: ${targetOrientation === 'landscape' ? '#0f766e' : '#334155'}; color: #fff; cursor: pointer; font-weight: 700; font-size: 11.5px;">📑 ল্যান্ডস্কেপ</button>
          <button id="btn-port" onclick="setOrientation('portrait')" style="padding: 5px 12px; border-radius: 6px; border: none; background: ${targetOrientation === 'portrait' ? '#0f766e' : '#334155'}; color: #fff; cursor: pointer; font-weight: 700; font-size: 11.5px;">📄 পোর্ট্রেট</button>
          <button onclick="window.print()" style="padding: 5px 16px; border-radius: 6px; border: none; background: #10b981; color: #fff; cursor: pointer; font-weight: 700; font-size: 12px;">🖨️ প্রিন্ট / PDF ডাউনলোড</button>
          <button onclick="window.close()" style="padding: 5px 12px; border-radius: 6px; border: none; background: #64748b; color: #fff; cursor: pointer; font-size: 11.5px;">✕ বন্ধ</button>
        </div>
      </div>

      <!-- Container where partitioned pages will be placed -->
      <div id="pages-container"></div>

      <!-- Hidden source content used for accurate DOM measurement -->
      <div id="raw-content">
        <div class="header-wrap">
          ${getMadrasahHeaderHtml({
            title: `🏆 পরীক্ষার মেধা তালিকা ও বিষয়ভিত্তিক ফলাফল (Merit List) — ${examTitle}`,
            orientation: targetOrientation,
            metaLeft: `<strong>শ্রেণি:</strong> ${classNameStr} | <strong>সেকশন:</strong> ${sectionNameStr}`,
            metaRight: `<strong>মোট পরীক্ষার্থী:</strong> ${meritList.length} জন | <strong>তারিখ:</strong> ${reportDate}`
          })}
        </div>

        <table class="compact-table">
          <thead>
            <tr>
              <th class="col-serial">ক্রম</th>
              <th class="col-student">শিক্ষার্থীর নাম ও আইডি</th>
              <th class="col-roll">রোল</th>
              ${subjectHeadersHtml}
              <th class="col-total">সর্বমোট মার্ক</th>
              <th class="col-rank">স্থান</th>
              <th class="col-grade">গ্রেড</th>
              <th class="col-gpa">জিপিএ</th>
              <th class="col-percent">শতকরা</th>
              <th class="col-status">স্ট্যাটাস</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>

        <!-- Footer Signatures -->
        <div class="footer-wrap" style="width: 100%; padding-top: 14px; page-break-inside: avoid; break-inside: avoid;">
          ${getMadrasahFooterSignaturesHtml(targetSignatureRoles)}
        </div>
      </div>

      <script>
        let currentOrientation = '${targetOrientation}';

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
            paginateAndRender('${targetOrientation}');
            setTimeout(() => { window.print(); }, 400);
          }, 200);
        });
      </script>
    </body>
    </html>`;

    printWin.document.open();
    printWin.document.write(html);
    printWin.document.close();
  };

  const handleMarkChange = (studentId, value) => {
    setMarksData(prev => ({
      ...prev,
      [studentId]: value
    }));
  };

  const calculateGrade = (val, max = 100) => {
    const clean = parseBnToEnNumber(val);
    const marks = parseFloat(clean);
    if (isNaN(marks)) return '—';
    const total = Number(max) || 100;
    const pct = total > 0 ? (marks / total) * 100 : marks;
    if (pct >= 80) return 'A+';
    if (pct >= 70) return 'A';
    if (pct >= 60) return 'A-';
    if (pct >= 50) return 'B';
    if (pct >= 40) return 'C';
    if (pct >= 33) return 'D';
    return 'F';
  };

  const calculateGPA = (percentage, isPassed) => {
    if (!isPassed || percentage === null || percentage === undefined || percentage === '' || Number(percentage) < 33) return '0.00';
    const num = Number(percentage);
    if (isNaN(num)) return '0.00';
    if (num >= 80) return '5.00';
    if (num >= 70) return '4.00';
    if (num >= 60) return '3.50';
    if (num >= 50) return '3.00';
    if (num >= 40) return '2.00';
    if (num >= 33) return '1.00';
    return '0.00';
  };

  const getGradeBadgeClass = (grade) => {
    if (grade === 'A+' || grade === 'A' || grade === 'A-') return 'badge-active';
    if (grade === 'F') return 'badge-danger';
    if (grade === '—') return 'badge-muted';
    return 'badge-warning';
  };

  const saveMarks = async () => {
    const currentSub = subjects.find(s => s._id === selectedSubject);
    const maxMarks = Number(currentSub?.totalMarks) || 100;

    const studentMarksPayload = Object.keys(marksData)
      .map(studentId => {
        const raw = marksData[studentId];
        const clean = parseBnToEnNumber(raw);
        return {
          studentId,
          marksObtained: clean === '' ? null : parseFloat(clean)
        };
      });

    if (studentMarksPayload.length === 0) {
      setToast({ type: 'error', message: 'সংরক্ষণ করার মতো কোনো নম্বর দেওয়া হয়নি' });
      return;
    }

    const invalidScore = studentMarksPayload.find(m => m.marksObtained !== null && m.marksObtained > maxMarks);
    if (invalidScore) {
      setToast({ type: 'error', message: `কোনো শিক্ষার্থীর প্রাপ্ত নম্বর পূর্ণমানের (${maxMarks}) চেয়ে বেশি হতে পারে না` });
      return;
    }

    setSavingMarks(true);
    try {
      const payload = {
        exam: selectedExam._id,
        subject: selectedSubject,
        marks: studentMarksPayload
      };
      const res = await api.post('/exams/marks', payload);
      if (res.data.success) {
        setToast({ type: 'success', message: 'নম্বরসমূহ সফলভাবে সংরক্ষণ করা হয়েছে!' });
      }
    } catch (error) {
      console.error('Failed to save marks', error);
      setToast({ type: 'error', message: 'নম্বর সংরক্ষণ করতে সমস্যা হয়েছে' });
    } finally {
      setSavingMarks(false);
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'upcoming': return 'আসন্ন';
      case 'ongoing': return 'চলমান';
      case 'completed': return 'সমাপ্ত';
      case 'published': return 'ফলাফল প্রকাশিত';
      default: return 'অজানা';
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'published': return 'badge-active';
      case 'completed': return 'badge-info';
      case 'ongoing': return 'badge-warning';
      default: return 'badge-muted';
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditExamId(null);
    setFormData({
      name: '১ম সাময়িক পরীক্ষা',
      examCategory: 'term_exam',
      termNumber: 1,
      month: 'january',
      selectedSubjects: [],
      classLevel: '',
      startDate: '',
      endDate: '',
      status: 'upcoming'
    });
    setModalClassSubjects([]);
  };

  const renderExamRoutineWorkspace = (isInsideSelectedExam = false) => {
    const canManageRoutine = ['super_admin', 'admin', 'principal', 'teacher', 'hifz_teacher'].includes(user?.userType) ||
      user?.permissions?.includes?.('academic.manage') ||
      user?.permissions?.includes?.('exam.manage');

    const filteredRoutines = routines.filter(r => {
      if (r.schedule?.kind !== 'matrix') return false;
      if (isInsideSelectedExam && selectedExam) {
        if (r.exam && r.exam !== selectedExam._id) return false;
      } else if (routineExamFilter !== 'all') {
        if (r.exam !== routineExamFilter) return false;
      }

      if (routineStreamFilter !== 'all' && r.stream !== routineStreamFilter) {
        return false;
      }

      if (routineClassFilter !== 'all' && r.classLevel !== routineClassFilter) {
        return false;
      }

      return true;
    });

    return (
      <div className="animate-fade-in">
        {/* Header / Nav */}
        <div className="page-header no-print" style={{ marginBottom: '20px' }}>
          <div className="flex gap-16" style={{ alignItems: 'center' }}>
            {!isInsideSelectedExam && (
              <button 
                type="button" 
                className="btn btn-secondary btn-icon" 
                onClick={handleInPageBack}
                title="ফিরে যান"
              >
                <ArrowLeft size={18} />
              </button>
            )}
            <div>
              <h1 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Calendar size={22} style={{ color: '#2563eb' }} />
                <span>
                  {isInsideSelectedExam && selectedExam 
                    ? `পরীক্ষার রুটিন — ${selectedExam.name}` 
                    : 'পরীক্ষার রুটিন ও সময়সূচি (Exam Routine)'}
                </span>
              </h1>
              <p className="page-subtitle">
                {isStudentOrGuardian 
                  ? 'আপনার শ্রেণির পরীক্ষার সময়সূচি, তারিখ ও আসন বিবরণী' 
                  : 'নূরানী ও হিফজ বিভাগের শিক্ষার্থীদের পরীক্ষার সময়সূচি পরিচালনা, ফিল্টারিং ও প্রিন্ট'}
              </p>
            </div>
          </div>

          <div className="flex gap-8" style={{ flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                if (isStudentOrGuardian) {
                  loadStudentRoutine(true);
                } else {
                  fetchRoutines(routineStreamFilter, routineExamFilter, routineClassFilter, true);
                }
              }}
              disabled={routinesLoading}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              title="রুটিন তালিকা রিফ্রেশ করুন"
            >
              <RefreshCw size={14} className={routinesLoading ? 'animate-spin' : ''} /> <span>রিফ্রেশ</span>
            </button>
            {canManageRoutine && (
              <button 
                type="button" 
                className="btn btn-primary" 
                onClick={() => {
                  setEditingMatrixRoutine(null);
                  setShowMatrixBuilder((v) => !v);
                }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <Plus size={16} /> <span>নতুন পরীক্ষার রুটিন (Matrix)</span>
              </button>
            )}
          </div>
        </div>

        {/* Filter Toolbar (Stream, Class, Exam) */}
        {!isStudentOrGuardian && (
          <div className="card mb-20 no-print" style={{ padding: '16px 20px', background: 'var(--card-bg, #fff)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'space-between' }}>
              {/* Stream Tabs: All, Noorani, Hifz, Kitab */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`btn ${routineStreamFilter === 'all' ? 'btn-primary' : 'btn-ghost'}`}
                  style={{ padding: '6px 14px', fontSize: '0.85rem', borderRadius: '8px' }}
                  onClick={() => setRoutineStreamFilter('all')}
                >
                  সকল বিভাগ ({routines.length})
                </button>
                <button
                  type="button"
                  className={`btn ${routineStreamFilter === 'noorani' ? 'btn-primary' : 'btn-ghost'}`}
                  style={{ padding: '6px 14px', fontSize: '0.85rem', borderRadius: '8px' }}
                  onClick={() => setRoutineStreamFilter('noorani')}
                >
                  📖 নূরানী বিভাগ ({routines.filter(r => r.stream === 'noorani').length})
                </button>
                <button
                  type="button"
                  className={`btn ${routineStreamFilter === 'hifz' ? 'btn-primary' : 'btn-ghost'}`}
                  style={{ padding: '6px 14px', fontSize: '0.85rem', borderRadius: '8px' }}
                  onClick={() => setRoutineStreamFilter('hifz')}
                >
                  🕌 হিফজ বিভাগ ({routines.filter(r => r.stream === 'hifz').length})
                </button>
                <button
                  type="button"
                  className={`btn ${routineStreamFilter === 'kitab' ? 'btn-primary' : 'btn-ghost'}`}
                  style={{ padding: '6px 14px', fontSize: '0.85rem', borderRadius: '8px' }}
                  onClick={() => setRoutineStreamFilter('kitab')}
                >
                  📚 কিতাব বিভাগ ({routines.filter(r => r.stream === 'kitab').length})
                </button>
              </div>

              {/* Class & Exam Dropdowns */}
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                {!isInsideSelectedExam && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>পরীক্ষা:</span>
                    <select
                      className="form-control"
                      style={{ padding: '6px 12px', fontSize: '0.85rem', minWidth: '160px', height: '36px' }}
                      value={routineExamFilter}
                      onChange={(e) => setRoutineExamFilter(e.target.value)}
                    >
                      <option value="all">সকল পরীক্ষা</option>
                      {exams.map(ex => (
                        <option key={ex._id} value={ex._id}>{ex.name}</option>
                      ))}
                    </select>
                  </div>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>শ্রেণি:</span>
                  <select
                    className="form-control"
                    style={{ padding: '6px 12px', fontSize: '0.85rem', minWidth: '140px', height: '36px' }}
                    value={routineClassFilter}
                    onChange={(e) => setRoutineClassFilter(e.target.value)}
                  >
                    <option value="all">সকল শ্রেণি</option>
                    {classes.map(c => (
                      <option key={c._id} value={c._id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Combined Matrix Routine Builder */}
        {canManageRoutine && showMatrixBuilder && (
          <div className="mb-20 no-print">
            <MatrixExamRoutineBuilder
              key={editingMatrixRoutine?._id || 'new-matrix'}
              initialRoutine={editingMatrixRoutine}
              classes={classes}
              subjects={subjects}
              exams={exams}
              selectedExam={selectedExam}
              madrasahName={madrasahName}
              onSaved={() => {
                fetchRoutines(routineStreamFilter, routineExamFilter, routineClassFilter, false);
                setShowMatrixBuilder(false);
                setEditingMatrixRoutine(null);
              }}
              onClose={() => {
                setShowMatrixBuilder(false);
                setEditingMatrixRoutine(null);
              }}
            />
          </div>
        )}

        {/* Routines Listing */}
        {routinesLoading ? (
          <div className="card text-center" style={{ padding: '40px' }}>
            <div className="spinner" style={{ margin: '0 auto 12px' }}></div>
            <p>পরীক্ষার রুটিন লোড হচ্ছে...</p>
          </div>
        ) : filteredRoutines.length === 0 ? (
          <div className="card text-center" style={{ padding: '50px 20px', color: 'var(--text-secondary)' }}>
            <Calendar size={44} style={{ margin: '0 auto 12px', color: '#94a3b8', opacity: 0.6 }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '6px' }}>কোনো পরীক্ষার রুটিন পাওয়া যায়নি</h3>
            <p style={{ fontSize: '0.9rem', maxWidth: '450px', margin: '0 auto 16px' }}>
              {isStudentOrGuardian 
                ? 'আপনার শ্রেণির জন্য এখনো কোনো পরীক্ষার রুটিন প্রকাশ করা হয়নি।' 
                : 'বর্তমান ফিল্টারের আওতায় কোনো রুটিন তৈরি করা হয়নি। নতুন রুটিন তৈরি করতে নিচের বাটনে ক্লিক করুন।'}
            </p>
            {canManageRoutine && (
              <button 
                type="button" 
                className="btn btn-primary" 
                onClick={() => {
                  setEditingMatrixRoutine(null);
                  setShowMatrixBuilder(true);
                }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <Plus size={16} /> <span>নতুন পরীক্ষার রুটিন তৈরি করুন</span>
              </button>
            )}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {filteredRoutines.map(routine => {
              const streamBadge = routine.stream === 'hifz'
                ? { label: 'হিফজ বিভাগ', bg: '#ecfdf5', color: '#065f46', border: '#a7f3d0' }
                : routine.stream === 'kitab'
                ? { label: 'কিতাব বিভাগ', bg: '#f5f3ff', color: '#5b21b6', border: '#ddd6fe' }
                : { label: 'নূরানী বিভাগ', bg: '#eff6ff', color: '#1e40af', border: '#bfdbfe' };

              return (
                <div key={routine._id} className="card" style={{ padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                  {/* Card Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '16px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
                        <span style={{ 
                          padding: '2px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 700, 
                          background: streamBadge.bg, color: streamBadge.color, border: `1px solid ${streamBadge.border}` 
                        }}>
                          {streamBadge.label}
                        </span>
                        {routine.className && (
                          <span style={{ padding: '2px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600, background: '#f1f5f9', color: '#334155' }}>
                            শ্রেণি: {routine.className}
                          </span>
                        )}
                        {routine.examName && (
                          <span style={{ padding: '2px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600, background: '#fef3c7', color: '#92400e' }}>
                            {routine.examName}
                          </span>
                        )}
                        <span style={{ 
                          padding: '2px 8px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 600,
                          background: routine.status === 'published' ? '#dcfce7' : '#f1f5f9',
                          color: routine.status === 'published' ? '#166534' : '#64748b'
                        }}>
                          {routine.status === 'published' ? 'প্রকাশিত' : 'খসড়া'}
                        </span>
                      </div>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                        {routine.title}
                      </h3>
                    </div>

                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setPrintRoutineTarget(routine)}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', padding: '6px 12px' }}
                        title="রুটিন প্রিন্ট বা ডাউনলোড করুন"
                      >
                        <Printer size={15} /> <span>প্রিন্ট</span>
                      </button>
                      {canManageRoutine && (
                        <>
                          <button
                            type="button"
                            className="btn btn-ghost"
                            onClick={() => {
                              if (routine.schedule?.kind === 'matrix') {
                                setEditingMatrixRoutine(routine);
                                setShowMatrixBuilder(true);
                              } else {
                                handleOpenRoutineModal(routine);
                              }
                            }}
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem', padding: '6px 10px', color: '#2563eb' }}
                            title="রুটিন সম্পাদনা করুন"
                          >
                            <Edit size={15} /> <span>সম্পাদনা</span>
                          </button>
                          <button
                            type="button"
                            className="btn btn-ghost"
                            onClick={() => handleDeleteRoutine(routine._id)}
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem', padding: '6px 10px', color: '#dc2626' }}
                            title="রুটিন মুছে ফেলুন"
                          >
                            <Trash2 size={15} /> <span>মুছুন</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {routine.schedule?.kind === 'matrix' ? (
                    <MatrixRoutinePreviewTable routine={routine} />
                  ) : (
                    <>
                  {/* Instructions Callout */}
                  {routine.instructions && (
                    <div style={{ 
                      padding: '10px 14px', borderRadius: '8px', background: 'rgba(59, 130, 246, 0.05)', 
                      borderLeft: '4px solid #3b82f6', marginBottom: '14px', fontSize: '0.85rem', color: '#1e40af' 
                    }}>
                      <strong>বিশেষ নির্দেশনাবলী:</strong> {routine.instructions}
                    </div>
                  )}

                  {/* Schedule: Desktop Table View */}
                  <div className="table-responsive routine-desktop-table" style={{ border: '1px solid var(--border-color)', borderRadius: '10px', overflow: 'hidden' }}>
                    <table className="table" style={{ width: '100%', fontSize: '0.9rem', borderCollapse: 'collapse', margin: 0 }}>
                      <thead>
                        <tr style={{ background: '#0f766e', color: '#ffffff' }}>
                          <th style={{ width: '50px', textAlign: 'center', color: '#ffffff', fontWeight: 700 }}>ক্রম</th>
                          <th style={{ width: '190px', color: '#ffffff', fontWeight: 700 }}>তারিখ ও বার</th>
                          <th style={{ color: '#ffffff', fontWeight: 700, paddingLeft: '16px' }}>পরীক্ষার বিষয়</th>
                          <th style={{ width: '110px', textAlign: 'center', color: '#ffffff', fontWeight: 700 }}>পূর্ণমান</th>
                          <th style={{ width: '210px', color: '#ffffff', fontWeight: 700 }}>সময়সূচি</th>
                          <th style={{ width: '110px', textAlign: 'center', color: '#ffffff', fontWeight: 700 }}>কক্ষ নম্বর</th>
                        </tr>
                      </thead>
                      <tbody>
                        {Array.isArray(routine.schedule) && routine.schedule.length > 0 ? (
                          routine.schedule.map((item, idx) => (
                            <tr key={idx} style={{ background: idx % 2 === 1 ? 'rgba(248, 250, 252, 0.7)' : '#ffffff', borderBottom: '1px solid #f1f5f9' }}>
                              <td style={{ textAlign: 'center', fontWeight: 700, color: '#0f766e', verticalAlign: 'middle' }}>
                                {toBnNumber(idx + 1)}
                              </td>
                              <td style={{ verticalAlign: 'middle' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                  <Calendar size={15} style={{ color: '#0f766e', flexShrink: 0 }} />
                                  <span style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.92rem' }}>
                                    {formatDateDDMMYYYY(item.date)}
                                  </span>
                                </div>
                                <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600, paddingLeft: '21px', marginTop: '1px' }}>
                                  {item.day || getBnDayName(item.date)}
                                </div>
                              </td>
                              <td style={{ verticalAlign: 'middle', paddingLeft: '16px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                  <BookOpen size={16} style={{ color: '#0f766e', flexShrink: 0 }} />
                                  <span style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.95rem' }}>
                                    {item.subjectName || item.subject || '—'}
                                  </span>
                                </div>
                              </td>
                              <td style={{ textAlign: 'center', verticalAlign: 'middle' }}>
                                <span style={{ 
                                  padding: '3px 12px', borderRadius: '16px', fontSize: '0.82rem', fontWeight: 700,
                                  background: '#ecfdf5', color: '#065f46', border: '1px solid #a7f3d0', display: 'inline-block' 
                                }}>
                                  {toBnNumber(item.totalMarks || 100)} নম্বর
                                </span>
                              </td>
                              <td style={{ verticalAlign: 'middle' }}>
                                <div style={{ 
                                  display: 'inline-flex', alignItems: 'center', gap: '6px', 
                                  background: '#eff6ff', color: '#1e40af', padding: '4px 10px', 
                                  borderRadius: '6px', border: '1px solid #bfdbfe', fontSize: '0.83rem', fontWeight: 600 
                                }}>
                                  <Clock size={14} style={{ color: '#2563eb', flexShrink: 0 }} />
                                  <span>{item.startTime || 'সকাল ০৯:৩০'} — {item.endTime || 'দুপুর ১২:৩০'}</span>
                                </div>
                              </td>
                              <td style={{ textAlign: 'center', verticalAlign: 'middle' }}>
                                <div style={{ 
                                  display: 'inline-flex', alignItems: 'center', gap: '4px', 
                                  background: '#f8fafc', color: '#334155', padding: '3px 8px', 
                                  borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.83rem', fontWeight: 600 
                                }}>
                                  <MapPin size={13} style={{ color: '#64748b' }} />
                                  <span>{item.roomNo || '১০১'}</span>
                                </div>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="6" style={{ textAlign: 'center', padding: '24px', color: 'var(--text-secondary)' }}>
                              কোনো সময়সূচি এন্ট্রি করা হয়নি
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Schedule: Mobile Day Cards View */}
                  <div className="routine-mobile-cards" style={{ display: 'none', flexDirection: 'column', gap: '10px' }}>
                    {Array.isArray(routine.schedule) && routine.schedule.length > 0 ? (
                      routine.schedule.map((item, idx) => (
                        <div key={idx} style={{ 
                          padding: '12px 14px', borderRadius: '10px', border: '1px solid var(--border-color)', 
                          background: '#ffffff', boxShadow: '0 1px 3px rgba(0,0,0,0.03)' 
                        }}>
                          {/* Top Row: Date & Room */}
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <span style={{ 
                                width: '22px', height: '22px', borderRadius: '50%', background: '#0f766e', color: '#fff', 
                                fontSize: '0.75rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' 
                              }}>
                                {toBnNumber(idx + 1)}
                              </span>
                              <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0f172a' }}>
                                {formatDateDDMMYYYY(item.date)}
                              </div>
                              <span style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600 }}>
                                ({item.day || getBnDayName(item.date)})
                              </span>
                            </div>

                            <span style={{ 
                              display: 'inline-flex', alignItems: 'center', gap: '3px', 
                              background: '#f8fafc', color: '#334155', padding: '2px 8px', 
                              borderRadius: '4px', border: '1px solid #cbd5e1', fontSize: '0.75rem', fontWeight: 600 
                            }}>
                              <MapPin size={11} style={{ color: '#64748b' }} />
                              <span>{item.roomNo || '১০১'}</span>
                            </span>
                          </div>

                          {/* Middle Row: Subject Name & Full Marks */}
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <BookOpen size={16} style={{ color: '#0f766e', flexShrink: 0 }} />
                              <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#0f172a' }}>
                                {item.subjectName || item.subject || '—'}
                              </span>
                            </div>
                            <span style={{ 
                              padding: '2px 8px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 700,
                              background: '#ecfdf5', color: '#065f46', border: '1px solid #a7f3d0' 
                            }}>
                              {toBnNumber(item.totalMarks || 100)} নম্বর
                            </span>
                          </div>

                          {/* Bottom Row: Time Range */}
                          <div style={{ 
                            display: 'inline-flex', alignItems: 'center', gap: '6px', 
                            background: '#eff6ff', color: '#1e40af', padding: '4px 10px', 
                            borderRadius: '6px', border: '1px solid #bfdbfe', fontSize: '0.8rem', fontWeight: 600, width: '100%' 
                          }}>
                            <Clock size={13} style={{ color: '#2563eb' }} />
                            <span>সময়: {item.startTime || 'সকাল ০৯:৩০'} — {item.endTime || 'দুপুর ১২:৩০'}</span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div style={{ textAlign: 'center', padding: '16px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                        কোনো সময়সূচি এন্ট্রি করা হয়নি
                      </div>
                    )}
                  </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="animate-fade-in" style={{ position: 'relative' }}>
      {/* Toast Notification */}
      {toast && (
        <div style={{
          position: 'fixed', top: '20px', right: '20px', zIndex: 2000,
          padding: '14px 20px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px',
          background: toast.type === 'success' ? 'rgba(16, 185, 129, 0.95)' : 'rgba(239, 68, 68, 0.95)',
          color: '#fff', boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
          animation: 'slideDown 0.3s ease-out',
          maxWidth: '400px',
        }}>
          {toast.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
          <span style={{ fontSize: '0.9rem' }}>{toast.message}</span>
        </div>
      )}

      {selectedExam ? (
        // MARK ENTRY WORKSPACE
        <div className="animate-fade-in">
          {/* প্রিন্ট হেডার */}
          <div className="print-only" style={{ display: 'none', textAlign: 'center', marginBottom: '16px' }}>
            <h1 style={{ margin: '0 0 4px 0', fontSize: '20px', fontWeight: 'bold' }}>{madrasahName}</h1>
            <h2 style={{ margin: '0 0 4px 0', fontSize: '15px' }}>পরীক্ষার ফলাফল ও মার্কশিট — {selectedExam.name}</h2>
            <p style={{ margin: '0', fontSize: '12px' }}>শ্রেণি: {selectedExam.classLevel?.name || 'সকল শ্রেণি'}</p>
          </div>

          <div className="page-header no-print">
            <div className="flex gap-16" style={{ alignItems: 'center' }}>
              <button className="btn btn-secondary btn-icon" onClick={handleInPageBack}>
                <ArrowLeft size={18} />
              </button>
              <div>
                <h1 className="page-title">{isStudentOrGuardian ? 'ফলাফল' : 'নম্বর এন্ট্রি'}</h1>
                <p className="page-subtitle">শাখা: {branchName} • {selectedExam.name} • {selectedExam.classLevel?.name || 'অজানা শ্রেণি'}</p>
              </div>
            </div>
            <button 
              type="button" 
              className="btn btn-primary" 
              onClick={() => {
                if (isStudentOrGuardian || examViewMode === 'student_result') {
                  handlePrintSingleStudentMarksheet();
                } else if (examViewMode === 'subject_result') {
                  handlePrintSubjectResult();
                } else if (examViewMode === 'merit' || examViewMode === 'merit_list') {
                  setIsMeritPrintModalOpen(true);
                } else if (examViewMode === 'marks') {
                  handlePrintMarkEntrySheet();
                } else {
                  handlePrintMarkEntrySheet();
                }
              }}
              title="অফিশিয়াল প্রিন্ট প্রিভিউ"
              style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <Printer size={16} /> {isStudentOrGuardian ? 'মার্কশিট প্রিন্ট / ডাউনলোড' : 'প্রিন্ট ফলাফল'}
            </button>
          </div>

          {/* Signature Role Selector for Printing */}
          <PrintSignatureRoleSelector
            selectedRoles={selectedSignatureRoles}
            onChange={(roles) => {
              setSelectedSignatureRoles(roles);
              try {
                localStorage.setItem('annur_footer_roles__exams', JSON.stringify(roles));
              } catch (_) {}
            }}
            style={{ marginBottom: '16px' }}
          />

          {/* Official Print Header */}
          <div className="print-only" style={{ marginBottom: '16px' }}>
            <MadrasahLetterhead
              documentTitle={`পরীক্ষার ফলাফল ও নম্বর বিবরণী — ${selectedExam.name}`}
              metaLeft={`শ্রেণি: ${selectedExam.classLevel?.name || ''}`}
              metaRight={`মুদ্রণের তারিখ: ${new Date().toLocaleDateString('bn-BD')}`}
            />
          </div>

          {/* View Mode Toggle for Student/Guardian */}
          {isStudentOrGuardian && (
            <div className="exam-tabs-strip mb-20 no-print">
              <button
                type="button"
                className={`btn exam-tab-btn ${examViewMode === 'student_result' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setExamViewMode('student_result')}
              >
                <User size={15} /> <span>পরীক্ষার ফলাফল</span>
              </button>
              <button
                type="button"
                className={`btn exam-tab-btn ${examViewMode === 'merit' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => {
                  setExamViewMode('merit');
                  loadMeritListData(meritSection);
                }}
              >
                <Trophy size={15} /> <span>মেধা তালিকা</span>
              </button>
              <button
                type="button"
                className={`btn exam-tab-btn ${examViewMode === 'routine' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => {
                  setExamViewMode('routine');
                  loadStudentRoutine();
                }}
              >
                <Calendar size={15} /> <span>পরীক্ষার রুটিন</span>
              </button>
            </div>
          )}

          {/* View Mode Toggle: নম্বর এন্ট্রি vs ছাত্রভিত্তিক ফলাফল vs বিষয়ভিত্তিক ফলাফল vs মেধা তালিকা vs পরীক্ষার রুটিন */}
          {!isStudentOrGuardian && (
            <div className="exam-tabs-strip mb-20 no-print">
              <button
                type="button"
                className={`btn exam-tab-btn ${examViewMode === 'marks' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setExamViewMode('marks')}
              >
                <Edit size={15} /> <span>নম্বর এন্ট্রি</span>
              </button>
              <button
                type="button"
                className={`btn exam-tab-btn ${examViewMode === 'student_result' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setExamViewMode('student_result')}
              >
                <User size={15} /> <span>ছাত্রভিত্তিক ফলাফল</span>
              </button>
              <button
                type="button"
                className={`btn exam-tab-btn ${examViewMode === 'subject_result' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => {
                  setExamViewMode('subject_result');
                  if (!subjectViewSubId && subjects.length > 0) {
                    setSubjectViewSubId(subjects[0]._id);
                    loadSubjectResultData(subjects[0]._id, subjectViewSection);
                  }
                }}
              >
                <BookOpen size={15} /> <span>বিষয়ভিত্তিক ফলাফল</span>
              </button>
              <button
                type="button"
                className={`btn exam-tab-btn ${examViewMode === 'merit' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => {
                  setExamViewMode('merit');
                  if (meritList.length === 0) {
                    loadMeritListData(meritSection);
                  }
                }}
              >
                <Trophy size={15} /> <span>মেধা তালিকা</span>
              </button>
              <button
                type="button"
                className={`btn exam-tab-btn ${examViewMode === 'routine' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => {
                  setExamViewMode('routine');
                  setRoutineExamFilter(selectedExam?._id || 'all');
                  fetchRoutines('all', selectedExam?._id || 'all', 'all');
                }}
              >
                <Calendar size={15} /> <span>পরীক্ষার রুটিন</span>
              </button>
              <button
                type="button"
                className={`btn exam-tab-btn ${examViewMode === 'seat_plan' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setExamViewMode('seat_plan')}
              >
                <LayoutGrid size={15} /> <span>সিট প্ল্যান</span>
              </button>
              <button
                type="button"
                className={`btn exam-tab-btn ${examViewMode === 'admit_card' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setExamViewMode('admit_card')}
              >
                <FileText size={15} /> <span>প্রবেশপত্র (Admit Card)</span>
              </button>
              <button
                type="button"
                className={`btn exam-tab-btn ${examViewMode === 'hifz_results' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setExamViewMode('hifz_results')}
              >
                <BookOpen size={15} /> <span>হিফজ ও নাজেরা ফলাফল</span>
              </button>
            </div>
          )}

          {examViewMode === 'marks' && (
            <>
          {!isStudentOrGuardian && (
            <div className="card mb-24">
              <div className="flex gap-16" style={{ alignItems: 'flex-end', flexWrap: 'wrap' }}>
                <div className="form-group" style={{ marginBottom: 0, minWidth: '220px' }}>
                  <label className="form-label">বিষয় (Subject) *</label>
                  <select 
                    className="form-input form-select"
                    value={selectedSubject}
                    onChange={(e) => { setSelectedSubject(e.target.value); setStudents([]); }}
                  >
                    <option value="">-- বিষয় নির্বাচন করুন --</option>
                    {subjects.map(s => (
                      <option key={s._id} value={s._id}>{s.name} ({s.totalMarks || 100})</option>
                    ))}
                  </select>
                </div>

                <div className="form-group" style={{ marginBottom: 0, minWidth: '200px' }}>
                  <label className="form-label">সেকশন (Section)</label>
                  <select 
                    className="form-input form-select"
                    value={selectedSection}
                    onChange={(e) => { setSelectedSection(e.target.value); setStudents([]); }}
                  >
                    <option value="">সেকশন নির্বাচন করুন</option>
                    <option value="all">সকল সেকশন</option>
                    {SECTION_OPTIONS.map((sec, idx) => (
                      <option key={idx} value={sec}>সেকশন {sec}</option>
                    ))}
                  </select>
                </div>

                <button 
                  className="btn btn-primary"
                  onClick={loadStudentsForMarks}
                  disabled={loadingStudents || !selectedSubject || !selectedSection || subjects.length === 0}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <Search size={16} /> লোড করুন
                </button>
              </div>
              {subjects.length === 0 && (
                <div style={{ marginTop: '14px', padding: '10px 14px', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.25)', color: '#dc2626', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <AlertCircle size={16} />
                  <span>এই শ্রেণির জন্য কোনো বিষয় নির্ধারিত (Assign) করা হয়নি। অনুগ্রহ করে বিষয় ব্যবস্থাপনা থেকে বিষয় যুক্ত করুন।</span>
                </div>
              )}
            </div>
          )}

          {loadingStudents ? (
            <div className="card flex-center" style={{ padding: '60px' }}>
              <div className="spinner"></div>
            </div>
          ) : isStudentOrGuardian ? (
            selectedStudentResult && selectedStudentResult.results?.length > 0 ? (
              renderStudentDetailedResultCard(selectedStudentResult)
            ) : studentResults.length === 0 ? (
              <div className="card empty-state">
                <FileText size={48} style={{ opacity: 0.3 }} />
                <div className="empty-state-title mt-16">ফলাফল পাওয়া যায়নি</div>
                <p className="text-muted text-sm mt-8">এখনও এই পরীক্ষার কোনো ফলাফল প্রকাশ হয়নি।</p>
              </div>
            ) : (
              <div className="animate-slide-up">
                <div className="card table-container" style={{ padding: 0 }}>
                  <>

                  <div className="mobile-cards exam-student-results-cards" style={{ padding: 0 }}>
                    {studentResults.map(res => {
                      const rawMarks = res.marksObtained;
                      const marks = (rawMarks !== null && typeof rawMarks === 'object') ? (rawMarks.marksObtained ?? '') : (rawMarks ?? '');
                      const grade = calculateGrade(marks);
                      return (
                        <div key={res._id} className="mobile-card-item">
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                            <div style={{ minWidth: 0 }}>
                              <h4 className="mobile-card-name">{res.subject?.name}</h4>
                              {user?.userType === 'guardian' && (
                                <div className="mobile-card-sub">{res.student?.firstName} {res.student?.lastName}</div>
                              )}
                            </div>
                            <div style={{ textAlign: 'right', flexShrink: 0 }}>
                              <strong style={{ fontSize: '1.05rem' }}>{marks}</strong>
                              <div><span className={`badge ${getGradeBadgeClass(grade)}`} style={{ fontSize: '0.7rem', padding: '1px 8px' }}>{grade}</span></div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
<div className="desktop-table-view">
<table className="table">
                    <thead>
                      <tr>
                        {user?.userType === 'guardian' && <th>শিক্ষার্থীর নাম</th>}
                        <th>বিষয়</th>
                        <th style={{ width: '150px', textAlign: 'center' }}>প্রাপ্ত নম্বর</th>
                        <th style={{ width: '150px', textAlign: 'center' }}>গ্রেড</th>
                      </tr>
                    </thead>
                    <tbody>
                      {studentResults.map(res => {
                        const rawMarks = res.marksObtained;
                        const marks = (rawMarks !== null && typeof rawMarks === 'object') ? (rawMarks.marksObtained ?? '') : (rawMarks ?? '');
                        const grade = calculateGrade(marks);
                        return (
                          <tr key={res._id}>
                            {user?.userType === 'guardian' && (
                              <td>
                                <div className="font-semibold">{res.student?.firstName} {res.student?.lastName}</div>
                              </td>
                            )}
                            <td className="font-semibold">{res.subject?.name}</td>
                            <td style={{ textAlign: 'center', fontFamily: 'Inter' }}>{marks}</td>
                            <td style={{ textAlign: 'center' }}>
                              <span className={`badge ${getGradeBadgeClass(grade)}`} style={{ fontSize: '0.85rem', width: '45px', justifyContent: 'center' }}>
                                {grade}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
</div>
</>
                </div>
              </div>
            )
          ) : students.length === 0 ? (
            <div className="card empty-state">
              <FileText size={48} style={{ opacity: 0.3 }} />
              <div className="empty-state-title mt-16">কোনো শিক্ষার্থীর তথ্য পাওয়া যায়নি</div>
              <p className="text-muted text-sm mt-8">বিষয় ও সেকশন নির্বাচন করে "লোড করুন" বাটনে ক্লিক করুন</p>
            </div>
          ) : (
            <div className="animate-slide-up">
              <div className="card table-container" style={{ padding: 0 }}>
                <>

                <div className="mobile-cards exam-marks-entry-cards" style={{ padding: 0 }}>
                  {students.map((student, idx) => {
                    const studentId = student._id;
                    const roll = student.currentEnrollment?.rollNumber || '—';
                    const studentName = student.user?.fullName ||
                      `${student.user?.firstName || ''} ${student.user?.lastName || ''}`.trim();
                    if (selectedSubject === 'all') {
                      const studentMarksList = Array.isArray(marksData[studentId]) ? marksData[studentId] : [];
                      return (
                        <div key={studentId} className="mobile-card-item">
                          <div>
                            <h4 className="mobile-card-name">{studentName}</h4>
                            <div className="mobile-card-sub">রোল: {roll} • {student.studentId}</div>
                          </div>
                          {studentMarksList.length === 0 ? (
                            <span className="text-muted text-sm">কোনো নম্বর পাওয়া যায়নি</span>
                          ) : (
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                              {studentMarksList.map((m, sIdx) => (
                                <span key={sIdx} className="badge badge-info" style={{ fontSize: '0.78rem', padding: '4px 8px' }}>
                                  {m.subjectName}: {typeof m.marksObtained === 'object' ? m.marksObtained?.marksObtained : m.marksObtained} ({m.grade})
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    }
                    const currentSub = subjects.find(s => s._id === selectedSubject);
                    const subMaxMarks = Number(currentSub?.totalMarks) || 100;
                    const currentMarks = marksData[studentId] ?? '';
                    const grade = calculateGrade(currentMarks, subMaxMarks);
                    return (
                      <div key={studentId} className="mobile-card-item">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '6px' }}>
                          <div style={{ minWidth: 0 }}>
                            <h4 className="mobile-card-name">{studentName}</h4>
                            <div className="mobile-card-sub">রোল: {roll} • {student.studentId}</div>
                          </div>
                          <span className={`badge ${getGradeBadgeClass(grade)}`} style={{ fontSize: '0.75rem', padding: '2px 10px', flexShrink: 0 }}>{grade}</span>
                        </div>
                        <div>
                          <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem', display: 'block', marginBottom: '4px' }}>প্রাপ্ত নম্বর (পূর্ণমান {subMaxMarks})</span>
                          <input
                            type="text"
                            inputMode="decimal"
                            className="form-input"
                            style={{
                              width: '100%', textAlign: 'center', marginBottom: 0, boxSizing: 'border-box',
                              borderColor: currentMarks !== '' && Number(parseBnToEnNumber(currentMarks)) > subMaxMarks ? 'var(--danger, #ef4444)' : undefined
                            }}
                            placeholder={`০ - ${subMaxMarks}`}
                            value={currentMarks}
                            onChange={(e) => {
                              const raw = e.target.value;
                              if (/^[0-9০-৯.]*$/.test(raw)) {
                                handleMarkChange(studentId, raw);
                              }
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
<div className="desktop-table-view">
<table className="table">
                  <thead>
                    <tr>
                      <th style={{ width: '60px', textAlign: 'center' }}>ক্রম</th>
                      <th style={{ width: '90px', textAlign: 'center' }}>রোল নম্বর</th>
                      <th>• শিক্ষার্থীর নাম ও আইডি</th>
                      <th style={{ width: '200px', textAlign: 'center' }}>প্রাপ্ত নম্বর (Marks)</th>
                      <th style={{ width: '120px', textAlign: 'center' }}>গ্রেড (Grade)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student, idx) => {
                      const studentId = student._id;
                      const roll = student.currentEnrollment?.rollNumber || '—';
                      const studentName = student.user?.fullName || 
                        `${student.user?.firstName || ''} ${student.user?.lastName || ''}`.trim();

                      if (selectedSubject === 'all') {
                        const studentMarksList = Array.isArray(marksData[studentId]) ? marksData[studentId] : [];
                        return (
                          <tr key={studentId}>
                            <td style={{ textAlign: 'center', fontWeight: 700, color: 'var(--text-muted)' }}>{toBnNumber(idx + 1)}</td>
                            <td style={{ textAlign: 'center', fontFamily: 'Inter', fontWeight: 600 }}>{roll}</td>
                            <td>
                              <div className="font-semibold">{studentName}</div>
                              <div className="text-xs text-muted">{student.studentId}</div>
                            </td>
                            <td colSpan={2}>
                              {studentMarksList.length === 0 ? (
                                <span className="text-muted text-xs">কোনো নম্বর পাওয়া যায়নি</span>
                              ) : (
                                <div className="flex gap-8" style={{ flexWrap: 'wrap', gap: '8px' }}>
                                  {studentMarksList.map((m, sIdx) => (
                                    <span key={sIdx} className="badge badge-info" style={{ fontSize: '0.8rem', padding: '4px 8px' }}>
                                      {m.subjectName}: {typeof m.marksObtained === 'object' ? m.marksObtained?.marksObtained : m.marksObtained} ({m.grade})
                                    </span>
                                  ))}
                                </div>
                              )}
                            </td>
                          </tr>
                        );
                      }

                      const currentSub = subjects.find(s => s._id === selectedSubject);
                      const subMaxMarks = Number(currentSub?.totalMarks) || 100;
                      const currentMarks = marksData[studentId] ?? '';
                      const grade = calculateGrade(currentMarks, subMaxMarks);

                      return (
                        <tr key={studentId}>
                          <td style={{ textAlign: 'center', fontWeight: 700, color: 'var(--text-muted)' }}>{toBnNumber(idx + 1)}</td>
                          <td style={{ textAlign: 'center', fontFamily: 'Inter', fontWeight: 600 }}>{roll}</td>
                          <td>
                            <div className="font-semibold">{studentName}</div>
                            <div className="text-xs text-muted">{student.studentId}</div>
                          </td>
                          <td style={{ textAlign: 'center' }}>
                            <input
                              type="text"
                              inputMode="decimal"
                              className="form-input"
                              style={{
                                width: '120px', margin: '0 auto', textAlign: 'center', marginBottom: 0,
                                borderColor: currentMarks !== '' && Number(parseBnToEnNumber(currentMarks)) > subMaxMarks ? 'var(--danger, #ef4444)' : undefined
                              }}
                              placeholder={`০ - ${subMaxMarks}`}
                              value={currentMarks}
                              onChange={(e) => {
                                const raw = e.target.value;
                                if (/^[0-9০-৯.]*$/.test(raw)) {
                                  handleMarkChange(studentId, raw);
                                }
                              }}
                            />
                          </td>
                          <td style={{ textAlign: 'center' }}>
                            <span className={`badge ${getGradeBadgeClass(grade)}`} style={{ fontSize: '0.85rem', width: '45px', justifyContent: 'center' }}>
                              {grade}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
</div>
</>

                {selectedSubject !== 'all' && (
                  <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'flex-end', gap: '12px', background: 'var(--bg-secondary)', borderBottomLeftRadius: '16px', borderBottomRightRadius: '16px' }}>
                    <button 
                      type="button" 
                      className="btn btn-secondary no-print" 
                      onClick={handlePrintMarkEntrySheet}
                      style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                    >
                      <Printer size={16} /> শিট প্রিন্ট করুন
                    </button>
                    <button 
                      className="btn btn-primary" 
                      onClick={saveMarks}
                      disabled={savingMarks}
                      style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                      <Save size={16} /> {savingMarks ? 'সংরক্ষণ হচ্ছে...' : 'নম্বর সংরক্ষণ করুন'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
          </>
          )}

          {/* TAB 2: SINGLE STUDENT RESULT VIEW */}
          {examViewMode === 'student_result' && (
            <div className="animate-slide-up">
              {/* Search & Selection Card (Hidden for Student and Guardian) */}
              {!isStudentOrGuardian && (
                <div className="card mb-20 no-print" style={{ padding: '16px 20px' }}>
                  <div className="flex gap-16" style={{ alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                    <div className="flex gap-12" style={{ alignItems: 'flex-end', flexWrap: 'wrap', flex: 1 }}>
                      {/* Section Filter */}
                      <div className="form-group" style={{ marginBottom: 0, minWidth: '150px' }}>
                        <label className="form-label text-xs">সেকশন ফিল্টার</label>
                        <select
                          className="form-input form-select"
                          value={singleStudentFilterSec}
                          onChange={(e) => setSingleStudentFilterSec(e.target.value)}
                        >
                          <option value="all">সকল সেকশন</option>
                          {SECTION_OPTIONS.map((sec, idx) => (
                            <option key={idx} value={sec}>সেকশন {sec}</option>
                          ))}
                        </select>
                      </div>

                      {/* Student Select Dropdown */}
                      <div className="form-group" style={{ marginBottom: 0, minWidth: '220px', flex: 1 }}>
                        <label className="form-label text-xs">ছাত্র নির্বাচন করুন (তালিকা থেকে)</label>
                        <select
                          className="form-input form-select"
                          value={selectedStudentResult?.student?._id || ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            if (val) {
                              setStudentSearchId(val);
                              fetchSingleStudentResult(val);
                            }
                          }}
                        >
                          <option value="">-- শিক্ষার্থী নির্বাচন করুন --</option>
                          {classStudentsList
                            .filter(st => {
                              if (singleStudentFilterSec === 'all') return true;
                              const secVal = typeof st.currentEnrollment?.section === 'object'
                                ? (st.currentEnrollment?.section?.name || st.currentEnrollment?.section?._id)
                                : (st.currentEnrollment?.section || st.section);
                              return String(secVal || '') === String(singleStudentFilterSec);
                            })
                            .map(st => {
                              const name = st.user?.fullName || `${st.user?.firstName || ''} ${st.user?.lastName || ''}`.trim() || st.studentId || 'শিক্ষার্থী';
                              const rollNum = st.currentEnrollment?.rollNumber || st.roll || '';
                              const roll = rollNum ? `[রোল: ${rollNum}] ` : '';
                              return (
                                <option key={st._id} value={st._id}>
                                  {roll}{name} ({st.studentId || st._id.slice(0, 8)})
                                </option>
                              );
                            })}
                        </select>
                      </div>

                      {/* Direct Student ID Search */}
                      <div className="form-group" style={{ marginBottom: 0, minWidth: '200px' }}>
                        <label className="form-label text-xs">অথবা ছাত্র আইডি (Student ID)</label>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <input
                            type="text"
                            className="form-input"
                            style={{ marginBottom: 0 }}
                            placeholder="যেমন: 2026001 বা ANA-01"
                            value={studentSearchId}
                            onChange={(e) => setStudentSearchId(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') fetchSingleStudentResult();
                            }}
                          />
                          <button
                            type="button"
                            className="btn btn-primary"
                            onClick={() => fetchSingleStudentResult()}
                            disabled={loadingSingleStudent || !studentSearchId.trim()}
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                          >
                            <Search size={15} />
                            <span>খুঁজুন</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {selectedStudentResult && selectedStudentResult.results?.length > 0 && (
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={handlePrintSingleStudentMarksheet}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                      >
                        <Printer size={16} />
                        <span>মার্কশিট প্রিন্ট করুন</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Result Body */}
              {loadingSingleStudent ? (
                <div className="card flex-center" style={{ padding: '60px' }}>
                  <div className="spinner"></div>
                </div>
              ) : !selectedStudentResult ? (
                <div className="card empty-state">
                  <User size={48} style={{ opacity: 0.3 }} />
                  <div className="empty-state-title mt-16">শিক্ষার্থীর ফলাফল দেখতে আইডি লিখুন বা নির্বাচন করুন</div>
                  <p className="text-muted text-sm mt-8">উপরের ড্রপডাউন থেকে শিক্ষার্থী সিলেক্ট করুন অথবা সরাসরি স্টুডেন্ট আইডি লিখে "খুঁজুন" বাটনে ক্লিক করুন।</p>
                </div>
              ) : selectedStudentResult.results?.length === 0 ? (
                <div className="card empty-state">
                  <AlertCircle size={48} style={{ opacity: 0.3, color: 'var(--warning)' }} />
                  <div className="empty-state-title mt-16">এই পরীক্ষার জন্য কোনো নম্বর এন্ট্রি পাওয়া যায়নি</div>
                  <p className="text-muted text-sm mt-8">নির্বাচিত শিক্ষার্থীর জন্য এখনও এই পরীক্ষায় কোনো বিষয়ের নম্বর এন্ট্রি করা হয়নি।</p>
                </div>
              ) : (
                renderStudentDetailedResultCard(selectedStudentResult)
              )}
            </div>
          )}

          {/* TAB 3: SINGLE SUBJECT RESULT VIEW WITH TICKMARK PRINT PREVIEW */}
          {examViewMode === 'subject_result' && (
            <div className="animate-slide-up">
              {/* Filter Bar */}
              <div className="card mb-20 no-print" style={{ padding: '16px 20px' }}>
                <div className="flex gap-16" style={{ alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                  <div className="flex gap-12" style={{ alignItems: 'flex-end', flexWrap: 'wrap', flex: 1 }}>
                    {/* Subject Selector */}
                    <div className="form-group" style={{ marginBottom: 0, minWidth: '220px' }}>
                      <label className="form-label text-xs">বিষয় নির্বাচন করুন *</label>
                      <select
                        className="form-input form-select"
                        value={subjectViewSubId}
                        onChange={(e) => {
                          const sId = e.target.value;
                          setSubjectViewSubId(sId);
                          if (sId) loadSubjectResultData(sId, subjectViewSection);
                        }}
                      >
                        <option value="">-- বিষয় নির্বাচন করুন --</option>
                        {subjects.map(s => (
                          <option key={s._id} value={s._id}>
                            {s.name} ({s.code || 'কোড নেই'}) • পূর্ণমান: {s.totalMarks || 100}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Section Filter */}
                    <div className="form-group" style={{ marginBottom: 0, minWidth: '160px' }}>
                      <label className="form-label text-xs">সেকশন ফিল্টার</label>
                      <select
                        className="form-input form-select"
                        value={subjectViewSection}
                        onChange={(e) => {
                          const sec = e.target.value;
                          setSubjectViewSection(sec);
                          if (subjectViewSubId) loadSubjectResultData(subjectViewSubId, sec);
                        }}
                      >
                        <option value="all">সকল সেকশন</option>
                        {SECTION_OPTIONS.map((sec, idx) => (
                          <option key={idx} value={sec}>সেকশন {sec}</option>
                        ))}
                      </select>
                    </div>

                    {/* Live Search */}
                    <div className="form-group" style={{ marginBottom: 0, minWidth: '180px' }}>
                      <label className="form-label text-xs">নাম বা রোল দিয়ে খুঁজুন</label>
                      <input
                        type="text"
                        className="form-input"
                        style={{ marginBottom: 0 }}
                        placeholder="নাম / রোল ফিল্টার..."
                        value={subjectViewSearch}
                        onChange={(e) => setSubjectViewSearch(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Actions: Print Selected */}
                  <div className="flex gap-8" style={{ alignItems: 'center' }}>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        const filtered = subjectViewMarks.filter(m => {
                          if (!subjectViewSearch.trim()) return true;
                          const q = parseBnToEnNumber(subjectViewSearch.trim().toLowerCase());
                          const name = (m.student?.fullName || m.student?.user?.fullName || `${m.student?.user?.firstName || ''} ${m.student?.user?.lastName || ''}`).toLowerCase();
                          const roll = String(m.student?.currentEnrollment?.rollNumber || '').toLowerCase();
                          const sId = String(m.student?.studentId || '').toLowerCase();
                          return name.includes(subjectViewSearch.toLowerCase()) || roll.includes(q) || sId.includes(q);
                        });
                        handlePrintSubjectResult(filtered);
                      }}
                      disabled={loadingSubjectView || subjectViewMarks.length === 0}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                    >
                      <Printer size={16} />
                      <span>টিকমার্ককৃতদের প্রিন্ট প্রিভিউ</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Subject Result Body */}
              {loadingSubjectView ? (
                <div className="card flex-center" style={{ padding: '60px' }}>
                  <div className="spinner"></div>
                </div>
              ) : !subjectViewSubId ? (
                <div className="card empty-state">
                  <BookOpen size={48} style={{ opacity: 0.3 }} />
                  <div className="empty-state-title mt-16">বিষয়ভিত্তিক ফলাফল দেখতে একটি বিষয় নির্বাচন করুন</div>
                  <p className="text-muted text-sm mt-8">উপরের ড্রপডাউন থেকে নির্দিষ্ট বিষয় নির্বাচন করলে উক্ত বিষয়ের সকল শিক্ষার্থীর ফলাফল ও পরিসংখ্যান দেখা যাবে।</p>
                </div>
              ) : (
                (() => {
                  const currentSub = subjects.find(s => s._id === subjectViewSubId);
                  const subMax = Number(currentSub?.totalMarks) || 100;

                  const filtered = subjectViewMarks.filter(m => {
                    if (!subjectViewSearch.trim()) return true;
                    const q = parseBnToEnNumber(subjectViewSearch.trim().toLowerCase());
                    const name = (m.student?.fullName || m.student?.user?.fullName || `${m.student?.user?.firstName || ''} ${m.student?.user?.lastName || ''}`).toLowerCase();
                    const roll = String(m.student?.currentEnrollment?.rollNumber || '').toLowerCase();
                    const sId = String(m.student?.studentId || '').toLowerCase();
                    return name.includes(subjectViewSearch.toLowerCase()) || roll.includes(q) || sId.includes(q);
                  });

                  // Stats calculation
                  const appearedCount = filtered.length;
                  const marksList = filtered.map(m => Number(m.marksObtained) || 0);
                  const highestMark = marksList.length > 0 ? Math.max(...marksList) : 0;
                  const avgMark = marksList.length > 0 ? (marksList.reduce((a, b) => a + b, 0) / marksList.length).toFixed(1) : 0;
                  const passedCount = filtered.filter(m => {
                    const marks = Number(m.marksObtained) || 0;
                    const pct = subMax > 0 ? (marks / subMax) * 100 : marks;
                    return pct >= 33;
                  }).length;
                  const passRate = appearedCount > 0 ? Math.round((passedCount / appearedCount) * 100) : 0;

                  const allFilteredIds = filtered.map(m => String(m.student?._id || m._id));
                  const isAllSelected = allFilteredIds.length > 0 && allFilteredIds.every(id => selectedStudentCheckboxes.has(id));

                  return (
                    <div className="animate-slide-up">
                      {/* Summary Metrics */}
                      <div className="grid grid-5 mb-20" style={{ gap: '12px' }}>
                        <div className="card text-center" style={{ padding: '14px', borderLeft: '4px solid var(--primary)' }}>
                          <div className="text-muted text-xs">মোট পরীক্ষার্থী</div>
                          <div className="font-bold text-xl">{appearedCount} জন</div>
                        </div>
                        <div className="card text-center" style={{ padding: '14px', borderLeft: '4px solid #10b981' }}>
                          <div className="text-muted text-xs">সর্বোচ্চ নম্বর</div>
                          <div className="font-bold text-xl" style={{ color: '#059669' }}>
                            {highestMark} / {subMax}
                          </div>
                        </div>
                        <div className="card text-center" style={{ padding: '14px', borderLeft: '4px solid #0284c7' }}>
                          <div className="text-muted text-xs">গড় প্রাপ্ত নম্বর</div>
                          <div className="font-bold text-xl" style={{ color: '#0284c7' }}>
                            {avgMark}
                          </div>
                        </div>
                        <div className="card text-center" style={{ padding: '14px', borderLeft: '4px solid #8b5cf6' }}>
                          <div className="text-muted text-xs">পাস করেছে</div>
                          <div className="font-bold text-xl" style={{ color: '#7c3aed' }}>
                            {passedCount} জন
                          </div>
                        </div>
                        <div className="card text-center" style={{ padding: '14px', borderLeft: '4px solid #f59e0b' }}>
                          <div className="text-muted text-xs">পাসের হার</div>
                          <div className="font-bold text-xl" style={{ color: '#d97706' }}>
                            {passRate}%
                          </div>
                        </div>
                      </div>

                      {/* Selection Toolbar */}
                      <div style={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        marginBottom: '10px', padding: '8px 12px', background: 'var(--bg-secondary)',
                        borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '0.85rem'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontWeight: 600 }}>
                            <input
                              type="checkbox"
                              checked={isAllSelected}
                              onChange={() => handleToggleSelectAll(filtered)}
                              style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                            />
                            <span>সবাইকে নির্বাচন করুন</span>
                          </label>
                          <span className="text-muted">({selectedStudentCheckboxes.size}/{appearedCount} জন টিকমার্ককৃত)</span>
                        </div>
                        <div className="text-muted text-xs">
                          * প্রিন্ট করার সময় শুধুমাত্র টিকমার্ক দেওয়া শিক্ষার্থীদের তালিকা প্রিন্ট হবে।
                        </div>
                      </div>

                      {/* Table */}
                      {filtered.length === 0 ? (
                        <div className="card empty-state">
                          <AlertCircle size={40} style={{ opacity: 0.3 }} />
                          <div className="empty-state-title mt-12">কোনো ফলাফল পাওয়া যায়নি</div>
                          <p className="text-muted text-sm mt-4">এই বিষয়ের জন্য এখনও কোনো নম্বর এন্ট্রি করা হয়নি।</p>
                        </div>
                      ) : (
                        <div className="card table-container" style={{ padding: 0 }}>
                          <>

                          <div className="mobile-cards exam-filtered-result-cards" style={{ padding: 0 }}>
                            <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleToggleSelectAll(filtered)} style={{ marginBottom: '12px' }}>
                              {isAllSelected ? 'সব বাতিল করুন' : 'সবাইকে নির্বাচন করুন'}
                            </button>
                            {filtered.map(m => {
                              const stId = String(m.student?._id || m._id);
                              const isChecked = selectedStudentCheckboxes.has(stId);
                              const marks = Number(m.marksObtained) || 0;
                              const pct = subMax > 0 ? Math.round((marks / subMax) * 100) : marks;
                              const grade = calculateGrade(marks, subMax);
                              const isPass = pct >= 33;
                              const stName = m.student?.fullName || m.student?.user?.fullName || `${m.student?.user?.firstName || ''} ${m.student?.user?.lastName || ''}`.trim() || '—';
                              const roll = m.student?.currentEnrollment?.rollNumber || '—';
                              const sId = m.student?.studentId || '—';
                              return (
                                <div key={stId} className="mobile-card-item" style={isChecked ? { border: '1.5px solid var(--primary-500)' } : undefined}>
                                  <div className="mobile-card-top">
                                    <input
                                      type="checkbox" checked={isChecked}
                                      onChange={() => handleToggleStudent(stId)}
                                      style={{ width: '18px', height: '18px', marginTop: '4px', cursor: 'pointer', flexShrink: 0 }}
                                    />
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '6px' }}>
                                        <h4 className="mobile-card-name">{stName}</h4>
                                        <span className={`badge ${isPass ? 'badge-active' : 'badge-danger'}`} style={{ fontSize: '0.7rem', padding: '2px 8px', flexShrink: 0 }}>
                                          {isPass ? 'উত্তীর্ণ' : 'অনুত্তীর্ণ'}
                                        </span>
                                      </div>
                                      <div className="mobile-card-sub">রোল: {roll} • আইডি: {sId}</div>
                                    </div>
                                  </div>
                                  <div className="mobile-info-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                                    <div><span className="lbl">প্রাপ্ত নম্বর</span><span className="val">{marks} / {subMax}</span></div>
                                    <div><span className="lbl">শতকরা</span><span className="val">{pct}%</span></div>
                                    <div><span className="lbl">গ্রেড</span><span className="val">{grade}</span></div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
<div className="desktop-table-view">
<table className="table">
                            <thead>
                              <tr>
                                <th style={{ width: '45px', textAlign: 'center' }}>
                                  <input
                                    type="checkbox"
                                    checked={isAllSelected}
                                    onChange={() => handleToggleSelectAll(filtered)}
                                    title="সবাইকে নির্বাচন"
                                    style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                                  />
                                </th>
                                <th style={{ width: '60px', textAlign: 'center' }}>রোল</th>
                                <th>শিক্ষার্থীর নাম</th>
                                <th style={{ width: '100px', textAlign: 'center' }}>শিক্ষার্থী আইডি</th>
                                <th style={{ width: '130px', textAlign: 'center' }}>প্রাপ্ত নম্বর (পূর্ণমান {subMax})</th>
                                <th style={{ width: '90px', textAlign: 'center' }}>শতকরা</th>
                                <th style={{ width: '90px', textAlign: 'center' }}>গ্রেড</th>
                                <th style={{ width: '110px', textAlign: 'center' }}>ফলাফল</th>
                              </tr>
                            </thead>
                            <tbody>
                              {filtered.map(m => {
                                const stId = String(m.student?._id || m._id);
                                const isChecked = selectedStudentCheckboxes.has(stId);
                                const marks = Number(m.marksObtained) || 0;
                                const pct = subMax > 0 ? Math.round((marks / subMax) * 100) : marks;
                                const grade = calculateGrade(marks, subMax);
                                const isPass = pct >= 33;
                                const stName = m.student?.fullName || m.student?.user?.fullName || `${m.student?.user?.firstName || ''} ${m.student?.user?.lastName || ''}`.trim() || '—';
                                const roll = m.student?.currentEnrollment?.rollNumber || '—';
                                const sId = m.student?.studentId || '—';

                                return (
                                  <tr key={stId} style={{ background: isChecked ? 'rgba(15, 118, 110, 0.03)' : undefined }}>
                                    <td style={{ textAlign: 'center' }}>
                                      <input
                                        type="checkbox"
                                        checked={isChecked}
                                        onChange={() => handleToggleStudent(stId)}
                                        style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                                      />
                                    </td>
                                    <td style={{ textAlign: 'center', fontFamily: 'Inter', fontWeight: 600 }}>{roll}</td>
                                    <td>
                                      <div className="font-semibold">{stName}</div>
                                      {m.student?.currentEnrollment?.section && (
                                        <div className="text-xs text-muted">সেকশন: {m.student.currentEnrollment.section}</div>
                                      )}
                                    </td>
                                    <td style={{ textAlign: 'center', fontFamily: 'Inter', fontSize: '0.85rem' }}>{sId}</td>
                                    <td style={{ textAlign: 'center', fontFamily: 'Inter', fontWeight: 700, color: 'var(--primary)', fontSize: '1rem' }}>
                                      {marks} <span className="text-muted text-xs" style={{ fontWeight: 400 }}>/ {subMax}</span>
                                    </td>
                                    <td style={{ textAlign: 'center', fontFamily: 'Inter', fontWeight: 600 }}>{pct}%</td>
                                    <td style={{ textAlign: 'center' }}>
                                      <span className={`badge ${getGradeBadgeClass(grade)}`} style={{ minWidth: '40px', justifyContent: 'center' }}>
                                        {grade}
                                      </span>
                                    </td>
                                    <td style={{ textAlign: 'center' }}>
                                      <span className={`badge ${isPass ? 'badge-active' : 'badge-danger'}`}>
                                        {isPass ? 'উত্তীর্ণ' : 'অনুত্তীর্ণ'}
                                      </span>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
</div>
</>
                        </div>
                      )}
                    </div>
                  );
                })()
              )}
            </div>
          )}

          {/* TAB 4: MERIT LIST VIEW */}
          {examViewMode === 'merit' && (
            <div className="animate-slide-up">
              {/* Filter Bar */}
              <div className="card mb-20 no-print" style={{ padding: '16px 20px' }}>
                <div className="flex gap-16" style={{ alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                  <div className="flex gap-12" style={{ alignItems: 'flex-end', flexWrap: 'wrap' }}>
                    <div className="form-group" style={{ marginBottom: 0, minWidth: '180px' }}>
                      <label className="form-label text-xs">সেকশন ফিল্টার</label>
                      <select
                        className="form-input form-select"
                        value={meritSection}
                        onChange={(e) => {
                          const sec = e.target.value;
                          setMeritSection(sec);
                          loadMeritListData(sec);
                        }}
                      >
                        <option value="all">সকল সেকশন (সম্পূর্ণ শ্রেণি)</option>
                        {SECTION_OPTIONS.map((sec, idx) => (
                          <option key={idx} value={sec}>সেকশন {sec}</option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => loadMeritListData(meritSection)}
                      disabled={meritLoading}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                    >
                      <RefreshCw size={14} className={meritLoading ? 'animate-spin' : ''} /> রিফ্রেশ তালিকা
                    </button>

                    {!isStudentOrGuardian && (
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => navigate('/students/promote')}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                        title="এই মেধা তালিকার ভিত্তিতে শিক্ষার্থীদের পরবর্তী ক্লাসে প্রমোশন ও নতুন রোল নম্বর নির্ধারণ করুন"
                      >
                        <GraduationCap size={16} style={{ color: 'var(--primary)' }} /> 🎓 মেধা অনুযায়ী নতুন ক্লাসে রোল দিন
                      </button>
                    )}

                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setIsMeritPrintModalOpen(true)}
                      disabled={meritLoading || meritList.length === 0}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                    >
                      <Printer size={16} /> 🖨️ মেধা তালিকা প্রিন্ট করুন
                    </button>
                  </div>
                </div>
              </div>

              {/* KPI Summary Cards */}
              <div className="grid grid-4 mb-20">
                <div className="card text-center" style={{ padding: '16px', borderLeft: '4px solid var(--primary)' }}>
                  <div className="text-xs text-muted font-semibold">মোট পরীক্ষার্থী</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary)' }}>
                    {meritList.length} জন
                  </div>
                </div>
                <div className="card text-center" style={{ padding: '16px', borderLeft: '4px solid #10b981' }}>
                  <div className="text-xs text-muted font-semibold">কৃতকার্য (পাস)</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#10b981' }}>
                    {meritList.filter(m => m.isPassed).length} জন
                  </div>
                </div>
                <div className="card text-center" style={{ padding: '16px', borderLeft: '4px solid #ef4444' }}>
                  <div className="text-xs text-muted font-semibold">অকৃতকার্য (ফেল)</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ef4444' }}>
                    {meritList.filter(m => m.subjectsCountWithMarks > 0 && !m.isPassed).length} জন
                  </div>
                </div>
                <div className="card text-center" style={{ padding: '16px', borderLeft: '4px solid #f59e0b', background: 'rgba(245, 158, 11, 0.04)' }}>
                  <div className="text-xs text-muted font-semibold">🥇 ১ম স্থান অর্জনকারী</div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#d97706', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {meritList.find(m => m.rankNum === 1)?.student?.user?.fullName ||
                     meritList.find(m => m.rankNum === 1)?.student?.user?.firstName || '—'}
                  </div>
                  {meritList.find(m => m.rankNum === 1) && (
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      প্রাপ্ত নম্বর: {meritList.find(m => m.rankNum === 1)?.totalObtained} ({meritList.find(m => m.rankNum === 1)?.percentage}%)
                    </div>
                  )}
                </div>
              </div>

              {/* Merit Table */}
              {meritLoading ? (
                <div className="card flex-center" style={{ padding: '60px' }}>
                  <div className="spinner"></div>
                </div>
              ) : meritList.length === 0 ? (
                <div className="card empty-state">
                  <Trophy size={48} style={{ opacity: 0.3 }} />
                  <div className="empty-state-title mt-16">মেধা তালিকা লোড হয়নি</div>
                  <p className="text-muted text-sm mt-8">রিফ্রেশ বাটনে ক্লিক করে ফলাফল লোড করুন।</p>
                </div>
              ) : (
                <div className="card table-container" style={{ padding: 0, overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
                  <>

                  <div className="mobile-cards exam-merit-cards" style={{ padding: 0 }}>
                    {meritList.map((item, idx) => {
                      const student = item.student;
                      const roll = student.currentEnrollment?.rollNumber || '—';
                      const studentName = student.user?.fullName || `${student.user?.firstName || ''} ${student.user?.lastName || ''}`.trim();
                      return (
                        <div key={student._id || idx} className="mobile-card-item">
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '6px' }}>
                            <div style={{ minWidth: 0 }}>
                              <h4 className="mobile-card-name">{studentName}</h4>
                              <div className="mobile-card-sub">আইডি: {student.studentId} • রোল: {roll}</div>
                            </div>
                            <span style={{ fontSize: '0.75rem', fontWeight: 800, padding: '2px 8px', borderRadius: '999px', flexShrink: 0, background: 'var(--bg-tertiary)', color: 'var(--text-primary)' }}>
                              {item.rankText}
                            </span>
                          </div>
                          {meritSubjectsList.length > 0 && (
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                              {meritSubjectsList.map(sub => {
                                const rec = item.studentMarksObj?.[sub._id];
                                const rawScore = rec?.marksObtained;
                                const score = (rawScore !== null && typeof rawScore === 'object') ? (rawScore.marksObtained ?? '') : (rawScore ?? '');
                                const hasScore = score !== null && score !== undefined && score !== '';
                                return (
                                  <span key={sub._id} className="badge badge-info" style={{ fontSize: '0.75rem', padding: '3px 8px' }}>
                                    {sub.name}: {hasScore ? score : '—'}
                                  </span>
                                );
                              })}
                            </div>
                          )}
                          <div className="mobile-info-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                            <div><span className="lbl">সর্বমোট মার্ক</span><span className="val">{item.subjectsCountWithMarks === 0 ? '—' : `${item.totalObtained} / ${item.totalFullMarks || 100}`}</span></div>
                            <div><span className="lbl">শতকরা / জিপিএ</span><span className="val">{item.subjectsCountWithMarks === 0 ? '—' : `${item.percentage}% / ${item.gpa || '0.00'}`}</span></div>
                            <div><span className="lbl">গ্রেড / স্ট্যাটাস</span><span className="val">{item.overallGrade} • {item.subjectsCountWithMarks === 0 ? 'অনুপস্থিত' : item.isIncomplete ? 'অসম্পূর্ণ' : item.isPassed ? 'উত্তীর্ণ' : 'অনুত্তীর্ণ'}</span></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
<div className="desktop-table-view">
<table className="table" style={{ width: '100%', minWidth: `${680 + (meritSubjectsList.length * 105)}px` }}>
                    <thead>
                      <tr>
                        <th style={{ width: '50px', textAlign: 'center' }}>ক্রম</th>
                        <th style={{ minWidth: '180px' }}>শিক্ষার্থীর নাম ও আইডি</th>
                        <th style={{ width: '70px', textAlign: 'center' }}>রোল</th>
                        {meritSubjectsList.map(sub => (
                          <th key={sub._id} style={{ textAlign: 'center', minWidth: '100px', whiteSpace: 'nowrap' }}>
                            <div>{sub.name}</div>
                            <div style={{ fontSize: '0.75rem', fontWeight: 600, opacity: 0.85 }}>({sub.totalMarks || 100})</div>
                          </th>
                        ))}
                        <th style={{ textAlign: 'center', minWidth: '120px' }}>সর্বমোট মার্ক</th>
                        <th style={{ minWidth: '130px', textAlign: 'center' }}>স্থান</th>
                        <th style={{ textAlign: 'center', width: '75px' }}>গ্রেড</th>
                        <th style={{ textAlign: 'center', width: '80px' }}>জিপিএ</th>
                        <th style={{ textAlign: 'center', width: '85px' }}>শতকরা হার</th>
                        <th style={{ textAlign: 'center', minWidth: '110px' }}>স্ট্যাটাস</th>
                      </tr>
                    </thead>
                    <tbody>
                      {meritList.map((item, idx) => {
                        const student = item.student;
                        const roll = student.currentEnrollment?.rollNumber || '—';
                        const studentName = student.user?.fullName || `${student.user?.firstName || ''} ${student.user?.lastName || ''}`.trim();
                        const isTop1 = item.rankNum === 1;
                        const isTop2 = item.rankNum === 2;
                        const isTop3 = item.rankNum === 3;

                        return (
                          <tr 
                            key={student._id || idx}
                            style={{
                              background: isTop1 ? 'rgba(245, 158, 11, 0.08)' : isTop2 ? 'rgba(100, 116, 139, 0.05)' : isTop3 ? 'rgba(217, 119, 6, 0.05)' : 'transparent'
                            }}
                          >
                            <td style={{ textAlign: 'center', fontWeight: 700, color: 'var(--text-muted)' }}>
                              {toBnNumber(idx + 1)}
                            </td>
                            <td>
                              <div className="font-semibold" style={{ fontSize: '0.92rem' }}>
                                {studentName}
                              </div>
                              <div className="text-xs text-muted">
                                আইডি: {student.studentId} • সেকশন: {student.currentEnrollment?.section?.name || (typeof student.currentEnrollment?.section === 'string' ? student.currentEnrollment.section : '—')}
                              </div>
                            </td>
                            <td style={{ textAlign: 'center', fontFamily: 'Inter', fontWeight: 700, fontSize: '0.95rem' }}>
                              {roll}
                            </td>
                            {meritSubjectsList.map(sub => {
                              const rec = item.studentMarksObj?.[sub._id];
                              const rawScore = rec?.marksObtained;
                              const score = (rawScore !== null && typeof rawScore === 'object') ? (rawScore.marksObtained ?? '') : (rawScore ?? '');
                              const hasScore = score !== null && score !== undefined && score !== '';
                              const subFullMarks = Number(sub.totalMarks) || 100;
                              const isSubFail = hasScore && Number(score) < subFullMarks * 0.33;

                              return (
                                <td 
                                  key={sub._id} 
                                  style={{ 
                                    textAlign: 'center', 
                                    fontFamily: 'Inter', 
                                    fontWeight: 700, 
                                    fontSize: '0.95rem',
                                    color: isSubFail ? '#dc2626' : (hasScore ? '#0f172a' : 'var(--text-muted)'),
                                    background: isSubFail ? 'rgba(239, 68, 68, 0.06)' : 'transparent'
                                  }}
                                >
                                  {hasScore ? score : '—'}
                                </td>
                              );
                            })}
                            <td style={{ textAlign: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: '0.95rem', color: '#0f766e' }}>
                              {item.subjectsCountWithMarks === 0 ? '—' : `${item.totalObtained} / ${item.totalFullMarks || 100}`}
                            </td>
                            <td style={{ textAlign: 'center' }}>
                              <span 
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  fontWeight: 800,
                                  fontSize: isTop1 || isTop2 || isTop3 ? '0.92rem' : '0.85rem',
                                  color: isTop1 ? '#b45309' : isTop2 ? '#475569' : isTop3 ? '#c2410c' : 'inherit',
                                  padding: '4px 8px',
                                  borderRadius: '6px',
                                  background: isTop1 ? '#fef3c7' : isTop2 ? '#f1f5f9' : isTop3 ? '#ffedd5' : 'transparent',
                                  border: isTop1 ? '1px solid #fde68a' : isTop2 ? '1px solid #cbd5e1' : isTop3 ? '1px solid #fed7aa' : 'none'
                                }}
                              >
                                {item.rankText}
                              </span>
                            </td>
                            <td style={{ textAlign: 'center' }}>
                              <span className={`badge ${getGradeBadgeClass(item.overallGrade)}`} style={{ fontSize: '0.85rem', width: '45px', justifyContent: 'center' }}>
                                {item.overallGrade}
                              </span>
                            </td>
                            <td style={{ textAlign: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: '0.92rem', color: item.overallGrade === 'F' ? '#dc2626' : (item.gpa === '5.00' ? '#0f766e' : '#1e293b') }}>
                              {item.subjectsCountWithMarks === 0 ? '—' : (item.gpa || '0.00')}
                            </td>
                            <td style={{ textAlign: 'center', fontFamily: 'Inter', fontWeight: 700 }}>
                              {item.subjectsCountWithMarks === 0 ? '—' : `${item.percentage}%`}
                            </td>
                            <td style={{ textAlign: 'center' }}>
                              {item.subjectsCountWithMarks === 0 ? (
                                <span className="badge badge-muted">অনুপস্থিত</span>
                              ) : item.isIncomplete ? (
                                <span className="badge badge-warning" style={{ background: '#fef3c7', color: '#b45309', border: '1px solid #fde68a' }}>অসম্পূর্ণ</span>
                              ) : item.isPassed ? (
                                <span className="badge badge-active">উত্তীর্ণ (Pass)</span>
                              ) : (
                                <span className="badge badge-danger">অনুত্তীর্ণ (Fail)</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
</div>
</>
                </div>
              )}
            </div>
          )}

          {/* Routine View inside Selected Exam */}
          {examViewMode === 'routine' && renderExamRoutineWorkspace(true)}

          {/* Seat Plan View inside Selected Exam */}
          {examViewMode === 'seat_plan' && (
            <SeatPlanGenerator selectedExam={selectedExam} classes={classes} user={user} />
          )}

          {/* Admit Card View inside Selected Exam */}
          {examViewMode === 'admit_card' && (
            <AdmitCardGenerator exams={exams} classes={classes} />
          )}

          {/* Hifz/Najera/Maktab Results inside Selected Exam */}
          {examViewMode === 'hifz_results' && (
            <HifzResultsWorkspace embedded />
          )}

          {/* Official Footer Signatures for Exam Results Print */}
          <div className="print-only">
            <PrintFooterSignatures roles={selectedSignatureRoles} style={{ marginTop: '40px' }} />
          </div>
        </div>
      ) : examViewMode === 'annual_combined' ? (
        // ANNUAL COMBINED MERIT LIST WORKSPACE
        <div className="animate-fade-in">
          <div className="page-header no-print">
            <div className="flex gap-16" style={{ alignItems: 'center' }}>
              <button className="btn btn-secondary btn-icon" onClick={handleInPageBack}>
                <ArrowLeft size={18} />
              </button>
              <div>
                <h1 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Trophy size={22} style={{ color: '#d97706' }} />
                  <span>বার্ষিক সমন্বিত মেধা তালিকা (Annual Combined Merit List)</span>
                </h1>
                <p className="page-subtitle">১ম + ২য় + ৩য় সাময়িক পরীক্ষার মোট প্রাপ্ত নম্বরের ভিত্তিতে চূড়ান্ত সম্মিলিত মেধা স্থান</p>
              </div>
            </div>

            <div className="flex gap-8">
              <button
                className="btn btn-secondary"
                onClick={handlePrintAnnualMeritList}
                disabled={annualLoading || !annualData || annualData.rankings?.length === 0}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <Printer size={16} />
                <span>প্রিন্ট করুন</span>
              </button>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="card mb-20 no-print" style={{ padding: '16px', background: 'var(--bg-card)' }}>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
              {isStudentOrGuardian ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '220px', flexWrap: 'wrap' }}>
                  <label className="form-label" style={{ margin: 0, fontWeight: 600 }}>শ্রেণি:</label>
                  {isGuardian && guardianChildren.length > 1 ? (
                    <select
                      className="form-input form-select"
                      style={{ marginBottom: 0, minWidth: '200px' }}
                      value={annualSelectedClass}
                      onChange={e => {
                        const cid = e.target.value;
                        setAnnualSelectedClass(cid);
                        loadAnnualCombinedRankings(cid, annualSelectedSection);
                      }}
                    >
                      {guardianChildren.map(kid => {
                        const cId = kid.currentEnrollment?.classLevel?._id || kid.currentEnrollment?.classLevel;
                        const cName = kid.currentEnrollment?.classLevel?.name || kid.currentEnrollment?.className || 'শ্রেণি';
                        const kidName = kid.user?.fullName || kid.name;
                        return (
                          <option key={kid._id} value={cId}>{cName} ({kidName})</option>
                        );
                      })}
                    </select>
                  ) : (
                    <span className="badge badge-info" style={{ fontSize: '0.9rem', padding: '6px 14px' }}>
                      {classes.find(c => String(c._id) === String(annualSelectedClass))?.name || studentOwnClass?.name || 'আপনার শ্রেণি'}
                    </span>
                  )}
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '220px' }}>
                  <label className="form-label" style={{ margin: 0, fontWeight: 600 }}>শ্রেণি নির্বাচন:</label>
                  <select
                    className="form-input form-select"
                    style={{ marginBottom: 0 }}
                    value={annualSelectedClass}
                    onChange={e => {
                      const cid = e.target.value;
                      setAnnualSelectedClass(cid);
                      loadAnnualCombinedRankings(cid, annualSelectedSection);
                    }}
                  >
                    {classes.map(c => (
                      <option key={c._id} value={c._id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              )}

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '180px' }}>
                <label className="form-label" style={{ margin: 0, fontWeight: 600 }}>সেকশন:</label>
                <select
                  className="form-input form-select"
                  style={{ marginBottom: 0 }}
                  value={annualSelectedSection}
                  onChange={e => {
                    const sec = e.target.value;
                    setAnnualSelectedSection(sec);
                    loadAnnualCombinedRankings(annualSelectedClass, sec);
                  }}
                >
                  <option value="all">সকল সেকশন</option>
                  {SECTION_OPTIONS.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <button
                className="btn btn-primary btn-sm"
                onClick={() => loadAnnualCombinedRankings(annualSelectedClass, annualSelectedSection)}
                disabled={annualLoading}
                style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <RefreshCw size={14} className={annualLoading ? 'spinner' : ''} />
                <span>রিফ্রেশ</span>
              </button>
            </div>
          </div>

          {/* Metrics Summary Cards */}
          {annualData && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px', marginBottom: '20px' }} className="no-print">
              <div className="card" style={{ padding: '16px', borderLeft: '4px solid #0284c7' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>মোট পরীক্ষার্থী</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0284c7', marginTop: '4px' }}>
                  {annualData.rankings?.length || 0} জন
                </div>
              </div>

              <div className="card" style={{ padding: '16px', borderLeft: '4px solid #10b981' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>১ম স্থান অধিকারী (Annual Top)</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#10b981', marginTop: '4px' }}>
                  {annualData.rankings?.find(r => r.rank === 1)?.name || '—'}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  প্রাপ্ত নম্বর: {annualData.rankings?.find(r => r.rank === 1)?.grandTotalObtained || 0}
                </div>
              </div>

              <div className="card" style={{ padding: '16px', borderLeft: '4px solid #f59e0b' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>টার্ম পরীক্ষা উপস্থিতি</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-primary)', marginTop: '6px', lineHeight: 1.4 }}>
                  <div>১ম সাময়িক: <strong>{annualData.termExams?.term1?.name || 'অনুপলব্ধ'}</strong></div>
                  <div>২য় সাময়িক: <strong>{annualData.termExams?.term2?.name || 'অনুপলব্ধ'}</strong></div>
                  <div>৩য় সাময়িক: <strong>{annualData.termExams?.term3?.name || 'অনুপলব্ধ'}</strong></div>
                </div>
              </div>
            </div>
          )}

          {/* Combined Table */}
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            {annualLoading ? (
              <div style={{ padding: '60px', textAlign: 'center' }}>
                <div className="spinner" style={{ margin: '0 auto 12px' }}></div>
                <div className="text-muted">বার্ষিক সমন্বিত মেধা তালিকা তৈরি হচ্ছে...</div>
              </div>
            ) : !annualData || annualData.rankings?.length === 0 ? (
              <div className="card empty-state text-center" style={{ padding: '40px' }}>
                <Trophy size={42} style={{ opacity: 0.3, margin: '0 auto 12px' }} />
                <h4>কোনো মেধা তালিকা পাওয়া যায়নি</h4>
                <p className="text-muted text-sm">এই শ্রেণির কোনো সাময়িক পরীক্ষার নম্বর এন্ট্রি পাওয়া যায়নি।</p>
              </div>
            ) : (
              <div className="table-responsive">
                <>

                <div className="mobile-cards exam-annual-merit-cards" style={{ padding: 0 }}>
                  {annualData.rankings.map((st) => (
                    <div key={st.studentId} className="mobile-card-item">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '6px' }}>
                        <div style={{ minWidth: 0 }}>
                          <h4 className="mobile-card-name">{st.name}</h4>
                          <div className="mobile-card-sub">আইডি: {st.studentCode} • রোল: {st.rollNumber || '—'}</div>
                        </div>
                        <span style={{ fontSize: '0.75rem', fontWeight: 800, padding: '2px 8px', borderRadius: '999px', flexShrink: 0, background: 'var(--bg-tertiary)', color: 'var(--text-primary)' }}>
                          {st.rankText}
                        </span>
                      </div>
                      <div className="mobile-info-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                        <div><span className="lbl">১ম সাময়িক</span><span className="val">{st.term1Obtained} / {st.term1Max}</span></div>
                        <div><span className="lbl">২য় সাময়িক</span><span className="val">{st.term2Obtained} / {st.term2Max}</span></div>
                        <div><span className="lbl">৩য় সাময়িক</span><span className="val">{st.term3Obtained} / {st.term3Max}</span></div>
                        <div><span className="lbl">সর্বমোট</span><span className="val" style={{ color: '#d97706' }}>{st.grandTotalObtained} / {st.grandTotalMaxMarks}</span></div>
                        <div><span className="lbl">শতকরা</span><span className="val">{st.overallPercentage}%</span></div>
                        <div><span className="lbl">গ্রেড</span><span className="val">{st.overallGrade}</span></div>
                      </div>
                    </div>
                  ))}
                </div>
<div className="desktop-table-view">
<table className="table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
                  <thead>
                    <tr style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)' }}>
                      <th style={{ padding: '12px 14px', width: '140px', textAlign: 'center' }}>বার্ষিক মেধা স্থান</th>
                      <th style={{ padding: '12px 14px', width: '60px', textAlign: 'center' }}>রোল</th>
                      <th style={{ padding: '12px 14px' }}>শিক্ষার্থীর নাম ও আইডি</th>
                      <th style={{ padding: '12px 14px', textAlign: 'center' }}>১ম সাময়িক</th>
                      <th style={{ padding: '12px 14px', textAlign: 'center' }}>২য় সাময়িক</th>
                      <th style={{ padding: '12px 14px', textAlign: 'center' }}>৩য় সাময়িক</th>
                      <th style={{ padding: '12px 14px', textAlign: 'center', background: 'rgba(245, 158, 11, 0.08)' }}>সর্বমোট নম্বর (Grand Total)</th>
                      <th style={{ padding: '12px 14px', textAlign: 'center' }}>শতকরা (%)</th>
                      <th style={{ padding: '12px 14px', textAlign: 'center' }}>গ্রেড</th>
                    </tr>
                  </thead>
                  <tbody>
                    {annualData.rankings.map((st) => (
                      <tr key={st.studentId} style={{ borderBottom: '1px solid var(--border-color)' }}>
                        <td style={{ textAlign: 'center', padding: '10px 14px' }}>
                          <span style={{
                            display: 'inline-block',
                            padding: '3px 8px',
                            borderRadius: '16px',
                            fontWeight: 700,
                            fontSize: '0.82rem',
                            background: st.rank === 1 ? '#fef3c7' : st.rank === 2 ? '#f1f5f9' : st.rank === 3 ? '#ffedd5' : 'transparent',
                            color: st.rank === 1 ? '#b45309' : st.rank === 2 ? '#475569' : st.rank === 3 ? '#c2410c' : 'var(--text-secondary)'
                          }}>
                            {st.rankText}
                          </span>
                        </td>
                        <td style={{ textAlign: 'center', fontFamily: 'monospace', fontWeight: 600 }}>
                          {st.rollNumber || '—'}
                        </td>
                        <td style={{ padding: '10px 14px' }}>
                          <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{st.name}</div>
                          <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>আইডি: {st.studentCode}</div>
                        </td>
                        <td style={{ textAlign: 'center' }}>
                          {st.term1Obtained} <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>/ {st.term1Max}</span>
                        </td>
                        <td style={{ textAlign: 'center' }}>
                          {st.term2Obtained} <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>/ {st.term2Max}</span>
                        </td>
                        <td style={{ textAlign: 'center' }}>
                          {st.term3Obtained} <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>/ {st.term3Max}</span>
                        </td>
                        <td style={{ textAlign: 'center', fontWeight: 800, color: '#d97706', fontSize: '0.98rem', background: 'rgba(245, 158, 11, 0.05)' }}>
                          {st.grandTotalObtained} <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>/ {st.grandTotalMaxMarks}</span>
                        </td>
                        <td style={{ textAlign: 'center', fontWeight: 600 }}>
                          {st.overallPercentage}%
                        </td>
                        <td style={{ textAlign: 'center' }}>
                          <span className={`badge ${getGradeBadgeClass(st.overallGrade)}`} style={{ fontSize: '0.8rem' }}>
                            {st.overallGrade}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
</div>
</>
              </div>
            )}
          </div>
        </div>
      ) : examViewMode === 'seat_plan' ? (
        <div className="animate-fade-in">
          <div className="page-header no-print">
            <div className="flex gap-16" style={{ alignItems: 'center' }}>
              <button className="btn btn-secondary btn-icon" onClick={handleInPageBack}>
                <ArrowLeft size={18} />
              </button>
              <div>
                <h1 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <LayoutGrid size={22} style={{ color: '#059669' }} />
                  <span>পরীক্ষার সিট প্ল্যান কার্ড (Exam Seat Plan)</span>
                </h1>
                <p className="page-subtitle">ডাটাবেজ থেকে শিক্ষার্থী নির্বাচন করে একসাথে ব্যাচ সিট প্ল্যান তৈরি ও প্রিন্ট করুন</p>
              </div>
            </div>
          </div>
          <SeatPlanGenerator selectedExam={null} classes={classes} user={user} />
        </div>
      ) : examViewMode === 'admit_card' ? (
        <div className="animate-fade-in">
          <div className="page-header no-print">
            <div className="flex gap-16" style={{ alignItems: 'center' }}>
              <button className="btn btn-secondary btn-icon" onClick={handleInPageBack}>
                <ArrowLeft size={18} />
              </button>
              <div>
                <h1 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FileText size={22} style={{ color: '#0284c7' }} />
                  <span>প্রবেশপত্র জেনারেটর (Batch Admit Card)</span>
                </h1>
                <p className="page-subtitle">ডাটাবেজ থেকে শ্রেণি ও শিক্ষার্থী নির্বাচন করে ব্যাচ প্রবেশপত্র তৈরি ও প্রিন্ট করুন</p>
              </div>
            </div>
          </div>
          <AdmitCardGenerator exams={exams} classes={classes} />
        </div>
      ) : examViewMode === 'routine' ? (
        renderExamRoutineWorkspace(false)
      ) : examViewMode === 'hifz_results' ? (
        <div className="animate-fade-in">
          <div className="page-header no-print">
            <div className="flex gap-16" style={{ alignItems: 'center' }}>
              <button className="btn btn-secondary btn-icon" onClick={handleInPageBack}>
                <ArrowLeft size={18} />
              </button>
              <div>
                <h1 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <BookOpen size={22} style={{ color: '#059669' }} />
                  <span>হিফজ, নাজেরা ও মক্তব ফলাফল</span>
                </h1>
                <p className="page-subtitle">বালক ও বালিকা শাখা ➔ বিভাগ ➔ উপ-শাখা ও পরীক্ষা অনুযায়ী নম্বর এন্ট্রি ও প্রিন্ট</p>
              </div>
            </div>
          </div>
          <HifzResultsWorkspace embedded />
        </div>
      ) : (
        // EXAMS LIST
        <div>
          <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px', marginBottom: '20px' }}>
            <div style={{ minWidth: '220px' }}>
              <h1 className="page-title" style={{ marginBottom: '4px' }}>পরীক্ষা ও ফলাফল</h1>
              <p className="page-subtitle" style={{ margin: 0 }}>
                {isStudent 
                  ? 'আপনার শ্রেণির সমস্ত পরীক্ষা এবং ফলাফল বিবরণী' 
                  : isGuardian 
                    ? 'আপনার সন্তানের শ্রেণির সমস্ত পরীক্ষা এবং ফলাফল বিবরণী' 
                    : `শাখা: ${branchName} • মাদ্রাসার সমস্ত পরীক্ষা এবং পরীক্ষার ফলাফল পরিচালনা`}
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
              <button
                type="button"
                className="btn btn-secondary"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '7px 12px', fontSize: '0.82rem', whiteSpace: 'nowrap', borderColor: '#2563eb', color: '#1d4ed8', background: 'rgba(37, 99, 235, 0.08)' }}
                onClick={() => {
                  navigateToSubView('routine');
                  if (isStudentOrGuardian) {
                    loadStudentRoutine();
                  } else {
                    fetchRoutines();
                  }
                }}
              >
                <Calendar size={15} style={{ color: '#2563eb' }} />
                <span>পরীক্ষার রুটিন</span>
              </button>
              {!isStudentOrGuardian && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '7px 12px', fontSize: '0.82rem', whiteSpace: 'nowrap', borderColor: '#059669', color: '#047857', background: 'rgba(5, 150, 105, 0.08)' }}
                  onClick={() => navigateToSubView('seat_plan')}
                >
                  <LayoutGrid size={15} style={{ color: '#059669' }} />
                  <span>সিট প্ল্যান</span>
                </button>
              )}
              {!isStudentOrGuardian && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '7px 12px', fontSize: '0.82rem', whiteSpace: 'nowrap', borderColor: '#10b981', color: '#065f46', background: 'rgba(16, 185, 129, 0.12)', fontWeight: 700 }}
                  onClick={() => navigateToSubView('hifz_results')}
                >
                  <BookOpen size={15} style={{ color: '#059669' }} />
                  <span>হিফজ ও নাজেরা ফলাফল</span>
                </button>
              )}
              {!isStudentOrGuardian && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '7px 12px', fontSize: '0.82rem', whiteSpace: 'nowrap', borderColor: '#0284c7', color: '#0369a1', background: 'rgba(2, 132, 199, 0.08)' }}
                  onClick={() => navigateToSubView('admit_card')}
                >
                  <FileText size={15} style={{ color: '#0284c7' }} />
                  <span>প্রবেশপত্র</span>
                </button>
              )}
              <button
                type="button"
                className="btn btn-secondary"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '7px 12px', fontSize: '0.82rem', whiteSpace: 'nowrap', borderColor: '#f59e0b', color: '#b45309', background: 'rgba(245, 158, 11, 0.08)' }}
                onClick={() => {
                  navigateToSubView('annual_combined');
                  let cid = annualSelectedClass;
                  if (!cid) {
                    if (isStudentOrGuardian && studentOwnClass?._id) {
                      cid = studentOwnClass._id;
                    } else if (classes.length > 0) {
                      cid = classes[0]._id;
                    }
                  }
                  if (cid) {
                    setAnnualSelectedClass(cid);
                    loadAnnualCombinedRankings(cid, annualSelectedSection);
                  }
                }}
              >
                <Trophy size={15} style={{ color: '#d97706' }} />
                <span>সমন্বিত মেধা তালিকা</span>
              </button>
              {['super_admin', 'admin', 'principal', 'teacher'].includes(user?.userType) && (
                <button
                  className="btn btn-primary"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '7px 14px', fontSize: '0.82rem', whiteSpace: 'nowrap' }}
                  onClick={() => setIsModalOpen(true)}
                >
                  <Plus size={15} />
                  <span>নতুন পরীক্ষা</span>
                </button>
              )}
            </div>
          </div>

          {/* Guardian Child Selector (Multiple Children) */}
          {isGuardian && guardianChildren.length > 1 && (
            <div className="card mb-20 no-print" style={{ padding: '12px 18px', background: 'var(--card-bg, #fff)', border: '1px solid #3b82f6', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <User size={18} style={{ color: '#2563eb' }} />
                <span style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--text-primary)' }}>
                  সন্তান নির্বাচন করুন:
                </span>
              </div>
              <select
                className="form-input form-select"
                style={{ minWidth: '220px', maxWidth: '340px', marginBottom: 0, fontWeight: 600 }}
                value={selectedGuardianChildId}
                onChange={(e) => handleGuardianChildChange(e.target.value)}
              >
                {guardianChildren.map(kid => {
                  const kidName = kid.user?.fullName || `${kid.user?.firstName || ''} ${kid.user?.lastName || ''}`.trim() || kid.name || 'শিক্ষার্থী';
                  const className = kid.currentEnrollment?.classLevel?.name || kid.currentEnrollment?.className || '';
                  const roll = kid.currentEnrollment?.rollNumber ? ` (রোল: ${kid.currentEnrollment.rollNumber})` : '';
                  return (
                    <option key={kid._id} value={kid._id}>
                      {kidName} — {className}{roll}
                    </option>
                  );
                })}
              </select>
            </div>
          )}

          {/* Guardian Single Child Indicator */}
          {isGuardian && guardianChildren.length === 1 && (
            <div className="card mb-16 no-print" style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <User size={16} style={{ color: '#2563eb' }} />
              <span>শিক্ষার্থী:</span>
              <strong style={{ color: 'var(--text-primary)' }}>
                {guardianChildren[0].user?.fullName || `${guardianChildren[0].user?.firstName || ''} ${guardianChildren[0].user?.lastName || ''}`.trim()}
              </strong>
              <span className="badge badge-info" style={{ fontSize: '0.78rem', marginLeft: '4px' }}>
                {guardianChildren[0].currentEnrollment?.classLevel?.name || 'শ্রেণি'}
                {guardianChildren[0].currentEnrollment?.rollNumber ? ` • রোল: ${guardianChildren[0].currentEnrollment.rollNumber}` : ''}
              </span>
            </div>
          )}

          {/* Student Own Class Indicator */}
          {isStudent && studentOwnClass && (
            <div className="card mb-16 no-print" style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <User size={16} style={{ color: '#2563eb' }} />
              <span>আপনার শ্রেণি:</span>
              <span className="badge badge-info" style={{ fontSize: '0.82rem', marginLeft: '4px' }}>
                {studentOwnClass.name || 'শ্রেণি'}
              </span>
            </div>
          )}

          {loading ? (
            <div className="flex-center" style={{ padding: '60px' }}>
              <div className="spinner"></div>
            </div>
          ) : exams.length === 0 ? (
            <div className="card empty-state">
              <FileText size={48} style={{ opacity: 0.3 }} />
              <div className="empty-state-title mt-16">কোনো পরীক্ষা পাওয়া যায়নি</div>
              <p className="text-muted mt-8">এখনও কোনো পরীক্ষা শিডিউল করা হয়নি।</p>
            </div>
          ) : (
            <div className="grid grid-2">
              {exams.map((exam) => (
                <div key={exam._id} className="card animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="flex-between">
                    <div>
                      <h3 style={{ fontSize: '1.25rem', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span>{exam.name}</span>
                        {exam.examCategory === 'term_exam' && (
                          <span className="badge badge-info" style={{ fontSize: '0.68rem', padding: '2px 7px' }}>
                            টার্ম {exam.termNumber || 1}
                          </span>
                        )}
                        {exam.examCategory === 'monthly_test' && (
                          <span className="badge badge-success" style={{ fontSize: '0.68rem', padding: '2px 7px' }}>
                            মাসিক টেস্ট ({MONTH_OPTIONS.find(m => m.value === exam.month)?.label.split(' ')[0] || exam.month})
                          </span>
                        )}
                        {exam.examCategory === 'model_test' && (
                          <span className="badge badge-warning" style={{ fontSize: '0.68rem', padding: '2px 7px' }}>
                            মডেল টেস্ট {exam.termNumber || 1}
                          </span>
                        )}
                        {exam.examCategory === 'weekly_sabina' && (
                          <span className="badge" style={{ fontSize: '0.68rem', padding: '2px 7px', background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                            সাপ্তাহিক সবিনা পরীক্ষা
                          </span>
                        )}
                        {exam.examCategory === 'tanzim_board' && (
                          <span className="badge" style={{ fontSize: '0.68rem', padding: '2px 7px', background: 'rgba(139, 92, 246, 0.15)', color: '#8b5cf6', border: '1px solid rgba(139, 92, 246, 0.3)' }}>
                            তানজিমুল মাদারিস বোর্ড
                          </span>
                        )}
                        {exam.examCategory === 'huffaz_board' && (
                          <span className="badge" style={{ fontSize: '0.68rem', padding: '2px 7px', background: 'rgba(236, 72, 153, 0.15)', color: '#ec4899', border: '1px solid rgba(236, 72, 153, 0.3)' }}>
                            হুফফাজুল কুরআন বোর্ড
                          </span>
                        )}
                      </h3>
                      <div className="text-sm text-muted">
                        শ্রেণি: {exam.classLevel?.name || 'সকল শ্রেণি'}
                        {exam.examCategory === 'monthly_test' && (
                          <span style={{ marginLeft: '8px', color: 'var(--primary)' }}>
                            • ৪টি নির্ধারিত বিষয়
                          </span>
                        )}
                      </div>
                    </div>
                    <span className={`badge ${getStatusBadgeClass(exam.status)}`}>
                      {getStatusLabel(exam.status)}
                    </span>
                  </div>
                  
                  <div className="flex gap-16 text-sm text-muted">
                    <span>শুরু: {exam.startDate ? formatDateDDMMYYYY(exam.startDate) : 'অজানা'}</span>
                    {exam.endDate && <span>শেষ: {formatDateDDMMYYYY(exam.endDate)}</span>}
                  </div>
                  
                  <div className="flex gap-8" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px', marginTop: 'auto', flexWrap: 'wrap' }}>
                    <button 
                      className="btn btn-primary" 
                      style={{ flex: 1, minWidth: '100px', fontSize: '0.85rem', padding: '8px 10px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                      onClick={() => navigateToExam(exam, 'marks')}
                    >
                      <FileText size={14} />
                      <span>{isStudentOrGuardian ? 'ফলাফল দেখুন' : 'নম্বর এন্ট্রি'}</span>
                    </button>
                    {!isStudentOrGuardian && (
                      <button 
                        className="btn btn-secondary" 
                        style={{ flex: 1, minWidth: '110px', fontSize: '0.85rem', padding: '8px 10px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                        onClick={() => navigateToExam(exam, 'merit')}
                      >
                        <Trophy size={14} style={{ color: '#d97706' }} />
                        <span>মেধা তালিকা</span>
                      </button>
                    )}
                    {['super_admin', 'admin', 'principal', 'teacher'].includes(user?.userType) && (
                      <button className="btn btn-secondary btn-icon" onClick={() => handleEditExam(exam)} title="সম্পাদনা">
                        <Edit size={16} />
                      </button>
                    )}
                    {['super_admin', 'admin', 'principal'].includes(user?.userType) && (
                      <button className="btn btn-secondary btn-icon text-danger" onClick={() => handleDeleteExam(exam._id)} title="মুছে ফেলুন">
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Create or Edit Exam Modal */}
          {isModalOpen && (
            <div
              style={{
                position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', 
                display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
                backdropFilter: 'blur(4px)'
              }}
              onClick={(e) => { if (e.target === e.currentTarget) handleCloseModal(); }}
            >
              <div className="card animate-scale-up" style={{ width: '100%', maxWidth: '520px', margin: '20px' }}>
                <div className="flex-between mb-24">
                  <h2 style={{ fontSize: '1.25rem' }}>{editExamId ? 'পরীক্ষার তথ্য সম্পাদন' : 'নতুন পরীক্ষা শিডিউল করুন'}</h2>
                  <button className="btn-icon" onClick={handleCloseModal} type="button">
                    <Plus size={20} style={{ transform: 'rotate(45deg)' }} />
                  </button>
                </div>
                
                <form onSubmit={handleExamSubmit}>
                  <div className="form-group">
                    <label className="form-label" style={{ fontWeight: 700, color: '#0f766e' }}>পরীক্ষার ক্যাটাগরি *</label>
                    <select
                      name="examCategory"
                      className="form-input form-select"
                      required
                      value={formData.examCategory}
                      onChange={e => {
                        const cat = e.target.value;
                        let newName = '';
                        if (cat === 'term_exam') newName = '১ম সাময়িক পরীক্ষা';
                        else if (cat === 'model_test') newName = '১ম মডেল টেস্ট';
                        else if (cat === 'monthly_test') newName = 'জানুয়ারি মাসের মাসিক ক্লাস টেস্ট';
                        else if (cat === 'weekly_sabina') newName = 'সাপ্তাহিক সবিনা পরীক্ষা';
                        else if (cat === 'tanzim_board') newName = 'তানজিমুল মাদারিস বোর্ড পরীক্ষা';
                        else if (cat === 'huffaz_board') newName = 'হুফফাজুল কুরআন বোর্ড পরীক্ষা';
                        else newName = 'সাধারণ পরীক্ষা';

                        setFormData(prev => ({
                          ...prev,
                          examCategory: cat,
                          name: newName,
                          termNumber: 1,
                          month: 'january',
                          selectedSubjects: []
                        }));
                        if (formData.classLevel) {
                          loadSubjectsForModal(formData.classLevel);
                        }
                      }}
                    >
                      {EXAM_CATEGORIES.map(c => (
                        <option key={c.value} value={c.value}>{c.label}</option>
                      ))}
                    </select>
                  </div>

                  {formData.examCategory === 'term_exam' && (
                    <div className="form-group">
                      <label className="form-label" style={{ fontWeight: 600 }}>টার্ম নির্বাচন করুন *</label>
                      <select
                        name="termNumber"
                        className="form-input form-select"
                        value={formData.termNumber}
                        onChange={e => {
                          const tNum = parseInt(e.target.value) || 1;
                          const tNames = { 1: '১ম সাময়িক পরীক্ষা', 2: '২য় সাময়িক পরীক্ষা', 3: '৩য় সাময়িক পরীক্ষা (বার্ষিক)' };
                          setFormData(prev => ({
                            ...prev,
                            termNumber: tNum,
                            name: tNames[tNum] || `${tNum}ম সাময়িক পরীক্ষা`
                          }));
                        }}
                      >
                        <option value="1">১ম সাময়িক পরীক্ষা</option>
                        <option value="2">২য় সাময়িক পরীক্ষা</option>
                        <option value="3">৩য় সাময়িক পরীক্ষা (বার্ষিক পরীক্ষা)</option>
                      </select>
                    </div>
                  )}

                  {formData.examCategory === 'model_test' && (
                    <div className="form-group">
                      <label className="form-label" style={{ fontWeight: 600 }}>মডেল টেস্ট নম্বর *</label>
                      <select
                        name="termNumber"
                        className="form-input form-select"
                        value={formData.termNumber}
                        onChange={e => {
                          const mNum = parseInt(e.target.value) || 1;
                          const mNames = { 1: '১ম মডেল টেস্ট', 2: '২য় মডেল টেস্ট', 3: '৩য় মডেল টেস্ট' };
                          setFormData(prev => ({
                            ...prev,
                            termNumber: mNum,
                            name: mNames[mNum] || `${mNum}ম মডেল টেস্ট`
                          }));
                        }}
                      >
                        <option value="1">১ম মডেল টেস্ট</option>
                        <option value="2">২য় মডেল টেস্ট</option>
                        <option value="3">৩য় মডেল টেস্ট</option>
                      </select>
                    </div>
                  )}

                  {formData.examCategory === 'monthly_test' && (
                    <div className="form-group">
                      <label className="form-label" style={{ fontWeight: 600 }}>মাসিক পরীক্ষার মাস *</label>
                      <select
                        name="month"
                        className="form-input form-select"
                        value={formData.month}
                        onChange={e => {
                          const m = e.target.value;
                          const mObj = MONTH_OPTIONS.find(o => o.value === m);
                          const mLabel = mObj ? mObj.label.split(' ')[0] : m;
                          setFormData(prev => ({
                            ...prev,
                            month: m,
                            name: `${mLabel} মাসের মাসিক ক্লাস টেস্ট`
                          }));
                        }}
                      >
                        {MONTH_OPTIONS.map(m => (
                          <option key={m.value} value={m.value}>{m.label}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="form-group">
                    <label className="form-label">পরীক্ষার নাম *</label>
                    <input 
                      type="text" 
                      name="name" 
                      className="form-input" 
                      required 
                      value={formData.name} 
                      onChange={handleChange} 
                      placeholder="যেমন: ১ম সাময়িক পরীক্ষা ২০২৪" 
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">শ্রেণি *</label>
                    <select 
                      name="classLevel" 
                      className="form-input form-select" 
                      required
                      value={formData.classLevel} 
                      onChange={e => {
                        const val = e.target.value;
                        setFormData(prev => ({ ...prev, classLevel: val, selectedSubjects: [] }));
                        loadSubjectsForModal(val);
                      }}
                    >
                      <option value="">সকল শ্রেণি / শ্রেণি নির্বাচন করুন</option>
                      {classes.map(c => (
                        <option key={c._id} value={c._id}>{c.name}</option>
                      ))}
                    </select>
                  </div>

                  {formData.examCategory === 'monthly_test' && (
                    <div className="form-group" style={{
                      background: 'rgba(16, 185, 129, 0.05)',
                      padding: '14px',
                      borderRadius: '10px',
                      border: '1px solid rgba(16, 185, 129, 0.25)',
                      marginBottom: '16px'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <label className="form-label" style={{ margin: 0, fontWeight: 700, color: '#065f46' }}>
                          সিলেবাস অনুযায়ী ৪টি বিষয় নির্বাচন করুন *
                        </label>
                        <span style={{
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: '12px',
                          background: formData.selectedSubjects.length === 4 ? '#10b981' : '#f59e0b',
                          color: '#fff'
                        }}>
                          নির্বাচিত: {formData.selectedSubjects.length}/৪ টি
                        </span>
                      </div>
                      
                      {!formData.classLevel ? (
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                          প্রথমে উপরের ড্রপডাউন থেকে একটি শ্রেণি নির্বাচন করুন।
                        </div>
                      ) : modalClassSubjects.length === 0 ? (
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                          এই শ্রেণির জন্য কোনো বিষয় পাওয়া যায়নি।
                        </div>
                      ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '8px', maxHeight: '160px', overflowY: 'auto' }}>
                          {modalClassSubjects.map(sub => {
                            const isChecked = formData.selectedSubjects.includes(sub._id);
                            return (
                              <label
                                key={sub._id}
                                style={{
                                  display: 'flex', alignItems: 'center', gap: '8px',
                                  padding: '6px 10px', borderRadius: '6px',
                                  background: isChecked ? 'rgba(16, 185, 129, 0.15)' : 'var(--bg-card)',
                                  border: isChecked ? '1px solid #10b981' : '1px solid var(--border-color)',
                                  cursor: 'pointer', fontSize: '0.84rem'
                                }}
                              >
                                <input
                                  type="checkbox"
                                  checked={isChecked}
                                  onChange={() => {
                                    const current = formData.selectedSubjects;
                                    if (isChecked) {
                                      setFormData(prev => ({ ...prev, selectedSubjects: current.filter(id => id !== sub._id) }));
                                    } else {
                                      if (current.length >= 4) {
                                        setToast({ type: 'error', message: 'মাসিক পরীক্ষার জন্য সর্বোচ্চ ৪টি বিষয় নির্বাচন করতে পারবেন' });
                                        return;
                                      }
                                      setFormData(prev => ({ ...prev, selectedSubjects: [...current, sub._id] }));
                                    }
                                  }}
                                />
                                <span>{sub.name}</span>
                              </label>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="grid grid-2" style={{ gap: '16px' }}>
                    <div className="form-group">
                      <label className="form-label">শুরুর তারিখ</label>
                      <input 
                        type="date" 
                        name="startDate" 
                        className="form-input" 
                        value={formData.startDate} 
                        onChange={handleChange} 
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">শেষের তারিখ</label>
                      <input 
                        type="date" 
                        name="endDate" 
                        className="form-input" 
                        value={formData.endDate} 
                        onChange={handleChange} 
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">অবস্থা (Status)</label>
                    <select 
                      name="status" 
                      className="form-input form-select" 
                      value={formData.status} 
                      onChange={handleChange}
                    >
                      <option value="upcoming">আসন্ন (Upcoming)</option>
                      <option value="ongoing">চলমান (Ongoing)</option>
                      <option value="completed">সমাপ্ত (Completed)</option>
                      <option value="published">ফলাফল প্রকাশিত (Published)</option>
                    </select>
                  </div>

                  <div className="flex gap-16 mt-24" style={{ justifyContent: 'flex-end' }}>
                    <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>বাতিল</button>
                    <button type="submit" className="btn btn-primary" disabled={submitting}>
                      {submitting ? 'সংরক্ষণ হচ্ছে...' : 'সংরক্ষণ করুন'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* EXAM ROUTINE CREATE / EDIT MODAL */}
      {isRoutineModalOpen && (
        <div className="modal-overlay" style={{ zIndex: 1200 }}>
          <div className="modal-content" style={{ maxWidth: '920px', width: '96%', maxHeight: '92vh', overflowY: 'auto', borderRadius: '16px' }}>
            <div className="modal-header" style={{ background: '#f8fafc', borderBottom: '1px solid var(--border-color)', padding: '16px 24px' }}>
              <div>
                <h2 className="modal-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.2rem', color: '#0f766e', margin: 0 }}>
                  <Calendar size={22} style={{ color: '#0f766e' }} />
                  <span>{editingRoutineId ? 'পরীক্ষার রুটিন সম্পাদনা' : 'নতুন পরীক্ষার রুটিন তৈরি'}</span>
                </h2>
                <p style={{ margin: '2px 0 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  শ্রেণি ও বিভাগ নির্বাচন করে বিষয়ভিত্তিক পরীক্ষার সময়সূচি সহজে তৈরি ও প্রকাশ করুন
                </p>
              </div>
              <button 
                type="button" 
                className="btn btn-ghost btn-icon" 
                onClick={() => setIsRoutineModalOpen(false)}
                title="বন্ধ করুন"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveRoutine}>
              <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '18px', padding: '20px 24px' }}>
                {/* Section 1: General Details */}
                <div style={{ background: '#f8fafc', padding: '14px 16px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {/* Title */}
                  <div className="form-group" style={{ marginBottom: 0, width: '100%' }}>
                    <label className="form-label" style={{ fontWeight: 700, fontSize: '0.85rem', marginBottom: '4px', color: '#0f172a' }}>
                      রুটিনের শিরোনাম *
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      style={{ width: '100%', height: '36px', fontSize: '0.9rem', padding: '6px 12px', borderRadius: '8px' }}
                      placeholder="যেমন: ১ম সাময়িক পরীক্ষা ২০২৬ — পরীক্ষার রুটিন"
                      value={routineForm.title}
                      onChange={(e) => setRoutineForm(prev => ({ ...prev, title: e.target.value }))}
                      required
                    />
                  </div>

                  {/* Stream, Exam, Class, Status 4-column Grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" style={{ fontWeight: 600, fontSize: '0.8rem', marginBottom: '4px' }}>
                        বিভাগ (Stream) *
                      </label>
                      <select
                        className="form-input form-select"
                        style={{ width: '100%', height: '36px', fontSize: '0.85rem', padding: '6px 10px', borderRadius: '8px' }}
                        value={routineForm.stream}
                        onChange={(e) => setRoutineForm(prev => ({ ...prev, stream: e.target.value }))}
                        required
                      >
                        <option value="noorani">📖 নূরানী বিভাগ (Noorani)</option>
                        <option value="hifz">🕌 হিফজ বিভাগ (Hifz)</option>
                        <option value="kitab">📚 কিতাব বিভাগ (Kitab)</option>
                      </select>
                    </div>

                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" style={{ fontWeight: 600, fontSize: '0.8rem', marginBottom: '4px' }}>
                        সংশ্লিষ্ট পরীক্ষা *
                      </label>
                      <select
                        className="form-input form-select"
                        style={{ width: '100%', height: '36px', fontSize: '0.85rem', padding: '6px 10px', borderRadius: '8px' }}
                        value={routineForm.exam}
                        onChange={(e) => {
                          const ex = exams.find(x => x._id === e.target.value);
                          setRoutineForm(prev => ({
                            ...prev,
                            exam: e.target.value,
                            examName: ex ? ex.name : ''
                          }));
                        }}
                        required
                      >
                        <option value="">পরীক্ষা নির্বাচন করুন</option>
                        {exams.map(ex => (
                          <option key={ex._id} value={ex._id}>{ex.name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" style={{ fontWeight: 600, fontSize: '0.8rem', marginBottom: '4px' }}>
                        শ্রেণি (Class Level)
                      </label>
                      <select
                        className="form-input form-select"
                        style={{ width: '100%', height: '36px', fontSize: '0.85rem', padding: '6px 10px', borderRadius: '8px' }}
                        value={routineForm.classLevel}
                        onChange={(e) => {
                          const clsId = e.target.value;
                          const cls = classes.find(c => c._id === clsId);
                          setRoutineForm(prev => ({
                            ...prev,
                            classLevel: clsId,
                            className: cls ? cls.name : ''
                          }));
                          if (clsId) {
                            loadSubjectsForModal(clsId);
                          }
                        }}
                      >
                        <option value="">সাধারণ / সকল শ্রেণি</option>
                        {classes.map(c => (
                          <option key={c._id} value={c._id}>{c.name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" style={{ fontWeight: 600, fontSize: '0.8rem', marginBottom: '4px' }}>
                        স্ট্যাটাস
                      </label>
                      <select
                        className="form-input form-select"
                        style={{ width: '100%', height: '36px', fontSize: '0.85rem', padding: '6px 10px', borderRadius: '8px' }}
                        value={routineForm.status}
                        onChange={(e) => setRoutineForm(prev => ({ ...prev, status: e.target.value }))}
                      >
                        <option value="published">🟢 প্রকাশিত (Published)</option>
                        <option value="draft">⚪ খসড়া (Draft)</option>
                      </select>
                    </div>
                  </div>

                  {/* Instructions */}
                  <div className="form-group" style={{ marginBottom: 0, width: '100%' }}>
                    <label className="form-label" style={{ fontWeight: 600, fontSize: '0.8rem', marginBottom: '4px' }}>
                      পরীক্ষার্থীদের জন্য বিশেষ নির্দেশনাবলী
                    </label>
                    <textarea
                      className="form-input"
                      rows="2"
                      style={{ width: '100%', fontSize: '0.82rem', padding: '6px 10px', borderRadius: '8px', resize: 'vertical' }}
                      placeholder="যেমন: পরীক্ষা শুরুর ১৫ মিনিট পূর্বে নিজ নিজ আসনে উপস্থিত থাকতে হবে..."
                      value={routineForm.instructions}
                      onChange={(e) => setRoutineForm(prev => ({ ...prev, instructions: e.target.value }))}
                    />
                  </div>
                </div>

                {/* Section 2: Ultra-Concise Schedule Builder */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <h3 style={{ margin: 0, fontWeight: 700, fontSize: '0.92rem', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span>📋 সময়সূচি ও বিষয়ের তালিকা</span>
                      </h3>
                      <span style={{ fontSize: '0.75rem', background: '#e0f2fe', color: '#0369a1', padding: '2px 8px', borderRadius: '12px', fontWeight: 700 }}>
                        {toBnNumber(routineForm.schedule.length)}টি বিষয়
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                      {modalClassSubjects && modalClassSubjects.length > 0 && (
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={handlePopulateAllClassSubjects}
                          style={{ fontSize: '0.8rem', padding: '5px 10px', display: 'inline-flex', alignItems: 'center', gap: '4px', borderColor: '#0f766e', color: '#0f766e', background: 'rgba(15, 118, 110, 0.06)' }}
                          title="নির্বাচিত শ্রেণির সকল নির্ধারিত বিষয় এক ক্লিকে সময়সূচিতে যোগ করুন"
                        >
                          <span>⚡ শ্রেণির সকল বিষয় যোগ করুন</span>
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleAddScheduleRow}
                        style={{ fontSize: '0.8rem', padding: '5px 10px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                      >
                        <Plus size={14} /> <span>সারি যোগ করুন</span>
                      </button>
                    </div>
                  </div>

                  {/* PC Desktop View: Ultra-Concise 1-Line Row per Subject */}
                  <div className="routine-form-desktop-rows" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {/* Header Bar */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '6px 10px',
                      background: '#0f766e',
                      color: '#ffffff',
                      borderRadius: '8px',
                      fontSize: '0.78rem',
                      fontWeight: 700
                    }}>
                      <span style={{ width: '28px', textAlign: 'center', flexShrink: 0 }}>#</span>
                      <span style={{ width: '135px', flexShrink: 0 }}>তারিখ</span>
                      <span style={{ width: '62px', textAlign: 'center', flexShrink: 0 }}>বার</span>
                      <span style={{ flex: 1, minWidth: '150px' }}>পরীক্ষার বিষয়</span>
                      <span style={{ width: '60px', textAlign: 'center', flexShrink: 0 }}>পূর্ণমান</span>
                      <span style={{ width: '168px', textAlign: 'center', flexShrink: 0 }}>সময়সূচি (শুরু — শেষ)</span>
                      <span style={{ width: '55px', textAlign: 'center', flexShrink: 0 }}>কক্ষ</span>
                      <span style={{ width: '28px', flexShrink: 0 }}></span>
                    </div>

                    {/* Row List */}
                    {routineForm.schedule.map((row, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '4px 10px',
                          background: idx % 2 === 1 ? '#f8fafc' : '#ffffff',
                          border: '1px solid #e2e8f0',
                          borderRadius: '8px',
                          boxShadow: '0 1px 2px rgba(0,0,0,0.02)',
                          transition: 'border-color 0.15s'
                        }}
                      >
                        {/* 1. Serial */}
                        <span style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          background: '#0f766e',
                          color: '#fff',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}>
                          {toBnNumber(idx + 1)}
                        </span>

                        {/* 2. Date */}
                        <input
                          type="date"
                          className="form-input"
                          style={{ width: '135px', padding: '4px 6px', fontSize: '0.82rem', height: '32px', flexShrink: 0, borderRadius: '6px' }}
                          value={row.date || ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            handleScheduleRowChange(idx, 'date', val);
                            if (val) handleScheduleRowChange(idx, 'day', getBnDayName(val));
                          }}
                          required
                        />

                        {/* 3. Day badge */}
                        <span style={{
                          width: '62px',
                          textAlign: 'center',
                          background: row.day ? '#ecfdf5' : '#f8fafc',
                          color: row.day ? '#065f46' : '#94a3b8',
                          border: `1px solid ${row.day ? '#a7f3d0' : '#e2e8f0'}`,
                          padding: '4px 0',
                          borderRadius: '6px',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          flexShrink: 0,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                        }} title={row.day || 'তারিখ দিলে স্বয়ংক্রিয় আসবে'}>
                          {row.day || 'স্বয়ংক্রিয়'}
                        </span>

                        {/* 4. Subject */}
                        <div style={{ flex: 1, minWidth: '150px', display: 'flex', gap: '4px', alignItems: 'center' }}>
                          {modalClassSubjects && modalClassSubjects.length > 0 ? (
                            <>
                              <select
                                className="form-input form-select"
                                style={{ width: '100%', padding: '4px 8px', fontSize: '0.82rem', height: '32px', borderRadius: '6px' }}
                                value={row.subject || (modalClassSubjects.find(s => s.name === row.subjectName)?._id || 'custom')}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  if (val === 'custom') {
                                    handleScheduleRowChange(idx, 'subject', 'custom');
                                  } else {
                                    const selectedSub = modalClassSubjects.find(s => s._id === val);
                                    if (selectedSub) {
                                      handleScheduleRowChange(idx, 'subject', selectedSub._id);
                                      handleScheduleRowChange(idx, 'subjectName', selectedSub.name);
                                      handleScheduleRowChange(idx, 'totalMarks', Number(selectedSub.totalMarks) || 100);
                                    }
                                  }
                                }}
                                required
                              >
                                <option value="">বিষয় বেছে নিন</option>
                                {modalClassSubjects.map(s => (
                                  <option key={s._id} value={s._id}>{s.name} ({s.totalMarks || 100} নম্বর)</option>
                                ))}
                                <option value="custom">✏️ অন্যান্য বিষয় (কাস্টম টাইপ)</option>
                              </select>
                              {(row.subject === 'custom' || (!modalClassSubjects.some(s => s._id === row.subject) && row.subjectName)) && (
                                <input
                                  type="text"
                                  className="form-input"
                                  style={{ width: '130px', padding: '4px 6px', fontSize: '0.8rem', height: '32px', flexShrink: 0, borderRadius: '6px' }}
                                  placeholder="বিষয়ের নাম..."
                                  value={row.subjectName || ''}
                                  onChange={(e) => {
                                    handleScheduleRowChange(idx, 'subjectName', e.target.value);
                                    handleScheduleRowChange(idx, 'subject', e.target.value);
                                  }}
                                  required
                                />
                              )}
                            </>
                          ) : (
                            <input
                              type="text"
                              className="form-input"
                              style={{ width: '100%', padding: '4px 8px', fontSize: '0.82rem', height: '32px', borderRadius: '6px' }}
                              placeholder="যেমন: বাংলা / আল-কুরআন"
                              value={row.subjectName || ''}
                              onChange={(e) => {
                                handleScheduleRowChange(idx, 'subjectName', e.target.value);
                                handleScheduleRowChange(idx, 'subject', e.target.value);
                              }}
                              required
                            />
                          )}
                        </div>

                        {/* 5. Total Marks */}
                        <input
                          type="text"
                          inputMode="decimal"
                          className="form-input"
                          style={{ width: '60px', textAlign: 'center', padding: '4px 2px', fontSize: '0.82rem', height: '32px', flexShrink: 0, borderRadius: '6px' }}
                          placeholder="১০০"
                          value={row.totalMarks || ''}
                          onChange={(e) => handleScheduleRowChange(idx, 'totalMarks', e.target.value)}
                        />

                        {/* 6. Time Range */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '3px', width: '168px', flexShrink: 0 }}>
                          <input
                            type="text"
                            className="form-input"
                            style={{ width: '80px', textAlign: 'center', padding: '4px 2px', fontSize: '0.78rem', height: '32px', borderRadius: '6px' }}
                            placeholder="০৯:৩০"
                            value={row.startTime || ''}
                            onChange={(e) => handleScheduleRowChange(idx, 'startTime', e.target.value)}
                          />
                          <span style={{ color: '#94a3b8', fontSize: '0.75rem', userSelect: 'none' }}>—</span>
                          <input
                            type="text"
                            className="form-input"
                            style={{ width: '80px', textAlign: 'center', padding: '4px 2px', fontSize: '0.78rem', height: '32px', borderRadius: '6px' }}
                            placeholder="১২:৩০"
                            value={row.endTime || ''}
                            onChange={(e) => handleScheduleRowChange(idx, 'endTime', e.target.value)}
                          />
                        </div>

                        {/* 7. Room No */}
                        <input
                          type="text"
                          className="form-input"
                          style={{ width: '55px', textAlign: 'center', padding: '4px 2px', fontSize: '0.8rem', height: '32px', flexShrink: 0, borderRadius: '6px' }}
                          placeholder="১০১"
                          value={row.roomNo || ''}
                          onChange={(e) => handleScheduleRowChange(idx, 'roomNo', e.target.value)}
                        />

                        {/* 8. Delete Button */}
                        <button
                          type="button"
                          className="btn btn-ghost btn-icon"
                          style={{ color: '#ef4444', padding: '4px', width: '28px', height: '28px', flexShrink: 0 }}
                          onClick={() => handleRemoveScheduleRow(idx)}
                          disabled={routineForm.schedule.length <= 1}
                          title="এই বিষয়টি মুছুন"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Mobile View: Ultra-Concise 2-Line Mini Card per Subject */}
                  <div className="routine-form-mobile-cards" style={{ display: 'none', flexDirection: 'column', gap: '8px' }}>
                    {routineForm.schedule.map((row, idx) => (
                      <div
                        key={idx}
                        style={{
                          background: '#ffffff',
                          border: '1px solid #cbd5e1',
                          borderRadius: '10px',
                          padding: '8px 10px',
                          boxShadow: '0 1px 3px rgba(0,0,0,0.03)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '6px'
                        }}
                      >
                        {/* Line 1: Serial + Date + Day + Trash */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', width: '100%' }}>
                          <span style={{
                            width: '24px',
                            height: '24px',
                            borderRadius: '50%',
                            background: '#0f766e',
                            color: '#fff',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0
                          }}>
                            {toBnNumber(idx + 1)}
                          </span>

                          <input
                            type="date"
                            className="form-input"
                            style={{ flex: 1, padding: '4px 6px', fontSize: '0.8rem', height: '30px', borderRadius: '6px' }}
                            value={row.date || ''}
                            onChange={(e) => {
                              const val = e.target.value;
                              handleScheduleRowChange(idx, 'date', val);
                              if (val) handleScheduleRowChange(idx, 'day', getBnDayName(val));
                            }}
                            required
                          />

                          <span style={{
                            background: row.day ? '#ecfdf5' : '#f8fafc',
                            color: row.day ? '#065f46' : '#94a3b8',
                            border: `1px solid ${row.day ? '#a7f3d0' : '#e2e8f0'}`,
                            padding: '2px 8px',
                            borderRadius: '6px',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            flexShrink: 0
                          }}>
                            {row.day || 'বার'}
                          </span>

                          <button
                            type="button"
                            className="btn btn-ghost btn-icon"
                            style={{ color: '#ef4444', padding: '3px', width: '26px', height: '26px', flexShrink: 0 }}
                            onClick={() => handleRemoveScheduleRow(idx)}
                            disabled={routineForm.schedule.length <= 1}
                            title="মুছুন"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>

                        {/* Line 2: Subject + Marks + Time + Room */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', width: '100%' }}>
                          <div style={{ flex: 1, minWidth: '95px' }}>
                            {modalClassSubjects && modalClassSubjects.length > 0 ? (
                              <select
                                className="form-input form-select"
                                style={{ width: '100%', padding: '3px 6px', fontSize: '0.78rem', height: '30px', borderRadius: '6px' }}
                                value={row.subject || (modalClassSubjects.find(s => s.name === row.subjectName)?._id || 'custom')}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  if (val === 'custom') {
                                    handleScheduleRowChange(idx, 'subject', 'custom');
                                  } else {
                                    const selectedSub = modalClassSubjects.find(s => s._id === val);
                                    if (selectedSub) {
                                      handleScheduleRowChange(idx, 'subject', selectedSub._id);
                                      handleScheduleRowChange(idx, 'subjectName', selectedSub.name);
                                      handleScheduleRowChange(idx, 'totalMarks', Number(selectedSub.totalMarks) || 100);
                                    }
                                  }
                                }}
                                required
                              >
                                <option value="">বিষয়...</option>
                                {modalClassSubjects.map(s => (
                                  <option key={s._id} value={s._id}>{s.name}</option>
                                ))}
                                <option value="custom">✏️ কাস্টম</option>
                              </select>
                            ) : (
                              <input
                                type="text"
                                className="form-input"
                                style={{ width: '100%', padding: '3px 6px', fontSize: '0.78rem', height: '30px', borderRadius: '6px' }}
                                placeholder="বিষয়..."
                                value={row.subjectName || ''}
                                onChange={(e) => {
                                  handleScheduleRowChange(idx, 'subjectName', e.target.value);
                                  handleScheduleRowChange(idx, 'subject', e.target.value);
                                }}
                                required
                              />
                            )}
                          </div>

                          {/* Custom Subject input if needed on mobile */}
                          {modalClassSubjects && modalClassSubjects.length > 0 && (row.subject === 'custom' || (!modalClassSubjects.some(s => s._id === row.subject) && row.subjectName)) && (
                            <input
                              type="text"
                              className="form-input"
                              style={{ width: '70px', padding: '3px 4px', fontSize: '0.75rem', height: '30px', flexShrink: 0, borderRadius: '6px' }}
                              placeholder="নাম..."
                              value={row.subjectName || ''}
                              onChange={(e) => {
                                handleScheduleRowChange(idx, 'subjectName', e.target.value);
                                handleScheduleRowChange(idx, 'subject', e.target.value);
                              }}
                              required
                            />
                          )}

                          <input
                            type="text"
                            inputMode="decimal"
                            className="form-input"
                            style={{ width: '45px', textAlign: 'center', padding: '2px', fontSize: '0.78rem', height: '30px', flexShrink: 0, borderRadius: '6px' }}
                            placeholder="পূর্ণমান"
                            value={row.totalMarks || ''}
                            onChange={(e) => handleScheduleRowChange(idx, 'totalMarks', e.target.value)}
                            title="পূর্ণমান"
                          />

                          <input
                            type="text"
                            className="form-input"
                            style={{ width: '65px', textAlign: 'center', padding: '2px', fontSize: '0.75rem', height: '30px', flexShrink: 0, borderRadius: '6px' }}
                            placeholder="০৯:৩০"
                            value={row.startTime || ''}
                            onChange={(e) => handleScheduleRowChange(idx, 'startTime', e.target.value)}
                            title="শুরুর সময়"
                          />

                          <input
                            type="text"
                            className="form-input"
                            style={{ width: '40px', textAlign: 'center', padding: '2px', fontSize: '0.75rem', height: '30px', flexShrink: 0, borderRadius: '6px' }}
                            placeholder="কক্ষ"
                            value={row.roomNo || ''}
                            onChange={(e) => handleScheduleRowChange(idx, 'roomNo', e.target.value)}
                            title="কক্ষ নম্বর"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="modal-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc', padding: '16px 24px', borderTop: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  * সকল তথ্য যাচাই করে সংরক্ষণ করুন
                </span>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setIsRoutineModalOpen(false)}
                    disabled={routineSubmitting}
                  >
                    বাতিল
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={routineSubmitting}
                  >
                    {routineSubmitting ? 'সংরক্ষণ হচ্ছে...' : (editingRoutineId ? 'রুটিন আপডেট করুন' : 'রুটিন প্রকাশ করুন')}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Merit List Print Orientation & Options Modal */}
      {isMeritPrintModalOpen && (
        <div
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1050,
            backdropFilter: 'blur(4px)'
          }}
          onClick={(e) => { if (e.target === e.currentTarget) setIsMeritPrintModalOpen(false); }}
        >
          <div className="card animate-scale-up" style={{ width: '100%', maxWidth: '480px', margin: '20px' }}>
            <div className="flex-between mb-20" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px', margin: 0, fontWeight: 700 }}>
                <Printer size={20} style={{ color: 'var(--primary)' }} /> মেধা তালিকা প্রিন্ট ও পৃষ্ঠা বিন্যাস
              </h2>
              <button className="btn-icon" onClick={() => setIsMeritPrintModalOpen(false)} type="button">
                <Plus size={20} style={{ transform: 'rotate(45deg)' }} />
              </button>
            </div>

            {/* Orientation selection */}
            <div className="form-group mb-20" style={{ marginBottom: '20px' }}>
              <label className="form-label" style={{ fontWeight: 700, marginBottom: '8px', display: 'block', fontSize: '0.9rem' }}>
                পৃষ্ঠা বিন্যাস (Page Orientation) নির্বাচন করুন:
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                <button
                  type="button"
                  onClick={() => setMeritPrintOrientation('landscape')}
                  style={{
                    padding: '12px 14px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '6px',
                    fontWeight: meritPrintOrientation === 'landscape' ? 700 : 500,
                    background: meritPrintOrientation === 'landscape' ? 'rgba(15, 118, 110, 0.1)' : 'var(--bg-tertiary, #f8fafc)',
                    border: meritPrintOrientation === 'landscape' ? '2px solid #0f766e' : '1px solid var(--border-color, #e2e8f0)',
                    color: meritPrintOrientation === 'landscape' ? '#0f766e' : 'var(--text-primary)',
                    transition: 'all 0.2s'
                  }}
                >
                  <span style={{ fontSize: '1.6rem' }}>📑</span>
                  <span style={{ fontSize: '0.95rem' }}>ল্যান্ডস্কেপ (Landscape)</span>
                  <span style={{ fontSize: '0.74rem', opacity: 0.85, color: meritPrintOrientation === 'landscape' ? '#0f766e' : '#64748b' }}>(সুপারিশকৃত - বহু বিষয়ের জন্য)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMeritPrintOrientation('portrait')}
                  style={{
                    padding: '12px 14px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '6px',
                    fontWeight: meritPrintOrientation === 'portrait' ? 700 : 500,
                    background: meritPrintOrientation === 'portrait' ? 'rgba(15, 118, 110, 0.1)' : 'var(--bg-tertiary, #f8fafc)',
                    border: meritPrintOrientation === 'portrait' ? '2px solid #0f766e' : '1px solid var(--border-color, #e2e8f0)',
                    color: meritPrintOrientation === 'portrait' ? '#0f766e' : 'var(--text-primary)',
                    transition: 'all 0.2s'
                  }}
                >
                  <span style={{ fontSize: '1.6rem' }}>📄</span>
                  <span style={{ fontSize: '0.95rem' }}>পোর্ট্রেট (Portrait)</span>
                  <span style={{ fontSize: '0.74rem', opacity: 0.85, color: meritPrintOrientation === 'portrait' ? '#0f766e' : '#64748b' }}>(উল্লম্ব সাধারণ প্রিন্ট)</span>
                </button>
              </div>
            </div>

            {/* Signature Roles Selection */}
            <div className="form-group mb-24" style={{ marginBottom: '24px' }}>
              <label className="form-label" style={{ fontWeight: 700, marginBottom: '8px', display: 'block', fontSize: '0.9rem' }}>
                প্রিন্ট কপিতে স্বাক্ষরকারী পদবিসমূহ:
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {['শ্রেণি শিক্ষক', 'প্রতিষ্ঠান প্রধান', 'পরিচালক', 'প্রধান শিক্ষক, নূরানী বিভাগ', 'প্রধান শিক্ষিকা, বালিকা শাখা'].map(role => {
                  const isSelected = selectedSignatureRoles.includes(role);
                  return (
                    <button
                      key={role}
                      type="button"
                      onClick={() => {
                        let next;
                        if (isSelected) {
                          if (selectedSignatureRoles.length <= 1) return;
                          next = selectedSignatureRoles.filter(r => r !== role);
                        } else {
                          next = [...selectedSignatureRoles, role];
                        }
                        setSelectedSignatureRoles(next);
                        try {
                          localStorage.setItem('annur_footer_roles__exams', JSON.stringify(next));
                        } catch (_) {}
                      }}
                      className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-ghost'}`}
                      style={{ fontSize: '0.82rem', padding: '4px 10px' }}
                    >
                      {isSelected ? '✓ ' : '+ '} {role}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setIsMeritPrintModalOpen(false)}
                style={{ flex: 1 }}
              >
                বাতিল
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setIsMeritPrintModalOpen(false);
                  handlePrintMeritList(meritPrintOrientation, selectedSignatureRoles);
                }}
                style={{ flex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
              >
                <Printer size={16} /> প্রিন্ট প্রিভিউ শুরু করুন
              </button>
            </div>
          </div>
        </div>
      )}

      <RoutinePrintModal
        isOpen={Boolean(printRoutineTarget)}
        onClose={() => setPrintRoutineTarget(null)}
        onConfirmPrint={(opts) => {
          if (!printRoutineTarget) return;
          if (printRoutineTarget.schedule?.kind === 'matrix') {
            printMatrixExamRoutine(printRoutineTarget, madrasahName, opts);
          } else {
            handlePrintExamRoutine(printRoutineTarget, opts);
          }
        }}
        modalTitle="পরীক্ষার রুটিন প্রিন্ট সেটিংস"
      />

      <style>{`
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
      `}</style>
    </div>
  );
}
