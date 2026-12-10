import { useState, useEffect } from 'react';
import { 
  Building2, 
  Palette, 
  Shield, 
  Database, 
  Bell, 
  User as UserIcon,
  Camera,
  Upload,
  Trash2,
  ZoomIn,
  ZoomOut,
  Check,
  Crop,
  X,
  FileText,
  Scroll,
  Megaphone,
  Image as ImageIcon
} from 'lucide-react';
import useAuthStore from '../../store/authStore';
import usePermissions from '../../hooks/usePermissions';
import api from '../../api/axios';
import MadrasahBlankLetterheadModal from '../../components/common/MadrasahBlankLetterheadModal';

export default function SettingsPage() {
  const { user, updateProfile, updatePassword, isLoading } = useAuthStore();
  const [activeSection, setActiveSection] = useState(() => new URLSearchParams(window.location.search).get('section') || 'profile');
  const [isLetterheadModalOpen, setIsLetterheadModalOpen] = useState(false);

  // Profile Form State
  const [profileData, setProfileData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    phone: user?.phone || '',
    photo: user?.photo || '',
  });

  // Institution Form State
  const [instData, setInstData] = useState({
    name: user?.institution?.name || '',
    branchName: user?.institution?.branchName || 'প্রধান শাখা',
    email: user?.institution?.email || '',
    phone: user?.institution?.phone || '',
    address: user?.institution?.address || '',
    website: user?.institution?.website || '',
    registrationNumber: user?.institution?.registrationNumber || '',
    logo: user?.institution?.logo || '',
  });

  useEffect(() => {
    if (user?.institution && typeof user.institution === 'object') {
      setInstData(prev => ({
        ...prev,
        name: user.institution.name || prev.name,
        branchName: user.institution.branchName || prev.branchName || 'প্রধান শাখা',
        email: user.institution.email || prev.email,
        phone: user.institution.phone || prev.phone,
        address: user.institution.address || prev.address,
        website: user.institution.website || prev.website,
        registrationNumber: user.institution.registrationNumber || prev.registrationNumber,
        logo: user.institution.logo !== undefined ? user.institution.logo : prev.logo,
      }));
    }
  }, [user?.institution]);

  // Password Form State
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // Modals visibility state
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [isResetPasswordModalOpen, setIsResetPasswordModalOpen] = useState(false);

  // Modal Inputs State
  const [resetConfirmPassword, setResetConfirmPassword] = useState('');
  const [resetPasswordChangeData, setResetPasswordChangeData] = useState({
    currentPassword: '',
    newPassword: '',
  });

  // Feedback Alerts State
  const [profileAlert, setProfileAlert] = useState(null);
  const [instAlert, setInstAlert] = useState(null);
  const [passwordAlert, setPasswordAlert] = useState(null);
  const [resetAlert, setResetAlert] = useState(null);
  const [welcomeMessage, setWelcomeMessage] = useState(user?.institution?.welcomeMessage || '');
  const [welcomeAlert, setWelcomeAlert] = useState(null);
  const [bannerImages, setBannerImages] = useState(() => {
    try {
      const raw = user?.institution?.dashboardImages;
      const arr = Array.isArray(raw) ? raw : JSON.parse(raw || '[]');
      return Array.isArray(arr) ? arr.filter(Boolean) : [];
    } catch (e) { return []; }
  });
  const [bannerAlert, setBannerAlert] = useState(null);

  useEffect(() => {
    try {
      const raw = user?.institution?.dashboardImages;
      const arr = Array.isArray(raw) ? raw : JSON.parse(raw || '[]');
      if (Array.isArray(arr)) setBannerImages(arr.filter(Boolean));
    } catch (e) {}
  }, [user?.institution?.dashboardImages]);

  const handleBannerSelect = (files) => {
    const list = Array.from(files || []).filter(f => f.type.startsWith('image/'));
    if (!list.length) return;
    if (bannerImages.length + list.length > 5) {
      setBannerAlert({ type: 'error', message: 'সর্বোচ্চ ৫টি ছবি দেওয়া যাবে' });
      return;
    }
    list.forEach(file => {
      if (file.size > 15 * 1024 * 1024) {
        setBannerAlert({ type: 'error', message: 'ছবির আকার ১৫ মেগাবাইটের বেশি হতে পারবে না' });
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const maxW = 1600;
          const scale = Math.min(1, maxW / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          setBannerImages(prev => (prev.length < 5 ? [...prev, dataUrl] : prev));
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    });
  };

  const handleBannerSubmit = async (e) => {
    e.preventDefault();
    setBannerAlert(null);
    setIsActionLoading(true);
    try {
      const res = await api.patch('/users/institution/update', { dashboardImages: bannerImages });
      setBannerAlert({ type: 'success', message: 'ড্যাশবোর্ডের ছবি সফলভাবে সেভ হয়েছে! ড্যাশবোর্ডে দেখা যাবে।' });
      const currentUser = useAuthStore.getState().user;
      const updatedUser = {
        ...currentUser,
        institution: currentUser.institution && typeof currentUser.institution === 'object'
          ? { ...currentUser.institution, ...res.data.data.institution }
          : res.data.data.institution
      };
      useAuthStore.setState({ user: updatedUser });
      localStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (err) {
      setBannerAlert({ type: 'error', message: err.response?.data?.message || 'ছবি সেভ করতে সমস্যা হয়েছে' });
    } finally {
      setIsActionLoading(false);
    }
  };

  useEffect(() => {
    if (user?.institution && typeof user.institution === 'object' && user.institution.welcomeMessage !== undefined) {
      setWelcomeMessage(user.institution.welcomeMessage || '');
    }
  }, [user?.institution?.welcomeMessage]);

  const handleWelcomeSubmit = async (e) => {
    e.preventDefault();
    setWelcomeAlert(null);
    setIsActionLoading(true);
    try {
      const res = await api.patch('/users/institution/update', { welcomeMessage: welcomeMessage.trim() });
      setWelcomeAlert({ type: 'success', message: 'স্বাগত বার্তা সফলভাবে সেভ হয়েছে! ড্যাশবোর্ডে দেখা যাবে।' });
      const currentUser = useAuthStore.getState().user;
      const updatedUser = {
        ...currentUser,
        institution: currentUser.institution && typeof currentUser.institution === 'object'
          ? { ...currentUser.institution, ...res.data.data.institution }
          : res.data.data.institution
      };
      useAuthStore.setState({ user: updatedUser });
      localStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (err) {
      setWelcomeAlert({ type: 'error', message: err.response?.data?.message || 'স্বাগত বার্তা সেভ করতে সমস্যা হয়েছে' });
    } finally {
      setIsActionLoading(false);
    }
  };

  // Photo Crop/Resize Modal State
  const [isCropModalOpen, setIsCropModalOpen] = useState(false);
  const [cropTarget, setCropTarget] = useState('profile'); // 'profile' | 'logo'
  const [rawImageSrc, setRawImageSrc] = useState(null);
  const [cropZoom, setCropZoom] = useState(1);
  const [cropOffset, setCropOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const [isActionLoading, setIsActionLoading] = useState(false);

  const { myPermissions, fetchPermissions } = usePermissions();

  const isSuperOrAdmin = user?.userType === 'super_admin' || 
                         user?.userType === 'co_super_admin' || 
                         user?.userType === 'admin' || 
                         user?.adminRole === 'co_super_admin' || 
                         user?.adminRole === 'admin';

  // Photo and personal info permission checks:
  // Super admin / admin always has access.
  // For other roles (student/guardian/etc.), permission must be explicitly true or enabled in myPermissions
  const canUpdatePhoto = isSuperOrAdmin || (myPermissions && (myPermissions['profile.photo.update'] === true || myPermissions['profile.photo.update'] === 'true'));
  const canUpdateInfo = isSuperOrAdmin || (myPermissions && (myPermissions['profile.info.update'] === true || myPermissions['profile.info.update'] === 'true'));

  const allSections = [
    { key: 'profile', label: 'ব্যক্তিগত প্রোফাইল', icon: UserIcon },
    ...(isSuperOrAdmin ? [{ key: 'institution', label: 'প্রতিষ্ঠান তথ্য', icon: Building2 }] : []),
    { key: 'appearance', label: 'ডিজাইন ও থিম', icon: Palette },
    { key: 'notifications', label: 'নোটিফিকেশন', icon: Bell },
    { key: 'security', label: 'নিরাপত্তা ও পাসওয়ার্ড', icon: Shield },
    ...(isSuperOrAdmin ? [{ key: 'data-reset', label: 'ডেটা রিসেট', icon: Database }] : []),
    ...(isSuperOrAdmin ? [{ key: 'welcome', label: 'স্বাগত বার্তা', icon: Megaphone }] : []),
    ...(isSuperOrAdmin ? [{ key: 'banner', label: 'ড্যাশবোর্ড ছবি', icon: ImageIcon }] : []),
  ];

  const sections = allSections;

  // Handle Image Selection and open interactive crop/resize modal
  const handlePhotoSelect = (file) => {
    if (!file) return;
    setCropTarget('profile');
    if (file.size > 15 * 1024 * 1024) {
      setProfileAlert({ type: 'error', message: 'ছবির আকার ১৫ মেগাবাইটের বেশি হতে পারবে না' });
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      setRawImageSrc(event.target.result);
      setCropZoom(1);
      setCropOffset({ x: 0, y: 0 });
      setIsCropModalOpen(true);
    };
    reader.readAsDataURL(file);
  };

  // Generate cropped and compressed image from canvas (500x500 high-res avatar)
  const applyCroppedImage = () => {
    if (!rawImageSrc) return;
    const img = new Image();
    img.src = rawImageSrc;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const size = 500; // 500x500 square HD profile avatar
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');

      // Fill clean background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, size, size);

      // Crop viewport preview size is 280x280px in modal
      const previewBox = 280;
      const scaleToCanvas = size / previewBox;

      // Base scaling to fit image inside container
      const baseScale = Math.max(previewBox / img.width, previewBox / img.height);
      const totalScale = baseScale * cropZoom * scaleToCanvas;

      const drawW = img.width * totalScale;
      const drawH = img.height * totalScale;

      const centerX = size / 2;
      const centerY = size / 2;

      const drawX = centerX - (drawW / 2) + (cropOffset.x * scaleToCanvas);
      const drawY = centerY - (drawH / 2) + (cropOffset.y * scaleToCanvas);

      ctx.drawImage(img, drawX, drawY, drawW, drawH);

      // High quality JPEG (keeps sharp details while only taking ~40-70KB)
      const croppedDataUrl = canvas.toDataURL('image/jpeg', 0.88);
      if (cropTarget === 'logo') {
        setInstData(prev => ({ ...prev, logo: croppedDataUrl }));
      } else {
        setProfileData(prev => ({ ...prev, photo: croppedDataUrl }));
      }
      setIsCropModalOpen(false);
      setRawImageSrc(null);
    };
  };

  // Handle Profile Update Submit
  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileAlert(null);

    const payload = {};

    if (canUpdatePhoto && profileData.photo !== undefined) {
      payload.photo = profileData.photo;
    }

    if (canUpdateInfo) {
      if (!profileData.firstName?.trim()) {
        setProfileAlert({ type: 'error', message: 'প্রথম নাম প্রদান করা আবশ্যক' });
        return;
      }
      payload.firstName = profileData.firstName.trim();
      payload.lastName = profileData.lastName?.trim() || '';
      payload.phone = profileData.phone?.trim() || '';
    }

    if (Object.keys(payload).length === 0) {
      setProfileAlert({ type: 'error', message: 'পরিবর্তন করার মতো কোনো তথ্য পাওয়া যায়নি' });
      return;
    }

    const result = await updateProfile(payload);
    if (result.success) {
      setProfileAlert({ type: 'success', message: result.message });
    } else {
      setProfileAlert({ type: 'error', message: result.message });
    }
  };


  // Institution logo upload (separate from user profile photo) — same crop/resize modal as profile photo
  const handleLogoSelect = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setInstAlert({ type: 'error', message: 'শুধুমাত্র ছবি (image) ফাইল আপলোড করা যাবে' });
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setInstAlert({ type: 'error', message: 'ছবির আকার ১৫ মেগাবাইটের বেশি হতে পারবে না' });
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      setCropTarget('logo');
      setRawImageSrc(event.target.result);
      setCropZoom(1);
      setCropOffset({ x: 0, y: 0 });
      setIsCropModalOpen(true);
    };
    reader.readAsDataURL(file);
  };

  // Handle Institution Update Submit
  const handleInstSubmit = async (e) => {
    e.preventDefault();
    setInstAlert(null);
    setIsActionLoading(true);

    try {
      // All text fields optional: send only filled ones so logo-only save works
      const payload = { logo: instData.logo || '' };
      ['name', 'branchName', 'registrationNumber', 'email', 'phone', 'website', 'address'].forEach((key) => {
        const value = typeof instData[key] === 'string' ? instData[key].trim() : instData[key];
        if (value) payload[key] = value;
      });
      const res = await api.patch('/users/institution/update', payload);
      setInstAlert({ type: 'success', message: 'প্রতিষ্ঠানের তথ্য সফলভাবে আপডেট করা হয়েছে' });
      
      // Update local authStore state
      const currentUser = useAuthStore.getState().user;
      const updatedUser = { 
        ...currentUser, 
        institution: currentUser.institution && typeof currentUser.institution === 'object'
          ? { ...currentUser.institution, ...res.data.data.institution } 
          : res.data.data.institution
      };
      useAuthStore.setState({ user: updatedUser });
      localStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (err) {
      setInstAlert({ type: 'error', message: err.response?.data?.message || 'প্রতিষ্ঠানের তথ্য আপডেট ব্যর্থ হয়েছে' });
    } finally {
      setIsActionLoading(false);
    }
  };

  // Handle Password Change Submit
  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordAlert(null);

    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      setPasswordAlert({ type: 'error', message: 'সবগুলো পাসওয়ার্ড ফিল্ড পূরণ করুন' });
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setPasswordAlert({ type: 'error', message: 'নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে' });
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordAlert({ type: 'error', message: 'নতুন পাসওয়ার্ড এবং নিশ্চিতকরণ পাসওয়ার্ড মেলেনি' });
      return;
    }

    const result = await updatePassword({
      currentPassword: passwordData.currentPassword,
      newPassword: passwordData.newPassword
    });

    if (result.success) {
      setPasswordAlert({ type: 'success', message: result.message });
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } else {
      setPasswordAlert({ type: 'error', message: result.message });
    }
  };

  // Handle Database Reset Password Change Submit (Modal)
  const handleResetPasswordSubmit = async (e) => {
    e.preventDefault();
    setResetAlert(null);

    if (!resetPasswordChangeData.currentPassword || !resetPasswordChangeData.newPassword) {
      setResetAlert({ type: 'error', message: 'বর্তমান এবং নতুন রিসেট পাসওয়ার্ড উভয়ই প্রদান করুন' });
      return;
    }

    setIsActionLoading(true);
    try {
      await api.put('/users/db/reset-password', {
        currentPassword: resetPasswordChangeData.currentPassword,
        newPassword: resetPasswordChangeData.newPassword
      });
      setResetAlert({ type: 'success', message: 'ডাটাবেজ রিসেট পাসওয়ার্ড সফলভাবে পরিবর্তন করা হয়েছে' });
      setResetPasswordChangeData({ currentPassword: '', newPassword: '' });
      setIsResetPasswordModalOpen(false);
    } catch (err) {
      setResetAlert({ type: 'error', message: err.response?.data?.message || 'রিসেট পাসওয়ার্ড পরিবর্তন ব্যর্থ হয়েছে' });
    } finally {
      setIsActionLoading(false);
    }
  };

  // Handle DB Reset (Modal Submit)
  const handleResetSubmit = async (e) => {
    e.preventDefault();
    if (!resetConfirmPassword.trim()) {
      alert('রিসেট পাসওয়ার্ড দেওয়া আবশ্যক!');
      return;
    }

    setResetAlert(null);
    setIsActionLoading(true);
    try {
      await api.post('/users/db/reset', { password: resetConfirmPassword });
      setResetAlert({ type: 'success', message: 'ডাটাবেজ সফলভাবে রিসেট এবং নতুন সুপার এডমিন সীড করা হয়েছে। পুনরায় লগইন করুন।' });
      setIsResetModalOpen(false);
      setResetConfirmPassword('');
      setTimeout(() => {
        useAuthStore.getState().logout();
        window.location.href = '/login';
      }, 3000);
    } catch (err) {
      setResetAlert({ type: 'error', message: err.response?.data?.message || 'ডাটাবেজ রিসেট ব্যর্থ হয়েছে' });
    } finally {
      setIsActionLoading(false);
    }
  };

  const isSuperAdmin = user?.userType === 'super_admin' || 
                       user?.userType === 'co_super_admin' || 
                       user?.adminRole === 'co_super_admin';

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">সেটিংস</h1>
          <p className="page-subtitle">সিস্টেম কনফিগারেশন, প্রোফাইল সেটিংস এবং প্রাতিষ্ঠানিক তথ্য</p>
        </div>
      </div>

      <div className="settings-layout-grid">
        {/* Settings Navigation */}
        <div className="card settings-nav-card" style={{ padding: '8px' }}>
          {sections.map((sec) => (
            <button
              key={sec.key}
              onClick={() => setActiveSection(sec.key)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                width: '100%',
                padding: '12px 16px',
                border: 'none',
                borderRadius: '8px',
                background: activeSection === sec.key ? 'rgba(16, 185, 129, 0.15)' : 'transparent',
                color: activeSection === sec.key ? 'var(--primary)' : 'var(--text-primary)',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: activeSection === sec.key ? 600 : 400,
                transition: 'all 0.2s',
                textAlign: 'left',
              }}
            >
              <sec.icon size={18} />
              {sec.label}
            </button>
          ))}
        </div>

        {/* Settings Content */}
        <div className="card">
          
          {/* 1. PERSONAL PROFILE SECTION */}
          {activeSection === 'profile' && (
            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '24px' }}>ব্যক্তিগত প্রোফাইল তথ্য</h2>
              
              {profileAlert && (
                <div style={{
                  padding: '12px 16px',
                  borderRadius: '6px',
                  marginBottom: '20px',
                  backgroundColor: profileAlert.type === 'success' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                  color: profileAlert.type === 'success' ? '#10b981' : '#ef4444',
                  border: profileAlert.type === 'success' ? '1px solid #10b981' : '1px solid #ef4444',
                  fontSize: '0.9rem'
                }}>
                  {profileAlert.message}
                </div>
              )}

              <form onSubmit={handleProfileSubmit}>
                {/* Profile Photo Upload */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '24px',
                  marginBottom: '28px',
                  padding: '16px',
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px dashed var(--border-color)'
                }}>
                  <div style={{ position: 'relative' }}>
                    <div style={{
                      width: '90px',
                      height: '90px',
                      borderRadius: '50%',
                      overflow: 'hidden',
                      backgroundColor: 'var(--bg-tertiary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '3px solid var(--primary-500)',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    }}>
                      {profileData.photo ? (
                        <img 
                          src={profileData.photo} 
                          alt="Profile" 
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                        />
                      ) : (
                        <span style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-muted)' }}>
                          {(profileData.firstName || user?.username || 'U').charAt(0).toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>

                  <div style={{ flex: 1 }}>
                    <h4 style={{ margin: '0 0 6px 0', fontSize: '1rem', fontWeight: 600 }}>প্রোফাইল ছবি</h4>
                    <p className="text-muted" style={{ margin: '0 0 12px 0', fontSize: '0.825rem' }}>
                      JPG, PNG বা WEBP (সর্বোচ্চ ১০MB পর্যন্ত নির্বাচন করা যাবে, স্বয়ংক্রিয়ভাবে হাই-কোয়ালিটি রেখে অপ্টিমাইজ হবে)
                    </p>
                    {canUpdatePhoto ? (
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                        <label 
                          className="btn btn-secondary btn-sm" 
                          style={{ 
                            cursor: 'pointer', 
                            display: 'inline-flex', 
                            alignItems: 'center', 
                            gap: '6px',
                            fontSize: '0.85rem',
                            padding: '6px 14px'
                          }}
                        >
                          <Camera size={16} />
                          <span>ছবি নির্বাচন / রিসাইজ করুন</span>
                          <input 
                            type="file" 
                            accept="image/*" 
                            style={{ display: 'none' }} 
                            onChange={(e) => {
                              const file = e.target.files[0];
                              if (file) {
                                handlePhotoSelect(file);
                                e.target.value = ''; // reset so same file can be reselected
                              }
                            }}
                          />
                        </label>
                        
                        {profileData.photo && (
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            style={{ 
                              display: 'inline-flex', 
                              alignItems: 'center', 
                              gap: '6px', 
                              fontSize: '0.85rem',
                              padding: '6px 14px' 
                            }}
                            onClick={() => setProfileData(prev => ({ ...prev, photo: '' }))}
                          >
                            <Trash2 size={15} />
                            <span>মুছে ফেলুন</span>
                          </button>
                        )}
                      </div>
                    ) : (
                      <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)', background: 'rgba(255,255,255,0.04)', padding: '6px 12px', borderRadius: '6px', display: 'inline-block' }}>
                        🔒 প্রোফাইল ছবি পরিবর্তনের অনুমতি বন্ধ রাখা হয়েছে।
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-2" style={{ gap: '20px' }}>
                  <div className="form-group">
                    <label className="form-label">ব্যবহারকারীর নাম (Username)</label>
                    <input 
                      type="text" 
                      className="form-input text-muted" 
                      value={user?.username || ''} 
                      disabled 
                      style={{ cursor: 'not-allowed', backgroundColor: 'rgba(255,255,255,0.05)' }}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">ইমেইল এড্রেস</label>
                    <input 
                      type="text" 
                      className="form-input text-muted" 
                      value={user?.email || ''} 
                      disabled 
                      style={{ cursor: 'not-allowed', backgroundColor: 'rgba(255,255,255,0.05)' }}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">প্রথম নাম (First Name)</label>
                    <input 
                      type="text" 
                      className={`form-input ${!canUpdateInfo ? 'text-muted' : ''}`}
                      value={profileData.firstName} 
                      onChange={(e) => setProfileData({ ...profileData, firstName: e.target.value })}
                      placeholder="প্রথম নাম লিখুন..."
                      disabled={!canUpdateInfo}
                      style={!canUpdateInfo ? { cursor: 'not-allowed', backgroundColor: 'rgba(255,255,255,0.05)' } : {}}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">শেষ নাম (Last Name)</label>
                    <input 
                      type="text" 
                      className={`form-input ${!canUpdateInfo ? 'text-muted' : ''}`}
                      value={profileData.lastName} 
                      onChange={(e) => setProfileData({ ...profileData, lastName: e.target.value })}
                      placeholder="শেষ নাম লিখুন..."
                      disabled={!canUpdateInfo}
                      style={!canUpdateInfo ? { cursor: 'not-allowed', backgroundColor: 'rgba(255,255,255,0.05)' } : {}}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">ফোন নম্বর</label>
                    <input 
                      type="text" 
                      className={`form-input ${!canUpdateInfo ? 'text-muted' : ''}`}
                      value={profileData.phone} 
                      onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                      placeholder="ফোন নম্বর লিখুন..."
                      disabled={!canUpdateInfo}
                      style={!canUpdateInfo ? { cursor: 'not-allowed', backgroundColor: 'rgba(255,255,255,0.05)' } : {}}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">পদবি / রোল</label>
                    <input 
                      type="text" 
                      className="form-input text-muted" 
                      value={useAuthStore.getState().getUserTypeLabel()} 
                      disabled 
                      style={{ cursor: 'not-allowed', backgroundColor: 'rgba(255,255,255,0.05)' }}
                    />
                  </div>
                </div>
                <div style={{ marginTop: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                  {(!canUpdatePhoto && !canUpdateInfo) && (
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      🔒 আপনার অ্যাকাউন্টের জন্য প্রোফাইল সম্পাদনার অনুমতি বন্ধ রয়েছে।
                    </span>
                  )}
                  <div style={{ marginLeft: 'auto' }}>
                    <button 
                      type="submit" 
                      className="btn btn-primary"
                      disabled={isLoading || (!canUpdatePhoto && !canUpdateInfo)}
                      style={(!canUpdatePhoto && !canUpdateInfo) ? { opacity: 0.6, cursor: 'not-allowed' } : {}}
                    >
                      {isLoading ? 'সংরক্ষণ হচ্ছে...' : 'প্রোফাইল সংরক্ষণ করুন'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* 2. INSTITUTION INFORMATION (READ-WRITE FOR ADMINS) */}
          {activeSection === 'institution' && (
            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '24px' }}>প্রতিষ্ঠান তথ্য</h2>

              {instAlert && (
                <div style={{
                  padding: '12px 16px',
                  borderRadius: '6px',
                  marginBottom: '20px',
                  backgroundColor: instAlert.type === 'success' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                  color: instAlert.type === 'success' ? '#10b981' : '#ef4444',
                  border: instAlert.type === 'success' ? '1px solid #10b981' : '1px solid #ef4444',
                  fontSize: '0.9rem'
                }}>
                  {instAlert.message}
                </div>
              )}

              <form onSubmit={handleInstSubmit}>
                <div className="grid grid-2" style={{ gap: '20px' }}>
                  <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                    <label className="form-label">প্রতিষ্ঠানের লোগো (সাইডবারে দেখাবে)</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                      <div style={{ width: '56px', height: '56px', borderRadius: '12px', overflow: 'hidden', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, var(--primary-600), var(--primary-800))', color: '#fff', fontSize: '1.5rem', fontWeight: 800 }}>
                        {instData.logo ? (
                          <img src={instData.logo} alt="প্রতিষ্ঠানের লোগো" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                        ) : 'م'}
                      </div>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <label className="btn btn-secondary btn-sm" style={{ cursor: isSuperOrAdmin ? 'pointer' : 'not-allowed', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          <Upload size={14} /> লোগো আপলোড করুন
                          <input
                            type="file"
                            accept="image/*"
                            disabled={!isSuperOrAdmin}
                            style={{ display: 'none' }}
                            onChange={(e) => { handleLogoSelect(e.target.files?.[0]); e.target.value = ''; }}
                          />
                        </label>
                        {instData.logo && (
                          <button type="button" className="btn btn-ghost btn-sm" disabled={!isSuperOrAdmin} onClick={() => setInstData({ ...instData, logo: '' })}>
                            লোগো মুছুন
                          </button>
                        )}
                      </div>
                    </div>
                    <small className="text-muted" style={{ display: 'block', marginTop: '6px', fontSize: '0.8rem' }}>
                      * এই লোগো শুধু সাইডবারের উপরের বাক্সে দেখাবে — আপনার প্রোফাইল ছবির সাথে এর কোনো সম্পর্ক নেই। ছবি বাছাই করলে প্রোফাইল ছবির মতোই ক্রপ/রিসাইজ করে নিতে পারবেন। বাকি সব ফিল্ড ঐচ্ছিক — শুধু লোগো দিয়েও "সংরক্ষণ করুন" ক্লিক করে সেভ করা যাবে।
                    </small>
                  </div>
                  <div className="form-group">
                    <label className="form-label">প্রতিষ্ঠানের নাম</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={instData.name} 
                      onChange={(e) => setInstData({ ...instData, name: e.target.value })}
                      placeholder="প্রতিষ্ঠানের নাম..."
                      disabled={!isSuperOrAdmin}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">শাখার নাম (Branch Name)</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={instData.branchName} 
                      onChange={(e) => setInstData({ ...instData, branchName: e.target.value })}
                      placeholder="শাখার নাম (যেমন: প্রধান শাখা)..."
                      disabled={!isSuperOrAdmin}
                    />
                    <small className="text-muted" style={{ display: 'block', marginTop: '4px', fontSize: '0.8rem' }}>
                      * এই একক শাখার নাম সকল রিপোর্ট, মানি রসিদ ও পিডিএফ ফাইলে স্বয়ংক্রিয়ভাবে প্রদর্শিত হবে।
                    </small>
                  </div>
                  <div className="form-group">
                    <label className="form-label">রেজিস্ট্রেশন নম্বর (EIIN/Reg No)</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={instData.registrationNumber} 
                      onChange={(e) => setInstData({ ...instData, registrationNumber: e.target.value })}
                      placeholder="রেজিস্ট্রেশন নম্বর..."
                      disabled={!isSuperOrAdmin}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">ইমেইল</label>
                    <input 
                      type="email" 
                      className="form-input" 
                      value={instData.email} 
                      onChange={(e) => setInstData({ ...instData, email: e.target.value })}
                      placeholder="ইমেইল..."
                      disabled={!isSuperAdmin && user?.userType !== 'admin'}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">ফোন নম্বর</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={instData.phone} 
                      onChange={(e) => setInstData({ ...instData, phone: e.target.value })}
                      placeholder="ফোন নম্বর..."
                      disabled={!isSuperAdmin && user?.userType !== 'admin'}
                    />
                  </div>
                  <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                    <label className="form-label">ওয়েবসাইট</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={instData.website} 
                      onChange={(e) => setInstData({ ...instData, website: e.target.value })}
                      placeholder="ওয়েবসাইট লিঙ্ক..."
                      disabled={!isSuperAdmin && user?.userType !== 'admin'}
                    />
                  </div>
                  <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                    <label className="form-label">ঠিকানা</label>
                    <textarea 
                      className="form-input" 
                      rows="3" 
                      value={instData.address} 
                      onChange={(e) => setInstData({ ...instData, address: e.target.value })}
                      placeholder="ঠিকানা..."
                      disabled={!isSuperAdmin && user?.userType !== 'admin'}
                    ></textarea>
                  </div>
                </div>
                {(isSuperAdmin || user?.userType === 'admin') && (
                  <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end' }}>
                    <button 
                      type="submit" 
                      className="btn btn-primary"
                      disabled={isActionLoading}
                    >
                      {isActionLoading ? 'সংরক্ষণ হচ্ছে...' : 'সংরক্ষণ করুন'}
                    </button>
                  </div>
                )}
              </form>

              {/* অফিশিয়াল প্যাড ও লেটারহেড ডাউনলোড সেকশন */}
              <div 
                style={{ 
                  marginTop: '36px', 
                  padding: '20px 24px', 
                  background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.05) 0%, rgba(37, 99, 235, 0.05) 100%)', 
                  border: '1.5px dashed var(--border-color, #cbd5e1)', 
                  borderRadius: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '16px'
                }}
              >
                <div>
                  <h4 style={{ margin: '0 0 6px 0', fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span>📜 অফিশিয়াল প্যাড / লেটারহেড ডাউনলোড (PDF ও Word)</span>
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-muted, #64748b)', maxWidth: '580px', lineHeight: 1.5 }}>
                    মাদরাসার নোটিশ, প্রত্যয়নপত্র, দাওয়াতপত্র বা অফিসিয়াল চিঠিপত্র টাইপ করার জন্য খালি প্যাড। ব্রাউজার থেকেই পছন্দমতো <strong>স্বাক্ষরকারী রোল নির্বাচন</strong> করে সরাসরি <strong>PDF</strong> প্রিন্ট এবং মাইক্রোসফট <strong>Word (.docx)</strong> ফাইল ডাউনলোড করতে পারবেন।
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsLetterheadModalOpen(true)}
                  className="btn btn-primary"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontWeight: 700,
                    padding: '10px 20px',
                    borderRadius: '8px',
                    background: '#059669',
                    borderColor: '#059669'
                  }}
                >
                  <FileText size={18} />
                  <span>প্যাড ডাউনলোড করুন</span>
                </button>
              </div>
            </div>
          )}

          {/* 3. APPEARANCE DESIGN & THEME */}
          {activeSection === 'appearance' && (
            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '24px' }}>ডিজাইন ও থিম</h2>
              <div className="form-group">
                <label className="form-label">থিম</label>
                <div className="flex gap-16">
                  <div style={{ padding: '20px 30px', borderRadius: '12px', background: '#0f172a', border: '2px solid var(--primary)', cursor: 'pointer', textAlign: 'center' }}>
                    <div style={{ color: '#fff', fontWeight: 600 }}>ডার্ক</div>
                    <div style={{ color: 'var(--primary)', fontSize: '0.8rem' }}>বর্তমান</div>
                  </div>
                  <div style={{ padding: '20px 30px', borderRadius: '12px', background: '#f8fafc', border: '2px solid transparent', cursor: 'pointer', textAlign: 'center', opacity: 0.5 }}>
                    <div style={{ color: '#1e293b', fontWeight: 600 }}>লাইট</div>
                    <div style={{ color: '#94a3b8', fontSize: '0.8rem' }}>শীঘ্রই আসছে</div>
                  </div>
                </div>
              </div>
              <div className="form-group mt-24">
                <label className="form-label">প্রাইমারি কালার</label>
                <div className="flex gap-12">
                  {['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444'].map((color) => (
                    <div
                      key={color}
                      style={{
                        width: '40px', height: '40px', borderRadius: '50%', background: color,
                        cursor: 'pointer', border: color === '#10b981' ? '3px solid #fff' : '3px solid transparent',
                        boxShadow: color === '#10b981' ? `0 0 0 2px ${color}` : 'none',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 4. NOTIFICATIONS */}
          {activeSection === 'notifications' && (
            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '24px' }}>নোটিফিকেশন সেটিংস</h2>
              {[
                { label: 'নতুন ভর্তির আবেদন', desc: 'যখন নতুন ছাত্র ভর্তির আবেদন আসবে' },
                { label: 'পেমেন্ট নোটিফিকেশন', desc: 'যখন ফি গ্রহণ বা বকেয়া হবে' },
                { label: 'উপস্থিতি এলার্ট', desc: 'যখন কোনো ছাত্র ৩ দিনের বেশি অনুপস্থিত থাকবে' },
                { label: 'পরীক্ষার ফলাফল', desc: 'পরীক্ষার ফলাফল প্রকাশিত হলে' },
              ].map((item, i) => (
                <div key={i} className="flex-between" style={{ padding: '16px 0', borderBottom: '1px solid var(--border-color)' }}>
                  <div>
                    <div className="font-semibold">{item.label}</div>
                    <div className="text-sm text-muted mt-4">{item.desc}</div>
                  </div>
                  <label style={{ position: 'relative', width: '44px', height: '24px', cursor: 'pointer' }}>
                    <input type="checkbox" defaultChecked style={{ display: 'none' }} />
                    <div style={{ width: '44px', height: '24px', borderRadius: '12px', background: 'var(--primary)', position: 'relative', transition: 'background 0.3s' }}>
                      <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#fff', position: 'absolute', top: '3px', right: '3px', transition: 'all 0.3s' }}></div>
                    </div>
                  </label>
                </div>
              ))}
            </div>
          )}

          {/* 5. SECURITY & PASSWORD CHANGE */}
          {activeSection === 'security' && (
            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '24px' }}>নিরাপত্তা ও পাসওয়ার্ড পরিবর্তন</h2>
              
              {passwordAlert && (
                <div style={{
                  padding: '12px 16px',
                  borderRadius: '6px',
                  marginBottom: '20px',
                  backgroundColor: passwordAlert.type === 'success' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                  color: passwordAlert.type === 'success' ? '#10b981' : '#ef4444',
                  border: passwordAlert.type === 'success' ? '1px solid #10b981' : '1px solid #ef4444',
                  fontSize: '0.9rem'
                }}>
                  {passwordAlert.message}
                </div>
              )}

              <form onSubmit={handlePasswordSubmit}>
                <div className="form-group">
                  <label className="form-label">বর্তমান পাসওয়ার্ড</label>
                  <input 
                    type="password" 
                    className="form-input" 
                    placeholder="বর্তমান পাসওয়ার্ড লিখুন..." 
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                  />
                </div>
                <div className="grid grid-2" style={{ gap: '20px' }}>
                  <div className="form-group">
                    <label className="form-label">নতুন পাসওয়ার্ড</label>
                    <input 
                      type="password" 
                      className="form-input" 
                      placeholder="নতুন পাসওয়ার্ড..." 
                      value={passwordData.newPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">পাসওয়ার্ড নিশ্চিত করুন</label>
                    <input 
                      type="password" 
                      className="form-input" 
                      placeholder="আবার লিখুন..." 
                      value={passwordData.confirmPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                    />
                  </div>
                </div>
                <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end' }}>
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={isLoading}
                  >
                    {isLoading ? 'পরিবর্তন হচ্ছে...' : 'পাসওয়ার্ড পরিবর্তন করুন'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* 6. DATA RESET (ONLY SUPER ADMIN) */}
          {activeSection === 'data-reset' && (
            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '24px' }}>ডেটা রিসেট</h2>

              {resetAlert && (
                <div style={{
                  padding: '12px 16px',
                  borderRadius: '6px',
                  marginBottom: '20px',
                  backgroundColor: resetAlert.type === 'success' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                  color: resetAlert.type === 'success' ? '#10b981' : '#ef4444',
                  border: resetAlert.type === 'success' ? '1px solid #10b981' : '1px solid #ef4444',
                  fontSize: '0.9rem'
                }}>
                  {resetAlert.message}
                </div>
              )}
              
              <div className="card" style={{ background: 'var(--bg-secondary)', marginBottom: '20px' }}>
                <div className="flex-between" style={{ flexWrap: 'wrap', gap: '16px' }}>
                  <div style={{ flex: 1 }}>
                    <div className="font-semibold" style={{ color: 'var(--danger)' }}>ডাটা রিসেট</div>
                    <div className="text-sm text-muted mt-4">সতর্কতা: এটি সম্পূর্ণ সিস্টেম ডেটা মুছে নতুন করে সুপার এডমিন রিলোড করবে। এই অপারেশন অপরিবর্তনীয়।</div>
                  </div>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <button 
                      className="btn" 
                      onClick={() => setIsResetModalOpen(true)}
                      disabled={isActionLoading || !isSuperAdmin}
                      style={{ 
                        background: 'var(--danger)', 
                        color: '#fff', 
                        opacity: !isSuperAdmin ? 0.5 : 1, 
                        cursor: !isSuperAdmin ? 'not-allowed' : 'pointer' 
                      }}
                    >
                      রিসেট করুন
                    </button>
                    {isSuperAdmin && (
                      <button 
                        className="btn btn-secondary" 
                        onClick={() => setIsResetPasswordModalOpen(true)}
                        disabled={isActionLoading}
                      >
                        রিসেট পাসওয়ার্ড পরিবর্তন
                      </button>
                    )}
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* 7. WELCOME MESSAGE (ONLY SUPER/CO/ADMIN) */}
          {activeSection === 'welcome' && (
            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '24px' }}>স্বাগত বার্তা</h2>

              {welcomeAlert && (
                <div style={{
                  padding: '12px 16px',
                  borderRadius: '6px',
                  marginBottom: '20px',
                  backgroundColor: welcomeAlert.type === 'success' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                  color: welcomeAlert.type === 'success' ? '#10b981' : '#ef4444',
                  border: welcomeAlert.type === 'success' ? '1px solid #10b981' : '1px solid #ef4444',
                  fontSize: '0.9rem'
                }}>
                  {welcomeAlert.message}
                </div>
              )}

              <form onSubmit={handleWelcomeSubmit}>
                <div className="form-group">
                  <label className="form-label">ড্যাশবোর্ডের স্বাগত বার্তা</label>
                  <textarea
                    className="form-input"
                    rows={3}
                    maxLength={500}
                    placeholder="যেমন: আন্-নূর ইসলামিক একাডেমিতে আপনাকে স্বাগতম! 🌙"
                    value={welcomeMessage}
                    onChange={(e) => setWelcomeMessage(e.target.value)}
                    style={{ resize: 'vertical' }}
                  />
                  <small style={{ color: 'var(--text-muted)' }}>
                    এই বার্তাটি ড্যাশবোর্ডে শুভেচ্ছার পাশে সবার জন্য দেখা যাবে। খালি রাখলে কিছু দেখা যাবে না। ({welcomeMessage.length}/৫০০)
                  </small>
                </div>

                {welcomeMessage.trim() && (
                  <div style={{ margin: '20px 0' }}>
                    <div className="text-sm text-muted mb-4">প্রিভিউ</div>
                    <div style={{ background: '#0A4F43', borderRadius: '14px', padding: '18px 20px', color: '#F2F8F5' }}>
                      <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '10px', fontSize: '1.25rem', fontWeight: 700 }}>
                        <span>শুভ রাত্রি, এডমিন! 👋</span>
                        <span style={{ fontSize: '0.95rem', fontWeight: 500, lineHeight: 1.5, background: 'rgba(233, 246, 240, 0.14)', border: '1px solid rgba(233, 246, 240, 0.25)', borderRadius: '999px', padding: '4px 14px' }}>
                          {welcomeMessage.trim()}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <button type="submit" className="btn btn-primary" disabled={isActionLoading}>
                    {isActionLoading ? 'সেভ হচ্ছে...' : 'স্বাগত বার্তা সেভ করুন'}
                  </button>
                  {welcomeMessage && (
                    <button type="button" className="btn btn-secondary" onClick={() => setWelcomeMessage('')} disabled={isActionLoading}>
                      বার্তা মুছুন
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}
          {/* 8. DASHBOARD IMAGE (ONLY SUPER/CO/ADMIN) */}
          {activeSection === 'banner' && (
            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '24px' }}>ড্যাশবোর্ড ছবি</h2>

              {bannerAlert && (
                <div style={{
                  padding: '12px 16px',
                  borderRadius: '6px',
                  marginBottom: '20px',
                  backgroundColor: bannerAlert.type === 'success' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                  color: bannerAlert.type === 'success' ? '#10b981' : '#ef4444',
                  border: bannerAlert.type === 'success' ? '1px solid #10b981' : '1px solid #ef4444',
                  fontSize: '0.9rem'
                }}>
                  {bannerAlert.message}
                </div>
              )}

              <form onSubmit={handleBannerSubmit}>
                <p style={{ margin: '0 0 16px 0', fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  মাদ্রাসা ভবন, গেট ইত্যাদির ছবি আপলোড করুন — ড্যাশবোর্ডে স্বাগত বার্তার নিচে বড় করে দেখা যাবে।
                  একাধিক ছবি দিলে স্লাইডশো হিসেবে একে একে বদলাবে। সর্বোচ্চ ৫টি ছবি।
                </p>

                <label className="btn btn-secondary" style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                  <Upload size={16} /> ছবি আপলোড করুন ({bannerImages.length}/৫)
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    style={{ display: 'none' }}
                    onChange={(e) => { handleBannerSelect(e.target.files); e.target.value = ''; }}
                  />
                </label>

                {bannerImages.length > 0 && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '14px', marginBottom: '20px' }}>
                    {bannerImages.map((src, i) => (
                      <div key={i} style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                        <img src={src} alt={`ড্যাশবোর্ড ছবি ${i + 1}`} style={{ width: '100%', height: '140px', objectFit: 'cover', display: 'block' }} />
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() => setBannerImages(prev => prev.filter((_, j) => j !== i))}
                          style={{ position: 'absolute', top: '8px', right: '8px', background: 'rgba(239, 68, 68, 0.92)', color: '#fff', display: 'flex', alignItems: 'center', gap: '4px' }}
                        >
                          <Trash2 size={14} /> মুছুন
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <button type="submit" className="btn btn-primary" disabled={isActionLoading}>
                  {isActionLoading ? 'সেভ হচ্ছে...' : 'ড্যাশবোর্ড ছবি সেভ করুন'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>

      {/* ======================================================== */}
      {/* MODAL 1: CONFIRM RESET PASSWORD MODAL (RESTORE POPUP) */}
      {/* ======================================================== */}
      {isResetModalOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
          display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 100000
        }}>
          <div className="card animate-scale-up" style={{ width: '450px', padding: '24px', position: 'relative' }}>
            <button 
              style={{ position: 'absolute', top: '16px', right: '16px', background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
              onClick={() => { setIsResetModalOpen(false); setResetConfirmPassword(''); }}
            >
              <X size={20} />
            </button>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--danger)', marginBottom: '12px' }}>ডাটা রিসেট নিশ্চিতকরণ</h3>
            <p style={{ fontSize: '0.875rem', color: '#94a3b8', marginBottom: '20px', lineHeight: 1.5 }}>
              ডাটাবেজ রিসেট করতে চাইলে সিকিউর রিসেট পাসওয়ার্ডটি (ডিফল্ট: 0000) দিন। এই অ্যাকশনের পর সিস্টেমের সব ডাটা মুছে যাবে এবং রি-লগইন করতে হবে।
            </p>
            <form onSubmit={handleResetSubmit}>
              <div className="form-group" style={{ marginBottom: '20px' }}>
                <label className="form-label">রিসেট পাসওয়ার্ড</label>
                <input 
                  type="password" 
                  className="form-input" 
                  placeholder="রিসেট পাসওয়ার্ড লিখুন..." 
                  value={resetConfirmPassword}
                  onChange={(e) => setResetConfirmPassword(e.target.value)}
                  required
                  autoFocus
                />
              </div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button 
                  type="button" 
                  className="btn btn-ghost" 
                  onClick={() => { setIsResetModalOpen(false); setResetConfirmPassword(''); }}
                >
                  বাতিল
                </button>
                <button 
                  type="submit" 
                  className="btn" 
                  style={{ background: 'var(--danger)', color: '#fff' }}
                  disabled={isActionLoading}
                >
                  {isActionLoading ? 'রিসেট হচ্ছে...' : 'রিসেট নিশ্চিত করুন'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 2: CHANGE RESET PASSWORD MODAL (POPUP) */}
      {/* ======================================================== */}
      {isResetPasswordModalOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
          display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 100000
        }}>
          <div className="card animate-scale-up" style={{ width: '450px', padding: '24px', position: 'relative' }}>
            <button 
              style={{ position: 'absolute', top: '16px', right: '16px', background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
              onClick={() => { setIsResetPasswordModalOpen(false); setResetPasswordChangeData({ currentPassword: '', newPassword: '' }); }}
            >
              <X size={20} />
            </button>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px' }}>ডাটা রিসেট পাসওয়ার্ড পরিবর্তন</h3>
            <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '20px' }}>
              রিসেট পাসওয়ার্ড পরিবর্তন করতে পূর্বের পাসওয়ার্ড এবং নতুন পাসওয়ার্ডটি প্রদান করুন।
            </p>
            <form onSubmit={handleResetPasswordSubmit}>
              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label className="form-label">বর্তমান রিসেট পাসওয়ার্ড</label>
                <input 
                  type="password" 
                  className="form-input" 
                  placeholder="বর্তমান রিসেট পাসওয়ার্ড..." 
                  value={resetPasswordChangeData.currentPassword}
                  onChange={(e) => setResetPasswordChangeData({ ...resetPasswordChangeData, currentPassword: e.target.value })}
                  required
                />
              </div>
              <div className="form-group" style={{ marginBottom: '24px' }}>
                <label className="form-label">নতুন রিসেট পাসওয়ার্ড</label>
                <input 
                  type="password" 
                  className="form-input" 
                  placeholder="নতুন রিসেট পাসওয়ার্ড..." 
                  value={resetPasswordChangeData.newPassword}
                  onChange={(e) => setResetPasswordChangeData({ ...resetPasswordChangeData, newPassword: e.target.value })}
                  required
                />
              </div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button 
                  type="button" 
                  className="btn btn-ghost" 
                  onClick={() => { setIsResetPasswordModalOpen(false); setResetPasswordChangeData({ currentPassword: '', newPassword: '' }); }}
                >
                  বাতিল
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={isActionLoading}
                >
                  আপডেট করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PHOTO CROP & RESIZE MODAL */}
      {isCropModalOpen && rawImageSrc && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.75)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: '16px'
        }}>
          <div style={{
            background: 'var(--bg-card, #1e293b)',
            borderRadius: '16px',
            width: '100%',
            maxWidth: '440px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
            border: '1px solid var(--border-color, rgba(255,255,255,0.1))',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column'
          }}>
            {/* Modal Header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '16px 20px',
              borderBottom: '1px solid var(--border-color, rgba(255,255,255,0.08))'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '1.05rem' }}>
                <Crop size={20} style={{ color: 'var(--primary-500)' }} />
                <span>প্রোফাইল ছবি রিসাইজ ও পজিশন করুন</span>
              </div>
              <button 
                type="button" 
                onClick={() => { setIsCropModalOpen(false); setRawImageSrc(null); }}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body: Interactive Viewport */}
            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '16px', textAlign: 'center' }}>
                ছবিটি ড্র্যাগ (Drag) করে ডানে-বামে বা উপরে-নিচে সরান এবং জুম স্লাইডার দিয়ে সাইজ এডজাস্ট করুন
              </p>

              {/* Square / Circular crop viewport */}
              <div 
                style={{
                  width: '280px',
                  height: '280px',
                  borderRadius: '50%',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: isDragging ? 'grabbing' : 'grab',
                  boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.55), 0 0 0 3px #10b981',
                  background: '#0f172a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  userSelect: 'none',
                  touchAction: 'none'
                }}
                onMouseDown={(e) => {
                  setIsDragging(true);
                  setDragStart({ x: e.clientX - cropOffset.x, y: e.clientY - cropOffset.y });
                }}
                onMouseMove={(e) => {
                  if (!isDragging) return;
                  setCropOffset({
                    x: e.clientX - dragStart.x,
                    y: e.clientY - dragStart.y
                  });
                }}
                onMouseUp={() => setIsDragging(false)}
                onMouseLeave={() => setIsDragging(false)}
                onTouchStart={(e) => {
                  if (e.touches.length === 1) {
                    setIsDragging(true);
                    setDragStart({ x: e.touches[0].clientX - cropOffset.x, y: e.touches[0].clientY - cropOffset.y });
                  }
                }}
                onTouchMove={(e) => {
                  if (!isDragging || e.touches.length !== 1) return;
                  setCropOffset({
                    x: e.touches[0].clientX - dragStart.x,
                    y: e.touches[0].clientY - dragStart.y
                  });
                }}
                onTouchEnd={() => setIsDragging(false)}
              >
                <img 
                  src={rawImageSrc} 
                  alt="Crop preview" 
                  draggable={false}
                  style={{
                    position: 'absolute',
                    transform: `translate(${cropOffset.x}px, ${cropOffset.y}px) scale(${cropZoom})`,
                    transformOrigin: 'center center',
                    maxWidth: 'none',
                    maxHeight: 'none',
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    pointerEvents: 'none'
                  }} 
                />
              </div>

              {/* Zoom Controls */}
              <div style={{ width: '100%', marginTop: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button 
                  type="button" 
                  className="btn btn-ghost btn-sm" 
                  onClick={() => setCropZoom(prev => Math.max(0.5, prev - 0.1))}
                  style={{ padding: '6px 8px' }}
                  title="জুম আউট"
                >
                  <ZoomOut size={18} />
                </button>
                <input 
                  type="range" 
                  min="0.5" 
                  max="3" 
                  step="0.05"
                  value={cropZoom}
                  onChange={(e) => setCropZoom(parseFloat(e.target.value))}
                  style={{ flex: 1, accentColor: 'var(--primary-500)' }}
                />
                <button 
                  type="button" 
                  className="btn btn-ghost btn-sm" 
                  onClick={() => setCropZoom(prev => Math.min(3, prev + 0.1))}
                  style={{ padding: '6px 8px' }}
                  title="জুম ইন"
                >
                  <ZoomIn size={18} />
                </button>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginTop: '6px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <span>ছোট করুন (0.5x)</span>
                <span>সাধারণ (1x)</span>
                <span>বড় করুন (3x)</span>
              </div>
            </div>

            {/* Modal Footer */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              gap: '12px',
              padding: '14px 20px',
              borderTop: '1px solid var(--border-color, rgba(255,255,255,0.08))',
              background: 'rgba(0,0,0,0.1)'
            }}>
              <button 
                type="button" 
                className="btn btn-ghost btn-sm"
                onClick={() => { setIsCropModalOpen(false); setRawImageSrc(null); }}
              >
                বাতিল
              </button>
              <button 
                type="button" 
                className="btn btn-primary btn-sm"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                onClick={applyCroppedImage}
              >
                <Check size={16} />
                <span>ক্রপ ও রিসাইজ সম্পন্ন করুন</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Madrasah Blank Letterhead Download Modal */}
      <MadrasahBlankLetterheadModal
        isOpen={isLetterheadModalOpen}
        onClose={() => setIsLetterheadModalOpen(false)}
      />

    </div>
  );
}
