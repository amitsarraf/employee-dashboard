import React from 'react';
import type { Employee } from '../../types';
import { ActionMenu } from '../common/ActionMenu';

interface TileViewProps {
  employees: Employee[];
  onEmployeeClick: (employee: Employee) => void;
  onAction: (actionId: string, employee: Employee) => void;
}

export const TileView: React.FC<TileViewProps> = ({ 
  employees, 
  onEmployeeClick, 
  onAction 
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-max">
      {employees.map((employee) => (
        <div
          key={employee.id}
          className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-2xl  hover:bg-white/20 transition-all duration-200 overflow-visible cursor-pointer relative"
          onClick={() => onEmployeeClick(employee)}
        >
          <div className="bg-white/10 h-24 relative border-b border-white/10">
            <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center shadow-lg border-2 border-white/30">
                <span className="text-2xl font-bold text-white">
                  {employee.employee_name.charAt(0)}
                </span>
              </div>
            </div>
          </div>
          
          <div className="pt-14 pb-6 px-6">
            <h3 className="text-lg font-bold text-white text-center mb-2">
              {employee.employee_name}
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-white/70">ID:</span>
                <span className="font-medium text-white">{employee.id}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/70">Salary:</span>
                <span className="font-medium text-white">
                  ${employee.employee_salary?.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/70">Age:</span>
                <span className="font-medium text-white">
                  {employee.employee_age}
                </span>
              </div>
            </div>
            
            <div 
              className="mt-4 pt-4 border-t border-white/10 flex justify-end relative z-10" 
              onClick={(e) => e.stopPropagation()}
            >
              <ActionMenu employee={employee} onAction={onAction} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};