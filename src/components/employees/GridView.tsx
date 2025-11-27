import React from 'react';
import type { Employee } from '../../types';
import { ActionMenu } from '../common/ActionMenu';

interface GridViewProps {
  employees: Employee[];
  onEmployeeClick: (employee: Employee) => void;
  onAction: (actionId: string, employee: Employee) => void;
}

export const GridView: React.FC<GridViewProps> = ({
  employees,
  onEmployeeClick,
  onAction
}) => {
  return (
    <div className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          
          {/* HEADER */}
          <thead className="bg-white/10 border-b border-white/10">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-white/70 uppercase tracking-wider">ID</th>
              <th className="px-6 py-4 text-xs font-semibold text-white/70 uppercase tracking-wider">Name</th>
              <th className="px-6 py-4 text-xs font-semibold text-white/70 uppercase tracking-wider">Salary</th>
              <th className="px-6 py-4 text-xs font-semibold text-white/70 uppercase tracking-wider">Age</th>
              <th className="px-6 py-4 text-xs font-semibold text-white/70 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody className="divide-y divide-white/10">
            {employees.map((employee) => (
              <tr
                key={employee.id}
                className="
                  cursor-pointer
                  transition-all duration-200
                  hover:bg-white/10
                "
                onClick={() => onEmployeeClick(employee)}
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                  {employee.id}
                </td>

                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                  {employee.employee_name}
                </td>

                <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                  ${employee.employee_salary?.toLocaleString()}
                </td>

                <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                  {employee.employee_age}
                </td>

                <td
                  className="px-6 py-4 whitespace-nowrap text-sm text-white"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ActionMenu employee={employee} onAction={onAction} />
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
};
