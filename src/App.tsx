import React, { useState } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './config/queryClient';
import { HamburgerMenu } from './components/layout/HamburgerMenu';
import { HorizontalNav } from './components/layout/HorizontalNav';
import { ViewToggle } from './components/employees/ViewToggle';
import { GridView } from './components/employees/GridView';
import { TileView } from './components/employees/TileView';
import { DetailView } from './components/employees/DetailView';
import { LoadingSpinner } from './components/common/LoadingSpinner';
import { ErrorMessage } from './components/common/ErrorMessage';
import { useEmployees } from './hooks/useEmployees';
import type { Employee, ViewType } from './types';

const Dashboard: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [view, setView] = useState<ViewType>('tile');
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  const { data: employees = [], isLoading, error } = useEmployees();

  const handleAction = (actionId: string, employee: Employee): void => {
    console.log(`Action ${actionId} on employee:`, employee);
    alert(`${actionId} action triggered for ${employee.employee_name}`);
  };

  if (error) {
    return <ErrorMessage message={error.message} />;
  }

  return (
    <div className="min-h-screen bg-[#0e1737]">
      <HamburgerMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <HorizontalNav onMenuClick={() => setMenuOpen(true)} />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Employee Directory
            </h1>
            <p className="text-white">
              {isLoading ? 'Loading...' : `${employees.length} employees found`}
            </p>
          </div>
          <ViewToggle view={view} onViewChange={setView} />
        </div>

        {isLoading ? (
          <LoadingSpinner />
        ) : view === 'grid' ? (
          <GridView 
            employees={employees} 
            onEmployeeClick={setSelectedEmployee}
            onAction={handleAction}
          />
        ) : (
          <TileView 
            employees={employees} 
            onEmployeeClick={setSelectedEmployee}
            onAction={handleAction}
          />
        )}
      </main>

      {selectedEmployee && (
        <DetailView 
          employee={selectedEmployee} 
          onBack={() => setSelectedEmployee(null)}
        />
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <Dashboard />
    </QueryClientProvider>
  );
};

export default App;