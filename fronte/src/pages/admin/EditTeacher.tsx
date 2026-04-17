import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { apiClient } from '../../api/client';
import toast from 'react-hot-toast';

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  qualification: string;
  subjectIds: number[];
  classIds: number[];
};

export default function EditTeacher() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [subjects, setSubjects] = useState<{ id: number; name: string }[]>([]);
  const [classes, setClasses] = useState<{ id: number; name: string }[]>([]);
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<FormData>();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [teacher, subjectsRes, classesRes] = await Promise.all([
          apiClient(`/teachers/${id}`),
          apiClient('/subjects'),
          apiClient('/classes'),
        ]);
        setSubjects(subjectsRes);
        setClasses(classesRes);
        reset({
          firstName: teacher.user.firstName,
          lastName: teacher.user.lastName,
          email: teacher.user.email,
          phone: teacher.user.phone || '',
          qualification: teacher.qualification || '',
        });
        setValue('subjectIds', teacher.subjects.map((s: any) => s.id));
        setValue('classIds', teacher.classes.map((c: any) => c.id));
      } catch {
        toast.error('Failed to load teacher data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, reset, setValue]);

  const onSubmit = async (data: FormData) => {
    try {
      await apiClient(`/teachers/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      });
      toast.success('Teacher updated');
      navigate('/teachers');
    } catch {
      toast.error('Failed to update teacher');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Teacher</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white p-6 rounded-lg shadow-sm">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
            <input {...register('firstName', { required: true })} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            {errors.firstName && <p className="text-red-500 text-sm">Required</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
            <input {...register('lastName', { required: true })} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            {errors.lastName && <p className="text-red-500 text-sm">Required</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input type="email" {...register('email', { required: true })} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
          {errors.email && <p className="text-red-500 text-sm">Required</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
          <input type="tel" {...register('phone')} className="w-full px-4 py-2 border border-gray-300 rounded-lg" placeholder="+233..." />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Qualification</label>
          <input {...register('qualification')} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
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

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Classes</label>
          <select multiple {...register('classIds')} className="w-full px-4 py-2 border border-gray-300 rounded-lg h-32">
            {classes.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">Hold Ctrl to select multiple</p>
        </div>

        <button type="submit" className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 font-medium">
          Update Teacher
        </button>
      </form>
    </div>
  );
}