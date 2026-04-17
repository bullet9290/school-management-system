import { useEffect, useState } from 'react';
import { apiClient } from '../../api/client';
import { Calendar, BookOpen, DollarSign } from 'lucide-react';

export default function StudentDashboard() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient('/student/profile')
      .then(setProfile)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        Welcome, {profile?.user.firstName}!
      </h1>
      <p className="text-gray-600 mb-8">Class: {profile?.class?.name || 'Not assigned'}</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
            <Calendar className="h-4 w-4" />
            <span>Attendance Rate</span>
          </div>
          <p className="text-2xl font-semibold">
            {profile?.attendance?.length > 0
              ? Math.round(
                  (profile.attendance.filter(a => a.status === 'PRESENT').length /
                    profile.attendance.length) * 100
                )
              : 0}%
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
            <BookOpen className="h-4 w-4" />
            <span>Subjects</span>
          </div>
          <p className="text-2xl font-semibold">{profile?.class?.subjects?.length || 0}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
            <DollarSign className="h-4 w-4" />
            <span>Fee Balance</span>
          </div>
          <p className="text-2xl font-semibold">GHS 0.00</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Attendance</h2>
          {profile?.attendance?.slice(0,5).map((a, idx) => (
            <div key={idx} className="flex justify-between text-sm border-b pb-2 mb-2">
              <span>{new Date(a.date).toLocaleDateString()}</span>
              <span className={a.status === 'PRESENT' ? 'text-green-600' : 'text-red-600'}>
                {a.status}
              </span>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Results</h2>
          {profile?.results?.slice(0,5).map((r, idx) => (
            <div key={idx} className="flex justify-between text-sm border-b pb-2 mb-2">
              <span>{r.exam.subject.name} ({r.exam.name})</span>
              <span className="font-medium">{r.grade}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}