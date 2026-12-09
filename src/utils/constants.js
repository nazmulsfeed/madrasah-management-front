export const MAKTAB_SUB_BRANCHES = ['আমপারা', 'কায়দা'];
export const MAKTAB_SUB_SECTIONS = MAKTAB_SUB_BRANCHES;
export const HIFZ_SUB_SECTIONS = ['ক', 'খ', 'গ', 'ঘ'];
export const SECTION_OPTIONS = ['ক', 'খ', 'গ', 'ঘ', 'ঙ', 'চ', 'কোন সেকশন নাই'];

export const HIFZ_DEPARTMENTS = ['মক্তব বিভাগ', 'নাজেরা বিভাগ', 'হিফজ বিভাগ'];

export const KITAB_JAMATS = [
  'উর্দু জামাত',
  'খুসুসি জামাত',
  'তাইসীর জামাত',
  'মিযান মুনশায়িব জামাত',
  'নাহবেমীর জামাত',
  'হেদায়াতুন্নাহু জামাত',
  'কাফিয়া জামাত',
  'শরহে জামি জামাত',
  'শরহে বেকায়া জামাত',
  'জালালাইন জামাত',
  'মিশকাত জামাত',
  'দাওরায়ে হাদিস জামাত (তাকমিল)',
  'ইফতা জামাত',
];

export const DEPARTMENT_OPTIONS = [
  ...HIFZ_DEPARTMENTS,
  'নুরানী বিভাগ',
  ...KITAB_JAMATS,
];

export function isKitabBranch(branch) {
  if (!branch) return false;
  return Boolean(
    branch.name?.includes('কিতাব') ||
    branch.code === 'GIRLS_KITAB' ||
    branch.code === 'BOYS_KITAB'
  );
}

export function isHifzDepartmentClassName(name = '') {
  const n = String(name || '').trim();
  return n.includes('হিফজ') || n.includes('নাজেরা') || n.includes('মক্তব');
}

export function isClassTenOrAbove(name = '') {
  const n = String(name || '').trim().toLowerCase();
  return n.includes('দশম') || n.includes('১০ম') || n.includes('class 10') || n === '10' || n === 'ten';
}

export function isMaktabName(name = '') {
  return String(name || '').trim().includes('মক্তব');
}

export function getSectionOrSubBranchOptions(isMaktab = false) {
  return isMaktab ? MAKTAB_SUB_BRANCHES : SECTION_OPTIONS;
}
