import { Edit, Flag, Trash2 } from 'lucide-react';
import type { Action } from '../types';

export const ACTIONS: Action[] = [
  { id: 'edit', label: 'Edit', icon: Edit, color: 'text-blue-600' },
  { id: 'flag', label: 'Flag', icon: Flag, color: 'text-yellow-600' },
  { id: 'delete', label: 'Delete', icon: Trash2, color: 'text-red-600' }
];