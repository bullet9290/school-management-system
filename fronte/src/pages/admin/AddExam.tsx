import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../../api/client';
import toast from 'react-hot-toast';

type FormData = {
  name: string;
  subjectId: string;
  classId: string;
  maxMarks: number;
};

export default function AddExam() {
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState<{ id: number; name: string }[]>([]);
  const [classes, setClasses] = useState<{ id: number; name: string }[]>([]);
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [subjectsRes, classesRes] = await Promise.all([
          apiClient('/subjects'),
          apiClient('/classes'),
        ]);
        setSubjects(subjectsRes);
        setClasses(classesRes);
      } catch {
        toast.error('Failed to load data');
      }
    };
    fetchData();
  }, []);

  const onSubmit = async (data: FormData) => {
    try {
      await apiClient('/exams', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      toast.success('Exam created');
      navigate('/exams');
    } catch {
      toast.error('Failed to create exam');
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Add New Exam</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white p-6 rounded-lg shadow-sm">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Exam Name</label>
          <input {...register('name', { required: true })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" />
          {errors.name && <p className="text-red-500 text-sm">Required</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
          <select {...register('subjectId', { required: true })} className="w-full px-4 py-2 border border-gray-300 rounded-lg">
            <option value="">Select Subject</option>
            {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          {errors.subjectId && <p className="text-red-500 text-sm">Required</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
          <select {...register('classId', { required: true })} className="w-full px-4 py-2 border border-gray-300 rounded-lg">
            <option value="">Select Class</option>
            {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          {errors.classId && <p className="text-red-500 text-sm">Required</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Maximum Marks</label>
          <input type="number" step="0.01" {...register('maxMarks', { required: true, min: 1 })} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
          {errors.maxMarks && <p className="text-red-500 text-sm">Required (minimum 1)</p>}
        </div>
        <button type="submit" className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 font-medium">
          Add Exam
        </button>
      </form>
    </div>
  );
}