import useTabSearchParam from '../../hooks/useTabSearchParam';
import { useState, useEffect, useMemo } from 'react';
import { Shield, Save, CheckCircle, AlertCircle, RefreshCw, Users, Search, GraduationCap, UserCheck, Check, RotateCcw, X, Filter, Eye, EyeOff } from 'lucide-react';
import api from '../../api/axios';
import useAuthStore from '../../store/authStore';
import { permissionCategories, allPermissionKeys } from '../../utils/permissionCategories';
import WholeWordToggle from '../../components/common/WholeWordToggle';

const roles = [
  { value: 'co_super_admin', label: 'কো-সুপার অ্যাডমিন' },
  { value: 'admin', label: 'অ্যাডমিন' },
  { value: 'principal', label: 'প্রিন্সিপাল' },
  { value: 'vice_principal', label: 'ভাইস প্রিন্সিপাল' },
  { value: 'teacher', label: 'শিক্ষক' },
  { value: 'hifz_teacher', label: 'হিফজ শিক্ষক' },
  { value: 'accountant', label: 'হিসাবরক্ষক' },
  { value: 'cashier', label: 'ক্যাশিয়ার' },
  { value: 'admission_officer', label: 'ভর্তি কর্মকর্তা' },
  { value: 'hostel_manager', label: 'হোস্টেল ম্যানেজার' },
  { value: 'library_manager', label: 'লাইব্রেরি ম্যানেজার' },
  { value: 'student', label: 'ছাত্র/ছাত্রী' },
  { value: 'guardian', label: 'অভিভাবক' },
];

// Role-wise relevant categories filter for clear, focused management
const roleRelevantCategoriesMap = {
  student: [
    'Profile & Account Settings (নিজস্ব প্রোফাইল ও অ্যাকাউন্ট)',
    'Other Modules (Legacy/General)',
    'Payment Transaction',
    'Student Fee / Assignment'
  ],
  guardian: [
    'Profile & Account Settings (নিজস্ব প্রোফাইল ও অ্যাকাউন্ট)',
    'Student Management',
    'Other Modules (Legacy/General)',
    'Student Fee / Assignment',
    'Payment Collection',
    'Payment Transaction',
    'Due Management'
  ],
  teacher: [
    'Profile & Account Settings (নিজস্ব প্রোফাইল ও অ্যাকাউন্ট)',
    'Student Management',
    'Attendance',
    'Academic & Class',
    'Other Modules (Legacy/General)'
  ],
  hifz_teacher: [
    'Profile & Account Settings (নিজস্ব প্রোফাইল ও অ্যাকাউন্ট)',
    'Student Management',
    'Attendance',
    'Other Modules (Legacy/General)'
  ],
  accountant: [
    'Profile & Account Settings (নিজস্ব প্রোফাইল ও অ্যাকাউন্ট)',
    'Fee Management',
    'Student Fee / Assignment',
    'Payment Collection',
    'Payment Transaction',
    'Due Management',
    'Discount / Scholarship / Waiver',
    'Refund',
    'Invoice & Receipt',
    'Financial Reports'
  ],
  cashier: [
    'Profile & Account Settings (নিজস্ব প্রোফাইল ও অ্যাকাউন্ট)',
    'Payment Collection',
    'Invoice & Receipt',
    'Due Management'
  ],
  admission_officer: [
    'Profile & Account Settings (নিজস্ব প্রোফাইল ও অ্যাকাউন্ট)',
    'Admission',
    'Student Management',
    'Other Modules (Legacy/General)'
  ],
  hostel_manager: [
    'Profile & Account Settings (নিজস্ব প্রোফাইল ও অ্যাকাউন্ট)',
    'Student Management',
    'Other Modules (Legacy/General)'
  ],
  library_manager: [
    'Profile & Account Settings (নিজস্ব প্রোফাইল ও অ্যাকাউন্ট)',
    'Other Modules (Legacy/General)'
  ]
};

export default function RoleManagementPage() {
  const { user: currentUser } = useAuthStore();
  const [activeTab, setActiveTab] = useTabSearchParam('permissions', ['permissions', 'roleUpdate', 'phoneView']); // 'permissions' or 'roleUpdate'
  
  // Permissions State
  const [selectedRole, setSelectedRole] = useState(roles[4].value); // Default to teacher
  const [permissions, setPermissions] = useState({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showAllCategories, setShowAllCategories] = useState(false);
  
  // Role Update State
  const [usersList, setUsersList] = useState([]);
  const [userTypeFilter, setUserTypeFilter] = useState('staff'); // 'staff', 'guardian', 'student'
  const [searchQuery, setSearchQuery] = useState('');
  const [wholeWords, setWholeWords] = useState(true);
  const [searching, setSearching] = useState(false);
  const [updatingUserId, setUpdatingUserId] = useState(null);
  
  const [toast, setToast] = useState(null);

  // Student phone-number visibility section
  const canManagePhonePerm = ['super_admin', 'co_super_admin', 'admin'].includes(currentUser?.userType) ||
                             ['co_super_admin', 'admin'].includes(currentUser?.adminRole);
  const [phonePerms, setPhonePerms] = useState({});
  const [phoneLoading, setPhoneLoading] = useState(false);
  const [phoneSaving, setPhoneSaving] = useState(false);
  const [phoneUsers, setPhoneUsers] = useState([]);
  const [phoneUserSearch, setPhoneUserSearch] = useState('');
  const [phoneUserResults, setPhoneUserResults] = useState([]);
  const [phoneUserSearching, setPhoneUserSearching] = useState(false);

  useEffect(() => {
    if (activeTab === 'phoneView') { fetchPhonePerms(); fetchPhoneUsers(); }
  }, [activeTab]);

  const fetchPhonePerms = async () => {
    setPhoneLoading(true);
    try {
      const res = await api.get('/permissions');
      if (res.data.success) {
        const map = {};
        roles.forEach(r => {
          const rp = res.data.data.find(p => p.role === r.value);
          map[r.value] = Boolean(rp?.permissions?.['student.phone_view']);
        });
        setPhonePerms(map);
      }
    } catch (error) {
      console.error('Failed to fetch phone permissions', error);
    } finally {
      setPhoneLoading(false);
    }
  };

  const fetchPhoneUsers = async () => {
    try {
      const res = await api.get('/permissions/phone-access');
      if (res.data.success) setPhoneUsers(res.data.data || []);
    } catch (error) {
      console.error('Failed to fetch phone access users', error);
    }
  };

  const searchPhoneUsers = async () => {
    if (!phoneUserSearch.trim()) { setPhoneUserResults([]); return; }
    setPhoneUserSearching(true);
    try {
      const res = await api.get('/users', { params: { search: phoneUserSearch, userType: 'staff', limit: 20 } });
      if (res.data.success) setPhoneUserResults(res.data.data || []);
    } catch (error) {
      console.error('Failed to search users', error);
    } finally {
      setPhoneUserSearching(false);
    }
  };

  const savePhoneUsers = async (nextUsers) => {
    try {
      const res = await api.put('/permissions/phone-access', { userIds: nextUsers.map(u => u._id) });
      if (res.data.success) {
        setPhoneUsers(nextUsers);
        setToast({ type: 'success', message: 'নির্দিষ্ট ব্যক্তিদের নম্বর দেখার অনুমতি সেভ হয়েছে!' });
      }
    } catch (error) {
      const errMsg = error.response?.data?.message || 'অনুমতি সেভ করতে সমস্যা হয়েছে';
      setToast({ type: 'error', message: errMsg });
    }
  };

  const handleSavePhonePerms = async () => {
    setPhoneSaving(true);
    try {
      const editableRoles = roles.filter(r => !['co_super_admin', 'admin'].includes(r.value));
      for (const r of editableRoles) {
        await api.put(`/permissions/${r.value}`, { 'student.phone_view': Boolean(phonePerms[r.value]) });
      }
      setToast({ type: 'success', message: 'ছাত্র/ছাত্রীর নম্বর দেখার পারমিশন সফলভাবে সেভ হয়েছে!' });
    } catch (error) {
      const errMsg = error.response?.data?.message || 'পারমিশন সেভ করতে সমস্যা হয়েছে';
      setToast({ type: 'error', message: errMsg });
    } finally {
      setPhoneSaving(false);
    }
  };

  // Auto-hide toast
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Load Permissions when selectedRole changes
  useEffect(() => {
    if (activeTab === 'permissions') {
      fetchPermissions();
    }
  }, [selectedRole, activeTab]);

  // Load Users when roleUpdate tab or userTypeFilter changes
  useEffect(() => {
    if (activeTab === 'roleUpdate') {
      fetchUsers();
    }
  }, [activeTab, userTypeFilter]);

  const fetchPermissions = async () => {
    setLoading(true);
    try {
      const res = await api.get('/permissions');
      if (res.data.success) {
        const rolePerm = res.data.data.find(p => p.role === selectedRole);
        if (rolePerm && rolePerm.permissions) {
          setPermissions(rolePerm.permissions);
        } else {
          setPermissions({});
        }
      }
    } catch (error) {
      console.error('Failed to fetch permissions', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    setSearching(true);
    try {
      const res = await api.get('/users', { 
        params: { 
          search: searchQuery, 
          wholeWords: wholeWords ? 'true' : 'false',
          userType: userTypeFilter,
          limit: 50 
        } 
      });
      if (res.data.success) {
        setUsersList(res.data.data || []);
      }
    } catch (error) {
      console.error('Failed to fetch users', error);
    } finally {
      setSearching(false);
    }
  };

  const handleToggle = (key) => {
    setPermissions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSelectAll = () => {
    const updated = {};
    allPermissionKeys.forEach(key => {
      updated[key] = true;
    });
    setPermissions(updated);
  };

  const handleDeselectAll = () => {
    const updated = {};
    allPermissionKeys.forEach(key => {
      updated[key] = false;
    });
    setPermissions(updated);
  };

  const handleSelectCategory = (categoryPermissions) => {
    setPermissions(prev => {
      const updated = { ...prev };
      categoryPermissions.forEach(p => {
        updated[p.key] = true;
      });
      return updated;
    });
  };

  const handleDeselectCategory = (categoryPermissions) => {
    setPermissions(prev => {
      const updated = { ...prev };
      categoryPermissions.forEach(p => {
        updated[p.key] = false;
      });
      return updated;
    });
  };

  const handleRestoreDefault = () => {
    // Will implement backend default fetch if needed, 
    // for now we just select all or deselect all.
    // In a real scenario, you can create a GET /permissions/defaults API.
    setToast({ type: 'info', message: 'Default restore is currently handled via API if you leave fields empty.' });
  };

  const handleSavePermissions = async () => {
    setSaving(true);
    try {
      const res = await api.put(`/permissions/${selectedRole}`, permissions);
      if (res.data.success) {
        setToast({ type: 'success', message: `${roles.find(r => r.value === selectedRole)?.label} এর পারমিশন সফলভাবে সেভ হয়েছে!` });
      }
    } catch (error) {
      console.error('Error saving permissions:', error);
      const errMsg = error.response?.data?.message || 'পারমিশন সেভ করতে সমস্যা হয়েছে';
      setToast({ type: 'error', message: errMsg });
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateRole = async (userId, targetUserType, targetAdminRole, newAdminRole) => {
    if (userId === currentUser._id) {
      setToast({ type: 'error', message: 'আপনি নিজের রোল পরিবর্তন করতে পারবেন না' });
      return;
    }
    if (targetUserType === 'super_admin') {
      setToast({ type: 'error', message: 'সুপার অ্যাডমিনের রোল পরিবর্তন করা সম্ভব নয়' });
      return;
    }
    if (newAdminRole === 'super_admin') {
      setToast({ type: 'error', message: 'কাউকে সুপার অ্যাডমিন রোলে উন্নীত করা সম্ভব নয়' });
      return;
    }
    const isCallerSuperOrCoSuper = currentUser?.userType === 'super_admin' || 
                                   currentUser?.userType === 'co_super_admin' || 
                                   currentUser?.adminRole === 'co_super_admin';
    if (!isCallerSuperOrCoSuper) {
      setToast({ type: 'error', message: 'রোল পরিবর্তন করার ক্ষমতা শুধুমাত্র সুপার অ্যাডমিন এবং কো-সুপার অ্যাডমিনের আছে' });
      return;
    }

    if (!window.confirm('আপনি কি নিশ্চিতভাবে এই ব্যবহারকারীর অতিরিক্ত রোল পরিবর্তন করতে চান?')) return;

    setUpdatingUserId(userId);
    try {
      const res = await api.patch(`/users/${userId}/role`, { newRole: newAdminRole });
      if (res.data.success) {
        setToast({ type: 'success', message: 'ব্যবহারকারীর প্রশাসনিক রোল সফলভাবে পরিবর্তন করা হয়েছে!' });
        fetchUsers();
      }
    } catch (error) {
      console.error('Error updating user role:', error);
      const errMsg = error.response?.data?.message || 'রোল পরিবর্তন করতে ব্যর্থ হয়েছে';
      setToast({ type: 'error', message: errMsg });
    } finally {
      setUpdatingUserId(null);
    }
  };

  const getCombinedRoleLabel = (primaryRole, adminRole) => {
    const pLabel = roles.find(r => r.value === primaryRole)?.label || primaryRole;
    if (!adminRole) return pLabel;
    const aLabel = roles.find(r => r.value === adminRole)?.label || adminRole;
    return `${pLabel} + ${aLabel}`;
  };

  return (
    <div className="animate-fade-in role-perm-page" style={{ position: 'relative', paddingBottom: '40px' }}>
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

      <div className="page-header" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="page-title flex gap-8 items-center"><Shield size={24} style={{ color: 'var(--primary)' }} /> রোল ও পারমিশন কন্ট্রোল</h1>
          <p className="page-subtitle">রোলের অ্যাক্সেস এবং ব্যবহারকারীদের রোল প্রোমোশন/ডিমোশন পরিচালনা করুন</p>
        </div>
        {activeTab === 'permissions' && (
          <button className="btn btn-primary" onClick={handleSavePermissions} disabled={saving || loading}>
            {saving ? <RefreshCw size={16} className="spin" /> : <Save size={16} />} 
            {saving ? 'সেভ হচ্ছে...' : 'পারমিশন সেভ করুন'}
          </button>
        )}
      </div>

      <div className="flex gap-8 mb-24 tabs-scrollable role-perm-tabs" style={{ borderBottom: '1px solid var(--border-color)' }}>
        <button
          className="btn btn-ghost"
          onClick={() => setActiveTab('permissions')}
          style={{
            borderBottom: activeTab === 'permissions' ? '2px solid var(--primary-500)' : '2px solid transparent',
            borderRadius: 0,
            color: activeTab === 'permissions' ? 'var(--primary-400)' : 'var(--text-secondary)',
            paddingBottom: '12px',
            fontWeight: 600
          }}
        >
          <Shield size={16} /> পারমিশন সেটআপ
        </button>
        <button
          className="btn btn-ghost"
          onClick={() => setActiveTab('roleUpdate')}
          style={{
            borderBottom: activeTab === 'roleUpdate' ? '2px solid var(--primary-500)' : '2px solid transparent',
            borderRadius: 0,
            color: activeTab === 'roleUpdate' ? 'var(--primary-400)' : 'var(--text-secondary)',
            paddingBottom: '12px',
            fontWeight: 600
          }}
        >
          <Users size={16} /> রোল পরিবর্তন (Promote/Demote)
        </button>
        {canManagePhonePerm && (
          <button
            className="btn btn-ghost"
            onClick={() => setActiveTab('phoneView')}
            style={{
              borderBottom: activeTab === 'phoneView' ? '2px solid var(--primary-500)' : '2px solid transparent',
              borderRadius: 0,
              color: activeTab === 'phoneView' ? 'var(--primary-400)' : 'var(--text-secondary)',
              paddingBottom: '12px',
              fontWeight: 600
            }}
          >
            <Eye size={16} /> ছাত্র/ছাত্রীর নম্বর
          </button>
        )}
      </div>

      {activeTab === 'permissions' ? (
        <div className="role-management-grid">
          <div className="card" style={{ padding: '16px' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '16px', fontWeight: 700 }}>রোল নির্বাচন করুন</h3>
            <div className="flex flex-col gap-4">
              {roles.map(r => (
                <button
                  key={r.value}
                  onClick={() => setSelectedRole(r.value)}
                  style={{
                    padding: '12px 16px',
                    textAlign: 'left',
                    borderRadius: '8px',
                    background: selectedRole === r.value ? 'var(--primary-600)' : 'transparent',
                    color: selectedRole === r.value ? '#fff' : 'var(--text-color)',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    fontWeight: selectedRole === r.value ? '500' : 'normal',
                  }}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {(() => {
            // Compute filtered categories based on selected role
            const roleFilter = roleRelevantCategoriesMap[selectedRole];
            const isFiltered = Boolean(roleFilter && !showAllCategories);
            const visibleCategories = isFiltered
              ? permissionCategories.filter(cat => roleFilter.includes(cat.category))
              : permissionCategories;

            return (
              <div className="card" style={{ padding: '24px' }}>
                <div className="flex-between mb-20 pb-16" style={{ borderBottom: '1px solid var(--border-color)', flexWrap: 'wrap', gap: '12px' }}>
                  <div>
                    <h2 style={{ fontSize: '1.15rem', fontWeight: 700, margin: '0 0 6px 0' }}>
                      {roles.find(r => r.value === selectedRole)?.label} এর পারমিশন সেটআপ
                    </h2>
                    {roleFilter && (
                      <p style={{ margin: 0, fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                        {isFiltered ? (
                          <span>
                            🎯 এই রোলের সাথে সম্পর্কিত <strong>{visibleCategories.length}টি ক্যাটাগরি</strong> ফিল্টার করে দেখানো হচ্ছে।
                          </span>
                        ) : (
                          <span>
                            🌐 সম্পূর্ণ তালিকার <strong>{permissionCategories.length}টি ক্যাটাগরি</strong> প্রদর্শিত হচ্ছে।
                          </span>
                        )}
                      </p>
                    )}
                  </div>

                  <div className="flex gap-8" style={{ alignItems: 'center', flexWrap: 'wrap' }}>
                    {roleFilter && (
                      <button
                        type="button"
                        className={`btn btn-sm ${showAllCategories ? 'btn-secondary' : 'btn-ghost'}`}
                        onClick={() => setShowAllCategories(!showAllCategories)}
                        style={{
                          border: '1px solid var(--border-color)',
                          padding: '6px 12px',
                          fontSize: '0.813rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}
                        title={showAllCategories ? 'শুধুমাত্র প্রাসঙ্গিক ক্যাটাগরি ফিল্টার করুন' : 'সবগুলো ক্যাটাগরি দেখুন'}
                      >
                        {showAllCategories ? <EyeOff size={14} /> : <Eye size={14} />}
                        {showAllCategories ? 'প্রাসঙ্গিক ফিল্টার চালু করুন' : 'সব ক্যাটাগরি দেখুন'}
                      </button>
                    )}

                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={handleSelectAll}
                      style={{ border: '1px solid var(--border-color)', padding: '6px 12px', fontSize: '0.813rem', display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--primary-400)' }}
                      title="সবগুলো পারমিশন টিক দিন"
                    >
                      <Check size={14} /> সবগুলো সিলেক্ট করুন
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={handleDeselectAll}
                      style={{ border: '1px solid var(--border-color)', padding: '6px 12px', fontSize: '0.813rem', display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--danger)' }}
                      title="সবগুলো পারমিশন টিক তুলে নিন"
                    >
                      <X size={14} /> সবগুলো আন-সিলেক্ট করুন
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={handleSavePermissions}
                      disabled={saving || loading}
                      style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}
                    >
                      {saving ? <RefreshCw size={14} className="spin" /> : <Save size={14} />} 
                      {saving ? 'সেভ হচ্ছে...' : 'পারমিশন সেভ করুন'}
                    </button>
                  </div>
                </div>

                {loading ? (
                  <div className="flex-center py-32"><div className="spinner"></div></div>
                ) : (
                  <div className="grid" style={{ gap: '24px' }}>
                    {visibleCategories.map(cat => {
                      const isSpecial = cat.category.includes('Hifz') || cat.category.includes('Teacher');
                      const isFinancial = ['Fee Management', 'Student Fee / Assignment', 'Payment Collection', 'Payment Transaction', 'Due Management', 'Discount / Scholarship / Waiver', 'Refund', 'Invoice & Receipt', 'Payment Method & Gateway', 'Financial Reports'].includes(cat.category);
                      
                      return (
                        <div key={cat.category} style={{
                          background: isFinancial ? 'rgba(59, 130, 246, 0.03)' : isSpecial ? 'rgba(20, 184, 166, 0.03)' : 'var(--bg-secondary)', 
                          padding: '20px', 
                          borderRadius: '12px',
                          border: isFinancial ? '1px solid rgba(59, 130, 246, 0.3)' : isSpecial ? '1px solid var(--primary-600)' : '1px solid var(--border-color)'
                        }}>
                      {(() => {
                        const allChecked = cat.permissions.length > 0 && cat.permissions.every(p => permissions[p.key]);
                        const noneChecked = cat.permissions.every(p => !permissions[p.key]);

                        return (
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            flexWrap: 'wrap',
                            gap: '8px',
                            marginBottom: '16px'
                          }}>
                            <h3 style={{ 
                              fontSize: '0.95rem', 
                              margin: 0,
                              color: isFinancial ? '#2563EB' : isSpecial ? 'var(--primary-400)' : 'var(--text-color)',
                              fontWeight: 700
                            }}>
                              {cat.category}
                            </h3>
                            
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <button
                                type="button"
                                className="btn btn-ghost btn-sm"
                                onClick={() => handleSelectCategory(cat.permissions)}
                                disabled={allChecked}
                                style={{
                                  padding: '3px 8px',
                                  fontSize: '0.75rem',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '4px',
                                  borderRadius: '6px',
                                  background: allChecked ? 'transparent' : 'rgba(16, 185, 129, 0.1)',
                                  color: allChecked ? 'var(--text-muted)' : 'var(--success)',
                                  border: '1px solid rgba(16, 185, 129, 0.25)',
                                  cursor: allChecked ? 'not-allowed' : 'pointer'
                                }}
                                title="এই টপিকের সব পারমিশন সিলেক্ট করুন"
                              >
                                <Check size={12} /> সিলেক্ট অল
                              </button>

                              <button
                                type="button"
                                className="btn btn-ghost btn-sm"
                                onClick={() => handleDeselectCategory(cat.permissions)}
                                disabled={noneChecked}
                                style={{
                                  padding: '3px 8px',
                                  fontSize: '0.75rem',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '4px',
                                  borderRadius: '6px',
                                  background: noneChecked ? 'transparent' : 'rgba(239, 68, 68, 0.1)',
                                  color: noneChecked ? 'var(--text-muted)' : 'var(--danger)',
                                  border: '1px solid rgba(239, 68, 68, 0.25)',
                                  cursor: noneChecked ? 'not-allowed' : 'pointer'
                                }}
                                title="এই টপিকের সব পারমিশন আন-সিলেক্ট করুন"
                              >
                                <X size={12} /> আন-সিলেক্ট
                              </button>
                            </div>
                          </div>
                        );
                      })()}
                      <div className="grid grid-2" style={{ gap: '16px' }}>
                        {cat.permissions.map(perm => (
                          <label key={perm.key} style={{
                            display: 'flex', alignItems: perm.description ? 'flex-start' : 'center', gap: '12px', cursor: 'pointer',
                            padding: '12px', background: 'var(--bg-card)', borderRadius: '8px',
                            border: '1px solid var(--border-color)',
                            transition: 'border-color 0.2s, background 0.2s'
                          }}>
                            <input
                              type="checkbox"
                              checked={permissions[perm.key] || false}
                              onChange={() => handleToggle(perm.key)}
                              style={{ width: '18px', height: '18px', accentColor: 'var(--primary)', marginTop: perm.description ? '2px' : '0', flexShrink: 0 }}
                            />
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                              <span style={{ fontSize: '0.9rem', fontWeight: perm.description ? 600 : 400, color: 'var(--text-primary)' }}>{perm.label}</span>
                              {perm.description && (
                                <span style={{ fontSize: '0.785rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                                  💡 {perm.description}
                                </span>
                              )}
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>
                  );
                })}
                <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '16px', borderTop: '1px solid var(--border-color)', marginTop: '8px' }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleSavePermissions}
                    disabled={saving || loading}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 24px', fontSize: '0.95rem' }}
                  >
                    {saving ? <RefreshCw size={16} className="spin" /> : <Save size={16} />} 
                    {saving ? 'সেভ হচ্ছে...' : 'পারমিশন সেভ করুন'}
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })()}
    </div>
  ) : activeTab === 'phoneView' ? (
        /* Tab: Student phone-number visibility */
        <div className="card" style={{ padding: '24px', maxWidth: '760px' }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, margin: '0 0 6px 0' }}>ছাত্র/ছাত্রীর ফোন নম্বর কারা দেখতে পাবে</h2>
          <p style={{ margin: '0 0 20px 0', fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            ডিফল্টভাবে শুধু <strong>সুপার অ্যাডমিন, কো-সুপার অ্যাডমিন ও অ্যাডমিন</strong> ছাত্র/ছাত্রীর ফোন নম্বর দেখতে পায়।
            অন্য কোনো রোলকে নম্বর দেখার অনুমতি দিতে চাইলে নিচের সিলেক্ট মেনু থেকে সেই রোলের জন্য
            <strong> “দেখতে পাবে”</strong> নির্বাচন করে সেভ করুন। অনুমতি না থাকলে ছাত্র তালিকা, বিস্তারিত পেজ ও সার্চে নম্বর দেখা যাবে না।
          </p>
          {phoneLoading ? (
            <div className="flex-center py-32"><div className="spinner"></div></div>
          ) : (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div className="flex-between" style={{ padding: '12px 16px', background: 'var(--bg-secondary)', borderRadius: '10px', border: '1px solid var(--border-color)', flexWrap: 'wrap', gap: '10px' }}>
                  <span style={{ fontWeight: 600 }}>সুপার অ্যাডমিন</span>
                  <select className="form-select form-input" disabled value="yes" style={{ width: '220px', marginBottom: 0 }}>
                    <option value="yes">সবসময় দেখতে পাবে</option>
                  </select>
                </div>
                {roles.map(r => {
                  const always = ['co_super_admin', 'admin'].includes(r.value);
                  return (
                    <div key={r.value} className="flex-between" style={{ padding: '12px 16px', background: 'var(--bg-secondary)', borderRadius: '10px', border: '1px solid var(--border-color)', flexWrap: 'wrap', gap: '10px' }}>
                      <span style={{ fontWeight: 600 }}>{r.label}</span>
                      <select
                        className="form-select form-input"
                        disabled={always}
                        value={always || phonePerms[r.value] ? 'yes' : 'no'}
                        onChange={e => setPhonePerms(prev => ({ ...prev, [r.value]: e.target.value === 'yes' }))}
                        style={{ width: '220px', marginBottom: 0 }}
                      >
                        {always ? (
                          <option value="yes">সবসময় দেখতে পাবে</option>
                        ) : (
                          <>
                            <option value="no">দেখতে পাবে না</option>
                            <option value="yes">দেখতে পাবে</option>
                          </>
                        )}
                      </select>
                    </div>
                  );
                })}
              </div>
              <div style={{ marginTop: '28px', paddingTop: '20px', borderTop: '1px solid var(--border-color)' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 6px 0' }}>নির্দিষ্ট ব্যক্তিকে অনুমতি দিন</h3>
                <p style={{ margin: '0 0 16px 0', fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  পুরো রোলকে না দিয়ে শুধু নির্দিষ্ট কাউকে নম্বর দেখার অনুমতি দিতে চাইলে নাম/ইউজারনেম দিয়ে খুঁজে সিলেক্ট করুন।
                  সিলেক্ট করলেই সাথে সাথে সেভ হয়ে যাবে।
                </p>
                <div className="flex gap-12" style={{ alignItems: 'center', flexWrap: 'wrap', marginBottom: '16px' }}>
                  <div style={{ position: 'relative', flex: 1, minWidth: '220px' }}>
                    <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                      type="text"
                      className="form-input"
                      placeholder="শিক্ষক/স্টাফের নাম, ইউজারনেম বা ইমেইল দিয়ে খুঁজুন..."
                      value={phoneUserSearch}
                      onChange={e => setPhoneUserSearch(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') searchPhoneUsers(); }}
                      style={{ paddingLeft: '38px', marginBottom: 0 }}
                    />
                  </div>
                  <button type="button" className="btn btn-secondary" onClick={searchPhoneUsers} disabled={phoneUserSearching}>
                    {phoneUserSearching ? <RefreshCw size={16} className="spin" /> : 'খুঁজুন'}
                  </button>
                </div>
                {phoneUserResults.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
                    {phoneUserResults.map(u => {
                      const already = phoneUsers.some(pu => pu._id === u._id);
                      const alwaysRole = ['super_admin', 'co_super_admin', 'admin'].includes(u.userType) || ['co_super_admin', 'admin'].includes(u.adminRole);
                      return (
                        <div key={u._id} className="flex-between" style={{ padding: '10px 16px', background: 'var(--bg-secondary)', borderRadius: '10px', border: '1px solid var(--border-color)', flexWrap: 'wrap', gap: '10px' }}>
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontWeight: 600 }}>{u.firstName} {u.lastName}</div>
                            <div className="text-sm text-muted">{getCombinedRoleLabel(u.userType, u.adminRole)} • @{u.username || '—'}</div>
                          </div>
                          <select
                            className="form-select form-input"
                            disabled={alwaysRole}
                            value={alwaysRole || already ? 'yes' : 'no'}
                            onChange={e => {
                              if (e.target.value === 'yes') savePhoneUsers([...phoneUsers, u]);
                              else savePhoneUsers(phoneUsers.filter(pu => pu._id !== u._id));
                            }}
                            style={{ width: '220px', marginBottom: 0 }}
                          >
                            {alwaysRole ? (
                              <option value="yes">সবসময় দেখতে পাবে</option>
                            ) : (
                              <>
                                <option value="no">দেখতে পাবে না</option>
                                <option value="yes">দেখতে পাবে</option>
                              </>
                            )}
                          </select>
                        </div>
                      );
                    })}
                  </div>
                )}
                <div style={{ fontWeight: 600, marginBottom: '10px' }}>বর্তমানে যারা নির্দিষ্টভাবে অনুমতি পেয়েছেন ({phoneUsers.length} জন)</div>
                {phoneUsers.length === 0 ? (
                  <p className="text-sm text-muted" style={{ margin: 0 }}>এখনো কাউকে নির্দিষ্টভাবে অনুমতি দেওয়া হয়নি।</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {phoneUsers.map(u => (
                      <div key={u._id} className="flex-between" style={{ padding: '10px 16px', background: 'var(--bg-secondary)', borderRadius: '10px', border: '1px solid var(--border-color)', flexWrap: 'wrap', gap: '10px' }}>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontWeight: 600 }}>{u.fullName || `${u.firstName || ''} ${u.lastName || ''}`.trim()}</div>
                          <div className="text-sm text-muted">{getCombinedRoleLabel(u.userType, u.adminRole)} • @{u.username || '—'}</div>
                        </div>
                        <button type="button" className="btn btn-ghost btn-sm" onClick={() => savePhoneUsers(phoneUsers.filter(pu => pu._id !== u._id))} style={{ color: 'var(--danger)', border: '1px solid rgba(239, 68, 68, 0.25)' }}>
                          <X size={14} /> অনুমতি তুলে নিন
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '20px' }}>
                <button type="button" className="btn btn-primary" onClick={handleSavePhonePerms} disabled={phoneSaving} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 24px', fontSize: '0.95rem' }}>
                  {phoneSaving ? <RefreshCw size={16} className="spin" /> : <Save size={16} />}
                  {phoneSaving ? 'সেভ হচ্ছে...' : 'পারমিশন সেভ করুন'}
                </button>
              </div>
            </>
          )}
        </div>
  ) : (
        /* Tab: Promote / Demote */
        <div>
          <div className="flex gap-8 mb-20 role-perm-tabs" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0px' }}>
            {[
              { id: 'staff', label: 'শিক্ষক ও স্টাফ (Staff/Teachers)', icon: Users },
              { id: 'guardian', label: 'অভিভাবক (Guardians)', icon: UserCheck },
              { id: 'student', label: 'ছাত্র/ছাত্রী (Students)', icon: GraduationCap },
            ].map((subTab) => (
              <button
                key={subTab.id}
                className="btn btn-ghost"
                onClick={() => setUserTypeFilter(subTab.id)}
                style={{
                  borderBottom: userTypeFilter === subTab.id ? '2px solid var(--primary-500)' : '2px solid transparent',
                  borderRadius: 0,
                  color: userTypeFilter === subTab.id ? 'var(--primary-400)' : 'var(--text-secondary)',
                  paddingBottom: '8px',
                  fontSize: '0.9rem',
                  fontWeight: 600
                }}
              >
                <subTab.icon size={14} /> {subTab.label}
              </button>
            ))}
          </div>

          <div className="card">
            <div className="flex gap-12 mb-20" style={{ alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ position: 'relative', flex: 1, minWidth: '220px' }}>
                <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder={`${userTypeFilter === 'staff' ? 'শিক্ষক/স্টাফের' : userTypeFilter === 'guardian' ? 'অভিভাবকের' : 'ছাত্র/ছাত্রীর'} নাম, ইউজারনেম বা ইমেইল দিয়ে খুঁজুন...`} 
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  style={{ paddingLeft: '38px', marginBottom: 0 }}
                />
              </div>
              <WholeWordToggle checked={wholeWords} onChange={setWholeWords} />
              <button className="btn btn-secondary" onClick={fetchUsers} disabled={searching}>
                {searching ? <RefreshCw size={16} className="spin" /> : 'খুঁজুন'}
              </button>
            </div>

            {searching ? (
              <div className="flex-center py-32"><div className="spinner"></div></div>
            ) : usersList.length === 0 ? (
              <div className="empty-state py-32">
                <Users size={40} style={{ opacity: 0.3 }} />
                <div className="empty-state-title mt-12">কোনো ব্যবহারকারী পাওয়া যায়নি</div>
              </div>
            ) : (
              <div className="table-container" style={{ padding: 0 }}>
                
                <div className="mobile-cards role-mobile-cards" style={{ padding: 0 }}>
                  {usersList.map(u => {
                    const isSelf = u._id === currentUser?._id;
                    const isSuper = u.userType === 'super_admin';
                    const isCoSuper = u.adminRole === 'co_super_admin' || u.userType === 'co_super_admin';
                    const isCallerSuperOrCoSuper = currentUser?.userType === 'super_admin' ||
                                                   currentUser?.userType === 'co_super_admin' ||
                                                   currentUser?.adminRole === 'co_super_admin';
                    const isDisabled = isSelf || isSuper || (!isCallerSuperOrCoSuper);
                    return (
                      <div key={u._id} className="mobile-card-item">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '6px' }}>
                          <div style={{ minWidth: 0 }}>
                            <h4 className="mobile-card-name">{u.firstName} {u.lastName}</h4>
                            <div className="mobile-card-sub">{u.email || '—'} • @{u.username || '—'}</div>
                          </div>
                          <span className={`badge ${isSuper ? 'badge-active' : isCoSuper ? 'badge-info' : 'badge-inactive'}`} style={{ fontSize: '0.7rem', padding: '2px 8px', flexShrink: 0 }}>
                            {getCombinedRoleLabel(u.userType, u.adminRole)}
                          </span>
                        </div>
                        <div>
                          <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem', display: 'block', marginBottom: '4px' }}>অতিরিক্ত রোল</span>
                          {isSuper ? (
                            <span className="text-sm text-muted">পরিবর্তনযোগ্য নয়</span>
                          ) : isSelf ? (
                            <span className="text-sm text-muted">নিজের রোল</span>
                          ) : (
                            <select
                              className="form-select form-input"
                              style={{ width: '100%', padding: '8px', fontSize: '0.85rem', marginBottom: 0, boxSizing: 'border-box' }}
                              value={u.adminRole || ''}
                              disabled={isDisabled || updatingUserId === u._id}
                              onChange={e => handleUpdateRole(u._id, u.userType, u.adminRole || '', e.target.value)}
                            >
                              <option value="">None (কোনো অতিরিক্ত রোল নেই)</option>
                              <option value="co_super_admin">কো-সুপার অ্যাডমিন (Co-Super Admin)</option>
                              <option value="admin">অ্যাডমিন (Admin)</option>
                              <option value="principal">প্রিন্সিপাল (Principal)</option>
                              <option value="vice_principal">ভাইস প্রিন্সিপাল (Vice Principal)</option>
                              <option value="teacher">শিক্ষক (Teacher)</option>
                              <option value="hifz_teacher">হিফজ শিক্ষক (Hifz Teacher)</option>
                              <option value="accountant">হিসাবরক্ষক (Accountant)</option>
                              <option value="cashier">ক্যাশিয়ার (Cashier)</option>
                              <option value="admission_officer">ভর্তি কর্মকর্তা (Admission Officer)</option>
                              <option value="hostel_manager">হোস্টেল ম্যানেজার (Hostel Manager)</option>
                              <option value="library_manager">লাইব্রেরি ম্যানেজার (Library Manager)</option>
                            </select>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
<div className="desktop-table-view">
<table className="table">
                  <thead>
                    <tr>
                      <th>ব্যবহারকারী</th>
                      <th>ইউজারনেম</th>
                      <th>রোল ও প্রশাসনিক স্ট্যাটাস</th>
                      <th style={{ width: '280px' }}>অতিরিক্ত রোল যোগ করুন</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usersList.map(u => {
                      const isSelf = u._id === currentUser?._id;
                      const isSuper = u.userType === 'super_admin';
                      const isCoSuper = u.adminRole === 'co_super_admin' || u.userType === 'co_super_admin';
                      
                      const isCallerSuperOrCoSuper = currentUser?.userType === 'super_admin' || 
                                                     currentUser?.userType === 'co_super_admin' || 
                                                     currentUser?.adminRole === 'co_super_admin';
                      const isDisabled = isSelf || isSuper || (!isCallerSuperOrCoSuper);

                      return (
                        <tr key={u._id}>
                          <td>
                            <div className="font-semibold">{u.firstName} {u.lastName}</div>
                            <div className="text-xs text-muted">{u.email || '—'}</div>
                          </td>
                          <td style={{ fontFamily: 'Inter' }}>{u.username || '—'}</td>
                          <td>
                            <span className={`badge ${
                              isSuper ? 'badge-active' : 
                              isCoSuper ? 'badge-info' : 'badge-inactive'
                            }`}>
                              {getCombinedRoleLabel(u.userType, u.adminRole)}
                            </span>
                          </td>
                          <td>
                            {isSuper ? (
                              <span className="text-xs text-muted">পরিবর্তনযোগ্য নয়</span>
                            ) : isSelf ? (
                              <span className="text-xs text-muted">নিজের রোল</span>
                            ) : (
                              <select
                                className="form-select form-input"
                                style={{ padding: '4px 8px', fontSize: '0.85rem', marginBottom: 0 }}
                                value={u.adminRole || ''}
                                disabled={isDisabled || updatingUserId === u._id}
                                onChange={e => handleUpdateRole(u._id, u.userType, u.adminRole || '', e.target.value)}
                              >
                                <option value="">None (কোনো অতিরিক্ত রোল নেই)</option>
                                <option value="co_super_admin">কো-সুপার অ্যাডমিন (Co-Super Admin)</option>
                                <option value="admin">অ্যাডমিন (Admin)</option>
                                <option value="principal">প্রিন্সিপাল (Principal)</option>
                                <option value="vice_principal">ভাইস প্রিন্সিপাল (Vice Principal)</option>
                                <option value="teacher">শিক্ষক (Teacher)</option>
                                <option value="hifz_teacher">হিফজ শিক্ষক (Hifz Teacher)</option>
                                <option value="accountant">হিসাবরক্ষক (Accountant)</option>
                                <option value="cashier">ক্যাশিয়ার (Cashier)</option>
                                <option value="admission_officer">ভর্তি কর্মকর্তা (Admission Officer)</option>
                                <option value="hostel_manager">হোস্টেল ম্যানেজার (Hostel Manager)</option>
                                <option value="library_manager">লাইব্রেরি ম্যানেজার (Library Manager)</option>
                              </select>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
</div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
