import { useEffect, useState } from 'react';
import { apiClient } from '../../api/client';
import toast from 'react-hot-toast';

interface Class {
  id: number;
  name: string;
}

interface Student {
  id: number;
  user: { firstName: string; lastName: string };
}

export default function TeacherAttendance() {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [classes, setClasses] = useState<Class[]>([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [students, setStudents] = useState<Student[]>([]);
  const [attendance, setAttendance] = useState<Record<number, string>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Fetch only classes taught by this teacher
    apiClient('/teacher/classes')
      .then(setClasses)
      .catch(() => toast.error('Failed to load classes'));
  }, []);

  useEffect(() => {
    if (selectedClass) {
      // Fetch students in selected class
      apiClient(`/students?classId=${selectedClass}`)
        .then(setStudents)
        .catch(() => toast.error('Failed to load students'));
    }
  }, [selectedClass]);

  useEffect(() => {
    if (selectedClass && date) {
      // Fetch existing attendance for this class/date
      apiClient(`/attendance?classId=${selectedClass}&date=${date}`)
        .then((data) => {
          const existing: Record<number, string> = {};
          data.forEach((a: any) => { existing[a.studentId] = a.status; });
          setAttendance(existing);
        })
        .catch(() => console.warn('No existing attendance'));
    }
  }, [selectedClass, date]);

  const handleSubmit = async () => {
    setLoading(true);
    const attendanceData = Object.entries(attendance).map(([studentId, status]) => ({
      studentId: parseInt(studentId),
      status,
    }));
    try {
      await apiClient('/attendance', {
        method: 'POST',
        body: JSON.stringify({ date, classId: parseInt(selectedClass), attendanceData }),
      });
      toast.success('Attendance saved');
    } catch {
      toast.error('Failed to save attendance');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Mark Attendance</h1>
      <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full px-4 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
            <select value={selectedClass} onChange={e => setSelectedClass(e.target.value)} className="w-full px-4 py-2 border rounded-lg">
              <option value="">Select Class</option>
              {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
        </div>
      </div>
      {selectedClass && students.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Students</h2>
          <div className="space-y-3">
            {students.map(student => (
              <div key={student.id} className="flex items-center justify-between p-3 border rounded-lg">
                <span className="font-medium">{student.user.firstName} {student.user.lastName}</span>
                <div className="flex space-x-4">
                  {['PRESENT', 'ABSENT', 'LATE'].map(status => (
                    <label key={status} className="flex items-center space-x-2">
                      <input
                        type="radio"
                        name={`student-${student.id}`}
                        value={status}
                        checked={attendance[student.id] === status}
                        onChange={() => setAttendance({...attendance, [student.id]: status})}
                        className="h-4 w-4"
                      />
                      <span className="text-sm">{status}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <button onClick={handleSubmit} disabled={loading} className="mt-6 w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 disabled:opacity-50 font-medium">
            {loading ? 'Saving...' : 'Save Attendance'}
          </button>
        </div>
      )}
    </div>
  );
}