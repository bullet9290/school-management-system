import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  CalendarCheck,
  FileText,
  DollarSign,
  BarChart3,
  LogOut,
} from 'lucide-react';

const navItems = {
  ADMIN: [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Students', href: '/admin/students', icon: Users },
    { name: 'Teachers', href: '/admin/teachers', icon: GraduationCap },
    { name: 'Classes', href: '/admin/classes', icon: BookOpen },
    { name: 'Attendance', href: '/admin/attendance', icon: CalendarCheck },
    { name: 'Exams', href: '/admin/exams', icon: FileText },
    { name: 'Fees', href: '/admin/fees', icon: DollarSign },
    { name: 'Reports', href: '/admin/reports', icon: BarChart3 },
  ],
  TEACHER: [
    { name: 'Dashboard', href: '/teacher/dashboard', icon: LayoutDashboard },
    { name: 'Attendance', href: '/teacher/attendance', icon: CalendarCheck },
    { name: 'Exams', href: '/teacher/exams', icon: FileText },
  ],
  PARENT: [
    { name: 'Dashboard', href: '/parent/dashboard', icon: LayoutDashboard },
  ],
  STUDENT: [
    { name: 'Dashboard', href: '/student/dashboard', icon: LayoutDashboard },
  ],
};

export default function Sidebar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const items = navItems[user.role] || [];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-indigo-600">SchoolManager</h1>
      </div>
      <nav className="flex-1 px-4 space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.href}
              to={item.href}
              className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                isActive ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Icon className={`h-5 w-5 mr-3 ${isActive ? 'text-indigo-700' : 'text-gray-500'}`} />
              {item.name}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={logout}
          className="flex items-center px-4 py-3 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 w-full"
        >
          <LogOut className="h-5 w-5 mr-3 text-gray-500" />
          Logout
        </button>
      </div>
    </aside>
  );
}