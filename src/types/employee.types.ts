export interface Employee {
  id: number;
  employee_name: string;
  employee_salary: number;
  employee_age: number;
  profile_image?: string;
}

export type ViewType = 'grid' | 'tile';

export interface EmployeeApiResponse {
  status: string;
  data: Employee[];
  message?: string;
}