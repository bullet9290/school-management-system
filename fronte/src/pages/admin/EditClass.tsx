import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { apiClient } from '../../api/client';
import toast from 'react-hot-toast';

type FormData = {
  name: string;
  academicYear: string;
  teacherId: string;
  subjectIds: number[];
};

export default function EditClass() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [teachers, setTeachers] = useState<{ id: number; name: string }[]>([]);
  const [subjects, setSubjects] = useState<{ id: number; name: string }[]>([]);
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<FormData>();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [classData, teachersRes, subjectsRes] = await Promise.all([
          apiClient(`/classes/${id}`),
          apiClient('/teachers'),
          apiClient('/subjects'),
        ]);
        setTeachers(teachersRes.map(t => ({ id: t.id, name: `${t.user.firstName} ${t.user.lastName}` })));
        setSubjects(subjectsRes);
        reset({
          name: classData.name,
          academicYear: classData.academicYear,
          teacherId: classData.teacherId ? String(classData.teacherId) : '',
        });
        setValue('subjectIds', classData.subjects.map((s: any) => s.id));
      } catch {
        toast.error('Failed to load class data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, reset, setValue]);

  const onSubmit = async (data: FormData) => {
    try {
      await apiClient(`/classes/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      });
      toast.success('Class updated');
      navigate('/classes');
    } catch {
      toast.error('Failed to update class');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Class</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white p-6 rounded-lg shadow-sm">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Class Name</label>
          <input {...register('name', { required: true })} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
          {errors.name && <p className="text-red-500 text-sm">Required</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Academic Year</label>
          <input {...register('academicYear', { required: true })} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
          {errors.academicYear && <p className="text-red-500 text-sm">Required</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Class Teacher (optional)</label>
          <select {...register('teacherId')} className="w-full px-4 py-2 border border-gray-300 rounded-lg">
            <option value="">Select Teacher</option>
            {teachers.map(t => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Subjects</label>
          <select multiple {...register('subjectIds')} className="w-full px-4 py-2 border border-gray-300 rounded-lg h-32">
            {subjects.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">Hold Ctrl to select multiple</p>
        </div>

        <button type="submit" className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 font-medium">
          Update Class
        </button>
      </form>
    </div>
  );
}