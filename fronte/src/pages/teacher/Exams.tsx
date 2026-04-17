import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Eye, Edit, Trash2 } from 'lucide-react';
import { apiClient } from '../../api/client';
import toast from 'react-hot-toast';

interface Exam {
  id: number;
  name: string;
  subject: { name: string };
  class: { name: string };
  maxMarks: number;
}

export default function Exams() {
  const [exams, setExams] = useState<Exam[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchExams();
  }, []);

  const fetchExams = async () => {
    try {
      const data = await apiClient<Exam[]>('/exams');
      setExams(data);
    } catch {
      toast.error('Failed to fetch exams');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure?')) return;
    try {
      await apiClient(`/exams/${id}`, { method: 'DELETE' });
      setExams(exams.filter(e => e.id !== id));
      toast.success('Exam deleted');
    } catch {
      toast.error('Failed to delete');
    }
  };

  const filtered = exams.filter(e =>
    e.name.toLowerCase().includes(search.toLowerCase()) ||
    e.subject.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Exams</h1>
        <Link to="/exams/add" className="flex items-center bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
          <Plus className="h-5 w-5 mr-2" /> Add Exam
        </Link>
      </div>
      <div className="mb-6 flex items-center bg-white rounded-lg shadow-sm border p-2">
        <svg className="h-5 w-5 text-gray-400 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input type="text" placeholder="Search exams..." value={search} onChange={e => setSearch(e.target.value)} className="w-full px-4 py-2 focus:outline-none" />
      </div>
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Exam Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Class</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Max Marks</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(exam => (
              <tr key={exam.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{exam.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{exam.subject.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{exam.class.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{exam.maxMarks}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <div className="flex space-x-3">
                    <Link to={`/exams/${exam.id}/enter-results`} className="text-purple-600">Enter Results</Link>
                    <Link to={`/exams/${exam.id}/edit`} className="text-green-600"><Edit className="h-5 w-5" /></Link>
                    <button onClick={() => handleDelete(exam.id)} className="text-red-600"><Trash2 className="h-5 w-5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}