import { useEffect, useState } from 'react';
import { apiClient } from '../../api/client';
import { Users, Calendar, DollarSign } from 'lucide-react';

export default function ParentDashboard() {
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient('/parent/children')
      .then(setChildren)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Parent Dashboard</h1>
      {children.length === 0 ? (
        <p>No children linked to your account.</p>
      ) : (
        <div className="space-y-6">
          {children.map(child => (
            <div key={child.id} className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold mb-2">
                {child.user.firstName} {child.user.lastName}
              </h2>
              <p className="text-gray-600 mb-4">Admission: {child.admissionNo}</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border rounded p-3">
                  <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                    <Users className="h-4 w-4" />
                    <span>Recent Attendance</span>
                  </div>
                  {child.attendance?.slice(0,3).map((a, idx) => (
                    <div key={idx} className="flex justify-between text-sm">
                      <span>{new Date(a.date).toLocaleDateString()}</span>
                      <span className={a.status === 'PRESENT' ? 'text-green-600' : 'text-red-600'}>
                        {a.status}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="border rounded p-3">
                  <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                    <Calendar className="h-4 w-4" />
                    <span>Recent Results</span>
                  </div>
                  {child.results?.slice(0,3).map((r, idx) => (
                    <div key={idx} className="flex justify-between text-sm">
                      <span>{r.exam.subject.name}</span>
                      <span className="font-medium">{r.grade}</span>
                    </div>
                  ))}
                </div>
                <div className="border rounded p-3">
                  <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                    <DollarSign className="h-4 w-4" />
                    <span>Fee Status</span>
                  </div>
                  <p className="text-gray-500">Coming soon</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}