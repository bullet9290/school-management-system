import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiClient } from '../../api/client';
import toast from 'react-hot-toast';

interface Exam {
  id: number;
  name: string;
  class: { id: number; name: string };
  maxMarks: number;
}

interface Student {
  id: number;
  user: { firstName: string; lastName: string };
}

export default function EnterResults() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [exam, setExam] = useState<Exam | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [marks, setMarks] = useState<Record<number, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const examData = await apiClient<Exam>(`/exams/${id}`);
      setExam(examData);
      const studentsData = await apiClient(`/students?classId=${examData.class.id}`);
      setStudents(studentsData);
      const initial: Record<number, string> = {};
      studentsData.forEach((s: Student) => { initial[s.id] = ''; });
      setMarks(initial);
    } catch {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    const results = Object.entries(marks)
      .filter(([_, m]) => m.trim() !== '')
      .map(([studentId, marksObtained]) => ({
        studentId: parseInt(studentId),
        marksObtained: parseFloat(marksObtained),
      }));

    if (results.length === 0) {
      toast.error('Enter at least one mark');
      return;
    }

    try {
      await apiClient('/results', {
        method: 'POST',
        body: JSON.stringify({ examId: parseInt(id!), results }),
      });
      toast.success('Results saved');
      navigate('/exams');
    } catch {
      toast.error('Failed to save results');
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!exam) return <div>Exam not found</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Enter Results</h1>
      <p className="text-gray-600 mb-6">{exam.name} – {exam.class.name} (Max Marks: {exam.maxMarks})</p>
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="space-y-3">
          {students.map(student => (
            <div key={student.id} className="flex items-center space-x-4 p-3 border rounded-lg">
              <span className="flex-1 font-medium">{student.user.firstName} {student.user.lastName}</span>
              <input
                type="number"
                step="0.01"
                min="0"
                max={exam.maxMarks}
                value={marks[student.id] || ''}
                onChange={e => setMarks({...marks, [student.id]: e.target.value})}
                className="w-32 px-3 py-2 border rounded-lg"
                placeholder={`0-${exam.maxMarks}`}
              />
            </div>
          ))}
        </div>
        <button onClick={handleSubmit} className="mt-6 w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 font-medium">
          Save Results
        </button>
      </div>
    </div>
  );
}