import type { ComponentType } from 'react';

export interface Action {
  id: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  color: string;
}

export type ActionId = 'edit' | 'flag' | 'delete';
