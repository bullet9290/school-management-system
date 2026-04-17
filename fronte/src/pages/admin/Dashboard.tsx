import { useEffect, useState } from 'react';
import { Users, GraduationCap, DollarSign, Calendar } from 'lucide-react';
import { apiClient } from '../../api/client';

export default function Dashboard() {
  const [stats, setStats] = useState({
    students: 0,
    teachers: 0,
    pendingFees: 0,
    attendance: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [students, teachers, fees, attendance] = await Promise.all([
          apiClient('/students'),
          apiClient('/teachers'),
          apiClient('/fees/pending'),
          apiClient('/attendance/today'),
        ]);
        setStats({
          students: students.length,
          teachers: teachers.length,
          pendingFees: fees.total || 0,
          attendance: attendance.percentage || 0,
        });
      } catch (error) {
        console.error('Failed to fetch stats', error);
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 flex items-center">
          <div className="bg-blue-500 p-3 rounded-lg mr-4">
            <Users className="h-6 w-6 text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Total Students</p>
            <p className="text-2xl font-semibold text-gray-900">{stats.students}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 flex items-center">
          <div className="bg-green-500 p-3 rounded-lg mr-4">
            <GraduationCap className="h-6 w-6 text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Total Teachers</p>
            <p className="text-2xl font-semibold text-gray-900">{stats.teachers}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 flex items-center">
          <div className="bg-yellow-500 p-3 rounded-lg mr-4">
            <DollarSign className="h-6 w-6 text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Pending Fees</p>
            <p className="text-2xl font-semibold text-gray-900">GHS {stats.pendingFees}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 flex items-center">
          <div className="bg-purple-500 p-3 rounded-lg mr-4">
            <Calendar className="h-6 w-6 text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Attendance Today</p>
            <p className="text-2xl font-semibold text-gray-900">{stats.attendance}%</p>
          </div>
        </div>
      </div>
    </div>
  );
}