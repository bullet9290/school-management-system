import { useEffect, useState } from 'react';
import { apiClient } from '../../api/client';
import { BookOpen, Users, Calendar } from 'lucide-react';

export default function TeacherDashboard() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient('/teacher/classes')
      .then(setClasses)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Teacher Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 flex items-center">
          <div className="bg-blue-500 p-3 rounded-lg mr-4">
            <BookOpen className="h-6 w-6 text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-600">My Classes</p>
            <p className="text-2xl font-semibold">{classes.length}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 flex items-center">
          <div className="bg-green-500 p-3 rounded-lg mr-4">
            <Users className="h-6 w-6 text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Total Students</p>
            <p className="text-2xl font-semibold">
              {classes.reduce((sum, c) => sum + (c.students?.length || 0), 0)}
            </p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 flex items-center">
          <div className="bg-purple-500 p-3 rounded-lg mr-4">
            <Calendar className="h-6 w-6 text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Today's Attendance</p>
            <p className="text-2xl font-semibold">—</p>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold mb-4">My Classes</h2>
        <div className="space-y-4">
          {classes.map(cls => (
            <div key={cls.id} className="border rounded-lg p-4 flex justify-between items-center">
              <div>
                <p className="font-medium">{cls.name}</p>
                <p className="text-sm text-gray-600">{cls.academicYear}</p>
              </div>
              <span className="text-sm text-gray-500">{cls.students?.length || 0} students</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}