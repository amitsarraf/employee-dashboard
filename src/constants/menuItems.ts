import type { MenuItem } from '../types';


export const MENU_ITEMS: MenuItem[] = [
  { id: 1, label: 'Dashboard', path: '/' },
  { 
    id: 2,
    label: 'Employees', 
    path: '/employees',
    submenu: [
      { id: 21, label: 'All Employees', path: '/employees/all' },
      { id: 22, label: 'Departments', path: '/employees/departments' },
      { id: 23, label: 'Performance', path: '/employees/performance' }
    ]
  },
  { 
    id: 3,
    label: 'Reports', 
    path: '/reports',
    submenu: [
      { id: 31, label: 'Monthly Reports', path: '/reports/monthly' },
      { id: 32, label: 'Annual Reports', path: '/reports/annual' }
    ]
  },
  { id: 4, label: 'Settings', path: '/settings' }
];

export const NAV_ITEMS: string[] = ['Home', 'Employees', 'Analytics', 'Contact'];