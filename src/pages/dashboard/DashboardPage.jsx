import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  Users,
  UserCheck,
  CreditCard,
  TrendingUp,
  TrendingDown,
  BookOpenCheck,
  ArrowUpRight,
  LayoutGrid,
  Award,
  Utensils,
  Calendar,
} from 'lucide-react';
import useAuthStore from '../../store/authStore';
import api from '../../api/axios';
import { getVisibleNavigation } from '../../utils/navigationConfig';
import DomainHostingTimerWidget from '../../components/dashboard/DomainHostingTimerWidget';
import usePermissions from '../../hooks/usePermissions';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, getUserTypeLabel } = useAuthStore();
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    stats: {
      totalStudents: 0,
      activeStudents: 0,
      totalTeachers: 0,
      monthlyCollection: 0,
      attendanceRate: 0,
      dueAmount: 0,
      dueCount: 0,
      hifzCompleted: 0,
    },
    activities: [],
  });

  const { myPermissions } = usePermissions();
  const [activeCategory, setActiveCategory] = useState('all');

  // Restore dashboard scroll position when returning via Back
  useEffect(() => {
    const saved = Number(sessionStorage.getItem('dashboard-scroll') || 0);
    if (!saved) return;
    const t = setTimeout(() => {
      const el = document.querySelector('.main-content');
      if (el) el.scrollTop = saved;
      window.scrollTo(0, saved);
    }, 60);
    return () => clearTimeout(t);
  }, [loading]);

  const openModule = (path) => {
    const el = document.querySelector('.main-content');
    sessionStorage.setItem('dashboard-scroll', String(el?.scrollTop || window.scrollY || 0));
    navigate(path);
  };

  const visibleGroups = useMemo(() => {
    return getVisibleNavigation(user, myPermissions);
  }, [user, myPermissions]);

  const allModules = useMemo(() => {
    const list = [];
    visibleGroups.forEach(g => {
      g.items.forEach(item => {
        if (item.path !== '/dashboard') {
          list.push({ ...item, groupName: g.group });
        }
      });
    });
    return list;
  }, [visibleGroups]);

  const categories = useMemo(() => {
    const cats = ['all'];
    visibleGroups.forEach(g => {
      const hasNonDash = g.items.some(it => it.path !== '/dashboard');
      if (hasNonDash && !cats.includes(g.group)) {
        cats.push(g.group);
      }
    });
    return cats;
  }, [visibleGroups]);

  const displayedModules = useMemo(() => {
    if (activeCategory === 'all') return allModules;
    return allModules.filter(m => m.groupName === activeCategory);
  }, [allModules, activeCategory]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await api.get('/dashboard/summary');
        if (res.data.success) {
          setDashboardData(res.data.data);
        }
      } catch (err) {
        console.log('Dashboard summary fetch failed');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'সুপ্রভাত';
    if (hour < 17) return 'শুভ অপরাহ্ন';
    if (hour < 20) return 'শুভ সন্ধ্যা';
    return 'শুভ রাত্রি';
  };

  const formatTimeAgo = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);
    
    if (seconds < 60) return 'এইমাত্র';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} মিনিট আগে`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} ঘণ্টা আগে`;
    const days = Math.floor(hours / 24);
    if (days === 1) return 'গতকাল';
    return date.toLocaleDateString('bn-BD', { day: 'numeric', month: 'long' });
  };

  const userName = user?.fullName || user?.firstName || user?.username || '';

  const dashboardImages = useMemo(() => {
    try {
      const raw = user?.institution?.dashboardImages;
      const arr = Array.isArray(raw) ? raw : JSON.parse(raw || '[]');
      return Array.isArray(arr) ? arr.filter(Boolean) : [];
    } catch (e) { return []; }
  }, [user?.institution?.dashboardImages]);
  const [bannerIndex, setBannerIndex] = useState(0);
  const [todayNasihat, setTodayNasihat] = useState(null);

  useEffect(() => {
    const fetchNasihat = async () => {
      try {
        const res = await api.get('/popups/active');
        const arr = res.data?.data?.popups || [];
        const nasihat = arr.find(item => item.type === 'nasihot');
        if (nasihat) setTodayNasihat(nasihat);
      } catch (err) {}
    };
    fetchNasihat();
  }, []);
  useEffect(() => {
    if (dashboardImages.length < 2) return;
    const timer = setInterval(() => setBannerIndex(i => (i + 1) % dashboardImages.length), 4000);
    return () => clearInterval(timer);
  }, [dashboardImages.length]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '300px' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* স্বাগত বার্তা */}
      <div
        className="dashboard-welcome"
        style={{
          background: 'linear-gradient(135deg, #0A4F43 0%, #08473A 100%)',
          color: '#F2F8F5',
          borderRadius: '20px',
          border: '1px solid rgba(233, 246, 240, 0.18)',
          boxShadow: '0 16px 40px rgba(8, 71, 58, 0.28)',
          padding: '28px 28px 52px',
          marginBottom: '24px',
        }}
      >
        <h2 style={{ margin: 0, fontSize: '1.6rem', fontWeight: 800, letterSpacing: '0.2px' }}>
          {greeting()}, {userName}! 👋
        </h2>
        {user?.institution?.welcomeMessage && (
          <p style={{ fontSize: '1.05rem', margin: '10px 0 0', color: '#D9EFE7', lineHeight: 1.7 }}>
            {user.institution.welcomeMessage}
          </p>
        )}
        {todayNasihat && (
          <div style={{
            marginTop: '20px',
            background: 'rgba(233, 246, 240, 0.10)',
            border: '1px solid rgba(233, 246, 240, 0.16)',
            borderLeft: '4px solid #7FD1B9',
            borderRadius: '12px',
            padding: '14px 18px',
          }}>
            <div style={{ fontWeight: 700, marginBottom: '6px', color: '#BFE0D2', fontSize: '0.95rem' }}>
              🌿 আজকের নসিহত
            </div>
            <p style={{ margin: 0, lineHeight: 1.8, whiteSpace: 'pre-line', fontSize: '1rem' }}>
              {todayNasihat.content || todayNasihat.title}
            </p>
            {todayNasihat.author && (
              <div style={{ marginTop: '6px', color: '#BFE0D2', fontSize: '0.9rem' }}>— {todayNasihat.author}</div>
            )}
          </div>
        )}
        <div style={{
          position: 'absolute',
          right: '20px',
          bottom: '14px',
          fontSize: '0.82rem',
          color: '#D9EFE7',
          background: 'rgba(233, 246, 240, 0.12)',
          border: '1px solid rgba(233, 246, 240, 0.18)',
          borderRadius: '999px',
          padding: '3px 12px',
          textAlign: 'right',
        }}>
          {new Date().toLocaleDateString('bn-BD', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
          {' • '}
          ভূমিকা: {getUserTypeLabel()}
        </div>
      </div>

      {/* মাদ্রাসার ছবি (সেটিংস → ড্যাশবোর্ড ছবি থেকে) */}
      {dashboardImages.length > 0 && (
        <div style={{ position: 'relative', borderRadius: '18px', overflow: 'hidden', marginBottom: '20px', boxShadow: 'var(--shadow-sm)' }}>
          <img
            src={dashboardImages[bannerIndex % dashboardImages.length]}
            alt="মাদ্রাসার ছবি"
            className="dashboard-banner-img"
          />
          {dashboardImages.length > 1 && (
            <div style={{ position: 'absolute', bottom: '12px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '6px' }}>
              {dashboardImages.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`ছবি ${i + 1}`}
                  onClick={() => setBannerIndex(i)}
                  style={{
                    width: i === bannerIndex % dashboardImages.length ? '22px' : '8px',
                    height: '8px',
                    borderRadius: '999px',
                    border: 'none',
                    cursor: 'pointer',
                    background: i === bannerIndex % dashboardImages.length ? '#fff' : 'rgba(255,255,255,0.55)',
                    transition: 'all 0.3s',
                    padding: 0,
                  }}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ডোমেইন ও হোস্টিং লাইভ কাউন্টডাউন টাইমার (শুধুমাত্র Super Admin ও Co-Super Admin) */}
      {(user?.userType === 'super_admin' || user?.userType === 'co_super_admin' || user?.adminRole === 'co_super_admin') && (
        <DomainHostingTimerWidget />
      )}

      {/* ভূমিকা অনুযায়ী নেভিগেশন মডিউলসমূহ (Quick Module Access Hub) */}
      {allModules.length > 0 && (
        <div className="dashboard-modules-hub animate-slide-up">
          <div className="modules-hub-header">
            <div className="modules-hub-title-area">
              <div className="modules-hub-icon-badge">
                <LayoutGrid size={18} />
              </div>
              <h3 className="modules-hub-title">
                নেভিগেশন ও মডিউলসমূহ
                <span className="modules-hub-count">{allModules.length} টি</span>
              </h3>
            </div>

            {categories.length > 2 && (
              <div className="modules-hub-tabs">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`modules-hub-tab ${activeCategory === cat ? 'active' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat === 'all' ? 'সব মডিউল' : cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="modules-grid">
            {displayedModules.map((mod) => {
              const IconComp = mod.icon;
              return (
                <div
                  key={mod.path}
                  className="module-tile"
                  style={{ '--tile-color': mod.color || '#0d9488' }}
                  onClick={() => openModule(mod.path)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigate(mod.path); } }}
                  title={`${mod.label} (${mod.groupName})`}
                >
                  <div className="module-tile-top">
                    <div className="module-tile-icon-box">
                      <IconComp size={32} />
                    </div>
                    <ArrowUpRight size={16} className="module-tile-arrow" />
                  </div>
                  <div className="module-tile-info">
                    <span className="module-tile-name">{mod.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* পরিসংখ্যান কার্ড (শুধুমাত্র অ্যাডমিন/স্টাফদের জন্য) */}
      {!['student', 'guardian'].includes(user?.userType) && (
        <div className="grid grid-4 mb-24">
          <div 
            className="stats-card animate-slide-up stagger-1" 
            onClick={() => navigate('/students')}
            style={{ cursor: 'pointer' }}
            title="ছাত্র/ছাত্রী তালিকা দেখতে ক্লিক করুন"
          >
            <div className="stats-card-icon teal">
              <GraduationCap size={24} />
            </div>
            <div className="stats-card-value">{dashboardData.stats.totalStudents}</div>
            <div className="stats-card-label">মোট ছাত্র/ছাত্রী</div>
            <div className="stats-card-trend up">
              <TrendingUp size={12} /> বাস্তব তথ্য
            </div>
          </div>

          <div 
            className="stats-card animate-slide-up stagger-2"
            onClick={() => navigate('/students')}
            style={{ cursor: 'pointer' }}
            title="সক্রিয় ছাত্র/ছাত্রী তালিকা দেখতে ক্লিক করুন"
          >
            <div className="stats-card-icon green">
              <UserCheck size={24} />
            </div>
            <div className="stats-card-value">{dashboardData.stats.activeStudents}</div>
            <div className="stats-card-label">সক্রিয় ছাত্র/ছাত্রী</div>
            <div className="stats-card-trend up">
              <TrendingUp size={12} /> বাস্তব তথ্য
            </div>
          </div>

          <div 
            className="stats-card animate-slide-up stagger-3"
            onClick={() => navigate('/teachers')}
            style={{ cursor: 'pointer' }}
            title="শিক্ষক তালিকা দেখতে ক্লিক করুন"
          >
            <div className="stats-card-icon blue">
              <Users size={24} />
            </div>
            <div className="stats-card-value">{dashboardData.stats.totalTeachers}</div>
            <div className="stats-card-label">মোট শিক্ষক</div>
            <div className="stats-card-trend up">
              <TrendingUp size={12} /> বাস্তব তথ্য
            </div>
          </div>

          <div className="stats-card animate-slide-up stagger-4">
            <div className="stats-card-icon amber">
              <CreditCard size={24} />
            </div>
            <div className="stats-card-value">৳{Number(dashboardData.stats.monthlyCollection).toLocaleString('en-IN')}</div>
            <div className="stats-card-label">এ মাসের আদায়</div>
            <div className="stats-card-trend up">
              <TrendingUp size={12} /> বাস্তব তথ্য
            </div>
          </div>
        </div>
      )}

      {/* ছাত্র/অভিভাবকদের জন্য বিশেষ ড্যাশবোর্ড কার্ড */}
      {['student', 'guardian'].includes(user?.userType) && (
        <div className="grid grid-4 mb-24">
          <div className="stats-card animate-slide-up" style={{ borderLeft: '4px solid var(--primary-500)', cursor: 'pointer' }} onClick={() => navigate('/student-profile')}>
            <div className="stats-card-icon teal">
              <GraduationCap size={24} />
            </div>
            <div className="stats-card-value font-mono">{user?.userType === 'guardian' ? 'সন্তানের তথ্য' : 'আমার তথ্য'}</div>
            <div className="stats-card-label mt-2">ব্যক্তিগত ও একাডেমিক প্রোফাইল</div>
          </div>
          <div className="stats-card animate-slide-up stagger-1" style={{ borderLeft: '4px solid #3b82f6', cursor: 'pointer' }} onClick={() => navigate('/my-payments')}>
            <div className="stats-card-icon blue">
              <CreditCard size={24} />
            </div>
            <div className="stats-card-value font-mono">আমার পেমেন্ট</div>
            <div className="stats-card-label mt-2">বকেয়া ও পেমেন্ট হিস্ট্রি দেখুন</div>
          </div>
          <div className="stats-card animate-slide-up stagger-2" style={{ borderLeft: '4px solid var(--success)', cursor: 'pointer' }} onClick={() => navigate('/homework')}>
            <div className="stats-card-icon green">
              <BookOpenCheck size={24} />
            </div>
            <div className="stats-card-value font-mono">হোমওয়ার্ক</div>
            <div className="stats-card-label mt-2">আজকের বাড়ির কাজ দেখুন</div>
          </div>
          <div className="stats-card animate-slide-up stagger-3" style={{ borderLeft: '4px solid #8b5cf6', cursor: 'pointer' }} onClick={() => navigate('/attendance')}>
            <div className="stats-card-icon purple">
              <UserCheck size={24} />
            </div>
            <div className="stats-card-value font-mono">উপস্থিতি</div>
            <div className="stats-card-label mt-2">মাসিক উপস্থিতির রেকর্ড</div>
          </div>
          <div className="stats-card animate-slide-up stagger-4" style={{ borderLeft: '4px solid #f59e0b', cursor: 'pointer' }} onClick={() => navigate('/student-profile', { state: { tab: 'results' } })}>
            <div className="stats-card-icon orange">
              <Award size={24} />
            </div>
            <div className="stats-card-value font-mono">পরীক্ষার ফলাফল</div>
            <div className="stats-card-label mt-2">মেধা স্থান ও বিষয়ভিত্তিক নম্বর</div>
          </div>
          <div className="stats-card animate-slide-up stagger-5" style={{ borderLeft: '4px solid #2563eb', cursor: 'pointer' }} onClick={() => navigate('/exam-routine')}>
            <div className="stats-card-icon blue">
              <Calendar size={24} />
            </div>
            <div className="stats-card-value font-mono">পরীক্ষার রুটিন</div>
            <div className="stats-card-label mt-2">পরীক্ষার সময়সূচি ও আসন বিবরণী</div>
          </div>
          {user?.residentialStatus === 'residential' && (
            <div className="stats-card animate-slide-up stagger-5" style={{ borderLeft: '4px solid #10b981', cursor: 'pointer' }} onClick={() => navigate('/hostel')}>
              <div className="stats-card-icon teal">
                <Utensils size={24} />
              </div>
              <div className="stats-card-value font-mono">খাবার রুটিন</div>
              <div className="stats-card-label mt-2">আবাসিক সাপ্তাহিক মেনু দেখুন</div>
            </div>
          )}
        </div>
      )}

      {/* Finance Specific Section (Only for Admins and Accountants) */}
      {['super_admin', 'co_super_admin', 'admin', 'accountant', 'principal'].includes(user?.userType) && (
        <>
          <h3 className="section-heading" style={{ marginTop: '32px', marginBottom: '16px', fontSize: '1.25rem' }}>আর্থিক ওভারভিউ</h3>
          
          <div className="grid grid-3 mb-16">
            <div className="stats-card animate-slide-up" style={{ borderLeft: '4px solid var(--success)' }}>
              <div className="stats-card-label text-success font-medium">আজকের আয় (Today Income)</div>
              <div className="stats-card-value font-mono">৳{Number(dashboardData.stats.todayIncome).toLocaleString('en-IN')}</div>
              <div className="stats-card-trend"><TrendingUp size={12} /> ফি এবং অন্যান্য আয়</div>
            </div>
            
            <div className="stats-card animate-slide-up" style={{ borderLeft: '4px solid var(--danger)', animationDelay: '0.1s' }}>
              <div className="stats-card-label text-danger font-medium">আজকের ব্যয় (Today Expense)</div>
              <div className="stats-card-value font-mono">৳{Number(dashboardData.stats.todayExpense).toLocaleString('en-IN')}</div>
              <div className="stats-card-trend"><TrendingDown size={12} /> ভাউচার পেমেন্ট</div>
            </div>
            
            <div className="stats-card animate-slide-up" style={{ borderLeft: '4px solid var(--primary-500)', animationDelay: '0.2s' }}>
              <div className="stats-card-label text-primary font-medium">বর্তমান নগদ (Cash Balance)</div>
              <div className="stats-card-value font-mono">৳{Number(dashboardData.stats.cashBalance).toLocaleString('en-IN')}</div>
              <div className="stats-card-trend"><CreditCard size={12} /> ক্যাশ ইন হ্যান্ড</div>
            </div>
          </div>
          
          <div className="grid grid-4 mb-24">
            <div className="stats-card animate-slide-up" style={{ borderLeft: '4px solid #8b5cf6', animationDelay: '0.3s' }}>
              <div className="stats-card-label font-medium" style={{ color: '#8b5cf6' }}>ব্যাংক ব্যালেন্স</div>
              <div className="stats-card-value font-mono">৳{Number(dashboardData.stats.bankBalance).toLocaleString('en-IN')}</div>
              <div className="stats-card-trend"><BookOpenCheck size={12} /> ব্যাংকে জমা</div>
            </div>
            
            <div className="stats-card animate-slide-up" style={{ borderLeft: '4px solid #ec4899', animationDelay: '0.4s' }}>
              <div className="stats-card-label font-medium" style={{ color: '#ec4899' }}>ডিজিটাল ওয়ালেট</div>
              <div className="stats-card-value font-mono">৳{Number(dashboardData.stats.walletBalance).toLocaleString('en-IN')}</div>
              <div className="stats-card-trend"><CreditCard size={12} /> বিকাশ, নগদ, রকেট</div>
            </div>
            
            <div className="stats-card animate-slide-up" style={{ borderLeft: '4px solid #f59e0b', animationDelay: '0.5s' }}>
              <div className="stats-card-label text-warning font-medium">মোট বকেয়া (Total Due)</div>
              <div className="stats-card-value font-mono">৳{Number(dashboardData.stats.dueAmount).toLocaleString('en-IN')}</div>
              <div className="stats-card-trend"><TrendingUp size={12} /> {dashboardData.stats.dueCount} জন শিক্ষার্থীর কাছে পাওনা</div>
            </div>
            
            <div className="stats-card animate-slide-up" style={{ borderLeft: '4px solid #14b8a6', animationDelay: '0.6s' }}>
              <div className="stats-card-label text-teal font-medium">আজকের জমাদানকারী শিক্ষার্থী</div>
              <div className="stats-card-value font-mono">{Number(dashboardData.stats.todayPayingStudents).toLocaleString('bn-BD')} জন</div>
              <div className="stats-card-trend"><BookOpenCheck size={12} /> যারা ফি দিয়েছে</div>
            </div>
          </div>

          <div className="grid grid-3 mb-24">
            <div className="card text-center" style={{ padding: '16px', background: 'rgba(20, 184, 166, 0.05)' }}>
              <div className="text-muted text-sm mb-4">মাসিক আয়</div>
              <div className="font-mono font-bold text-success" style={{ fontSize: '1.2rem' }}>৳{Number(dashboardData.stats.monthlyIncome).toLocaleString('en-IN')}</div>
            </div>
            <div className="card text-center" style={{ padding: '16px', background: 'rgba(239, 68, 68, 0.05)' }}>
              <div className="text-muted text-sm mb-4">মাসিক ব্যয়</div>
              <div className="font-mono font-bold text-danger" style={{ fontSize: '1.2rem' }}>৳{Number(dashboardData.stats.monthlyExpense).toLocaleString('en-IN')}</div>
            </div>
            <div className="card text-center" style={{ padding: '16px', background: 'rgba(139, 92, 246, 0.05)' }}>
              <div className="text-muted text-sm mb-4">উদ্বৃত্ত/ঘাটতি</div>
              <div className="font-mono font-bold" style={{ fontSize: '1.2rem', color: dashboardData.stats.surplus >= 0 ? 'var(--success)' : 'var(--danger)' }}>
                ৳{Number(dashboardData.stats.surplus).toLocaleString('en-IN')}
              </div>
            </div>
          </div>
        </>
      )}

      {/* নিচের সেকশন */}
      <div className="grid grid-2">
        {/* সাম্প্রতিক কার্যক্রম */}
        <div className="card animate-slide-up" style={{ animationDelay: '0.25s' }}>
          <div className="card-header">
            <h3 className="card-title">সাম্প্রতিক কার্যক্রম</h3>
            {!['student', 'guardian'].includes(user?.userType) && (
              <button className="btn btn-ghost btn-sm" onClick={() => navigate('/reports')}>সব দেখুন</button>
            )}
          </div>
          <div>
            {dashboardData.activities.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '32px 16px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                কোনো সাম্প্রতিক কার্যক্রম নেই
              </div>
            ) : (
              dashboardData.activities.map((act, i) => (
                <div key={i} className="activity-item">
                  <div className={`activity-dot ${act.color || 'teal'}`}></div>
                  <div>
                    <div className="activity-text">{act.text}</div>
                    <div className="activity-time">{formatTimeAgo(act.date)}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* দ্রুত তথ্য */}
        <div className="card animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <div className="card-header">
            <h3 className="card-title">আজকের সারসংক্ষেপ</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px',
                background: 'rgba(20, 184, 166, 0.06)',
                borderRadius: 'var(--border-radius-sm)',
                border: '1px solid rgba(20, 184, 166, 0.1)',
              }}
            >
              <div>
                <div style={{ fontSize: '0.813rem', color: 'var(--text-secondary)' }}>
                  উপস্থিতির হার
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'Inter' }}>
                  {dashboardData.stats.attendanceRate}%
                </div>
              </div>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                background: `conic-gradient(var(--primary-500) ${dashboardData.stats.attendanceRate}%, var(--border-color) 0)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  background: 'var(--bg-card)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.688rem',
                  fontWeight: 700,
                  color: 'var(--primary-400)',
                }}>
                  {dashboardData.stats.attendanceRate}%
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px',
                background: 'rgba(245, 158, 11, 0.06)',
                borderRadius: 'var(--border-radius-sm)',
                border: '1px solid rgba(245, 158, 11, 0.1)',
              }}
            >
              <div>
                <div style={{ fontSize: '0.813rem', color: 'var(--text-secondary)' }}>
                  বকেয়া ফি
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'Inter' }}>
                  ৳{Number(dashboardData.stats.dueAmount).toLocaleString('en-IN')}
                </div>
              </div>
              <span className="badge badge-warning">{dashboardData.stats.dueCount} জন</span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px',
                background: 'rgba(34, 197, 94, 0.06)',
                borderRadius: 'var(--border-radius-sm)',
                border: '1px solid rgba(34, 197, 94, 0.1)',
              }}
            >
              <div>
                <div style={{ fontSize: '0.813rem', color: 'var(--text-secondary)' }}>
                  হিফজ সম্পন্ন (এ বছর)
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'Inter' }}>
                  {dashboardData.stats.hifzCompleted} জন
                </div>
              </div>
              <span className="badge badge-success">🎉 মাশাআল্লাহ</span>
            </div>

            {!['student', 'guardian'].includes(user?.userType) && (
              <button
                className="btn btn-secondary w-full mt-8"
                onClick={() => navigate('/students')}
              >
                ছাত্র তালিকা দেখুন <ArrowUpRight size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
