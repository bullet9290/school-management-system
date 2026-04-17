import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { apiClient } from '../../api/client';
import toast from 'react-hot-toast';

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  admissionNo: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  classId: string;
  parentEmail: string;
  parentPhone: string;
  // password is not editable in edit form (optional)
};

export default function EditStudent() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [classes, setClasses] = useState<{ id: number; name: string }[]>([]);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [student, classesRes] = await Promise.all([
          apiClient(`/students/${id}`),
          apiClient('/classes'),
        ]);
        setClasses(classesRes);
        reset({
          firstName: student.user.firstName,
          lastName: student.user.lastName,
          email: student.user.email,
          admissionNo: student.admissionNo,
          dateOfBirth: student.dateOfBirth ? student.dateOfBirth.split('T')[0] : '',
          gender: student.gender || '',
          address: student.address || '',
          classId: student.classId ? String(student.classId) : '',
          parentEmail: student.parent?.user?.email || '',
          parentPhone: student.parent?.user?.phone || '',
        });
      } catch {
        toast.error('Failed to load student data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, reset]);

  const onSubmit = async (data: FormData) => {
    try {
      await apiClient(`/students/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      });
      toast.success('Student updated');
      navigate('/students');
    } catch {
      toast.error('Failed to update student');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Student</h1>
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
          <label className="block text-sm font-medium text-gray-700 mb-1">Admission Number</label>
          <input {...register('admissionNo', { required: true })} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
          {errors.admissionNo && <p className="text-red-500 text-sm">Required</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
            <input type="date" {...register('dateOfBirth')} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
            <select {...register('gender')} className="w-full px-4 py-2 border border-gray-300 rounded-lg">
              <option value="">Select</option>
              <option value="M">Male</option>
              <option value="F">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
          <textarea {...register('address')} rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
          <select {...register('classId')} className="w-full px-4 py-2 border border-gray-300 rounded-lg">
            <option value="">Select Class</option>
            {classes.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <hr className="my-4" />
        <h3 className="font-semibold text-gray-900">Parent Information</h3>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Parent Email</label>
            <input type="email" {...register('parentEmail')} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Parent Phone</label>
            <input type="tel" {...register('parentPhone')} className="w-full px-4 py-2 border border-gray-300 rounded-lg" placeholder="+233..." />
          </div>
        </div>

        <button type="submit" className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 font-medium">
          Update Student
        </button>
      </form>
    </div>
  );
}