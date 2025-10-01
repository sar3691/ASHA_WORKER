
import React from 'react';
import { NavLink } from 'react-router-dom';
import { HomeIcon, TasksIcon, PatientsIcon, ScanIcon, MenuIcon } from '../icons/Icons';

const BottomNav: React.FC = () => {
  const navItems = [
    { path: '/home', icon: HomeIcon, label: 'Home' },
    { path: '/tasks', icon: TasksIcon, label: 'Tasks' },
    { path: '/patients', icon: PatientsIcon, label: 'Patients' },
    { path: '/scan', icon: ScanIcon, label: 'Scan' },
    { path: '/menu', icon: MenuIcon, label: 'Menu' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
      <div className="flex justify-around max-w-md mx-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            // FIX: Replaced exact prop with end prop for v6 compatibility.
            end={item.path === '/home'}
            // FIX: Replaced activeClassName prop with a className function for v6 compatibility.
            className={({ isActive }) =>
              `flex flex-col items-center justify-center w-full pt-2 pb-1 text-xs font-medium transition-colors duration-200 hover:text-blue-600 ${
                isActive ? 'text-blue-600' : 'text-gray-500'
              }`
            }
          >
            <item.icon className="h-6 w-6 mb-1" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
