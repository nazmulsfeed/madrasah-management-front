import { useState, useEffect, useMemo, Suspense } from 'react';
import RouteLoadingFallback from '../components/common/RouteLoadingFallback';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import api from '../api/axios';
import usePermissions from '../hooks/usePermissions';
import {
  LogOut,
  Moon,
  Sun,
  Leaf,
  ChevronLeft,
  Menu,
  Building2,
  X,
  Download,
  ArrowLeft,
  BookOpen,
  User,
} from 'lucide-react';
import useAuthStore from '../store/authStore';
import { getVisibleNavigation } from '../utils/navigationConfig';
import NotificationDropdown from '../components/common/NotificationDropdown';
import GlobalSearch from '../components/common/GlobalSearch';
import PushNotificationPrompt from '../components/common/PushNotificationPrompt';
import GlobalPopupModal from '../components/shared/GlobalPopupModal';
import { autoRegisterPushNotification } from '../utils/pushNotificationService';

export default function DashboardLayout() {
  const { user, logout, getUserTypeLabel, fetchMe } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState(() => (localStorage.getItem('themeUserSelected') === '1' && localStorage.getItem('theme')) ? localStorage.getItem('theme') : 'zindagi') // ডিফল্ট যিন্দেগী; ব্যবহারকারী নিজে থিম বাছলে সেটাই তার ডিফল্ট;
  const { myPermissions } = usePermissions();



  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Theme cycle: light → zindagi (যিন্দেগী) → dark → light …
  const toggleTheme = () => {
    localStorage.setItem('themeUserSelected', '1');
    setTheme(prev => (prev === 'light' ? 'zindagi' : prev === 'zindagi' ? 'dark' : 'light'));
  };
  const themeTitle =
    theme === 'light'
      ? 'থিম: লাইট — যিন্দেগী থিমে যেতে ক্লিক করুন'
      : theme === 'zindagi'
        ? 'থিম: যিন্দেগী — ডার্ক থিমে যেতে ক্লিক করুন'
        : 'থিম: ডার্ক — লাইট থিমে যেতে ক্লিক করুন';

  // Fetch latest user info on layout mount to sync updates (e.g. Institution Name)
  useEffect(() => {
    if (user) {
      fetchMe();
      autoRegisterPushNotification(user);
    }
  }, [user?._id || user?.id]);


  // PWA Install State
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallBtn, setShowInstallBtn] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallBtn(true);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      alert('অ্যাপটি ডাউনলোড বা ইনস্টল করতে আপনার ব্রাউজারের মেনু (⋮) অপশন থেকে "Add to Home screen" বা "Install App" নির্বাচন করুন।');
      return;
    }
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setShowInstallBtn(false);
    }
    setDeferredPrompt(null);
  };






  const visibleGroups = useMemo(() => {
    return getVisibleNavigation(user, myPermissions);
  }, [user, myPermissions]);

  const handleLogout = () => {
    localStorage.removeItem('userPermissions');
    logout();
    window.location.replace('/login');
  };

  const handleToggleMenu = () => {
    if (typeof window !== 'undefined' && window.innerWidth <= 768) {
      setMobileOpen(prev => !prev);
    } else {
      setSidebarOpen(prev => !prev);
    }
  };

  const getPageTitle = () => {
    if (location.pathname.startsWith('/reports')) return 'রিপোর্ট ও বিশ্লেষণ';
    for (const group of visibleGroups) {
      for (const item of group.items) {
        if (location.pathname.startsWith(item.path)) {
          return item.label;
        }
      }
    }
    return 'ড্যাশবোর্ড';
  };

  const getExamSubViewLabel = () => {
    if (location.pathname !== '/exams') return null;
    const params = new URLSearchParams(location.search);
    const view = params.get('view') || '';
    const examId = params.get('examId') || '';
    const labels = {
      seat_plan: 'সিট প্ল্যান',
      routine: 'পরীক্ষার রুটিন',
      hifz_results: 'হিফজ ও নাজেরা ফলাফল',
      admit_card: 'প্রবেশপত্র',
      annual_combined: 'সমন্বিত মেধা তালিকা',
      merit: 'মেধা তালিকা',
      marks: 'নম্বর এন্ট্রি ও ফলাফল',
      student_result: 'শিক্ষার্থী ভিত্তিক ফলাফল',
      subject_result: 'বিষয়ভিত্তিক ফলাফল',
    };
    if (examId) return labels[view] || 'নম্বর এন্ট্রি ও ফলাফল';
    return labels[view] || null;
  };

  const examSubViewLabel = getExamSubViewLabel();

  const userInitial = user?.firstName
    ? user.firstName.charAt(0)
    : user?.username?.charAt(0)?.toUpperCase() || 'A';

  return (
    <div className={`app-layout ${!sidebarOpen ? 'sidebar-collapsed' : ''}`}>
      {/* সাইডবার */}
      <aside className={`sidebar ${!sidebarOpen ? 'collapsed' : ''} ${mobileOpen ? 'open' : ''}`}>
        <div className="sidebar-brand" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              className="sidebar-brand-logo"
              role="button"
              tabIndex={0}
              title="প্রতিষ্ঠানের লোগো যোগ/পরিবর্তন করতে সেটিংসে যান"
              aria-label="প্রতিষ্ঠানের লোগো যোগ/পরিবর্তন করতে সেটিংসে যান"
              style={{ cursor: 'pointer', overflow: 'hidden', padding: 0 }}
              onClick={() => { navigate('/settings?section=institution'); setMobileOpen(false); }}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigate('/settings'); setMobileOpen(false); } }}
            >
              {user?.institution?.logo ? (
                <img
                  src={user.institution.logo}
                  alt={user?.institution?.name || 'প্রতিষ্ঠানের লোগো'}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const fallback = e.currentTarget.parentElement?.querySelector('.brand-logo-fallback');
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />
              ) : null}
              <span
                className="brand-logo-fallback"
                style={{ display: user?.institution?.logo ? 'none' : 'flex', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' }}
              >
                م
              </span>
            </div>
            <div className="sidebar-brand-text">
              <div className="sidebar-brand-name">মাদ্রাসা ERP</div>
              <div className="sidebar-brand-sub">ম্যানেজমেন্ট সিস্টেম</div>
            </div>
          </div>
          <button 
            type="button"
            onClick={() => {
              setSidebarOpen(false);
              setMobileOpen(false);
            }}
            aria-label="মেনু বন্ধ করুন"
            title="মেনু বন্ধ করুন"
            style={{ 
              background: 'transparent', 
              border: 'none', 
              color: 'var(--text-secondary)', 
              cursor: 'pointer', 
              padding: '6px', 
              display: 'flex', 
              alignItems: 'center',
              borderRadius: '6px',
            }}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {visibleGroups.map((group) => (
            <div key={group.group} className="sidebar-nav-group">
              <div className="sidebar-nav-group-title">{group.group}</div>
              {group.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `sidebar-nav-item ${isActive ? 'active' : ''}`
                  }
                  onClick={() => setMobileOpen(false)}
                >
                  <item.icon size={20} />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div 
              className="sidebar-user"
              onClick={() => {
                setMobileOpen(false);
                navigate('/settings');
              }}
              title="প্রোফাইল ও পাসওয়ার্ড পরিবর্তন করতে ক্লিক করুন"
              style={{ 
                cursor: 'pointer', 
                flex: 1, 
                padding: '8px 10px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'background 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
            >
              <div className="sidebar-user-avatar" style={{ overflow: 'hidden' }}>
                {user?.photo ? (
                  <>
                    <img 
                      src={user.photo} 
                      alt="User" 
                      style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} 
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const fallback = e.currentTarget.parentElement?.querySelector('.avatar-fallback');
                        if (fallback) fallback.style.display = 'flex';
                      }}
                    />
                    <div className="avatar-fallback" style={{ display: 'none', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
                      <User size={18} strokeWidth={1.75} style={{ color: '#94a3b8' }} />
                    </div>
                  </>
                ) : (
                  <User size={18} strokeWidth={1.75} style={{ color: '#94a3b8' }} />
                )}
              </div>
              <div className="sidebar-user-info" style={{ overflow: 'hidden' }}>
                <div className="sidebar-user-name" style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                  {user?.fullName || user?.firstName || user?.username}
                </div>
                <div className="sidebar-user-role" style={{ fontSize: '0.72rem', opacity: 0.75 }}>
                  {getUserTypeLabel()}
                </div>
              </div>
            </div>

            <button
              className="btn-ghost btn-icon"
              onClick={(e) => {
                e.stopPropagation();
                handleLogout();
              }}
              title="লগ আউট"
              style={{ padding: '8px', borderRadius: '8px', flexShrink: 0 }}
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* টপবার */}
      <header className="topbar">
        <div className="topbar-left" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* গ্লোবাল ব্যাক বাটন (ড্যাশবোর্ড ছাড়া অন্য সব সাব-পেজে দৃশ্যমান) */}
          {location.pathname !== '/dashboard' && (
            <button
              type="button"
              className="topbar-icon-btn"
              onClick={() => navigate(-1)}
              aria-label="পিছনে ফিরুন"
              title="পূর্ববর্তী পেজে ফিরে যান"
              style={{
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
                transition: 'all 0.2s',
                flexShrink: 0,
              }}
            >
              <ArrowLeft size={18} />
            </button>
          )}

          <div className="topbar-breadcrumb">
            <Building2 size={16} />
            {(typeof user?.institution === 'object' ? user?.institution?.name : user?.institution) || 'আন্-নূর ইসলামিক একাডেমি'}
            <ChevronLeft size={14} style={{ opacity: 0.4 }} />
            {examSubViewLabel ? (
              <>
                <button
                  type="button"
                  onClick={() => navigate('/exams')}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    color: 'inherit',
                    font: 'inherit',
                    cursor: 'pointer',
                    textDecoration: 'none',
                  }}
                >
                  {getPageTitle()}
                </button>
                <ChevronLeft size={14} style={{ opacity: 0.4 }} />
                <span>{examSubViewLabel}</span>
              </>
            ) : (
              <span>{getPageTitle()}</span>
            )}
          </div>
        </div>

        <div className="topbar-right">
          <GlobalSearch />

          {/* আজকের হোমওয়ার্ক শর্টকাট বাটন */}
          <button
            type="button"
            className="topbar-icon-btn"
            onClick={() => navigate('/homework')}
            title="আজকের হোমওয়ার্ক"
            style={{ cursor: 'pointer' }}
          >
            <BookOpen size={19} />
          </button>

          {/* অ্যাপ ইনস্টল বাটন */}
          <button
            type="button"
            className="topbar-icon-btn"
            onClick={handleInstallClick}
            title={showInstallBtn ? "অ্যাপ ইনস্টল করুন" : "অ্যাপ ইনস্টল (Add to Home screen)"}
            style={{ cursor: 'pointer' }}
          >
            <Download size={19} />
          </button>

          {/* সিস্টেম লাইটিং / থিম টগল বাটন */}
          <button className="topbar-icon-btn" onClick={toggleTheme} title={themeTitle}>
            {theme === 'light' ? <Leaf size={20} /> : theme === 'zindagi' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          <NotificationDropdown />

          {/* সাইডবার মেনু টগল বাটন (ডান পাশে স্থানান্তরিত) */}
          <button
            type="button"
            className="topbar-icon-btn menu-toggle-btn"
            onClick={handleToggleMenu}
            aria-label={sidebarOpen ? "সাইডবার লুকান" : "সাইডবার দেখান"}
            title={sidebarOpen ? "সাইডবার লুকান" : "সাইডবার দেখান"}
            style={{ cursor: 'pointer', marginLeft: '4px' }}
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      {/* মেইন কন্টেন্ট */}
      <main className="main-content">
        <Suspense fallback={<RouteLoadingFallback />}>
          <Outlet />
        </Suspense>
      </main>

      {/* মোবাইল ও ওয়েব পুশ নোটিফিকেশন প্রম্পট */}
      <PushNotificationPrompt />

      {/* গ্লোবাল নসিহত, পুশ করা নোটিশ ও বকেয়া পপ-আপ */}
      <GlobalPopupModal />

      {/* মোবাইল ড্রয়ার overlay (ডেস্কটপে সম্পূর্ণ লুকানো, মোবাইলে ক্লিক করলে ড্রয়ার বন্ধ হবে) */}
      {mobileOpen && (
        <div
          className="mobile-sidebar-overlay"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </div>
  );
}
