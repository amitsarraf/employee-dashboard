import type { Employee } from '../types';

const API_BASE_URL = 'https://dummy.restapiexample.com/api/v1';

export const employeeApi = {
  async fetchEmployees(): Promise<Employee[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/employees`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data.data || [];
    } catch (error) {
      console.error('Error fetching employees:', error);
      throw error;
    }
  },

  async fetchEmployeeById(id: number): Promise<Employee> {
    try {
      const response = await fetch(`${API_BASE_URL}/employee/${id}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error(`Error fetching employee ${id}:`, error);
      throw error;
    }
  }
};
