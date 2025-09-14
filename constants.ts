import React from 'react';
import type { ProjectType, Country, SponsorshipType, SponsorshipCase } from './types';
// FIX: Using namespace import for icons to resolve TypeScript errors.
import * as Icons from './components/icons';

export const PROJECT_TYPES: ProjectType[] = [
  // FIX: Replaced JSX component syntax with function calls to prevent parsing errors in this `.ts` file.
  { id: '1', name: 'الأسر المنتجة', icon: Icons.ProductiveFamiliesIcon() },
  { id: '2', name: 'آبار مياه', icon: Icons.WaterWellIcon() },
  { id: '3', name: 'العون الغذائي', icon: Icons.FoodAidIcon() },
  { id: '4', name: 'مساجد تجهيز وتأثيث', icon: Icons.MosqueIcon() },
  { id: '5', name: 'مدارس بناء وصيانة', icon: Icons.SchoolIcon() },
  { id: '6', name: 'مدارس تسيير', icon: Icons.SchoolOpsIcon() },
];

export const COUNTRIES: Country[] = [
  { id: '1', name: 'البوسنة والهرسك', flag: 'https://flagcdn.com/w160/ba.png' },
  { id: '2', name: 'كوسوفا', flag: 'https://flagcdn.com/w160/xk.png' },
  { id: '3', name: 'كينيا', flag: 'https://flagcdn.com/w160/ke.png' },
  { id: '4', name: 'الهند', flag: 'https://flagcdn.com/w160/in.png' },
  { id: '5', name: 'سوريا', flag: 'https://flagcdn.com/w160/sy.png' },
  { id: '6', name: 'قرغيزستان', flag: 'https://flagcdn.com/w160/kg.png' },
];

export const SPONSORSHIP_TYPES: SponsorshipType[] = [
    // FIX: Replaced JSX component syntax with function calls to prevent parsing errors in this `.ts` file.
    { id: 's1', name: 'كفالة أيتام', icon: Icons.OrphanSponsorIcon() },
    { id: 's2', name: 'كفالة أسر', icon: Icons.FamilySponsorIcon() },
    { id: 's3', name: 'كفالة حافظ قرآن', icon: Icons.QuranSponsorIcon() },
    { id: 's4', name: 'كفالة ذوي الاحتياجات الخاصة', icon: Icons.SpecialNeedsSponsorIcon() },
    { id: 's5', name: 'كفالة طلاب', icon: Icons.StudentSponsorIcon() },
    { id: 's6', name: 'كفالة مريض', icon: Icons.PatientSponsorIcon() },
];

export const SPONSORSHIP_CASES: SponsorshipCase[] = [
    { id: 'c1', name: 'فاطمة خاتون عزيز الحق', dob: '18-03-2009', caseNumber: '01771297', nationality: 'باكستان', gender: 'female' },
    { id: 'c2', name: 'جنى وائل محمود محمد يونس', dob: '25-08-2009', caseNumber: '01771197', nationality: 'مصر', gender: 'female' },
    { id: 'c3', name: 'أحمد علي حسن', dob: '10-05-2011', caseNumber: '01882345', nationality: 'سوريا', gender: 'male' },
];
