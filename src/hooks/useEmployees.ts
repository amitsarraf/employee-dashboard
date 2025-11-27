import { useQuery } from '@tanstack/react-query';
import { employeeApi } from '../api/employeeApi';
import type { Employee } from '../types';

export const useEmployees = () => {
  return useQuery<Employee[], Error>({
    queryKey: ['employees'],
    queryFn: employeeApi.fetchEmployees,
  });
};

export const useEmployee = (id: number) => {
  return useQuery<Employee, Error>({
    queryKey: ['employee', id],
    queryFn: () => employeeApi.fetchEmployeeById(id),
    enabled: !!id,
  });
};