import React from 'react';
import { ChevronLeft, Edit, Trash2 } from 'lucide-react';
import type { Employee } from '../../types';

interface DetailViewProps {
  employee: Employee;
  onBack: () => void;
}

export const DetailView: React.FC<DetailViewProps> = ({ employee, onBack }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 backdrop-blur-xl bg-white/5 border-b border-white/10 text-white p-6 rounded-t-2xl">
          <button
            onClick={onBack}
            className="mb-4 flex items-center space-x-2 text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200 rounded-xl p-2 -ml-2"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Back to List</span>
          </button>
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-3xl font-bold text-white">
                {employee.employee_name.charAt(0)}
              </span>
            </div>
            <div>
              <h2 className="text-2xl font-bold">{employee.employee_name}</h2>
              <p className="text-white/70">Employee ID: {employee.id}</p>
            </div>
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all duration-200">
              <label className="text-sm font-semibold text-white/70 uppercase tracking-wider">
                Employee Name
              </label>
              <p className="mt-2 text-lg font-medium text-white">
                {employee.employee_name}
              </p>
            </div>
            
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all duration-200">
              <label className="text-sm font-semibold text-white/70 uppercase tracking-wider">
                Employee ID
              </label>
              <p className="mt-2 text-lg font-medium text-white">
                {employee.id}
              </p>
            </div>
            
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all duration-200">
              <label className="text-sm font-semibold text-white/70 uppercase tracking-wider">
                Annual Salary
              </label>
              <p className="mt-2 text-lg font-medium text-white">
                ${employee.employee_salary?.toLocaleString()}
              </p>
            </div>
            
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all duration-200">
              <label className="text-sm font-semibold text-white/70 uppercase tracking-wider">
                Age
              </label>
              <p className="mt-2 text-lg font-medium text-white">
                {employee.employee_age} years
              </p>
            </div>
          </div>
          
          <div className="backdrop-blur-xl bg-white/5 border-l-4 border-white/20 border border-white/10 p-4 rounded-xl">
            <h3 className="font-semibold text-white mb-2">
              Additional Information
            </h3>
            <p className="text-white/70 text-sm">
              This is a detailed view of the employee record. You can add more fields and 
              information as needed for your application.
            </p>
          </div>
          
          <div className="flex space-x-4 pt-4">
            <button className="flex-1 backdrop-blur-xl bg-white/10 border border-white/10 text-white py-3 rounded-xl hover:bg-white/20 transition-all duration-200 font-medium flex items-center justify-center space-x-2 shadow-md">
              <Edit className="w-5 h-5" />
              <span>Edit Employee</span>
            </button>
            <button className="flex-1 backdrop-blur-xl bg-red-500/20 border border-red-400/20 text-white py-3 rounded-xl hover:bg-red-500/30 transition-all duration-200 font-medium flex items-center justify-center space-x-2 shadow-md">
              <Trash2 className="w-5 h-5" />
              <span>Delete Employee</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};