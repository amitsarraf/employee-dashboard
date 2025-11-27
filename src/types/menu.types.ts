export interface SubMenuItem {
  id: number;
  label: string;
  path: string;
}

export interface MenuItem {
  id: number;
  label: string;
  path: string;
  submenu?: SubMenuItem[];
}